const assert = require('node:assert/strict');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try {
  for(const file of ['dist/index.html','dist/uk.html','delivery/Vzayemo.html','delivery/Vzayemo-uk.html']){
   for(const width of [390,1440]){
    const page=await browser.newPage({viewport:{width,height:900}});
    await page.goto(pathToFileURL(path.resolve(file)).href);
    const result=await page.evaluate(()=>{
     const credit=document.querySelector('.footer-credit'), r=credit.getBoundingClientRect();
     return {gap:document.documentElement.scrollHeight-(r.bottom+scrollY),padding:getComputedStyle(credit).paddingBottom,
      heading:document.querySelector('[id$="-silence"] h2').textContent,
      final:credit===document.querySelector('footer').lastElementChild,
      position:getComputedStyle(credit).position};
    });
    assert(Math.abs(result.gap)<1,JSON.stringify(result));
    assert.equal(result.padding,'12px');
    assert(result.final);
    assert.equal(result.position,'static');
    if(!file.includes('uk')) assert.equal(result.heading,'The practice of Vzayemo-Silence');
    console.log(JSON.stringify({file,width,...result}));
    await page.close();
   }
  }
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
