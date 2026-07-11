import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import UnoCSS from 'unocss/vite'
import { imagetools } from 'vite-imagetools'

export default defineConfig({
  plugins: [UnoCSS(), svelte(), imagetools()],
  build: {
    target: 'es2022',
    assetsInlineLimit: 0,
  },
})
