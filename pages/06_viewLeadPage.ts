import { expect } from "@playwright/test";
import { createLeadPage } from "./05_createLeadPage";
import { playwrightWrapper } from "../Utilis/pwWrapper";


export class viewLeadPage extends playwrightWrapper{

    async verifyLead(expectedfName:string){
        let fName = await this.page.locator('#viewLead_firstName_sp').innerText()
        console.log(fName);

        //expect(fName).toBe('murali')
        expect(fName).toBe(expectedfName)

        
        
    }
}