"""Exercise real same-document transitions in Chromium. Optional URL and evidence directory."""
import json
from os import environ
from pathlib import Path
from shutil import which
from sys import argv
from playwright.sync_api import sync_playwright

BASE = (argv[1] if len(argv) > 1 else 'http://localhost:4173').rstrip('/') + '/'
OUT = Path(argv[2]) if len(argv) > 2 else None
if OUT:
    OUT.mkdir(exist_ok=True, parents=True)

# Observe the browser's native keyframes and both actual boxes. No fake snapshots.
TRACE = """
window.trips = []
const native = document.startViewTransition.bind(document)
const measure = () => Object.fromEntries([...document.querySelectorAll('[style*="view-transition-name"]')].map(el=>{
  const {x,y,width,height}=el.getBoundingClientRect()
  return [el.style.viewTransitionName,[x,y,width,height]]
}))
document.startViewTransition = update => {
  const trip = {before:measure(), start:performance.now()}
  trips.push(trip)
  const vt=native(() => {
    update()
    trip.commit=performance.now()
    trip.after=measure()
  })
  vt.ready.then(()=>{
    const anims=document.getAnimations()
    trip.groups={}
    for (const a of anims) {
      const name=a.effect.pseudoElement?.match(/^::view-transition-group\\((desk-.*)\\)$/)?.[1]
      if (!name) continue
      trip.groups[name]=a.effect.getKeyframes().map(frame=>{
        const m=new DOMMatrix(frame.transform)
        return [m.e,m.f,parseFloat(frame.width),parseFloat(frame.height)]
      })
    }
    trip.competing = anims.some(a=>!a.effect.pseudoElement && a.effect.target.matches(
      '#screen-viewport > div:first-child,.tile-card,.class-dialog'))
    trip.ready=performance.now()
  }, error=>trip.skip=error.name)
  vt.finished.then(()=>trip.end=performance.now(),e=>trip.failure=e.name)
  return vt
}
"""

def settled(p, selector):
    p.locator(selector).first.wait_for()
    p.wait_for_function("""() => !document.documentElement.hasAttribute('data-desk-motion')
        && !document.querySelector('[style*="view-transition-name"]')
        && !document.getAnimations().some(a=>a.effect?.pseudoElement?.includes('view-transition'))""")
    assert not p.locator('#screen-viewport').evaluate('e=>e.inert')
    assert p.locator('dialog[open]').count() <= 1

def geometry(p, value=True):
    trip = p.evaluate('trips.at(-1)')
    assert trip and trip.get('groups') and not trip['competing'], trip
    for key in (['desk-surface', 'desk-value'] if value else ['desk-surface']):
        for side, frame in zip(['before','after'],trip['groups'][key]):
            assert len(frame)==4 and all(abs(a-b)<3 for a,b in zip(trip[side][key],frame)), trip
    return trip

def home(p):
    settled(p, '.ps-class')
    assert p.evaluate("document.activeElement.matches('.ps-class')")

def roster(p, mode):
    p.locator('.ps-class').press('Enter')
    settled(p, '.class-dialog[open]')
    assert p.inner_text('#class-name') == 'Yoga phục hồi'
    assert p.evaluate('document.activeElement.closest("dialog") !== null')
    if mode=='motion':
        forward=geometry(p)
    p.keyboard.press('Escape')
    settled(p, '[data-slot="1-2"]:focus')
    if mode=='motion':
        geometry(p)
    p.locator('[data-slot="1-2"]').press('Enter')
    settled(p, '.class-dialog[open]')
    if mode=='motion':
        geometry(p)
    p.click('.dismiss-class')
    settled(p, '[data-slot="1-2"]:focus')
    p.get_by_text('← Tổng quan').click()
    home(p)
    if mode=='motion':
        reverse=geometry(p)
        assert all(abs(x-y)<3 for x,y in zip(forward['before']['desk-surface'],reverse['after']['desk-surface']))
    p.tap('.ps-class')
    settled(p, '.class-dialog[open]')
    p.go_back()
    home(p)
    if mode=='motion':
        geometry(p)
    p.go_forward()
    settled(p,'.class-dialog[open]')
    p.go_back()
    home(p)
    if mode!='motion':
        assert p.evaluate('trips.length')==0

def links(p):
    for source, dest, label in [
        ('.ps-hero','.finder',True), ('.ps-chart','.finder',False),
        ('.ps-income [data-key=report]','.op-summary',True),
        ('.ps-income [data-key=receipts]','.op-list',False),
        ('[data-action=active]','.op-list',True),
        ('[data-action=newMembers]','.op-list',True),
        ('[data-action=expiring]','.op-list',True),
        ('[data-key=due]','.op-list',False), ('[data-key=stock]','.op-list',True),
        ('.ps-links [data-action=lockers]','.op-lockers',False),
        ('.ps-links [data-action=schedule]','.pt-agenda',False)
    ]:
        p.locator(source).press('Enter')
        settled(p,dest)
        geometry(p,label)
        p.click('[href="#admin-dashboard"]')
        settled(p,'.ps-bento')
        assert p.locator(source).evaluate('e=>document.activeElement===e'),source
        geometry(p,label)
        print('PASS paired route',source)

