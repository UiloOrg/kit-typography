<script setup lang="ts">
import { UTypography } from '@uilo/kit-typography';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Tone</h3>
      <UTypography tone="primary">Primary text</UTypography>
      <UTypography tone="secondary">Secondary text</UTypography>
      <UTypography tone="muted">Muted text</UTypography>
      <UTypography tone="brand">Brand emphasis</UTypography>
      <UTypography tone="success">Success state</UTypography>
      <UTypography tone="warning">Warning state</UTypography>
      <UTypography tone="danger">Danger state</UTypography>
      <div class="inverse">
        <UTypography tone="inverse">Inverse text</UTypography>
      </div>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Weight and semantic tags</h3>
      <UTypography weight="regular">Regular weight</UTypography>
      <UTypography weight="medium">Medium weight</UTypography>
      <UTypography weight="semibold">Semibold weight</UTypography>
      <UTypography as="strong">strong semantic emphasis</UTypography>
      <UTypography as="em">em semantic emphasis</UTypography>
      <UTypography as="small">small semantic text</UTypography>
      <UTypography as="blockquote">blockquote citation</UTypography>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Truncation and alignment</h3>
      <UTypography truncate>
        Single-line truncation: this text is long enough to show an ellipsis instead of wrapping
        when it exceeds the container width.
      </UTypography>
      <UTypography :clamp="2">
        Multi-line truncation: this text stops after two lines and adds an ellipsis. It suits card
        summaries and list descriptions that need a fixed height.
      </UTypography>
      <UTypography align="center">Centered</UTypography>
      <UTypography align="end">End aligned</UTypography>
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
