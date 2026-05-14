import { test, expect } from '@playwright/test';

test('Question 1 - Add Customers', async ({ page }) => {
  page.on('dialog', d => d.accept()); //browser alert after each customer created

  await page.goto('https://www.globalsqa.com/angularJs-protractor/BankingProject/#/login');
  await page.getByRole('button', { name: 'Bank Manager Login' }).click();
  await page.getByRole('button', { name: 'Add Customer' }).click();

  //Create customer
  const customers = [
    { firstName: 'Christopher', lastName: 'Connely', postCode: 'L789C349' },
    { firstName: 'Frank', lastName: 'Christopher', postCode: 'A897N450' },
    { firstName: 'Christopher', lastName: 'Minka', postCode: 'M098Q585' },
    { firstName: 'Connely', lastName: 'Jackson', postCode: 'L789C349' },
    { firstName: 'Jackson', lastName: 'Frank', postCode: 'L789C349' },
    { firstName: 'Minka', lastName: 'Jackson', postCode: 'A897N450' },
    { firstName: 'Jackson', lastName: 'Connely', postCode: 'L789C349' }
  ];

  for (const customer of customers) {
    await page.getByRole('textbox', { name: 'First Name' }).fill(customer.firstName);
    await page.getByRole('textbox', { name: 'Last Name' }).fill(customer.lastName);
    await page.getByRole('textbox', { name: 'Post Code' }).fill(customer.postCode);
    await page.getByRole('form').getByRole('button', { name: 'Add Customer' }).click();
  }

  //Verify custokmer
  await page.getByRole('button', { name: 'Customers' }).click();

  const customerLists = [
    'Christopher Connely L789C349', 
    'Frank Christopher A897N450',
    'Christopher Minka M098Q585',
    'Connely Jackson L789C349',
    'Jackson Frank L789C349',
    'Minka Jackson A897N450',
    'Jackson Connely L789C349'
  ];

  for (const name of customerLists) {
    await expect(page.getByRole('row', { name })).toBeVisible();
  }

  //Delete customer
  await page.getByRole('row', { name: 'Jackson Frank L789C349' }).getByRole('button', { name: 'Delete' }).click();
  await page.getByRole('row', { name: 'Christopher Connely L789C349' }).getByRole('button', { name: 'Delete' }).click();
});