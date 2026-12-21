import { test as baseTest } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { UserPage } from '../pages/UserPage';


type pomFixtureType = {
    loginPage: LoginPage;
    dashboardPage: DashboardPage;
    userPage: UserPage;
}

export const test = baseTest.extend<pomFixtureType>({
    loginPage: async({page}, use) => {
        use(new LoginPage(page));
    },
    dashboardPage: async({page}, use) => {
        use(new DashboardPage(page));
    },
    userPage: async({page}, use) => {
        use(new UserPage(page));
    }
})