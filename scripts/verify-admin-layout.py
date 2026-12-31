"""Check admin layouts. Optional arguments are the preview URL and a screenshot folder."""
from os import environ
from pathlib import Path
from shutil import which
from sys import argv
from playwright.sync_api import sync_playwright

BASE = (argv[1] if len(argv)>1 else 'http://localhost:4173').rstrip('/')+'/'
OUT = Path(argv[2]) if len(argv)>2 else None
if OUT:
    OUT.mkdir(exist_ok=True, parents=True)

SCREENS = {
    'dashboard': '.op-overview',
    'members': '[data-key="0842"]',
    'member-detail?id=0520': '.op-identity',
    'sales': '[data-key="HD-104"]',
    'sales?tab=products': '[data-key=SP01]',
    'lockers': '[data-key=A01]',
    'schedule': '.agenda-row',
    'qr-scanner': '.scan-controls',
    'staff': '.team-grid',
}
WATCH = ('aside nav,.desk-page,.op-panel,.op-row,.pt-agenda,.agenda-row,'
         '.team-grid,.team-person,.team-row,.op-overview,.op-facts,.desk,'
         '.op-lockers,.pt-appointment,.scan-controls,.team-pass,.op-cart-row,'
         '.team-editor form,dialog[open],.op-dialog[open] form,.op-identity')


def capture(page, name):
    size = page.viewport_size
    page.evaluate("document.fonts.ready")
    if size["width"] >= 768:
        assert page.locator('.prototype-notice:visible').count() >= 1
        overflow = page.evaluate("""sel=>[...document.querySelectorAll(sel)]
          .filter(e=>e.clientWidth && e.scrollWidth>e.clientWidth+2)
          .map(e=>[e.className,e.scrollWidth-e.clientWidth])""", WATCH)
        assert not overflow,(name,size,overflow)
        assert page.evaluate("""()=>[...document.querySelectorAll('dialog[open]')].every(el=>{
            const r=el.getBoundingClientRect()
            return r.left>=0 && r.right<=innerWidth+1 && r.top>=0 && r.bottom<=innerHeight+1 &&
                   el.contains(document.activeElement)
        })"""),(size,name,'dialog bounds/focus')
        edge = {'dashboard':'.op-columns','products':'.op-results','staff':'.op-grants'}.get(name)
        if edge:
            assert page.evaluate('''sel=>document.querySelector(sel).getBoundingClientRect().bottom <=
              document.querySelector('#screen-viewport').getBoundingClientRect().bottom''',edge),(size,name,'below fold')
        if name=='qr-scanner':
            assert page.evaluate("""()=>{
              const r=document.querySelector('#screen-viewport').getBoundingClientRect()
              return [...document.querySelectorAll('.scan-controls > *, .gate-actions > *')].every(e=>{
                const b=e.getBoundingClientRect()
                return b.top>=r.top && b.bottom<=r.bottom && b.left>=r.left && b.right<=r.right
              })
            }"""),size
    else:
        assert page.locator('#mobile-admin-gate').is_visible()
        assert page.evaluate("document.querySelector('#screen-viewport').inert")
        assert not page.locator('dialog[open]').count()
    if OUT:
        page.screenshot(path=OUT/f"{size['width']}-{name}.png")


def layouts(browser):
    errors=[]
    page=browser.new_page(reduced_motion='reduce')
    page.set_default_timeout(6500)
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.goto(BASE+'#admin-dashboard')
    page.wait_for_selector('.app-splash-overlay',state='detached')
    for width,height in [(1440,1000),(1366,768),(768,768)]:
        page.set_viewport_size({'width':width,'height':height})
        for route,selector in SCREENS.items():
            page.evaluate("route=>location.hash='admin-'+route",route)
            page.locator(selector).first.wait_for()
            capture(page,'products' if 'products' in route else route.split('?')[0])
            if route=='sales':
                page.click('[data-action=contract]')
                capture(page,'contract')
                page.keyboard.press('Escape')
            elif route=='schedule':
                page.click('[data-slot="1-2"]')
                capture(page,'class')
                page.keyboard.press('Escape')
            elif route=='staff':
                page.click('[data-permissions]')
                capture(page,'permissions')
                page.keyboard.press('Escape')
        print('PASS admin layout',width,height,flush=True)
    page.click('[data-permissions]')
    for width,height in [(390,844),(320,568)]:
        page.set_viewport_size({'width':width,'height':height})
        page.locator('#mobile-admin-gate').wait_for()
        capture(page,'mobile')
    page.click('#mobile-admin-gate-back')
    page.wait_for_selector('.weekly-shortcut')
    assert not errors,errors
    print('PASS resize across mobile gate and return to Home')


if __name__=='__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=environ.get('PHUSA_CHROMIUM') or which('chromium'))
        layouts(browser)
        browser.close()
