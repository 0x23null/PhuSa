'use strict';
// Inspect the actual React component with native host adapters. The companion
// C++ check exercises layout geometry using the bundled Yoga implementation.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { createRequire } = require('node:module');
const mobile = path.resolve(__dirname, '../apps/mobile');
const npm = createRequire(path.join(mobile, 'package.json'));
const react = npm('react');
const ts = npm('typescript');
const absoluteFillObject = { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 };
const ringsModule = { exports: {} };
const source = fs.readFileSync(path.join(mobile, 'src/components/memberRings.ts'), 'utf8');
vm.runInNewContext(ts.transpile(source, { module: ts.ModuleKind.CommonJS }), { exports: ringsModule.exports });
const adapters = {
  './memberRings': ringsModule.exports,
  react,
  'react-native': { View: 'View', StyleSheet: { absoluteFillObject, absoluteFill: absoluteFillObject } },
  'react-native-svg': {
    __esModule: true, default: 'Svg', Defs: 'Defs', LinearGradient: 'LinearGradient',
    Path: 'Path', Rect: 'Rect', Stop: 'Stop',
  },
};
const moduleHost = { exports: {} };
const file = path.join(mobile, 'src/components/MemberBackdrop.tsx');
const js = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true, jsx: ts.JsxEmit.React },
}).outputText;
vm.runInNewContext(js, {
  module: moduleHost, exports: moduleHost.exports,
  require: name => {
    assert.ok(Object.hasOwn(adapters, name), 'Unexpected import: ' + name);
    return adapters[name];
  },
}, { filename: file });
const root = moduleHost.exports.MemberBackdrop.type();
assert.equal(root.type, 'View', 'padding-free absolute wrapper, not a percent-sized absolute SVG');
assert.deepEqual(root.props.style, absoluteFillObject);
assert.equal(root.props.pointerEvents, 'none');
assert.equal(root.props.accessible, false);
const svg = root.props.children;
assert.equal(svg.type, 'Svg');
assert.equal(svg.props.width, '100%');
assert.equal(svg.props.height, '100%');
assert.equal(svg.props.style, undefined, 'percentage child must not be positioned against the padded card');
assert.equal(svg.props.preserveAspectRatio, 'none');
assert.equal(svg.props.viewBox, '0 0 330 210');
const [, rect, pathEl] = svg.props.children;
assert.equal(rect.type, 'Rect');
assert.equal(rect.props.width, 330);
assert.equal(rect.props.height, 210);
assert.equal(pathEl.type, 'Path');
assert.equal(pathEl.props.d.match(/M/g).length, 50);
for (const file of ['index.tsx', 'profile.tsx']) {
  assert.match(fs.readFileSync(path.join(mobile, 'app/(tabs)', file), 'utf8'), /<MemberBackdrop\s*\/>/);
}
console.log('PASS shared member card backdrop structure, static geometry and no touch interception');
