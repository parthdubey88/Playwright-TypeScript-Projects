import {test, expect, Browser, Page, Locator } from '@playwright/test';

test.describe('Google Search Tests', () => {
    
    
    test('Homepage should load successfully @smoke', async({page}) => {
        await page.goto("https://www.google.com/?zx=1796270773366");
        await expect(page).toHaveTitle(/Google/);
    });


    test('Search Box should be visible @regression', async({page}) => {
        await page.goto("https://www.google.com/?zx=1796270773366");
        const searchbox= page.locator('textarea[name="q"]');
        await expect(searchbox).toBeVisible();
    });


    test('Should show results after searching a keyword @smoke', async({page}) => {
        await page.goto("https://www.google.com/?zx=1796270773366");
        const searchbox= page.locator('textarea[name="q"]');
        await searchbox.fill('Playwright');
        await searchbox.press('Enter');
    });




});






