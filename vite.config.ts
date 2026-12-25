import type { Plugin } from 'vite'
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, relative, resolve, sep } from 'node:path'

/** No fim do build, escreve em sw.js a versão e a lista de ficheiros a guardar no telemóvel. */
function offlinePlugin(): Plugin {
  let outDir = 'dist'
  const walk = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap((d) => (d.isDirectory() ? walk(join(dir, d.name)) : [join(dir, d.name)]))
  return {
    name: 'universo-offline',
    apply: 'build',
    configResolved(c) {
      outDir = c.build.outDir
    },
    closeBundle() {
      const swPath = join(outDir, 'sw.js')
      if (!existsSync(swPath)) return
      const skip = new Set(['/sw.js', '/robots.txt'])
      // As músicas do planeta (vários MB) guardam-se à medida que ela as ouve, não todas de uma vez.
      const files = walk(outDir)
        .map((f) => '/' + relative(outDir, f).split(sep).join('/'))
        .filter((f) => !skip.has(f) && !f.endsWith('.m4a'))
      const list = ['/', ...files]
      const sw = readFileSync(swPath, 'utf8').replace("'__BUILD__'", JSON.stringify(Date.now().toString(36))).replace("'__PRECACHE__'", JSON.stringify(list))
      writeFileSync(swPath, sw)
    },
  }
}

// Com SINGLE_FILE=1 gera um único index.html (fácil de partilhar/abrir).
export default defineConfig({
  plugins: [react(), ...(process.env.SINGLE_FILE ? [viteSingleFile()] : [offlinePlugin()])],
  // No preview de ficheiro único usam-se as músicas mais leves (tudo vai dentro de um só HTML).
  resolve: { alias: { '@musicas': resolve(__dirname, process.env.SINGLE_FILE && existsSync(resolve(__dirname, 'src/assets/musicas-lite')) ? 'src/assets/musicas-lite' : 'src/assets/musicas') } },
  build: { chunkSizeWarningLimit: 2000 },
  test: { environment: 'node', include: ['tests/unit/**/*.test.ts'] },
})
