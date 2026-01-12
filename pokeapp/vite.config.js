import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/Practica10/', // Esto le dice a Vite que tu sitio está en esa subcarpeta
})