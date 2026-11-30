
import { playwrightWrapper } from "../Utils/pwWrapper";
import { loginPage } from "./01_loginPage";
import { selectors } from "../Utils/locators";

export class welcomePage extends playwrightWrapper{
    

    async clickOnCRMSFA(){
        //await this.lppage.locator('text=CRM/SFA').click()
        await this.click(selectors.clickonCRM_SFA)
    
    }
    async clickOnLogout(){
//await this.lppage.locator('.decorativeSubmit').click()
await this.click(selectors.clickoLogout)

    }
}