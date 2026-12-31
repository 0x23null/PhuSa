// CPU-only tests of the actual geometry helpers and a guard against restoring
// JS/JSI path construction in the derived-value callbacks.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {test} from 'node:test';

const require = createRequire(import.meta.url);
const {build} = createRequire(require.resolve('vite/package.json'))('esbuild');
const ts = require('../apps/mobile/node_modules/typescript');
const directory = new URL('../apps/mobile/src/components/skia/', import.meta.url);
async function helper(name) {
  const {outputFiles: [file]} = await build({
    entryPoints: [fileURLToPath(new URL(name, directory))],
    bundle:true, write:false, format:'esm', platform:'node', logLevel:'silent',
  });
  return import('data:text/javascript;base64,'+Buffer.from(file.contents).toString('base64'));
}
const {FLUID_COVER, fluidSilhouette, fluidRibbonTransform} = await helper('fluidRevealGeometry.ts');
const {sedimentWaveGeometry, sedimentWaveTransform, sedimentTiming} = await helper('sedimentMotion.ts');
const frames = [[320,568],[360,640],[390,844],[430,932],[844,390]];
test('onboarding static ribbons begin at the CTA, cover before navigation, then exit completely', () => {
  for (const [w,h] of frames) {
    // Centered CTA plus imperfect measurements (left, right, lower insets).
    for (const origin of [
      {x:20,y:h-88,width:w-40,height:56},
      {x:13,y:h-65,width:w-70,height:48},
      {x:-3,y:h-24,width:w+10,height:35},
    ]) {
      const shape=fluidRibbonTransform(w,h,origin,0,0);
      assert.equal(shape.left,Math.max(0,origin.x));
      assert.equal(shape.right,Math.min(w,origin.x+origin.width));
      assert.equal(shape.top,Math.max(0,origin.y));
      assert.equal(shape.bottom,Math.min(h,origin.y+origin.height));
      assert.equal(shape.opacity,0,'first frame must blend with the measured CTA');
      const full=fluidRibbonTransform(w,h,origin,FLUID_COVER,0);
      const first=fluidSilhouette(w,h,0);
      assert.ok(full.left<0 && full.right>w);
      assert.ok(full.top+first.wave*full.scaleY<0,'even lowest upper wave point must clear top');
      assert.ok(full.bottom-first.wave*full.scaleY>h,'even highest trailing wave point must clear bottom');
      assert.equal(full.opacity,1);
      for(let layer=0;layer<4;layer++) {
        const silhouette=fluidSilhouette(w,h,layer);
        assert.ok(silhouette.width>0&&silhouette.height>silhouette.wave*2&&silhouette.wave>0);
        assert.ok(silhouette.topPath&&silhouette.bottomPath);
        let priorTop=Infinity;
        for(let n=0;n<=100;n++) {
          const state=fluidRibbonTransform(w,h,origin,n/100,layer);
          for(const key of ['left','right','top','bottom','scaleX','scaleY','translateX','translateY','opacity']) assert.ok(Number.isFinite(state[key]),key);
          assert.ok(state.scaleX>0&&state.scaleY>0);
          assert.ok(state.opacity>=0&&state.opacity<=1);
          assert.ok(state.right>=state.left&&state.bottom>=state.top);
          assert.ok(state.top<=priorTop+1e-6,'rising ribbon must not dip on initial opening');
          priorTop=state.top;
          assert.ok(Math.abs((state.left+state.right)/2-(silhouette.left+silhouette.width/2+state.translateX))<1e-6,'transformed X center');
          assert.ok(Math.abs((state.top+state.bottom)/2-(silhouette.top+silhouette.height/2+state.translateY))<1e-6,'transformed Y center');
          assert.ok(Math.abs(state.right-state.left-silhouette.width*state.scaleX)<1e-6,'transformed width');
          assert.ok(Math.abs(state.bottom-state.top-silhouette.height*state.scaleY)<1e-6,'transformed height');
        }
        const end=fluidRibbonTransform(w,h,origin,1,layer);
        assert.ok(end.bottom<0,'the full ribbon must exit above the viewport');
      }
    }
  }
});

test('sediment contours cover the viewport at completion, including the disc and signed horizontal drift', () => {
  for (const [width,height] of frames.concat([[64,64]])) {
    for (const [amp,freq,phase,drift] of [[34,1.5,.4,16],[30,1.85,2.1,-18],[26,1.35,3.8,12],[5.5,1,0,4]]) {
      const g = sedimentWaveGeometry(width,height,amp,freq,phase,drift);
      assert.ok(g.points.length>=2 && g.points.length<=65,'bounded static contour resolution');
      assert.equal(g.points[0].x,g.left);
      assert.equal(g.points.at(-1).x,g.right);
      const y0 = Math.min(...g.points.map(p=>p.y));
      const y1 = Math.max(...g.points.map(p=>p.y));
      let previous=Infinity;
      for(let i=-1;i<=101;i++) {
        const [{translateX:dx},{translateY:dy}] = sedimentWaveTransform(height,amp,drift,i/100);
        assert.ok(g.left+dx <= -1 && g.right+dx >= width+1,'horizontal overscan');
        assert.ok(g.bottom+dy >= height+1,'no uncovered trailing edge');
        assert.ok(dy<=previous+1e-8,'wave moves monotonically upwards');
        if(i<=0) assert.ok(y0+dy>height,'wave starts offscreen');
        if(i>=100) assert.ok(y1+dy<0,'wave ends fully covering top');
        previous=dy;
      }
    }
  }
  const signature = sedimentTiming(false), compact = sedimentTiming(true);
  const total = timing=>timing.waves+Math.max(timing.disc,timing.checkDelay+timing.check,timing.content);
  assert.ok(total(compact)<total(signature));
  assert.ok(total(signature)<=1600 && total(compact)<=1150,'animation durations remain bounded');
});

