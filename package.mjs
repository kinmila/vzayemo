import {readFile,writeFile,mkdir} from 'node:fs/promises';
await mkdir('delivery',{recursive:true});
const earth = (await readFile('dist/earth-orbit.webp')).toString('base64');
const css = (await readFile('dist/style.css', 'utf8'))
  .replace('url("earth-orbit.webp")', `url("data:image/webp;base64,${earth}")`);
for (const lang of ['en','uk']) {
let html=await readFile('dist/'+(lang==='uk'?'uk.html':'index.html'),'utf8');const time=(await readFile('dist/time.mjs','utf8')).replaceAll('export function','function');const app=(await readFile('dist/app.js','utf8')).replace("import {nextSession} from './time.mjs';",'');const audio=(await readFile('dist/vzayemo-uk.mp3')).toString('base64');html=html.replace('<link rel="stylesheet" href="style.css">','<style>'+css+'</style>').replace('<script type="module" src="app.js"></script>','').replace('</body>',''+'</body>');html=html.replaceAll('src="vzayemo-uk.mp3"','src="data:audio/mpeg;base64,'+audio+'"').replaceAll('href="vzayemo-uk.mp3"','href="data:audio/mpeg;base64,'+audio+'"');html=html.replace(/(<meta\b[^>]*>|<link rel="canonical"[^>]*>)|index\.html|uk\.html/g,(match,meta)=>meta || (match==='index.html'?'Vzayemo.html':'Vzayemo-uk.html'));await writeFile('delivery/'+(lang==='uk'?'Vzayemo-uk.html':'Vzayemo.html'),html);
}console.log('Packaged both language files');