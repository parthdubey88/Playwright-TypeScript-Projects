import{test, expect, Browser, Page, Locator} from '@playwright/test'
import { webkit, chromium, firefox } from 'playwright'
test('locator test', async()=>{
     const browser:Browser = await chromium.launch({headless: false, channel: 'chrome'});
     const page:Page= await browser.newPage();
     await page.goto("https://orangehrm.com/30-day-free-trial");
     
     //await page.locator('form#Form_getForm>>#Form_getForm_Name').fill('Naveen');
     
     //await page.locator('form#Form_getForm >> text= Start My Free Trial').click();

     //const form= page.locator('form#Form_getForm');
     //const startmyfreetrial= page.getByRole('button', {name:'Start My Free Trial'});
     //await form.locator(startmyfreetrial).click();

     
     await page.locator('form#Form_getForm').locator('#Form_getForm_Name').fill('Naveen');
     await page.locator('form#Form_getForm').getByRole('button', {name:'Start My Free Trial'}).click();
     
     



     await page.waitForTimeout(3000);
});