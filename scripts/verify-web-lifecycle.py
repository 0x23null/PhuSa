"""Exercise the admin review changes with production assets in isolated Chromium contexts."""
from pathlib import Path
from os import environ
from shutil import which
from sys import argv
from playwright.sync_api import sync_playwright

BASE = (argv[1] if len(argv)>1 else 'http://localhost:4173').rstrip('/')+'/'
OUT = Path(argv[2]) if len(argv)>2 else None
if OUT:
    OUT.mkdir(exist_ok=True, parents=True)


def exercise(p, width, motion):
    def go(route, selector):
        p.evaluate("r=>location.hash='admin-'+r",route)
        p.wait_for_selector(selector)
    def action(key, ref=None):
        sel = f'[data-action="{key}"]'
        if ref is not None:
            sel += f'[data-key="{ref}"]'
        if p.locator('dialog[open]').count():
            sel = 'dialog[open] '+sel
        p.locator(sel).first.click()
    def select(name, value):
        p.select_option(f'[name="{name}"]',value)
    def close():
        p.keyboard.press('Escape')
        p.locator('dialog[open]').wait_for(state='detached')
    def submit():
        p.click('dialog[open] button[type=submit]')
    def snap(name):
        p.evaluate('document.fonts.ready')
        if motion=='no-preference':
            p.wait_for_timeout(650)
        issues=p.evaluate("""() => {
          const elems = document.querySelectorAll('main,.ps-bento,.ps-bento button,.op-tabs,.op-search,.op-row,.op-summary,.op-history,.op-facts,dialog[open],dialog[open] form,.op-pair,.op-dialog label,.scan-controls')
          return [...elems].filter(e=>e.clientWidth && e.scrollWidth>e.clientWidth+2)
              .map(e=>[e.className,e.innerText.slice(0,20),e.scrollWidth-e.clientWidth])
        }""")
        assert not issues,(name,issues)
        assert p.evaluate("""()=>[...document.querySelectorAll('dialog[open]')].every(d=>{
            const r=d.getBoundingClientRect()
            return d.contains(document.activeElement) && r.top>=0 && r.bottom<=innerHeight+1
        })"""),name
        if OUT:
            p.screenshot(path=OUT/f'{width}-{motion}-{name}.png')
    def db():
        return p.evaluate("JSON.parse(localStorage.phusa_riverside_desk_v1)")

    p.add_init_script('Math.random=()=>0.02')
    p.goto(BASE+'#admin-dashboard')
    p.wait_for_selector('.ps-bento')
    p.wait_for_selector('.app-splash-overlay',state='detached')
    snap('overview')
    action('active')
    p.wait_for_selector('.op-list button')
    assert p.locator('.op-list button').count()==17
    go('dashboard','.ps-members')
    action('newMembers')
    p.wait_for_selector('.op-list button')
    assert p.locator('.op-list button').count()==3
    go('dashboard','.ps-class')
    p.locator('aside a[href="#admin-sales"]').press('Enter')
    p.locator('.op-tabs [data-key="report"]').press('Enter')
    p.wait_for_selector('.op-summary')
    p.select_option('[aria-label="Bộ lọc"]','VietQR')
    select('status','pending')
    assert p.input_value('[name=status]')=='pending'
    assert p.inner_text('.op-summary').count('3.250.000đ')==2
    snap('vietqr')
    p.focus('[data-key="PT-502"]')
    p.keyboard.press('Enter')
    snap('reconcile')
    close()
    assert p.evaluate("document.activeElement.dataset.key")=='PT-502'
    action('transaction','PT-502')
    submit()
    p.wait_for_selector('.op-empty')
    select('status','done')
    assert 'Đã đối soát' in p.inner_text('.op-results [data-key="PT-502"]')
    go('dashboard','.ps-class')
    action('tab','report')
    p.wait_for_selector('.op-summary')
    snap('report')
    select('period','day')
    assert '3.700.000đ' in p.inner_text('.op-summary')
    action('expense')
    submit()
    assert p.inner_text('dialog[open] [role=alert]')
    p.fill('[name=title]','Thay cáp máy tập')
    p.fill('[name=amount]','200000')
    select('method','Thẻ')
    submit()
    assert '3.500.000đ' in p.inner_text('.op-summary')
    p.select_option('[aria-label="Bộ lọc"]','Thẻ')
    action('transaction','PC-2')
    submit()
    assert 'Đã đối soát' in p.inner_text('.op-list')
    action('commission')
    assert '100.000đ' in p.inner_text('dialog[open]')
    snap('commission')
    close()
    go('schedule','[data-action=session]')
    action('session','17:00')
    submit()
    go('sales?tab=report','.op-summary')
    action('commission')
    assert '200.000đ' in p.inner_text('dialog[open]')
    close()
    print('PASS KPI drilldown, keyboard focus, VietQR, daily cashflow and commission',width,motion,flush=True)

    go('members?filter=Cần nhắc','[data-action=profile]')
    action('profile','0824')
    action('remind')
    select('event','session-18:30')
    assert '18:30' in p.inner_text('dialog[open] output')
    snap('reminder')
    submit()
    action('remind')
    submit()
    assert not p.locator('main [data-action=remind]').count()
    action('back')
    p.wait_for_selector('.op-search')
    assert p.input_value('.op-search select')=='Cần nhắc'
    action('profile','0419')
    action('remind')
    assert '01/01/2027' in p.inner_text('dialog[open] output')
    submit()
    go('member-detail?id=0842','.op-workouts')
    snap('profile')
    assert 'Squat 80 kg' in p.inner_text('.op-workouts')
    go('members','[data-action=create]')
    action('create')
    p.fill('[name=fullname]','Đỗ Mỹ Uyên')
    p.fill('[name=phone]','0903123444')
    submit()
    p.wait_for_selector('.op-identity')
    mid=db()['members'][0]['id']
    action('contract')
    select('plan','S1')
    select('signature','pending')
    snap('create')
    submit()
    action('pay')
    submit()
    action('order')
    snap('unsigned')
    assert 'Chưa ký' in p.inner_text('dialog[open]')
    assert db()['members'][0]['plan']=='Chưa có gói'
    action('sign')
    submit()
    close()
    action('upgrade')
    submit()
    assert 'Xác nhận' in p.inner_text('dialog[open] [role=alert]')
    snap('upgrade')
    p.check('[name=confirm]')
    submit()
    action('pay')
    submit()
    close()
    assert db()['members'][0]['plan']=='Premium'
    action('contract')
    select('plan','P1')
    submit()
    action('pay')
    submit()
    close()
    assert db()['members'][0]['expiry']=='2027-02-28'
    action('contract')
    select('plan','T5')
    submit()
    action('pay')
    submit()
    close()
    assert db()['members'][0]['credits']==5
    action('freeze')
    select('days','7')
    submit()
    go('qr-scanner','.scan-controls select')
    p.select_option('.scan-controls select',mid)
    assert 'bảo lưu' in p.inner_text('#result-state-title')
    p.click('#result-primary-btn')
    submit()
    action('transfer')
    select('to','0675')
    p.check('[name=confirm]')
    snap('transfer')
    receipts=db()['receipts']
    submit()
    assert db()['receipts']==receipts
    assert db()['members'][0]['credits']==0
    assert next(m for m in db()['members'] if m['id']=='0675')['credits']==5
    if width==768:
        notice=p.locator('#screen-viewport .op-notice').bounding_box()
        nav=p.locator('#screen-viewport aside nav').bounding_box()
        assert notice['y']>nav['y']+nav['height'], (notice,nav)
    p.click('main .op-events summary')
    snap('history')
    action('back')
    p.wait_for_selector('.scan-controls select')
    assert 'Đã chuyển' in p.inner_text('#result-state-title')
    assert p.get_attribute('[data-scan=expired]', 'aria-pressed')=='false'
    snap('qr')
    p.select_option('.scan-controls select','0675')
    assert 'Được vào' in p.inner_text('#result-state-title')
    p.click('#result-primary-btn')
    p.reload()
    p.wait_for_selector('.scan-controls select')
    p.select_option('.scan-controls select','0675')
    assert p.is_disabled('#result-primary-btn')
    assert db()['entries']==['0675']
    print('PASS reminders, creation, signing after payment, upgrade, renewal, hold, transfer, scanner',width,motion,flush=True)


if __name__=='__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=environ.get('PHUSA_CHROMIUM') or which('chromium'))
        for w,h,motion in [(768,768,'reduce'),(1366,768,'no-preference'),(1440,1000,'reduce')]:
            page=browser.new_page(viewport={'width':w,'height':h},reduced_motion=motion)
            page.set_default_timeout(10500)
            errors=[]
            page.on('pageerror',lambda e:errors.append(str(e)))
            try:
                exercise(page,w,motion)
                assert not errors,errors
            except Exception:
                print('Failed at',page.url,errors)
                if OUT:
                    page.screenshot(path=OUT/'failure.png')
                raise
            finally:
                page.close()
        browser.close()
