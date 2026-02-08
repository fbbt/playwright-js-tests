const { test, expect } = require('@playwright/test');

test('check title of webdriver.io', async ({ page }) => {
  await page.goto('https://webdriver.io/');
  await expect(page).toHaveTitle('WebdriverIO · Next-gen browser and mobile automation test framework for Node.js | WebdriverIO');
});



test('open web only', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/');
  await expect(page).toHaveTitle('The Internet');
});



test('some kind of addvalue test', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');
  await page.fill('#username', 'hello');
  await page.locator('#username').pressSequentially('123');
  await expect(page.locator('#username')).toHaveValue('hello123');
});


test('input log pass and clic', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');
  await page.fill('#username', 'tomsmith');
  await page.fill('#password', 'SuperSecretPassword!');
  await page.click('button[type="submit"]');
  await expect(page.locator('.flash.success')).toHaveText(/You logged into a secure area!/);
});



test('dont know why need location test', async ({ page }) => {
  await page.goto('https://dou.ua');
  const locate = await page.locator('#txtGlobalSearch');
  const box = await locate.boundingBox();
  console.log(box)
});

