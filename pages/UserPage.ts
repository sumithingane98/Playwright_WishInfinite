import { Locator, Page } from "@playwright/test";

export class UserPage {

    readonly page: Page;
    readonly profileIconDropdown: Locator;
    readonly logoutButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.profileIconDropdown = page.locator('.oxd-userdropdown-tab')
        this.logoutButton = page.getByRole('menuitem', { name: 'Logout' });
    }

    async logoutFromApplication() {
       await this.profileIconDropdown.click();
        await this.logoutButton.click();
    }

}