import { test as baseTest } from './common-fixture';


type HooksFixtureType = {
    goToUrl: any;
    logout: any;
}


export const test = baseTest.extend<HooksFixtureType> ({
    goToUrl: async({loginPage}, use) => {
        await loginPage.goToOrangeHrm();
        await use();
    },
    logout: async({userPage}, use) => {
        await use();
        await userPage.logoutFromApplication();
    }
})


export { expect } from '@playwright/test';