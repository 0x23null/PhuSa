# Exercise catalog

Exercise data by [MoveKit](https://movekit.com), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The license includes the disclaimer of warranties. Phù Sa distributes this adapted metadata subset under the same license.

[MoveKit Exercise Database v1.0.20261230](https://github.com/movekit-dev/exercise-database/tree/4f85cbb631366b5903dcb00604d4ead34a2f7eec) · [Original exercises.json](https://raw.githubusercontent.com/movekit-dev/exercise-database/4f85cbb631366b5903dcb00604d4ead34a2f7eec/data/exercises.json) · [Attribution](https://github.com/movekit-dev/exercise-database/blob/4f85cbb631366b5903dcb00604d4ead34a2f7eec/ATTRIBUTION.md) · [Notice](https://github.com/movekit-dev/exercise-database/blob/4f85cbb631366b5903dcb00604d4ead34a2f7eec/NOTICE)

The [local selection](../apps/mobile/src/data/exercises.json) keeps 36 of 850 records. Each row keeps the upstream id as sourceId, name as english, plus slug, aliases, primaryMuscles, equipment, movementPattern and difficulty. Phù Sa added stable local ids, Vietnamese names and search terms, translated the labels and ordered the exercises for gym routines. Existing names and IDs still resolve. Training targets are editable demo values supplied by Phù Sa.

Choose familiar pushes, pulls, squat and hinge variations, lunges, isolation and core work. Prefer repetition-based exercises to match the logger. Filters use all primary muscles and required equipment, so a dumbbell bench press appears under both dumbbells and benches. Bodyweight exercises may still require bars. Legacy workouts and history remain local.

Both standard clients read bundled metadata. The separate [noncommercial staging evaluation](movekit-evaluation.md) can stream watermarked previews on demand. Standard builds include no remote lookup, previews, posters, other media, paid instructions or upstream MIT code. To audit a refresh, verify the upstream license and compare only these fields against the source JSON. Keep the metadata audit offline.

## Review the workout flow

Open **Tập luyện → Chỉnh giáo án → Thêm bài**. The picker uses the existing screen and bottom sheet. Search by Vietnamese name, English alias or initials such as RDL. The two selectors intersect. For example, **Lưng** and **Máy cáp** narrow the catalog to two entries. Press a row to inspect movement, equipment, difficulty and primary muscles. Use Back or Escape to keep the list position. The attribution line opens the local source notice.

| Browse | Filter | Inspect |
|---|---|---|
| ![Catalog at 390](exercise-review/390-list.png) | ![Back and cable filters](exercise-review/390-filters.png) | ![Goblet squat details](exercise-review/390-detail.png) |

The [320 px empty state](exercise-review/320-empty.png) offers a reset. [Exercise details at 320](exercise-review/320-detail.png) use the same fields as the [desktop phone shell](exercise-review/1366-detail.png). A new entry starts at three sets of ten with zero added load. Edit the draft, then save or start. An existing exercise is marked **Đã có** and stays editable in the plan. Vietnamese search ignores accents, but identity preserves the difference between “tạ đơn” and “tạ đòn”.

[Edited routine at 320](exercise-review/320-plan.png) · [Active session at 390](exercise-review/390-active.png)

The current session keeps its exercise list and logged sets. Saving an edited plan while a session is minimized prepares the next workout. **Lưu & tiếp tục** resumes the original session. The original Expo-only timed plank remains available separately from the 36 imported entries. The web editor continues using phusa_demo_plan, including its saved routine map. Expo uses the existing app state and preview reset revision.

## Verification

The images are Chromium web captures. Native component tests use an in-memory React host with simulated navigation and storage. Android export validates bundling. Physical keyboard layout, device rendering and frame rate require device testing.

Run the [catalog suite](../scripts/verify-web-catalog.py) against a local production preview. It takes the page offline after the member UI loads. The web demo still requires its initial assets. The [metadata tests](../scripts/verify-exercise-catalog.mjs) can also compare every selected source field to a local copy of the pinned JSON. The optional audit uses the original file checksum and does not contact a server.

```sh
node --test scripts/verify-exercise-catalog.mjs
MOVEKIT_JSON=/path/to/original/exercises.json node --test scripts/verify-exercise-catalog.mjs
python scripts/verify-web-catalog.py http://localhost:4173 ./evidence
node scripts/verify-reveal-provider.cjs
```

### Evidence notes

The catalog suite exercised six browser combinations across 390×844, 320×568 and the 1366×768 shell with normal and reduced motion. It uses real inputs, filters, Escape, stored routines, workout logging, progress and reset. The separate legacy case loads a name-only plan, starts it from Home and verifies both history entries after completion. At 22.5 kg for eight reps, the test checks that the saved volume is 180 kg, even when the next plan is edited during that session.

In the admin comparison, Chromium used the same demo member on both builds. The normal demo chooses a random name on first load. All 36 desktop views at 1440×1000, 1366×768 and 768×768 and both phone gate captures matched the released build pixel for pixel.
