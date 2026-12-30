import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base를 './'로 두면 GitHub Pages 저장소 이름이 무엇이든 그대로 동작합니다.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { chunkSizeWarningLimit: 1100 },
})
