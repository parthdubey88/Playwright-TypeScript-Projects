import {test, expect, Browser, Page, Locator} from '@playwright/test'
import {webkit, chromium, firefox} from 'playwright'

test('Focus Element Test', async()=>{
    const browser: Browser = await chromium.launch({headless: false, channel: 'chrome'});
    const page: Page = await browser.newPage();

    await page.goto("https://orangehrm.com/30-day-free-trial");
    await page.getByText("Allow all").focus();
    await page.getByText("Allow all").click();

    const fullname= await page.locator("#Form_getForm_Name");
    await fullname.focus();
    await fullname.fill("Testing Automation");
    
    await page.waitForTimeout(10000);



});








