"""Run against the built web demo, optionally passing a base URL and screenshot folder."""
from pathlib import Path
from os import environ
from shutil import which
from sys import argv
from playwright.sync_api import sync_playwright

BASE = (argv[1] if len(argv)>1 else 'http://localhost:4173').rstrip('/')+'/'
OUT = Path(argv[2]) if len(argv)>2 else None
if OUT:
    OUT.mkdir(exist_ok=True, parents=True)


def workflows(p):
    def go(route, selector):
        p.evaluate("r=>location.hash='admin-'+r",route)
        p.wait_for_selector(selector)
    def act(action, key=None):
        selector = f'[data-action="{action}"]'
        if key is not None:
            selector+=f'[data-key="{key}"]'
        if p.locator('dialog[open]').count():
            selector='dialog[open] '+selector
        p.locator(selector).first.click()
    def select(name, value):
        p.select_option(f'dialog[open] [name="{name}"]',value)
    def submit():
        p.click('.op-dialog[open] button[type=submit]')
    def close():
        p.keyboard.press('Escape')
        p.locator('dialog[open]').wait_for(state='detached')
    def db():
        return p.evaluate("JSON.parse(localStorage.getItem('phusa_riverside_desk_v1'))")
    def member(mid):
        return next(r for r in db()['members'] if r['id']==mid)
    def snap(name):
        if OUT:
            p.wait_for_timeout(260)
            p.screenshot(path=OUT/(name+'.png'))

    p.goto(BASE+'#admin-members')
    p.wait_for_selector('.op-search')
    p.fill('.op-search input','khongcoketqua')
    p.wait_for_selector('.op-empty')
    p.fill('.op-search input','minh tuan')
    p.select_option('.op-search select','Sắp hết hạn')
    act('profile','0419')
    assert 'Trần Minh Tuấn' in p.inner_text('.op-identity')
    act('back')
    assert p.input_value('.op-search input')=='minh tuan'
    act('create')
    assert p.locator('dialog [name=fullname]').evaluate('el=>el===document.activeElement')
    close()
    assert p.locator('[data-action=create]').evaluate('el=>el===document.activeElement')
    assert p.input_value('.op-search select')=='Sắp hết hạn'
    act('create')
    p.fill('dialog [name=fullname]','Nguyễn Hải Yến')
    p.fill('dialog [name=phone]','0908123412')
    submit()
    assert 'đã được' in p.inner_text('dialog[open] [role=alert]')
    p.fill('dialog [name=phone]','0905123123')
    submit()
    p.wait_for_selector('.op-identity')
    mid=db()['members'][0]['id']
    assert member(mid)['name']=='Nguyễn Hải Yến'
    act('contract')
    assert p.input_value('dialog [name=member]')==mid
    select('plan','P3')
    submit()
    order=db()['orders'][0]['id']
    act('pay')
    p.fill('[name=amount]','2400001')
    submit()
    assert 'vượt' in p.inner_text('dialog[open] [role=alert]')
    p.fill('[name=amount]','400000')
    select('method','Thẻ')
    submit()
    assert '400.000đ' in p.inner_text('.op-ticket')
    close()
    assert member(mid)['plan']=='Chưa có gói'
    go('sales?tab=due','.op-results')
    assert '2.000.000đ' in p.inner_text(f'[data-key="{order}"]')
    act('order',order)
    snap('balance')
    act('pay')
    assert p.input_value('[name=amount]')=='2000000'
    submit()
    assert '2.000.000đ' in p.inner_text('.op-ticket')
    act('profile',mid)
    assert member(mid)['expiry']=='2027-03-29'
    act('chooseLocker')
    select('locker','A01')
    submit()
    assert 'A01' in p.inner_text('.op-facts')
    act('freeze')
    submit()
    assert 'Trả tủ' in p.inner_text('dialog[open] [role=alert]')
    close()
    go('lockers','[data-key=A01]')
    assert 'Hải Yến' in p.inner_text('[data-key=A01]')
    act('locker','A01')
    submit()
    act('locker','A01')
    act('maintenance')
    submit()
    assert 'Bảo trì' in p.inner_text('[data-key=A01]')
    act('locker','A01')
    submit()
    assert 'Trống' in p.inner_text('[data-key=A01]')
    print('PASS member → contract → partial → settlement → locker',flush=True)

    go('sales?tab=products','[data-key=SP03]')
    act('product','SP03')
    act('stock')
    p.fill('[name=qty]','2')
    submit()
    act('product','SP03')
    act('sell')
    select('member',mid)
    p.fill('[name=qty]','3')
    submit()
    assert 'tồn kho' in p.inner_text('dialog[open] [role=alert]')
    p.fill('[name=qty]','2')
    p.click('[data-add]')
    p.click('[data-remove]')
    p.click('[data-add]')
    p.locator('.op-cart-row').last.locator('select').select_option('SP01')
    p.locator('.op-cart-row').last.locator('input').fill('2')
    assert '390.000đ' in p.inner_text('dialog[open] output')
    snap('basket')
    submit()
    assert '390.000đ' in p.inner_text('.op-ticket')
    assert db()['products'][2]['stock']==0
    snap('pos')
    close()
    go('dashboard','.op-overview')
    assert '6.840.000đ' in p.inner_text('.op-overview')
    act('tab','receipts')
    assert p.input_value('.op-search select')=='Hôm nay'
    assert '390.000đ' in p.inner_text('.op-list')
    print('PASS inventory → sale → receipt → dashboard',flush=True)

    go('schedule','[data-action=book]')
    act('book')
    select('member','0911')
    select('coach','3')
    submit()
    assert 'đã có lịch' in p.inner_text('dialog[open] [role=alert]')
    select('coach','1')
    submit()
    assert 'Đã đặt' in p.inner_text('.op-dialog')
    ref=next(r['id'] for r in db()['sessions'] if r['member']=='0911')
    submit()
    act('session',ref)
    submit()
    assert member('0911')['credits']==3
    act('session',ref)
    assert 'Hoàn thành' in p.inner_text('.op-dialog')
    assert not p.locator('dialog[open] [type=submit]').count()
    close()
    p.click('[data-slot="1-2"]')
    p.locator('[data-attend]').first.select_option('present')
    p.locator('[data-attend]').nth(1).select_option('absent')
    p.click('#save-attendance')
    act('session','10:30')
    submit()
    assert member('0520')['credits']==2
    p.reload()
    p.click('[data-slot="1-2"]')
    assert p.locator('[data-attend]').first.input_value()=='present'
    assert p.locator('[data-attend]').nth(1).input_value()=='absent'
    snap('attendance')
    close()
    p.click('[data-slot="3-2"]')
    p.click('#admin-cancel-class-btn')
    assert p.get_attribute('[data-slot="3-2"]','data-status')=='cancelled'
    p.evaluate("location.hash='my-bookings'")
    p.wait_for_selector('#upcoming')
    assert 'Yoga phục hồi' not in p.inner_text('#upcoming')
    go('schedule','[data-slot="3-2"]')
    p.click('[data-slot="3-2"]')
    p.click('#admin-cancel-class-btn')
    assert p.get_attribute('[data-slot="3-2"]','data-status')=='open'
    print('PASS booking → arrive → debit once, attendance reload, cancel/restore',flush=True)

    go('qr-scanner','#result-primary-btn')
    p.click('[data-scan=expired]')
    p.click('#result-primary-btn')
    select('plan','P1')
    submit()
    act('pay')
    submit()
    close()
    act('back')
    assert p.inner_text('#result-member-id').endswith('0675')
    p.click('#result-primary-btn')
    assert p.is_disabled('#result-primary-btn')
    assert db()['entries']==['0675']
    p.click('[data-scan=frozen]')
    p.click('#result-primary-btn')
    submit()
    assert not member('0308')['frozen']
    act('back')
    assert 'Được vào' in p.inner_text('#result-state-title')
    print('PASS QR → renew/unfreeze → original scan → gate',flush=True)

    go('staff','[data-permissions]')
    p.click('[data-staff="6"]')
    p.click('[data-permissions]')
    p.check('[name=grant][value=sales]')
    p.uncheck('[name=grant][value=members]')
    p.click('.team-permissions .solid')
    p.reload()
    p.click('[data-staff="6"]')
    p.click('[data-permissions]')
    assert p.is_checked('[name=grant][value=sales]')
    assert not p.is_checked('[name=grant][value=members]')
    close()
    p.click('[data-preview]')
    p.wait_for_selector('.op-preview')
    go('sales','.op-results')
    assert not p.locator('aside a[href="#admin-members"]').count()
    act('order','HD-104')
    assert not p.locator('dialog [data-action=profile]').count()
    close()
    go('members','.op-empty')
    assert not p.locator('.op-list').count()
    p.click('.op-preview button')
    p.wait_for_selector('.team')
    assert 'Vũ Khánh An' in p.inner_text('.team-pass')
    print('PASS save, preview, direct route denial and exit',flush=True)


