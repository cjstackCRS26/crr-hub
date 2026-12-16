const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync('index.html','utf8');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let clip='';
function boot(seed){return new JSDOM(html,{runScripts:'dangerously',url:'https://x.test/',beforeParse(w){w.scrollTo=()=>{};
  Object.defineProperty(w.navigator,'clipboard',{value:{writeText:async t=>{clip=t;}}});
  Object.entries(seed||{}).forEach(([k,v])=>w.localStorage.setItem(k,typeof v==='string'?v:JSON.stringify(v)));}}).window;}
const set=(w,el,v)=>{const p=Object.getPrototypeOf(el);Object.getOwnPropertyDescriptor(p,'value').set.call(el,v);el.dispatchEvent(new w.Event(el.tagName==='SELECT'?'change':'input',{bubbles:true}));};
const b=(w,t)=>[...w.document.querySelectorAll('button')].find(x=>x.textContent.trim().startsWith(t));
const tab=(w,t)=>[...w.document.querySelectorAll('.tb')].find(x=>x.textContent.startsWith(t)).click();
const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m); if(!c)process.exitCode=1;};
const txt=w=>w.document.body.textContent;
(async()=>{
 const profile={first:'Jordan',last:'Lee',grad:'2028',sport:'Soccer',position:'Center back',school:'Catoctin High School'};
 const discover={topStrengths:['Composure under pressure','Reading the game','Communication'],signature:['Tackling','Aerial duels','Long passing'],traits:['Calm','Determined'],why:'I want to compete at the next level and study engineering.',stmt:{adj:'determined',known:'winning every header',matters:'playing college soccer'}};
 let w=boot({'crs:profile:v1':profile,'crs:discover:v1':discover}); await sleep(60);
 ok(txt(w).includes('Found your Discover Assessment'),'discover detected');
 b(w,'Start building').click(); await sleep(10);
 ok(txt(w).includes('Calm')&&txt(w).includes('Determined'),'discover traits offered as words');
 b(w,'Calm').click(); b(w,'Determined').click(); b(w,'Vocal').click(); await sleep(10);
 ok([0,1,2].every(i=>w.document.getElementById('w'+i).value),'three words filled by taps');
 ok(b(w,'Relentless').disabled,'more words blocked at three');
 b(w,'Next: pillars').click(); await sleep(10);
 ok(txt(w).includes('defining strengths: Composure under pressure'),'discover strengths shown');
 // pillar 1 from chip, vague proof
 [...w.document.querySelectorAll('.card')][0].querySelector('.chip').click(); await sleep(5);
 ok(w.document.getElementById('pl0').value==='Composure under pressure','pillar from chip');
 set(w,w.document.getElementById('pp0'),'I stay calm'); await sleep(5);
 ok(txt(w).includes('Too short to convince a coach'),'short proof flagged');
 set(w,w.document.getElementById('pp0'),'I always stay really calm and focused when things get hard out there'); await sleep(5);
 ok(txt(w).includes('Make it checkable'),'unspecific proof flagged');
 set(w,w.document.getElementById('pp0'),'Took the deciding penalty in our county semifinal as a sophomore and scored.'); await sleep(5);
 ok(txt(w).includes('Proven. A coach could check this.'),'specific proof accepted');
 set(w,w.document.getElementById('pl1'),'Reads the game a step early');
 set(w,w.document.getElementById('pp1'),'Led our back line with 31 interceptions last season, most on the team.');
 set(w,w.document.getElementById('pl2'),'Organizes the defense');
 set(w,w.document.getElementById('pp2'),'Called every set piece for our back four during the 2025 club season.'); await sleep(5);
 // types: pillar 3 default char? set all to technical/tactical to trigger off-field warning
 const segs=[...w.document.querySelectorAll('.seg')]; segs[2].querySelectorAll('button')[1].click(); await sleep(5);
 ok(txt(w).includes('All three pillars are on-field skills'),'off-field warning');
 segs[2].querySelectorAll('button')[3].click(); await sleep(5);
 ok(!txt(w).includes('All three pillars are on-field skills'),'leadership clears warning');
 b(w,'Next: your story').click(); await sleep(10);
 ok(w.document.getElementById('id').value.startsWith('I am a determined student-athlete'),'identity from discover');
 ok(w.document.getElementById('why').value.includes('engineering'),'why from discover');
 set(w,w.document.getElementById('so'),"I'm a hard worker who loves the game."); await sleep(5);
 ok(txt(w).includes('is on a thousand profiles'),'cliche flagged');
 set(w,w.document.getElementById('so'),'I coach a U10 team on Saturdays, so I explain the game as well as I play it.'); await sleep(5);
 b(w,'Next: use it').click(); await sleep(10);
 const bio=w.document.querySelector('textarea[aria-label="Recruiting platform bio"]').value;
 const pitch=w.document.querySelector('textarea[aria-label="30-second pitch"]').value;
 console.log('  BIO:',bio); console.log('  PITCH:',pitch);
 ok(bio.includes('What I bring: composure under pressure, reads the game a step early and organizes the defense.'),'bio generated');
 ok(pitch.startsWith("Hi Coach, I'm Jordan, a Class of 2028 Center back at Catoctin High School."),'pitch generated');
 const email=w.document.querySelector('textarea[aria-label="Coach email paragraph"]').value; console.log('  EMAIL:',email);
 const social=w.document.querySelector('textarea[aria-label="Social bio"]').value; console.log('  SOCIAL:',social);
 ok(social.length<=150,'social under 150');
 // edit + rebuild
 set(w,w.document.querySelector('textarea[aria-label="Social bio"]'),'My own bio'); await sleep(5);
 ok(w.document.querySelector('textarea[aria-label="Social bio"]').value==='My own bio','edit kept');
 [...w.document.querySelectorAll('.card')].find(c=>c.textContent.includes('Social bio')).querySelector('.mini').click(); await sleep(5);
 ok(w.document.querySelector('textarea[aria-label="Social bio"]').value===social,'rebuild restores generated');
 // practice x3
 for(let i=0;i<3;i++){ b(w,'Practice out loud').click(); await sleep(5); b(w,'I finished').click(); await sleep(5); }
 ok(txt(w).includes('Practiced 3 times ✓'),'3 practices logged');
 [...w.document.querySelectorAll('label.tick')].find(l=>l.textContent.includes('intro letter')).querySelector('input').click(); await sleep(5);
 b(w,'Next: check it').click(); await sleep(10);
 b(w,'FieldLevel').click(); b(w,'Instagram').click(); await sleep(5);
 w.document.querySelectorAll('.grid input').forEach(i=>i.click()); await sleep(5);
 [...w.document.querySelectorAll('label.tick')].forEach(l=>l.querySelector('input').click()); await sleep(5);
 ok(txt(w).includes('Audit done'),'audit done');
 b(w,'See your record').click(); await sleep(10);
 ok((txt(w).match(/Complete/g)||[]).length>=3,'all three milestones complete');
 b(w,'Copy summary').click(); await sleep(5); ok(clip.includes('CRR-L4-S08-M3 Practice your 30-second pitch: done'),'summary');
 b(w,'Copy record').click(); await sleep(5); const rec=JSON.parse(clip); ok(rec.schema==='crr.record/v1'&&rec.status.complete&&rec.data.outputs.pitch,'record complete');
 // shared profile untouched
 ok(JSON.parse(w.localStorage.getItem('crs:profile:v1')).first==='Jordan'&&!JSON.parse(w.localStorage.getItem('crs:profile:v1')).pillars,'shared profile not overwritten');
 const saved=clip;
 // fresh device import
 w=boot(); await sleep(40);
 w.document.querySelector('details').open=true; set(w,w.document.querySelector('textarea[aria-label="Saved record"]'),saved); await sleep(5);
 b(w,'Load it').click(); await sleep(20);
 tab(w,'Use it'); await sleep(5);
 ok(txt(w).includes('Practiced 3 times'),'import restores practices');
 tab(w,'Record'); await sleep(5); ok((txt(w).match(/Complete/g)||[]).length>=3,'import restores status');
})();
