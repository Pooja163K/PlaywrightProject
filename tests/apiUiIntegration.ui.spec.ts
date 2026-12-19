//import { test, expect } from '@playwright/test'
import { test, expect } from '../fixtures/pageFixture'

test('Api-UI integration', async ({ request, page ,homePage, loginPage}) => {

    const firstNames = ['John', 'Emma', 'David', 'Sophia', 'Alex'];
    const lastNames = ['Smith', 'Wilson', 'Brown', 'Taylor', 'Martin'];

    // Step 2: Select random names
    const firstName = firstNames[
        Math.floor(Math.random() * firstNames.length)
    ];

    const lastName = lastNames[
        Math.floor(Math.random() * lastNames.length)
    ];

    // Step 3: Generate unique email
     const uniqueId = `${Date.now()}${Math.floor(Math.random() * 100000)}`

    const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}.${uniqueId}@gmail.com`;
    const password = 'Poojaa@1'

    const response = await request.post('https://api.practicesoftwaretesting.com/users/register',
        {
            data: {

                first_name: firstName,
                last_name: lastName,
                dob: "1999-09-09",
                phone: "98989998",
                email: email,
                password: password,
                address: {
                    street: "Marquardt Rapids",
                    city: "South Cotymouth",
                    state: "Idaho",
                    postal_code: "233334",
                    country: "IN"
                }
            }
        }


    )

  //  const responseBody = await response.json();
    expect (response.status()).toBe(201);

     await homePage.navigateToHomePage();
        await homePage.clickSignIn();
        await loginPage.login(email,password);
        await expect(page).toHaveURL('https://practicesoftwaretesting.com/account');
})