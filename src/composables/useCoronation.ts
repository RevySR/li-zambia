import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { playSfx } from './ceremonyAudio'
import {
  clampLevel,
  computeMetrics,
  crossedThresholds,
  describeStage,
  isStageJumpActive,
  type StageDetail,
} from './coronationMath'
import { useCanvasEffects } from './useCanvasEffects'

/** 管理登基大典进度、动画播放、舞台拖拽视差与本地持久化。 */
export function useCoronation() {
  const stage = ref<HTMLDivElement | null>(null)
  const percentage = ref(100)
  const isPlaying = ref(false)
  const isDragging = ref(false)
  const parallaxX = ref(0)
  const parallaxY = ref(0)

  let animationFrame: number | null = null
  let dragStartY = 0
  let dragStartPercentage = 100

  const metrics = computed(() => computeMetrics(percentage.value))
  const progress = computed(() => metrics.value.progress)
  const { canvas, spawnFloatingText, spawnBurst } = useCanvasEffects(progress)

  const signetValue = computed(() => metrics.value.signetValue)
  const crownStatus = computed(() => metrics.value.crownStatus)
  const spellStatus = computed(() => metrics.value.spellStatus)

  const stageStyle = computed(() => ({
    '--p': metrics.value.progress.toFixed(3),
    '--scepter-rise': metrics.value.scepterRise.toFixed(3),
    '--crown-drop': metrics.value.crownDrop.toFixed(3),
    '--wings-open': metrics.value.wingsOpen.toFixed(3),
    '--burst-power': metrics.value.burstPower.toFixed(3),
    '--px': parallaxX.value.toFixed(3),
    '--py': parallaxY.value.toFixed(3),
  }))
  const sliderStyle = computed(() => ({ '--p': metrics.value.progress.toFixed(3) }))

  const detail = computed<StageDetail>(() => describeStage(percentage.value, signetValue.value))

  const playLabel = computed(() => {
    if (isPlaying.value) return '⏸ 正在加冕…'
    return percentage.value >= 99 ? '↺ 重播大典' : '▶ 播放大典'
  })
  const dragHint = computed(() =>
    isDragging.value ? '↕ 向下拉动戴稳圣冠 · 向上拉动回到部长' : '↕ 上下拖拽画面可直接戴冠',
  )

  function saveProgress() {
    try {
      localStorage.setItem('li-coronation', String(percentage.value))
    } catch {
      // 存储不可用时，加冕交互本身不受影响。
    }
  }

  function triggerMilestone(threshold: 18 | 42 | 68 | 82 | 99) {
    switch (threshold) {
      case 18:
        playSfx('drum')
        spawnFloatingText(140, 310, '青轴击鼓 ×3!', '#1ec973', 0.95)
        break
      case 42:
        playSfx('scepter')
        spawnFloatingText(125, 290, '87键权杖就位!', '#e09a4e')
        break
      case 68:
        spawnBurst(295, 250, 28, '#e09a4e')
        playSfx('crown')
        spawnFloatingText(295, 195, '圣冠落锁 · RISC-V 721!', '#ffd100', 1.12)
        break
      case 82:
        spawnFloatingText(295, 340, 'LGTM · 征伐双翼展开!', '#f5c378', 1.05)
        break
      case 99:
        spawnBurst(295, 320, 48)
        playSfx('burst')
        spawnFloatingText(295, 175, '隐修院印章 +9097!', '#b268f0', 1.25)
        spawnFloatingText(295, 215, '4×神圣风暴 · 2×愤怒之锤!', '#ffd100', 1.1)
        break
    }
  }

  function setLevel(level: number, save = false, triggerEffects = false) {
    const previous = percentage.value
    const pct = clampLevel(level)
    percentage.value = pct

    if (triggerEffects) {
      for (const threshold of crossedThresholds(previous, pct)) {
        triggerMilestone(threshold)
      }
    }

    if (save) saveProgress()
  }

  function cancelAnimation() {
    if (animationFrame !== null) cancelAnimationFrame(animationFrame)
    animationFrame = null
  }

  function stopAutoPlay() {
    isPlaying.value = false
  }

  function animateTo(target: number, duration?: number) {
    cancelAnimation()
    stopAutoPlay()
    const start = percentage.value
    const difference = target - start
    if (Math.abs(difference) < 0.5) {
      setLevel(target, true, true)
      return
    }

    const startTime = performance.now()
    const totalDuration = duration ?? Math.max(450, Math.abs(difference) * 42)
    const step = (now: number) => {
      const position = Math.min(1, (now - startTime) / totalDuration)
      const eased = 1 - Math.pow(1 - position, 3)
      setLevel(start + difference * eased, position >= 1, true)
      if (position < 1) {
        animationFrame = requestAnimationFrame(step)
      } else {
        animationFrame = null
        stopAutoPlay()
      }
    }
    animationFrame = requestAnimationFrame(step)
  }

  function togglePlayback() {
    if (isPlaying.value) {
      cancelAnimation()
      stopAutoPlay()
      return
    }

    cancelAnimation()
    if (percentage.value >= 98) setLevel(0)
    isPlaying.value = true
    const start = percentage.value
    const startTime = performance.now()
    const totalDuration = Math.max(1800, (100 - start) * 52)

    const step = (now: number) => {
      if (!isPlaying.value) return
      const position = Math.min(1, (now - startTime) / totalDuration)
      setLevel(start + (100 - start) * position, position >= 1, true)
      if (position < 1) {
        animationFrame = requestAnimationFrame(step)
      } else {
        animationFrame = null
        stopAutoPlay()
      }
    }
    animationFrame = requestAnimationFrame(step)
  }

  function onSliderInput(event: Event) {
    cancelAnimation()
    stopAutoPlay()
    setLevel(Number((event.target as HTMLInputElement).value), false, true)
  }

  function onSliderChange(event: Event) {
    setLevel(Number((event.target as HTMLInputElement).value), true)
    stopAutoPlay()
  }

  function onStagePointerDown(event: PointerEvent) {
    if (event.button !== 0 || !stage.value) return
    cancelAnimation()
    stopAutoPlay()
    isDragging.value = true
    dragStartY = event.clientY
    dragStartPercentage = percentage.value
    try {
      stage.value.setPointerCapture(event.pointerId)
    } catch {
      // 某些旧浏览器不支持 Pointer Capture，仍可完成普通拖拽。
    }
  }

  function onStagePointerMove(event: PointerEvent) {
    if (!stage.value) return
    const rect = stage.value.getBoundingClientRect()
    if (rect.width > 0 && rect.height > 0) {
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2
      parallaxX.value = Math.max(-1, Math.min(1, x))
      parallaxY.value = Math.max(-1, Math.min(1, y))
    }
    if (!isDragging.value) return
    const distance = event.clientY - dragStartY
    const delta = (distance / Math.max(180, rect.height * 0.55)) * 100
    setLevel(dragStartPercentage + delta, false, true)
  }

  function endStageDrag() {
    if (!isDragging.value) return
    isDragging.value = false
    saveProgress()
    stopAutoPlay()
  }

  function resetParallax() {
    parallaxX.value = 0
    parallaxY.value = 0
  }

  function isJumpActive(target: number): boolean {
    return isStageJumpActive(target, percentage.value)
  }

  onMounted(() => {
    let saved: string | null = null
    try {
      saved = localStorage.getItem('li-coronation')
    } catch {
      // 使用默认的 100% 礼成状态。
    }
    const initial = saved === null || !Number.isFinite(Number(saved)) ? 100 : Number(saved)
    setLevel(initial)
  })

  onBeforeUnmount(() => {
    cancelAnimation()
  })

  return {
    stage,
    canvas,
    percentage,
    isPlaying,
    isDragging,
    stageStyle,
    sliderStyle,
    detail,
    signetValue,
    crownStatus,
    spellStatus,
    playLabel,
    dragHint,
    animateTo,
    togglePlayback,
    onSliderInput,
    onSliderChange,
    onStagePointerDown,
    onStagePointerMove,
    endStageDrag,
    resetParallax,
    isJumpActive,
  }
}
