import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
    cssCodeSplit: false,
    // Keep the vendor split explicit: dagre only loads with the mechanism
    // section, so the hero paints without waiting on the layout engine.
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/@dagrejs')) return 'dagre'
          if (id.includes('node_modules/motion') || id.includes('node_modules/framer-motion'))
            return 'motion'
          if (id.includes('node_modules/react')) return 'react'
        },
      },
    },
  },
})
