import { defineConfig } from 'vite';

import { fileURLToPath } from 'node:url';

export default defineConfig(({ mode }) => ({
  resolve: {
    alias: {
      '#exercise-demo': fileURLToPath(
        new URL(
          mode === 'movekit-evaluation' ? './src/screens/exerciseDemo.js' : './src/screens/noExerciseDemo.js',
          import.meta.url,
        ),
      ),
    },
  },
  base: './',
  // Shared liquidMotion.ts needs only type stripping. A string prevents Vite
  // from resolving the Expo tsconfig when Pages installs web dependencies alone.
  esbuild: { tsconfigRaw: '{}' },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
  },
}));
