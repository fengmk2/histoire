import { normalizePath } from '@voidzero-dev/vite-plus'
import fs from 'fs-extra'
import { globbySync } from 'globby'

function toDist(file) {
  return normalizePath(file).replace(/^src\//, 'dist/')
}

globbySync('src/**/*').forEach((file) => {
  if (file.endsWith('.vue') || file.endsWith('.ts') || file.endsWith('tsconfig.json')) return
  fs.copy(file, toDist(file))
})
