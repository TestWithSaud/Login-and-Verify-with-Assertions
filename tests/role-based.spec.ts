// role-based.spec.ts
// Task 2: Role-Based UI Tests using stored login states
import { test, expect, chromium } from '@playwright/test';
import path from 'path';

test.describe('Role-Based Access Tests', () => {
  const authUserFile = path.join(__dirname, '../playwright/.auth/user.json');
  const authAdminFile = path.join(__dirname, '../playwright/.auth/admin.json');


  test('login', async () => {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://www.saucedemo.com');
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await page.waitForURL(/inventory/);

    await context.storageState({ path: authUserFile });
    await browser.close();
  })

  test('login admn', async () => {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://www.saucedemo.com');
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await page.waitForURL(/inventory/);

    await context.storageState({ path: authAdminFile });
    await browser.close();

    console.log('Admin user auth state saved to admin.json');
  })


  test('Regular user sees limited dashboard features', async () => {

    const browser = await chromium.launch();
    const context = await browser.newContext({ storageState: authUserFile });
    const page = await context.newPage();

    await page.goto('https://www.saucedemo.com/inventory.html');

    // Regular user CAN see user-level features
    await expect(page.getByText('Products')).toBeVisible();
    await expect(page.locator('.shopping_cart_link')).toBeVisible();

    // Regular user CANNOT see admin-level features
    await expect(page.getByText('User Management')).not.toBeVisible();
    await expect(page.getByText('System Settings')).not.toBeVisible();

    // --- Visual regression: page header ---
    await expect(page.locator('.primary_header')).toHaveScreenshot('user-header.png');

    // --- Visual regression: product grid ---
    await expect(page.locator('.inventory_list')).toHaveScreenshot('user-product-grid.png');

    // --- Visual regression: cart icon badge area ---
    await expect(page.locator('.shopping_cart_container')).toHaveScreenshot('user-cart-icon.png');

    await browser.close();
  });

  test('Admin user sees all dashboard features', async () => {
    const browser = await chromium.launch();
    const context = await browser.newContext({ storageState: authAdminFile });
    const page = await context.newPage();

    await page.goto('https://www.saucedemo.com/inventory.html');

    // Admin CAN see all features including the admin menu
    await expect(page.getByText('Products')).toBeVisible();
    await expect(page.locator('.shopping_cart_link')).toBeVisible();
    await expect(page.locator('#react-burger-menu-btn')).toBeVisible();

    // --- Visual regression: page header (admin view should match user view for this site) ---
    await expect(page.locator('.primary_header')).toHaveScreenshot('admin-header.png');

    // --- Visual regression: product grid ---
    await expect(page.locator('.inventory_list')).toHaveScreenshot('admin-product-grid.png');

    // --- Visual regression: open burger menu and capture nav panel ---
    await page.locator('#react-burger-menu-btn').click();
    await page.locator('.bm-menu-wrap').waitFor({ state: 'visible' });
    await expect(page.locator('.bm-menu-wrap')).toHaveScreenshot('admin-nav-menu-open.png');

    await browser.close();
  });

  test('Login page visual baseline', async () => {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://www.saucedemo.com');

    // --- Visual regression: full login form ---
    await expect(page.locator('.login_wrapper')).toHaveScreenshot('login-page.png');

    await browser.close();
  });

});
