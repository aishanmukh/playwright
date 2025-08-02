const {test, expect} = require('@playwright/test')

test('UI controls practice',async ({browser})=>
{

 const context = await browser.newContext();
 const page = await context.newPage();
 await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
 await expect(page).toHaveTitle('LoginPage Practise | Rahul Shetty Academy');
 await page.getByLabel('username').fill('rahulshettyacademy');
 await page.getByLabel('Password').fill('learning');
 await page.locator('.radiotextsty').last().click();
 await page.locator('#okayBtn').click();   
 await page.selectOption('select.form-control', 'consult');
 await page.locator('#terms').check();
 await expect(page.locator('#terms')).toBeChecked();
 await page.locator('#signInBtn').click();

 


});