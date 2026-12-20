import { Locator, Page } from "@playwright/test";

export class DashboardPage {

    readonly page: Page;
    readonly pageHeading: Locator;

    constructor(page: Page) {
        this.page = page;
        this.pageHeading = page.getByRole('heading', { name: 'Dashboard' });
    }

}