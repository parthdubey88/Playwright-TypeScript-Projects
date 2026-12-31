import {test, expect, Browser, Page, Locator} from '@playwright/test'
import {webkit, chromium, firefox} from 'playwright'

test('Type Characters Sequentially', async()=>{
    const browser: Browser = await chromium.launch({headless: false, channel: 'chrome'});
    const page: Page = await browser.newPage();

    await page.goto("https://www.flipkart.com/");
    await page.locator('.b3wTlE').click();

    const searchBox = page.locator('input[name="q"]').first();

    await searchBox.click();
   await searchBox.pressSequentially('macbook', {delay: 100});

    await page.waitForTimeout(10000);
});