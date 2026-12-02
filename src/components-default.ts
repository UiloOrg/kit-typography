import type { Props as UTypographyProps, Slots as UTypographySlots } from './UTypography.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UTypography?: UiloComponentDefault<UTypographyProps, object, UTypographySlots>;
  }
}
