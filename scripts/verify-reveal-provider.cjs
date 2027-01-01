'use strict';
// React components and app state are real; use a minimal in-memory host renderer
// and mock AsyncStorage. The React reconciler is already a mobile dependency.
const path = require('path'),fs = require('fs'), Module = require('module'),assert=require('assert/strict');
const dir=path.resolve(__dirname,'../apps/mobile'), npm=Module.createRequire(dir+'/package.json');
const react=npm('react'),ts=npm('typescript'), Reconciler=npm('react-reconciler');
const e=react.createElement,noop=()=>{};
const remove=(p,c)=>{let i=p.children.indexOf(c);if(i>=0)p.children.splice(i,1);};
const add=(p,c,b)=>{remove(p,c);if(b)p.children.splice(p.children.indexOf(b),0,c);else p.children.push(c);};
const node=(type,props)=>({type,props,children:[]});
const hostContext={},constants=npm('react-reconciler/constants');let priority=0;
const r=Reconciler({supportsMutation:true,isPrimaryRenderer:true,getRootHostContext:()=>hostContext,getChildHostContext:()=>hostContext,
getPublicInstance:n=>n,prepareForCommit:()=>null,resetAfterCommit:noop,createInstance:node,createTextInstance:value=>({type:'#text',value}),appendInitialChild:add,
finalizeInitialChildren:()=>false,shouldSetTextContent:()=>false,scheduleTimeout:setTimeout,cancelTimeout:clearTimeout,noTimeout:-1,
appendChild:add,appendChildToContainer:add,removeChild:remove,removeChildFromContainer:remove,insertBefore:add,insertInContainerBefore:add,
clearContainer:n=>{n.children.length=0},commitUpdate:(n,type,old,p)=>{n.props=p},commitTextUpdate:(n,old,v)=>{n.value=v},detachDeletedInstance:noop,
setCurrentUpdatePriority:p=>priority=p,getCurrentUpdatePriority:()=>priority,resolveUpdatePriority:()=>priority||constants.DefaultEventPriority,
maySuspendCommit:()=>false,preloadInstance:()=>true,getInstanceFromNode:()=>null,getInstanceFromScope:()=>null,NotPendingTransition:null,HostTransitionContext:react.createContext(null),resetFormInstance:noop
});
const rootHost=node('root',{});const fail=err=>{throw err};const root=r.createContainer(rootHost,1,null,false,null,'',fail,fail,fail,noop);
const writes=[];
const storageKey='phusa_mobile_demo_state_v1',revisionKey='phusa_mobile_demo_revision_v1';
const storageData=new Map([[storageKey,JSON.stringify({member:{name:'An'},completedThisWeek:4,weeklyGoal:6})]]);
const storage={
  getItem:async(key)=>storageData.get(key)??null,
  setItem:async(key,raw)=>{storageData.set(key,raw);if(key===storageKey)writes.push(JSON.parse(raw));},
  removeItem:async(key)=>{storageData.delete(key);},
  getAllKeys:async()=>[...storageData.keys()],
  multiRemove:async(keys)=>{for(const key of keys)storageData.delete(key);},
};
const updates={channel:null,updateId:null,runtimeVersion:'1.0.0',isEmergencyLaunch:false};
const mocks={'@react-native-async-storage/async-storage':storage,'expo-updates':updates,'expo-constants':{platform:{android:{versionCode:1}}}};
for(const ext of ['.ts','.tsx'])Module._extensions[ext]=(mod,file)=>mod._compile(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,esModuleInterop:true,jsx:ts.JsxEmit.React}}).outputText,file);
const orig=Module._load;Module._load=function(id,par,main){return Object.hasOwn(mocks,id)?mocks[id]:orig.call(this,id.startsWith('@/')?path.resolve(dir,'src',id.slice(2)):id,par,main)};
const {AppStateProvider,useAppState,useRevealState,useToastMessage}=npm('./src/state/AppStateContext');
let appRenders=0,revealRenders=0,app,reveal;
let toast;
function Banner(){toast=useToastMessage();return e('Banner');}
function App(){appRenders++;app=useAppState();return e('App');}
function Reveal(){revealRenders++;reveal=useRevealState();return e('Reveal')}
const mount=()=>r.flushSyncFromReconciler(()=>r.updateContainer(e(AppStateProvider,null,e(App),e(Reveal),e(Banner)),root,null));
const unmount=()=>r.flushSyncFromReconciler(()=>r.updateContainer(null,root,null));
mount();
const sync=fn=>r.flushSyncFromReconciler(fn);
(async()=>{
 // Wait for real AppStateProvider async hydration to settle before measuring.
 await new Promise(resolve=>setTimeout(resolve,30));
 assert.equal(app.hydrated,true);
 assert.equal(app.member.name,'An');
 assert.equal(writes.length,0,'reading persisted data should not write it back on launch');
 const initial=appRenders, initialReveal=revealRenders, stable=app.triggerAskRipple;
 sync(()=>app.showToast('Đã ghi hiệp'));
 assert.equal(toast,'Đã ghi hiệp');
 assert.equal(appRenders, initial,'toasts leave the workout and hidden tabs alone');
 let ask=0, fluid=0, cta=0;
 const first=()=>ask++;const second=()=>ask+=100;
 sync(()=>{app.triggerAskRipple(20,30,first);app.triggerAskRipple(40,50,second);});
 assert.equal(reveal.askRipple.cx,20);
 const oldAsk=reveal.askRipple;
 sync(()=>{oldAsk.onMidpoint();oldAsk.onMidpoint();app.clearAskRipple();app.clearAskRipple();});
 assert.equal(ask,1);assert.equal(reveal.askRipple,null);
 sync(()=>{oldAsk.onMidpoint();app.triggerAskRipple(50,60,first);});
 assert.equal(reveal.askRipple.cx,50);assert.equal(ask,1);
 sync(()=>{reveal.askRipple.onMidpoint();app.clearAskRipple()});
 assert.equal(ask,2);
 const origin={x:1,y:2,width:40,height:30,onComplete:()=>fluid++};
 sync(()=>{app.triggerFluidReveal(origin);app.triggerFluidReveal({...origin,x:99,onComplete:()=>fluid+=100})});
 assert.equal(reveal.fluidReveal.x,1);
 const oldFluid=reveal.fluidReveal;
 assert.equal(reveal.fluidDestinationReady,false);
 sync(()=>reveal.reportFluidDestinationReady(oldFluid));
 assert.equal(reveal.fluidDestinationReady,true);
 sync(()=>{oldFluid.onComplete();oldFluid.onComplete();app.clearFluidReveal()});
 assert.equal(fluid,1);assert.equal(reveal.fluidReveal,null);assert.equal(reveal.fluidDestinationReady,false);oldFluid.onComplete();assert.equal(fluid,1);
 sync(()=>app.triggerFluidReveal(origin));assert(reveal.fluidReveal);
 sync(()=>reveal.reportFluidDestinationReady(oldFluid));
 assert.equal(reveal.fluidDestinationReady,false,'old route layout cannot release a later reveal');
 sync(()=>reveal.reportFluidDestinationReady(reveal.fluidReveal));
 assert.equal(reveal.fluidDestinationReady,true);
 sync(()=>app.clearFluidReveal());
 const config={badge:'test',title:'Success',description:'member',ctaLabel:'OK',onCta:()=>cta++};
 sync(()=>{app.showSedimentReveal(config);app.showSedimentReveal({...config,title:'duplicate',onCta:()=>cta+=100})});
 assert(reveal.sedimentReveal===config);
 sync(()=>{app.dismissSedimentReveal(true);app.dismissSedimentReveal(true)});
 assert.equal(cta,1);assert.equal(reveal.sedimentReveal,null);
 sync(()=>app.showSedimentReveal(config));sync(()=>app.dismissSedimentReveal());assert.equal(cta,1);
 assert.equal(appRenders,initial,'overlay updates must not invalidate ordinary app state consumers');
 assert.equal(app.triggerAskRipple,stable);
 assert(revealRenders>initialReveal);
 const beforePersisted=revealRenders;
 sync(()=>app.addPtSessions(2));assert(appRenders>initial);assert.equal(revealRenders,beforePersisted);
 await new Promise(resolve=>setTimeout(resolve,20));
 assert.equal(writes.length,1,'one real change should persist once');
 assert.equal(writes[0].completedThisWeek,4);
 assert.equal(writes[0].weeklyGoal,6);
 // Mount the same real provider on a new preview update, then same update.
 unmount();
 storageData.set('phusa_feedback_v1_PS-2026-0842','old feedback');
 storageData.set('unrelated','keep');
 updates.channel='preview';updates.updateId='release-1';
 mount();await new Promise(resolve=>setTimeout(resolve,40));
 assert.equal(app.hydrated,true);assert.equal(app.demoResetOnLaunch,true);
 assert.equal(app.member.name,'Hải');assert.equal(app.completedThisWeek,3);assert.equal(app.weeklyGoal,5);
 assert.equal(app.hasOnboarded,false);assert.equal(app.isSignedIn,false);assert.equal(app.splashVisible,true);
 assert.equal(storageData.has(storageKey),false);assert.equal(storageData.has('phusa_feedback_v1_PS-2026-0842'),false);
 assert.equal(storageData.get('unrelated'),'keep');assert.ok(storageData.get(revisionKey));
 sync(()=>{app.setHasOnboarded(true);app.setIsSignedIn(true);app.setWeeklyGoal(7);});
 await new Promise(resolve=>setTimeout(resolve,30));
 unmount();mount();await new Promise(resolve=>setTimeout(resolve,40));
 assert.equal(app.demoResetOnLaunch,false);assert.equal(app.hasOnboarded,true);assert.equal(app.isSignedIn,true);assert.equal(app.weeklyGoal,7);
 unmount();updates.updateId='release-2';mount();await new Promise(resolve=>setTimeout(resolve,40));
 assert.equal(app.demoResetOnLaunch,true);assert.equal(app.hasOnboarded,false);assert.equal(app.isSignedIn,false);assert.equal(app.weeklyGoal,5);
 // Reuse the hydrated production provider and mount the real editor and picker.
 const routes = [];
 const primitives = {
   PressableScale:'Pressable',
   BottomSheetModal: ({visible,children})=>visible ? e('Modal',null,children) : null,
 };
 Object.assign(mocks,{
   'react-native':{Keyboard:{dismiss:noop,addListener:()=>({remove:noop})},StyleSheet:{create:x=>x},Pressable:'Pressable',Text:'Text',
     TextInput:'TextInput',ScrollView:'ScrollView',View:'View'},
   'react-native-safe-area-context':{SafeAreaView:'SafeAreaView'},
   'expo-router':{useRouter:()=>({replace:path=>routes.push(path)})},
   '@/components/MotionPrimitives':primitives,'./MotionPrimitives':primitives
 });
 const Editor=npm('./app/workout-plan').default;
 const nodes=n=>[n,...(n.children||[]).flatMap(nodes)];
 const text=n=>nodes(n).map(child=>child.value||'').join('');
 const find=(type,match)=>{
   const n=nodes(rootHost).find(x=>x.type===type && match(x));
   assert(n, 'Missing '+type+' in '+text(rootHost).slice(0,220));return n;
 };
 const press=label=>sync(()=>find('Pressable',n=>n.props.accessibilityLabel===label || text(n).includes(label)).props.onPress());
 const type=(label,value)=>sync(()=>find('TextInput',n=>n.props.accessibilityLabel===label).props.onChangeText(value));
 sync(()=>r.updateContainer(e(AppStateProvider,null,e(App),e(Editor)),root,null));
 const original=app.todayPlan;
 press('Thêm bài');
 const scroller=find('ScrollView',n=>n.props.keyboardDismissMode==='on-drag');
 scroller.scrollTo=noop;
 type('Tìm bài tập','RDL');
 press('Romanian deadlift');
 type('Hiệp','4');type('Lần','8-12');type('kg','12,5');
 press('Thêm vào giáo án');
 press('Chỉnh Romanian deadlift tạ đòn');
 type('Hiệp','2');press('Lưu thay đổi');
 press('Lưu & bắt đầu');
 assert.equal(routes.at(-1),'/active-workout');
 assert.equal(app.todayPlan.exercises.length,original.exercises.length+1);
 const added=app.todayPlan.exercises.at(-1);
 assert.deepEqual([added.id,added.reps,added.sets,added.weightKg],['rdl','8–12 lần',2,12.5]);
 const running=app.activeWorkout;
 sync(()=>{app.logWorkoutSet('rdl',12.5,8);app.minimizeWorkout()});
 press('Xóa Romanian deadlift tạ đòn');
 press('Lưu & tiếp tục');
 assert.equal(app.activeWorkout.startedAt,running.startedAt);
 assert.equal(app.activeWorkout.plan,running.plan);
 assert.equal(app.activeWorkout.setsByExercise.rdl.length,1);
 sync(()=>app.finishWorkout());
 assert.equal(app.history[0].volumeKg,100);
 assert.equal(app.history[0].exercises[0].name,added.name);
 assert.deepEqual(app.todayPlan.exercises,original.exercises);
 console.log('PASS mounted Expo editor, search, targets, save/start, remove while minimized, resume and finish');
 console.log('PASS actual mounted providers: no broad screen rerender from reveal triggers/dismissals, no overlay rerender on unrelated persisted state, exactly-once navigation/callbacks, repeat triggers ignored, stale callbacks ignored, reopen after clear, stable API, preview release resets once and same version preserves data');
 // Keep the real provider and saved RDL session. Only platform and visual primitives are stubbed.
 primitives.FadeSlideIn='Fade';
 mocks['expo-router'].useIsFocused=()=>true;
 mocks['react-native'].Platform={OS:'android'};
 mocks['react-native'].Keyboard.metrics=()=>null;
 mocks['react-native-safe-area-context'].useSafeAreaInsets=()=>({bottom:20});
 Object.assign(mocks,{
  'expo-linear-gradient':{LinearGradient:'Gradient'},
  'react-native-reanimated':{useReducedMotion:()=>true},
  '@/components/AssistantDot':{AssistantDot:'Dot'},
  '@/components/AssistantThinking':{AssistantThinking:'Thinking'},
  '@/components/skia/SkiaBarChart':{SkiaMiniCrowdChart:'Chart'},
 });
 const Hub=npm('./app/assistant-hub').default;
 const showHub=()=>sync(()=>r.updateContainer(e(AppStateProvider,null,e(App),e(Hub)),root,null));
 const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
 const prompt='Lần trước tôi tập bài này bao nhiêu?';
 const composer=()=>find('TextInput',n=>n.props.accessibilityLabel==='Hỏi Phù Sa');
 async function askHistory(q,tap=false){
  composer().clear=noop;
  if(tap || q===prompt)press(q);
  else sync(()=>composer().props.onSubmitEditing({nativeEvent:{text:q}}));
  assert.ok(nodes(rootHost).some(n=>n.type==='Thinking'));
  const deadline=performance.now()+3000;
  while(nodes(rootHost).some(n=>n.type==='Thinking')){
   assert.ok(performance.now()<deadline,'Still thinking about '+q);
   await wait(20);
  }
  return text(nodes(rootHost).filter(n=>n.type==='Text' && n.props.accessibilityLiveRegion==='polite').at(-1));
 }
 showHub();
 await wait(40);
 const beforeAsk=writes.length;
 assert.match(await askHistory(prompt),/Bạn muốn xem bài nào/);
 assert.match(await askHistory('Romanian deadlift tạ đòn'),/12,5 kg × 8 lần/);
 assert.match(await askHistory('DB Bench Press'),/Chưa có/);
 assert.match(await askHistory('day ta don ghe phang lan truoc'),/Bạn muốn xem bài nào/);
 assert.equal(writes.length,beforeAsk);
 sync(()=>app.startWorkout(true));
 sync(()=>app.logWorkoutSet('bp',48,11));
 sync(()=>app.logWorkoutSet('bp',52.5,7));
 sync(()=>app.minimizeWorkout());
 find('ScrollView',n=>!n.props.horizontal).scrollTo=noop;
 press('Cuộc trò chuyện mới');
 const live=app.activeWorkout;
 assert.match(await askHistory(prompt),/Chưa có/);
 assert.equal(app.activeWorkout,live);
 sync(()=>app.finishWorkout());
 await wait(45);
 const completed=app.history[0];
 assert.equal(completed.exercises[0].id,'bp');
 assert.equal(completed.exercises[0].sets.length,2);
 assert.ok(completed.completedAt>0);
 const finished=new Date(completed.completedAt);
 const day=[finished.getDate(),finished.getMonth()+1,finished.getFullYear()].map(n=>String(n).padStart(2,'0')).join('/');
 assert.equal(completed.dateLabel,'Hôm nay · '+day);
 const saved=writes.length;
 const reply=await askHistory('Đẩy tạ đòn ghế phẳng lần trước bao nhiêu?');
 assert.match(reply,/Hiệp cuối · 52,5 kg × 7 lần/);
 assert.ok(reply.includes(completed.title));
 assert.ok(reply.endsWith(day),reply);
 assert.equal(writes.length,saved);
 unmount();showHub();await wait(45);
 assert.equal(await askHistory('BB Bench Press'),reply);
 assert.equal(writes.length,saved);
 // Hydrate the three presses together and select actual follow-up controls.
 unmount();
 const bar=['bp','Đẩy tạ đòn ghế phẳng',62];
 const flat=['db-bench','Đẩy tạ đơn ghế phẳng',24];
 const incline=['idb','Đẩy tạ đơn ghế dốc trên',18];
 const exercises=[bar,flat,incline].map(([id,name,weightKg])=>({
  id,name,sets:[{weightKg,reps:8,completedAt:completed.completedAt},{weightKg:999,reps:8,done:false}],
 }));
 const fixture={...JSON.parse(storageData.get(storageKey)),history:[{...completed,exercises}]};
 // Older demo saves contain a suggestion after 20:30. Preserve read flags and unrelated notices.
 const oldPlan=fixture.notifications.find(n=>n.id==='n1');
 oldPlan.body='Khung giờ vắng nhất là sau 20:30.';
 oldPlan.unread=false;
 fixture.notifications.find(n=>n.id==='n2').body='old calendar';
 storageData.set(storageKey,JSON.stringify(fixture));
 showHub();
 const deadline=performance.now()+3000;
 while(!app.hydrated){
  assert.ok(performance.now()<deadline,'History fixture did not hydrate');
  await wait(5);
 }
 for(const [question,choices] of [
  ['Lần trước đẩy ngực tạ đơn bao nhiêu?',[flat,incline]],
  ['lan truoc day nguc ta don bao nhieu?',[bar,flat,incline]],
 ]){
  for(const [,name,load] of choices){
   assert.equal(await askHistory(question),'Bạn muốn xem bài nào?');
   const chips=nodes(find('ScrollView',n=>n.props.horizontal)).filter(n=>n.type==='Pressable').map(text);
   assert.deepEqual(chips,choices.map(([,label])=>label));
   const answer=await askHistory(name,true);
   assert.ok(answer.includes(name) && answer.includes(load+' kg × 8 lần'),answer);
  }
 }
 assert.equal(writes.length,saved);
 assert.equal(app.notifications.find(n=>n.id==='n1').unread,false);
 assert.ok(!app.notifications.find(n=>n.id==='n1').body.includes('20:30'));
 assert.match(app.notifications.find(n=>n.id==='n2').body,/05:30 – 22:00.*01\/01\/2027.*07:00 – 19:00/);
 assert.deepEqual(app.notifications.slice(2),fixture.notifications.slice(2));
 const stored=storageData.get(storageKey);
 find('ScrollView',n=>!n.props.horizontal).scrollTo=noop;
 press('Cuộc trò chuyện mới');
 assert.ok(text(rootHost).includes('15 lượt vào mẫu'));
 assert.match(await askHistory('Giờ vắng',true),/Ngày thường.*\n.*20:30 · 15 lượt vào mẫu/);
 assert.match(await askHistory('Ngày 1/1 lúc nào vắng?'),/12:00 · 16 lượt vào mẫu/);
 assert.equal(await askHistory('tet phong mo may gio?'),'Bạn muốn hỏi Tết Dương lịch hay Tết Âm lịch?');
 assert.equal(await askHistory('Tết Âm lịch lúc nào vắng?'),'Mình chưa có lịch mở cửa dịp Tết Âm lịch.');
 assert.match(await askHistory('tet ta 1/1 gio nao vang?'),/Dương lịch hay Tết Âm lịch\?$/);
 assert.match(await askHistory('Tết Dương lịch lúc nào vắng?'),/12:00 · 16 lượt vào mẫu/);
 assert.match(await askHistory('sau 18:00 ngay 1/1'),/Không có mốc mẫu/);
 assert.match(await askHistory('1/1 lúc 20:30 có vắng không?'),/ngoài giờ mở cửa/);
 assert.match(await askHistory('Phòng đang đông không?'),/chưa có số người/);
 assert.match(await askHistory('Có phải chờ máy không?'),/thời gian chờ máy/);
 assert.match(await askHistory('Gói của tôi còn bao nhiêu ngày?'),/19\/01\/2027/);
 assert.match(await askHistory('DB Bench Press'),/24 kg × 8 lần/);
 assert.equal(storageData.get(storageKey),stored);
 assert.equal(writes.length,saved);
 console.log('PASS Expo sample entry card, dates, unmeasured traffic, saved notices, expiry and history isolation');
 console.log('PASS mounted Expo paired press prompts and all five chip selections');
 console.log('PASS mounted Expo assistant and real provider, completed sessions, active isolation, typing, quick prompt, remount and read-only answers');
 // Use the same revision: a pre-existing holiday booking must survive hydration.
 const closed='yoga-phuc-hoi-4', open='pilates-tham-4';
 const warning='Ngoài giờ mở cửa · 07:00 – 19:00';
 const slot=id=>app.classes.find(c=>c.id===id);
 const credits=app.ptRemaining;
 const before=app.bookings;
 sync(()=>assert.equal(app.toggleClassBooking(closed),false));
 sync(()=>assert.equal(app.toggleClassBooking('forged'),false));
 assert.equal(app.bookings,before);
 assert.equal(slot(closed).spotsLeft,5);
 const askClasses=async q=>{
  composer().clear=noop;
  sync(()=>composer().props.onSubmitEditing({nativeEvent:{text:q}}));
  const end=performance.now()+5000;
  while(!text(rootHost).includes('Đã tra cứu')){
   assert(performance.now()<end,text(rootHost).slice(-260));
   await wait(20);
  }
 };
 press('Cuộc trò chuyện mới');
 await askClasses('Tìm lớp Yoga ngày 01/01');
 assert.match(text(rootHost),/Chưa có lớp phù hợp/);
 assert.doesNotMatch(text(rootHost),/Xác nhận đặt lớp/);
 press('Cuộc trò chuyện mới');
 await askClasses('Tìm lớp ngày 01/01');
 assert.match(text(rootHost),/Pilates thảm/);
 assert.doesNotMatch(text(rootHost),/Yoga phục hồi/);
 press('Xác nhận đặt lớp');
 assert.equal(slot(open).isBooked,true);
 assert.equal(slot(open).spotsLeft,2);
 assert.ok(!slot(closed).isBooked);
 const params={};
 mocks['expo-router'].useLocalSearchParams=()=>params;
 mocks['react-native'].useWindowDimensions=()=>({width:320,height:568});
 mocks['react-native-svg']={default:'Svg',Ellipse:'Ellipse',__esModule:true};
 Object.assign(mocks['react-native-reanimated'],{
  __esModule:true,default:{View:'View'},Easing:{bezier:()=>noop},
  useAnimatedStyle:f=>f(),useSharedValue:value=>({value}),
 });
 const Detail=npm('./app/class-detail').default;
 const Booking=npm('./app/(tabs)/booking').default;
 const show=(screen,id,section)=>{
  Object.assign(params,{id,section});
  sync(()=>r.updateContainer(e(AppStateProvider,null,e(App),e(screen)),root,null));
 };
 show(Detail,open);
 press('Huỷ đặt');
 assert.equal(slot(open).spotsLeft,3);
 show(Detail,closed);
 assert.ok(text(rootHost).includes(warning));
 assert.doesNotMatch(text(rootHost),/Đặt chỗ|Vào danh sách chờ|Huỷ đặt/);
 show(Detail,'yoga-phuc-hoi-1');
 press('Đặt chỗ');
 assert.equal(slot('yoga-phuc-hoi-1').isBooked,true);
 press('Huỷ đặt');
 show(Detail,'pilates-tham');
 press('Vào danh sách chờ');
 assert.equal(app.bookings[0].statusLabel,'Đang chờ');
 press('Huỷ đặt');
 show(Detail,'4-2');
 assert.match(text(rootHost),/Không tìm thấy/);
 show(Booking);
 sync(()=>find('Pressable',n=>n.props.accessibilityLabel?.endsWith('01/01')).props.onPress());
 assert.ok(text(rootHost).includes(warning));
 assert.match(text(rootHost),/Ngưng đặt/);
 const legacy={id:'legacy-holiday',kind:'class',classId:closed,title:slot(closed).title,
  timeLabel:slot(closed).dayLabel+' · '+slot(closed).time,isUpcoming:true,statusLabel:'Đã đặt'};
 await wait(40);
 unmount();
 const previous=JSON.parse(storageData.get(storageKey));
 storageData.set(storageKey,JSON.stringify({...previous,bookings:[legacy,...previous.bookings]}));
 const restore=async()=>{
  mount();
  const end=performance.now()+3000;
  while(!app.hydrated){assert(performance.now()<end);await wait(10)}
 };
 await restore();
 assert.equal(slot(closed).isBooked,true);
 assert.equal(slot(closed).spotsLeft,4);
 show(Detail,closed);
 assert.ok(text(rootHost).includes(warning) && text(rootHost).includes('Huỷ đặt'));
 show(Booking,null,'2');
 assert.ok(text(rootHost).includes(warning));
 press('Huỷ lịch Yoga phục hồi, '+legacy.timeLabel);
 assert.equal(slot(closed).isBooked,false);
 assert.equal(slot(closed).spotsLeft,5);
 assert.equal(app.ptRemaining,credits);
 assert.deepEqual(app.bookings,before);
 await wait(40);
 unmount();
 await restore();
 assert.equal(slot(closed).isBooked,false);
 sync(()=>assert.equal(app.toggleClassBooking(closed),false));
 assert.deepEqual(app.bookings,before);
 console.log('PASS mounted Expo holiday search, booking, cancellation, direct guard, waitlist, same-revision restore and PT isolation');
 // Mount both production PT panes over the same live member provider.
 const qa='Trần Quốc Anh',dt='Lê Đức Thắng',fri='T6 · 01/01',sat='T7 · 02/01';
 const control=label=>find('Pressable',n=>text(n)===label).props;
 const tap=label=>sync(()=>control(label).onPress());
 const pickPT=()=>show(Booking,null,'1');
 const blockedLabel='Kết thúc sau giờ đóng cửa';
 const initialPT=app.bookings, groupData=app.classes;
 const writeCount=writes.length;
 pickPT();
 assert(control('Đã đặt buổi PT').disabled);
 assert(control('07:00').disabled && control('14:00').disabled);
 tap('18:30');
 const stalePress=control('Đặt buổi PT').onPress;
 tap(fri);
 assert(control('18:30').disabled && control('18:30').accessibilityState.selected);
 assert(text(rootHost).includes('Mở cửa 07:00 – 19:00'));
 assert(control(blockedLabel).disabled);
 sync(()=>stalePress());
 tap(blockedLabel);
 tap('07:00');
 assert(control('18:30').accessibilityState.selected);
 tap(sat);
 assert(!control('18:30').disabled && control('18:30').accessibilityState.selected);
 tap(fri);
 const staleAdd=app.addPtBooking;
 for(const args of [[qa,fri,'18:30'],[qa,fri,'14:00'],[qa,sat,'07:00'],[dt,sat,'10:30'],
   [qa,sat,'10:00'],[qa,'T5 · 01/01','17:00'],['fake',sat,'17:00'],[qa,sat,'09:00']]){
   sync(()=>assert.equal(app.addPtBooking(...args),false,args.join(' ')));
 }
 await wait(20);
 assert.equal(app.bookings,initialPT);
 assert.equal(app.ptRemaining,credits);
 assert.equal(writes.length,writeCount);
 tap('17:00');
 const submit=control('Đặt buổi PT').onPress;
 sync(()=>{submit();submit()});
 assert.equal(app.ptRemaining,credits-1);
 assert.equal(app.bookings[0].timeLabel,fri+' · 17:00');
 assert.equal(app.bookings.length,initialPT.length+1);
 sync(()=>assert.equal(staleAdd(dt,sat,'10:00'),false));
 sync(()=>assert.equal(app.addPtBooking(qa,fri,'17:00'),false));
 press(dt);
 assert(control('10:00').accessibilityState.selected);
 const other=control('Đặt buổi PT').onPress;
 press(qa);
 sync(()=>other());
 assert(control('17:00').accessibilityState.selected);
 assert.equal(app.ptRemaining,credits-1);
 const cancelId=app.bookings[0].id;
 sync(()=>{app.cancelBooking(cancelId);app.cancelBooking(cancelId)});
 assert.equal(app.ptRemaining,credits);
 assert.deepEqual(app.bookings,initialPT);
 assert.equal(app.classes,groupData);
 await wait(30);
 unmount();
 const oldPT={id:'pre-hours-pt',kind:'pt',isUpcoming:true,title:'PT 1:1 · '+qa,
   timeLabel:fri+' · 18:30',subtitle:'Khu tạ tự do',statusLabel:'Đã xác nhận'};
 const ptStored=JSON.parse(storageData.get(storageKey));
 storageData.set(storageKey,JSON.stringify({...ptStored,ptRemaining:0,bookings:[oldPT,...initialPT]}));
 const priorWrites=writes.length;
 await restore();
 pickPT();
 tap('17:00');
 assert(control('Đã dùng hết gói PT').disabled);
 tap('Đã dùng hết gói PT');
 sync(()=>assert.equal(app.addPtBooking(dt,sat,'10:00'),false));
 assert.equal(app.ptRemaining,0);
 assert.equal(writes.length,priorWrites);
 show(Booking,null,'2');
 assert.ok(text(rootHost).includes(warning));
 const refund=find('Pressable',n=>n.props.accessibilityLabel==='Huỷ lịch '+oldPT.title+', '+oldPT.timeLabel).props.onPress;
 sync(()=>{refund();refund()});
 assert.equal(app.ptRemaining,1);
 assert.deepEqual(app.bookings,initialPT);
 await wait(30);
 unmount();
 await restore();
 assert.equal(app.ptRemaining,1);
 assert.deepEqual(app.bookings,initialPT);
 sync(()=>assert.equal(app.addPtBooking(qa,fri,'18:30'),false));
 sync(()=>{
  assert.equal(app.addPtBooking(qa,sat,'18:30'),true);
  assert.equal(app.addPtBooking(qa,sat,'18:30'),false);
 });
 assert.equal(app.ptRemaining,0);
 assert.equal(app.bookings[0].timeLabel,sat+' · 18:30');
 assert.deepEqual(app.classes,groupData);
 console.log('PASS mounted Expo PT date retention, stale and duplicate denial, zero credits, restore, one refund and group isolation');
 process.exit(0);
})().catch(err=>{console.error(err);process.exit(1)});
