// login-user.ts
// Task 1: Log in as Regular User and save auth state to user.json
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

  await context.storageState({ path: 'user.json' });
  await browser.close();

  console.log('Regular user auth state saved to user.json');
})();
