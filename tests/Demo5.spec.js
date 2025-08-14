const { test, expect } = require('@playwright/test');

test('@Child windows hadl', async ({browser})=>
 {
    const context = await browser.newContext();

    const page =  await context.newPage();
    const userName = page.locator('#username');
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    const documentLink = page.locator("[href*='documents-request']");
 //Promise method used when two or more things happend at the same time
    const [newPage]=await Promise.all(
   [
      context.waitForEvent('page'),//It will listen for any new page pending,rejected
      documentLink.click(),
   
   ])// new page is opened
   
 
   const  text = await newPage.locator(".red").textContent();
    const arrayText = text.split("@")
    const domain =  arrayText[1].split(" ")[0]
    //console.log(domain);
    await page.locator("#username").fill(domain);
    console.log(await page.locator("#username").inputValue());
 
 });
 