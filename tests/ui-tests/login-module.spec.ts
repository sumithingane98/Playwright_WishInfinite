import {test, expect} from '../../fixtures/hooks-fixture';
import loginModuleData from '../../test-data/login-module-data.json';

test.use({storageState: {
    cookies: [],
    origins: []
}})

test.skip('Invalid login test scenario', async({page, goToUrl, loginPage}) => {

    await loginPage.loginWebsite(loginModuleData.invalidUsername, loginModuleData.invalidPassword);
    await expect(loginPage.invalidCredentialsMessage).toHaveText(loginModuleData.invalidLoginMessage);
    console.log('Invalid login test scenario executed successfully...!!!');

})