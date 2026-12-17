const assert = require('node:assert/strict');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try {
  for(const file of ['dist/index.html','dist/uk.html','delivery/Vzayemo.html','delivery/Vzayemo-uk.html']){
   for(const width of [320,390,768,1440]){
    const page=await browser.newPage({viewport:{width,height:900}});
    await page.goto(pathToFileURL(path.resolve(file)).href);
    assert.equal(await page.locator('footer nav, .footer-nav').count(),0);
    assert.equal(await page.locator('header .site-menu nav>a').count(),4);
    const credit=page.locator('footer .footer-credit');
    assert.equal(await credit.locator('a').getAttribute('href'),'https://turkov.ch/');
    assert.equal(await credit.locator('a').textContent(),'Serhii "KM" Turkov');
    assert((await credit.textContent()).startsWith(file.includes('uk')?'Сайт розроблено':'Website developed by'));
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await page.close();
   }
  }
  console.log('PASS footer absent, header intact, linked localized credit and no overflow: 16 page/viewport combinations');
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
