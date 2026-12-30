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
const {FLUID_COVER, FLUID_STEPS, fluidRibbon} = await helper('fluidRevealGeometry.ts');
const {sedimentWaveGeometry, sedimentWaveTransform, sedimentTiming} = await helper('sedimentMotion.ts');
const frames = [[320,568],[360,640],[390,844],[430,932],[844,390]];
function verbs(path) { return [...path.matchAll(/[MQLCZ]/g)].map(match=>match[0]).join(''); }

test('onboarding ribbon begins at measured CTA, has compatible keyframes, covers before navigation, clears after release', () => {
  assert.ok(Number.isInteger(FLUID_COVER*FLUID_STEPS),'covered hold must be a cached keyframe');
  for (const [w,h] of frames) {
    // Centered CTA plus imperfect measurements (left, right, lower insets).
    for (const origin of [
      {x:20,y:h-88,width:w-40,height:56},
      {x:13,y:h-65,width:w-70,height:48},
      {x:-3,y:h-24,width:w+10,height:35},
    ]) {
      const shape = fluidRibbon(w,h,origin,0,0);
      assert.equal(shape.x,Math.max(0,origin.x));
      assert.equal(shape.x2,Math.min(w,origin.x+origin.width));
      assert.equal(shape.y,Math.max(0,origin.y));
      assert.equal(shape.base,Math.min(h,origin.y+origin.height));
      const full = fluidRibbon(w,h,origin,FLUID_COVER,0);
      assert.ok(full.x < 0 && full.x2 > w && full.base > h);
      // All top-edge Bézier control points are above the viewport; the bottom
      // edge is beneath it; zero radius/tail means corners cannot cut coverage.
      assert.ok(Math.max(full.y,full.a,full.b)<0);
      assert.equal(full.r,0);
      assert.ok(Math.abs(full.tail)<1e-8);
      for(let layer=0;layer<4;layer++) {
        const end = fluidRibbon(w,h,origin,1,layer);
        assert.ok(end.base+Math.abs(end.tail)<0,'release has exited screen');
        for(let n=0;n<=FLUID_STEPS;n++) {
          const g = fluidRibbon(w,h,origin,n/FLUID_STEPS,layer);
          assert.equal(verbs(g.path),verbs(shape.path),'all native paths must be interpolatable');
          for(const key of ['x','x2','r','y','a','b','base','tail']) assert.ok(Number.isFinite(g[key]), key);
        }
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
// This intentionally allows native SkPath.interpolate, which is much cheaper
// than reconstructing a sampled polygon via many JS-to-native commands.
for (const name of ['FluidRevealOverlay.tsx','SedimentRevealOverlay.tsx','AskRippleOverlay.tsx']) {
  test(name+' does not construct paths in per-frame derived callbacks', async () => {
    const source=ts.createSourceFile(name,await readFile(new URL(name,directory),'utf8'),ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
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
          if(functions.has(callee)) check(functions.get(callee),seen);
        }
      });
    }
    walk(source,node=>{
      if(ts.isCallExpression(node)&&['useDerivedValue','useAnimatedStyle'].includes(node.expression.getText(source))) check(node.arguments[0]);
    });
  });
}
