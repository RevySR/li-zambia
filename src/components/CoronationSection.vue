<script setup lang="ts">
import type { ComponentPublicInstance } from 'vue'
import CoronationBackdrop from './coronation/CoronationBackdrop.vue'
import CoronationRegalia from './coronation/CoronationRegalia.vue'
import { coronationJumps, riteSteps } from '../data/content'
import { sfxEnabled, toggleSfx } from '../composables/ceremonyAudio'
import { useCoronation } from '../composables/useCoronation'
import type { PageMode } from '../types'

const {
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
} = useCoronation()

/** 用户切换头衔时，把大典进度动画到对应的端点。 */
function followMode(mode: PageMode) {
  animateTo(mode === 'minister' ? 0 : 100, 900)
}

defineExpose({ followMode })

function setStage(element: Element | ComponentPublicInstance | null) {
  stage.value = element as HTMLDivElement | null
}

function setCanvas(element: Element | ComponentPublicInstance | null) {
  canvas.value = element as HTMLCanvasElement | null
}
</script>

<template>
  <section id="coronation">
    <div class="sec-head">
      <span class="sec-num">四</span>
      <h2>登基大典</h2>
      <span class="sub">Coronation Ceremony &amp; Variac</span>
    </div>
    <p class="sec-intro">拖动「滑动变酋长器」或点「播放大典」，从李部长一路加冕为赞比亚铜带省李酋长。</p>

    <div class="coronation">
      <figure class="poster">
        <div
          :ref="setStage"
          class="poster-art"
          :class="{ 'is-dragging': isDragging }"
          :style="stageStyle"
          @pointerdown="onStagePointerDown"
          @pointermove="onStagePointerMove"
          @pointerup="endStageDrag"
          @pointercancel="endStageDrag"
          @pointerleave="resetParallax"
        >
          <div class="stage-hud">
            <span class="hud-pill">{{ detail.phase }}</span>
            <span class="hud-pill epic"
              >隐修院印章 <b>+{{ signetValue }}</b></span
            >
          </div>

          <CoronationBackdrop />

          <div class="subject-wrap">
            <img
              class="cut-natural"
              src="/assets/li-cutout.webp"
              alt="李部长本人剪影"
              width="460"
              height="460"
              loading="lazy"
              decoding="async"
            />
          </div>

          <CoronationRegalia />

          <canvas :ref="setCanvas" class="stage-fx" width="600" height="750" aria-hidden="true"></canvas>
          <div class="stage-drag-hint">{{ dragHint }}</div>
          <div class="stage-stamp" aria-hidden="true"><span>李</span><span>酋</span><span>长</span><span>印</span></div>
          <div class="plaque">
            <span class="t-minister">李部长 · MINISTER OF COMMUNITY</span>
            <span class="t-chief">李酋长 · CHIEF OF COPPERBELT</span>
            <b>{{ percentage }}%</b>
          </div>
        </div>

        <div class="variac">
          <div class="vhead">
            <label class="vtitle" for="coronation-slider">滑动变酋长器 · VARIAC</label>
            <div class="vcontrols">
              <output for="coronation-slider" :aria-live="isPlaying || isDragging ? 'off' : 'polite'"
                >{{ percentage }}%</output
              >
              <button type="button" class="sfx-btn" :aria-pressed="sfxEnabled" title="开关礼乐音效" @click="toggleSfx">
                {{ sfxEnabled ? '🔊 礼乐' : '🔇 静音' }}
              </button>
              <button type="button" class="play-btn" :data-playing="isPlaying" @click="togglePlayback">
                {{ playLabel }}
              </button>
            </div>
          </div>

          <input
            id="coronation-slider"
            type="range"
            min="0"
            max="100"
            step="1"
            :value="percentage"
            :style="sliderStyle"
            aria-describedby="coronation-status"
            @input="onSliderInput"
            @change="onSliderChange"
          />

          <div class="stage-jumps" role="group" aria-label="快捷切换加冕阶段">
            <button
              v-for="jump in coronationJumps"
              :key="jump.value"
              type="button"
              :class="{ 'is-active': isJumpActive(jump.value) }"
              @click="animateTo(jump.value, 700)"
            >
              {{ jump.label }}
            </button>
          </div>

          <p id="coronation-status" class="status" :aria-live="isPlaying || isDragging ? 'off' : 'polite'">
            {{ detail.status }}
          </p>
          <div class="telemetry" aria-label="加冕实时参数">
            <div>
              <span>当前头衔</span><b>{{ detail.title }}</b>
            </div>
            <div>
              <span>加冕礼冠</span><b>{{ crownStatus }}</b>
            </div>
            <div>
              <span>隐修院印章</span><b>+{{ signetValue }} 次要属性</b>
            </div>
            <div>
              <span>爆发技能</span><b>{{ spellStatus }}</b>
            </div>
          </div>
        </div>
      </figure>

      <div class="rite-wrap">
        <ol class="rite">
          <li
            v-for="(step, index) in riteSteps"
            :key="step.target"
            :class="{
              fin: step.final,
              'is-current': detail.activeRite === index,
              'is-done': detail.activeRite > index,
            }"
            role="button"
            tabindex="0"
            @click="animateTo(step.target, 800)"
            @keydown.enter="animateTo(step.target, 800)"
            @keydown.space.prevent="animateTo(step.target, 800)"
          >
            <b>{{ step.title }}</b>
            <em class="pct-tag">{{ step.tag }}</em>
            <span v-if="step.description">{{ step.description }}</span>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
