//import {test,expect} from '@playwright/test'
import {test,expect} from '../fixtures/pageFixture'
// import { HomePage } from '../pages/HomePage';
// import { ProductPage } from '../pages/ProductPage';
// import { CartPage } from '../pages/CartPage';
import { products } from '../test-data/product';
//import { LoginPage } from '../pages/LoginPage';
import { users } from '../test-data/user';

test.use({storageState: 'playwright/.auth/user.json'})

test('search and verify', async({page,homePage,productPage,loginPage})=>{
    //  const homePage = new HomePage(page);
    //  const productPage = new ProductPage(page);
       await homePage.navigateToHomePage();
     await homePage.search(products.pliers.productName);
     await expect(homePage.searchedProduct).toHaveText(products.pliers.productName);
     await homePage.firstProduct.click();
     await expect(productPage.searchedProduct).toHaveText(products.pliers.productName);
})

test('add to cart', async({page,homePage,productPage,loginPage,cartPage})=>{
//  const homePage = new HomePage(page);
//      const productPage = new ProductPage(page);
//      const cartPage = new CartPage(page);
       await homePage.navigateToHomePage();
     await homePage.search(products.pliers.productName);
     await homePage.firstProduct.click();
     await cartPage.addToCart();
     await cartPage.openCart();
     await expect(cartPage.getCartItem(products.pliers.productName)).toBeVisible();
      cartPage.getQuantity();
})

test('profile using storageState', async({page})=>{

      await page.goto('/account')
       await expect(page).toHaveURL('https://practicesoftwaretesting.com/account');
      await page.getByTestId('nav-profile').click();
        await expect(page.getByTestId('email')).toHaveValue(users.validUser.email);
        
})