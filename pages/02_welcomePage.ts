import { selectors } from "../Utilis/locator";
import { playwrightWrapper } from "../Utilis/pwWrapper";


export class welcomePage extends playwrightWrapper{
    

    async clickOnCRMSFA(){
        //await this.lppage.locator('text=CRM/SFA').click()
        await this.click(selectors.clickonCRM_SFA)
    
    }
    async clickOnLogout(){
//await this.lppage.locator('.decorativeSubmit').click()
await this.click(selectors.clickonLogout)

    }
}