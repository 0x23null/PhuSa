'use strict';
// Mount actual OnboardingScreen with the existing React reconciler.
// Native layout measurements, gestures, animations and route state are simulated.
const path = require('path'),fs = require('fs'), Module = require('module'),assert=require('assert/strict');
const dir=path.resolve(__dirname,'../apps/mobile'), npm=Module.createRequire(dir+'/package.json');
const react=npm('react'),ts=npm('typescript'), Reconciler=npm('react-reconciler');
const e=react.createElement,noop=()=>{};
const remove=(p,c)=>{let i=p.children.indexOf(c);if(i>=0)p.children.splice(i,1);};
const add=(p,c,b)=>{remove(p,c);if(b)p.children.splice(p.children.indexOf(b),0,c);else p.children.push(c);};
const measures=[];
const node=(type,props)=>({type,props,children:[],measureInWindow:callback=>{measures.push(callback);}});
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
let reduced=false, width=390, height=844;
let now=0,id=0,timers=new Map(),routes=[],flags=[],reveals=[];
const later=(fn,ms)=>{timers.set(++id,{fn,at:now+ms});return id;};
const cancel=id=>timers.delete(id);
const preloads=[];
const router={replace:route=>routes.push(route),prefetch:route=>preloads.push(route)};
const state={
  splashVisible:false,setHasOnboarded:flag=>flags.push(flag),
  triggerFluidReveal:origin=>reveals.push(origin),
};
const StyleSheet={create:x=>x,absoluteFill:{}};
const gesture=()=>Object.fromEntries(
  ['activeOffsetX','failOffsetY','onUpdate','onEnd','onFinalize','requireExternalGestureToFail']
    .map(name=>[name,function(){return this;}])
);
const animated={
  __esModule:true,default:{View:'Animated.View'},
  useSharedValue:value=>react.useRef({value}).current,useAnimatedStyle:fn=>fn(),
  useReducedMotion:()=>reduced,cancelAnimation:noop,runOnJS:fn=>fn,
  withTiming:value=>value,withDelay:(_,value)=>value,Easing:{bezier:()=>x=>x},
};
const mocks={
  'react':react,'react-native':{StyleSheet,View:'View',Text:'Text',ScrollView:'ScrollView',useWindowDimensions:()=>({width,height})},
  'react-native-safe-area-context':{SafeAreaView:'SafeAreaView',useSafeAreaInsets:()=>({top:47,bottom:34})},
  'react-native-svg':{__esModule:true,default:'Svg',Defs:'Defs',RadialGradient:'RadialGradient',Rect:'Rect',Stop:'Stop'},
  'react-native-reanimated':animated,
  'react-native-gesture-handler':{Gesture:{Pan:gesture,Native:gesture},GestureDetector:({children})=>children},
  'expo-linear-gradient':{LinearGradient:'LinearGradient'},
  'expo-router':{useRouter:()=>router},
  '@/components/OnboardingArtwork':{OnboardingArtwork:'OnboardingArtwork'},
  '@/components/Icon':{Icon:'Icon'},
  '@/components/MotionPrimitives':{PressableScale:'Pressable'},
  '@/components/PhusaLogo':{PhusaLogo:'PhusaLogo'},
  '@/components/skia/AppSplashOverlay':{FirstFrame:react.createContext(noop)},
  '@/state/AppStateContext':{useAppState:()=>state},
  '@/theme/tokens':{fonts:{}},
};
const load=file=>{
  const m={exports:{}};
  const js=ts.transpileModule(fs.readFileSync(path.resolve(dir,file),'utf8'),{
    compilerOptions:{module:ts.ModuleKind.CommonJS,esModuleInterop:true,jsx:ts.JsxEmit.React},
  }).outputText;
  vm.runInNewContext(js,{
    module:m,exports:m.exports,setTimeout:later,clearTimeout:cancel,
    requestIdleCallback:fn=>later(fn,1),cancelIdleCallback:cancel,
    require(name){if(Object.hasOwn(mocks,name))return mocks[name];throw Error('Unmocked import: '+name);},
  },{filename:file});
  return m.exports;
};
mocks['@/components/onboardingLayout']=load('src/components/onboardingLayout.ts');
const OnboardingScreen=load('app/onboarding.tsx').default;
let nonce=0;
const pause=()=>new Promise(resolve=>setTimeout(resolve,10));
async function render(){
  sync(()=>r.updateContainer(e(OnboardingScreen,{nonce:nonce++}),root,null));
  await pause();
}
async function unmount(){
  sync(()=>r.updateContainer(null,root,null));
  await pause();
}
function find(host,predicate){
  if(predicate(host))return host;
  for(const c of host.children??[]){const match=find(c,predicate);if(match)return match;}
}
function textOf(host){
  if(host.type==='#text')return host.value;
  return (host.children??[]).map(textOf).join('');
}
function pressable(label){
  const el=find(rootHost,n=>n.type==='Pressable'&&(n.props.accessibilityLabel===label||textOf(n)===label));
  assert.ok(el,'find pressable '+label);return el;
}
function ctaAnchor(){
  const el=find(rootHost,n=>n.type==='View'&&n.props.collapsable===false&&typeof n.props.onLayout==='function');
  assert.ok(el,'native CTA ref/layout anchor exists');return el;
}
function press(label){sync(pressable(label).props.onPress);}
async function finalPage(){
  press('Trang 3');await pause();
  assert.ok(pressable('Bắt đầu'));
}
function checkBounds(expected){
  assert.equal(reveals.length,1);
  const {x,y,width,height}=reveals[0];
  assert.deepEqual([x,y,width,height],expected);
}
function assertDirect(){
  assert.deepEqual(flags,[true]);
  assert.deepEqual(routes,['/auth']);
  assert.equal(reveals.length,0);
}
async function advance(ms){
  const end=now+ms;
  for(;;){
    const next=[...timers.entries()].filter(([,timer])=>timer.at<=end).sort((a,b)=>a[1].at-b[1].at)[0];
    if(!next)break;
    const [timerId,timer]=next;now=timer.at;timers.delete(timerId);
    sync(timer.fn);await pause();
  }
  now=end;
}
async function reset(){
  await unmount();
  assert.equal(timers.size,0,'unmount cancels pending measurement fallback');
  measures.length=0;routes=[];flags=[];reveals=[];now=0;reduced=false;width=390;height=844;
}

