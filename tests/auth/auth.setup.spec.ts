import {test,expect} from '@playwright/test'
import { HomePage } from '../../pages/HomePage';
import { LoginPage } from '../../pages/LoginPage';
import { users } from '../../test-data/user';


test('loginSetup',async({page})=>{
  const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    await homePage.navigateToHomePage();
    await homePage.clickSignIn();
    await loginPage.login(users.validUser.email,users.validUser.password);
    await expect(page).toHaveURL('https://practicesoftwaretesting.com/account');
    await page.context().storageState({
        path: 'playwright/.auth/user.json'
    });
})