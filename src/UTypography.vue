<script lang="ts">
/** 排版语义变体。
 * @en Typography variant. */
export type TypographyVariant = 'display' | 'h1' | 'h2' | 'h3' | 'body' | 'caption' | 'code';

/** 文本色调。
 * @en Text tone. */
export type TypographyTone =
  'primary' | 'secondary' | 'muted' | 'inverse' | 'brand' | 'success' | 'warning' | 'danger';

/** 字重。
 * @en Font weight. */
export type TypographyWeight = 'regular' | 'medium' | 'semibold';

/** 文本对齐。
 * @en Text alignment. */
export type TypographyAlign = 'start' | 'center' | 'end';

/** 允许渲染的语义标签。
 * @en Allowed semantic tag. */
export type TypographyTag =
  | 'p'
  | 'span'
  | 'div'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h6'
  | 'strong'
  | 'em'
  | 'small'
  | 'code'
  | 'pre'
  | 'blockquote';

/** 排版属性。
 * @en Typography props. */
export interface Props {
  /**
   * 渲染的语义标签。
   * @default 'p'
   * @en Semantic tag to render.
   */
  as?: TypographyTag;
  /**
   * 字号与行高变体。
   * @default 'body'
   * @en Size and line-height variant.
   */
  variant?: TypographyVariant;
  /**
   * 文本色调。
   * @default 'primary'
   * @en Text tone.
   */
  tone?: TypographyTone;
  /** 字重；默认随变体推导。
   * @en Font weight; derived from the variant by default. */
  weight?: TypographyWeight;
  /**
   * 单行截断并显示省略号。
   * @default false
   * @en Truncate to a single line with an ellipsis.
   */
  truncate?: boolean;
  /**
   * 多行截断行数；0 表示不截断。
   * @default 0
   * @en Maximum lines before truncating; 0 disables clamping.
   */
  clamp?: number;
  /**
   * 文本对齐。
   * @default 'start'
   * @en Text alignment.
   */
  align?: TypographyAlign;
}

/** 排版插槽。
 * @en Typography slots. */
export interface Slots {
  /** 文本内容。
   * @en Text content. */
  default: () => unknown;
}
</script>

<script setup lang="ts">
import { useComponentProps } from '@uilo/kit-config';
import { computed } from 'vue';

const rawProps = withDefaults(defineProps<Props>(), {
  as: 'p',
  variant: 'body',
  tone: 'primary',
  truncate: false,
  clamp: 0,
  align: 'start',
});
const props = useComponentProps('UTypography', rawProps);
defineSlots<Slots>();

const clampStyle = computed(() => {
  if (props.truncate || props.clamp <= 0) return undefined;
  return {
    display: '-webkit-box',
    '-webkit-box-orient': 'vertical',
    '-webkit-line-clamp': String(props.clamp),
    overflow: 'hidden',
  };
});
</script>

<template>
  <component
    :is="as"
    class="u-typography"
    :class="[
      `u-typography--${variant}`,
      `u-typography--tone-${tone}`,
      `u-typography--align-${align}`,
      {
        'is-truncate': truncate,
        'is-clamped': !truncate && clamp > 0,
      },
      weight ? `u-typography--weight-${weight}` : undefined,
    ]"
    :style="clampStyle"
  >
    <slot />
  </component>
</template>

<style scoped>
.u-typography {
  margin: 0;
  font-family: var(--uilo-font-sans);
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-13);
  line-height: var(--uilo-line-height-normal);
  font-weight: var(--uilo-font-weight-regular);
}

.u-typography--display {
  font-size: var(--uilo-font-size-32);
  line-height: var(--uilo-line-height-tight);
  font-weight: var(--uilo-font-weight-semibold);
  letter-spacing: var(--uilo-letter-spacing-tight);
}

.u-typography--h1 {
  font-size: var(--uilo-font-size-24);
  line-height: var(--uilo-line-height-tight);
  font-weight: var(--uilo-font-weight-semibold);
  letter-spacing: var(--uilo-letter-spacing-tight);
}

.u-typography--h2 {
  font-size: var(--uilo-font-size-20);
  line-height: var(--uilo-line-height-snug);
  font-weight: var(--uilo-font-weight-semibold);
}

.u-typography--h3 {
  font-size: var(--uilo-font-size-16);
  line-height: var(--uilo-line-height-snug);
  font-weight: var(--uilo-font-weight-medium);
}

.u-typography--body {
  font-size: var(--uilo-font-size-13);
  line-height: var(--uilo-line-height-normal);
}

.u-typography--caption {
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-normal);
}

.u-typography--code {
  padding: 0 var(--uilo-space-1);
  font-family: var(--uilo-font-mono);
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-normal);
  background: var(--uilo-color-code-bg);
  border-radius: var(--uilo-radius-xs);
}

.u-typography--weight-regular {
  font-weight: var(--uilo-font-weight-regular);
}

.u-typography--weight-medium {
  font-weight: var(--uilo-font-weight-medium);
}

.u-typography--weight-semibold {
  font-weight: var(--uilo-font-weight-semibold);
}

.u-typography--tone-primary {
  color: var(--uilo-color-text-primary);
}

.u-typography--tone-secondary {
  color: var(--uilo-color-text-secondary);
}

.u-typography--tone-muted {
  color: var(--uilo-color-text-muted);
}

.u-typography--tone-inverse {
  color: var(--uilo-color-text-inverse);
}

.u-typography--tone-brand {
  color: var(--uilo-color-action-primary);
}

.u-typography--tone-success {
  color: var(--uilo-color-state-success);
}

.u-typography--tone-warning {
  color: var(--uilo-color-state-warning);
}

.u-typography--tone-danger {
  color: var(--uilo-color-state-danger);
}

.u-typography--align-start {
  text-align: start;
}

.u-typography--align-center {
  text-align: center;
}

.u-typography--align-end {
  text-align: end;
}

.u-typography.is-truncate {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.u-typography.is-clamped {
  word-break: break-word;
}
</style>
