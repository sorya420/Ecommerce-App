import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  server: {
    port: 8000,
    fs: {
      strict: true, // ✅ Enforces case-sensitive file imports (important for Linux servers like Vercel)
    },
  },
  build: {
    outDir: 'dist', // default, but safe to include
    sourcemap: false, // optional: disable for smaller build
  },
})