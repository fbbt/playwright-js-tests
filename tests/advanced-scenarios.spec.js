const { test, expect } = require('@playwright/test');

test('check web title the-internet.herokuapp', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/');
  await expect(page).toHaveTitle('The Internet');
});


test('check Inpust to test value', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/inputs');
    await page.fill('input', '1245');
    await expect(page.locator('input')).toHaveValue('1245');
});

test('add remove elements', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/add_remove_elements/');
    await page.click('button[onclick="addElement()"]');
    await expect(page.locator('.added-manually')).toBeVisible();
});


test('valid login and password', async ({ browser }) => {
    const context = await browser.newContext({
        httpCredentials: {
            username: 'admin',
            password: 'admin',
        },
    });
    const page = await context.newPage();
    await page.goto('https://the-internet.herokuapp.com/basic_auth');
    await expect(page.locator('div.example p')).toHaveText('Congratulations! You must have the proper credentials.');
});


test('should return 401 for invalid basic auth credentials', async ({ browser }) => {
    const context = await browser.newContext({
        httpCredentials: {
            username: 'admin',
            password: 'nimda',
        },
    });
    const page = await context.newPage();
    const response = await page.goto('https://the-internet.herokuapp.com/basic_auth');
    expect(response).not.toBeNull();
    expect(response.status()).toBe(401);
    await context.close();
});