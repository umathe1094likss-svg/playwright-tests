const {test, expect} = require('@playwright/test');

test('Dropdown Checkbox handle',async ({page})=>
{
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
await page.locator("//input[@name='username']").fill("rahulshettyacademy")
await page.locator('#password').fill("learning");
const dropdown=page.locator("select.form-control");
//we have a method to select item from dropdown
await dropdown.selectOption("Consultant");
//await page.pause();
await page.locator(".radiotextsty").last().click();
 await page.locator("#okayBtn").click();
  console.log(page.locator(".radiotextsty").last().isChecked());
 await expect ( page.locator(".radiotextsty").last()).toBeChecked();
 await page.locator("#terms").click();
 //check the checkbox
 //if you checkbox is unchecked then  toBefalsy() should be passed beciz check has been unchekd
 await page.locator("#terms").uncheck();
 //we don't have direct method to checked so we have alternative option check uncheck assertion 
  expect (await page.locator("#terms").isChecked()).toBeFalsy();

//verify Blinking text/link
//will use one assertion to verify that blinking link have or not  for that will use below assertion
//await page.locator().toHaveAttribute("attribute", "value");
const AttributeLink =page.locator("[href='https://rahulshettyacademy.com/documents-request']");
await expect (AttributeLink).toHaveAttribute("class", "blinkingText");
});


