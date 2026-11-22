import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || '/Dungeons-and-dragons/',
  build: {
    chunkSizeWarningLimit: 1600,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined
          if (/node_modules\/(react|react-dom|scheduler|react-router|react-router-dom|react-reconciler|its-fine)\//.test(id)) return 'vendor-react'
          if (/node_modules\/(three|three-stdlib|@react-three|zustand|maath|meshline|troika-[a-z-]+|@use-gesture|tunnel-rat|suspend-react|camera-controls|stats-gl|detect-gpu|@monogrid|hls\.js|bidi-js|webgl-sdf-generator|potpack)\//.test(id)) return 'vendor-three'
          return undefined
        },
      },
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5180,
    allowedHosts: true,
  },
})
