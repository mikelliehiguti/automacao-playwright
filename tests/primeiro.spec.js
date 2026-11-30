import { test, expect } from '@playwright/test';

test('a página do Playwright abre com o título certo', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
});

test('mostra o título da aba no terminal', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  const titulo = await page.title();
  console.log("o título da aba é:", titulo);

  await expect(page).toHaveTitle(/Playwright/);
});