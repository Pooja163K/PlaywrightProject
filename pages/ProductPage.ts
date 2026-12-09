import { Locator, Page } from "@playwright/test";

export class ProductPage{

    readonly searchedProduct : Locator;
   

    constructor(private page:Page){
        this.searchedProduct =  page.getByTestId('product-name');
        
    }


}