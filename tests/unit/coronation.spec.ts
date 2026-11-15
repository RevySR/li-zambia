import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import QuoteSection from '../../src/components/QuoteSection.vue'
import SealStamp from '../../src/components/SealStamp.vue'
import {
  clampLevel,
  computeMetrics,
  crossedThresholds,
  describeStage,
  isStageJumpActive,
  smoothstep,
} from '../../src/composables/coronationMath'
import { pruneFontsourceCss, unicodeRangeOverlaps } from '../../src/composables/fontSubset'
import { profileMeta, stats } from '../../src/data/content'

describe('coronationMath', () => {
  it('clamps and rounds levels into [0, 100]', () => {
    expect(clampLevel(-12)).toBe(0)
    expect(clampLevel(0)).toBe(0)
    expect(clampLevel(41.6)).toBe(42)
    expect(clampLevel(100)).toBe(100)
    expect(clampLevel(140)).toBe(100)
  })

  it('evaluates smoothstep across boundaries', () => {
    expect(smoothstep(0.2, 0.8, 0)).toBe(0)
    expect(smoothstep(0.2, 0.8, 0.2)).toBe(0)
    expect(smoothstep(0.2, 0.8, 0.5)).toBeCloseTo(0.5, 6)
    expect(smoothstep(0.2, 0.8, 0.8)).toBe(1)
    expect(smoothstep(0.2, 0.8, 1)).toBe(1)
  })

  it('computes metrics at minister (0%), mid (50%), and full chief (100%)', () => {
    const start = computeMetrics(0)
    expect(start.progress).toBe(0)
    expect(start.signetValue).toBe(0)
    expect(start.stormCount).toBe(0)
    expect(start.hammerCount).toBe(0)
    expect(start.crownStatus).toBe('未加冕')
    expect(start.spellStatus).toBe('待命蓄力中')

    const mid = computeMetrics(50)
    expect(mid.scepterRise).toBe(1)
    expect(mid.crownDrop).toBeGreaterThan(0.05)
    expect(mid.crownDrop).toBeLessThan(0.98)
    expect(mid.crownStatus).toBe('加冕中')

    const end = computeMetrics(100)
    expect(end.progress).toBe(1)
    expect(end.scepterRise).toBe(1)
    expect(end.crownDrop).toBe(1)
    expect(end.wingsOpen).toBe(1)
    expect(end.burstPower).toBe(1)
    expect(end.signetValue).toBe(9097)
    expect(end.stormCount).toBe(4)
    expect(end.hammerCount).toBe(2)
    expect(end.crownStatus).toBe('已加冕')
    expect(end.spellStatus).toBe('4×风暴 · 2×愤怒锤')
  })

  it('maps each progress band to the expected ceremony stage and rite index', () => {
    expect(describeStage(0, 0)).toMatchObject({ phase: 'STAGE 00 · 部长候任', activeRite: 0 })
    expect(describeStage(20, 0)).toMatchObject({ phase: 'STAGE 01 · 击鼓三通', activeRite: 0 })
    expect(describeStage(42, 0)).toMatchObject({ phase: 'STAGE 02 · 授机械权杖', activeRite: 1 })
    expect(describeStage(68, 0)).toMatchObject({ phase: 'STAGE 03 · 圣冠加冕', activeRite: 2 })
    expect(describeStage(82, 378)).toMatchObject({ phase: 'STAGE 04 · 宣誓与开翼', activeRite: 3 })
    expect(describeStage(90, 5200)).toMatchObject({ phase: 'STAGE 05 · 西玛设宴', activeRite: 4 })
    expect(describeStage(90, 5200).status).toContain('+5200')
    expect(describeStage(96, 8600)).toMatchObject({ phase: 'STAGE 06 · 跨时区合影', activeRite: 5 })
    expect(describeStage(100, 9097)).toMatchObject({ phase: 'STAGE 07 · 礼成满载', activeRite: 6 })
  })

  it('detects active stage jump buttons within threshold', () => {
    expect(isStageJumpActive(42, 42)).toBe(true)
    expect(isStageJumpActive(42, 50)).toBe(true)
    expect(isStageJumpActive(42, 51)).toBe(false)
    expect(isStageJumpActive(100, 96)).toBe(true)
    expect(isStageJumpActive(100, 91)).toBe(false)
  })

  it('reports only thresholds crossed while advancing upward', () => {
    expect(crossedThresholds(0, 100)).toEqual([18, 42, 68, 82, 99])
    expect(crossedThresholds(17, 18)).toEqual([18])
    expect(crossedThresholds(18, 42)).toEqual([42])
    expect(crossedThresholds(68, 70)).toEqual([])
    expect(crossedThresholds(100, 0)).toEqual([])
  })
})

