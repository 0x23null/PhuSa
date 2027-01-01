"""Run against a built web demo. Optional base URL and screenshot folder."""
from os import environ
from pathlib import Path
from shutil import which
from sys import argv
from playwright.sync_api import sync_playwright

BASE = (argv[1] if len(argv)>1 else 'http://localhost:4173').rstrip('/')+'/'
OUT = Path(argv[2]) if len(argv)>2 else None
if OUT:
    OUT.mkdir(exist_ok=True, parents=True)


def run(browser,w,h,motion):
    p=browser.new_page(viewport=dict(width=w,height=h),reduced_motion=motion,is_mobile=w<768,has_touch=w<768)
    p.set_default_timeout(9000)
    errors=[]
    p.on('pageerror',lambda error:errors.append(str(error)))
    composer=p.locator('#assistant-input')
    quick='.quick-list [data-question="6"]'
    def shot(name):
        p.wait_for_timeout(420 if motion=='no-preference' else 90)
        assert p.evaluate("""()=>[...document.querySelectorAll('.assistant-hub,#assistant-thread,.reply,#assistant-form')]
          .every(el=>el.scrollWidth<=el.clientWidth+1)"""), (w,name)
        box=composer.bounding_box()
        assert box and box['y']+box['height']<=p.viewport_size['height']+1 and box['width']>100, box
        if OUT:
            p.screenshot(path=OUT/f'{w}-{motion}-{name}.png')
    def ask(text=None,button=None):
        if button:
            if w < 768:
                p.tap(button)
            else:
                p.click(button)
        else:
            composer.fill(text)
            composer.press('Enter')
            assert composer.evaluate('el=>el===document.activeElement')
        turn=p.locator('#assistant-thread article').last
        turn.locator('.ai-thinking .ai-glint').wait_for()
        result=turn.locator('.reply p')
        result.wait_for()
        assert not composer.input_value()
        return result.inner_text()
    def data():
        return p.evaluate("""()=>Object.fromEntries(Object.entries(localStorage)
           .filter(([k])=>k.startsWith('phusa_demo_')))""")
    try:
        p.goto(BASE+'#workout-tab')
        p.wait_for_selector('.app-splash-overlay',state='detached')
        if p.is_visible('#admin-notice button'):
            p.click('#admin-notice button')
        # Finish real sets and leave the third target untouched.
        p.click('#wt-start-btn')
        for weight,reps in [('55','9'),('57.5','7')]:
            p.fill('#active-weight',weight)
            p.fill('#active-reps',reps)
            p.click('#log-set-btn')
            p.click('#rest-skip-btn')
        p.click('#finish-btn')
        p.click('#save-session-btn')
        p.wait_for_selector('#week-count')
        date=p.evaluate("""()=>{const item=JSON.parse(localStorage.phusa_demo_completed_sessions)[0];
           if(!item.completedAt) throw Error('missing completion date');
           const d=new Date(item.completedAt);
           return [d.getDate(),d.getMonth()+1,d.getFullYear()].map(n=>String(n).padStart(2,'0')).join('/')}""")
        p.evaluate("location.hash='assistant-hub'")
        p.wait_for_selector(quick)
        p.wait_for_timeout(800)
        shot('start')
        original=data()
        assert 'Bạn muốn xem bài nào' in ask(button=quick)
        shot('select')
        answer=ask(button='#follow-ups button:first-child')
        assert '57,5 kg × 7 lần' in answer and '2 hiệp' in answer and date in answer and 'Ngực & tay sau' in answer,answer
        shot('history')
        assert 'Chưa có' in ask('DB Bench Press')
        shot('empty')
        assert data()==original
        p.click('#reset-chat-btn')
        # Different weights, explicit out-of-order dates and an unfinished active session.
        p.evaluate("""()=>{
          const make=(id,weight,date)=>({date,title:'Buổi đẩy',exercises:[{id,sets:[
            {done:true,reps:8,weight},{done:false,reps:30,weight:999}]}]})
          localStorage.phusa_demo_completed_sessions=JSON.stringify([
            make('idb',13,'25/12/2026'),make('bp',62,'24/12/2026'),
            make('idb',19,'03/01/2027'),make('db-bench',24,'01/01/2027')]);
          localStorage.phusa_demo_active_session=JSON.stringify({...make('idb',200,'09/01/2027'),curEx:0})
        }""")
        before=data()
        assert '19 kg × 8 lần' in ask(button=quick)
        assert 'Bạn muốn xem bài nào' in ask('day ta don ghe phang lan truoc?')
        shot('ambiguous')
        assert '24 kg' in ask(button='#follow-ups button:has-text("tạ đơn ghế phẳng")')
        assert '62 kg' in ask('BB bench press')
        if w==390:
            p.set_viewport_size(dict(width=390,height=490))
            assert '19 kg' in ask('Incline Dumbbell Press')
            shot('short-keyboard')
        assert data()==before and not errors,errors
        if w < 768 and motion == 'no-preference':
            p.set_viewport_size(dict(width=w,height=h))
            p.evaluate('''()=>{
              const rows=JSON.parse(localStorage.phusa_demo_completed_sessions)
              rows[2].exercises[0].sets[0].weight=18
              localStorage.phusa_demo_completed_sessions=JSON.stringify(rows)
            }''')
            before=data()
            bar=('Đẩy tạ đòn ghế phẳng',62)
            flat=('Đẩy tạ đơn ghế phẳng',24)
            incline=('Đẩy tạ đơn ghế dốc trên',18)
            for prompt,choices in [
                ('Lần trước đẩy ngực tạ đơn bao nhiêu?', [flat,incline]),
                ('lan truoc day nguc ta don bao nhieu?', [bar,flat,incline]),
            ]:
                for i,(label,load) in enumerate(choices):
                    answer=ask(prompt)
                    assert 'Bạn muốn xem bài nào' in answer and 'kg' not in answer,answer
                    chips=p.locator('#follow-ups button')
                    assert chips.all_text_contents()==[name for name,_ in choices],chips.all_text_contents()
                    if i==0:
                        shot(f'choices-{len(choices)}')
                    result=ask(button=f'#follow-ups button:has-text("{label}")')
                    assert label in result and f'{load} kg × 8 lần' in result,result
                    if len(choices)==3:
                        shot(f'choice-{load}')
            assert data()==before and not errors,errors
        print('PASS assistant history, real sets, prompt, keyboard, ambiguity and isolation',w,h,motion,flush=True)
    finally:
        p.close()


with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=environ.get('PHUSA_CHROMIUM') or which('chromium'))
    for w,h in [(320,568),(390,844),(1366,768),(1440,1000)]:
        for motion in ['no-preference','reduce']:
            run(browser,w,h,motion)
    browser.close()
