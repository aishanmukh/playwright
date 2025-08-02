const { test, expect } = require('@playwright/test');

test('Browser Context', async ({ browser }) => {

    const context = await browser.newContext(); // new browser context to isolate the test including cookies, local storage, etc. incognito mode
    const page = await context.newPage(); // new tab in your browser
    const username = page.locator('#username'); // username variable
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/'); // navigate to the page
    console.log(await page.title());
    await expect(page.toHaveTitle("LoginPage Practise | Rahul Shetty Academy")); // expect the title to contain 'LoginPage Practise | Rahul Shetty Academy'
    //only css selector preferable
    //input#password # for id selector
    //input.form-control . for class selector
    //input[name='username'] for name selector
    //input[placeholder='Username'] for placeholder selector
    await username.fill('rahulshettyacademy'); // fill the username field
    await page.locator("[type = 'password']").fill('learning'); // fill the password field
    await page.locator('#signInBtn').click(); // click the sign in button
    //console.log(await page.locator("[style = 'display: block;']").textContent()); // get the text content of the element with style block
    //await expect(page.locator("[style = 'display: block;']")).toContainText("Incorrect");// expect the text content to contain 'Incorrect username/password'
    // console.log (await page.locator(".card-body a").nth(1).textContent());
    // console.log (await page.locator(".card-body a").first().textContent());
    // console.log (await page.locator(".card-body a").last().textContent());  
    //await page.waitForLoadState('networkidle'); // wait for the page to load completely
    await page.locator(".card-body a").first().waitFor(); // click the first link in the card body
    console.log (await page.locator(".card-body a").allTextContents());
});

test('UI controls', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/'); // navigate to the page
        const username = page.locator('#username'); // username variable
        const password = page.locator("[type = 'password']"); // password variable
        const signInBtn = page.locator('#signInBtn'); // sign in button variable
        const dropdown = page.locator("select.form-control"); // dropdown variable
    await username.fill('rahulshettyacademy'); // fill the username field
    await password.fill('learning'); // fill the password field
    await dropdown.selectOption('consult'); // select the option 'consult' from the dropdown
    await page.locator('.radiotextsty').first().click(); // click the first radio button
    await page.locator('#okayBtn').click(); // click the OK button
    await page.locator('.radiotextsty').first().isChecked(); // check if the first radio button is checked
    await expect(page.locator('.radiotextsty').first()).toBeChecked(); // expect the first radio button to be checked
    await page.locator('#terms').check(); // check the terms and conditions checkbox
    await expect(page.locator('#terms')).toBeChecked(); // expect the terms and conditions checkbox to be checked
    await page.locator('#terms').uncheck(); // check the terms and conditions checkbox
    expect( await page.locator('#terms').isChecked()).toBeFalsy(); // expect the terms and conditions checkbox to be unchecked


    await page.pause(); 
    // await signInBtn.click();
});

test('@Child windows hadl', async ({browser})=>
 {
    const context = await browser.newContext();
    const page =  await context.newPage();
    const userName = page.locator('#username');
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator("[href*='documents-request']");
 
    const [newPage]=await Promise.all(
   [
      context.waitForEvent('page'),//listen for any new page pending,rejected,fulfilled
      documentLink.click(),
   
   ])//new page is opened
   
 
   const  text = await newPage.locator(".red").textContent();
    const arrayText = text.split("@")
    const domain =  arrayText[1].split(" ")[0]
    console.log(domain);
    await page.locator("#username").fill(domain);
    console.log(await page.locator("#username").textContent());
 
 });