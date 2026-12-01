<script setup lang="ts">
import { UTypography } from '@uilo/kit-typography';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">色调</h3>
      <UTypography tone="primary">主要文本</UTypography>
      <UTypography tone="secondary">次要文本</UTypography>
      <UTypography tone="muted">弱化文本</UTypography>
      <UTypography tone="brand">品牌强调</UTypography>
      <UTypography tone="success">成功状态</UTypography>
      <UTypography tone="warning">警告状态</UTypography>
      <UTypography tone="danger">错误状态</UTypography>
      <div class="inverse">
        <UTypography tone="inverse">反色文本</UTypography>
      </div>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">字重与语义标签</h3>
      <UTypography weight="regular">常规字重</UTypography>
      <UTypography weight="medium">中等字重</UTypography>
      <UTypography weight="semibold">半粗字重</UTypography>
      <UTypography as="strong">strong 语义强调</UTypography>
      <UTypography as="em">em 语义斜体</UTypography>
      <UTypography as="small">small 语义小字</UTypography>
      <UTypography as="blockquote">blockquote 引用内容</UTypography>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">截断与对齐</h3>
      <UTypography truncate>
        单行截断：这段文字足够长，用来演示超出容器宽度时自动显示省略号而不是换行。
      </UTypography>
      <UTypography :clamp="2">
        多行截断：这段文字会在两行之后停止显示，并自动添加省略号。适合卡片摘要、列表描述等需要限制高度的场景。
      </UTypography>
      <UTypography align="center">居中对齐</UTypography>
      <UTypography align="end">末尾对齐</UTypography>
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

.inverse {
  padding: var(--uilo-space-2);
  background: var(--uilo-color-neutral-900);
  border-radius: var(--uilo-radius-sm);
}
</style>
