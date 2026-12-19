//import { test, expect } from '../fixtures/pageFixture'
import {test,expect} from '@playwright/test'

test('multiple tab', async({page,context})=>{
    page.goto('/');
    const newPagePromise = context.waitForEvent('page');
    page.getByRole('link', { name: 'Documentation' }).click();
    const newPage = await newPagePromise;
    await newPage.getByRole('link',{name:'Architecture'}).click();
    await expect(newPage).toHaveURL('https://testsmith-io.github.io/practice-software-testing/#/architecture');
    await newPage.close();
    await page.getByRole('link',{name:'Sign in'}).click();
    await expect(page).toHaveURL('https://practicesoftwaretesting.com/auth/login');
    
});