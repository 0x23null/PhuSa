"""Exercise the built demo via npm run preview. QA dependencies only, see AGENTS.md."""
from os import environ
from shutil import which
from sys import argv

import cv2
import numpy as np
from playwright.sync_api import sync_playwright

BASE = (argv[1] if len(argv) > 1 else "http://localhost:4173/").rstrip("/") + "/"
MEMBER = "PHUSA-DEMO:MEMBER:PS-2026-0842"
PAYMENT = "PHUSA DEMO ONLY - NO PAYMENT"


def check_qr(page, selector, expected):
    node = page.locator(selector)
    node.wait_for()
    # Capture what Chromium actually paints, including CSS, clip and scaling.
    node.locator("img").evaluate("img => img.decode()")
    page.wait_for_function("""selector => {
        const node = document.querySelector(selector);
        return !node.getAnimations({subtree:true}).some(a => a.playState === 'running')
            && getComputedStyle(node).visibility === 'visible';
    }""", arg=selector)
    raw = np.frombuffer(node.screenshot(), np.uint8)
    image = cv2.imdecode(raw, cv2.IMREAD_GRAYSCALE)
    payload = cv2.QRCodeDetector().detectAndDecode(image)[0]
    assert payload == expected, (selector, payload)


def check_frame(page, width, height):
    page.set_viewport_size({"width": width, "height": height})
    page.wait_for_function("""([w,h]) => {
        const el = document.querySelector('#device-screen');
        const box = el.getBoundingClientRect();
        if (w < 768) return el.offsetWidth === w && el.offsetHeight === h;
        return el.offsetWidth === 390 && el.offsetHeight === 844 &&
            Math.abs(box.width / box.height - 390 / 844) < .001 &&
            box.top >= 0 && box.bottom <= h && box.height <= 844.1;
    }""", arg=[width, height])


def check_launch(browser):
    # Stall a route image or a future screen. A tap can only skip the choreography.
    for mode in ("resolve", "future", "reject", "slow"):
        page = browser.new_page(viewport={"width": 390, "height": 844})
        page.set_default_timeout(11000)
        page.add_init_script("""
            const decode = HTMLImageElement.prototype.decode;
            HTMLImageElement.prototype.decode = function () {
                if (!(FUTURE ? this.src.includes('payment-demo') : this.closest('.gym-photo'))) return decode.call(this);
                return new Promise((resolve, reject) => {
                    window.finishImage = {resolve, reject};
                });
            };
        """.replace("FUTURE", "true" if mode == "future" else "false"))
        page.goto(BASE + "#home-d5", wait_until="domcontentloaded")
        page.wait_for_function("!!window.finishImage")
        overlay = page.locator(".app-splash-overlay")
        assert overlay.get_attribute("aria-busy") == "true"
        overlay.click()
        meter = overlay.get_by_role("progressbar")
        page.wait_for_function("""() => {
            const el = document.querySelector('.launch-meter');
            return Number(el.ariaValueNow) === Number(el.ariaValueMax) - 1;
        }""")
        assert meter.is_visible()
        if mode == "slow":
            page.locator("[data-continue]").wait_for()
            assert page.locator("[data-retry]").is_hidden()
            assert overlay.get_attribute("aria-busy") == "true"
            page.click("[data-continue]")
        elif mode == "reject":
            page.evaluate("window.finishImage.reject()")
            page.locator("[data-retry]").wait_for()
            assert int(meter.get_attribute("aria-valuenow")) < int(meter.get_attribute("aria-valuemax"))
            page.click("[data-continue]")
        else:
            page.evaluate("window.finishImage.resolve()")
        overlay.wait_for(state="detached")
        page.locator(".weekly-shortcut").wait_for()
        page.close()


def check_progress_caption(page):
    caption = page.locator(".activity-caption")
    # Layout coordinates are unaffected by in-flight screen entry transforms.
    assert caption.evaluate("""el => {
        const week = el.querySelector('b'), month = el.querySelector(':scope > span');
        return getComputedStyle(el).flexDirection === 'column'
            && week.offsetParent === month.offsetParent
            && Math.abs(week.offsetLeft - month.offsetLeft) < 1
            && month.offsetTop >= week.offsetTop + week.offsetHeight + 3
            && month.offsetWidth <= el.clientWidth;
    }""")
    assert "Tháng 12 ·" in caption.inner_text()


