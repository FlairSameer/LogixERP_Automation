import { Page } from '@playwright/test';
import { CryptoUtil } from '../../utils/CryptoUtil';

export class LoginPage {

    constructor(private page: Page) {}

    async navigateToLoginPage() {
        await this.page.goto('/');
    }

    async enterUsername(username: string) {
        await this.page.getByRole('textbox', { name: 'User Name' })
            .fill(username);
    }

    async clickNext() {
        await this.page.getByRole('button', { name: 'Next' })
            .click();
    }

    async enterPassword(password: string) {
        await this.page.getByRole('textbox', { name: 'Password' })
            .fill(password);
    }

    async clickStaySignedIn() {
        await this.page.getByRole('checkbox', { name: 'Stay signed in' })
            .check();
    }

    async clickSignIn() {
        await this.page.getByRole('button', { name: 'Sign in' })
            .click();
    }

    /**
     * Accepts encrypted strings from process.env, decrypts them securely, 
     * and performs the user login flow sequence.
     */
    async login(encryptedUsername: string, encryptedPassword: string) {
        // 1. Decrypt the secure strings back to plain text at execution runtime
        const plainUsername = CryptoUtil.decrypt(encryptedUsername);
        const plainPassword = CryptoUtil.decrypt(encryptedPassword);

        // 2. Run your existing step sequence using the decrypted text
        await this.enterUsername(plainUsername);
        await this.clickNext();
        await this.enterPassword(plainPassword);
        await this.clickStaySignedIn();
        await this.clickSignIn();

        // 3. Keep the network cushion to guarantee your login session saves completely
        await this.page.waitForLoadState('networkidle');
    }
}