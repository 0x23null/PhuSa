import type { ExerciseRef } from '../data/exercisePreview';

// Runtime 1.0.0 has no video module. The isolated Android evaluation project
// substitutes this entry point before installation. No native import in OTA builds.
export function ExerciseDemo(_props: { exercise: ExerciseRef; dark?: boolean }) {
  return null;
}

export function ExerciseDemoHint() {
  return null;
}
