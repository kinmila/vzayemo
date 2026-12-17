const assert = require('node:assert/strict');
const { readFileSync, lstatSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');

const dist = join(__dirname, 'dist');
const read = (file) => readFileSync(join(dist, file), 'utf8');

test('only the intended site files are eligible for upload', () => {
  assert.ok(lstatSync(dist).isDirectory());
  assert.deepEqual(read('.assetsignore').trim().split(/\r?\n/), [
    '/*',
    '!/index.html',
    '!/uk.html',
    '!/app.js',
    '!/style.css',
    '!/earth-orbit.webp',
    '!/social-uk.png',
    '!/social-en.png',
    '!/time.mjs',
    '!/meeting.mp4',
    '!/vzayemo-uk.mp3',
    '!/robots.txt',
  ]);

  for (const file of read('.assetsignore').matchAll(/^!\/(.+)$/gm)) {
    assert.ok(lstatSync(join(dist, file[1])).isFile(), file[1]);
  }
});

test('locale pages and indexing directives survive the static build', () => {
  for (const [file, lang, opposite] of [
    ['index.html', 'en', 'uk.html?lang=uk'],
    ['uk.html', 'uk', 'index.html?lang=en'],
  ]) {
    const html = read(file);
    assert.ok(html.includes(`<html lang="${lang}">`));
    assert.ok(html.includes('<meta name="robots" content="noindex,nofollow,noarchive">'));
    assert.ok(html.includes(`href="${opposite}"`));
  }
  assert.equal(read('robots.txt'), 'User-agent: *\nDisallow: /\n');
  assert.equal(read('_headers'), '/*\n  X-Robots-Tag: noindex, nofollow, noarchive\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: no-referrer\n');
});

test('Workers keeps literal HTML paths, serves the root, and disables fallback', () => {
  const { assets, main } = JSON.parse(readFileSync(join(__dirname, 'wrangler.jsonc'), 'utf8'));
  assert.equal(main, undefined);
  assert.equal(assets.directory, './dist');
  assert.equal(assets.html_handling, 'none');
  assert.equal(assets.not_found_handling, 'none');
  assert.equal(read('_redirects'), '/ /index.html 200\n');
});

test('the orbital backdrop is a local WebP copied into the static build', () => {
  const image = readFileSync(join(dist, 'earth-orbit.webp'));
  assert.equal(image.toString('ascii', 0, 4), 'RIFF');
  assert.equal(image.toString('ascii', 8, 12), 'WEBP');
  assert.deepEqual(image, readFileSync(join(__dirname, 'src', 'earth-orbit.webp')));
  assert.match(read('style.css'), /url\("earth-orbit\.webp"\)/);
});

 test('orbital background stays fixed independently of scrolling content', () => {
  assert.match(read('style.css'), /body::before\s*\{[^}]*position: fixed;[^}]*inset: 0;[^}]*pointer-events: none;/);
});

test('Ukrainian copy and accessible native dialogs match the requested text', () => {
  const html = read('uk.html');
  const copy = JSON.parse(readFileSync(join(__dirname, 'source-copy.json'), 'utf8'));
  for (const paragraph of [...copy.ukPrinciple, ...copy.ukForWhom, ...copy.ukHow]) assert.ok(html.includes(paragraph));
  assert.match(html, /class="brand">Взаємо<\/a>/);
  assert.match(html, /<h2 >Практика Взаємомовчання<\/h2>/);
  for (const removed of ['Кожного вечора й ранку', 'Ваш браузер не підтримує відео.', 'Це не молитва']) assert.ok(!html.includes(removed));
  for (const id of ['audience', 'method']) {
    assert.ok(html.includes(`data-dialog="${id}" aria-haspopup="dialog" aria-controls="${id}"`));
    assert.ok(html.includes(`<dialog id="${id}" aria-labelledby="${id}-title">`));
  }
  assert.ok(html.includes('showModal()'));
  assert.ok(html.includes('<form method="dialog">'));
  assert.ok(read('index.html').includes('practice-actions'));
});

