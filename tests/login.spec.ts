import { test, expect } from '@playwright/test';
import { LoginPage } from './Pages/login-page';



let loginPage: LoginPage;

test.beforeEach(async ({ page }) => {
loginPage = new LoginPage(page);
await loginPage.goto();
});

test('valid login', async ({ page }) => {
    await loginPage.login(process.env.TEST_USERNAME!, process.env.TEST_PASSWORD!);
    await expect(page).toHaveURL(/logged-in-successfully/);
});

test('invalid login', async ({ page }) => {
    await loginPage.login(process.env.TEST_USERNAME!, 'wrong123');
    await expect(page.locator('#error')).toHaveText('Your password is invalid!')
});