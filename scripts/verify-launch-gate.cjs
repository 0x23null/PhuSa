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
let replaced=[];
let timingCalls=0, dismissed=0, prevented=0, fadeCompletion, fadeReaction, reducedMotion=false;
let id=0, timers=new Map();
const later=(fn,ms)=>{timers.set(++id,{fn,ms});return id;};
const cancel=i=>timers.delete(i);
const dismissSplash=()=>{dismissed++;splashVisible=false;};
const showToast=noop;
const router={replace:path=>replaced.push(path)};
const StyleSheet={create:x=>x,absoluteFill:{}};
const state={
  get hydrated(){return hydrated;}, get splashVisible(){return splashVisible;}, get demoResetOnLaunch(){return demoResetOnLaunch;},
  hasOnboarded:false,isSignedIn:false,dismissSplash,showToast,
};
const mockState={AppStateProvider:({children})=>children,useAppState:()=>state};
let reportFrame;
const Stack=({children})=>{
  reportFrame=react.useContext(mocks['@/components/skia/AppSplashOverlay'].FirstFrame);
  return children;
};
Stack.Screen=props=>e('ScreenConfig',props);
const animated={
  __esModule:true,default:{View:'Animated.View',Image:'Animated.Image'},
  useAnimatedReaction:(_,reaction)=>{fadeReaction=reaction;},
  useSharedValue:value=>react.useRef({value}).current,useAnimatedStyle:fn=>fn(),
  useReducedMotion:()=>reducedMotion,cancelAnimation:noop,
  withTiming:(value,options,done)=>{timingCalls++;if(value===0&&done)fadeCompletion=done;return value;},
  withDelay:(_,value)=>value,withSequence:(...values)=>values.at(-1),
  Easing:{inOut:()=>null,sin:()=>null,poly:()=>null},
};
const mocks={
  'react':react,'react-native':{StyleSheet,Pressable:'Pressable'},
  'react-native-reanimated':animated,'react-native-worklets':{scheduleOnRN:fn=>fn()},
  'expo-font':{useFonts:()=>[fontReady,null]},'expo-router':{Stack,useRouter:()=>router,usePathname:()=>pathname},
  'expo-splash-screen':{
    preventAutoHideAsync:async()=>{prevented++;},
    hideAsync:()=>{hideCalls++;return new Promise(resolve=>{resolveHide=resolve;});},
  },
  'expo-status-bar':{StatusBar:()=>null},
  'react-native-gesture-handler':{GestureHandlerRootView:'RootView'},
  'react-native-safe-area-context':{SafeAreaProvider:({children})=>children},
  '@/state/AppStateContext':mockState,'@/theme/tokens':{colors:{warmIvory:'#fffbf4',deepEarth:'#35251d'}},
  '../PhusaLogo':{PhusaLogo:()=>null},
};
const load=file=>{
  const m={exports:{}};
  const js=ts.transpileModule(fs.readFileSync(path.resolve(dir,file),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,esModuleInterop:true,jsx:ts.JsxEmit.React}}).outputText;
  vm.runInNewContext(js,{module:m,exports:m.exports,setTimeout:later,clearTimeout:cancel,
    require(name){
      if(Object.hasOwn(mocks,name))return mocks[name];
      if(name.endsWith('.ttf')||name.endsWith('splash-icon.png')||name.startsWith('@expo-google-fonts/'))return {};
      if(name.startsWith('@/components/'))return {[name.split('/').at(-1)]:()=>null};
      throw Error('Unmocked import: '+name);
    }
  },{filename:file});
  return m.exports;
};
mocks['@/components/skia/AppSplashOverlay']=load('src/components/skia/AppSplashOverlay.tsx');
const RootLayout=load('app/_layout.tsx').default;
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
  assert.ok(timingCalls>0,'native splash, hydration and first frame are ready');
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
  unmount();
  console.log('PASS launch gate: fonts → layout/hide → nativeReady + hydration + content → reveal, layout/fallback handoff once-only, Settings replay twice, skip, reduced motion and fresh preview redirect');
  process.exit(0);
})().catch(err=>{console.error(err);process.exit(1);});
