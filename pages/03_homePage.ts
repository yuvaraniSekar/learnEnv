import { playwrightWrapper } from "../Utils/pwWrapper";
import { welcomePage } from "./02_welcomePage";
import { selectors } from "../Utils/locators";
;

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