describe('interactive components', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('emits stamp and resets stamping class in SealStamp', async () => {
    vi.useFakeTimers()
    const wrapper = mount(SealStamp)

    await wrapper.find('button.seal').trigger('click')
    expect(wrapper.emitted('stamp')).toHaveLength(1)
    expect(wrapper.find('button.seal').classes()).toContain('is-stamping')

    vi.advanceTimersByTime(360)
    await wrapper.vm.$nextTick()
    expect(wrapper.find('button.seal').classes()).not.toContain('is-stamping')
  })

  it('completes the 20s burst rotation in QuoteSection', async () => {
    vi.useFakeTimers()
    const wrapper = mount(QuoteSection)

    expect(wrapper.find('.cd').text()).toBe('持续 20 秒 · 瞬发')
    expect(wrapper.find('.cd').attributes('aria-live')).toBe('polite')
    expect(wrapper.findAll('.rot-step.is-lit')).toHaveLength(0)

    await wrapper.find('.cast-btn').trigger('click')
    expect(wrapper.find('.wow').classes()).toContain('is-bursting')
    expect(wrapper.find('.cast-btn').text()).toContain('爆发进行中')
    expect(wrapper.find('.cd').attributes('aria-live')).toBe('polite')

    vi.advanceTimersByTime(50)
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.cd').attributes('aria-live')).toBe('off')

    // 0.2 在 IEEE 754 浮点累加 100 次后略小于 20，余下 100 个 50ms 节拍（5000ms）达到 >= 20。
    vi.advanceTimersByTime(5000)
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.cd').text()).toContain('20 秒爆发完成')
    expect(wrapper.find('.cd').attributes('aria-live')).toBe('polite')
    expect(wrapper.findAll('.rot-step.is-lit')).toHaveLength(7)

    vi.advanceTimersByTime(600)
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.wow').classes()).not.toContain('is-bursting')
    expect(wrapper.find('.cast-btn').text()).toContain('再次触发')
  })
})

describe('profile content consistency', () => {
  it('keeps stats aligned with profileMeta and uses an ISO verification date', () => {
    expect(stats.map((item) => item.value)).toEqual([
      profileMeta.publicRepos,
      profileMeta.followers,
      profileMeta.following,
      profileMeta.location,
    ])
    expect(profileMeta.publicRepos).toBe('35')
    expect(profileMeta.followers).toBe('63')
    expect(profileMeta.following).toBe('119')
    expect(profileMeta.location).toBe('银河系')
    expect(profileMeta.verifiedDate).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  })
})

describe('fontSubset', () => {
  it('matches single code points, ranges, wildcards, and comma-separated lists', () => {
    const used = new Set([0x41, '李'.codePointAt(0)!])
    expect(unicodeRangeOverlaps('U+0041', used)).toBe(true)
    expect(unicodeRangeOverlaps('U+0000-003F, U+0040-005A', used)).toBe(true)
    expect(unicodeRangeOverlaps('U+674?', used)).toBe(true)
    expect(unicodeRangeOverlaps('U+0100-024F, U+4E00-4E05', used)).toBe(false)
  })

  it('prunes unused @font-face slices and strips .woff fallbacks', () => {
    const used = new Set(['李'.codePointAt(0)!])
    const sample = `
/* unused */
@font-face {
  font-family: 'Noto Serif SC';
  src: url(./files/a.woff2) format('woff2'), url(./files/a.woff) format('woff');
  unicode-range: U+0100-017F;
}
/* used */
@font-face {
  font-family: 'Noto Serif SC';
  src: url(./files/b.woff2) format('woff2'), url(./files/b.woff) format('woff');
  unicode-range: U+6740-6750;
}
`
    const pruned = pruneFontsourceCss(sample, used)
    expect(pruned).not.toContain('a.woff2')
    expect(pruned).toContain('b.woff2')
    expect(pruned).not.toContain('.woff)')
  })
})
