const { test, expect } = require('@playwright/test');

test.only('playwright special locators ', async ({ page }) => {
await page.goto("https://rahulshettyacademy.com/angularpractice/");
await page.getByLabel("Check me out if you Love IceCreams!").click();
await page.getByLabel("Employed").click();
//or you can user check() to ensure is check
await page.getByLabel("Employed").check();
//when for typr.fill action get by label mostly not work or might sometime work
//for clickbale option or static dropdown it work
await page.getByLabel("Gender").selectOption("Female");
//get placeholder value instead of locator :alternate option
await page.getByPlaceholder("Password").fill("Test@123");
//get bu role check all button and inside { }we need to specify perticular button name 
//insure the button name is unique
await page.getByRole("button", {name:'Submit'}).click();
//await page.pause();
await page.getByText(" Success! The Form has been submitted successfully!.").isVisible();
await page.getByRole("link",{name:'Shop'}).click();
                  









});

