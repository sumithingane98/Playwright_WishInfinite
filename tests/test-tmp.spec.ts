
import { expect } from '@playwright/test';
import { test } from '../fixtures/common-fixture';

test('Temp test', async({page, loginPage}) => {
    
    await loginPage.goToOrangeHrm();
    console.log('Inside temp test', await page.title());
})