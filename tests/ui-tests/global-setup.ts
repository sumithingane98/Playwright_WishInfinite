import { test } from '../../fixtures/common-fixture';
import { expect } from '@playwright/test';

test('Global login setup', async ({page, encryptionUtils, loginPage, dashboardPage}) => {
    const decryptedUsername = encryptionUtils.decryptData(process.env.APP_USERNAME!);
    const decryptedPassword = encryptionUtils.decryptData(process.env.PASSWORD!);
    
    await loginPage.goToOrangeHrm();
    await loginPage.loginWebsite(decryptedUsername, decryptedPassword);
    await page.waitForURL(`${process.env.BASE_URL!}web/index.php/dashboard/index`);
    await expect(dashboardPage.pageHeading).toBeVisible();
    await page.context().storageState({
        path: './playwright-auth/auth.json'
    })
})