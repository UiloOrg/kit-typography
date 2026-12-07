<script setup lang="ts">
import { UTypography } from '@uilo/kit-typography';
</script>

<template>
  <div class="gallery-demo">
    <UTypography variant="h3" as="p">Section title</UTypography>
    <UTypography variant="body">Body copy explains this section.</UTypography>
    <UTypography variant="caption" tone="muted">Updated just now</UTypography>
  </div>
</template>

<style scoped>
.gallery-demo {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-1);
  width: calc(180 * var(--uilo-unit));
  padding: var(--uilo-space-3);
  background: var(--uilo-color-bg-surface);
  border-radius: var(--uilo-radius-lg);
  box-shadow: var(--uilo-shadow-sm);
}
</style>
