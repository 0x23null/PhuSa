import { defaultClientConditions, defineConfig } from 'vite';

export default defineConfig(({ mode }) => ({
  plugins: mode === 'movekit-evaluation' ? [{
    name: 'evaluation-page',
    transformIndexHtml(html) {
      return html
        .replace(/<title>.*?<\/title>/, '<title>Phù Sa · MoveKit 3D · Bản đánh giá</title>')
        .replace(/<link rel="manifest"[^>]*>/, '<meta name="robots" content="noindex,nofollow,noarchive">');
    },
  }] : [],
  resolve: {
    conditions: mode === 'movekit-evaluation' ? [...defaultClientConditions, mode] : defaultClientConditions,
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
