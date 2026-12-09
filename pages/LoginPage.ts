import { Locator, Page } from "@playwright/test";

export class LoginPage {

    readonly emailLocator: Locator;
    readonly passwordLoctor: Locator;
    readonly loginButton: Locator;
    readonly error: Locator;

    constructor(private page: Page) {
        this.emailLocator = this.page.getByPlaceholder('Your email');
        this.passwordLoctor = this.page.getByPlaceholder('Your password');
        this.loginButton = this.page.getByRole('button', { name: 'Login' })
        this.error = this.page.getByTestId('login-error').locator('div');
    }

    async login(email: string, password: string) {
        await this.emailLocator.fill(email);
        await this.passwordLoctor.fill(password);
        await this.loginButton.click();
    }
}