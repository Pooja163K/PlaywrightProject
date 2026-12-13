import { test, expect } from '../fixtures/pageFixture'
// import { HomePage } from '../pages/HomePage'
// import { LoginPage } from '../pages/LoginPage';
import { users } from '../test-data/user';

test('verify home page', async ({ page,homePage,loginPage }) => {
 //   const homePage = new HomePage(page);
    await homePage.navigateToHomePage();
    await expect(page).toHaveURL('https://practicesoftwaretesting.com/')
    await expect(page.getByRole('link', { name: 'Home' }))
        .toBeVisible();
})


test('valid login', async ({ page,homePage,loginPage  }) => {
    // const homePage = new HomePage(page);
    // const loginPage = new LoginPage(page);
    await homePage.navigateToHomePage();
    await homePage.clickSignIn();
    await loginPage.login(users.validUser.email,users.validUser.password);
    await expect(page).toHaveURL('https://practicesoftwaretesting.com/account');
})


for(const user of users.invalidUser ){

test(`invalid login - ${user.case}`, async ({ page,homePage,loginPage}) => {
    // const homePage = new HomePage(page);
    // const loginPage = new LoginPage(page);
    await homePage.navigateToHomePage();
    await homePage.clickSignIn();
    await loginPage.login(user.email,user.password);
  //  await expect(loginPage.error).toHaveText('Invalid email or password');
    await expect(page).not.toHaveURL('https://practicesoftwaretesting.com/account');
})

}