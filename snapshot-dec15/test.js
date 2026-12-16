const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync('index.html','utf8');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let clip='';
function boot(url,st,prof){return new JSDOM(html,{runScripts:'dangerously',url:url||'https://x.test/',beforeParse(w){w.scrollTo=()=>{};w.print=()=>{w.__printed=true};
  Object.defineProperty(w.navigator,'clipboard',{value:{writeText:async t=>{clip=t;}}});
  if(st)w.localStorage.setItem('crs:intent:v1',st); if(prof)w.localStorage.setItem('crs:profile:v1',prof);}}).window;}
const set=(w,el,v)=>{const p=Object.getPrototypeOf(el);Object.getOwnPropertyDescriptor(p,'value').set.call(el,v);el.dispatchEvent(new w.Event(el.tagName==='SELECT'?'change':'input',{bubbles:true}));};
const b=(w,t)=>[...w.document.querySelectorAll('button,a')].find(x=>x.textContent.trim().startsWith(t));
const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m); if(!c)process.exitCode=1;};
(async()=>{
 // 1. profile prefill from another tool
 let w=boot(null,null,JSON.stringify({first:'Jordan',last:'Lee',grad:'2029',sport:'Soccer',team:"Women's / Girls'"})); await sleep(60);
 ok(w.document.getElementById('f1').value==='Jordan','prefills name from shared profile');
 ok(b(w,'Review and sign').disabled,'review disabled before complete');
 b(w,'On my own').click();
 b(w,'NCAA Division II').click(); b(w,'NCAA Division III').click(); await sleep(5);
 b(w,"Not sure yet").click(); await sleep(5);
 ok(w.document.querySelectorAll('.chip.on').length===1,'"open" clears other levels');
 b(w,'NCAA Division III').click(); b(w,'NAIA').click();
 ['Academics and my major','Playing time','Location','Cost and aid'].forEach(t=>b(w,t).click()); await sleep(5);
 ok([...w.document.querySelectorAll('.chip.on')].filter(c=>['Academics and my major','Playing time','Location','Cost and aid'].includes(c.textContent)).length===3,'matters capped at 3');
 [...w.document.querySelectorAll('input[name=start]')][0].click();
 set(w,w.document.getElementById('why'),'I love competing and want to study engineering while I play.');
 [...w.document.querySelectorAll('.own input')].forEach(i=>i.click());
 set(w,w.document.querySelector('input[aria-label=Name]'),'Dana Lee'); await sleep(10);
 ok(!b(w,'Review and sign').disabled,'review enabled when all parts done');
 b(w,'Review and sign').click(); await sleep(10);
 ok(b(w,'Sign my Intent to Play').disabled,'sign disabled without signature');
 set(w,w.document.getElementById('ss'),'Jordan Lee'); set(w,w.document.getElementById('ps'),'Dana Lee'); await sleep(5);
 b(w,'Sign my Intent to Play').click(); await sleep(20);
 const doc=w.document.getElementById('doc').textContent;
 ok(doc.includes("Jordan Lee")&&doc.includes("Women's / Girls' Soccer")&&doc.includes('NCAA Division III, NAIA'),'document filled');
 ok(w.document.body.textContent.includes('You own it.'),'signed state');
 b(w,'Print or save as PDF').click(); ok(w.__printed,'print called');
 set(w,w.document.getElementById('sw'),'Coach Rivera'); await sleep(5); b(w,'Add').click(); await sleep(10);
 ok(w.document.body.textContent.includes('1 shared'),'share recorded');
 const st=JSON.parse(w.localStorage.getItem('crs:intent:v1')); ok(st.signedOn&&st.shared.length===1,'saved to storage');
 const pr=JSON.parse(w.localStorage.getItem('crs:profile:v1')); ok(pr.first==='Jordan'&&pr.grad==='2029','profile shared back');
 // record tab
 [...w.document.querySelectorAll('.tb')].find(x=>x.textContent==='Record').click(); await sleep(10);
 b(w,'Copy note').click(); await sleep(10); console.log('  note:',clip);
 ok(clip.includes('signed')&&clip.includes('Coach Rivera'),'dashboard note');
 b(w,'Copy record').click(); await sleep(10);
 const rec=JSON.parse(clip); ok(rec.schema==='crr.record/v1'&&rec.framework.milestone==='CRR-L1-S01-M1'&&rec.status.complete,'record envelope');
 const saved=clip;
 // 2. import on a fresh device
 w=boot(); await sleep(50);
 [...w.document.querySelectorAll('.tb')].find(x=>x.textContent==='Record').click(); await sleep(10);
 w.document.querySelector('details:not([open]) summary'); w.document.querySelectorAll('details')[0].open=true;
 set(w,w.document.querySelector('textarea[aria-label="Saved record"]'),saved); await sleep(5);
 b(w,'Load it').click(); await sleep(20);
 ok(w.document.getElementById('doc')?.textContent.includes('Jordan Lee'),'import restores signed doc');
 // 3. school link with form
 w=boot('https://x.test/?org=Catoctin%20High%20School&type=school&form=https://forms.gle/abc123'); await sleep(50);
 ok(w.document.body.textContent.includes("You're using Intent to Play with Catoctin High School"),'org banner');
 ok(w.document.getElementById('f4').value==='Catoctin High School','school prefilled');
 // 4. bad form link is ignored
 w=boot('https://x.test/?org=Evil&form=https://evil.test/phish'); await sleep(50);
 const st2=JSON.parse(w.localStorage.getItem('crs:intent:v1')||'{}');
 ok(!w.document.body.textContent.includes('Open the school form'),'non-form URL ignored');
 // 5. signed school flow shows submit buttons
 const signedSchool=JSON.parse(saved);
 w=boot('https://x.test/?org=Catoctin%20High%20School&form=https://forms.gle/abc123'); await sleep(40);
 [...w.document.querySelectorAll('.tb')].find(x=>x.textContent==='Record').click(); await sleep(10);
 w.document.querySelectorAll('details')[0].open=true; set(w,w.document.querySelector('textarea[aria-label="Saved record"]'),saved); b(w,'Load it').click(); await sleep(20);
 const a=[...w.document.querySelectorAll('a')].find(x=>x.textContent.includes('Open the school form'));
 ok(a&&a.href==='https://forms.gle/abc123'&&a.rel.includes('noopener'),'school form button');
 b(w,'1 · Copy my answers').click(); await sleep(10); ok(clip.startsWith('Intent to Play · Jordan Lee'),'answers copied');
})();
