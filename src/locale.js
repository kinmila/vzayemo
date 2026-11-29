(()=>{
const params=new URLSearchParams(location.search);const explicit=params.get('lang');
let saved;try{saved=localStorage.getItem('vzayemo-language');if(explicit==='en'||explicit==='uk'){localStorage.setItem('vzayemo-language',explicit);saved=explicit;}}catch{}
if(location.protocol==='file:'||explicit==='en'||explicit==='uk')return;
const file=location.pathname.split('/').pop();if(file!==''&&file!=='index.html')return;
const ukrainian=(navigator.languages||[navigator.language]).some(value=>/^uk(?:-|$)/i.test(value||''));
const target=saved==='en'?'en':saved==='uk'?'uk':ukrainian?'uk':'en';
if(target==='uk'){const url=new URL('uk.html',location.href);url.search=location.search;url.hash=location.hash.replace(/^#en-/, '#uk-');location.replace(url.href);}
})();