def cross_tab(browser):
    context=browser.new_context(viewport={"width":1366,"height":768},reduced_motion='reduce')
    a,b=context.new_page(),context.new_page()
    for page in (a,b):
        page.set_default_timeout(6000)
        page.goto(BASE+'#admin-sales?tab=due')
        page.click('[data-key="HD-103"]')
        page.click('[data-action=pay][data-key="HD-103"]')
        page.fill('[name=amount]','100000')
    a.click('dialog[open] [type=submit]')
    a.wait_for_selector('.op-ticket')
    b.locator('dialog[open] [type=submit]:disabled').wait_for()
    assert 'đã thay đổi' in b.inner_text('dialog[open] [role=alert]')
    b.keyboard.press('Escape')
    b.locator('[data-key="HD-103"]',has_text='790.000đ').wait_for()
    b.click('[data-key="HD-103"]')
    b.click('dialog [data-action=pay]')
    assert b.input_value('[name=amount]')=='790000'
    context.close()
    print('PASS cross-tab payment conflict and refresh')


if __name__=='__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=environ.get('PHUSA_CHROMIUM') or which('chromium'))
        page=browser.new_page(viewport={'width':1366,'height':768},reduced_motion='reduce')
        page.set_default_timeout(4800)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        try:
            workflows(page)
            cross_tab(browser)
            assert not errors,errors
        except Exception:
            print('Failed at',page.url,errors)
            if OUT:
                page.screenshot(path=OUT/'failure.png')
            raise
        finally:
            browser.close()
