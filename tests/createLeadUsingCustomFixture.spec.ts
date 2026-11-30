import { test1 } from "../Utilis/customFixture";
import  data  from "../Data/leafTaps.json";
import dotenv from "dotenv";

dotenv.config({path:"Data/qa.env"})



test1('POM using custom fixture',async({loginfix, welfix, homfix, leadfix,
    crleadfix, vpfix})=>{
        await loginfix.loadUrl(process.env.L_Url as string)
        await loginfix.enterCredentials(data[0].userName,data[0].password)
        await loginfix.clickOnLogin()
        await welfix.clickOnCRMSFA()
        await homfix.clickOnLeads()
        await leadfix.clickOncreateLead()
        let[companyName, fName, lName]=await crleadfix.EnterMandatorydata()
        await crleadfix.clickOnCreateLeadButton()
        await vpfix.verifyLead(fName)

    }
)