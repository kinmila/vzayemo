const assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {pathToFileURL}=require('node:url');
const {resolve}=require('node:path');
(async()=>{const browser=await chromium.launch({headless:true,args:['--no-sandbox']});try{
for(const file of ['dist/index.html','dist/uk.html','delivery/Vzayemo.html','delivery/Vzayemo-uk.html'])for(const width of [320,390,1440]){
const page=await browser.newPage({viewport:{width,height:900},timezoneId:'America/New_York'});
await page.clock.install({time:new Date('2026-12-17T00:00:00Z')});
await page.goto(pathToFileURL(resolve(file)).href);
assert.equal(await page.locator('.local-clock').first().textContent(),'01:00');
assert.equal(await page.locator('.countdown').isVisible(),true);
assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
for(const id of ['audience','method','participation-morning','participation-evening']){await page.locator(`[data-dialog="${id}"]`).click();assert.equal(await page.locator(`#${id}`).evaluate(d=>d.open),true);await page.keyboard.press('Escape');assert.equal(await page.locator(`#${id}`).evaluate(d=>d.open),false);}
const styles=await page.locator('section').evaluateAll(ss=>ss.slice(1).map(s=>{const c=getComputedStyle(s);return [c.backgroundColor,c.borderTopWidth,c.borderRadius]}));assert.deepEqual(styles[0],styles[1]);assert.deepEqual(styles[0],styles[2]);
await page.locator('.site-menu summary').click();await page.locator('.site-menu a[href$="-ontology"]').click();assert.ok(page.url().endsWith('-ontology'));
await page.locator('.site-menu summary').click();await page.locator('[data-locale]').click();assert.ok(await page.locator('.practice-actions').isVisible());await page.close();
}console.log('Both locales, desktop/mobile, offline navigation, clocks, panels, dialogs and overflow passed');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
