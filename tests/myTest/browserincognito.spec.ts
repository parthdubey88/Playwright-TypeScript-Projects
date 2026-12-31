import { test, expect, Browser, BrowserContext, Page } from '@playwright/test';
import { chromium, firefox, webkit } from 'playwright';

test('Open browsers in private sessions', async () => {

    // CHROME
    const chromeBrowser: Browser = await chromium.launch({
        headless: false,
        channel: 'chrome',
        args: ['--incognito']
    });

    const chromeContext: BrowserContext = await chromeBrowser.newContext();
    const chromePage: Page = await chromeContext.newPage();

    await chromePage.goto('https://www.google.com');


    // FIREFOX
    const firefoxBrowser: Browser = await firefox.launch({
        headless: false,
        args: ['-private-window']
    });

    const firefoxContext: BrowserContext = await firefoxBrowser.newContext();
    const firefoxPage: Page = await firefoxContext.newPage();

    await firefoxPage.goto('https://www.google.com');


    // WEBKIT
    const webkitBrowser: Browser = await webkit.launch({
        headless: false
    });

    const webkitContext: BrowserContext = await webkitBrowser.newContext();
    const webkitPage: Page = await webkitContext.newPage();

    await webkitPage.goto('https://www.google.com');

 await new Promise(() => {});//prevents your script from exiting


});