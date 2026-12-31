import{test, expect, Browser, Page, Locator} from '@playwright/test'
import { webkit, chromium, firefox } from 'playwright'
test('Select based Dropdown Test', async()=>{
     const browser:Browser = await chromium.launch({headless: false, channel: 'chrome'});
     const page:Page= await browser.newPage();
     await page.goto("https://www.magupdate.co.uk/magazine-subscription/PTET");
     const CountrydDropDown = 'select#Contact_CountryCode';

     //await page.selectOption(CountrydDropDown, {value: 'AD'});
     //await page.selectOption(CountrydDropDown, {label: 'Australia'});
     //await page.selectOption(CountrydDropDown, {index: 20});

     //select#Contact_CountryCode > option
     const allOptions= await page.$$(CountrydDropDown + '> option');
     console.log(allOptions.length);
     
     for(const e of allOptions) {
        const text= await e.textContent();
        console.log(text);
        if(text === 'India') {
         await page.selectOption(CountrydDropDown, {label: 'India'});   
         break;

        }


     }



     await page.waitForTimeout(15000);







});