'use strict';
// Mount actual RootLayout/AppSplashOverlay with a minimal in-memory React host.
// Native splash, fonts, storage, animation clock and navigation are simulated.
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
const vm = require('node:vm');
const sync = fn => r.flushSyncFromReconciler(fn);
let hideCalls=0, resolveHide, fontReady=true, hydrated=false, splashVisible=true, demoResetOnLaunch=false, pathname='/onboarding';
let authFocused=true;
let replaced=[], simulateLogin=false,signedIn=false, AuthScreen, TabsLayout, HomeScreen, homeReadiness=[], mockFluid=null, readyReports=[];
let timingCalls=0, dismissed=0, prevented=0, fadeCompletion, fadeReaction, reducedMotion=false;
let id=0, timers=new Map();
const later=(fn,ms)=>{timers.set(++id,{fn,ms});return id;};
const cancel=i=>timers.delete(i);
const dismissSplash=()=>{dismissed++;splashVisible=false;};
const showToast=noop;
const router={replace:path=>{replaced.push(path);if(simulateLogin)pathname=path;},push:noop};
const StyleSheet={create:x=>x,absoluteFill:{}};
const state={
  get hydrated(){return hydrated;}, get splashVisible(){return splashVisible;}, get demoResetOnLaunch(){return demoResetOnLaunch;},
  hasOnboarded:false,get isSignedIn(){return signedIn;},setIsSignedIn:v=>{signedIn=v},dismissSplash,showToast,member:{name:'Hải',planName:'Premium'},weeklyGoal:5,completedThisWeek:3,todayPlan:{title:'Ngực & tay sau',exercises:[]},history:[],unreadCount:0,activeWorkout:null,setMascotMood:noop,startWorkout:noop,
};
const mockState={AppStateProvider:({children})=>children,useAppState:()=>state,useRevealState:()=>({fluidReveal:mockFluid,reportFluidDestinationReady:origin=>readyReports.push(origin)})};
let reportFrame;
const Stack=({children})=>{
  reportFrame=react.useContext(mocks['@/components/skia/AppSplashOverlay'].FirstFrame);
  return e(react.Fragment,null,children,simulateLogin?(pathname==='/auth'?e(AuthScreen):pathname==='/'?e(TabsLayout):null):null);
};
const Tabs=()=>e(HomeScreen); Tabs.Screen=()=>null;
Stack.Screen=props=>e('ScreenConfig',props);
const animated={
  __esModule:true,default:{View:'Animated.View',Image:'Animated.Image'},
  useAnimatedReaction:(_,reaction)=>{fadeReaction=reaction;},
  useSharedValue:value=>react.useRef({value}).current,useAnimatedStyle:fn=>fn(),
  useReducedMotion:()=>reducedMotion,cancelAnimation:noop,
  withTiming:(value,options,done)=>{if(options.duration===170) timingCalls++;if(value===0&&done)fadeCompletion=done;return value;},
  withDelay:(_,value)=>value,withSequence:(...values)=>values.at(-1),
  Easing:{inOut:()=>null,sin:()=>null,poly:()=>null},
};
const mocks={
  'react':react,'react-native':{StyleSheet,Pressable:'Pressable',View:'View',Text:'Text',ScrollView:'ScrollView',TextInput:'TextInput',KeyboardAvoidingView:'KeyboardAvoidingView',Platform:{OS:'android'},useWindowDimensions:()=>({width:390,height:844})},
  'react-native-reanimated':animated,'react-native-worklets':{scheduleOnRN:fn=>fn()},
  'expo-font':{useFonts:()=>[fontReady,null]},'expo-router':{Stack,Tabs,useRouter:()=>router,usePathname:()=>pathname,useIsFocused:()=>authFocused},
  'expo-splash-screen':{
    preventAutoHideAsync:async()=>{prevented++;},
    hideAsync:()=>{hideCalls++;return new Promise(resolve=>{resolveHide=resolve;});},
  },
  'expo-status-bar':{StatusBar:()=>null},
  'react-native-gesture-handler':{GestureHandlerRootView:'RootView'},
  'react-native-safe-area-context':{SafeAreaProvider:({children})=>children,SafeAreaView:'SafeAreaView'},
  'react-native-svg':{__esModule:true,default:'Svg',Path:'Path'},
  '@/components/MotionPrimitives':{PressableScale:'Button',BottomSheetModal:()=>null,FadeSlideIn:p=>{homeReadiness.push(p.ready);return e('FadeSlideIn',p,p.children)}},
  '@/data/demoData':{},
  '@/components/skia/SkiaBarChart':{SkiaBarChart:'Chart'},
  '@/components/AtlasBottomNav':{AtlasBottomNav:()=>null},
  'expo-image':{Image:'Image'},
  '@/state/AppStateContext':mockState,'@/theme/tokens':{colors:{warmIvory:'#fffbf4',deepEarth:'#35251d'}},
  '../PhusaLogo':{PhusaLogo:()=>null},
};
const load=file=>{
  const m={exports:{}};
  const js=ts.transpileModule(fs.readFileSync(path.resolve(dir,file),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,esModuleInterop:true,jsx:ts.JsxEmit.React}}).outputText;
  vm.runInNewContext(js,{__DEV__:false,module:m,exports:m.exports,setTimeout:later,clearTimeout:cancel,
    require(name){
      if(name==='@/components/weeklyBonus')return load('src/components/weeklyBonus.ts');
      if(Object.hasOwn(mocks,name))return mocks[name];
      if(name.endsWith('.webp')||name.endsWith('.png'))return name.split('/').pop().length;
      if(name.endsWith('.ttf')||name.startsWith('@expo-google-fonts/'))return {};
      if(name.startsWith('@/components/'))return {[name.split('/').at(-1)]:()=>null};
      throw Error('Unmocked import: '+name);
    }
  },{filename:file});
  return m.exports;
};
mocks['@/components/ExerciseDemo']=load('src/components/ExerciseDemo.tsx');
mocks['@/data/visitDensity']=load('src/data/visitDensity.ts');
mocks['@/theme/tokens']=load('src/theme/tokens.ts');
// Use the production batch and asset inventory with controllable native decoders.
let finishDecode, decodes=0;
const gate=new Promise(resolve=>{finishDecode=resolve});
const fakeImage=Object.assign(p=>e('Image',p),{loadAsync:async id=>{
  decodes++;
  if (id==='login-companion.webp'.length) await gate;
  return {width:320,height:320,id};
}});
mocks['expo-image']={Image:fakeImage};
mocks['@shopify/react-native-skia']={
  loadData:async(_,factory)=>factory({}),
  Skia:{Image:{MakeImageFromEncoded:()=>({})},Typeface:{MakeFreeTypeFaceFromData:()=>({})},Font:()=>({})},
};
mocks['react-native'].Dimensions={get:()=>({width:390,height:844})};
mocks['react-native-worklets'].runOnUIAsync=async fn=>fn();
for (const file of ['liquidMotion','skia/fluidRevealGeometry','skia/sedimentMotion']) {
  mocks['./'+file]=load('src/components/'+file+'.ts');
}
mocks['./launchBatch']=mocks['../launchBatch']=load('src/components/launchBatch.ts');
const assets=load('src/components/launchAssets.ts');
mocks['@/components/launchAssets']=mocks['../launchAssets']=assets;
mocks['@/components/skia/AppSplashOverlay']=load('src/components/skia/AppSplashOverlay.tsx');
const RootLayout=load('app/_layout.tsx').default;
AuthScreen=load('app/auth.tsx').default; TabsLayout=load('app/(tabs)/_layout.tsx').default; HomeScreen=load('app/(tabs)/index.tsx').default;
let nonce=0;
const mount=()=>sync(()=>r.updateContainer(e(RootLayout,{nonce:nonce++}),root,null));
const unmount=()=>sync(()=>r.updateContainer(null,root,null));
function find(n,type,name) {
  if(n.type===type&&(!name||n.props.name===name))return n;
  for(const child of n.children??[]) { const value=find(child,type,name); if(value)return value; }
}
const pause=()=>new Promise(resolve=>setTimeout(resolve,20));
(async()=>{
  assert.equal(prevented,1);
  fontReady=false;mount();await pause();
  assert.equal(find(rootHost,'RootView'),undefined,'fonts not settled; do not lay out the brand');
  assert.equal(hideCalls,0);
  fontReady=true;mount();await pause();
  assert.equal(hideCalls,0,'do not hide OS splash before root layout');
  const authOptions=find(rootHost,'ScreenConfig','auth').props.options;
  assert.equal(authOptions({route:{params:{fluid:'1'}}}).animation,'none','fluid owns its route transition');
  assert.equal(authOptions({route:{params:undefined}}).animation,'fade','direct auth keeps native fade');
  assert.equal(authOptions({route:{params:{fluid:'0'}}}).animation,'fade');
  assert.equal(timingCalls,0);
  assert.equal(find(rootHost,'Pressable').props.disabled,true);
  const bitmap=find(rootHost,'Animated.Image');
  assert.ok(bitmap,'same bundled native artwork is present during handoff');
  assert.equal(bitmap.props.fadeDuration,0,'no double native fade on bitmap');
  const layout=find(rootHost,'RootView').props.onLayout;
  sync(()=>{layout();layout();});
  assert.equal(hideCalls,1,'native handoff starts once');
  assert.equal(timingCalls,0);
  hydrated=true;mount();await pause();
  assert.equal(timingCalls,0,'hydration alone cannot start reveal while native splash is hiding');
  hydrated=false;mount();await pause();
  resolveHide();await pause();await pause();
  assert.equal(timingCalls,0,'native ready alone cannot start reveal before hydration');
  hydrated=true;mount();await pause();
  assert.equal(timingCalls,0,'do not reveal before the initial route is laid out');
  assert.equal(find(rootHost,'Pressable').props.disabled,true);
  sync(()=>{reportFrame('/onboarding');reportFrame('/onboarding');});await pause();
  assert.equal(timingCalls,0,'no reveal until the last local decode completes');
  const meter=()=>find(rootHost,'View').children.find(n=>n.props.accessibilityRole==='progressbar');
  assert.equal(meter().props.accessibilityValue.now,meter().props.accessibilityValue.max-1);
  assert.equal(assets.launchAssets.snapshot().ready,false);
  assert.ok(assets.drawingAssets.qr && assets.drawingAssets.highlight);
  finishDecode();await pause();await pause();
  assert.equal(assets.launchAssets.snapshot().ready,true);
  assert.equal(meter().props.accessibilityValue.now,meter().props.accessibilityValue.max);
  assert.ok(timingCalls>0,'native splash, hydration, images and first frame are ready');
  assert.equal(timers.size,0,'readiness cancels the missing-asset timeout');
  assert.equal(find(rootHost,'Pressable').props.disabled,false);
  assert.equal(dismissed,0,'animation callbacks are not auto-completed by this mock');
  // A real Settings replay flips splashVisible to true after the opening
  // mark finished. Artwork/copy wait for this flag to fall again.
  const firstMark=find(rootHost,'Animated.Image');
  const oldFade=fadeCompletion,oldReaction=fadeReaction;
  sync(()=>fadeReaction(true,false));mount();await pause();
  assert.equal(splashVisible,false,'underlying artwork is released during the fade');
  assert.equal(find(rootHost,'Animated.Image'),firstMark,'mark stays mounted until its fade ends');
  sync(()=>fadeCompletion(true));mount();await pause();
  assert.equal(find(rootHost,'Animated.Image'),undefined);
  for(let i=0;i<2;i++){
    const previousCalls=timingCalls;
    splashVisible=true;mount();await pause();await pause();
    assert.ok(find(rootHost,'Animated.Image'),'replay mounts a fresh mark, even after initial finish');
    assert.notEqual(find(rootHost,'Animated.Image'),firstMark);
    assert.ok(timingCalls>previousCalls,'replay starts the animation again');
    assert.equal(find(rootHost,'Pressable').props.disabled,false);
    const replayFade=fadeCompletion;
    sync(()=>{oldFade(true);oldReaction(true,false);});mount();await pause();
    assert.equal(splashVisible,true,'stale callbacks cannot end a fresh replay');
    if(i===0){sync(()=>fadeReaction(true,false));mount();await pause();assert.equal(splashVisible,false);}
    else {sync(()=>find(rootHost,'Pressable').props.onPress());assert.notEqual(fadeCompletion,replayFade,'skip uses a fresh completion callback');}
    sync(()=>fadeCompletion(true));mount();await pause();
    assert.equal(splashVisible,false,'replay completion releases hidden introduction artwork');
    assert.equal(find(rootHost,'Animated.Image'),undefined);
  }
  reducedMotion=true;
  splashVisible=true;mount();await pause();mount();await pause();
  assert.equal(splashVisible,false,'reduced-motion replay releases artwork without waiting for an animation');
  assert.equal(find(rootHost,'Animated.Image'),undefined);
  reducedMotion=false;
  unmount();await pause();
  splashVisible=true;
  timers.clear();
  hideCalls=0;timingCalls=0;
  mount();await pause();
  const fallback=[...timers.values()].find(x=>x.ms===1200);
  assert.ok(fallback,'fallback if the layout callback never arrives');
  timers.clear();sync(fallback.fn);assert.equal(hideCalls,1);
  sync(()=>find(rootHost,'RootView').props.onLayout());assert.equal(hideCalls,1);
  resolveHide();await pause();await pause();assert.equal(timingCalls,0);
  const assetTimeout=[...timers.values()].find(x=>x.ms===1200);
  assert.ok(assetTimeout,'asset timeout starts only when the native splash hands off');
  sync(assetTimeout.fn);await pause();assert.ok(timingCalls>0);
  const calls=timingCalls;sync(()=>reportFrame('/onboarding'));await pause();
  assert.equal(timingCalls,calls,'late image events cannot replay the zoom');
  unmount();await pause();
  timers.clear();timingCalls=0;hideCalls=0;replaced=[];
  // Fresh release can reopen a previously saved/deep-linked route; redirect and
  // hold the startup mark until the new introduction reports its first layout.
  demoResetOnLaunch=true;splashVisible=true;pathname='/settings';mount();await pause();
  assert.deepEqual(replaced,['/onboarding'],'new demo launch forces introduction from settings');
  sync(()=>find(rootHost,'RootView').props.onLayout());resolveHide();await pause();
  sync(()=>reportFrame('/'));await pause();
  assert.equal(timingCalls,0,'stale Home image cannot release an update reset splash');
  pathname='/onboarding';mount();await pause();
  assert.equal(timingCalls,0,'new onboarding layout must be ready');
  sync(()=>reportFrame('/onboarding'));await pause();
  assert.ok(timingCalls>0);
  assert.deepEqual(replaced,['/onboarding'],'redirect once');
  // After the complete cold-start reveal, exercise the actual Auth button,
  // TabsLayout guard and Home component with simulated router/native hosts.
  sync(()=>fadeReaction(true,false));mount();await pause();
  sync(()=>fadeCompletion(true));mount();await pause();
  mockFluid={x:20,y:800,width:350,height:54};readyReports=[];
  authFocused=false;simulateLogin=true;pathname='/auth';mount();await pause();
  assert.equal(readyReports.length,0,'route name alone does not mean actual auth layout');
  const companion=find(rootHost,'Image');
  assert.equal(companion.props.transition,0,'static login artwork has no second fade');
  function findLayout(n){if(n.type==='View'&&n.props.onLayout)return n;for(const c of n.children||[]){const result=findLayout(c);if(result)return result;}}
  sync(()=>findLayout(rootHost).props.onLayout());await pause();
  assert.equal(readyReports.length,0,'a preloaded but unfocused auth cannot release the cover');
  authFocused=true;mount();await pause();
  assert.equal(companion.props.source,assets.preparedImage('login-companion.webp'.length));
  assert.equal(decodes,5,'replays and remounts reuse the same decoded images');
  assert.deepEqual(readyReports,[mockFluid],'auth reports the current transaction after layout and decode');
  mockFluid=null;mount();await pause();
  assert.equal(find(rootHost,'Image'),companion,'login reuses the same bitmap through handoff');
  function hasText(n,text){return n.value===text||(n.children||[]).some(c=>hasText(c,text));}
  function button(n,label){if(n.type==='Button'&&(n.props.accessibilityLabel===label||hasText(n,label)))return n;for(const c of n.children||[]){const result=button(c,label);if(result)return result;}}
  const demo=button(rootHost,'Đăng nhập demo');
  assert.ok(demo,'actual auth demo button');
  sync(()=>demo.props.onPress());mount();await pause();
  assert.equal(signedIn,true);assert.equal(pathname,'/');assert.equal(replaced.at(-1),'/');
  assert.ok(hasText(rootHost,'Mật độ phòng'),'actual Home content mounted');
  const homeChart=find(rootHost,'Chart');
  const verifyVisits=chart=>{
    assert.deepEqual(Array.from(chart.props.data,d=>d.label),['06:00','12:00','16:00','18:00','20:30']);
    assert.deepEqual(Array.from(chart.props.data,d=>d.value),[18,16,24,42,15].map(n=>n/42));
    assert.ok(hasText(rootHost,'Mẫu ngày thường'));
  };
  verifyVisits(homeChart);
  assert.ok(hasText(rootHost,'18:00 · 42 lượt vào'));
  sync(()=>homeChart.props.onSelectBar(4));
  assert.ok(hasText(rootHost,'20:30 · 15 lượt vào'));
  assert.ok(button(rootHost,'Hiện mã QR'),'actual Home QR button mounted');
  assert.ok(homeReadiness.length>0&&homeReadiness.every(Boolean),'all actual Home entrance wrappers enabled');
  assert.equal(find(rootHost,'Animated.Image'),undefined,'opening mark does not block signed-in Home');
  assert.equal(replaced.filter(p=>p==='/onboarding').length,1,'no reset redirect on login');
  unmount();
  console.log('PASS launch gate: fonts → layout/hide → nativeReady + hydration + content → reveal, layout/fallback handoff once-only, Settings replay twice, skip, reduced motion, fresh preview redirect, auth handoff and demo login to Home');

  // Mount the actual Workout tab and sheet boundary, replacing only the chart host.
  mocks['react-native'].Modal='Modal';
  mocks['react-native-safe-area-context'].useSafeAreaInsets=()=>({bottom:0});
  animated.default.createAnimatedComponent=component=>component;
  animated.Easing.bezier=()=>null;
  mocks['@/components/MotionPrimitives'].BottomSheetModal=load('src/components/MotionPrimitives.tsx').BottomSheetModal;
  mocks['@/components/skia/SkiaBarChart']={SkiaBarChart:'Chart'};
  mocks['@/data/demoData'].WEEK_SCHEDULE_ITEMS=[{day:'Thứ 7',label:'Hôm nay'}];
  const Workout=load('app/(tabs)/workout.tsx').default;
  sync(()=>r.updateContainer(e(Workout),root,null));
  assert.ok(hasText(rootHost,'Bài tập'));
  assert.equal(find(rootHost,'Chart'),undefined);
  assert.equal(find(rootHost,'Modal'),undefined);
  sync(()=>button(rootHost,'Lịch tập tuần').props.onPress());
  const chart=find(find(rootHost,'Modal'),'Chart');
  assert.ok(chart);
  verifyVisits(chart);
  assert.ok(hasText(rootHost,'20:30 · 15 lượt vào'));
  sync(()=>chart.props.onSelectBar(1));
  assert.ok(hasText(rootHost,'12:00 · 16 lượt vào'));
  assert.equal(chart.props.selectedIndex,1);
  sync(()=>find(rootHost,'Modal').props.onRequestClose());
  assert.equal(find(rootHost,'Chart'),undefined);
  assert.equal(find(rootHost,'Modal'),undefined);
  unmount();
  console.log('PASS Workout mounts hourly traffic only inside the weekly schedule and releases it on close');
  // Keep an actual list row mounted while editing. Typing must not reconcile
  // the row again or recreate its handler.
  state.todayPlan.exercises=[{id:'press',name:'Đẩy tạ',sets:3,reps:'10',weightKg:20}];
  let saved;
  state.saveRoutine=plan=>{saved=plan};
  const render=Screen=>sync(()=>r.updateContainer(e(Screen),root,null));
  render(Workout);
  const onRow=find(rootHost,'Pressable').props.onPress;
  sync(onRow);
  sync(()=>find(rootHost,'TextInput').props.onChangeText('4'));
  assert.equal(find(rootHost,'Pressable').props.onPress,onRow);
  sync(()=>button(rootHost,'Lưu thay đổi').props.onPress());
  assert.equal(saved.exercises[0].sets,4);
  unmount();

  let finishes=0, starts=0;
  state.activeWorkout={currentExerciseIndex:0,setsByExercise:{press:[{id:'1',weightKg:20,reps:10}]}};
  state.startWorkout=()=>{starts++};
  state.finishWorkout=()=>{finishes++;state.activeWorkout=null};
  mocks['@/data/demoData'].formatNumberVN=String;
  mocks['@/components/WorkoutSheet']={WorkoutSheet:'WorkoutSheet'};
  mocks['@/components/WorkoutBar']={WorkoutClock:'Clock',WorkoutBar:'Bar',barWidth:()=>300,dockBottom:()=>80};
  const Active=load('app/active-workout.tsx').default;
  render(Active);
  sync(()=>find(rootHost,'WorkoutSheet').props.onFinish());
  const finish=button(rootHost,'Hoàn thành buổi tập').props.onPress;
  sync(()=>{finish();finish()});
  assert.equal(finishes,1);
  assert.equal(replaced.at(-1),'/progress');
  unmount();
  render(Active);
  assert.equal(starts,0,'reopening a stale route must never start another workout');
  assert.equal(replaced.at(-1),'/workout');
  unmount();

  mocks['./WorkoutBar']=mocks['@/components/WorkoutBar'];
  const Pill=load('src/components/GlobalWorkoutPill.tsx').GlobalWorkoutPill;
  state.activeWorkout={minimized:true};
  pathname='/assistant-hub';render(Pill);
  assert.equal(find(rootHost,'Bar'),undefined);
  pathname='/workout';render(Pill);
  assert.ok(find(rootHost,'Bar'));
  unmount();

  let reloads=0;
  mocks['react-native'].Switch='Switch';
  mocks['expo-constants']={};
  mocks['expo-updates']={isEnabled:true,runtimeVersion:'1.0.0',channel:'preview',
    useUpdates:()=>({isUpdatePending:true}),reloadAsync:async()=>{reloads++}};
  state.prefs={};
  router.canDismiss=()=>false;
  const Settings=load('app/settings.tsx').default;
  render(Settings);
  assert.equal(button(rootHost,'Cài đặt bản cập nhật').props.disabled,true);
  state.activeWorkout=null;
  render(Settings);
  assert.ok(hasText(rootHost,'Bấm lần nữa để cài đặt'));
  assert.equal(reloads,0);
  sync(()=>button(rootHost,'Cài đặt bản cập nhật').props.onPress());
  assert.equal(reloads,1);
  sync(()=>button(rootHost,'Đăng xuất').props.onPress());
  assert.equal(signedIn,false);
  assert.equal(replaced.at(-1),'/auth');
  unmount();
  console.log('PASS exercise edit isolation, single finish, stale route, assistant pill, update and logout');
  process.exit(0);
})().catch(err=>{console.error(err);process.exit(1);});
