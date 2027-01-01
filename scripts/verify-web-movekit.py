"""Opt-in local evaluation only. Stream official previews, never store media."""
from pathlib import Path
from sys import argv
from shutil import which
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright, expect

base = argv[1].rstrip('/') + '/'
assert urlparse(base).hostname in ('localhost', '127.0.0.1', '::1')
out = Path(argv[2]) if len(argv)>2 else None
if out:
    out.mkdir(exist_ok=True, parents=True)

def run(browser,w,h,mode):
    p=browser.new_page(viewport={'width':w,'height':h},is_mobile=w<768,has_touch=w<768,reduced_motion=mode)
    p.set_default_timeout(21000)
    errors,requests=[],[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.on('request',lambda req: requests.append(req.url) if 'movekit.com' in req.url else None)
    demo=p.locator('.motion-demo')
    control=demo.locator('footer button')
    def shot(name):
        if out:
            p.screenshot(path=out/f'{w}-{mode}-{name}.png')
    def play(slug, close=True):
        v=demo.locator('video')
        expect(control).to_have_text('Phát',timeout=20500)
        assert v.evaluate("v=>v.paused && v.currentTime===0 && v.loop && v.muted")
        assert v.get_attribute('src')=='https://previews.movekit.com/exercises/'+slug+'/video.mp4'
        assert demo.evaluate('d=>d.scrollWidth<=d.clientWidth && d.scrollHeight<=d.clientHeight')
        assert v.evaluate("v=>getComputedStyle(v).objectFit==='contain'")
        if w >= 768:
            frame=p.locator('.device-screen').bounding_box()
            box=demo.bounding_box()
            assert frame['x']<box['x'] and box['x']+box['width']<frame['x']+frame['width'],(frame,box)
        control.press('Enter')
        expect(control).to_have_text('Tạm dừng')
        p.wait_for_function("document.querySelector('video').currentTime>0.25")
        frame="""v=>new Promise(resolve=>v.requestVideoFrameCallback((_,f)=>resolve([f.mediaTime,f.presentedFrames,f.width,f.height])))"""
        first=v.evaluate(frame)
        shot(('active-' if not close else '')+slug+'-1')
        p.wait_for_timeout(860)
        last=v.evaluate(frame)
        shot(('active-' if not close else '')+slug+'-2')
        assert last[1]>first[1] and last[0]!=first[0] and last[3]==480,(first,last)
        control.click()
        expect(control).to_have_text('Phát')
        assert v.evaluate('v=>v.paused')
        print('PASS presented frames',w,mode,slug,first,last,flush=True)
        if close:
            control.click()
            p.keyboard.press('Escape')
            expect(demo).to_have_count(0)
            assert p.evaluate("document.activeElement.matches('.demo-link')")
    try:
        p.goto(base+'#workout-tab')
        p.wait_for_selector('.app-splash-overlay',state='detached')
        if p.is_visible('#admin-notice button'):
            p.click('#admin-notice button')
        expect(p.get_by_text('Chọn bài để xem mẫu 3D.')).to_be_visible()
        p.locator('#wt-exercise-list button').first.scroll_into_view_if_needed()
        p.wait_for_timeout(550)
        shot('discover')
        p.locator('#wt-exercise-list button').first.click()
        p.fill('#ex-edit-reps','7')
        p.wait_for_timeout(700)
        shot('editor')
        assert not requests
        p.locator('#ex-sheet .demo-link').click()
        play('barbell-bench-press')
        assert p.input_value('#ex-edit-reps')=='7'
        p.click('#close-ex-btn')
        p.get_by_text('Chỉnh giáo án',exact=True).click()
        p.click('#open-picker-btn')
        p.fill('#picker-search','goblet')
        p.click('[data-id=goblet]')
        p.fill('#picker-info [name=sets]','6')
        shot('detail')
        p.context.set_offline(True)
        p.click('#picker-info .demo-link')
        expect(control).to_have_text('Thử lại')
        shot('offline')
        p.context.set_offline(False)
        control.click()
        play('dumbbell-goblet-squat')
        assert p.input_value('#picker-info [name=sets]')=='6'
        p.click('#picker-back')
        assert p.input_value('#picker-search')=='goblet'
        p.fill('#picker-search','kéo xô')
        p.click('[data-id=lat]')
        p.click('#picker-info .demo-link')
        play('wide-grip-lat-pulldown')
        assert not p.evaluate("localStorage.getItem('phusa_demo_plan')")
        p.goto(base+'#active-workout')
        p.wait_for_selector('#cur-ex-name')
        p.wait_for_timeout(600)
        shot('active')
        p.click('#log-set-btn')
        p.wait_for_function("localStorage.getItem('phusa_demo_active_session')!==null")
        snapshot="JSON.parse(localStorage.getItem('phusa_demo_active_session')).exercises"
        before=p.evaluate(snapshot)
        p.click('.demo-link')
        play('barbell-bench-press',False)
        control.click()
        expect(control).to_have_text('Tạm dừng')
        p.evaluate("Object.defineProperty(document,'hidden',{configurable:true,value:true}); document.dispatchEvent(new Event('visibilitychange'))")
        expect(control).to_have_text('Phát')
        p.evaluate("delete document.hidden;document.dispatchEvent(new Event('visibilitychange'))")
        control.click()
        p.evaluate("location.hash='workout-tab'")
        p.wait_for_selector('#wt-exercise-list')
        expect(p.locator('video,dialog.motion-demo')).to_have_count(0)
        assert p.evaluate(snapshot)==before
        assert not errors,errors
        print('PASS draft, offline retry, active session, route cleanup',w,mode,flush=True)
    except Exception:
        shot('failure')
        print(errors,requests[-4:],demo.all_text_contents(),flush=True)
        raise
    finally:
        p.close()

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=which('chromium'))
    for w,h in [(320,568),(390,844),(1366,768)]:
        for mode in ['no-preference','reduce']:
            run(browser,w,h,mode)
    browser.close()
