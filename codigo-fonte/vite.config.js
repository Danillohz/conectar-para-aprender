import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// base './' + arquivo único: gera um index.html autossuficiente,
// ideal para publicar no GitHub Pages sem pasta de assets.
export default defineConfig({
  plugins: [react(), viteSingleFile()],
  base: './',
  build: { assetsInlineLimit: 100000000, cssCodeSplit: false },
})
