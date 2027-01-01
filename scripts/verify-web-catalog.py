"""Production exercise picker through workout history. Optional URL and evidence folder."""
from pathlib import Path
from os import environ
from sys import argv
from shutil import which
from playwright.sync_api import sync_playwright

BASE = (argv[1] if len(argv)>1 else 'http://localhost:4173').rstrip('/')+'/'
OUT = Path(argv[2]) if len(argv)>2 else None
if OUT:
    OUT.mkdir(exist_ok=True,parents=True)

def run(browser,w,h,motion):
    phone = w < 768
    p=browser.new_page(viewport={'width':w,'height':h},is_mobile=phone,has_touch=phone,reduced_motion=motion)
    p.set_default_timeout(6500)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.on('request',lambda req:errors.append(req.url) if 'movekit' in req.url else None)
    def shot(name):
        if OUT and motion=='no-preference':
            p.wait_for_function("!document.getAnimations().some(a=>a.id==='sheet' && a.playState==='running')")
            if name in ('active','plan'):
                p.wait_for_timeout(750)  # Record the settled entrance only.
            p.screenshot(path=OUT/f'{w}-{name}.png')
    def saved(key):
        return p.evaluate("k=>JSON.parse(localStorage.getItem('phusa_demo_'+k))",key)
    try:
        p.goto(BASE+'#workout-tab')
        p.wait_for_selector('.app-splash-overlay',state='detached')
        if p.is_visible('#admin-notice button'):
            p.click('#admin-notice button')
        p.get_by_text('Chỉnh giáo án',exact=True).click()
        p.wait_for_selector('#open-picker-btn')
        p.context.set_offline(True)
        p.locator('#open-picker-btn').press('Enter')
        assert p.inner_text('#picker-total')=='36 bài tập'
        assert p.locator('#picker-list .in-plan').count()==6
        assert p.eval_on_selector('#picker-sheet .sheet-panel','el=>el.scrollWidth<=el.clientWidth')
        shot('list')
        p.locator('[data-id=bp]').press('Enter')
        assert p.is_visible('#picker-info .in-plan') and not p.locator('#picker-info form').count()
        p.keyboard.press('Escape')
        assert p.evaluate("document.activeElement.dataset.id")=='bp'
        p.click('#picker-credit')
        assert 'creativecommons.org/licenses/by/4.0/' in p.inner_text('#picker-info')
        p.click('#picker-back')
        p.fill('#picker-search','day ta DON')
        assert p.locator('#picker-list [data-id=idb]').count()
        p.select_option('#picker-muscle',label='Ngực')
        p.select_option('#picker-gear',label='Tạ ấm')
        assert p.inner_text('#picker-total')=='0 bài tập'
        shot('empty')
        p.click('#picker-clear')
        p.select_option('#picker-muscle',label='Lưng')
        p.select_option('#picker-gear',label='Máy cáp')
        assert p.inner_text('#picker-total')=='2 bài tập'
        shot('filters')
        p.click('#picker-clear')
        p.locator('[data-id=reverse-crunch]').scroll_into_view_if_needed()
        y=p.eval_on_selector('#picker-list','el=>el.scrollTop')
        assert y>0
        p.click('[data-id=reverse-crunch]')
        p.click('#picker-back')
        assert abs(p.eval_on_selector('#picker-list','el=>el.scrollTop')-y)<2
        p.keyboard.press('Escape')
        assert p.evaluate("document.activeElement.id")=='open-picker-btn'
        p.click('#new-plan-btn')
        p.fill('#plan-title-input','Thân dưới')
        p.click('#save-plan-btn')
        assert not saved('plan') and p.url.endswith('workout-plan')
        p.click('#open-picker-btn')
        p.fill('#picker-search','RDL')
        assert p.inner_text('#picker-total')=='1 bài tập'
        p.click('[data-id=rdl]')
        assert 'Barbell Romanian Deadlift' in p.inner_text('#picker-info')
        p.fill('[name=sets]','0')
        p.click('#picker-info form button')
        assert p.inner_text('#picker-info [role=alert]')
        p.fill('[name=sets]','4')
        p.fill('[name=reps]','8-12')
        p.fill('[name=weight]','22,5')
        p.click('#picker-info form button')
        p.click('#open-picker-btn')
        p.click('[data-id=rdl]')
        assert p.is_visible('#picker-info .in-plan')
        p.click('#picker-back')
        p.fill('#picker-search','goblet')
        p.click('[data-id=goblet]')
        shot('detail')
        p.click('#picker-info form button')
        p.click('[data-del="1"]')
        p.fill('[data-field=sets]','2')
        p.fill('[data-field=reps]','9')
        p.click('#save-plan-btn')
        p.wait_for_selector('#wt-exercise-list button')
        assert '2 hiệp × 9 lần' in p.inner_text('#wt-exercise-list')
        assert saved('plan')['exercises'][0]['weight']==22.5
        assert len(saved('plan')['exercises'])==1
        p.context.set_offline(False)
        p.reload()
        p.wait_for_selector('.app-splash-overlay',state='detached')
        if p.is_visible('#admin-notice button'):
            p.click('#admin-notice button')
        p.get_by_text('Chỉnh giáo án',exact=True).click()
        assert p.input_value('#plan-title-input')=='Thân dưới'
        assert p.input_value('[data-field=sets]')=='2'
        p.fill('[data-field=reps]','8')
        p.eval_on_selector('[data-field=sets]',"el=>el.scrollIntoView({block:'center'})")
        shot('plan')
        p.click('#save-start-btn')
        assert '2 hiệp × 8 lần' in p.inner_text('#cur-ex-target')
        assert p.input_value('#active-reps')=='8'
        assert p.is_hidden('#next-ex-btn') and p.is_hidden('#open-switch-btn')
        shot('active')
        p.click('#log-set-btn')
        p.click('#minimize-btn')
        p.wait_for_selector('.workout-transition',state='detached')
        p.wait_for_selector('#open-picker-btn')
        p.fill('[data-field=reps]','11')
        p.click('#save-start-btn')
        p.wait_for_selector('#cur-ex-name')
        assert saved('plan')['exercises'][0]['reps']=='11'
        assert saved('active_session')['exercises'][0]['sets'][0]['done']
        p.click('#finish-btn')
        p.click('#save-session-btn')
        p.wait_for_selector('#week-count')
        last=saved('completed_sessions')[0]
        assert last['volume']==180 and last['exercises'][0]['id']=='rdl',last
        assert not saved('active_session')
        if not phone:
            if p.is_visible('#reopen-index-btn'):
                p.click('#reopen-index-btn')
            p.once('dialog',lambda d:d.accept())
            with p.expect_navigation(wait_until='domcontentloaded'):
                p.click('#reset-demo-btn')
            p.wait_for_selector('.welcome #ob-next-btn')
            assert not saved('plan') and not saved('completed_sessions')
            p.evaluate("location.hash='workout-plan'")
            p.click('#open-picker-btn')
            assert p.inner_text('#picker-total')=='36 bài tập'
            assert p.locator('#plan-exercise-list [data-del]').count()==6
        assert not errors, errors
        print('PASS catalog, offline filters, edit, reload, resume and history',w,motion)
    except Exception:
        print('FAIL',w,p.url,errors)
        if OUT:p.screenshot(path=OUT/'failure.png')
        raise
    finally:
        p.close()

