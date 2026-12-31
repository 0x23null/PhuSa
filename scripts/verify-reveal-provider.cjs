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
const storage={
  getItem:async()=>JSON.stringify({member:{name:'An'},completedThisWeek:4,weeklyGoal:6}),
  setItem:async(_,raw)=>writes.push(JSON.parse(raw)),
  removeItem:async()=>{},
};
const mocks={'@react-native-async-storage/async-storage':storage};
for(const ext of ['.ts','.tsx'])Module._extensions[ext]=(mod,file)=>mod._compile(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,esModuleInterop:true,jsx:ts.JsxEmit.React}}).outputText,file);
const orig=Module._load;Module._load=function(id,par,main){return Object.hasOwn(mocks,id)?mocks[id]:orig.call(this,id.startsWith('@/')?path.resolve(dir,'src',id.slice(2)):id,par,main)};
const {AppStateProvider,useAppState,useRevealState}=npm('./src/state/AppStateContext');
let appRenders=0,revealRenders=0,app,reveal;
function App(){appRenders++;app=useAppState();return e('App');}
function Reveal(){revealRenders++;reveal=useRevealState();return e('Reveal')}
r.flushSyncFromReconciler(()=>r.updateContainer(e(AppStateProvider,null,e(App),e(Reveal)),root,null));
const sync=fn=>r.flushSyncFromReconciler(fn);
(async()=>{
 // Wait for real AppStateProvider async hydration to settle before measuring.
 await new Promise(resolve=>setTimeout(resolve,30));
 assert.equal(app.hydrated,true);
 assert.equal(app.member.name,'An');
 assert.equal(writes.length,0,'reading persisted data should not write it back on launch');
 const initial=appRenders, initialReveal=revealRenders, stable=app.triggerAskRipple;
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
 sync(()=>{oldFluid.onComplete();oldFluid.onComplete();app.clearFluidReveal()});
 assert.equal(fluid,1);assert.equal(reveal.fluidReveal,null);oldFluid.onComplete();assert.equal(fluid,1);
 sync(()=>app.triggerFluidReveal(origin));assert(reveal.fluidReveal);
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
 console.log('PASS actual mounted providers: no broad screen rerender from reveal triggers/dismissals, no overlay rerender on unrelated persisted state, exactly-once navigation/callbacks, repeat triggers ignored, stale callbacks ignored, reopen after clear, stable API');
 process.exit(0);
})().catch(err=>{console.error(err);process.exit(1)});
