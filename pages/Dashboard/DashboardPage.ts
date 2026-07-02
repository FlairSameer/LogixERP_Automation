import { Page } from '@playwright/test';
import { DashboardLocator } from '../../locators/Dashboard/DashboardLocator';

export class DashboardPage {
    constructor(private page: Page) {}

    async openAllDropdownModules() {
        // Targets the .lx-theme element directly
        const dropdownButton = this.page.locator(DashboardLocator.allModulesButton).first();
        const menuItems = this.page.locator(DashboardLocator.menuItems);
        
        await dropdownButton.click();
        await menuItems.first().waitFor({ state: 'visible', timeout: 3000 });
        
        const itemCount = await menuItems.count();

        for (let i = 0; i < itemCount; i++) {
            const currentItem = menuItems.nth(i);
            
            if (!(await currentItem.isVisible())) {
                continue;
            }

            await currentItem.click();
            await this.page.waitForLoadState('load');
            
            if (i < itemCount - 1 && !(await menuItems.first().isVisible())) {
                await dropdownButton.click();
                await this.page.waitForTimeout(500);
            }
        }
    }

    async navigateToSalesBuySellRatesSea() {
        await this.page.getByRole('listitem')
            .filter({ hasText: 'Sales' })
            .getByRole(DashboardLocator.salesModuleLink.role as 'link')
            .click();

        await this.page.locator(DashboardLocator.sidebarToggleButton).click();

        await this.page.getByRole(DashboardLocator.buySellRatesLink.role as 'link', { name: DashboardLocator.buySellRatesLink.name }).click();
        await this.page.getByRole(DashboardLocator.buySellRatesSeaLink.role as 'link', { name: DashboardLocator.buySellRatesSeaLink.name }).click();
    }
}