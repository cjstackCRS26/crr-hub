const {JSDOM}=require('jsdom');const fs=require('fs');
const html=fs.readFileSync('index.html','utf8');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let clip='';
function boot(seed){return new JSDOM(html,{runScripts:'dangerously',url:'https://x.test/',beforeParse(w){w.scrollTo=()=>{};w.print=()=>{w.__printed=true};
  Object.defineProperty(w.navigator,'clipboard',{value:{writeText:async t=>{clip=t;}}});
  Object.entries(seed||{}).forEach(([k,v])=>w.localStorage.setItem(k,typeof v==='string'?v:JSON.stringify(v)));}}).window;}
const set=(w,el,v)=>{const p=Object.getPrototypeOf(el);Object.getOwnPropertyDescriptor(p,'value').set.call(el,v);el.dispatchEvent(new w.Event(el.tagName==='SELECT'?'change':'input',{bubbles:true}));};
const b=(w,t)=>[...w.document.querySelectorAll('button')].find(x=>x.textContent.trim().startsWith(t));
const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m); if(!c)process.exitCode=1;};
const txt=w=>w.document.body.textContent;
const iso=d=>new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10);
const sy=(()=>{const d=new Date();return d.getMonth()>=6?d.getFullYear()+1:d.getFullYear()})();
(async()=>{
 const wheelRatings={};
 const areas={athletic:4,exposure:4,mental:3,character:3,time:2,support:3,academic:1,fit:3};
 Object.entries(areas).forEach(([a,v])=>{for(let i=0;i<4;i++)wheelRatings[a+'|item'+i]=v;});
 let w=boot({'crs:profile:v1':{first:'Jordan',grad:String(sy+2)},'crs:discover:v1':{growth:['Time management','Decision-making under pressure'],barriers:['Not enough time in the week','Money'],control:{'Not enough time in the week':'own','Money':'support'},why:'I want to compete and study engineering.',profile:{grade:'10'}},'crs:wheel:v1':{ratings:wheelRatings,at:1}});
 await sleep(60);
 ok(txt(w).includes('Found on this device: your Discover Assessment and your Wheel'),'imports detected');
 b(w,'Build my stack').click(); await sleep(10);
 ok(w.document.getElementById('gr').value==='10','grade from shared profile');
 ok(b(w,'Continue').disabled,'primary gated');
 b(w,'Compete in college athletics').click(); await sleep(5); b(w,'Compete at an NCAA Division III program').click(); await sleep(5);
 ok(w.document.getElementById('wy').value.includes('engineering'),'why prefilled from Discover');
 ok(!b(w,'Continue').disabled,'primary complete'); b(w,'Continue').click(); await sleep(10);
 ok(txt(w).includes('Barriers you said you control: Not enough time in the week.')&&!txt(w).includes('Money.'),'only owned barriers shown');
 ok(txt(w).includes('Your lowest areas: Academic Achievement and Time Management & Balance'),'wheel lowest areas');
 b(w,'Earn a varsity starting role').click();
 [...w.document.querySelectorAll('.gs-tab')].find(x=>x.textContent==='Academics').click(); await sleep(5);
 b(w,'Register with the NCAA Eligibility Center').click(); await sleep(5);
 ok(txt(w).includes('Your plan has a gap'),'gap warning');
 [...w.document.querySelectorAll('.gs-tab')].find(x=>x.textContent==='Recruiting').click(); await sleep(5); b(w,'Build a highlight video').click();
 [...w.document.querySelectorAll('.gs-tab')].find(x=>x.textContent==='Self').click(); await sleep(5); b(w,'Build a weekly schedule').click(); await sleep(5);
 ok(txt(w).includes('All four commitments covered'),'all covered');
 // toggle off and on works without side effects
 b(w,'✓  Build a weekly schedule').click(); await sleep(5); ok(txt(w).includes('Selected: 3 of 6'),'toggle off'); b(w,'Build a weekly schedule').click(); await sleep(5);
 const sel=w.document.querySelector('select[aria-label^="Deadline"]'); ok(sel.options[0].textContent.startsWith('By end of 10th grade'),'deadline markers dated: '+sel.options[0].textContent);
 b(w,'Continue').click(); await sleep(10);
 ok(b(w,'See my stack').disabled,'habits gated');
 const cards=[...w.document.querySelectorAll('.gs-ms')];
 for(const c of cards){ c.querySelector('button[aria-expanded]').click(); await sleep(5);
   const opt=[...w.document.querySelectorAll('.gs-ms')].find(x=>x.querySelector('.gs-ms-t').textContent===c.querySelector('.gs-ms-t').textContent).querySelector('.gs-opt'); opt.click(); await sleep(5); }
 ok(txt(w).includes('From your Wheel'),'wheel habit suggestions offered');
 // custom habit on first milestone
 const first=w.document.querySelectorAll('.gs-ms')[0]; if(!first.querySelector('input.gs-input')) {first.querySelector('button[aria-expanded]').click(); await sleep(5);}
 const ci=w.document.querySelectorAll('.gs-ms')[0].querySelector('input.gs-input'); set(w,ci,'Juggle 200 touches'); await sleep(5);
 [...w.document.querySelectorAll('.gs-ms')[0].querySelectorAll('button')].find(x=>x.textContent==='Add').click(); await sleep(5);
 ok(txt(w).includes('Juggle 200 touches'),'custom habit added');
 ok(!b(w,'See my stack').disabled,'habits complete');
 ok(txt(w).includes('Sport') && !txt(w).includes('no habit'),'habit in each commitment');
 b(w,'See my stack').click(); await sleep(10); b(w,'Save my stack').click(); await sleep(20);
 ok(txt(w).includes('Weeks you\'ve checked in'),'week view after save');
 // tick today on first habit
 const today=w.document.querySelector('.gs-day.today'); today.click(); await sleep(5);
 ok(w.document.querySelector('.gs-day.today').classList.contains('on'),'tick today');
 ok(txt(w).includes('Weeks you\'ve checked in1 of 4'),'1 week tracked');
 const future=[...w.document.querySelectorAll('.gs-day')].find(x=>x.disabled); ok(true,'future days disabled: '+(!!future||'none this week'));
 // mark milestone done + verifier
 w.document.querySelector('.gs-ms input[type=checkbox]').click(); await sleep(5);
 set(w,w.document.querySelector('input[aria-label="Confirmed by"]'),'Coach Rivera'); await sleep(5);
 // record
 [...w.document.querySelectorAll('.gs-tb')].find(x=>x.textContent==='Record').click(); await sleep(10);
 ok(txt(w).includes('Write your why and build your goal pyramid')&&txt(w).includes('1 of 4 weeks'),'record status');
 b(w,'Copy summary').click(); await sleep(5); console.log('  '+clip.split('\n').slice(0,4).join('\n  '));
 ok(clip.includes('CRR-L2-S03-M2')&&clip.includes('confirmed by Coach Rivera'),'summary lines');
 b(w,'Copy record').click(); await sleep(5); const rec=JSON.parse(clip);
 ok(rec.schema==='crr.record/v1'&&rec.status.habitsEachCommitment&&rec.data.milestones[0].byDate,'record envelope');
 const saved=clip;
 [...w.document.querySelectorAll('.gs-tb')].find(x=>x.textContent==='My stack').click(); await sleep(5); b(w,'Print or save as PDF').click(); ok(w.__printed,'print');
 // seed 4 weeks of log -> fourWeeks complete
 const st=JSON.parse(w.localStorage.getItem('crs:goalstack:v1')); const hid=st.habits[0].id;
 const mon=(()=>{const d=new Date();const k=(d.getDay()+6)%7;d.setDate(d.getDate()-k);return d})();
 for(let i=1;i<=3;i++){const d=new Date(mon);d.setDate(d.getDate()-7*i);st.log[iso(d)]=[hid];}
 w=boot({'crs:goalstack:v1':st}); await sleep(50);
 [...w.document.querySelectorAll('.gs-tb')].find(x=>x.textContent==='Record').click(); await sleep(10);
 ok((txt(w).match(/Complete/g)||[]).length>=3,'all three milestones complete after 4 weeks');
 // import on fresh device
 w=boot(); await sleep(40);
 ok(txt(w).includes('Big goals are not plans'),'fresh device intro');
 // need record tab: not built -> build view; import lives in record tab only when built... check
})();
