import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// 놀이터(playground)는 패턴 파일들을 한 화면에 모아 보는 확인용 페이지입니다.
export default defineConfig({
  root: 'playground',
  base: './',
  plugins: [react(), tailwindcss()],
  build: { outDir: '../dist', emptyOutDir: true },
});
