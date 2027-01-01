"""Run against a built preview. Seed one legacy enrolment in an isolated browser tab."""
from os import environ
from pathlib import Path
from shutil import which
from sys import argv

from playwright.sync_api import expect, sync_playwright

BASE = (argv[1] if len(argv) > 1 else 'http://localhost:4173').rstrip('/') + '/'
OUT = Path(argv[2]) if len(argv) > 2 else None
WARNING = 'Ngoài giờ mở cửa · 07:00 – 19:00'
if OUT:
    OUT.mkdir(exist_ok=True, parents=True)


def run(browser, width, height, mode):
    touch = width < 768
    p = browser.new_page(viewport=dict(width=width, height=height), reduced_motion=mode,
                         is_mobile=touch, has_touch=touch)
    errors = []
    p.on('pageerror', lambda err: errors.append(str(err)))
    p.set_default_timeout(9500)
    loc = p.locator

    def go(route, selector):
        p.evaluate('hash=>location.hash=hash', route)
        loc(selector).first.wait_for()

    def shot(name, target):
        target.scroll_into_view_if_needed()
        p.wait_for_timeout(520 if mode == 'no-preference' else 130)
        overflow = p.eval_on_selector_all(
            '.class-hours,.cs-class-card,.mb-booking-card,.sw-row,.agenda-row,dialog[open],.agenda-hours',
            """els=>els.filter(e=>e.clientWidth && e.scrollWidth>e.clientWidth+1).map(e=>e.className)""")
        assert not overflow, (width, name, overflow)
        expect(target).to_be_in_viewport(ratio=0.95)
        if OUT:
            p.screenshot(path=OUT/f'{width}-{mode}-{name}.png')

    def staff(action):
        return loc('[data-sw="'+action+'"]').first

    def ask(q):
        composer = loc('#assistant-input')
        composer.fill(q)
        composer.press('Enter')
        turn = loc('#assistant-thread article').last
        turn.locator('.tool-history').wait_for()
        return turn

    p.goto(BASE+'#class-schedule')
    loc('[data-day="4"]').click()
    p.wait_for_selector('.app-splash-overlay', state='detached')
    p.evaluate('document.fonts.ready')
    p.wait_for_selector('#admin-notice', state='detached')
    card = loc('.cs-class-card[href*="4-2"]')
    expect(card).to_contain_text(WARNING)
    expect(card).to_contain_text('Ngưng đặt')
    expect(loc('.cs-class-card[href*="4-1"]')).not_to_contain_text(WARNING)
    shot('listing', card)
    if touch:
        assert card.locator('.class-hours').evaluate('e=>e.getBoundingClientRect().bottom < innerHeight-72')
    card.tap() if touch else card.press('Enter')
    detail = loc('[data-class=time] + .class-hours')
    expect(detail).to_have_text(WARNING)
    shot('detail', detail)
    book = loc('#cd-book-btn')
    expect(book).to_be_hidden()
    expect(book).to_be_disabled()
    book.evaluate("b=>{b.disabled=false;b.hidden=false;b.click()}")
    expect(loc('#cd-confirmed-banner')).to_be_hidden()
    go('my-bookings', '#upcoming')
    expect(loc('#upcoming')).not_to_contain_text('01/01')
    go('class-detail?slot=forged', '.book-empty')
    expect(book).to_have_count(0)
    go('class-detail?slot=1-2', '#cd-book-btn')
    book.click()
    expect(loc('#cd-confirmed-banner')).to_be_visible()
    loc('#cd-cancel-btn').click()
    expect(book).to_be_enabled()
    go('class-detail?slot=3-1', '#cd-book-btn')
    expect(book).to_have_text('Vào danh sách chờ')
    book.click()
    expect(loc('[data-class=confirmed]')).to_have_text('Đang chờ chỗ')
    loc('#cd-cancel-btn').click()
    go('assistant-hub', '#assistant-input')
    result = ask('Lớp ngày 31/02')
    expect(result).to_contain_text('xác nhận lại')
    expect(result.locator('.ai-confirm')).to_have_count(0)
    loc('#reset-chat-btn').click()
    result = ask('Tìm lớp Yoga ngày 01/01')
    expect(result).to_contain_text('Chưa có lớp phù hợp')
    expect(result.locator('.ai-confirm')).to_have_count(0)
    shot('assistant', result.locator('.reply p'))
    loc('#reset-chat-btn').click()
    result = ask('Tìm lớp ngày 01/01')
    expect(result.locator('[role=radio]')).to_have_count(1)
    expect(result).to_contain_text('Pilates thảm')
    result.locator('.ai-confirm').click()
    go('my-bookings', '#upcoming')
    pilates = loc('#upcoming article', has_text='Pilates thảm')
    expect(pilates).to_contain_text('01/01')
    pilates.locator('button').click()

    # Web bookings are tab-local. Read the same JS module as the built app;
    # no storage reset, application test hook or modified production fixture.
    p.evaluate("""async()=>{
      const url=performance.getEntriesByType('resource').find(e=>e.name.includes('/bookingState-')).name
      const values=Object.values(await import(url))
      const old=values.find(v=>v instanceof Set && v.has('3-2'))
      const slot=values.find(v=>Array.isArray(v)&&v.some(s=>s.key==='4-2')).find(s=>s.key==='4-2')
      if (old.has(slot.key)) throw Error('unexpected pre-existing enrolment')
      slot.full=true
      window.seedOld=()=>{slot.full=false;old.add(slot.key)}
    }""")
    go('class-detail?slot=4-2', '.class-hours')
    expect(book).to_be_hidden()
    book.evaluate("b=>{b.disabled=false;b.hidden=false;b.click()}")
    expect(loc('#cd-confirmed-banner')).to_be_hidden()
    p.evaluate('seedOld()')
    go('my-bookings', '#upcoming .class-hours')
    saved = loc('article.mb-booking-card', has_text=WARNING)
    expect(saved).to_contain_text('Đã đặt')
    shot('saved', saved)
    go('class-detail?slot=4-2', '#cd-cancel-btn')
    expect(detail).to_have_text(WARNING)
    shot('retained', loc('#cd-confirmed-banner'))
    go('staff-workspace', '[data-sw="as:manager:0"]')
    staff('as:manager:0').click()
    alert = loc('.sw-row', has_text=WARNING)
    expect(alert).to_contain_text('01/01')
    shot('manager', alert)
    alert.click()
    expect(loc('.staff-app')).to_contain_text(WARNING)
    staff('switch').click()
    staff('as:class:5').click()
    expect(staff('roster:1-0')).to_contain_text('Ngoài giờ đã khai báo')
    expect(staff('roster:1-2')).not_to_contain_text('Ngoài giờ')
    expect(staff('roster:4-2')).to_contain_text(WARNING)
    shot('coach', staff('roster:4-2'))
    staff('roster:4-2').click()
    expect(loc('.staff-app')).to_contain_text('8/12')
    expect(staff('do:roll')).to_have_count(0)
    shot('roster', p.get_by_text(WARNING, exact=True).first)
    if not touch:
        sel = '.agenda-row[data-slot="4-2"]'
        row = loc(sel)
        go('admin-schedule', sel)
        expect(row).to_have_attribute('data-booked','8')
        loc('[data-show=open]').click()
        expect(row).to_be_hidden()
        expect(loc('[data-slot="4-1"]')).to_be_visible()
        loc('[data-show=all]').click()
        shot('admin', row)
        row.press('Enter')
        dialog = loc('.class-dialog[open]')
        expect(dialog.locator('.agenda-hours')).to_have_text(WARNING)
        expect(dialog.locator('.op-roll label')).to_have_count(8)
        expect(loc('#save-attendance')).to_be_hidden()
        shot('admin-roster', dialog.locator('.agenda-hours'))
        p.keyboard.press('Escape')
        expect(dialog).to_have_count(0)
        expect(row).to_be_focused()
        row.click()
        loc('#admin-cancel-class-btn').click()
        expect(row).to_have_attribute('data-status','cancelled')
        expect(row.locator('.agenda-hours')).to_be_hidden()
        go('class-detail?slot=4-2','#cd-spots-badge')
        expect(loc('#cd-spots-badge')).to_have_text('Đã huỷ lớp')
        expect(book).to_be_hidden()
        go('admin-schedule',sel)
        row.click()
        expect(dialog.locator('.agenda-hours')).to_be_hidden()
        loc('#admin-cancel-class-btn').click()
        expect(row.locator('.agenda-hours')).to_be_visible()
        expect(row).to_have_attribute('data-booked','8')
    go('my-bookings', '#upcoming .class-hours')
    saved.locator('button').click()
    expect(saved).to_have_count(0)
    go('class-detail?slot=4-2', '.class-hours')
    expect(book).to_be_hidden()
    if not touch:
        go('admin-schedule',sel)
        expect(row).to_have_attribute('data-booked','7')
    assert not errors, errors
    print('PASS hours, forged join/waitlist, assistant, saved booking, scoped views',width,mode)
    p.close()


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=environ.get('PHUSA_CHROMIUM') or which('chromium'))
    for w,h in [(320,568),(390,844),(768,768),(1366,768)]:
        for motion in ['no-preference','reduce']:
            run(browser,w,h,motion)
    browser.close()
