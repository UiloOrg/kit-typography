import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import UTypography from '../src/UTypography.vue';

describe('UTypography', () => {
  it('默认渲染段落、正文变体与主要色调', () => {
    const wrapper = mount(UTypography, { slots: { default: () => '正文' } });
    expect(wrapper.element.tagName).toBe('P');
    expect(wrapper.text()).toBe('正文');
    expect(wrapper.classes()).toContain('u-typography--body');
    expect(wrapper.classes()).toContain('u-typography--tone-primary');
    expect(wrapper.classes()).toContain('u-typography--align-start');
  });

  it('支持语义标签与标题变体', () => {
    const wrapper = mount(UTypography, { props: { as: 'h2', variant: 'h1' } });
    expect(wrapper.element.tagName).toBe('H2');
    expect(wrapper.classes()).toContain('u-typography--h1');
  });

  it('支持全部色调与对齐', () => {
    for (const tone of ['secondary', 'muted', 'inverse', 'brand', 'success', 'warning', 'danger']) {
      const wrapper = mount(UTypography, { props: { tone: tone as never } });
      expect(wrapper.classes()).toContain(`u-typography--tone-${tone}`);
    }
    const aligned = mount(UTypography, { props: { align: 'center' } });
    expect(aligned.classes()).toContain('u-typography--align-center');
  });

  it('显式字重覆盖变体默认值', () => {
    expect(
      mount(UTypography)
        .classes()
        .some((name) => name.includes('weight')),
    ).toBe(false);
    expect(mount(UTypography, { props: { weight: 'semibold' } }).classes()).toContain(
      'u-typography--weight-semibold',
    );
  });

  it('单行截断添加类名', () => {
    const wrapper = mount(UTypography, { props: { truncate: true } });
    expect(wrapper.classes()).toContain('is-truncate');
    expect(wrapper.classes()).not.toContain('is-clamped');
  });

  it('多行截断写入行数样式', () => {
    const wrapper = mount(UTypography, { props: { clamp: 2 } });
    expect(wrapper.classes()).toContain('is-clamped');
    expect(wrapper.attributes('style')).toContain('-webkit-line-clamp: 2');
  });

  it('clamp 为 0 时不截断', () => {
    const wrapper = mount(UTypography);
    expect(wrapper.classes()).not.toContain('is-clamped');
    expect(wrapper.attributes('style')).toBeUndefined();
  });
});
