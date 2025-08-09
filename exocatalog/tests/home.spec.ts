import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('home loads, search works, a11y passes basic checks', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'ExoCatalog' })).toBeVisible();

  const search = page.getByRole('search');
  await search.getByRole('textbox').fill('Kepler');
  await search.getByRole('button', { name: 'Search' }).click();

  await expect(page.getByText('results')).toBeVisible({ timeout: 15000 });

  const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
  expect(accessibilityScanResults.violations).toEqual([]);
});