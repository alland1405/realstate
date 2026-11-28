import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The preview proxy forwards the sandbox hostname to the dev server, so Vite
// must accept it. `__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS` is supplied by the
// platform environment and appended to `server.allowedHosts` by Vite itself.
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
    watch: { usePolling: true, interval: 400 },
  },
  preview: { host: '0.0.0.0', port: 3000 },
})
