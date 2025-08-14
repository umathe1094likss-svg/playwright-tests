
//import playwright annotionation from playwright module which is imp and necessaey for ery baseic step
const {test, expect} = require('@playwright/test');


//test('tc name',function(){});
//in new version of js we have to put => instead of function 
test('My First Playwright', async ({browser})=>
{
const context= browser.newContext();
(await context).newPage //it will be like that but will store in new variable and then wil add await so
const page= await context.newPage();
//this above new page will create actual new page 
//now in fresh instant we open page now next is 
await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/");
console.log(await page.title());
await expect(page).toHaveTitle("GreenKart - veg and fruits kart");

});

test('My second Playwright', async ({page})=>
{
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
console.log(await page.title());
await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
await page.locator("//input[@name='username']").type("rahulshettyacademy");
await page.locator('#password').type("newpass");
//above line to validate invalid user pass error msg so write wrong pass
//await page.locator('#password').type("learning");
await page.locator('#signInBtn').click();
//we verify the error msg and get text using testContent method
console.log(await page.locator("[style*='block']").textContent());

//here error msg does not come instatly it take lil time so this is magic of playwright we no need to werite extra wait playwright have spcial intelligence that they will wait till u have define your wait script level in config file


//we can store our locator in one varibale and directly we can use just to reduce code
//example : const user = page.locator("#username");
// user.type("likhit");  ...like this






});