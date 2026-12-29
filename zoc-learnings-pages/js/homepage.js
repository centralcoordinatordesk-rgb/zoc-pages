(() => {
const root=document.querySelector('.zh'),$=s=>root.querySelector(s),$$=s=>[...root.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* course tabs and arrows */
const tabs=$$('.tabs button'),nx=$$('.nx'),live=()=>$('.track:not([hidden])');
const ends=()=>{const t=live();nx[0].disabled=8>t.scrollLeft;nx[1].disabled=t.scrollLeft+t.clientWidth>t.scrollWidth-12};
const pick=b=>{tabs.forEach(t=>{const on=t===b;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!on});ends()};
tabs.forEach((b,n)=>{b.onclick=()=>pick(b);b.onkeydown=e=>{if(/Arrow(Left|Right)/.test(e.key)){const o=tabs[1-n];pick(o);o.focus()}}});
nx.forEach(b=>{b.onclick=()=>{const t=live();t.scrollBy({left:b.dataset.d*(t.firstElementChild.offsetWidth+20),behavior:'smooth'})}});
$$('.track').forEach(t=>t.addEventListener('scroll',ends,{passive:true}));addEventListener('resize',ends);pick(tabs[0]);
/* scrolling rows: repeat each row once so it loops */
$$('.mq').forEach(m=>{const c=m.firstElementChild.cloneNode(true);c.setAttribute('aria-hidden','true');m.append(c)});
$$('.pz').forEach(b=>{b.onclick=()=>{const s=b.closest('section').querySelector('.mq').classList.toggle('stop'),t=b.querySelector('span');b.setAttribute('aria-pressed',s);t.textContent=t.textContent.replace(/Pause|Play/,s?'Play':'Pause')}});
/* office map */
const O={"uae": {"c": "Dubai", "a": "7th Floor, Al Fahidi Heights, Al Musallah Tower, Khalid Bin Al Waleed Road, Bur Dubai, UAE", "z": "Asia/Dubai", "p": [630.8, 205.7]}, "usa": {"c": "New Jersey", "a": "101 Hampshire Drive, Plainsboro Township, New Jersey 08536, USA", "z": "America/New_York", "p": [267.1, 146.9]}, "india": {"c": "Navi Mumbai", "a": "BSEL Tech Park, Opp. Vashi Station, Sector 30A, Vashi, Navi Mumbai 400703, India", "z": "Asia/Kolkata", "p": [680.4, 229.8]}, "uk": {"c": "London", "a": "60 Tottenham Court Rd, Area 1/1, Fitzrovia, London, W1T 2EW, UK", "z": "Europe/London", "p": [475.6, 103.3]}, "de": {"c": "Düsseldorf", "a": "Businesscenter Heerdt, Monschauer Str. 12, 40549 Düsseldorf, Germany", "z": "Europe/Berlin", "p": [494.8, 104.4]}},ks=Object.keys(O),lab=$('.lab'),opz=$('.opz'),order=['uae','india','usa','uk','de'];
let cur='uae',run=!calm;
const time=()=>{$('.office time').textContent=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:O[cur].z}).format()};
const show=k=>{cur=k;const o=O[k],m=600>innerWidth?1.9:1;
ks.forEach(q=>document.getElementById('zh-'+q).setAttribute('aria-pressed',q===k));
$$('.pin').forEach(e=>e.classList.toggle('on',e.dataset.k===k));
$('.oc').textContent=o.c;$('.oa').textContent=o.a;$('.of').replaceChildren(document.querySelector('#zh-'+k+' svg').cloneNode(true));
const t=lab.querySelector('text'),r=lab.querySelector('rect');t.textContent=o.c;const w=t.getComputedTextLength()+30;r.setAttribute('width',w);r.setAttribute('x',-w/2);
lab.setAttribute('transform',`translate(${o.p[0]} ${o.p[1]-(m>1?52:36)}) scale(${m})`);time()};
const setRun=v=>{run=v;opz.setAttribute('aria-pressed',!v)};
ks.forEach(k=>{document.getElementById('zh-'+k).onclick=()=>{setRun(false);show(k)}});
$$('.pin').forEach(p=>{p.onclick=()=>{setRun(false);show(p.dataset.k)}});
opz.onclick=()=>setRun(!run);setRun(run);show(cur);addEventListener('resize',()=>show(cur));
setInterval(()=>{if(run)show(order[(order.indexOf(cur)+1)%order.length]);else time()},4500);
})();
