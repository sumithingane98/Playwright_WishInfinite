import { Locator, Page } from "@playwright/test";


export class LeftNavigationBar {

    readonly page: Page;
    readonly pimLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.pimLink = page.getByRole('link', { name: 'PIM' });
    }

    async goToPimModule() {
        await this.pimLink.click();
    }

}