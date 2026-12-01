<script setup lang="ts">
import { UTypography } from '@uilo/kit-typography';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Heading scale</h3>
      <UTypography variant="display" as="h1"
        >Build a quiet, trustworthy desktop experience</UTypography
      >
      <UTypography variant="h1" as="h2">Page title</UTypography>
      <UTypography variant="h2" as="h3">Section title</UTypography>
      <UTypography variant="h3" as="h4">Subsection title</UTypography>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Body and code</h3>
      <UTypography>
        Body text uses a 13px size and 1.5 line height for compact desktop reading. Keep long lines
        between 60 and 80 characters.
      </UTypography>
      <UTypography variant="caption">Captions use a smaller size and a secondary tone.</UTypography>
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
