import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // The day of the build, so date-dependent parts (the Catarina party-season strip) can be
  // prerendered into the HTML and then updated in the browser without shifting the page.
  define: {
    __BUILD_DATE__: JSON.stringify(new Date().toISOString().slice(0, 10)),
  },
  build: {
    target: 'es2015',
    // One stylesheet for the whole site: pages load as separate JS chunks (src/lazyPage.jsx),
    // and a prerendered page must be fully styled before its chunk arrives.
    cssCodeSplit: false,
  }
})
