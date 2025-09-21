import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": "/src",
      "@/components": "/src/components",
      "@/pages": "/src/pages",
      "@/features": "/src/features",
      "@/hooks": "/src/hooks",
      "@/libs": "/src/libs",
      "@/types": "/src/types",
      "@/utils": "/src/utils",
      "@/store": "/src/store",
      "@/context": "/src/context",
    },
  },
})
