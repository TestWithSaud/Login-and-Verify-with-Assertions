// login-admin.ts
// Task 1: Log in as Admin User and save auth state to admin.json
import { chromium } from '@playwright/test';

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto('https://www.saucedemo.com');
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
  await page.waitForURL(/inventory/);

  await context.storageState({ path: 'admin.json' });
  await browser.close();

  console.log('Admin user auth state saved to admin.json');
})();
