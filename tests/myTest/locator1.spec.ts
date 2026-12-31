import{test, expect, Browser, Page, Locator} from '@playwright/test'
import { webkit, chromium, firefox } from 'playwright'
test('locator test', async()=>{
     const browser:Browser = await chromium.launch({headless: false, channel: 'chrome'});
     const page:Page= await browser.newPage();
     await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");
      
    //create a web element(locator) + perform actions on it (click, fill)
    const firstname:Locator= page.locator('id=input-firstname');
    const lastname:Locator= page.locator('id=input-lastname');
    await firstname.fill("Naveen");
    await lastname.fill("Automation Labs");

    //class name
    const logo:Locator= page.locator('.img-responsive');
    const logoexist= await logo.isEnabled();
    console.log(logoexist);

    //text name
    const header:Locator= page.locator('text= Register Account');
    const headerexist= await header.isEnabled();
    console.log(headerexist);

    const continuebtn:Locator= page.locator('text= Continue');
    const continuebtnexist= await header.isEnabled();
    console.log(continuebtnexist);

    const forgotpswd:Locator= page.locator('text= Forgotten Password');
    const forgotpswdexist= await header.isEnabled();
    console.log(forgotpswdexist);

    //css
    const email:Locator= page.locator('input#input-email');
    const tele:Locator= page.locator('css=input[name= "telephone"]'); //you can either right css= or not playright will understand
    const privacycheckbox:Locator= page.locator('input[name= "agree"]');

    await email.fill("naveen@gmail.com");
    await tele.fill("4567812345");
    await privacycheckbox.click();

    //xpath
    const password:Locator= page.locator('//input[@id="input-password"]');
    const search:Locator= page.locator('xpath=//input[@name="search" and @type="text"]'); //you can either right xpath= or not playright will understand
    
    await password.fill("naveen45");
    await search.fill("macbook");





    await new Promise(() => {});//prevents your script from exiting

});