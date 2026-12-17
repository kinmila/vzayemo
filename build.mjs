import {socialMetadata} from './src/social.mjs';
import {nextSession} from './src/time.mjs';
import {mkdir,writeFile,copyFile,readFile} from 'node:fs/promises';
const zoom='https://us05web.zoom.us/j/89806841122';
const copy=JSON.parse(await readFile('source-copy.json','utf8'));
const labels={uk:['Взаємо','Практика Взаємомовчання','Для кого?','Як робимо?','Закрити','До взаємомовчання','Онтологія','Онтологічна база','Контакти','Контакти:','Емейл:','Клуб Суверенів “Landmaker”','Розклад','Щодня · 15 хвилин','Ранкова','Вечірня','за Києвом','Наступне взаємовчання за:','Відкрити меню','Розділи сайту','Меню внизу сторінки'],en:['Vzayemo','The practice of Vzayemo-Silence','Who is it for?','How do we practise?','Close','Join us in silence','The Vzayemo Principle','The Vzayemo Principle','Contact','Get in touch','Email:','Landmaker — Club of Sovereigns','Schedule','Every day · 15 minutes','Morning','Evening','Kyiv time','Our next session begins in:','Open menu','Site sections','Footer navigation']};
const ukDialogAssets = `<style>.practice-actions{display:flex;justify-content:center;flex-wrap:wrap;gap:16px;margin:24px 0}dialog{box-sizing:border-box;width:min(640px,calc(100% - 32px));max-height:85dvh;overflow:auto;padding:64px 24px 24px;background:#111827;color:#eee;border:1px solid #777;border-radius:8px}dialog::backdrop{background:#000b}.dialog-close{position:absolute;top:12px;right:12px;display:flex;align-items:center;justify-content:center;width:44px;height:44px;margin:0;padding:0;font-size:28px;line-height:1}dialog p{line-height:1.65}.participation dialog{text-align:left}.participation>button{max-width:100%;white-space:normal;margin-inline:auto}</style><script>document.querySelectorAll('[data-dialog]').forEach(button=>button.addEventListener('click',()=>document.getElementById(button.dataset.dialog).showModal()));document.querySelectorAll('dialog').forEach(dialog=>dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}}));</script>`;

