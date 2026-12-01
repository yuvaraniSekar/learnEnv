import { leadPage } from "./04_leadPage";
import { fa, faker } from "@faker-js/faker";
//import {  } from "module";
import { selectors } from "../Utilis/locator";
import { playwrightWrapper } from "../Utilis/pwWrapper";

export class createLeadPage extends playwrightWrapper{

    async EnterMandatorydata(){

        let comapnyName = faker.company.name()
        let fName = faker.person.firstName()
        let lName = faker.person.lastName()
        
        

        // await this.lppage.locator('#createLeadForm_companyName').fill('Testleaf')
        // await this.lppage.locator('#createLeadForm_firstName').fill('murali')
        // await this.lppage.locator('#createLeadForm_lastName').fill('Nagaraj')
        await this.clearAndFill(selectors.Leads.companyName,comapnyName)
        await this.clearAndFill(selectors.Leads.firstName,fName)
        await this.clearAndFill(selectors.Leads.lastName,lName)
        return [comapnyName,fName,lName]
    }

    async clickOnCreateLeadButton(){
        //await this.lppage.locator('.smallSubmit').click()
        await this.click('.smallSubmit')
    }
}