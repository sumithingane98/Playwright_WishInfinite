import { expect } from '@playwright/test';
import { test } from '../fixtures/hooks-fixture';

// test.beforeEach('Before each test', async ({loginPage}) => {
//     await loginPage.goToOrangeHrm();
//     console.log("Before each hook executed...!!!");
// })

// test.afterAll('After all tests', async ({userPage}) => {
//     await userPage.logoutFromApplication();
//     console.log("After all tests hook executed...!!!");
// })

test('Temp test 1', async({page, goToUrl}) => {
    
    console.log('Inside temp test', await page.title());
    console.log('Test 1 executed');
})

test('Temp test 2', async({page, goToUrl, logout}) => {
    
    expect(await page.title()).toBe('OrangeHRM');
    console.log('Test 2 executed');
})