import { selectors } from "../Utilis/locator";
import { playwrightWrapper } from "../Utilis/pwWrapper";


export class homePage extends playwrightWrapper{

    async clickOnLeads(){
//await this.lppage.locator("//a[text()='Leads']").click()
await this.click(selectors.Leads.clickonLeads)
    }

    // async clickOnContacts(){
    //     //await this.lppage.locator("//a[text()='Contacts']").click()
    //     //await this.click(selectors.Leads.)
    // }
    // async clickOnAccounts(){
    //     await this.lppage.locator("//a[text()='Accounts']").click()
    // }

}