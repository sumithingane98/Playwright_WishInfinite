import { test } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test.only('Temp test', async({page}) => {
    const loginPage = new LoginPage(page);
    await loginPage.goToOrangeHrm();
    await loginPage.loginWebsite('Admin', 'admin123');
})