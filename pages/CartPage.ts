import {Locator, Page} from '@playwright/test'

export class CartPage{
    readonly addTocartButton : Locator;
    readonly cart : Locator;

    constructor(private page:Page){
        this.addTocartButton = page.getByRole('button',{name:'Add to cart '});
        this.cart = page.getByRole('link',{name:'cart'});
    }
    

    async addToCart(){
        await this.addTocartButton.click();
    }

    async openCart(){
       await this.cart.click();
    }

     getCartItem(item:string){
       return this.page.getByTestId('product-title').filter({hasText:item})
    }

    async getQuantity(){
       // this.page.getByTestId('product-title').filter({hasText:item}).locator('').locator('td')
        const quant = await this.page.getByTestId('product-quantity').inputValue;
        console.log('value -' +quant)
    }


}