function walk(node, visit) {
  visit(node);
  ts.forEachChild(node, child=>walk(child,visit));
}

// Scan frame callbacks and their directly/indirectly called local functions.
// For the latest onboarding implementation also forbid native SkPath interpolation.
for (const name of ['FluidRevealOverlay.tsx','SedimentRevealOverlay.tsx','AskRippleOverlay.tsx']) {
  test(name+' does not construct paths in per-frame derived callbacks', async () => {
    const source=ts.createSourceFile(name,await readFile(new URL(name,directory),'utf8'),ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
    if(name==='FluidRevealOverlay.tsx') {
      assert.ok(!source.text.includes('@shopify/react-native-skia'),'no fullscreen Skia canvas for onboarding');
    }
    const functions=new Map();
    walk(source,node=>{
      if(ts.isFunctionDeclaration(node)&&node.name&&node.body) functions.set(node.name.text,node.body);
      if(ts.isVariableDeclaration(node)&&ts.isIdentifier(node.name)&&node.initializer&&
         (ts.isArrowFunction(node.initializer)||ts.isFunctionExpression(node.initializer))) functions.set(node.name.text,node.initializer.body);
    });
    function check(root,seen=new Set()) {
      if(seen.has(root))return;
      seen.add(root);
      walk(root,node=>{
        if(ts.isCallExpression(node)) {
          const callee=node.expression.getText(source);
          assert.ok(!/PathBuilder\.Make$|Path\.MakeFromSVGString$/.test(callee),'per-frame allocation: '+callee);
          if(name==='FluidRevealOverlay.tsx') assert.ok(!/\.interpolate$/.test(callee),'onboarding must not interpolate paths per-frame');
          if(functions.has(callee)) check(functions.get(callee),seen);
        }
      });
    }
    walk(source,node=>{
      if(ts.isCallExpression(node)&&['useDerivedValue','useAnimatedStyle'].includes(node.expression.getText(source))) check(node.arguments[0]);
    });
  });
}

test('assistant thinking runs on one finite clock without card effects', async () => {
  const name='AssistantThinking.tsx';
  const content=await readFile(new URL('../'+name,directory),'utf8');
  const source=ts.createSourceFile(name,content,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
  walk(source,node=>{
    if(ts.isPropertyAssignment(node)) {
      const prop=node.name.getText(source).replace(/['"]/g,'');
      assert.ok(!/^border(?:Top|Right|Bottom|Left|Start|End)?(?:Width|Color)$/.test(prop), 'hard edge in thinking card: '+prop);
    }
  });
  assert.doesNotMatch(content,/expo-linear-gradient|onLayout|withRepeat/);
  assert.match(content,/<SkiaText[^>]*>\s*<LinearGradient/);
  assert.match(content,/useReducedMotion/);
  assert.match(content,/clearTimeout/);
  assert.equal(content.match(/useSharedValue\(/g)?.length,1);
  assert.match(content,/cancelAnimation\(clock\)/);
});

test('foreground keeps moving across the route swap while the base stays opaque', () => {
  for (const [w,h] of frames) {
    const origin={x:20, y:h-90, width:w-40, height:54};
    const base=fluidRibbonTransform(w,h,origin,FLUID_COVER,0);
    const {wave}=fluidSilhouette(w,h,0);
    assert.ok(base.top <= -wave && base.bottom >= h+wave && base.opacity===1);
    // Sample both edges on the same clocks as the native overlay. Even if
    // the auth layout takes several frames, one layer must stay in motion.
    for(const delay of [0,80,160,240,320,400]){
      let prev;
      for(let ms=410;ms<=840+delay;ms+=1000/120){
        const travel=Math.min(1,ms/940);
        const cover=Math.min(.5,travel)+Math.max(0,ms-470-delay-32)/940;
        const edges=[];
        for(let layer=0;layer<4;layer++){
          const t=fluidRibbonTransform(w,h,origin,layer===0?cover:travel,layer,cover);
          edges.push(t.top+wave*t.scaleY/2,t.bottom-wave*t.scaleY/2);
        }
        if(prev) assert.ok(edges.some((y,i)=>y>0 && y<h && prev[i]-y>0.5),
          'static field at '+ms+' ms with '+delay+' ms delay on '+w+'×'+h);
        prev=edges;
      }
    }
  }
});
