import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

// 新しい UI（Astryx）は next/ に置き、ビルド結果は dist/next/ に出す。
// ルートの index.html などの現行アプリはビルド対象にしない（本番は当面そのまま）。
export default defineConfig({
  root: 'next',
  base: './',
  plugins: [react()],
  build: {
    outDir: '../dist/next',
    emptyOutDir: true,
  },
});
