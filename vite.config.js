import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: './',
  plugins: [tailwindcss(), {
    name: 'offline-preview',
    apply: 'build',
    // The single entry has no dynamic chunks. Classic scripts also run from file URLs.
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        return html.replace('type="module" crossorigin', 'defer').replace('stylesheet" crossorigin', 'stylesheet"')
      }
    }
  }],
  build: { cssCodeSplit:false, rolldownOptions: { output: { format: 'iife' } } }
})

