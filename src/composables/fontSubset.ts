const FONT_FACE_BLOCK_RE = /(?:\/\*(?:[^*]|\*(?!\/))*\*\/\s*)?@font-face\s*\{[^}]+\}/g
const UNICODE_RANGE_DECL_RE = /unicode-range:\s*([^;]+);/i
const WOFF_FALLBACK_RE = /,\s*url\([^)]+\.woff\)\s*format\(['"]woff['"]\)/g

function parseUnicodeRangeToken(token: string): [number, number] | null {
  const cleaned = token.trim().replace(/^U\+/i, '')
  if (!cleaned) return null

  if (cleaned.includes('?')) {
    if (!/^[0-9a-fA-F?]+$/.test(cleaned)) return null
    const start = Number.parseInt(cleaned.replaceAll('?', '0'), 16)
    const end = Number.parseInt(cleaned.replaceAll('?', 'f'), 16)
    return [start, end]
  }

  const rangeMatch = cleaned.match(/^([0-9a-fA-F]+)(?:-([0-9a-fA-F]+))?$/)
  if (!rangeMatch) return null
  const start = Number.parseInt(rangeMatch[1], 16)
  const end = rangeMatch[2] ? Number.parseInt(rangeMatch[2], 16) : start
  return [start, end]
}

/** 判断 CSS unicode-range 声明是否与站点用到的码点集合存在交集。 */
export function unicodeRangeOverlaps(rangeDeclaration: string, usedCodePoints: ReadonlySet<number>): boolean {
  for (const part of rangeDeclaration.split(',')) {
    const bounds = parseUnicodeRangeToken(part)
    if (!bounds) continue
    const [start, end] = bounds
    for (const codePoint of usedCodePoints) {
      if (codePoint >= start && codePoint <= end) return true
    }
  }
  return false
}

/** 裁剪掉站点未用到的 Fontsource 字符分片，并移除多余的 .woff 回退。 */
export function pruneFontsourceCss(css: string, usedCodePoints: ReadonlySet<number>): string {
  return css.replace(FONT_FACE_BLOCK_RE, (block) => {
    const rangeMatch = block.match(UNICODE_RANGE_DECL_RE)
    if (rangeMatch && !unicodeRangeOverlaps(rangeMatch[1], usedCodePoints)) {
      return ''
    }
    return block.replace(WOFF_FALLBACK_RE, '')
  })
}
