import { readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import { pruneFontsourceCss } from './src/composables/fontSubset.ts'

function collectUsedCodePoints(rootDir: string): Set<number> {
  const codePoints = new Set<number>()
  // 保留完整可打印 ASCII，覆盖实时时钟、版本号与动态数值。
  for (let cp = 0x20; cp <= 0x7e; cp += 1) codePoints.add(cp)
  for (const char of '一二三四五六七八九十零') {
    const cp = char.codePointAt(0)
    if (cp !== undefined) codePoints.add(cp)
  }

  const files = [resolve(rootDir, 'index.html'), resolve(rootDir, 'public/404.html')]
  const walk = (dir: string) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const fullPath = join(dir, entry.name)
      if (entry.isDirectory()) walk(fullPath)
      else if (/\.(vue|ts|css)$/.test(entry.name)) files.push(fullPath)
    }
  }
  walk(resolve(rootDir, 'src'))

  for (const file of files) {
    for (const char of readFileSync(file, 'utf8')) {
      const cp = char.codePointAt(0)
      if (cp !== undefined) codePoints.add(cp)
    }
  }
  return codePoints
}

// Fontsource 默认打包全字符分片和 .woff 回退；仅保留站点用到的分片并去掉 .woff 可大幅减少文件数与体积。
function optimizeFontsource(rootDir: string): Plugin {
  const usedCodePoints = collectUsedCodePoints(rootDir)

  return {
    name: 'optimize-fontsource',
    enforce: 'pre',
    transform(code, id) {
      if (!/[\\/]@fontsource(-variable)?[\\/].+\.css$/.test(id)) return null
      return { code: pruneFontsourceCss(code, usedCodePoints), map: null }
    },
  }
}

export default defineConfig({
  plugins: [optimizeFontsource(import.meta.dirname), vue()],
  build: {
    // 防止小体积 .woff2 字体分片被 base64 内联进阻塞渲染的 CSS 包。
    assetsInlineLimit: (filePath) => (filePath.endsWith('.woff2') ? false : undefined),
  },
})