def check_progress(page):
    page.locator(".weekly-shortcut").click()
    page.locator("#week-count").wait_for()
    assert page.locator("#week-count").inner_text() == "3 / 5 buổi"
    check_progress_caption(page)
    assert page.locator("#activity-rings b").inner_text() == "78%"
    assert page.locator("#activity-rings circle.activity-fill").count() == 3
    page.locator("#volume-spark button").first.click()
    assert page.inner_text("#week-tonnes") == "11,2 tấn"
    page.click("[data-trend=squat]")
    assert page.inner_text("#trend-current") == "80 kg"
    page.locator("#lift-spark button").first.click()
    assert page.inner_text("#trend-current") == "70 kg"
    page.locator("[data-progress-back]").click()
    page.locator(".weekly-shortcut").wait_for()
    check_frame(page, 320, 568)
    for goal in (1, 7):
        page.evaluate("n => localStorage.setItem('phusa_demo_goal', n)", goal)
        page.locator('[data-atlas-tab="profile-tab"]').click()
        link = page.locator(".progress-link")
        link.wait_for()
        assert link.locator("g path").count() == goal
        assert link.locator('path[stroke="#AB451E"]').count() == min(3, goal)
        assert link.get_attribute("aria-label") == f"Tiến độ, 3 trên {goal} buổi tuần này"
        page.wait_for_function("""() => {
            const box = document.querySelector('.progress-link').getBoundingClientRect();
            const nav = document.querySelector('[data-atlas-tab="home-d5"]').getBoundingClientRect();
            return box.top > 0 && box.bottom < nav.top && box.right <= innerWidth;
        }""")
        link.locator(".weekly-dial").click()
        page.locator("#week-count").wait_for()
        assert page.locator("#week-count").inner_text() == f"3 / {goal} buổi"
        check_progress_caption(page)
        page.locator("[data-progress-back]").click()
        link.wait_for()
        page.locator('[data-atlas-tab="home-d5"]').click()
        page.locator(".weekly-shortcut").wait_for()
    check_frame(page, 390, 844)


def check_member_lists(browser):
    page = browser.new_page(viewport={"width": 360, "height": 792}, reduced_motion="reduce")
    page.set_default_timeout(6000)
    page.goto(BASE + "#workout-tab")
    page.click("#admin-notice button")
    for route, selector, count in [
        ("workout-tab", "#wt-exercise-list", 1),
        ("profile-tab", ".profile-content .member-list", 2),
    ]:
        page.evaluate("route => location.hash = route", route)
        lists = page.locator(selector)
        lists.first.wait_for()
        assert lists.count() == count
        for w, h in [(360, 792), (320, 568), (390, 844), (1366, 768)]:
            check_frame(page, w, h)
            assert lists.evaluate_all("""groups => groups.every(group => {
                const style = getComputedStyle(group);
                return style.borderRadius === '22px' && style.overflow === 'hidden'
                    && style.borderWidth === '1px' && group.scrollWidth <= group.clientWidth
                    && [...group.children].every(row => row.scrollWidth <= row.clientWidth);
            })""")
        if route == "workout-tab":
            check_frame(page, 360, 792)
            assert lists.locator("button").count() == 6
            assert not page.is_visible("#wt-hourly-detail")
            first = lists.locator("button").first.element_handle()
            first.click()
            page.fill("#ex-edit-weight", "62.5")
            page.click("#save-ex-btn")
            assert first.evaluate("e => e.isConnected")
            assert page.inner_text(".exercise-weight >> nth=0") == "62.5 kg"
            assert page.locator("#wt-exercise-list button").count() == 6
            page.click("#open-schedule-btn")
            first_hour = page.locator("#wt-hourly-bars button").first.element_handle()
            first_hour.click()
            assert first_hour.get_attribute("aria-pressed") == "true"
            assert "06:00" in page.inner_text("#wt-hourly-detail")
            page.click("#close-schedule-btn")
    page.close()


