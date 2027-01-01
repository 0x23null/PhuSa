# Private MoveKit 3D evaluation

## Boundaries

The [pinned metadata](exercise-catalog.md) remains the 36-entry Phù Sa selection. Exercise data by [MoveKit](https://movekit.com), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), translated and curated by Phù Sa. The watermarked previews and posters belong to MoveKit and are excluded from that license. See the [pinned NOTICE](https://github.com/movekit-dev/exercise-database/blob/4f85cbb631366b5903dcb00604d4ead34a2f7eec/NOTICE), [dataset](https://movekit.com/open-exercise-dataset) and [license](https://movekit.com/license). Limit use to private development and evaluation. Do not publish the evaluation build, mirror the media or obscure its marks. No permission for a public preview gallery is assumed.

## Local web

Use Node 22. Run the following in the repository root. Open the loopback address printed by Vite with the fragment `#workout-tab`.

```sh
npm ci
npm run build -- --mode movekit-evaluation --outDir .phusa-evaluation
npm run preview -- --host 127.0.0.1 --port 4211 --strictPort --outDir .phusa-evaluation
```

Use a separate output folder from any public artifact. The evaluation module also checks the browser hostname. The ordinary Vite build resolves a module with no player. Do not upload local build output.

Choose an exercise under **Tập luyện → Bài tập**, or use **Chỉnh giáo án → Thêm bài** and select a result. Tap **Xem mẫu 3D**, then **Phát**. The active workout offers the same action. The button is inside the exercise detail so scrolling the list never creates players. One official stream loads on demand. Playback is silent and manual in both motion modes. **Tạm dừng** pauses the loop. Close to return to the unchanged form. Streaming requires a connection. A missing match offers no clip, including the separate timed plank. A failed load offers **Thử lại**.

Run the opt-in browser check with `python scripts/verify-web-movekit.py http://127.0.0.1:4211 /tmp/phusa-motion-check`. It requires a Chromium build with MP4 support and access to the official preview origin. Captures are for private review only. For normal regression use the regular build and the existing offline catalog suite.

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
