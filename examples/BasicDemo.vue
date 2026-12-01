<script setup lang="ts">
import { UTypography } from '@uilo/kit-typography';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">标题层级</h3>
      <UTypography variant="display" as="h1">构建安静、可信的桌面体验</UTypography>
      <UTypography variant="h1" as="h2">页面标题</UTypography>
      <UTypography variant="h2" as="h3">区块标题</UTypography>
      <UTypography variant="h3" as="h4">小节标题</UTypography>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">正文与代码</h3>
      <UTypography>
        正文使用 13px 字号与 1.5 行高，适合桌面端紧凑阅读。长文本保持每行 60 到 80 个字符。
      </UTypography>
      <UTypography variant="caption">说明文字使用更小的字号与次要色调。</UTypography>
      <UTypography variant="code">pnpm add @uilo/kit-typography</UTypography>
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-4);
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
