<script setup lang="ts">
import { profileMeta } from '../data/content'
</script>

<template>
  <section class="hero">
    <div>
      <p class="eyebrow rise">全网唯一 ID · {{ profileMeta.handle }}</p>
      <h1 class="name rise d2"><span class="only-chief">李酋长</span><span class="only-minister">李部长</span></h1>
      <p class="latin rise d2">
        <span class="only-chief">Chief Li · Copperbelt, Zambia</span>
        <span class="only-minister">Minister Li · Outranking Vice Ministers Since Day One</span>
      </p>
      <p class="lede rise d3 only-chief">
        <strong>李部长要去赞比亚了。</strong>行李：键盘、FlagOS 文档、一份 DynamoRIO
        移植笔记。头衔：从「李处长」到「李部长」，再到「李酋长」——前两个是朋友叫的，最后一个是飞过去领的。
      </p>
      <p class="lede rise d3 only-minister">
        <strong>升迁之前的他，是李部长。</strong>写 FlagOS 治理文档、把 DynamoRIO 往 RISC-V 上搬、盯 FlagTree 和
        FlagGems 的进展。部长是朋友叫的，工资没涨。
      </p>

      <div class="chips rise d4">
        <span class="chip"
          ><b>常驻地</b><span>{{ profileMeta.location }}</span></span
        >
        <span class="chip"
          ><b>另一个常驻地</b><span>{{ profileMeta.azerothRole }}</span></span
        >
        <span class="chip"
          ><b>公开仓库</b><span>{{ profileMeta.publicRepos }}</span></span
        >
        <span class="chip"
          ><b>关注者</b><span>{{ profileMeta.followers }}</span></span
        >
        <span class="chip"
          ><b>关注中</b><span>{{ profileMeta.following }}</span></span
        >
      </div>

      <div class="actions rise d4">
        <a class="btn primary" href="#coronation">观看登基大典</a>
        <a class="btn ghost" href="#deed">读任命状</a>
        <a class="btn ghost" :href="profileMeta.githubUrl" target="_blank" rel="noopener">GitHub 主页 ↗</a>
      </div>
    </div>

    <figure class="portrait rise d3">
      <span class="corner">ZAMBIA · 2026</span>
      <picture>
        <source srcset="/assets/li-chief.webp" type="image/webp" />
        <img
          src="/assets/li-chief.jpg"
          alt="李部长戴墨镜的照片"
          width="460"
          height="460"
          fetchpriority="high"
          decoding="async"
        />
      </picture>
      <figcaption>
        <span>档案照 · 摄于升迁之前</span><span>{{ profileMeta.handle }}</span>
      </figcaption>
    </figure>
  </section>
</template>
