<script setup lang="ts">
import { profileMeta } from '../data/content'
</script>

<template>
  <footer>
    <div class="stripes" aria-hidden="true"><i></i><i></i><i></i></div>
    <div class="id">
      <span>全网 ID</span>
      <a :href="profileMeta.githubUrl" target="_blank" rel="noopener">{{ profileMeta.handle }}</a>
      <span>·</span>
      <a :href="profileMeta.githubUrl" target="_blank" rel="noopener">github.com/shiptux</a>
    </div>
    <p class="fine">
      本页由朋友们制作，纯属玩笑，不是任何官方任命。赞比亚的酋长制度以当地传统和实际承认为准，页面上的「荣誉酋长」只是我们给他起的外号。
    </p>
    <p class="fine">
      仓库数量、关注者、签名与常驻地等信息取自 GitHub 公开页面，核对时间 {{ profileMeta.verifiedDate }}。
    </p>
  </footer>
</template>
