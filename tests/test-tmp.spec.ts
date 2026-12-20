
import EncryptionUtils from '../utils/encryption-utils';
import { expect } from '@playwright/test';
import { test } from '../fixtures/pom-fixture';

test('Temp test', async({page, loginPage}) => {
    const encryptionUtils = new EncryptionUtils();
    const encryptedUsername = process.env.APP_USERNAME;
    console.log('Encrypted Username:', encryptedUsername);
    const encryptedPassword = process.env.PASSWORD;
    console.log('Encrypted Password:', encryptedPassword);

    if (!encryptedUsername || !encryptedPassword) {
        throw new Error('APP_USERNAME and PASSWORD must be set in the environment.');
    }

    const username = encryptionUtils.decryptData(encryptedUsername);
    const password = encryptionUtils.decryptData(encryptedPassword);

    if (!username || !password) {
        throw new Error('Could not decrypt credentials; check APP_USERNAME, PASSWORD, and SECRET_KEY.');
    }

    await loginPage.goToOrangeHrm();
    await loginPage.loginWebsite(username, password);
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
})