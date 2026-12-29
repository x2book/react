import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// 실습 화면 전용 설정입니다. 정답(answers)은 한 단계 위 폴더라서 읽기를 허용합니다.
export default defineConfig({
  plugins: [react()],
  server: { port: 5174, open: true, fs: { allow: ['..'] } },
})
