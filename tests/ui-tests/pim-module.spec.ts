import {test, expect} from '../../fixtures/hooks-fixture';
import pimModuleData from '../../test-data/pim-module-data.json';


test.only('Add new employee in PIM module', async({page, goToUrl, leftNavigationBar, pimPage}) => {

    await leftNavigationBar.goToPimModule();
    await pimPage.addNewEmployee(pimModuleData.firstName, pimModuleData.middleName, pimModuleData.lastName);
    await expect(pimPage.newEmployeeHeading).toHaveText(`${pimModuleData.firstName} ${pimModuleData.lastName}`);
    console.log('New employee added successfully in PIM module');
})