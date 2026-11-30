/*
Actions performed for login page
1.Loding url
2. Enter credentials
3. click login button */
/// <reference types="node" /> 
import { chromium } from "@playwright/test";
export class loginPage {
    lppage; //global property/ variable
    constructor(lpage) {
        this.lppage = lpage;
    }
    async loadUrl(url) {
        await this.lppage.goto(url);
    }
    async enterCredentials(userName, password) {
        await this.lppage.locator('#username').fill(userName);
        await this.lppage.locator('#password').fill(password);
    }
    async clickOnLogin() {
        await this.lppage.locator('.decorativeSubmit').click();
    }
    async closeBrowser() {
        await this.lppage.close();
    }
}
async function doLogin() {
    const browser = await chromium.launch({headless:false});
    const context = await browser.newContext();
    const page = await context.newPage();
    let lo = new loginPage(page);
    await lo.loadUrl('https://leaftaps.com/opentaps/control/login');
    await lo.enterCredentials('democsr', 'crmsfa');
    await lo.clickOnLogin();
    await lo.closeBrowser();
}
doLogin();
