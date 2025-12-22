/// <reference types="histoire" />

import { HstSvelte } from '@histoire/plugin-svelte'
import { sveltekit } from '@sveltejs/kit/vite'
import { defineConfig } from '@voidzero-dev/vite-plus'

export default defineConfig({
  plugins: [
    sveltekit(),
  ],
  histoire: {
    plugins: [
      HstSvelte(),
    ],
    setupFile: './src/histoire.setup.ts',
    tree: {
      groups: [
        {
          id: 'top',
          title: '',
        },
      ],
    },
  },
})
