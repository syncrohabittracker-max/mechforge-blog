import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/mechforge-blog/', // MUST match your GitHub repository name exactly
})