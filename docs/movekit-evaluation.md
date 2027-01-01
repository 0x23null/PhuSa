# MoveKit 3D · noncommercial UI evaluation

## Boundaries

The [pinned metadata](exercise-catalog.md) remains the 36-entry Phù Sa selection. Exercise data by [MoveKit](https://movekit.com), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), translated and curated by Phù Sa. The watermarked previews and posters belong to MoveKit and are excluded from that license. See the [pinned NOTICE](https://github.com/movekit-dev/exercise-database/blob/4f85cbb631366b5903dcb00604d4ead34a2f7eec/NOTICE), [dataset](https://movekit.com/open-exercise-dataset) and [license](https://movekit.com/license). The [current NOTICE](https://github.com/movekit-dev/exercise-database/blob/main/NOTICE) permits watermarked previews for development, staging and evaluation only. This Phù Sa build is a noncommercial UI prototype. No production use, rehosting, mirroring, bundling, watermark removal, training or licensed coaching content. The upstream service can rate-limit or change URLs.

## Reviewer entry

Planned staging URL after lead approval and a successful Pages deployment: `https://0x23null.github.io/PhuSa/evaluation/`. Open the directory itself without a query, fragment or saved session. The workout opens directly. Tap the play triangle under **Mẫu 3D** or press Enter on it. Only that explicit gesture starts the loop. Tap the exercise name instead to edit the plan. The editor, **Chỉnh giáo án → Thêm bài** details and active workout also offer **Xem mẫu 3D → Phát**. Close or press Escape to return. The default demo at `/PhuSa/` has no link to the experiment.

Only the selected official poster and muted video are requested, directly from `previews.movekit.com`. No media loads on entry. The entire frame stays visible. Pause, background, close, route changes and retry are handled by the player. An unmatched exercise, including the independent timed plank, has no substitute. The build accepts only loopback or the exact HTTPS Pages staging path. The evaluation page requests no indexing and has no install manifest link. These are labels and guardrails, not access control. Use mock data only.

The staging document scopes both browser Storage bindings under `phusa_eval3d:` before the screen modules run. This includes the inline workout scripts, staff data, session preferences and reset notice. The normal member reset does not match this prefix. Staging Reset enumerates its own keys and uses the usual member-only filter. Neither migrates the other demo's data. The two paths still share the browser's origin and quota. Clearing site data manually affects both.

## Pages integration for lead review

Do not merge this experimental branch wholesale. Its history includes isolated Android experiments and mobile file changes. After approval, take **only the separate Pages workflow commit** onto the stable integration branch, retaining a reachable ref for the reviewed source SHA. No mobile path or EAS workflow change is required. The sole Pages job builds the normal site first, then checks out a full immutable evaluation SHA outside the artifact, installs its own locked web dependencies and places only its static output in `dist/evaluation/`. Future main pushes rebuild both into one upload. Branch pushes cannot update the pin. A failed staging build stops the upload, keeping the previous artifact. Change the pin only after reviewing a new candidate. To retire staging, revert the workflow integration on the release branch and rebuild the normal site.

## Local review

In a clean checkout of the reviewed evaluation pin, use Node 22. To test exactly what a future Pages job will serve, start with a separate clean stable web build copied to a fresh `$QA/PhuSa/`. Run the following from the evaluation checkout, with `QA` set to that local directory's parent.

```sh
npm ci
npm run build -- --mode movekit-evaluation --outDir .phusa-evaluation
cp -R .phusa-evaluation "$QA/PhuSa/evaluation"
python3 -m http.server 4312 --bind 127.0.0.1 --directory "$QA"
```

Open `http://127.0.0.1:4312/PhuSa/evaluation/`. In a second terminal, run the following with Playwright and an MP4-capable Chromium. Keep all screenshots private and outside source control.

```sh
python3 scripts/verify-movekit-pages.py http://127.0.0.1:4312/PhuSa/ /tmp/phusa-path
python3 scripts/verify-web-movekit.py http://127.0.0.1:4312/PhuSa/evaluation/ /tmp/phusa-stream
```

The first check exercises reset in both directions and serves local files under the expected HTTPS URL via Playwright routing. It deliberately fails media requests to verify retry. The second uses the actual upstream streams by default, starts at the bare URL, and compares presented frame counts and timestamps. It can also target the exact staging URL after approval. On restricted networks, adding `--test-pattern` to the loopback check uses FFmpeg to generate moving bars in memory for decoder and lifecycle testing only. This mode cannot verify the provider, watermark, content or public deployment.

## Android evaluation only

SDK 58 requires a new binary with [expo-video](https://docs.expo.dev/versions/v58.0.0/sdk/video/). [OTA runtime compatibility](https://docs.expo.dev/eas-update/runtime-versions/) prevents adding this native module to the installed 1.0.0 APK by sending JavaScript. The preparation command below creates a new project outside the checkout. Choose an unused directory. It copies the current mobile sources and applies the isolated component and lock entry. Only the generated project has the native video dependency, evaluation package ID, internal APK profile and disabled updates.

```sh
node scripts/prepare-movekit-android.mjs /tmp/phusa-movekit-eval
cd /tmp/phusa-movekit-eval
npm ci
npm run typecheck
CI=1 EXPO_OFFLINE=1 npm run export:android -- --max-workers 2
npx expo prebuild --platform android --no-install
cd android
./gradlew :app:assembleRelease
```

Local assembly needs a configured Android SDK, accepted SDK terms, compatible JDK, platform, build tools, NDK, CMake and reachable Gradle dependencies. The local Expo template uses a debug signing key for this internal review APK. Never submit or publish it. A separate internal EAS profile named `movekit-evaluation` is prepared only in the generated project. Confirm free build entitlement and private distribution before any remote build. No EAS Update is required. The generated app uses `vn.phusa.app.movekiteval`, scheme `phusa-movekit-evaluation`, runtime `movekit-evaluation-1` and its own storage. The original installed preview remains available.
