import {test,expect, request} from '@playwright/test'
import { users } from '../test-data/user';

test.skip('verify product API with hardcoded URL',async({request})=>{

    const response = await request.get  ('https://api.practicesoftwaretesting.com/products');
    expect (response.status()).toBe(200);

    const responseBody = await response.json();
    expect (responseBody.current_page).toBe(1);

})

test('verify login', async({request})=>{

    
    const response = await request.post('/users/login',
        {data:
            {email: users.validUser.email, password: users.validUser.password}
        }
    );

    const responseBody = await response.json();
    console.log('URL : '+response.url());
    console.log(responseBody)
    expect (response.status()).toBe(200);
    expect (responseBody.access_token).toBeTruthy();
    expect (responseBody.token_type).toBe('bearer');
    expect (responseBody.expires_in).toBe(300);

})