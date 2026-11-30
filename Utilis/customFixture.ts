import { test as baseTest } from "@playwright/test"
import { loginPage } from "../pages/01_loginPage"
import { welcomePage } from "../pages/02_welcomePage"
import { homePage } from "../pages/03_homePage"
import { leadPage } from "../pages/04_leadPage"
import { createLeadPage } from "../pages/05_createLeadPage"
import { viewLeadPage } from "../pages/06_viewLeadPage"


//test1 is the new test runner instead of test 
//const test1 = {test(existing test features)=>page fixture + extra features(creation of object)}=> object fixture
// inorder to use all the features of your existing "test" functionality we have create an alias name for test
type myFixture = {
    loginfix: loginPage
    welfix: welcomePage
    homfix: homePage
    leadfix: leadPage
    crleadfix:createLeadPage
    vpfix: viewLeadPage
}

export const test1 = baseTest.extend<myFixture>({

    //key : value
//fixtue function
    loginfix: async ({ page }, use) => {
        const lop = new loginPage(page)
        await use(lop) //Here the use() tell take this object and give to the test case

    },
    welfix: async ({ page }, use) => {
        const wp = new welcomePage(page)
        await use(wp)
    },
    homfix: async ({ page }, use) => {
        const hp = new homePage(page)
        await use(hp)
    },
    leadfix: async ({ page }, use) => {
        const lp = new leadPage(page)
        await use(lp)
    },
    crleadfix: async ({ page }, use) => {
       const clp = new createLeadPage(page) 
        await use(clp)
    },
    vpfix: async ({ page }, use) => {
        const vp = new viewLeadPage(page)
        await use(vp)
    }

})
