'use strict';
// Mount actual FluidRevealOverlay with the existing React reconciler.
// Native render nodes, UI-clock callbacks, route state and timers are simulated.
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
let pathname='/onboarding', destinationReady=false, reduced=false, origin=null;
let now=0, id=0, timers=new Map(), scheduled=[], timings=[], navigations=[], clears=[];
const later=(fn,ms)=>{timers.set(++id,{fn,at:now+ms});return id;};
const cancel=i=>timers.delete(i);
function clear() { clears.push(origin?.label); origin=null; destinationReady=false; }
const state={
  get fluidReveal(){return origin;},
  get fluidDestinationReady(){return destinationReady;},
  clearFluidReveal:clear,
};
const StyleSheet={create:x=>x,absoluteFill:{}};
const animated={
  __esModule:true, default:{View:'Animated.View'},
  useSharedValue:value=>react.useRef({value}).current,
  useAnimatedStyle:fn=>fn(),
  useReducedMotion:()=>reduced,
  cancelAnimation:noop,
  Easing:{linear:x=>x},
  withTiming(value,options,done) {
    timings.push({value,duration:options.duration,done,delay:0});
    // This mock tests callback ordering, not rendering or interpolation.
    return value;
  },
  withDelay(delay,value) {
    timings.at(-1).delay=delay;
    return value;
  },
};
const mocks={
  'react':react,'react-native':{StyleSheet,View:'View',useWindowDimensions:()=>({width:390,height:844})},
  'react-native-svg':{__esModule:true,default:'Svg',Path:'Path'},
  'expo-router':{usePathname:()=>pathname},
  'react-native-reanimated':animated,
  'react-native-worklets':{scheduleOnRN:(fn,...args)=>scheduled.push(()=>fn(...args))},
  '@/state/AppStateContext':{useRevealState:()=>state},
};
const load=file=>{
  const m={exports:{}};
  const js=ts.transpileModule(fs.readFileSync(path.resolve(dir,file),'utf8'),{
    compilerOptions:{module:ts.ModuleKind.CommonJS,esModuleInterop:true,jsx:ts.JsxEmit.React},
  }).outputText;
  vm.runInNewContext(js,{
    module:m,exports:m.exports,setTimeout:later,clearTimeout:cancel,
    require(name){if(Object.hasOwn(mocks,name))return mocks[name];throw Error('Unmocked import: '+name);},
  },{filename:file});
  return m.exports;
};
mocks['./fluidRevealGeometry']=load('src/components/skia/fluidRevealGeometry.ts');
const {FluidRevealOverlay}=load('src/components/skia/FluidRevealOverlay.tsx');
let nonce=0;
const pause=()=>new Promise(resolve=>setTimeout(resolve,10));
async function render(){
  sync(()=>r.updateContainer(e(FluidRevealOverlay,{nonce:nonce++}),root,null));
  await pause();
}
async function unmount(){
  sync(()=>r.updateContainer(null,root,null));
  await pause();
}
function start(label){
  origin={label,x:24,y:740,width:342,height:56,onComplete:()=>navigations.push(label)};
  destinationReady=false;
  return render();
}
function coverAnimations(){return timings.filter(t=>t.value===.5);}
function releases(){return timings.filter(t=>t.value===1 && t.done);}
function latestCover(){
  const current=coverAnimations().at(-1);
  assert.ok(current);
  assert.equal(current.duration,470);
  const foreground=timings.filter(t=>t.value===1 && !t.done);
  assert.equal(foreground.length,coverAnimations().length);
  assert.equal(foreground.at(-1)?.duration,940);
  return current;
}
function latestRelease(){const current=releases().at(-1);assert.ok(current);assert.equal(current.duration,470);assert.equal(current.delay,32);return current;}
function completeUI(animation,finished=true){assert.equal(typeof animation.done,'function');animation.done(finished);}
async function flushRN(){
  sync(()=>{while(scheduled.length)scheduled.shift()();});
  await pause();
}
async function finish(animation,finished=true){completeUI(animation,finished);await flushRN();}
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
  assert.equal(timers.size,0,'unmount cancels fallback');
  pathname='/onboarding';destinationReady=false;reduced=false;origin=null;
  now=0;scheduled=[];timings=[];navigations=[];clears=[];
}

