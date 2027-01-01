"""Built preview and optional evidence directory. Tab-only legacy and zero-credit fixtures."""
from os import environ
from pathlib import Path
from shutil import which
from sys import argv

from playwright.sync_api import expect, sync_playwright

BASE = (argv[1] if len(argv) > 1 else 'http://localhost:4173').rstrip('/') + '/'
OUT = Path(argv[2]) if len(argv) > 2 else None
if OUT:
    OUT.mkdir(exist_ok=True, parents=True)


def run(browser, width, height, motion):
    touch = width < 768
    p = browser.new_page(viewport=dict(width=width, height=height), reduced_motion=motion,
                         is_mobile=touch, has_touch=touch)
    p.set_default_timeout(9000)
    errors = []
    p.on('pageerror', lambda err: errors.append(str(err)))
    loc = p.locator
    drawer = loc('.pt-drawer:not([inert])')
    confirm = drawer.locator('.pt-confirm')
    balance = loc('#pt-package-count')
    warning = 'Ngoài giờ mở cửa · 07:00 – 19:00'

    def go(page, selector):
        p.evaluate('hash=>location.hash=hash', page)
        loc(selector).first.wait_for()
        settle()

    def settle():
        p.wait_for_timeout(580 if motion == 'no-preference' else 130)

    def press(item):
        if touch:
            item.tap()
        else:
            item.press('Enter')
        settle()

    def day(i):
        return drawer.locator('.pt-day-btn').nth(i)

    def slot(t):
        return drawer.locator(f'[data-slot="{t}"]')

    def shot(name, target):
        p.evaluate('document.fonts.ready')
        settle()
        expect(target).to_be_in_viewport(ratio=.98)
        box = target.bounding_box()
        if touch:
            assert box['y']+box['height'] < height-65, (name, box)
        else:
            frame = loc('.device-frame').bounding_box()
            assert frame['y'] >= 0 and frame['y'] + frame['height'] <= height + 1, (name, frame)
        overflow = p.eval_on_selector_all('.pt-options,.pt-day-btn,.pt-slot-btn,.pt-confirm,.mb-booking-card',
            """els=>els.filter(e=>e.clientWidth && e.scrollWidth>e.clientWidth+1).map(e=>e.className)""")
        assert not overflow, (width,name,overflow)
        if OUT:
            p.screenshot(path=OUT/f'{width}-{motion}-{name}.png')

    def forge():
        confirm.evaluate('b=>{b.disabled=false;b.click()}')
        expect(confirm).to_be_disabled()

    p.goto(BASE+'#pt-booking')
    expect(confirm).to_have_text('Đã đặt buổi PT')
    p.wait_for_selector('.app-splash-overlay',state='detached')
    p.wait_for_selector('#admin-notice',state='detached')
    expect(balance).to_have_text('Còn 6 buổi PT')
    expect(day(2)).to_have_attribute('aria-pressed','true')
    expect(slot('09:00')).to_have_attribute('aria-pressed','true')
    forge()
    for t in ['07:00','14:00']:
        expect(slot(t)).to_be_disabled()
        slot(t).evaluate('b=>{b.disabled=false;b.click()}')
        expect(slot(t)).to_be_disabled()
        expect(slot('09:00')).to_have_attribute('aria-pressed','true')
    press(slot('18:30'))
    expect(confirm).to_be_enabled()
    press(day(1))
    expect(slot('18:30')).to_be_disabled()
    expect(slot('18:30')).to_have_attribute('aria-pressed','true')
    expect(confirm).to_have_text('Kết thúc sau giờ đóng cửa')
    expect(drawer.locator('h3')).to_contain_text('07:00 – 19:00')
    expect(slot('17:00')).to_be_enabled()
    forge()
    shot('blocked',confirm)
    press(day(2))
    expect(slot('18:30')).to_have_attribute('aria-pressed','true')
    expect(confirm).to_be_enabled()
    # Forged date or slot must not fall through to the previous valid selection.
    for button, fake in [(day(2),'T7 · 01/01'),(slot('18:30'),'10:00')]:
        old = button.inner_text()
        button.evaluate('(b,t)=>b.textContent=t',fake)
        confirm.evaluate('b=>b.click()')
        button.evaluate('(b,t)=>b.textContent=t',old)
        expect(balance).to_have_text('Còn 6 buổi PT')
    press(day(1))
    press(slot('17:00'))
    expect(confirm).to_be_enabled()
    shot('valid',confirm)
    press(confirm)
    expect(confirm).to_have_text('Đã đặt buổi PT')
    forge()
    expect(balance).to_have_text('Còn 5 buổi PT')
    press(loc('.pt-card').nth(1))
    expect(slot('17:00')).to_have_attribute('aria-pressed','true')
    expect(slot('18:30')).to_be_disabled()
    press(loc('.pt-card').nth(2))
    expect(day(3)).to_have_attribute('aria-pressed','true')
    expect(slot('10:00')).to_have_attribute('aria-pressed','true')
    expect(slot('10:30')).to_have_count(0)
    press(day(1))
    expect(slot('18:30')).to_be_disabled()
    shot('thang',confirm)
    press(loc('.pt-card').first)
    expect(day(1)).to_have_attribute('aria-pressed','true')
    expect(slot('17:00')).to_have_attribute('aria-pressed','true')
    expect(confirm).to_be_disabled()
    # Retained, detached controls cannot mutate a later screen.
    press(day(0))
    stale = confirm.element_handle()
    go('my-bookings','#upcoming')
    stale.evaluate('b=>b.click()')
    expect(loc('#upcoming article',has_text='PT 1:1')).to_have_count(2)
    booked = loc('#upcoming article',has_text='17:00, T6 · 01/01')
    expect(booked.locator('.class-hours')).to_have_count(0)
    booked.locator('button').click()
    # Use the same in-memory singleton as the app, without shipping a test hook.
    p.evaluate("""async()=>{
      const url=performance.getEntriesByType('resource').find(e=>e.name.includes('/bookingState-')).name
      const values=Object.values(await import(url))
      window.ptFixture=values.find(v=>v instanceof Set && v.has('09:00, T7 · 02/01 với Trần Quốc Anh'))
      if(ptFixture.size!==1)throw Error('unexpected PT balance')
      ptFixture.add('18:30, T6 · 01/01 với Lê Đức Thắng')
    }""")
    go('pt-booking','#pt-book-btn')
    expect(balance).to_have_text('Còn 5 buổi PT')
    go('my-bookings','#upcoming')
    legacy = loc('#upcoming article',has_text=warning)
    expect(legacy).to_contain_text('Lê Đức Thắng')
    # Scroll the member list only. Scrolling outer ancestors can crop
    # the scaled desktop presentation even though the list has room.
    legacy.evaluate("""e=>{
      const list=e.closest('.app-scroll-area')
      const scale=list.getBoundingClientRect().height/list.offsetHeight
      const top=(e.getBoundingClientRect().top-list.getBoundingClientRect().top)/scale
      list.scrollTop+=Math.max(0,top+(e.offsetHeight-list.clientHeight)/2)
    }""")
    shot('legacy',legacy.locator('button'))
    legacy.locator('button').evaluate('b=>{b.click();b.click()}')
    expect(legacy).to_have_count(0)
    go('pt-booking','#pt-book-btn')
    expect(balance).to_have_text('Còn 6 buổi PT')
    p.evaluate("""()=>{
      for(const day of ['T5 · 31/12','CN · 03/01'])
        for(const time of ['09:00','10:30','17:00'])
          ptFixture.add(time+', '+day+' với Nguyễn Mai Linh')
    }""")
    press(slot('18:30'))
    expect(confirm).to_have_text('Đã dùng hết gói PT')
    forge()
    assert p.evaluate('ptFixture.size')==7
    go('class-detail?slot=4-2','.class-hours')
    expect(loc('.class-hours')).to_have_text(warning)
    expect(loc('#cd-book-btn')).to_be_hidden()
    assert not errors,errors
    print('PASS PT switches, guards, trainer defaults, old booking refund and group isolation',width,motion)
    p.close()


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=environ.get('PHUSA_CHROMIUM') or which('chromium'))
    for w,h in [(320,568),(390,844),(1366,768)]:
        for mode in ['reduce','no-preference']:
            run(browser,w,h,mode)
    browser.close()
