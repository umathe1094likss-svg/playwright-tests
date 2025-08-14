const {test, expect} = require('@playwright/test');
test('verify Error message' , async ({page})=>
{
    
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
const user = await page.locator("//input[@type='text']").type("rahul")
const pass = await page.locator("//input[@type='password']").type("kk");
const signIn = await page.locator("//input[@id='signInBtn']").click();
console.log(await page.locator("[style*='block']").textContent ());
await expect(page.locator("[style*='block']")).toContainText('Incorrect');

});

test('Login and Select the item', async ({page})=>{
const user1= page.locator("//input[@name='username']");
const pass2 = page.locator('#password');
const signInBtn = page.locator('#signInBtn');
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
//fill method is same as type but in fill we hv one extra feature that when will write type and ("username")
//it will wipes off the existing content and add new content
await user1.fill(" ");
await user1.fill("rahulshettyacademy");
await pass2.fill("learning");
await signInBtn.click();
//array return basend on the value you have provided
console.log(await page.locator(".card-body a").nth(1).textContent());
//return first item only
console.log(await page.locator(".card-body a").first().textContent());
//for grab all title we have direct method 
const Alltile = await page.locator(".card-body a").allTextContents();
await console.log(Alltile);



});