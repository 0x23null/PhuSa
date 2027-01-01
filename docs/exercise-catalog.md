# Exercise catalog

Exercise data by [MoveKit](https://movekit.com), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The license includes the disclaimer of warranties. Phù Sa distributes this adapted metadata subset under the same license.

[MoveKit Exercise Database v1.0.20261230](https://github.com/movekit-dev/exercise-database/tree/4f85cbb631366b5903dcb00604d4ead34a2f7eec) · [Original exercises.json](https://raw.githubusercontent.com/movekit-dev/exercise-database/4f85cbb631366b5903dcb00604d4ead34a2f7eec/data/exercises.json) · [Attribution](https://github.com/movekit-dev/exercise-database/blob/4f85cbb631366b5903dcb00604d4ead34a2f7eec/ATTRIBUTION.md) · [Notice](https://github.com/movekit-dev/exercise-database/blob/4f85cbb631366b5903dcb00604d4ead34a2f7eec/NOTICE)

The [local selection](../apps/mobile/src/data/exercises.json) keeps 36 of 850 records. Each row keeps the upstream id as sourceId, name as english, plus slug, aliases, primaryMuscles, equipment, movementPattern and difficulty. Phù Sa added stable local ids, Vietnamese names and search terms, translated the labels and ordered the exercises for gym routines. Existing names and IDs still resolve. Training targets are editable demo values supplied by Phù Sa.

Choose familiar pushes, pulls, squat and hinge variations, lunges, isolation and core work. Prefer repetition-based exercises to match the logger. Filters use all primary muscles and required equipment, so a dumbbell bench press appears under both dumbbells and benches. Bodyweight exercises may still require bars. Legacy workouts and history remain local.

Both clients read bundled metadata. No remote lookup, previews, posters, other media, paid instructions or upstream MIT code are included. To audit a refresh, verify the upstream license and compare only these fields against the source JSON. Never resolve any media URLs.
