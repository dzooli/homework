import { test as base } from '@playwright/test';
import { WelcomePage } from './pages/welcome.page';
import { LoginPage } from './pages/login.page';
import { MainPage } from './pages/main.page';


export interface PageFixtures {
    welcomePage: WelcomePage;
    loginPage: LoginPage;
    mainPage: MainPage;
}

export const test = base.extend<PageFixtures>({
    welcomePage: async ({ page }, use) => {
        await use(new WelcomePage(page));
    },
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    mainPage: async ({ page }, use) => {
        await use(new MainPage(page));
    },
});

export { expect } from '@playwright/test';
