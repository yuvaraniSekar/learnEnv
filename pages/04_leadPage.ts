import { playwrightWrapper } from "../Utils/pwWrapper";
import { homePage } from "./03_homePage";
import {selectors  } from "../Utils/locators";


export class leadPage extends playwrightWrapper{

    async clickOncreateLead(){
        //await this.lppage.locator("//a[text()='Create Lead']").click()
        await this.click(selectors.Leads.clickonCreateLead)
    }
}