const {chromium}=require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const {join}=require('node:path');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try {
  for(const width of [390,1280]) for(const file of ['dist/uk.html','dist/index.html','delivery/Vzayemo-uk.html','delivery/Vzayemo.html']){
   const page=await browser.newPage({viewport:{width,height:900},timezoneId:'Europe/Kyiv'});
   await page.goto(pathToFileURL(join(__dirname,file)).href);
   assert.equal(await page.locator('video').count(),0);
   if(file.includes('uk')){
    const sessions=page.locator('.session');
    for(let i=0;i<2;i++){
     const disclosure=sessions.nth(i).locator('.participation');
     const link=disclosure.getByRole('link',{name:'Активне посилання на Зум',exact:true});
     assert.equal(await link.isVisible(),false);
     await disclosure.locator('summary').click();
     assert.equal(await link.isVisible(),true);
     assert.equal(await link.getAttribute('href'),'https://us05web.zoom.us/j/89806841122');
     assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
     await disclosure.locator('summary').click();
    }
    const boxes=await page.locator('.practice-actions > button').evaluateAll(nodes=>nodes.map(n=>{const r=n.getBoundingClientRect();return {left:r.left,right:r.right};}));
    assert.ok(Math.abs(boxes[1].left-boxes[0].right-16)<1);
    const center=await page.locator('.practice-actions').evaluate(n=>{const r=n.getBoundingClientRect();return (r.left+r.right)/2});
    assert.ok(Math.abs((boxes[0].left+boxes[1].right)/2-center)<1);
   }
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
   await page.close();
  }
  console.log('PASS desktop/mobile, both locales and offline: no video, centered compact actions, both disclosures and Zoom URLs, no overflow');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
