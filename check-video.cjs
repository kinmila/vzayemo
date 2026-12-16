const {chromium}=require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const {join}=require('node:path');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try {
  for(const width of [320,390,1280]) for(const file of ['dist/uk.html','dist/index.html','delivery/Vzayemo-uk.html','delivery/Vzayemo.html']){
   const page=await browser.newPage({viewport:{width,height:900},timezoneId:'Europe/Kyiv'});
   await page.goto(pathToFileURL(join(__dirname,file)).href);
   assert.equal(await page.locator('video').count(),0);
   if(file.includes('uk')){
    const ids=await page.locator('[id]').evaluateAll(nodes=>nodes.map(n=>n.id));
    assert.equal(new Set(ids).size,ids.length);
    assert.equal(await page.locator('dialog[open]').count(),0);
    const sessions=page.locator('.session');
    for(let i=0;i<2;i++){
     const disclosure=sessions.nth(i).locator('.participation');
     const trigger=disclosure.locator(':scope > button');
     assert.equal(await trigger.getAttribute('aria-controls'),i?'participation-evening':'participation-morning');
     const bounds=await trigger.boundingBox();
     const parent=await sessions.nth(i).boundingBox();
     assert.ok(Math.abs(bounds.x+bounds.width/2-parent.x-parent.width/2)<1);
     const link=disclosure.getByRole('link',{name:'Активне посилання на Зум',exact:true});
     assert.equal(await link.isVisible(),false);
     await disclosure.locator(':scope > button').click();
     assert.equal(await link.isVisible(),true);
     assert.equal(await link.getAttribute('href'),'https://us05web.zoom.us/j/89806841122');
     assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
     const dialog=disclosure.locator('dialog');
     for(const time of i?['21-55','22-00','22-15']:['07-55','08-00','08-15']) assert.ok((await dialog.textContent()).includes(time));
     await dialog.getByRole('button',{name:'Закрити',exact:true}).click();
     assert.equal(await dialog.isVisible(),false);
     assert.equal(await disclosure.locator(':scope > button').evaluate(e=>e===document.activeElement),true);
     await disclosure.locator(':scope > button').click();
     await page.keyboard.press('Escape');
     assert.equal(await dialog.isVisible(),false);
     assert.equal(await disclosure.locator(':scope > button').evaluate(e=>e===document.activeElement),true);
     await disclosure.locator(':scope > button').click();
     await page.mouse.click(1,1);
     assert.equal(await dialog.isVisible(),false);
    }
    const boxes=await page.locator('.practice-actions > button').evaluateAll(nodes=>nodes.map(n=>{const r=n.getBoundingClientRect();return {left:r.left,right:r.right};}));
    assert.ok(Math.abs(boxes[1].left-boxes[0].right-16)<1);
    const center=await page.locator('.practice-actions').evaluate(n=>{const r=n.getBoundingClientRect();return (r.left+r.right)/2});
    assert.ok(Math.abs((boxes[0].left+boxes[1].right)/2-center)<1);
   }
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
   await page.close();
  }
  console.log('PASS desktop/mobile, both locales and offline: no video, centered compact actions, matching dialogs, cross/Escape/backdrop close and focus restoration, Zoom URLs, no overflow');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
