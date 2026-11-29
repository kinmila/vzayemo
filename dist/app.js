import {nextSession} from './time.mjs';
const lang=document.documentElement.lang;
function times(){document.querySelectorAll('.session').forEach(el=>{const hour=+el.querySelector('[data-hour]').dataset.hour;const date=nextSession(hour);const clock=zone=>new Intl.DateTimeFormat('en-GB',{...(zone?{timeZone:zone}:{}),hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(date);el.querySelector('.local-clock').textContent=clock();el.querySelector('.local-time').textContent=(lang==='uk'?'Ваш час · ':'Your time · ')+new Intl.DateTimeFormat(lang==='uk'?'uk-UA':'en-GB',{weekday:'short',day:'numeric',month:'short',timeZoneName:'short'}).format(date);el.querySelector('.utc-time').textContent=String(hour).padStart(2,'0')+':00 '+(lang==='uk'?'за Києвом':'Kyiv')+' · '+clock('UTC')+' UTC';});}times();setInterval(times,60000);
document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{const s=b.closest('details').querySelector('.copy-status');try{await navigator.clipboard.writeText(b.dataset.copy);s.textContent=b.dataset.done;}catch{s.textContent=(lang==='uk'?'Скопіюйте вручну: ':'Copy manually: ')+b.dataset.copy;}}));

const pronunciation=document.querySelector('.pronunciation');const audio=document.querySelector('#pronunciation-audio');
pronunciation?.addEventListener('click',async event=>{event.preventDefault();const status=document.querySelector('.audio-status');status.textContent='';try{audio.currentTime=0;pronunciation.setAttribute('aria-busy','true');await audio.play();}catch{status.textContent=lang==='uk'?'Не вдалося відтворити аудіо. Спробуйте ще раз.':'Audio could not play. Please try again.';pronunciation.removeAttribute('aria-busy');}});
audio?.addEventListener('ended',()=>pronunciation.removeAttribute('aria-busy'));
audio?.addEventListener('error',()=>pronunciation.removeAttribute('aria-busy'));

const menu=document.querySelector('.site-menu');
menu?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{if(link.dataset.locale){try{localStorage.setItem('vzayemo-language',link.dataset.locale);}catch{}}menu.open=false;}));
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menu?.open){menu.open=false;menu.querySelector('summary').focus();}});
document.addEventListener('click',event=>{if(menu?.open&&!menu.contains(event.target))menu.open=false;});

function updateCountdown(){
const box=document.querySelector('.countdown');if(!box)return;
const now=new Date();const dates=[9,22].map(hour=>nextSession(hour,now));const active=dates.some(date=>date<=now&&now-date<15*60000);const label=box.querySelector('.countdown-label');const value=box.querySelector('.countdown-value');
box.hidden=false;
if(active){label.textContent=lang==='uk'?'Взаємовчання триває':'Vzayemo-silence is happening now';value.textContent='';return;}
label.textContent=lang==='uk'?'Наступне взаємовчання за:':'Next Vzayemo-silence in:';
const seconds=Math.max(0,Math.ceil((Math.min(...dates.map(Number))-now.getTime())/1000));
value.textContent=[Math.floor(seconds/3600),Math.floor(seconds/60)%60,seconds%60].map(n=>String(n).padStart(2,'0')).join(':');
}
updateCountdown();setInterval(updateCountdown,1000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)updateCountdown();});
