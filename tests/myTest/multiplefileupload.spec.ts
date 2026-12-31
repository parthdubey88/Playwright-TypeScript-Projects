import {test, expect, Browser, Page, Locator} from '@playwright/test'
import {webkit, chromium, firefox} from 'playwright'
import path from 'path';

test(' File Upload', async()=>{
    const browser: Browser = await chromium.launch({headless: false, channel: 'chrome'});
    const page: Page = await browser.newPage();

    //multiple file
    await page.goto("https://davidwalsh.name/demo/multiple-file-upload.php");
    await page.locator("input[name= 'filesToUpload']").setInputFiles([path.join("C:/Users/parth/OneDrive/Documents/Convince GG to join us.docx"),
                                                                     path.join("C:/Users/parth/Downloads/Millet Based Cheesepuffs.pdf"),
                                                                     path.join("C:/Users/parth/OneDrive/Pictures/20250924_OHR.BearLodge_EN-IN2528556725_UHD_bing.jpg")]
);
await page.waitForTimeout(4000);
//deselect the files
await page.locator("input[name= 'filesToUpload']").setInputFiles([]);






await page.waitForTimeout(5000);


});