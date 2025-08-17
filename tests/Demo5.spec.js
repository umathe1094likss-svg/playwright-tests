const { test, expect } = require('@playwright/test');
const { promises } = require('dns');

test('Child windows hadl', async ({browser})=>

 {
   const context = await browser.newContext();
   const page = await context.newPage();
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   //css [attribute ='value']
   const DocLink= page.locator("[href='https://rahulshettyacademy.com/documents-request']");
   
//this will wait and search new page and at same time action will be be click on link
 // Promiss all return in array along with two promises  
const[newPage]=await Promise.all([
   //search new page and performed click action
context.waitForEvent('page'), DocLink.click(),
])

//in new window grab the text
//newPagw= child window
 const NewWindText=await newPage.locator("p.red").textContent();
 await console.log(NewWindText);

 //only email id grabd and pest in username input box 
 // to split that text from @
 const Splitext = NewWindText.split("@");
 //left of @ is array 0th index and from right from @tonwards array 1st index

Splitext[1]// index 1 means from @ text we grab 
//nowagain split from this 1 index text white space
const email= Splitext[1].split(" ")[0] 
//from space we divide and need 0th index means only email id so 0th
//text is: @rahulshetty.com (oth idex) with below template to receive response (1st index)
await console.log(email);
//i want to grab that same email and pest in username my parent window

await page.locator("#username").fill(email);
//console.log(await page.locator("#username").textContent());
//it will get text only when it attached to DOM/
//programatically we ran this text and pest in text box but in original window it is blank 
//textContext work only when attached to DOM and page is opened here we r doong throught programm copy and pest in old window in this case will use diff ,method is inputValue()
console.log(await page.locator("#username").inputValue());








});