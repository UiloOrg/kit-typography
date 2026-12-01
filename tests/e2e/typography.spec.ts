import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('typography：层级与截断渲染', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);
  await captureStep(page, testInfo, '01-entry');

  await page.locator('.is-clamped').scrollIntoViewIfNeeded();
  await expect(page.locator('.is-truncate')).toBeVisible();
  await captureStep(page, testInfo, '02-truncation');

  expect(errors).toEqual([]);
});
