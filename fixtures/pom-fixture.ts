import { test as baseTest } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';


type pomFixtureType = {
    loginPage: LoginPage;
}

export const test = baseTest.extend<pomFixtureType>({
    loginPage: async({page}, use) => {
        use(new LoginPage(page));
    }
})