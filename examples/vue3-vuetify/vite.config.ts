/// <reference types="histoire" />

import vue from '@vitejs/plugin-vue'
import { defineConfig } from '@voidzero-dev/vite-plus'
import vuetify from 'vite-plugin-vuetify'

export default defineConfig({
  plugins: [
    vue(),
    vuetify({
      autoImport: true,
    }),
  ],

  histoire: {
    setupFile: 'src/histoire.setup.ts',
  },
})