test('Ukrainian session disclosures, ontology and contacts', () => {
 const html=read('uk.html'); const copy=JSON.parse(readFileSync(join(__dirname,'source-copy.json'),'utf8'));
 for(const text of [...copy.ukParticipation,...copy.ukOntology,copy.ukDefinition,copy.ukOntologyClosing]) assert.ok(html.includes(text));
 assert.equal((html.match(/>До взаємомовчання<\/button>/g)||[]).length,2);
 for(const text of ['21-55','22-00','22-15','id="uk-ontology"','id="uk-contacts"','Клуб Суверенів “Landmaker”','const dates=[8,22]','data-hour="8"']) assert.ok(html.includes(text));
 assert.ok(!html.includes('Для не членів клубу')); assert.ok(!html.includes('Як долучитися'));
});


test('retired sections and navigation are absent in both locales, including offline', () => {
  for (const html of [read('uk.html'), readFileSync(join(__dirname, 'delivery/Vzayemo-uk.html'), 'utf8')]) {
    for (const removed of ['id="uk-about"', 'href="#uk-about"', 'id="uk-gift"', 'href="#uk-gift"', 'Хто ми', 'rainmaker.school', 'Реквізити для взаємодарування', '43744159', 'Фонд Непізнаваного', 'data-copy=', 'class="bank"', 'class="fund"']) assert.ok(!html.includes(removed), removed);
    for (const id of ['uk-principle', 'uk-silence', 'uk-schedule', 'uk-ontology', 'uk-contacts']) assert.ok(html.includes(`id="${id}"`), id);
    const ids = new Set([...html.matchAll(/id="([^"]+)"/g)].map(match => match[1]));
    for (const match of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.has(match[1]), match[1]);
  }
  for (const html of [read('index.html'), readFileSync(join(__dirname, 'delivery/Vzayemo.html'), 'utf8')]) {
    for (const removed of ['id="en-about"', 'id="en-gift"', 'rainmaker.school', '43744159', 'data-copy=']) assert.ok(!html.includes(removed), removed);
  }
});

test('centered actions precede schedule and modal close is an accessible corner cross', () => {
  const html = read('uk.html');
  assert.ok(html.indexOf('class="practice-actions"') < html.indexOf('class="schedule-board"'));
  assert.match(html, /class="dialog-close" aria-label="Закрити"><span aria-hidden="true">×<\/span><\/button>/);
  assert.ok(!html.includes('Закрити ×'));
  assert.match(html, /justify-content:center;flex-wrap:wrap/);
  assert.match(html, /\.dialog-close\{position:absolute;top:12px;right:12px/);
  const css = read('style.css');
  assert.match(css, /h1,h2,h3,h4,h5,h6\{ text-align:center \}/);
  assert.match(css, /button\{ display:block;margin-inline:auto \}/);
});

test('video is retired in both locales and offline, while media is preserved', () => {
  for (const html of [read('uk.html'), read('index.html'), ...['Vzayemo-uk.html','Vzayemo.html'].map(f=>readFileSync(join(__dirname,'delivery',f),'utf8'))]) {
    assert.ok(!html.includes('<video'));
    assert.ok(!html.includes('data:video/'));
  }
  assert.ok(lstatSync(join(dist,'meeting.mp4')).isFile());
  assert.match(read('style.css'), /\.practice-actions > button\{ margin-inline:0 \}/);
});
test('both Ukrainian disclosures start closed and contain the original Zoom destination', () => {
  const blocks=[...read('uk.html').matchAll(/<div class="participation">([\s\S]*?)<\/dialog><\/div>/g)];
  assert.equal(blocks.length,2);
  for(const [i,match] of blocks.entries()) {
    assert.ok(match[1].includes('>До взаємомовчання</button>'));
    assert.ok(match[1].includes('href="https://us05web.zoom.us/j/89806841122">До взаємомовчання</a>'));
    assert.ok(match[1].includes('aria-label="До взаємомовчання"'));
    assert.ok(!match[1].includes('<h2'));
    for(const time of i?['21-55','22-00','22-15']:['07-55','08-00','08-15']) assert.ok(match[1].includes(time));
  }
});


test('Ukrainian definition appears once directly below practice heading, outside dialogs', () => {
  const definition = 'Взаємомовчання - практика глибинного сутнісного спілкування у внутрішній тиші.';
  for (const html of [read('uk.html'), readFileSync(join(__dirname, 'delivery/Vzayemo-uk.html'), 'utf8')]) {
    assert.equal(html.split("<body>")[1].split(definition).length - 1, 1);
    assert.ok(html.includes(`<h2 >Практика Взаємомовчання</h2><p >${definition}</p><div class="practice-actions">`));
    for (const id of ['participation-morning', 'participation-evening']) {
      const dialog = html.match(new RegExp(`<dialog id="${id}"[\\s\\S]*?</dialog>`));
      assert.ok(dialog, id);
      assert.ok(!dialog[0].includes(definition), id);
    }
  }
});

test('the Ukrainian opening-to-practice boundary remains tightened', () => {
  assert.ok(read('style.css').includes('#uk-principle{padding-bottom:11px}'));
  assert.ok(read('style.css').includes('@media(max-width:600px){#uk-principle{padding-bottom:3px}}'));
  assert.match(read('style.css'), /#uk-principle\s*\+\s*#uk-silence\s*\{margin-top:8px\}/);
  assert.match(read('uk.html'), /id="uk-principle"[\s\S]*?<\/section><section class="section" id="uk-silence"/);
});

 test('translated copy, ordered unique navigation and matching structure',()=>{
 const copy=JSON.parse(readFileSync(join(__dirname,'source-copy.json'),'utf8'));
 for(const lang of ['en','uk']){const html=read(lang==='en'?'index.html':'uk.html');
 for(const key of ['Principle','ForWhom','How','Participation','Ontology','Definition','OntologyClosing']){for(const text of [copy[lang+key]].flat())assert.ok(html.includes(text),text);}
 for(const nav of html.matchAll(/<nav[^>]*>([\s\S]*?)<\/nav>/g)){const anchors=[...nav[1].matchAll(/href="#([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(anchors).size,anchors.length);const positions=anchors.map(id=>html.indexOf('id="'+id+'"'));assert.ok(positions.every((p,i)=>p>=0&&(!i||p>positions[i-1])));}
 assert.equal((html.match(/mailto:vzayemo@gmail.com/g)||[]).length,1);
 assert.equal((html.match(/<dialog /g)||[]).length,4);
 }
});

test('approved English copy, labels and participation times are exact',()=>{
 const copy=require('./source-copy.json'), approved=require('./approved-en-copy.json');
 for(const [key,value] of Object.entries(approved)) assert.deepEqual(copy[key],value,key);
 const html=read('index.html');
 for(const label of ['The practice of Vzayemo-Silence','The Practice','Schedule','The Vzayemo Principle','Contact','Get in touch','Landmaker — Club of Sovereigns','Every day · 15 minutes','Our next session begins in:','We’re sitting in silence now']) assert.ok(html.includes(label),label);
 for(const nav of html.matchAll(/<nav[^>]*>([\s\S]*?)<\/nav>/g)){
  assert.deepEqual([...nav[1].matchAll(/href="#[^"]+">([^<]+)<\/a>/g)].map(m=>m[1]),['The Practice','Schedule','The Vzayemo Principle','Contact']);
 }
 const blocks=[...html.matchAll(/<div class="participation">([\s\S]*?)<\/dialog><\/div>/g)];
 assert.equal(blocks.length,2);
 blocks.forEach(([_,body],i)=>{
  assert.ok(body.includes('>Join us in silence</button>'));
  assert.ok(body.includes('aria-label="Join us in silence"'));
  assert.ok(body.includes('href="https://us05web.zoom.us/j/89806841122">Join us on Zoom</a>'));
  assert.ok(!body.includes('<h2'));
  for(const paragraph of approved.enParticipation){
   const expected=i?paragraph.replaceAll('08:00','22:00').replaceAll('08:15','22:15').replaceAll('07:55','21:55'):paragraph;
   assert.ok(body.includes('<p>'+expected+'</p>'),expected);
  }
  assert.doesNotMatch(body,/08-00|08-15|07-55/);
  if(i) assert.doesNotMatch(body,/08:00|08:15|07:55/);
 });
});

test('localized developer credit appears once without footer navigation in site and offline pages', () => {
  for (const [lang, prefix, site, offline] of [
    ['en', 'Website developed by', 'index.html', 'Vzayemo.html'],
    ['uk', 'Сайт розроблено', 'uk.html', 'Vzayemo-uk.html'],
  ]) {
    for (const path of [join(dist, site), join(__dirname, 'delivery', offline)]) {
      const html = readFileSync(path, 'utf8');
      const credit = '<p class="footer-credit">'+prefix+' <a href="https://turkov.ch/">Serhii "KM" Turkov</a>.</p>';
      assert.equal(html.split('class="footer-credit"').length - 1, 1, path);
      assert.equal(html.split('https://turkov.ch/').length - 1, 1, path);
      assert.ok(html.includes('<footer>'+credit+'</footer>'), path);
      assert.doesNotMatch(html, /class="footer-nav"/);
      const header = html.match(/<header[\s\S]*?<\/header>/)[0];
      for (const id of ['silence','schedule','ontology','contacts']) {
        assert.ok(header.includes('href="#'+lang+'-'+id+'"'), path);
      }
      assert.equal(html.split('Serhii "KM" Turkov').length - 1, 1, path);
      assert.ok(!html.includes(lang === 'en' ? 'Сайт розроблено' : 'Website developed by'), path);
    }
  }
});

test('localized static social metadata and distinct 1200x630 PNG covers', async () => {
  const {socialMetadata,ukDescription,canonicalOrigin} = await import('./src/social.mjs');
  const copy = require('./source-copy.json');
  assert.equal(copy.enDefinition,require('./approved-en-copy.json').enDefinition);
  for (const [lang,file] of [['uk','uk.html'],['en','index.html']]) {
    const html=read(file);
    const description=lang==='uk'?ukDescription:copy.enDefinition;
    for(const key of ['description','og:description','twitter:description'])
      assert.ok(html.includes(`="${key}" content="${description}">`));
    assert.ok(html.includes(`property="og:locale" content="${lang==='uk'?'uk_UA':'en_US'}"`));
    const origin=process.env.SITE_ORIGIN || canonicalOrigin;
    const title=lang==='uk'?'Взаємо — Практика Взаємомовчання':'Vzayemo — The practice of Vzayemo-Silence';
    for (const document of [html,readFileSync(join(__dirname,'delivery',lang==='uk'?'Vzayemo-uk.html':'Vzayemo.html'),'utf8')]) {
      assert.ok(document.includes(`property="og:title" content="${title}"`));
      assert.ok(document.includes(`name="twitter:title" content="${title}"`));
      assert.ok(document.includes(`rel="canonical" href="${origin}/${file}"`));
      assert.ok(document.includes(`property="og:url" content="${origin}/${file}"`));
      assert.ok(document.includes(`property="og:image" content="${origin}/social-${lang}.png"`));
      assert.ok(document.includes(`name="twitter:image" content="${origin}/social-${lang}.png"`));
      assert.ok(!document.includes(`/social-${lang==='uk'?'en':'uk'}.png`));
      assert.ok(document.includes('property="og:image:width" content="1200"'));
      assert.ok(document.includes('property="og:image:height" content="630"'));
    }
    const tags=socialMetadata(lang,copy,'https://example.test');
    assert.ok(tags.includes(`property="og:image" content="https://example.test/social-${lang}.png"`));
    assert.ok(tags.includes(`name="twitter:image" content="https://example.test/social-${lang}.png"`));
    assert.ok(tags.includes('content="summary_large_image"'));
    assert.ok(tags.includes('content="image/png"'));
    const png=readFileSync(join(dist,`social-${lang}.png`));
    assert.equal(png.subarray(1,4).toString(),'PNG');
    assert.equal(png.readUInt32BE(16),1200);assert.equal(png.readUInt32BE(20),630);
    assert.deepEqual(png,readFileSync(join(__dirname,`src/social-${lang}.png`)));
    assert.ok(!socialMetadata(lang,copy,'').includes('property="og:image"'));
  }
  assert.throws(()=>socialMetadata('en',copy,'http://example.test'));
});
