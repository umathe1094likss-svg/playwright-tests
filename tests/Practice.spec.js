const {test, expect} = require('@playwright/test');
test('my project' , async ({page})=>
{
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
const user = await page.locator("//input[@type='text']").type("rahul")
const pass = await page.locator("//input[@type='password']").type("kk");
const signIn = await page.locator("//input[@id='signInBtn']").click();
console.log(await page.locator("[style*='block']").textContent ());
await expect(page.locator("[style*='block']")).toContainText('Incorrect');


//page.locator()







});
