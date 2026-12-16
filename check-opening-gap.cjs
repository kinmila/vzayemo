const assert = require('node:assert/strict');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
(async () => {
  const browser = await chromium.launch({headless:true});
  try {
    for (const file of ['dist/uk.html','delivery/Vzayemo-uk.html']) {
      for (const width of [390,1440]) {
        const page = await browser.newPage({viewport:{width,height:900}});
        await page.goto(pathToFileURL(path.resolve(file)).href);
        const measure = () => page.evaluate(() => {
          const p = document.querySelector('#uk-principle p').getBoundingClientRect();
          const section = document.querySelector('#uk-principle').getBoundingClientRect();
          const panel = document.querySelector('#uk-silence').getBoundingClientRect();
          return {gap:panel.top-p.bottom, separation:panel.top-section.bottom};
        });
        const after = await measure();
        const baseline = await page.addStyleTag({content:'#uk-principle{padding-bottom:36px}@media(max-width:600px){#uk-principle{padding-bottom:28px}}'});
        const before = await measure();
        await baseline.evaluate(el => el.remove());
        assert.equal(before.gap,width===390?54:62);
        assert.equal(after.gap,process.env.BASELINE?before.gap:before.gap-25);
        assert(after.separation>=0);
        console.log({file,width,before,after});
        await page.close();
      }
    }
  } finally { await browser.close(); }
})().catch(error => {console.error(error);process.exitCode=1;});