(async()=>{
  await render();
  await advance(1);
  assert.deepEqual(preloads,['/auth'],'prefetch without navigating on idle');
  assert.deepEqual(routes,[]);
  // Initial layout measures the CTA. A second layout supersedes any late
  // asynchronous result from the old geometry.
  sync(ctaAnchor().props.onLayout);
  sync(ctaAnchor().props.onLayout);
  assert.equal(measures.length,2);
  sync(()=>measures[1](24,740,342,56));
  sync(()=>measures[0](99,999,5,5));
  await finalPage();
  await advance(1);
  assert.equal(preloads.length,1,'no duplicate preload on page changes');
  const startPress=pressable('Bắt đầu').props.onPress;
  sync(()=>{startPress();startPress();});
  await pause();
  assert.equal(measures.length,2,'cached viewport anchor requires no fresh native measurement on press');
  checkBounds([24,740,342,56]);
  assert.deepEqual(flags,[],'do not persist onboarding while fluid cover is rising');
  assert.deepEqual(routes,[],'do not navigate until cover callback');
  const art=find(rootHost,n=>n.type==='OnboardingArtwork');
  assert.equal(art.props.paused,true,'illustration updates pause on final CTA');
  sync(()=>reveals[0].onComplete());
  assert.deepEqual(flags,[true]);
  assert.equal(routes.length,1);
  assert.equal(routes[0].pathname,'/auth');
  assert.equal(routes[0].params.fluid,'1');
  await reset();

  await render();
  sync(ctaAnchor().props.onLayout);
  sync(()=>measures[0](24,740,342,56));
  width=430;height=932;await render();
  await finalPage();
  press('Bắt đầu');
  assert.equal(measures.length,2,'viewport changed, cached geometry must not be reused');
  assert.deepEqual(routes,[]);
  assert.deepEqual(flags,[]);
  sync(()=>measures[1](28,840,374,58));
  checkBounds([28,840,374,58]);
  assert.deepEqual(flags,[]);
  assert.equal(timers.size,0,'valid fallback measurement cancels timeout');
  sync(()=>reveals[0].onComplete());
  assert.equal(routes[0].params.fluid,'1');
  assert.deepEqual(flags,[true]);
  await reset();

  await render();await finalPage();
  press('Bắt đầu');assert.equal(measures.length,1);
  await advance(179);assert.deepEqual(routes,[]);
  await advance(1);assertDirect();
  sync(()=>measures[0](24,740,342,56)); // Missed the measurement deadline.
  assertDirect();
  await reset();

  await render();await finalPage();press('Bắt đầu');
  sync(()=>measures[0](0,0,0,0));assertDirect();
  assert.equal(timers.size,0);
  await reset();

  reduced=true;await render();await finalPage();
  press('Bắt đầu');assertDirect();
  assert.equal(measures.length,0,'reduced-motion direct auth needs no CTA measurement');
  await reset();

  await render();press('Bỏ qua');assertDirect();
  assert.equal(measures.length,0);
  await reset();

  await render();await finalPage();press('Bắt đầu');
  const late=measures[0];await unmount();
  sync(()=>late(24,740,342,56));await advance(200);
  assert.deepEqual(flags,[]);assert.deepEqual(routes,[]);assert.deepEqual(reveals,[]);
  await reset();

  await render();sync(ctaAnchor().props.onLayout);sync(()=>measures[0](24,740,342,56));
  await finalPage();press('Bắt đầu');checkBounds([24,740,342,56]);
  const oldComplete=reveals[0].onComplete;await unmount();sync(oldComplete);
  assert.deepEqual(flags,[],'cover callback from removed onboarding must not persist state');
  assert.deepEqual(routes,[],'cover callback from removed onboarding must not navigate');
  await reset();
  console.log('PASS mounted onboarding CTA: cached native anchor, stale/changed viewport handling, deferred persistence, duplicate press guard, valid/invalid/timeout fallback, reduced motion/skip, unmount safety');
  process.exit(0);
})().catch(err=>{console.error(err);process.exit(1);});
