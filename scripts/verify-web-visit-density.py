"""Built web demo, sample bars, notices and actual assistant actions."""
from os import environ
from pathlib import Path
from shutil import which
from sys import argv
from playwright.sync_api import sync_playwright

BASE = (argv[1] if len(argv) > 1 else 'http://localhost:4173').rstrip('/') + '/'
OUT = Path(argv[2]) if len(argv) > 2 else None
if OUT:
    OUT.mkdir(exist_ok=True, parents=True)

samples = [('06:00', 18), ('12:00', 16), ('16:00', 24), ('18:00', 42), ('20:30', 15)]


def run(browser, width, height, motion):
    touch = width < 768
    p = browser.new_page(viewport=dict(width=width, height=height), reduced_motion=motion,
                         is_mobile=touch, has_touch=touch)
    p.set_default_timeout(9500)
    errors = []
    p.on('pageerror', lambda e: errors.append(str(e)))

    def shot(name, selector):
        p.wait_for_timeout(420 if motion == 'no-preference' else 100)
        bad = p.eval_on_selector_all(selector, """els => els.filter(e=>e.scrollWidth>e.clientWidth+1)
                                      .map(e=>e.outerHTML.slice(0,90))""")
        assert not bad, (width, name, bad)
        if not touch:
            frame=p.locator('.device-frame').bounding_box()
            assert frame['y']>=0 and frame['y']+frame['height']<=height+1, (name, frame)
        if OUT:
            p.screenshot(path=OUT/f'{width}-{motion}-{name}.png')

    def press(loc):
        if touch:
            loc.tap()
        else:
            loc.focus()
            loc.press('Enter')

    def bars(selector, bar, detail):
        items = p.locator(selector)
        assert items.count() == 5
        heights = items.locator(bar).evaluate_all("els=>els.map(e=>parseFloat(getComputedStyle(e).height))")
        assert heights[3] > 25, heights
        for i, (hour, count) in enumerate(samples):
            label = f'{hour} · {count} lượt vào'
            assert abs(heights[i]/heights[3]-count/42) < .01, heights
            item = items.nth(i)
            assert item.get_attribute('aria-label') == label
            press(item)
            assert item.get_attribute('aria-pressed') == 'true'
            assert p.inner_text(detail) == label

    def ask(q=None):
        if q:
            composer.fill(q)
            composer.press('Enter')
        else:
            press(p.locator('.idea.quiet'))
        turn = p.locator('#assistant-thread article').last
        turn.locator('.ai-thinking .ai-glint').wait_for()
        result = turn.locator('.reply p')
        result.wait_for()
        assert not composer.input_value()
        return result.inner_text()

    try:
        p.goto(BASE+'#home-d5')
        p.wait_for_selector('.app-splash-overlay', state='detached')
        if p.is_visible('#admin-notice button'):
            p.click('#admin-notice button')
        card = 'section[aria-label="Mật độ phòng"]'
        p.locator(card).wait_for()
        p.wait_for_timeout(850)
        # Scroll only the phone viewport. Centering every ancestor also shifts the desktop canvas.
        p.locator(card).evaluate('''el=>{
            const view=el.closest('.app-scroll-area')
            const scale=view.getBoundingClientRect().height/view.clientHeight
            view.scrollTop += (el.getBoundingClientRect().top-view.getBoundingClientRect().top)/scale
                              -(view.clientHeight-el.offsetHeight)/2
        }''')
        p.wait_for_timeout(180)
        box=p.locator(card).bounding_box()
        assert box['y']>0 and box['y']+box['height']<height-75,box
        assert 'Mẫu ngày thường' in p.inner_text(card)
        assert '18:00 · 42 lượt vào' in p.inner_text(card)
        bars('#occ-bars button', '[data-bar-grow]', '#occ-detail')
        shot('home', card+', #occ-bars, #occ-detail')
        p.evaluate("location.hash='workout-tab'")
        p.click('#open-schedule-btn')
        p.wait_for_selector('#wt-hourly-bars button')
        assert 'Mẫu ngày thường' in p.inner_text('#schedule-sheet')
        bars('#wt-hourly-bars button', 'div > div', '#wt-hourly-detail')
        shot('sheet', '#schedule-sheet, #wt-hourly-bars, #wt-hourly-detail')
        p.evaluate("location.hash='notifications'")
        row=p.locator('[data-notif-id=gym-hours]')
        row.wait_for()
        assert 'Ngày thường · 05:30 – 22:00' in row.inner_text()
        assert '01/01/2027 · 07:00 – 19:00' in row.inner_text()
        shot('hours', '[data-notif-id=gym-hours], [data-notif-id=gym-hours] p')
        row.click()
        p.wait_for_selector('#notif-sheet')
        notice = p.inner_text('#notif-sheet')
        assert '05:30 – 22:00' in notice and '01/01/2027' in notice and '07:00 – 19:00' in notice, notice
        shot('notice', '#notif-sheet')
        p.evaluate("location.hash='assistant-hub'")
        composer = p.locator('#assistant-input')
        composer.wait_for()
        assert '15 lượt vào mẫu' in p.inner_text('.idea.quiet')
        assert '20:30' in p.inner_text('.idea.quiet')
        assert 'Ngày thường' in p.inner_text('.idea.quiet')
        mini = p.locator('.mini-crowd i').evaluate_all('els=>els.map(e=>parseFloat(e.style.height))')
        assert len(mini)==5 and all(abs(v/100-n/42)<.001 for v, (_,n) in zip(mini,samples))
        shot('card', '.idea.quiet, .mini-crowd')
        storage = """()=>Object.fromEntries(Object.entries(localStorage).filter(([k])=>k.startsWith('phusa_demo_')))"""
        before = p.evaluate(storage)
        assert '20:30 · 15 lượt vào mẫu' in ask()
        result = ask('Ngày 1/1 lúc nào vắng?')
        assert '12:00 · 16 lượt vào mẫu' in result and '20:30' not in result and '06:00' not in result
        assert p.locator('#assistant-thread article').last.locator('.reply a').get_attribute('href')=='#notifications'
        shot('quiet', '#assistant-thread, .reply')
        assert 'Không có mốc mẫu' in ask('sau 18:00 ngày 1/1')
        region = '#assistant-form, #assistant-thread, .reply'
        shot('holiday', region)
        assert 'chưa có số người' in ask('đang đông không?')
        assert 'thời gian chờ máy' in ask('co phai cho may khong?')
        shot('unmeasured', region)
        if width == 390:
            assert 'ngoài giờ mở cửa' in ask('Lúc 20:30 ngày 1/1 có vắng không?')
            assert 'Bạn muốn xem lịch nào' in ask('Giờ nào vắng ngày 31/2?')
            assert '24 giờ' in ask('sau 6h lúc nào vắng?')
            assert ask('Tết phòng mở mấy giờ?') == 'Bạn muốn hỏi Tết Dương lịch hay Tết Âm lịch?'
            assert ask('tet ta gio nao vang?') == 'Mình chưa có lịch mở cửa dịp Tết Âm lịch.'
            mixed = ask('Tết Nguyên đán 1/1 lúc nào vắng?')
            assert mixed.endswith('?') and 'lượt vào' not in mixed and '07:00' not in mixed
            shot('tet', region)
            assert '07:00 – 19:00' in ask('Tết Dương lịch phòng mở mấy giờ?')
            assert '12:00 · 16 lượt vào mẫu' in ask('tet duong lich gio nao vang?')
            assert '19/01/2027' in ask('Gói của tôi còn bao nhiêu ngày?')
            assert 'Chưa có' in ask('DB Bench Press')
        assert p.evaluate(storage) == before and not errors, errors
        p.click('#reset-chat-btn')
        p.wait_for_selector('.idea.quiet')
        assert p.evaluate(storage) == before
        print('PASS normal samples, chart geometry, notice, holiday, queues, read-only and reset', width, motion)
    finally:
        p.close()


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=environ.get('PHUSA_CHROMIUM') or which('chromium'))
    for w,h in [(320,568),(390,844),(1366,768)]:
        for mode in ['no-preference','reduce']:
            run(browser,w,h,mode)
    browser.close()
