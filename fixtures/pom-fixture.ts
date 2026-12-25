import { test as baseTest } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { UserPage } from '../pages/UserPage';
import { LeftNavigationBar } from '../pages/LeftNavigationBar';
import { PimPage } from '../pages/PimPage';


type pomFixtureType = {
    loginPage: LoginPage;
    dashboardPage: DashboardPage;
    userPage: UserPage;
    leftNavigationBar: LeftNavigationBar;
    pimPage: PimPage;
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
    },
    leftNavigationBar: async({page}, use) => {
        use(new LeftNavigationBar(page));
    },
    pimPage: async({page}, use) => {
        use(new PimPage(page));
    }
})