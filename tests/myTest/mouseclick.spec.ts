import{test, expect, Browser, Page, Locator} from '@playwright/test'
import { webkit, chromium, firefox } from 'playwright'
test('move to element', async()=>{
     const browser:Browser = await chromium.launch({headless: false, channel: 'chrome'});
     const page:Page= await browser.newPage();
     //await page.goto("https://www.spicejet.com/");
     //await page.getByText('Add-ons').first().hover();
     //await page.getByText('Extra Seat').first().click();

     await page.goto("https://www.visionias.in//");
     await page.getByText('Classroom').first().hover();
     await page.getByText('Mains Edge 45').first().click();
   





     await page.waitForTimeout(15000);

});