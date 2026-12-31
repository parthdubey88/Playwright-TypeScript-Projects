import{test, expect, Browser, Page, Locator} from '@playwright/test'
import { webkit, chromium, firefox } from 'playwright'
test('login test', async()=>{
     const browser:Browser = await chromium.launch({headless: false, channel: 'chrome'});
     const page:Page= await browser.newPage();
     await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/login");
     const emailId:Locator = await page.locator('#input-email');
     const password:Locator= await page.locator('#input-password');
     const loginbutton:Locator= await page.locator("[value='Login']");
     await emailId.fill("rambahadur65@gmail.com");
     await password.fill("Ravan@65");
     await loginbutton.click();

     const title = await page.title();
     console.log("home page title: ", title)

     await page.screenshot({path: 'homepage.png'});
     expect(title).toEqual('My Account');
     await browser.close();
});    