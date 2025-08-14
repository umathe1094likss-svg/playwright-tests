const {test, expect} = require('@playwright/test');
test('Registration form' , async ({page})=>
{
/*const user2 = page.locator("#firstName");
const pass2 =page.locator("#lastName");
const Email = page.locator("#userEmail");
const Phone = page.locator("#userMobile");
const pass =page.locator("#userPassword");
const confPass = page.locator("#confirmPassword");
const Regbtn    = page.locator("#login");
await page.goto("https://rahulshettyacademy.com/client");
/*
await page.locator("a.text-reset").click();
await user2.fill("John");
await pass2.fill("Deb");
await Email.fill("Jon@gmail.com");
await Phone.fill("1010010100");
await pass.fill("Pas@1234567");
await confPass.fill("Pas@1234567");
await page.locator('input[type="checkbox"]').click();
await Regbtn.click();
await page.waitForSelector("//button[text()='Login']");
await page.locator("//button[text()='Login']").click();
*/
await page.goto("https://rahulshettyacademy.com/client");

await page.locator("#userEmail").fill("Joh@gmail.com");
await page.locator("#userPassword").type("Pass@123456");
await page.locator ("[value = 'Login']").click();
//const AllTitle= (await page.locator(".card-body b").allTextContents()); //null value data not loaded
//console.log(AllTitle);
await page.waitForLoadState('networkidle');// to idle the network

//but somtime might not work Alternation option
await page.locator(".caed-body b").first().waitFor();
const AllTitle= (await page.locator(".card-body b").allTextContents()); 
console.log(AllTitle); 
 










});