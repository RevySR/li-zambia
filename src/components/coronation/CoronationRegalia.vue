<template>
  <!-- 前景层：加冕准星导轨 + 圣冠 + 墨镜流光 + 酋长领饰 + 87 键青轴权杖 -->
  <svg class="stage-front" viewBox="0 0 600 750" aria-hidden="true">
    <defs>
      <linearGradient id="crownMetal" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#9e5614" />
        <stop offset="22%" stop-color="#f5c378" />
        <stop offset="50%" stop-color="#fff1c7" />
        <stop offset="78%" stop-color="#e0943c" />
        <stop offset="100%" stop-color="#8b480c" />
      </linearGradient>
      <linearGradient id="crownDark" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#d88935" />
        <stop offset="100%" stop-color="#5c2d06" />
      </linearGradient>
      <linearGradient id="lensSheen" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0" />
        <stop offset="45%" stop-color="#ffe7a8" stop-opacity=".68" />
        <stop offset="58%" stop-color="#ffffff" stop-opacity=".92" />
        <stop offset="70%" stop-color="#e09a4e" stop-opacity="0" />
      </linearGradient>
    </defs>

    <g class="crown-guide">
      <line x1="295" y1="45" x2="295" y2="235" stroke="#f0b35e" stroke-width="1" stroke-dasharray="3 5" />
      <line x1="170" y1="252" x2="420" y2="224" stroke="rgba(240,179,94,.45)" stroke-width="1" stroke-dasharray="4 4" />
    </g>

    <g class="crown-rig">
      <polygon
        points="184,254 205,176 248,220 295,142 342,220 385,176 406,254"
        fill="url(#crownDark)"
        stroke="#633208"
        stroke-width="1.5"
      />
      <path
        d="M 176 256 L 168 178 L 214 222 L 238 154 L 268 214 L 295 122 L 322 214 L 352 154 L 376 222 L 422 178 L 414 256 Q 295 274 176 256 Z"
        fill="url(#crownMetal)"
        stroke="#4a2203"
        stroke-width="2.2"
        stroke-linejoin="round"
      />
      <path
        d="M 192 242 L 238 180 L 268 228 L 295 152 L 322 228 L 352 180 L 398 242"
        fill="none"
        stroke="#fff3cf"
        stroke-width="1.6"
        stroke-opacity=".8"
      />
      <path
        d="M 172 252 Q 295 270 418 252 L 420 272 Q 295 292 170 272 Z"
        fill="url(#crownMetal)"
        stroke="#4a2203"
        stroke-width="2"
      />
      <path d="M 178 261 Q 295 279 412 261" fill="none" stroke="#612e04" stroke-width="1.4" stroke-dasharray="8 6" />
      <polygon points="295,186 307,204 295,222 283,204" fill="#b268f0" stroke="#fff1c7" stroke-width="1.6" />
      <circle cx="238" cy="218" r="7.5" fill="#1ec973" stroke="#fff1c7" stroke-width="1.5" />
      <circle cx="352" cy="218" r="7.5" fill="#1ec973" stroke="#fff1c7" stroke-width="1.5" />
      <circle cx="196" cy="230" r="5.5" fill="#e04850" stroke="#fff1c7" stroke-width="1.3" />
      <circle cx="394" cy="230" r="5.5" fill="#e04850" stroke="#fff1c7" stroke-width="1.3" />
      <circle cx="295" cy="118" r="7" fill="#fff5d6" stroke="#b56719" stroke-width="2" />
      <circle cx="238" cy="150" r="5.5" fill="#ffebba" stroke="#b56719" stroke-width="1.6" />
      <circle cx="352" cy="150" r="5.5" fill="#ffebba" stroke="#b56719" stroke-width="1.6" />
      <circle cx="167" cy="174" r="5" fill="#ffebba" stroke="#b56719" stroke-width="1.5" />
      <circle cx="423" cy="174" r="5" fill="#ffebba" stroke="#b56719" stroke-width="1.5" />
      <text
        x="295"
        y="271"
        text-anchor="middle"
        fill="#3a1900"
        font-family="IBM Plex Mono, monospace"
        font-weight="600"
        font-size="10.5"
        letter-spacing="3"
      >
        RISC-V · 721
      </text>
    </g>

    <g class="lens-glint">
      <polygon points="178,362 196,359 182,398 166,400" fill="url(#lensSheen)" />
      <polygon points="265,347 285,344 270,386 252,388" fill="url(#lensSheen)" />
      <text
        x="204"
        y="388"
        text-anchor="middle"
        fill="#ffd100"
        fill-opacity=".82"
        font-family="IBM Plex Mono, monospace"
        font-size="8.5"
        letter-spacing="1"
        transform="rotate(-8 204 388)"
      >
        LGTM
      </text>
      <text
        x="292"
        y="375"
        text-anchor="middle"
        fill="#b268f0"
        fill-opacity=".88"
        font-family="IBM Plex Mono, monospace"
        font-size="8.5"
        letter-spacing="1"
        transform="rotate(-8 292 375)"
      >
        +9097
      </text>
    </g>

    <g class="regalia-collar">
      <path
        d="M 195 545 Q 285 605 395 538 Q 382 575 285 628 Q 202 582 195 545 Z"
        fill="url(#crownMetal)"
        fill-opacity=".88"
        stroke="#4a2203"
        stroke-width="1.6"
      />
      <path
        d="M 218 564 L 232 582 L 248 570 L 266 592 L 285 576 L 304 592 L 322 570 L 338 582 L 356 560"
        fill="none"
        stroke="#1ec973"
        stroke-width="2"
      />
    </g>

    <g class="scepter-rig">
      <rect x="88" y="378" width="12" height="310" rx="5" fill="url(#crownMetal)" stroke="#3d1c02" stroke-width="1.8" />
      <path
        d="M 86 410 Q 104 425 86 440 Q 104 455 86 470 Q 104 485 86 500 Q 104 515 86 530"
        fill="none"
        stroke="#1ec973"
        stroke-width="2.2"
      />
      <path
        d="M 52 382 Q 94 402 136 382 L 126 396 Q 94 410 62 396 Z"
        fill="url(#crownMetal)"
        stroke="#3d1c02"
        stroke-width="1.6"
      />
      <rect x="34" y="302" width="120" height="76" rx="7" fill="#18201b" stroke="url(#crownMetal)" stroke-width="3.2" />
      <rect
        x="41"
        y="309"
        width="106"
        height="62"
        rx="4"
        fill="#0d130f"
        stroke="rgba(224,154,78,.35)"
        stroke-width="1"
      />
      <g>
        <rect x="46" y="315" width="12" height="10" rx="2" fill="#e04850" />
        <rect x="62" y="315" width="12" height="10" rx="2" fill="#3bb4c1" />
        <rect x="78" y="315" width="12" height="10" rx="2" fill="#3bb4c1" />
        <rect x="94" y="315" width="12" height="10" rx="2" fill="#e09a4e" />
        <rect x="110" y="315" width="12" height="10" rx="2" fill="#e09a4e" />
        <rect x="126" y="315" width="16" height="10" rx="2" fill="#1ec973" />
        <rect x="46" y="329" width="16" height="11" rx="2" fill="#e09a4e" />
        <rect x="66" y="329" width="13" height="11" rx="2" fill="#f2d29b" />
        <rect x="83" y="329" width="13" height="11" rx="2" fill="#f2d29b" />
        <rect x="100" y="329" width="13" height="11" rx="2" fill="#f2d29b" />
        <rect x="117" y="329" width="25" height="11" rx="2" fill="#b268f0" />
        <rect x="46" y="344" width="19" height="11" rx="2" fill="#1ec973" />
        <rect x="69" y="344" width="48" height="11" rx="2" fill="url(#crownMetal)" />
        <rect x="121" y="344" width="21" height="11" rx="2" fill="#e04850" />
        <text
          x="94"
          y="366"
          text-anchor="middle"
          fill="#f2d29b"
          font-family="IBM Plex Mono, monospace"
          font-size="8"
          letter-spacing="1.5"
        >
          87-KEY SCEPTER
        </text>
      </g>
    </g>
  </svg>
</template>
