const { test, expect } = require('@playwright/test');
 
test('End to end flow', async ({ page }) => {
   const product = page.locator(".card-body");
   const ProductName = "ZARA COAT 3";
   const emaill= "Joh@gmail.com";
 const cvv=page.locator("input[type='text'].input.txt").nth(1);
 //const Thankyoutext= page.locator("text= Thankyou for the order.")


const email1= page.locator("#userEmail");
const pas= page.locator("#userPassword");
await page.goto("https://rahulshettyacademy.com/client");
await email1.fill("Joh@gmail.com");
await pas.fill("Pass@123456");
await page.locator("#login").click();
//we are grabbing text all item so need to add below step
await page.waitForLoadState('networkidle');
//even this is not enogh so add waitfor() will wait at least till 1st cart due to more traffic
await page.locator(".card-body b").first().waitFor();
const count =await product.count();
console.log(count);
for(let i=0;i<count;i++){

   //parent to child    
   if(await product.nth(i).locator("b").textContent()==ProductName){

    //add to cart
      await product.nth(i).locator("text=Add To Cart").click();
      break;
   } 
}
   //await page.pause();

   await page.locator("[routerlink*='dashboard/cart']").click();
    expect (await page.locator(" h3:has-text('Zara Coat 4')").isVisible());
    //or

   //sometime isvisible will failed due to number of card added item taking time to load 
   //so need to add wait untill li get loaded (li locator which is in list item)
   await page.locator("div li").first().waitFor();   //wait until li items loaded
    const bool= expect (await page.locator(" h3:has-text('Zara Coat 4')").isVisible());
   expect(bool).toBeTruthy();

   await page.locator("text=Checkout").click();
   //attribute=value syntax
   await page.locator("[placeholder='Select Country']").pressSequentially("Ind", {delay:100});
   const dropdown= await page.locator(".ta-results");
      //add wait to load the autcomplete drodown
   await dropdown.waitFor();
//Inside selected Ind dropdown we have options.will search only perticular dropdown 
   const options= await dropdown.locator("button").count();
   for(let i=0;i<options; ++i)
      {
       const text= await dropdown.locator("button").nth(i).textContent();
     //iteration will come till India text   
     if(text === " India") 
      {
       await dropdown.locator("button").nth(i).click();
       break;
     }
   } 
//await page.pause();
 expect (page.locator(".user__name [type='text']").first()).toHaveText(emaill);
 await cvv.fill("123");
 await page.waitForTimeout(1500);
 await page.locator("text=Place Order").click();
 
 const thautext=await page.locator(".hero-primary").textContent();
 //or we can use to verify
 console.log(thautext);

 



});


