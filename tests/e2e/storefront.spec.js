import { test, expect } from '@playwright/test';

const BASE = 'http://localhost:8080';

test('Homepage renders dual shopping experience', async ({ page }) => {
  await page.goto(BASE);
  await expect(page.locator('h1')).toContainText('Crafted to Your Exact Measure');
  await expect(page.locator('a[href*="/custom-tailoring/"]').first()).toBeVisible();
  await expect(page.locator('a[href*="/shop/"]').first()).toBeVisible();
});

test('Custom Tailoring Configurator calculates price and adds to bag', async ({ page }) => {
  await page.goto(`${BASE}/custom-tailoring/`);
  await expect(page.locator('#bte-configurator')).toBeVisible();
  await page.fill('#bte_mono_text', 'A.S');
  await expect(page.locator('#bte-total-price')).not.toHaveText('₹0');
  await page.click('#bte-add-to-bag');
  await expect(page.locator('#bte-status')).toContainText('added to your bag', { timeout: 10000 });
});

test('Ready-made Shop page displays products', async ({ page }) => {
  await page.goto(`${BASE}/shop/`);
  await expect(page.locator('.woocommerce-products-header, ul.products')).toBeVisible();
});

test('WP Admin Tailoring Studio is accessible', async ({ page }) => {
  await page.goto(`${BASE}/wp-login.php`);
  await page.fill('#user_login', 'admin');
  await page.fill('#user_pass', 'BespokeAdmin!2026');
  await page.click('#wp-submit');
  await page.waitForURL('**/wp-admin/**');
  await page.goto(`${BASE}/wp-admin/admin.php?page=bte-studio`);
  await expect(page.locator('h1')).toContainText('Tailoring Studio');
});
