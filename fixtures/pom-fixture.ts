import { test as baseTest } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';


type pomFixtureType = {
    loginPage: LoginPage;
    dashboardPage: DashboardPage;
}

export const test = baseTest.extend<pomFixtureType>({
    loginPage: async({page}, use) => {
        use(new LoginPage(page));
    },
    dashboardPage: async({page}, use) => {
        use(new DashboardPage(page));
    }
})