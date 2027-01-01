// Materialize a separate, internal-only Android project. Do not modify the source
// tree, its native dependencies, its OTA config, or a previously prepared project.
import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve, join, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const source = join(root, 'apps/mobile');
const target = resolve(process.argv[2] || '.');
if ((target + sep).startsWith(root)) throw Error('Supply a new directory outside the checkout.');
mkdirSync(target);
const read = (name) => JSON.parse(readFileSync(join(source, name), 'utf8'));
const write = (name, obj) => writeFileSync(join(target, name), JSON.stringify(obj, null, 2) + '\n');

for (const name of [
  '.gitignore',
  'app',
  'src',
  'assets',
  'plugins',
  'babel.config.js',
  'metro.config.js',
  'tsconfig.json',
])
  cpSync(join(source, name), join(target, name), { recursive: true });
cpSync(join(root, 'evaluation/ExerciseDemo.tsx'), join(target, 'src/components/ExerciseDemo.tsx'));

const app = read('app.json');
Object.assign(app.expo, {
  name: 'Phù Sa · Đánh giá 3D',
  scheme: 'phusa-movekit-evaluation',
  platforms: ['android'],
  runtimeVersion: 'movekit-evaluation-1',
  updates: { enabled: false },
});
app.expo.android.package = 'vn.phusa.app.movekiteval';
delete app.expo.ios;
write('app.json', app);
const eas = read('eas.json');
write('eas.json', {
  cli: { ...eas.cli, appVersionSource: 'local' },
  build: {
    'movekit-evaluation': { ...eas.build.preview, distribution: 'internal', channel: 'movekit-evaluation' },
  },
});

// SDK 58's expo-video 58.0.14 has only three peer dependencies. Pin the
// tarball and integrity so the rest of the reviewed lock stays identical.
const pkg = read('package.json');
const lock = read('package-lock.json');
const version = '58.0.14';
pkg.dependencies['expo-video'] = lock.packages[''].dependencies['expo-video'] = version;
lock.packages['node_modules/expo-video'] = {
  version,
  resolved: 'https://registry.npmjs.org/expo-video/-/expo-video-' + version + '.tgz',
  integrity:
    'sha512-PYB85kvyvTN8E40TUOgHTI+nucp9O2aFYf4IULZUE71l0iW+YmXIAcp+ZwsLuMSYtdt5QRPqdpdvbyXWeEZLPw==',
  license: 'MIT',
  peerDependencies: { expo: '*', react: '*', 'react-native': '*' },
};
write('package.json', pkg);
write('package-lock.json', lock);
console.log('Private evaluation only. Run npm ci in', target);
