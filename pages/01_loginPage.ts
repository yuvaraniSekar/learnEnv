/* 
Actions performed for login page
1.Loding url
2. Enter credentials
3. click login button */
/// <reference types="node" /> 
import { chromium, Page } from "@playwright/test";
import { selectors } from "../Utilis/locator"
import { th } from "@faker-js/faker";
import { playwrightWrapper } from "../Utilis/pwWrapper";



export class loginPage extends playwrightWrapper{

//     lppage:Page //global property/ variable

//     constructor(lpage:Page){
// this.lppage = lpage
//     }

    async loadUrl(url:string) { //first actionablity
//await this.lppage.goto(url)
await this.loadApplication(url)
    }
    async enterCredentials(userName:string, password:string) {//second actonablity
        // await this.lppage.locator('#username').fill(userName)
        // await this.lppage.locator('#password').fill(password)

        await this.clearAndFill(selectors.username,userName)
        await this.clearAndFill(selectors.password,password)
    }
    async clickOnLogin(){//third actionablity
        //await this.lppage.locator('.decorativeSubmit').click()
        await this.click(selectors.loginButton)
    }
    // async closeBrowser(){
    //     await this.lppage.close()
    // }
}

// async function doLogin(){
//     const browser = await chromium.launch({headless:false})
//     const context = await browser.newContext()
//     const page = await context.newPage()

//     let lo =new loginPage(page)
//     await lo.loadUrl('https://leaftaps.com/opentaps/control/login')
//     await lo.enterCredentials('democsr','crmsfa')
//     await lo.clickOnLogin()
//     await lo.closeBrowser()
// }
// doLogin()

