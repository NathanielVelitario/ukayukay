import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// Trigger server reload to apply @tailwindcss/postcss plugin and new node_modules
export default defineConfig({
  plugins: [react()],
})
