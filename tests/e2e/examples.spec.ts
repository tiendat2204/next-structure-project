import { expect, test } from '@playwright/test'

test('lists examples and creates one', async ({ page }) => {
  await page.goto('/examples')
  await expect(page.getByRole('cell', { name: 'Set up the project' })).toBeVisible()

  await page.getByLabel('Title').fill('Written by Playwright')
  await page.getByRole('button', { name: 'Add example' }).click()

  await expect(page.getByRole('cell', { name: 'Written by Playwright' })).toBeVisible()
})
