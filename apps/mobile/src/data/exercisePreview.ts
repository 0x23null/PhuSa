// Private evaluation only. Derive addresses solely from the audited local catalogue,
// never from a saved URL, fuzzy search or the visible position in a routine.
import { catalog, includesExercise } from './exerciseCatalog';
import rows from './exercises.json';

export type ExerciseRef = { id?: string; name: string };

export function exercisePreview(exercise: ExerciseRef) {
  const names = catalog.filter((item) => includesExercise([{ name: exercise.name }], item));
  if (names.length > 1 || (exercise.id && names.length && exercise.id !== names[0].id)) return;
  const id = exercise.id || names[0]?.id;
  const row = rows.find((item) => item.id === id);
  if (!row) return;
  const base = 'https://previews.movekit.com/exercises/' + row.slug;
  return {
    name: row.name,
    sourceId: row.sourceId,
    slug: row.slug,
    video: base + '/video.mp4',
    poster: base + '/poster-thumb.webp',
  };
}
