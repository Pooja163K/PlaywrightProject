import {test,expect} from '@playwright/test'
import { HomePage } from '../pages/HomePage'


test('verify empty product search results', async({page})=>{

    //intercept the search api
    await page.route('**/products/search', async(route)=>{

        //return mocked response
        await route.fulfill({
            status:200,
            contentType:'application/json',
            body: JSON.stringify({
                
    "current_page": 1,
    "data": [],
    "from": null,
    "last_page": 1,
    "per_page": 9,
    "to": null,
    "total": 0
            })

        })
    })

    const homePage = new HomePage(page);
    await homePage.navigateToHomePage();
    await homePage.search('Pliers');
    await expect (page.getByTestId('search-result-count')).toContainText('0');//innerText()).toContain('0');//toBe(' 4 products found for 'plier' )
})

test('mock verify 500 error', async({page})=>{

    //intercept the api
    await page.route('**/products/search', async(route)=>{

    //mock server error
    await route.fulfill({
        status:500,
        contentType: 'application/json',
        body: JSON.stringify({error: 'Internal server error'})        
    })

    })

    const homePage = new HomePage(page);
    await homePage.navigateToHomePage();

    const responsePromise = page.waitForResponse(
           response => response.url().includes('/products/search')// && response.status()===500
    )
    await homePage.search('pliers');

    const response = await responsePromise;
    expect (response.status()).toBe(500);

})