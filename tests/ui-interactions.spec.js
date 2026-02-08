const { test, expect } = require('@playwright/test');

test('is input is anabled', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/dynamic_controls');
    const input = page.locator('#input-example input');
    await expect(input).toBeDisabled();
    await page.click('#input-example button');
    await expect(input).toBeEnabled();
}   );

test('to be focused', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/inputs');
    const input = page.locator('input');
    await input.click();    
    await expect(input).toBeFocused();
    await input.fill('123');
    await expect(input).toHaveValue('123');

}   );


test('infinite scroll', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/infinite_scroll');
    const scrollPage = page.locator('.jscroll-added');
    const initialParagraphs = await scrollPage.count();
    await page.mouse.wheel(0, 2000);
    await expect.poll(async () => {
        return await scrollPage.count();
    }).toBeGreaterThan(initialParagraphs);
}   );


test('screenshot full page', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');
    await page.screenshot({ 
        path: 'screenshots/homepage.png', 
        fullPage: true });
}   );

test('screenshot element', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');
    const element = page.locator('h1');
    await element.screenshot({ path: 'screenshots/element-screenshot.png' });
}   );