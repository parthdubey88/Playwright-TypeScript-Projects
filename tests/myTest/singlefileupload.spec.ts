import {test, expect, Browser, Page, Locator} from '@playwright/test'
import {webkit, chromium, firefox} from 'playwright'
import { text } from 'stream/consumers';

test('Single File Upload', async()=>{
    const browser: Browser = await chromium.launch({headless: false, channel: 'chrome'});
    const page: Page = await browser.newPage();

    //single file
    await page.goto("https://cgi-lib.berkeley.edu/ex/fup.html");
    //await page.locator("input[name= 'upfile']").setInputFiles("C:/Users/parth/OneDrive/Documents/Convince GG to join us.docx");

    //await page.waitForTimeout(4000);
    //deselect the files
     //await page.locator("input[name= 'upfile']").setInputFiles([]);

    //upload file from buffer memory
    await page.locator("input[name= 'upfile']").setInputFiles({
        name: 'naveen_resume.txt',
        mimeType: 'text/plain',
        buffer: Buffer.from('this is naveen resume')

    });







    await page.waitForTimeout(5000);


});