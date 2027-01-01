"""Run the staff demo against a Vite build. Pass URL and optional evidence directory."""
from os import environ
from pathlib import Path
from shutil import which
from sys import argv
from playwright.sync_api import sync_playwright

BASE = (argv[1] if len(argv)>1 else 'http://localhost:4173').rstrip('/')+'/'
OUT = Path(argv[2]) if len(argv)>2 else None
if OUT:
    OUT.mkdir(exist_ok=True, parents=True)


def scenario(browser, w, h, motion):
    context = browser.new_context(viewport=dict(width=w, height=h), reduced_motion=motion)
    p = context.new_page()
    errors = []
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.set_default_timeout(7000)
    def action(value):
        return p.locator('[data-sw="'+value+'"]').first
    def click(*actions):
        for value in actions:
            action(value).click()
    def content():
        return p.inner_text('.staff-app')
    def db():
        return p.evaluate("JSON.parse(localStorage.getItem('phusa_riverside_desk_v1'))")
    def snap(name):
        assert 'DEMO · 29/12' not in content()
        heading = {'manager':'Phân công lớp', 'reception':'Lịch PT', 'pt':'Khách của tôi',
                   'group':'Hôm nay · 29/12', 'coach':'PT'}.get(name)
        if heading:
            assert heading in p.locator('.staff-app h2').all_text_contents(), name
        p.wait_for_function("()=>document.querySelector('.staff-app main').getAnimations().every(a=>a.playState!=='running')")
        p.wait_for_timeout(80)
        overflow = p.evaluate("""()=>[...document.querySelectorAll('.staff-app,.staff-app main,.sw-row,.sw-options,.sw-top,.sw-action,.sw-hero strong,.sw-hero p,.sw-stats')]
            .filter(el=>el.clientWidth && (el.scrollWidth > el.clientWidth+1 || el.getBoundingClientRect().right>innerWidth+1))
            .map(el=>[el.className,el.scrollWidth,el.clientWidth])""")
        assert not overflow, (name,w,overflow)
        if OUT:
            p.screenshot(path=str(OUT/f'{w}-{motion}-{name}.png'))
    p.goto(BASE+'#settings')
    p.locator('a[href="#staff-workspace"]').first.click()
    action('as:manager:0').wait_for()
    p.wait_for_timeout(4400)
    p.evaluate("localStorage.setItem('phusa_demo_name','Minh')")
    snap('selector')
    click('deny:7')
    assert 'Không có quyền' in content()
    snap('expired')
    click('as:manager:0')
    assert 'Ngoài giờ đã khai báo' in content() and 'Trong giờ khai báo' in content()
    snap('manager')
    click('contracts:')
    snap('contracts')
    p.keyboard.press('Escape')
    click('person:1')
    snap('coach')
    click('renew:1')
    snap('renew')
    click('do:renew')
    assert 'Đã gia hạn' in content() and not action('renew:1').count()
    snap('history')
    click('back','person:3','settle:3','do:settle')
    assert 'Đã đối soát' in content()
    snap('settled')
    click('back','saleSeat:','do:saleSeat','switch','as:reception:6')
    assert 'Thu tiền' not in content()
    snap('reception')
    click('members:')
    search = p.get_by_role('searchbox')
    search.fill('zzxxxx')
    assert p.locator('.sw-empty').is_visible()
    snap('empty')
    search.fill('0842')
    click('member:0842','do:visit','do:assign')
    assert db()['entries']==['0842'] and db()['lockers'][0]['member']=='0842'
    snap('checked-in')
    click('do:release')
    assert not db()['lockers'][0]['member']
    p.locator('input[name=time][value="19:30"] + span').click()
    click('do:book')
    assert any(s['time']=='19:30' for s in db()['sessions'] if 'time' in s)
    snap('booked')
    click('switch','as:pt:3')
    assert not action('session:17:00').count()
    snap('pt')
    click('session:18:30','do:arrive')
    snap('arrived')
    click('do:complete')
    assert not action('do:complete').count()
    p.fill('textarea','Squat 45 kg · 3 hiệp')
    p.keyboard.press('Tab')
    assert action('do:note').evaluate('e=>e===document.activeElement')
    snap('note')
    p.keyboard.press('Enter')
    assert next(s for s in db()['sessions'] if s['id']=='18:30')['coachNote']=='Squat 45 kg · 3 hiệp'
    snap('completed')
    click('switch','as:class:5')
    assert 'Zumba' not in content() and 'Pilates' not in content()
    snap('group')
    click('roster:1-0')
    assert 'Ngoài giờ đã khai báo' in content()
    snap('coverage')
    p.locator('input[value=present]+span').first.click()
    snap('morning')
    click('do:roll')
    assert 'present' in db()['attendance']['1-0'].values()
    click('back','roster:1-2')
    assert 'Ngoài giờ' not in content()
    p.locator('input[value=absent]+span').first.click()
    click('do:roll')
    assert 'absent' in db()['attendance']['1-2'].values()
    snap('evening')
    click('switch','as:class:4','roster:3-1')
    assert '3 chờ' in content() and not action('do:roll').count()
    p.locator('.sw-row').last.scroll_into_view_if_needed()
    snap('waitlist')
    click('switch','as:sales:10')
    snap('sale')
    click('payment:HD-103')
    p.fill('input[name=amount]','-1')
    click('do:pay')
    assert p.locator('.sw-alert.sw-warn').is_visible()
    snap('validation')
    p.fill('input[name=amount]','50000')
    p.locator('input[value=VietQR]+span').click()
    click('do:pay')
    assert db()['receipts'][0]['amount']==50000 and db()['receipts'][0]['method']=='VietQR'
    snap('receipt')
    if w==390:
        # Desktop reads both real slot marks and changes one while the coach is open.
        click('switch','as:class:5','roster:1-2')
        other=context.new_page()
        other.set_viewport_size(dict(width=1366,height=768))
        other.goto(BASE+'#admin-schedule')
        other.click('[data-slot="1-2"]')
        mark=other.locator('[data-attend]').first
        assert mark.input_value()=='absent'
        mark.select_option('present')
        other.click('#save-attendance')
        p.wait_for_function("document.querySelector('input[value=present]').checked")
        other.evaluate("""()=>{const d=JSON.parse(localStorage.getItem('phusa_staff_riverside_v1'));
          d.find(r=>r.id===5).paused=true;localStorage.setItem('phusa_staff_riverside_v1',JSON.stringify(d))}""")
        p.wait_for_selector('h1:text("Không thể truy cập")')
        assert not action('do:roll').count()
        snap('revoked')
        other.close()
    click('back')
    if action('switch').count():
        click('switch')
    click('reset:','confirm-reset')
    assert p.evaluate("!localStorage.getItem('phusa_staff_riverside_v1') && !localStorage.getItem('phusa_riverside_desk_v1') && localStorage.getItem('phusa_demo_name')==='Minh'")
    click('exit')
    p.wait_for_url('**/#settings')
    p.goto(BASE+'#staff-workspace?role=class&id=5&slot=1-1')
    p.wait_for_selector('.sw-alert')
    assert 'Không có quyền' in content() and not action('do:roll').count()
    assert not errors, errors
    print('PASS roles, scoped data, keyboard, mutations, exit, deep link',w,h,motion,flush=True)
    context.close()


with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=environ.get('PHUSA_CHROMIUM') or which('chromium'))
    for motion in ['no-preference','reduce']:
        for w,h in [(320,568),(390,844)]:
            scenario(browser,w,h,motion)
    browser.close()
