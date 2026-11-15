import { usePreferredReducedMotion, useRafFn } from '@vueuse/core'
import { onBeforeUnmount, onMounted, ref } from 'vue'
import type { Ref } from 'vue'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  life: number
  decay: number
  color: string
  ambient?: boolean
}

interface Shockwave {
  x: number
  y: number
  radius: number
  maxRadius: number
  alpha: number
  color: string
}

interface FloatingText {
  x: number
  y: number
  vy: number
  text: string
  color: string
  scale: number
  life: number
  decay: number
}

/** 管理加冕舞台的 2D Canvas 圣光射线、粒子、冲击波与飘字循环。 */
export function useCanvasEffects(progress: Readonly<Ref<number>>) {
  const canvas = ref<HTMLCanvasElement | null>(null)
  const reducedMotion = usePreferredReducedMotion()

  let context: CanvasRenderingContext2D | null = null
  let particles: Particle[] = []
  let shockwaves: Shockwave[] = []
  let floatingTexts: FloatingText[] = []
  let rayPhase = 0

  function spawnFloatingText(x: number, y: number, text: string, color = '#ffd100', scale = 1) {
    if (!context) return
    floatingTexts.push({
      x: x + (Math.random() - 0.5) * 24,
      y,
      vy: -1.15 - Math.random() * 0.4,
      text,
      color,
      scale,
      life: 1,
      decay: 0.015,
    })
  }

  function spawnBurst(x: number, y: number, count: number, color = '#ffd100') {
    if (!context) return
    shockwaves.push({ x, y, radius: 16, maxRadius: 250, alpha: 0.9, color })
    for (let index = 0; index < count; index += 1) {
      const angle = (Math.PI * 2 * index) / count + (Math.random() - 0.5) * 0.3
      const speed = 1.6 + Math.random() * 4.2
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.8,
        size: 2 + Math.random() * 3.2,
        life: 1,
        decay: 0.014 + Math.random() * 0.016,
        color: index % 3 === 0 ? '#ffd100' : index % 3 === 1 ? '#e09a4e' : '#1ec973',
      })
    }
  }

  function renderEffects() {
    if (!context) return
    const ctx = context
    const p = progress.value
    ctx.clearRect(0, 0, 600, 750)
    rayPhase += 0.004 + p * 0.008

    if (p > 0.35) {
      const rayAlpha = (p - 0.35) * 0.22
      ctx.save()
      ctx.translate(295, 295)
      for (let index = 0; index < 8; index += 1) {
        ctx.save()
        ctx.rotate(rayPhase + (index * Math.PI) / 4)
        const gradient = ctx.createLinearGradient(0, 0, 0, -290)
        gradient.addColorStop(0, `rgba(255, 218, 120, ${rayAlpha.toFixed(3)})`)
        gradient.addColorStop(1, 'rgba(255, 218, 120, 0)')
        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.moveTo(-6, 0)
        ctx.lineTo(-34, -290)
        ctx.lineTo(34, -290)
        ctx.lineTo(6, 0)
        ctx.closePath()
        ctx.fill()
        ctx.restore()
      }
      ctx.restore()
    }

    for (let index = shockwaves.length - 1; index >= 0; index -= 1) {
      const wave = shockwaves[index]
      wave.radius += (wave.maxRadius - wave.radius) * 0.08 + 2.2
      wave.alpha *= 0.93
      ctx.save()
      ctx.beginPath()
      ctx.arc(wave.x, wave.y, wave.radius, 0, Math.PI * 2)
      ctx.strokeStyle = wave.color
      ctx.globalAlpha = wave.alpha
      ctx.lineWidth = 2.5
      ctx.stroke()
      ctx.restore()
      if (wave.alpha < 0.03) shockwaves.splice(index, 1)
    }

    for (let index = particles.length - 1; index >= 0; index -= 1) {
      const particle = particles[index]
      const speedScale = particle.ambient ? 0.25 + p * 1.35 : 1
      particle.x += particle.vx * speedScale
      particle.y += particle.vy * speedScale
      particle.life -= particle.decay

      if (particle.ambient) {
        if (particle.y < 10 || particle.life <= 0) {
          particle.x = 60 + Math.random() * 480
          particle.y = 660 + Math.random() * 40
          particle.life = 0.7 + Math.random() * 0.3
        }
      } else if (particle.life <= 0) {
        particles.splice(index, 1)
        continue
      }

      ctx.save()
      ctx.globalAlpha = Math.max(0, particle.life * (particle.ambient ? 0.18 + p * 0.72 : 0.95))
      ctx.fillStyle = particle.color
      ctx.beginPath()
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }

    for (let index = floatingTexts.length - 1; index >= 0; index -= 1) {
      const text = floatingTexts[index]
      text.y += text.vy
      text.life -= text.decay
      if (text.life <= 0) {
        floatingTexts.splice(index, 1)
        continue
      }
      ctx.save()
      ctx.globalAlpha = Math.max(0, Math.min(1, text.life * 1.3))
      ctx.font = `700 ${Math.round(16 * text.scale)}px "IBM Plex Mono", "Noto Sans SC", sans-serif`
      ctx.textAlign = 'center'
      ctx.lineWidth = 4
      ctx.strokeStyle = 'rgba(10, 16, 12, 0.9)'
      ctx.strokeText(text.text, text.x, text.y)
      ctx.fillStyle = text.color
      ctx.fillText(text.text, text.x, text.y)
      ctx.restore()
    }
  }

  const { pause, resume } = useRafFn(renderEffects, { immediate: false })

  onMounted(() => {
    if (!canvas.value || reducedMotion.value === 'reduce') return
    context = canvas.value.getContext('2d')
    if (!context) return

    particles = Array.from({ length: 36 }, (_, index) => ({
      x: Math.random() * 600,
      y: Math.random() * 700,
      vx: (Math.random() - 0.5) * 0.4,
      vy: -0.4 - Math.random() * 1.1,
      size: 1.2 + Math.random() * 2.4,
      life: Math.random(),
      decay: 0.004 + Math.random() * 0.006,
      ambient: true,
      color: index % 4 === 0 ? '#1ec973' : '#f2c374',
    }))
    resume()
  })

  onBeforeUnmount(() => {
    pause()
    particles = []
    shockwaves = []
    floatingTexts = []
    context = null
  })

  return {
    canvas,
    spawnFloatingText,
    spawnBurst,
  }
}
