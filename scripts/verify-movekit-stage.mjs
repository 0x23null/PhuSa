import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const base = fileURLToPath(new URL('../apps/mobile/', import.meta.url));
const read = (dir, file) => JSON.parse(readFileSync(join(dir, file)));

test('Evaluation APK is isolated and 1.0.0 stays free of expo-video imports and dependencies', () => {
  const temp = mkdtempSync(join(tmpdir(), 'phusa-eval-'));
  const out = join(temp, 'android-evaluation');
  try {
    execFileSync(process.execPath, [
      fileURLToPath(new URL('prepare-movekit-android.mjs', import.meta.url)),
      out,
    ]);
    const app = read(out, 'app.json').expo;
    const normal = read(base, 'app.json').expo;
    assert.equal(normal.version, '1.0.0');
    assert.notEqual(app.android.package, normal.android.package);
    assert.notEqual(app.scheme, normal.scheme);
    assert.equal(app.runtimeVersion, 'movekit-evaluation-1');
    assert.deepEqual(app.updates, { enabled: false });
    const { build } = read(out, 'eas.json');
    assert.deepEqual(Object.keys(build), ['movekit-evaluation']);
    const profile = build['movekit-evaluation'];
    assert.equal(profile.distribution, 'internal');
    assert.equal(profile.channel, 'movekit-evaluation');
    assert.equal(profile.android.buildType, 'apk');
    const key = 'node_modules/expo-video';
    assert(!read(base, 'package-lock.json').packages[key]);
    assert.equal(read(out, 'package-lock.json').packages[key].version, '58.0.14');
    const file = 'src/components/ExerciseDemo.tsx';
    assert.doesNotMatch(readFileSync(join(base, file), 'utf8'), /expo-video|previews\.movekit/);
    assert.match(readFileSync(join(out, file), 'utf8'), /useVideoPlayer/);
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
});