(async()=>{
  await start('normal');
  const cover=latestCover();
  completeUI(cover,false);await flushRN();
  assert.deepEqual(navigations,[],'cancelled cover must not navigate');
  completeUI(cover);
  assert.deepEqual(navigations,[],'UI completion queues RN navigation');
  await flushRN();
  assert.deepEqual(navigations,['normal']);
  await finish(cover);
  assert.deepEqual(navigations,['normal'],'cover callback replay cannot navigate twice');
  assert.equal(releases().length,0);
  pathname='/auth';await render();
  assert.equal(releases().length,0,'auth path alone does not release cover before layout');
  destinationReady=true;await render();
  assert.equal(releases().length,1,'cover releases after both auth path and destination layout');
  const release=latestRelease();
  pathname='/settings';await render();
  assert.equal(releases().length,1,'late route change does not restart release');
  await finish(release);
  assert.deepEqual(clears,['normal'],'release still clears after another path change');
  await render();
  assert.equal(rootHost.children.length,0);
  await reset();

  await start('fallback');
  await finish(latestCover());
  assert.deepEqual(navigations,['fallback']);
  await advance(1000);
  pathname='/auth';await render();
  assert.equal(releases().length,0);
  await advance(1000);
  pathname='/onboarding';await render();
  assert.equal(releases().length,0);
  await advance(499);
  assert.equal(releases().length,0);
  await advance(1);
  assert.equal(releases().length,1,'fallback releases within 2500ms of cover, even if pathname changes');
  assert.deepEqual(navigations,['fallback'],'fallback never navigates again');
  await finish(latestRelease());
  assert.deepEqual(clears,['fallback']);
  await reset();

  await start('ready-first');
  destinationReady=true;await render();
  assert.equal(releases().length,0,'readiness before cover cannot release');
  await finish(latestCover());
  assert.equal(releases().length,0,'readiness without route commit cannot release');
  pathname='/auth';await render();
  assert.equal(releases().length,1,'route commit after readiness releases');
  await finish(latestRelease());
  await reset();

  await start('redirected');
  await finish(latestCover());
  pathname='/settings';await render();
  assert.equal(releases().length,1,'unexpected redirect/back recovers without masking unrelated screen');
  assert.deepEqual(navigations,['redirected']);
  await finish(latestRelease());
  assert.deepEqual(clears,['redirected']);
  await reset();

  reduced=true;await start('reduced');
  assert.deepEqual(navigations,['reduced'],'reduce motion bypasses visual cover');
  assert.deepEqual(clears,['reduced']);
  assert.equal(timings.length,0);
  assert.equal(rootHost.children.length,0);
  await reset();

  await start('stale-cover');
  completeUI(latestCover()); // UI completed, but RN callback not delivered yet.
  await start('replacement');
  await flushRN();
  assert.deepEqual(navigations,[],'old covered callback cannot navigate replacement');
  await finish(latestCover());
  assert.deepEqual(navigations,['replacement']);
  pathname='/auth';destinationReady=true;await render();
  const oldRelease=latestRelease();
  completeUI(oldRelease);
  pathname='/onboarding';await start('newest');
  await flushRN();
  assert.deepEqual(clears,[],'old release callback cannot clear newer reveal');
  assert.equal(origin.label,'newest');
  await finish(latestCover());
  pathname='/auth';destinationReady=true;await render();
  await finish(latestRelease());
  assert.deepEqual(navigations,['replacement','newest']);
  assert.deepEqual(clears,['newest']);
  await reset();
  console.log('PASS actual mounted fluid overlay: once-only cover, auth layout gate, bounded fallback, late route and stale callback protection, reduced motion');
  process.exit(0);
})().catch(err=>{console.error(err);process.exit(1);});
