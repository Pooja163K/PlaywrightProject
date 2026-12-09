import { Locator, Page } from '@playwright/test'

export class HomePage {
   readonly searchBox : Locator;
   readonly searchButton: Locator;
   readonly searchedProduct: Locator;
    readonly firstProduct : Locator;
    readonly home: Locator;
   
   constructor(private page: Page) {
      this.searchBox = this.page.getByPlaceholder('Search');
      this.searchButton = this.page.getByRole('button',{name:'Search'});
      this.searchedProduct = this.page.getByTestId('search-caption').locator('span');
      this.firstProduct = page.getByTestId('search_completed').locator('a').first();
      this.home = page.getByTestId('nav-home');
    }

   async navigateToHomePage() {
      await this.page.goto('/')
   }

   async clickSignIn() {
      await this.page.getByRole('link', { name: 'Sign in' }).click();
   }
   
   async search(item:string){
      await this.searchBox.fill(item);
      await this.searchButton.click();
   }


}