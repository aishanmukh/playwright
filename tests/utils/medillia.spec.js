
const{test, expect}= require('@playwright/test');


test('@Medillia Client App login', async ({ page }) => {
   //js file- Login js, DashboardPage
   await page.goto("https://www.flipkart.com");
   await page.locator('//input[@name="q"]').fill('laptop');

   await page.keyboard.press('Enter');
   await page.waitForTimeout(3000);
   const prices = await page.locator('//div[@class="Nx9bqj _4b5DiR"]').allTextContents();
   const titles = await page.locator('//div[@class="KzDlHZ"]').allTextContents();
   const minprice = prices.map(price => {
    // Remove all non-numeric characters except digits
    const cleanPrice = price.replace(/[^\d]/g, '');
    return parseInt(cleanPrice, 10);
   });
   
   // Calculate the minimum price from the array
   const minPrice = Math.min(...minprice);
   
   // Find the index of the minimum price
   const minPriceIndex = minprice.indexOf(minPrice);
   
   // Get the corresponding laptop name/title
   const selectedLaptopName = titles[minPriceIndex];
   
   console.log("All the prices: " + prices); 
   console.log("Cleaned prices: " + minprice);
   console.log("Minimum Price: " + minPrice);
   console.log("Selected Laptop Name: " + selectedLaptopName);

   let num = parseInt(minPrice, 10);
   let numcom = num.toLocaleString('en-IN');
   console.log("after changing"+numcom); 

   await page.pause();
   console.log("Clicking on laptop: " + selectedLaptopName + " with price: ₹" + numcom);
   page.locator(`//div[@class="Nx9bqj _4b5DiR"][contains(text(),'₹${numcom}')]`).click();
    await page.waitForTimeout(3000);

});
