import { test, expect } from '@playwright/test';

test('Question 2 - Deposits and Withdrawals', async ({ page }) => {
  await page.goto('https://www.globalsqa.com/angularJs-protractor/BankingProject/#/login');
  await page.getByRole('button', { name: 'Customer Login' }).click();

  //Login as Hermione Granger
  await page.locator('#userSelect').selectOption('Hermoine Granger');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.locator('#accountSelect').selectOption('1003'); //select account 1003

  //Deposit
  await page.getByRole('button', { name: 'Deposit' }).click();

  const depositAmount = [
    '50000', 
    '5000',
    '1500'
  ];

  for (const credit of depositAmount) {
    const form = page.getByRole('form');
    await form.getByPlaceholder('amount').fill(credit);
    await page.getByRole('form').getByRole('button', { name: 'Deposit' }).click();
  }

  //Withdrawal
  await page.getByRole('button', { name: 'Withdrawl' }).click();

  const withdrawAmount = [
    '3000', 
    '2000',
    '10000',
    '15000'
  ];

  for (const debit of withdrawAmount) {
    const form = page.getByRole('form');
    await form.getByPlaceholder('amount').fill(debit);
    await page.getByRole('form').getByRole('button', { name: 'Withdraw' }).click();
  }

  //Verify balance
  await expect(page.locator('.center strong').nth(1)).toHaveText('29500');
});