import test from "@playwright/test";
import { loginPage } from "../pages/01_loginPage";
import { welcomePage } from "../pages/02_welcomePage";
import { homePage } from "../pages/03_homePage";
import { leadPage } from "../pages/04_leadPage";
import { createLeadPage } from "../pages/05_createLeadPage";
import { viewLeadPage } from "../pages/06_viewLeadPage";


test('create lead using POM',async({page})=>{

    //page instance is ready can use when creating object of the class
    const lp = new loginPage(page)
    await lp.loadUrl('https://leaftaps.com/opentaps/control/login')
    await lp.enterCredentials('democsr','crmsfa')
    await lp.clickOnLogin()

    const wp = new welcomePage(page)
    await wp.clickOnCRMSFA()

    const hp = new homePage(page)
    await hp.clickOnLeads()

    const lep = new leadPage(page)
    await lep.clickOncreateLead()

    const cl = new createLeadPage(page)
    await cl.EnterMandatorydata()
    await cl.clickOnCreateLeadButton()

    const vp = new viewLeadPage(page)
    //await vp.verifyLead()

})



