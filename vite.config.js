import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  // Shared liquidMotion.ts needs only type stripping. A string prevents Vite
  // from resolving the Expo tsconfig when Pages installs web dependencies alone.
  esbuild: { tsconfigRaw: '{}' },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
  },
});