def interrupt(p):
    # Two intents before the browser has even taken the outgoing snapshot.
    p.evaluate("""() => {
      document.querySelector('.ps-class').click()
      document.querySelector('.ps-members [data-action=active]').click()
    }""")
    settled(p,'.op-list')
    assert not p.locator('dialog[open]').count()
    assert p.input_value('.op-search select')=='Thẻ còn hạn'
    p.fill('.op-search input','Minh')
    p.locator('.op-list button').first.click()
    p.wait_for_selector('.op-identity')
    p.click('[data-action=back]')
    assert p.input_value('.op-search input')=='Minh'
    assert p.input_value('.op-search select')=='Thẻ còn hạn'
    p.click('aside [href="#admin-dashboard"]')
    settled(p,'.ps-bento')
    p.go_forward()
    settled(p,'.op-search')
    assert p.input_value('.op-search input')=='Minh'
    assert p.input_value('.op-search select')=='Thẻ còn hạn'
    p.go_back()
    settled(p,'.ps-bento')
    # Escape during capture and repeated quick reopen/dismiss must not strand a modal.
    for _ in range(3):
        p.tap('.ps-class')
        p.wait_for_selector('.class-dialog[open]')
        p.keyboard.press('Escape')
        settled(p,'[data-slot="1-2"]:focus')
        p.locator('[data-slot="1-2"]').press('Enter')
        p.wait_for_selector('.class-dialog[open]')
        p.click('.dismiss-class')
        settled(p,'[data-slot="1-2"]:focus')
        p.get_by_text('← Tổng quan').click()
        home(p)
    p.click('.ps-class')
    p.wait_for_selector('.class-dialog[open]')
    p.set_viewport_size({'width':390,'height':844})
    p.wait_for_selector('#mobile-admin-gate')
    assert not p.locator('dialog[open]').count()
    assert p.locator('#screen-viewport').evaluate('e=>e.inert')
    p.set_viewport_size({'width':1366,'height':768})
    settled(p,'.agenda-row')
    p.locator('[data-slot="1-2"]').click()
    settled(p,'.class-dialog[open]')
    p.go_back()
    home(p)
    p.click('.ps-income [data-key=report]')
    p.wait_for_selector('.op-summary')
    p.click('aside [href="#admin-members"]')
    settled(p,'.op-search')
    p.fill('.op-search input','Không tồn tại')
    p.wait_for_selector('.op-empty')
    p.click('aside [href="#admin-dashboard"]')
    settled(p,'.ps-bento')
    # A preference change mid-flight should release the transition immediately.
    p.click('.ps-class')
    p.wait_for_selector('.class-dialog[open]')
    p.emulate_media(reduced_motion='reduce')
    settled(p,'.class-dialog[open]')
    p.go_back()
    home(p)
    p.emulate_media(reduced_motion='no-preference')
    # The dashboard can scroll on shorter desktops.
    p.set_viewport_size({'width':1366,'height':580})
    p.locator('.ps-links [data-key=stock]').scroll_into_view_if_needed()
    top=p.eval_on_selector('#screen-viewport','el=>el.scrollTop')
    assert top>0
    p.click('.ps-links [data-key=stock]')
    settled(p,'.op-list')
    p.go_back()
    settled(p,'.ps-bento')
    assert abs(top-p.eval_on_selector('#screen-viewport','el=>el.scrollTop'))<2
    assert p.locator('.ps-links [data-key=stock]').evaluate('e=>e===document.activeElement')
    assert p.evaluate("!document.documentElement.style.getPropertyValue('--desk-from')")
    assert p.evaluate("!document.documentElement.style.getPropertyValue('--desk-to')")
    print('PASS rapid taps, stale callbacks, profile filters, mobile gate, scroll and focus')


def run(browser, w, h, mode):
    p=browser.new_page(viewport={'width':w,'height':h},has_touch=True,
                       reduced_motion='reduce' if mode=='reduced' else 'no-preference')
    p.set_default_timeout(7000)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.add_init_script(TRACE if mode!='fallback' else 'window.trips=[];document.startViewTransition=undefined')
    try:
        p.goto(BASE+'#admin-dashboard')
        p.wait_for_selector('.ps-bento')
        p.wait_for_selector('.app-splash-overlay',state='detached')
        p.wait_for_function("!document.querySelector('.ps-class').getAnimations().length")
        roster(p,mode)
        print('PASS roster geometry, close, focus, browser back and forward',w,mode)
        if w==1366 and mode=='motion':
            links(p)
            interrupt(p)
        assert not errors,errors
    except Exception:
        print('FAIL at',w,mode,p.url,errors)
        if OUT:
            p.screenshot(path=OUT/'failure.png')
        raise
    finally:
        if OUT:
            (OUT/f'{w}-{mode}.json').write_text(json.dumps(p.evaluate('trips'),indent=2))
        p.close()

if __name__=='__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=environ.get('PHUSA_CHROMIUM') or which('chromium'))
        for w,h in [(1366,768),(768,768),(1440,1000)]:
            for mode in ['motion','reduced','fallback']:
                run(browser,w,h,mode)
        browser.close()