def legacy(browser):
    """Open a pre-catalog save and follow its next completion into the existing detail screen."""
    p = browser.new_page(viewport={'width':390,'height':844}, reduced_motion='reduce')
    p.set_default_timeout(6500)
    p.goto(BASE+'#workout-tab')
    p.wait_for_selector('.app-splash-overlay', state='detached')
    if p.is_visible('#admin-notice button'):
        p.click('#admin-notice button')
    p.evaluate("""() => {
        const name='Deadlift Romania';
        localStorage.setItem('phusa_demo_plan', JSON.stringify({title:'Buổi cũ',
          exercises:[{name, sets:3, reps:'8–10', weight:25}]}));
        localStorage.setItem('phusa_demo_completed_sessions',JSON.stringify([{title:'Trước đây',
          exercises:[{name,sets:[{done:true,reps:9,weight:20}]}],volume:180,duration:'20:00'}]))
    }""")
    p.get_by_text('Chỉnh giáo án', exact=True).click()
    assert p.input_value('#plan-title-input')=='Buổi cũ'
    p.click('#open-picker-btn')
    p.fill('#picker-search','romanian')
    assert p.locator('[data-id=rdl] .in-plan').is_visible()
    p.click('#close-picker-btn')
    p.click('#save-plan-btn')
    p.wait_for_selector('#wt-start-btn')
    p.click('[data-atlas-tab="home-d5"]')
    assert p.inner_text('#d5-today-title')=='Buổi cũ'
    assert p.inner_text('#d5-today-meta')=='1 bài · 20 phút'
    p.click('#d5-start-btn')
    p.wait_for_selector('#log-set-btn')
    assert '20 kg × 9' in p.inner_text('#active-surface')
    p.click('#log-set-btn')
    p.click('#finish-btn')
    p.click('#save-session-btn')
    assert '5 / 5' in p.inner_text('#week-count')
    p.evaluate("location.hash='workout-detail?session=saved-0'")
    assert '25 kg × 8' in p.inner_text('#wd-exercises')
    p.evaluate("location.hash='workout-detail?session=saved-1'")
    p.wait_for_function("document.querySelector('#wd-title')?.textContent==='Trước đây'")
    assert '20 kg × 9' in p.inner_text('#wd-exercises')
    p.evaluate("location.hash='workout-plan'")
    p.click('[data-routine=chan]')
    p.click('#save-plan-btn')
    p.get_by_text('Chỉnh giáo án',exact=True).click()
    p.get_by_text('Buổi cũ',exact=True).click()
    assert p.input_value('#plan-title-input')=='Buổi cũ'
    assert p.input_value('[data-field=weight]')=='25'
    p.close()
    print('PASS name-only legacy plan, prior logged set, progress, old and new history, routine switching')

if __name__=='__main__':
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=environ.get('PHUSA_CHROMIUM') or which('chromium'))
        for w,h in [(320,568),(390,844),(1366,768)]:
            for mode in ['no-preference','reduce']:
                run(b,w,h,mode)
        legacy(b)
        b.close()
