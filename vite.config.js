import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base:
    process.env.GITHUB_REPOSITORY === 'ampedmotoparts/ampedmotoparts.github.io'
      ? '/'
      : '/ampedmotoparts-preview/',
  plugins: [react()],
})
