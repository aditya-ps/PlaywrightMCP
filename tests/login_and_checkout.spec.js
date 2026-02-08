const { test, expect } = require('@playwright/test');

test('Login and checkout flow', async ({ page }) => {
  // Navigate to the login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  // Fill in login credentials
  await page.fill('#username', 'rahulshettyacademy');
  await page.fill('#password', 'Learning@830$3mK2');

  // Select the user role (e.g., Student)
 // await page.click("input[value='Student']");

  // Accept the terms and conditions
  await page.click('#terms');

  // Click the Sign In button
  await page.click('#signInBtn');

  // Wait for navigation to the product page
  await page.waitForNavigation();

  // Select 'iphone X' and add it to the cart
  const productName = 'iphone X';
  const productCard = await page.locator(".card:has-text('" + productName + "')");
  await productCard.locator('text=Add').click();

  // Go to the checkout page
  await page.click("a.nav-link.btn.btn-primary");

  const table = page.locator('table.table-hover');
  // Wait for the checkout page to load completely
  await table.waitFor();

  // Verify the product is in the cart
  const cartItem = await page.locator("h4.media-heading:has-text('" + productName + "')");
  await expect(cartItem).toBeVisible();

  console.log('Product successfully added to the cart!');
});