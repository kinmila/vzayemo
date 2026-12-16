const assert = require('node:assert/strict');
const {pathToFileURL} = require('node:url');
const {resolve} = require('node:path');
// Use an existing Playwright installation; no dependencies are downloaded.
const {chromium} = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
(async () => {
  const browser = await chromium.launch({headless:true, ...(process.env.CHROMIUM_PATH ? {executablePath:process.env.CHROMIUM_PATH} : {}), args:['--no-sandbox']});
  try {
    for (const file of ['dist/uk.html','delivery/Vzayemo-uk.html']) {
      for (const width of [320,390,1440]) {
        const page = await browser.newPage({viewport:{width,height:900}});
        await page.goto(pathToFileURL(resolve(file)).href);
        const result = await page.evaluate(() => {
          const panels = [...document.querySelectorAll('#uk-silence,#uk-ontology')];
          return {
            openingBorder:getComputedStyle(document.querySelector('#uk-principle')).borderBottomWidth,
            overflow: document.documentElement.scrollWidth > innerWidth,
            panels: panels.map(panel => {
              const r = panel.getBoundingClientRect(), s = getComputedStyle(panel);
              const content = [...panel.querySelectorAll('h2,p,button,.local-clock,.countdown')].filter(el => !el.closest('dialog') && el.getClientRects().length);
              return {border:s.borderTopWidth, bottom:s.borderBottomWidth, background:s.backgroundColor,
                contained:content.every(el => {const c=el.getBoundingClientRect();return c.left>=r.left && c.right<=r.right && c.top>=r.top && c.bottom<=r.bottom;})};
            }),
            gap:panels[1].getBoundingClientRect().top-panels[0].getBoundingClientRect().bottom,
            scheduleBorder:getComputedStyle(document.querySelector('.schedule-board')).borderTopWidth,
            scheduleBackground:getComputedStyle(document.querySelector('.schedule-board')).backgroundColor,
            contactsBorder:getComputedStyle(document.querySelector('#uk-contacts')).borderTopWidth
          };
        });
        assert.equal(result.overflow,false);
        assert.equal(result.openingBorder,'0px');
        assert.equal(result.panels.length,2);
        for (const panel of result.panels) {
          assert.equal(panel.border,'1px'); assert.equal(panel.bottom,'1px');
          assert.equal(panel.background,'rgba(232, 229, 223, 0.06)');
          assert.equal(panel.contained,true);
        }
        assert(result.gap>=24);
        assert.equal(result.scheduleBorder,'1px');
        assert.equal(result.scheduleBackground,'rgb(27, 27, 27)');
        assert.equal(result.contactsBorder,'0px');
        await page.locator('[data-dialog="audience"]').click();
        assert(await page.locator('#audience').isVisible());
        await page.keyboard.press('Escape');
        for (const id of ['participation-morning','participation-evening']) {
          await page.locator('[data-dialog="'+id+'"]').click();
          const dialog=page.getByRole('dialog',{name:'До взаємомовчання',exact:true});
          assert(await dialog.isVisible());
          assert.equal(await dialog.locator('h2').count(),0);
          const link=dialog.getByRole('link',{name:'До взаємомовчання',exact:true});
          assert(await link.isVisible());
          assert.equal(await link.getAttribute('href'),'https://us05web.zoom.us/j/89806841122');
          await page.keyboard.press('Escape');
        }
        assert.equal(await page.locator('#audience h2,#method h2').count(),2);
        if(process.env.PANEL_SCREENSHOT && file==='dist/uk.html' && width===390)
          await page.screenshot({path:process.env.PANEL_SCREENSHOT,fullPage:true});
        console.log(file,width,'PASS');
        await page.close();
      }
    }
  } finally { await browser.close(); }
})().catch(error => { console.error(error);process.exitCode=1; });
