<template>
  <!-- 背景层：非洲铜带几何边框 + 赞达拉/RISC-V 圣光星盘 + 铜鹰征伐之翼 -->
  <svg class="stage-back" viewBox="0 0 600 750" aria-hidden="true">
    <defs>
      <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fff0c2" />
        <stop offset="45%" stop-color="#e59f48" />
        <stop offset="100%" stop-color="#8c4c10" />
      </linearGradient>
      <linearGradient id="wingGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ffeab3" stop-opacity=".95" />
        <stop offset="55%" stop-color="#d88935" stop-opacity=".82" />
        <stop offset="100%" stop-color="#196b35" stop-opacity=".45" />
      </linearGradient>
      <radialGradient id="sunCore" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#ffdfa0" stop-opacity=".65" />
        <stop offset="55%" stop-color="#e09a4e" stop-opacity=".22" />
        <stop offset="100%" stop-color="#e09a4e" stop-opacity="0" />
      </radialGradient>
    </defs>
    <rect x="14" y="14" width="572" height="664" fill="none" stroke="rgba(224,154,78,.28)" stroke-width="1" />
    <rect x="20" y="20" width="560" height="652" fill="none" stroke="rgba(224,154,78,.14)" stroke-width="1" />
    <path
      d="M20 34 L32 22 L44 34 L56 22 L68 34 L80 22 L92 34 M508 34 L520 22 L532 34 L544 22 L556 34 L568 22 L580 34"
      fill="none"
      stroke="rgba(224,154,78,.32)"
      stroke-width="1.5"
    />
    <circle cx="296" cy="345" r="250" fill="url(#sunCore)" />

    <g class="mandala-outer">
      <circle cx="296" cy="345" r="228" fill="none" stroke="rgba(224,154,78,.35)" stroke-width="1.2" />
      <circle
        cx="296"
        cy="345"
        r="212"
        fill="none"
        stroke="rgba(224,154,78,.55)"
        stroke-width="1.5"
        stroke-dasharray="4 8"
      />
      <circle cx="296" cy="345" r="188" fill="none" stroke="rgba(224,154,78,.28)" stroke-width="1" />
      <polygon
        points="296,95 335,250 490,210 385,345 490,480 335,440 296,595 257,440 102,480 207,345 102,210 257,250"
        fill="none"
        stroke="rgba(224,154,78,.26)"
        stroke-width="1.2"
      />
      <polygon
        points="296,120 365,275 521,345 365,415 296,570 227,415 71,345 227,275"
        fill="none"
        stroke="rgba(246,212,148,.36)"
        stroke-width="1.4"
      />
    </g>

    <g class="mandala-inner">
      <circle
        cx="296"
        cy="345"
        r="158"
        fill="none"
        stroke="rgba(246,205,130,.5)"
        stroke-width="2"
        stroke-dasharray="18 6 4 6"
      />
      <rect x="184" y="233" width="224" height="224" fill="none" stroke="rgba(224,154,78,.30)" stroke-width="1.2" />
      <rect
        x="184"
        y="233"
        width="224"
        height="224"
        fill="none"
        stroke="rgba(224,154,78,.30)"
        stroke-width="1.2"
        transform="rotate(45 296 345)"
      />
    </g>

    <g class="storm-ring">
      <circle
        cx="296"
        cy="345"
        r="244"
        fill="none"
        stroke="rgba(255,209,0,.45)"
        stroke-width="2.5"
        stroke-dasharray="28 68"
      />
      <g transform="translate(296, 101)">
        <rect x="-14" y="-7" width="28" height="14" rx="2" fill="url(#goldGrad)" stroke="#fff3c4" stroke-width="1" />
        <rect x="-3" y="7" width="6" height="18" rx="1" fill="#c97a2b" />
      </g>
      <g transform="translate(540, 345) rotate(90)">
        <rect x="-14" y="-7" width="28" height="14" rx="2" fill="url(#goldGrad)" stroke="#fff3c4" stroke-width="1" />
        <rect x="-3" y="7" width="6" height="18" rx="1" fill="#c97a2b" />
      </g>
      <g transform="translate(296, 589) rotate(180)">
        <rect x="-14" y="-7" width="28" height="14" rx="2" fill="url(#goldGrad)" stroke="#fff3c4" stroke-width="1" />
        <rect x="-3" y="7" width="6" height="18" rx="1" fill="#c97a2b" />
      </g>
      <g transform="translate(52, 345) rotate(270)">
        <rect x="-14" y="-7" width="28" height="14" rx="2" fill="url(#goldGrad)" stroke="#fff3c4" stroke-width="1" />
        <rect x="-3" y="7" width="6" height="18" rx="1" fill="#c97a2b" />
      </g>
    </g>

    <g class="wing-left">
      <path
        d="M270 495 C 195 430, 95 340, 18 235 C 65 250, 130 280, 195 335 C 120 295, 48 280, 8 295 C 58 318, 128 352, 198 395 C 132 372, 62 365, 22 385 C 72 405, 145 430, 218 455 C 162 448, 98 450, 58 472 C 115 485, 188 495, 265 512 Z"
        fill="url(#wingGrad)"
        stroke="#ffdfa0"
        stroke-width="1.4"
        stroke-linejoin="round"
      />
    </g>
    <g class="wing-right">
      <path
        d="M325 495 C 400 430, 500 340, 577 235 C 530 250, 465 280, 400 335 C 475 295, 547 280, 587 295 C 537 318, 467 352, 397 395 C 463 372, 533 365, 573 385 C 523 405, 450 430, 377 455 C 433 448, 497 450, 537 472 C 480 485, 407 495, 330 512 Z"
        fill="url(#wingGrad)"
        stroke="#ffdfa0"
        stroke-width="1.4"
        stroke-linejoin="round"
      />
    </g>
  </svg>
</template>
