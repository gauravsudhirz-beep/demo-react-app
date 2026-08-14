import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  // These become real strings baked into the JS bundle at build time.
  // Jenkins can pass BUILD_NUMBER / GIT_COMMIT as env vars to `npm run build`
  // (e.g. `BUILD_NUMBER=42 GIT_COMMIT=$GIT_COMMIT npm run build`) and they'll
  // show up in the running app's footer — a simple way to prove which
  // pipeline run produced which deployed artifact.
  define: {
    __BUILD_NUMBER__: JSON.stringify(process.env.BUILD_NUMBER || 'local'),
    __GIT_COMMIT__: JSON.stringify(
      (process.env.GIT_COMMIT || 'dev').slice(0, 7)
    ),
    __BUILD_TIME__: JSON.stringify(new Date().toISOString()),
  },

  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test-setup.js',
  },
})
