"""Check the combined Pages artifact on loopback without contacting GitHub or MoveKit."""
from pathlib import Path
from shutil import which
from sys import argv
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright, expect

root = argv[1].rstrip('/') + '/'
assert urlparse(root).hostname in ('127.0.0.1', 'localhost', '::1')
assert urlparse(root).path == '/PhuSa/'
stage = root + 'evaluation/'
host = 'https://0x23null.github.io'
prefix = 'phusa_eval3d:'
plan = 'phusa_demo_plan'
active = 'phusa_demo_active_session'
profile = 'phusa_riverside_profile'
out = Path(argv[2])
out.mkdir(exist_ok=True, parents=True)


def launch(p, url):
    p.goto(url)
    p.wait_for_selector('.app-splash-overlay', state='detached')
    p.wait_for_timeout(500)


def reset(p):
    if p.is_visible('#reopen-index-btn'):
        p.click('#reopen-index-btn')
    p.once('dialog', lambda d: d.accept())
    with p.expect_navigation(wait_until='domcontentloaded'):
        p.click('#reset-demo-btn')
    p.wait_for_selector('.app-splash-overlay', state='detached')


def storage(p):
    return p.evaluate("""() => Object.fromEntries(Array.from({length:localStorage.length},
      (_,i)=>localStorage.key(i)).map(key=>[key,localStorage.getItem(key)]))""")


def isolation(ctx):
    # Same origin and tab for the session assertions. Use the regular page as an
    # unscoped observer of the underlying physical keys in both configurations.
    regular, p = ctx.new_page(), ctx.new_page()
    launch(regular, root + '#workout-tab')
    assert not regular.locator('.demo-play,.demo-link').count()
    keep = {'phusa_nav_variant': 'atlas', 'phusa_staff_riverside_v1': 'preserved',
            'phusa_feedback_v1_other': 'other', 'outside': '42'}
    original = {**keep, plan: '{"title":"Original","exercises":[{"name":"Original","sets":1}]}',
                active: '{}', 'phusa_feedback_v1_PS-2026-0842': 'original feedback'}
    regular.evaluate('items => Object.assign(localStorage,items)', original)
    launch(p, root + '#workout-tab')
    p.evaluate("key=>sessionStorage.setItem(key,'6')", profile)
    launch(p, stage)
    expect(p.locator('#wt-plan-title')).to_have_text('Ngực & tay sau')
    assert storage(p) == {}
    p.evaluate("key=>sessionStorage.setItem(key,'3')", profile)
    p.locator('.exercise-body').first.click()
    p.fill('#ex-edit-reps', '17')
    p.click('#save-ex-btn')
    p.reload()
    expect(p.locator('.exercise-body').first).to_contain_text('17 lần')
    launch(p, stage + '#active-workout')
    p.click('#log-set-btn')
    p.wait_for_function("localStorage.getItem('phusa_demo_active_session') !== null")
    p.evaluate("""items=>{for(const [k,v] of Object.entries(items)) localStorage.setItem(k,v)}""",
               {**keep, 'phusa_feedback_v1_PS-2026-0842': 'stage feedback'})
    before = storage(p)
    assert plan in before and active in before
    assert storage(regular) == {**original, **{prefix+k:v for k,v in before.items()}}
    reset(regular)
    assert storage(p) == before
    assert storage(regular) == {**keep, **{prefix+k:v for k,v in before.items()}}
    regular.evaluate('items=>Object.assign(localStorage,items)', original)
    reset(p)
    expect(p.locator('.demo-play').first).to_be_visible()
    assert storage(p) == keep
    assert storage(regular) == {**original, **{prefix+k:v for k,v in keep.items()}}
    launch(p, root + '#workout-tab')
    assert p.evaluate("key=>sessionStorage.getItem(key)",profile) == '6'
    assert p.evaluate("key=>sessionStorage.getItem(key)",prefix+profile) == '3'
    assert not p.locator('video,.demo-play,.demo-link').count()
    print('PASS plan edit/reload, inline live log, bidirectional member Reset, session and admin isolation')
    p.close()
    regular.close()


def entry(browser, w, h, mode):
    p = browser.new_page(viewport={'width':w, 'height':h}, reduced_motion=mode,
                         is_mobile=w<768, has_touch=w<768)
    requests, errors = [], []
    # Preserve the real HTTPS URL and relative asset resolution in Chromium,
    # but serve only the local combined artifact. Never hit the deployed site.
    def local(route):
        path = urlparse(route.request.url).path
        assert path.startswith('/PhuSa/evaluation/'), path
        route.fulfill(response=p.request.get(root + path.removeprefix('/PhuSa/')))
    def fail(route):
        requests.append(route.request.url)
        route.abort()
    p.route(host+'/**', local)
    p.route('https://previews.movekit.com/**', fail)
    p.on('pageerror', lambda e: errors.append(str(e)))
    launch(p, host + '/PhuSa/evaluation/')
    assert 'Bản đánh giá' in p.title()
    assert not requests and not p.locator('video').count()
    assert p.locator('meta[name=robots]').get_attribute('content').startswith('noindex')
    assert not p.locator('[rel=manifest]').count()
    first = p.get_by_role('button', name='Phát mẫu 3D · Đẩy tạ đòn ghế phẳng')
    assert first.evaluate("""b=>{
            const r=b.getBoundingClientRect(), f=b.closest('.device-screen').getBoundingClientRect();
            return r.left>=Math.max(0,f.left) && r.right<=Math.min(innerWidth,f.right)
                && r.top>=Math.max(0,f.top) && r.bottom<=Math.min(innerHeight,f.bottom)
                && b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))
        }""")
    assert p.evaluate("""[document.documentElement,...document.querySelectorAll('.app-main,.demo-row,.workout-head')]
      .every(n=>n.scrollWidth<=n.clientWidth+1)""")
    p.screenshot(path=out/f'{w}-{mode}-entry.png')
    if w < 768:
        first.tap()
    else:
        first.press('Enter')
    dialog = p.get_by_role('dialog')
    retry = dialog.get_by_role('button', name='Thử lại')
    expect(retry).to_be_visible()
    assert 'https://previews.movekit.com/exercises/barbell-bench-press/video.mp4' in requests
    retry.click()
    expect(retry).to_be_visible()
    p.wait_for_timeout(380)
    assert sum(url.endswith('/video.mp4') for url in requests) >= 2
    assert dialog.evaluate('d=>d.scrollWidth<=d.clientWidth && d.scrollHeight<=d.clientHeight')
    p.screenshot(path=out/f'{w}-{mode}-retry.png')
    p.keyboard.press('Escape')
    expect(first).to_be_focused()
    assert not errors and not p.locator('video,dialog.motion-demo').count(), errors
    assert storage(p) == {}
    print('PASS local artifact at simulated Pages URL, no preload, failed stream, retry, Escape',w,mode)
    p.close()


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=which('chromium'))
    ctx = browser.new_context(viewport={'width':1366,'height':768}, reduced_motion='reduce')
    ctx.route('https://previews.movekit.com/**',lambda r:r.abort())
    isolation(ctx)
    ctx.close()
    for size in [(320,568),(390,844),(768,768),(1366,768),(1440,1000)]:
        for motion in ['no-preference','reduce']:
            entry(browser,*size,motion)
    browser.close()
