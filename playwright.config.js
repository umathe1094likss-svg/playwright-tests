// @ts-check
import { defineConfig, devices, expect } from '@playwright/test';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config={
  
  //config is varible which is holding all these information required to run your test 
  testDir: './tests',
  timeout :  50*1000, 
   expect : {
 timeout :8000,
   },
  //this timeout out is for component and every step
  //in playwright it give bby default 30 sec if u don't feel 30 sec enogh
  //  then u can override the time by giving manually here

  //There are some timeout on assestion level (assestion validation)which we might need to mention 
  //as given in expect in above 
  projects: [
  {
    
      name: 'chromium',
      use: {
      browserName: 'chromium',
      headless: false,
      screenshot: 'on',
      trace: 'on',
      
      },
    //headless false asel tr terminal madhe headed no need
//now this expect timeoit will use for expect assestion which we used in script for validation
//and for rest of the script normal timeout wait will work, or default 30 sec 
    }
  

  ],
    reporter : 'html'

  
  
};
module.exports = config
//meanig is exports this config varibale across all the files in your project

//so one const config which is holding all the info
//and another export config varibale which is help to across all the files in project