import {test,expect} from '@playwright/test'

test.use({
    storageState: 'playwright/.auth/user.json'
});

test ('testing', async({page})=>{
    await page.goto('/account');
    console.log(await page.url());
    await page.waitForTimeout(10000);
     console.log(await page.url());
 //await expect(page.getByTestId('nav-favorites')).toBeVisible();
})