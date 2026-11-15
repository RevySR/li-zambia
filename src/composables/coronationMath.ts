export interface StageDetail {
  phase: string
  title: string
  status: string
  activeRite: number
}

export interface CoronationMetrics {
  progress: number
  scepterRise: number
  crownDrop: number
  wingsOpen: number
  burstPower: number
  signetValue: number
  stormCount: number
  hammerCount: number
  crownStatus: string
  spellStatus: string
}

const CORONATION_THRESHOLDS = [18, 42, 68, 82, 99] as const
export type CoronationThreshold = (typeof CORONATION_THRESHOLDS)[number]

/** 将加冕百分比限制为 0–100 之间的整数。 */
export function clampLevel(level: number): number {
  return Math.max(0, Math.min(100, Math.round(level)))
}

/** 将数值夹紧到 [0, 1] 区间。 */
export function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value))
}

/** 三次 Hermite 平滑插值。 */
export function smoothstep(start: number, end: number, value: number): number {
  const position = clamp01((value - start) / (end - start))
  return position * position * (3 - 2 * position)
}

/** 根据当前百分比计算加冕各阶段动画进度与状态摘要。 */
export function computeMetrics(percentage: number): CoronationMetrics {
  const progress = clamp01(percentage / 100)
  const scepterRise = smoothstep(0.15, 0.45, progress)
  const crownDrop = smoothstep(0.22, 0.68, progress)
  const wingsOpen = smoothstep(0.52, 0.86, progress)
  const burstPower = smoothstep(0.78, 0.98, progress)
  const signetValue = Math.round(burstPower * 9097)
  const stormCount = Math.min(4, Math.floor(burstPower * 4.4))
  const hammerCount = Math.min(2, Math.floor(burstPower * 2.3))

  let crownStatus = '加冕中'
  if (crownDrop >= 0.98) {
    crownStatus = '已加冕'
  } else if (crownDrop <= 0.05) {
    crownStatus = '未加冕'
  }

  const spellStatus = stormCount > 0 ? `${stormCount}×风暴 · ${hammerCount}×愤怒锤` : '待命蓄力中'

  return {
    progress,
    scepterRise,
    crownDrop,
    wingsOpen,
    burstPower,
    signetValue,
    stormCount,
    hammerCount,
    crownStatus,
    spellStatus,
  }
}

/** 返回当前加冕进度对应的仪程文案与高亮步骤索引。 */
export function describeStage(percentage: number, signetValue: number): StageDetail {
  const pct = clampLevel(percentage)
  if (pct < 12) {
    return {
      phase: 'STAGE 00 · 部长候任',
      title: '李部长 (原李处长)',
      status: `候任状态（${pct}%）：李部长（原李处长），等待赴赞比亚加冕。`,
      activeRite: 0,
    }
  }
  if (pct < 32) {
    return {
      phase: 'STAGE 01 · 击鼓三通',
      title: '候任李酋长',
      status: `一、击鼓三通（${pct}%）：87 键青轴机械键盘敲响三声。`,
      activeRite: 0,
    }
  }
  if (pct < 55) {
    return {
      phase: 'STAGE 02 · 授机械权杖',
      title: '候任李酋长',
      status: `二、授杖（${pct}%）：USB-C 铜线盘绕的 87 键机械权杖就位。`,
      activeRite: 1,
    }
  }
  if (pct < 74) {
    return {
      phase: 'STAGE 03 · 圣冠加冕',
      title: '铜带省李酋长',
      status: `三、加冕（${pct}%）：戴上铜带省黄金圣冠，正式改称李酋长。`,
      activeRite: 2,
    }
  }
  if (pct < 87) {
    return {
      phase: 'STAGE 04 · 宣誓与开翼',
      title: '铜带省李酋长',
      status: `四、宣誓（${pct}%）：展开铜鹰之翼，誓词 “I will review your pull request.”`,
      activeRite: 3,
    }
  }
  if (pct < 94) {
    return {
      phase: 'STAGE 05 · 西玛设宴',
      title: '铜带省李酋长',
      status: `五、设宴（${pct}%）：Nshima 管饱配可乐，隐修院印章开始蓄能（+${signetValue}）。`,
      activeRite: 4,
    }
  }
  if (pct < 99) {
    return {
      phase: 'STAGE 06 · 跨时区合影',
      title: '铜带省李酋长',
      status: `六、合影（${pct}%）：UTC+2 部族大会全员开摄像头，准备盖下酋长印。`,
      activeRite: 5,
    }
  }
  return {
    phase: 'STAGE 07 · 礼成满载',
    title: '赞比亚李酋长 (721)',
    status: '礼成 100%：隐修院印章爆发（次要属性 +9097），四道神圣风暴与两发愤怒之锤环绕圣冠！',
    activeRite: 6,
  }
}

/** 判断快捷阶段按钮是否应标为激活。 */
export function isStageJumpActive(target: number, percentage: number): boolean {
  return Math.abs(target - percentage) <= 8 || (target === 100 && percentage >= 96)
}

/** 返回进度从 previous 上升到 next 时跨过的里程碑阈值。 */
export function crossedThresholds(previous: number, next: number): CoronationThreshold[] {
  return CORONATION_THRESHOLDS.filter((threshold) => previous < threshold && next >= threshold)
}