function page(l){
 const t=labels[l], c=key=>copy[l+key], paras=items=>items.map(p=>`<p>${p}</p>`).join('');
 const link=(id,label)=>`<a href="#${l}-${id}">${label}</a>`;
 const nav=()=>link('silence',l==='en'?'The Practice':t[1])+link('schedule',t[12])+link('ontology',t[6])+link('contacts',t[8]);
 const dialog=(id,title,content,heading=true)=>`<dialog id="${id}" ${heading?`aria-labelledby="${id}-title"`:`aria-label="${title}"`}><form method="dialog"><button class="dialog-close" aria-label="${t[4]}"><span aria-hidden="true">×</span></button></form>${heading?`<h2 id="${id}-title">${title}</h2>`:''}${content}</dialog>`;
 const trigger=(id,title)=>`<button type="button" data-dialog="${id}" aria-haspopup="dialog" aria-controls="${id}">${title}</button>`;
 const section=(id,body)=>`<section class="section" id="${l}-${id}"><div class="body">${body}</div></section>`;
 const sessions=[8,22].map((hour,i)=>{
 const id=i?'participation-evening':'participation-morning';
 const text=c('Participation').map(p=>i?p.replaceAll('08-00','22-00').replaceAll('08-15','22-15').replaceAll('07-55','21-55').replaceAll('08:00','22:00').replaceAll('08:15','22:15').replaceAll('07:55','21:55'):p);
 return `<div class="session"><span>${t[14+i]}</span><strong class="local-clock" data-hour="${hour}">${String(hour).padStart(2,'0')}:00 ${t[16]}</strong><p class="utc-time small" data-hour="${hour}">${new Intl.DateTimeFormat('en-GB',{timeZone:'UTC',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(nextSession(hour))} UTC · ${nextSession(hour).toISOString().slice(0,10)}</p><div class="participation">${trigger(id,t[5])}${dialog(id,t[5],paras(text)+`<p><a href="${zoom}">${l==='en'?'Join us on Zoom':t[5]}</a></p>`,false)}</div></div>`;
 }).join('');
 return `<article id="${l}" lang="${l}" class="locale"><header><h1><a href="${l==='uk'?'uk.html':'index.html'}" class="brand">${t[0]}</a>${l==='en'?'<a href="vzayemo-uk.mp3" class="pronunciation" aria-label="Listen to the Ukrainian pronunciation of Vzayemo">♪</a><audio id="pronunciation-audio" preload="none" src="vzayemo-uk.mp3"></audio><span class="audio-status small" role="status" aria-live="polite"></span>':''}</h1><details class="site-menu"><summary aria-label="${t[18]}">☰</summary><nav aria-label="${t[19]}">${nav()}<div class="languages"><a href="${l==='uk'?'index.html?lang=en':'uk.html?lang=uk'}" data-locale="${l==='uk'?'en':'uk'}" lang="${l==='uk'?'en':'uk'}" hreflang="${l==='uk'?'en':'uk'}">${l==='uk'?'En':'Укр'}</a></div></nav></details></header><main>`+
 section('principle',paras(c('Principle')))+
 section('silence',`<h2 >${t[1]}</h2><p >${c('Definition')}</p><div class="practice-actions">${[['audience',2,'ForWhom'],['method',3,'How']].map(([id,n,key])=>trigger(id,t[n])+dialog(id,t[n],paras(c(key)))).join('')}</div><div class="schedule-board"><p class="countdown" id="${l}-schedule" hidden><span class="countdown-label">${t[17]}</span> <span class="countdown-value" role="timer" aria-live="off"></span></p><p class="eyebrow schedule-label">${t[13]}</p><div class="schedule">${sessions}</div></div>`)+
 section('ontology',`<h2>${t[7]}</h2>${paras(c('Ontology'))}<p class="ontology-callout">${c('OntologyClosing')}</p>`)+
 section('contacts',`<h2>${t[9]}</h2><p>${t[10]} <a href="mailto:vzayemo@gmail.com">vzayemo@gmail.com</a></p><p>${t[11]}</p>`)+
 `</main><footer><nav class="footer-nav" aria-label="${t[20]}">${nav()}</nav><p class="footer-credit">${l==='uk'?'Сайт розроблено':'Website developed by'} <a href="https://turkov.ch/">Serhii "KM" Turkov</a>.</p></footer></article>`;
}
const app=(await readFile('src/time.mjs','utf8')).replaceAll('export function','function')+'\n'+(await readFile('src/app.js','utf8')).replace("import {nextSession} from './time.mjs';",'');
const localeScript=await readFile('src/locale.js','utf8');
await mkdir('dist',{recursive:true});
for (const l of ['en','uk']) {
const html='<!doctype html><html lang="'+l+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+socialMetadata(l,copy)+'<meta name="robots" content="noindex,nofollow,noarchive"><script>'+localeScript+'</script><title>Vzayemo — '+(l==='uk'?'Практика Взаємомовчання':'Vzayemo-silence')+'</title><link rel="alternate" hreflang="en" href="index.html"><link rel="alternate" hreflang="uk" href="uk.html"><link rel="stylesheet" href="style.css"><script type="module" src="app.js"></script></head><body>'+page(l)+ukDialogAssets+'</body></html>';
await writeFile('dist/'+(l==='uk'?'uk.html':'index.html'),html.replace('<script type="module" src="app.js"></script>','').replace('</body>','<script>'+app+'</script></body>'));
}
for(const f of ['style.css','app.js','time.mjs','meeting.mp4','vzayemo-uk.mp3','earth-orbit.webp','social-uk.png','social-en.png'])await copyFile('src/'+f,'dist/'+f);
await writeFile('dist/robots.txt','User-agent: *\nDisallow: /\n');console.log('Built English and Ukrainian preview');

for (const file of ['.assetsignore', '_headers', '_redirects']) {
  await copyFile('static/'+file, 'dist/'+file);
}