def check_workout_return(browser):
    page = browser.new_page(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(BASE + "#home-d5")
    page.click("#admin-notice button")
    page.click(".member-brand")
    assert page.url.endswith("#home-d5")
    page.evaluate("""localStorage.setItem('phusa_demo_completed_sessions',
        JSON.stringify([{exercises:[],volume:300},{exercises:[],volume:300}]))""")
    page.reload()
    page.wait_for_selector(".weekly-shortcut")
    assert page.inner_text('[data-component-id="typography-hero-d5"]') == "5"
    assert not page.locator(".weekly-bonus").count()
    page.click('[data-atlas-tab="workout-tab"]')
    page.click("#wt-start-btn")
    page.click("#log-set-btn")
    page.click("#minimize-btn")
    page.wait_for_selector("#global-workout-pill-btn")
    page.wait_for_selector(".workout-transition", state="detached")
    page.click(".atlas-ask-btn")
    page.wait_for_selector("#assistant-thread", state="attached")
    assert page.locator("#global-workout-pill").is_hidden()
    page.evaluate("location.hash='workout-tab'")
    page.click("#global-workout-pill-btn")
    page.wait_for_selector(".workout-transition", state="detached")
    page.click("#finish-btn")
    assert "600" in page.inner_text("#sum-vol")
    assert page.inner_text("#save-session-btn").strip() == "Hoàn thành buổi tập"
    page.click("#save-session-btn")
    assert page.inner_text("#week-count") == "6 / 5 buổi"
    page.click("[data-progress-back]")
    assert "Bắt đầu" in page.inner_text("#wt-start-btn")
    assert page.url.endswith("#workout-tab")
    assert page.evaluate("localStorage.getItem('phusa_demo_active_session')") is None
    assert page.locator("#global-workout-pill").is_hidden()
    page.click('[data-atlas-tab="home-d5"]')
    assert page.inner_text(".weekly-bonus") == "Vượt 1 buổi"
    assert page.locator("#weekly-segments > span").count() == 5
    check_frame(page, 320, 568)
    assert page.locator(".weekly-shortcut").evaluate("e => e.scrollWidth <= e.clientWidth")
    page.emulate_media(reduced_motion="reduce")
    page.click("#d5-start-btn")
    page.click("#finish-btn")
    page.click("#save-session-btn")
    assert page.inner_text("#week-count") == "7 / 5 buổi"
    page.click("[data-progress-back]")
    assert page.inner_text(".weekly-bonus") == "Vượt 2 buổi"
    assert not page.locator(".weekly-bonus").evaluate("e=>e.getAnimations().length")
    page.evaluate("location.hash='settings'")
    page.click("[data-sign-out]")
    page.wait_for_selector(".auth-companion img")
    assert page.url.endswith("#auth")
    assert not errors, errors
    page.close()


def check_profile_and_chat(browser):
    page = browser.new_page(viewport={"width": 390, "height": 844}, reduced_motion="reduce")
    page.set_default_timeout(7000)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(BASE + "#profile-tab")
    page.click("#admin-notice button")
    page.evaluate("localStorage.setItem('phusa_demo_goal', '7')")
    assert page.locator('[data-sign-out]').count() == 0
    page.click('.profile-head a[href="#settings"]')
    page.click('button[data-pref="workoutReminder"]')
    assert page.locator('[data-sign-out]').count() == 1
    page.click('a[aria-label="Quay lại"]')
    page.click('#open-notif-btn')
    assert not page.is_checked('input[data-pref="workoutReminder"]')
    page.click('#notif-sheet .close-sheet')
    page.click('.profile-info a')
    page.fill('#ep-name', 'An')
    page.fill('#ep-weight', '67.5')
    page.click('[data-goal="Giữ dáng"]')
    page.click('#edit-profile-form [type=submit]')
    page.locator('.profile-info').wait_for()
    assert page.inner_text('[data-profile-name]') == 'An'
    assert page.evaluate("localStorage.getItem('phusa_demo_goal')") == "7"
    assert page.evaluate("localStorage.getItem('phusa_demo_profile_goal')") == "Giữ dáng"
    assert page.locator('.profile-metrics [data-weight]').all_text_contents() == ['67,5 kg'] * 2
    page.click('#open-edit-btn')
    assert page.input_value('#input-weight') == '67.5'
    page.fill('#input-weight', '68')
    page.click('#save-profile-btn')
    page.reload()
    page.wait_for_selector('.profile-info')
    assert page.locator('.profile-metrics [data-weight]').all_text_contents() == ['68 kg'] * 2
    page.click('[data-receipt="0"]')
    assert 'DEMO-0842' in page.inner_text('#receipt-body')
    page.click('#receipt-sheet .close-sheet')
    check_frame(page, 320, 568)
    qr = page.locator('.pass-actions a[href="#qr-pass"]')
    assert qr.evaluate('e => e.offsetHeight >= 48 && e.scrollWidth <= e.clientWidth')
    qr.click()
    assert page.inner_text('[data-profile-name]') == 'An'
    check_qr(page, "#demo-qr-btn", MEMBER)
    page.evaluate("location.hash = 'assistant-hub'")
    page.click('.idea.today')
    page.click('#follow-ups button:first-child')
    assert page.locator('.ai-thinking').count() == 2
    page.click('#reset-chat-btn')
    page.emulate_media(reduced_motion="no-preference")
    page.click('.idea.quiet')
    page.wait_for_selector('.ai-thinking')
    page.wait_for_selector('.reply a')
    assert page.locator('#assistant-thread article').count() == 1
    assert page.locator('.ai-thinking').count() == 0
    page.click('#reset-chat-btn')
    page.click('.quick-list [data-question="7"]')
    page.wait_for_selector('.tool-log .ai-glint')
    page.wait_for_selector('.ai-picker')
    assert page.locator('.ai-options [role="radio"]').count() == 3
    page.click('.tool-history summary')
    assert page.locator('.tool-log > div').count() == 3
    page.click('#follow-ups [data-refine]:first-child')
    last = page.locator('#assistant-thread article').last
    last.locator('.ai-options').wait_for()
    assert last.locator('.ai-options b').all_text_contents() == ['Yoga phục hồi', 'Zumba']
    last.locator('[role="radio"]').last.click()
    assert 'Bảo Ngọc' in last.locator('.ai-place').inner_text()
    assert not page.locator('.ai-ticket').count()
    last.locator('.ai-confirm').click()
    assert 'Đã đặt lớp' in last.locator('.ai-ticket').inner_text()
    last.locator('.ai-ticket a').click()
    page.wait_for_selector('#upcoming')
    assert page.inner_text('#upcoming').count('Zumba') == 1
    assert 'Pilates thảm' not in page.inner_text('#upcoming')
    page.locator('.mb-booking-card').filter(has_text='Zumba').locator('button').click()
    assert 'Zumba' not in page.inner_text('#upcoming')
    assert not errors, errors
    page.close()


def check_feedback(browser):
    page = browser.new_page(viewport={"width": 390, "height": 844}, has_touch=True)
    page.set_default_timeout(8000)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(BASE + "#profile-tab")
    tap = page.tap
    tap("#admin-notice button")
    tap(".fb-entry")
    assert page.inner_text("#fb-history b") == "2"
    tap("#fb-action")
    page.locator(".fb [role=alert]").wait_for()
    tap("[data-pick=area]")
    page.keyboard.press("Escape")
    page.locator(".fb-scrim").wait_for(state="hidden")
    tap("[data-pick=area]")
    tap('[data-choice="1"]')
    tap("[data-pick=machine]")
    tap('[data-choice="0"]')
    tap('[data-tag="0"]')
    tap("#fb-photo")
    tap("#fb-notify")
    tap("[data-kind=general]")
    assert not page.is_visible("#fb-machine")
    assert not page.is_visible("#fb-photo img")
    page.fill(".fb textarea", "Thêm lớp yoga lúc 18 giờ")
    tap("[data-kind=equipment]")
    assert page.input_value("#fb-machine input") == "Máy kéo cáp #02"
    assert page.inner_text('#fb-tags [aria-pressed=true]') == "Kẹt dây cáp"
    tap("#fb-action")
    assert page.inner_text(".fb-ticket strong") == "PS-FB-103"
    tap("#fb-action")
    tap("details:first-child summary")
    assert page.is_visible("details:first-child img")
    assert "Thông báo đã tắt" in page.inner_text("details:first-child")
    tap("#fb-action")
    tap("[data-kind=general]")
    assert page.input_value(".fb textarea") == "Thêm lớp yoga lúc 18 giờ"
    check_frame(page, 320, 568)
    page.emulate_media(reduced_motion="reduce")
    tap("#fb-action")
    assert page.inner_text(".fb-ticket strong") == "PS-FB-104"
    page.reload()
    tap("#admin-notice button")
    assert page.inner_text("#fb-history b") == "4"
    tap("#fb-history")
    tap("details:first-child summary")
    assert "Thêm lớp yoga lúc 18 giờ" in page.inner_text("details:first-child")
    tap(".fb-back")
    page.locator(".progress-link").wait_for()
    assert not errors, errors
    page.close()


def check_staff(browser):
    page = browser.new_page(viewport={"width": 1366, "height": 768})
    page.set_default_timeout(8000)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(BASE + "#admin-dashboard")
    page.click('aside [href="#admin-staff"]')
    def shift_count(state):
        return int(page.inner_text(f'[data-shift-state="{state}"] b'))

    assert [shift_count(k) for k in ("on", "off", "unavailable")] == [6, 2, 1]
    page.click('[data-shift-state="on"]')
    assert page.locator(".team-row").count() == 6
    page.click('[data-pause]')
    assert shift_count("on") == 5
    assert shift_count("unavailable") == 2
    page.click('[data-shift-state="unavailable"]')
    assert page.locator(".team-row").count() == 2
    page.locator('.team-row', has_text="Lê Đức Thắng").click()
    page.click("[data-pause]")
    assert [shift_count(k) for k in ("on", "off", "unavailable")] == [6, 2, 1]
    page.click('[data-filter-team="0"]')
    assert page.locator(".team-row").count() == 9
    page.click('[data-filter-team="3"]')
    assert page.locator(".team-row").count() == 2
    page.locator(".team-row", has_text="Lê Đức Thắng").click()
    page.click("[data-edit]")
    page.fill('[name="expiry"]', "2027-02-01")
    page.click(".team-editor .team-primary")
    assert page.inner_text(".team-pass .team-badge") == "Hoạt động"
    page.locator(".team-row").last.click()
    page.click("[data-edit]")
    assert page.evaluate("""() => {
        const r = document.querySelector('.team-editor').getBoundingClientRect();
        return Math.abs(r.top - document.querySelector('#screen-viewport').getBoundingClientRect().top)<2;
    }""")
    page.keyboard.press("Escape")
    page.set_viewport_size({"width": 768, "height": 768})
    page.click("[data-new]")
    page.fill('[name="fullname"]', "Lê Ngọc An")
    page.fill('[name="phone"]', "0900000040")
    page.select_option('[name="role"]', "3")
    assert not page.is_visible('[name="expiry"]')
    page.fill('[name="end"]', "05:30")
    page.click(".team-editor .team-primary")
    assert "kết thúc" in page.inner_text(".team [role=alert]")
    page.fill('[name="end"]', "13:30")
    page.click(".team-editor .team-primary")
    page.fill("#team-search", "le ngoc")
    assert page.locator(".team-row").count() == 1
    assert shift_count("off") == 3
    page.click("[data-edit]")
    page.fill('[name="start"]', "16:30")
    page.fill('[name="end"]', "21:30")
    page.click(".team-editor .team-primary")
    assert [shift_count(k) for k in ("on", "off", "unavailable")] == [7, 2, 1]
    page.fill("#team-search", "le ngoc")
    page.click("[data-pause]")
    page.reload()
    page.fill("#team-search", "0900000040")
    assert page.inner_text("[data-pause]") == "Kích hoạt lại"
    assert [shift_count(k) for k in ("on", "off", "unavailable")] == [6, 2, 2]
    page.click("[data-pause]")
    assert shift_count("on") == 7
    page.click('aside [href*="admin-schedule"]')
    page.locator(".schedule").wait_for()
    for width in (768, 890, 990, 1280):
        page.set_viewport_size({"width": width, "height": 800})
        page.wait_for_function("""() => {
            const nav = document.querySelector('aside nav');
            return nav.scrollWidth <= nav.clientWidth+1;
        }""")
    assert not errors, errors
    page.close()


def check_staff_two_tabs(browser):
    context = browser.new_context(viewport={"width": 1366, "height": 768})
    a, b = context.new_page(), context.new_page()
    for page in (a, b):
        page.goto(BASE + "#admin-staff")
        page.locator(".team-row").first.wait_for()
    # Open a new-profile draft before a different tab edits the shared list.
    b.click("[data-new]")
    b.fill('[name="fullname"]', "Phạm Đức Minh")
    b.fill('[name="phone"]', "0900000060")
    b.select_option('[name="role"]', "3")
    a.click("[data-new]")
    a.fill('[name="fullname"]', "Lê Ngọc An")
    a.fill('[name="phone"]', "0900000040")
    a.select_option('[name="role"]', "3")
    a.click(".team-editor .team-primary")
    b.click(".team-editor .team-primary")
    a.wait_for_function("document.querySelectorAll('.team-row').length === 11")
    assert b.locator(".team-row").count() == 11
    # Pause one existing profile, both new profiles remain persisted after reload.
    a.fill("#team-search", "le duc thang")
    a.click("[data-pause]")
    b.reload()
    assert b.locator(".team-row").count() == 11
    # Two edits to the same profile: keep the first save and reject the stale draft.
    for page in (a, b):
        page.fill("#team-search", "le duc thang")
        page.click("[data-edit]")
    a.fill('[name="note"]', "Cập nhật thứ nhất")
    a.click(".team-editor .team-primary")
    b.fill('[name="note"]', "Bản nháp cũ")
    b.click(".team-editor .team-primary")
    assert "tab khác" in b.inner_text(".team [role=alert]")
    b.keyboard.press("Escape")
    assert "Cập nhật thứ nhất" in b.inner_text(".team-detail")
    # Verify validation uses the newest list and does not create a duplicate.
    b.click("[data-new]")
    b.fill('[name="fullname"]', "Trùng số")
    b.fill('[name="phone"]', "0900000040")
    b.select_option('[name="role"]', "3")
    b.click(".team-editor .team-primary")
    assert "đã có" in b.inner_text(".team [role=alert]")
    b.keyboard.press("Escape")
    assert b.evaluate("JSON.parse(localStorage.getItem('phusa_staff_riverside_v1')).length") == 11
    context.close()


def check_demo(browser):
    errors = []
    page = browser.new_page(viewport={"width": 390, "height": 844}, has_touch=True)
    page.set_default_timeout(8000)
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(BASE + "?nav=atlas#home-d5")
    page.locator("#admin-notice button").click()
    for w, h in [(1366, 768), (1440, 1000), (768, 768), (767, 780), (390, 844)]:
        check_frame(page, w, h)

    check_progress(page)
    page.locator('[data-component-id="button-qr-d5"]').click()
    check_qr(page, "#demo-qr-btn", MEMBER)
    page.locator("#qr-top-ring-wrap").click()
    button = page.locator("#demo-qr-btn")
    assert button.is_disabled() and not button.is_visible()
    page.locator("#qr-retry-btn").click()
    page.context.set_offline(True)
    page.locator("#qr-offline-overlay").wait_for()
    assert button.is_disabled() and not button.is_visible()
    page.context.set_offline(False)
    button.wait_for()

    # Simulate a suspended tab returning after the 24-second lifetime.
    page.evaluate("""() => {
        const now = Date.now;
        Date.now = () => now() + 26000;
        document.dispatchEvent(new Event('visibilitychange'));
        Date.now = now;
    }""")
    assert button.is_disabled() and not button.is_visible()
    page.emulate_media(reduced_motion="reduce")
    check_frame(page, 320, 568)
    page.locator("#qr-retry-btn").click()
    check_qr(page, "#demo-qr-btn", MEMBER)

    for route, prefix, step in [("renewal", "", "rn"), ("pt-packages", "ptp-", "ptp")]:
        page.evaluate("route => location.hash = route", route)
        page.locator(f"#{prefix}to-vietqr-btn").click()
        check_qr(page, f"#{step}-step-vietqr .bg-white", PAYMENT)

    check_frame(page, 1366, 768)
    page.evaluate("location.hash = 'admin-schedule'")
    page.locator(".device-frame.is-admin").wait_for()
    assert not errors, errors
    page.close()


if __name__ == "__main__":
    with sync_playwright() as app:
        browser = app.chromium.launch(executable_path=environ.get("PHUSA_CHROMIUM") or which("chromium"))
        try:
            check_workout_return(browser)
            check_member_lists(browser)
            check_profile_and_chat(browser)
            check_launch(browser)
            check_demo(browser)
            check_feedback(browser)
            check_staff(browser)
            check_staff_two_tabs(browser)
        finally:
            browser.close()
    print("PASS profile, assistant, launch gates, activity, staff management, feedback, web frames, member QR, expiry, offline/retry, payment demo codes and admin switch")
