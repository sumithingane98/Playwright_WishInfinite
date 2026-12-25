import { Locator, Page } from "@playwright/test";


export class PimPage {

    readonly page: Page;
    readonly addButton: Locator;
    readonly employeeFirstName: Locator;
    readonly employeeMiddleName: Locator;
    readonly employeeLastName: Locator;
    readonly saveButton: Locator;
    readonly newEmployeeHeading: Locator;

    constructor(page: Page) {
        this.page = page;
        this.addButton = page.getByRole('button', { name: ' Add' });
        this.employeeFirstName = page.getByRole('textbox', { name: 'First Name' })
        this.employeeMiddleName = page.getByRole('textbox', { name: 'Middle Name' })
        this.employeeLastName = page.getByRole('textbox', { name: 'Last Name' })
        this.saveButton = page.getByRole('button', { name: 'Save' });
        this.newEmployeeHeading = page.locator('.orangehrm-edit-employee-name');  
        // await page.getByRole('textbox').nth(4).fill('1');
    }

    async addNewEmployee(firstName: string, middleName: string, lastName: string) {
        await this.addButton.click();
        await this.employeeFirstName.fill(firstName);
        await this.employeeMiddleName.fill(middleName);
        await this.employeeLastName.fill(lastName);
        await this.saveButton.click();
    }

}