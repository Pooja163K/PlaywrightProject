import { test, expect } from '@playwright/test';
import fs from 'node:fs';


test('registration', async ({ page }) => {

        // Step 1: Create sample names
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
   // const uniqueId = randomUUID().slice(0, 8);

    const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@gmail.com`;
    const password = 'defopqsshh23';


  await page.goto('https://practicesoftwaretesting.com/');
  await page.locator('[data-test="nav-sign-in"]').click();
  await page.locator('[data-test="register-link"]').click();
  await page.locator('[data-test="first-name"]').click();
  await page.locator('[data-test="first-name"]').fill(firstName);
  await page.locator('[data-test="last-name"]').click();
  await page.locator('[data-test="last-name"]').fill(lastName);
  await page.locator('[data-test="dob"]').click();
  await page.locator('[data-test="dob"]').fill('1999-01-01');
  await page.locator('[data-test="country"]').selectOption('IN');
  await page.locator('[data-test="postal_code"]').click();
  await page.locator('[data-test="postal_code"]').fill('876544');
  await page.locator('[data-test="house_number"]').click();
  await page.locator('[data-test="house_number"]').fill('2');
  await page.locator('[data-test="register-form"]').click();
  await page.locator('[data-test="phone"]').click();
  await page.locator('[data-test="phone"]').fill('98765433');
  await page.locator('[data-test="email"]').click();
  await page.locator('[data-test="email"]').fill(email);
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill(password);
  await page.locator('[data-test="register-submit"]').click();

  await expect(page).toHaveURL('https://practicesoftwaretesting.com/auth/login');

  fs.writeFileSync(
    'test-data/registeredUser.json',
    JSON.stringify({
        email,
        password
    }, null, 2)
);
});