import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwinccss from '@tailwindcss/vite'
export default defineConfig({
  plugins: [react(), tailwinccss()],
})
