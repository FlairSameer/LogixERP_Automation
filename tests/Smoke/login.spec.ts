import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/Login/LoginPage';
import { DashboardPage } from '../../pages/Dashboard/DashboardPage';

test('Verify User Can Login To Logix ERP', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.navigateToLoginPage();
    await loginPage.login(
        process.env.LOGIX_USERNAME!,
        process.env.LOGIX_PASSWORD!
    );
    await expect(page).toHaveURL(/Gateway\/Index/);

    await dashboardPage.openAllDropdownModules();
    
    await dashboardPage.navigateToSalesBuySellRatesSea();
});