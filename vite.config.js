import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2015',
    // One stylesheet for the whole site: pages load as separate JS chunks (src/lazyPage.jsx),
    // and a prerendered page must be fully styled before its chunk arrives.
    cssCodeSplit: false,
  }
})
