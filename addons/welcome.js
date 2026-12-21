(function(){
/* Welcome letter from Coach Stack: shown once on a student's first visit, then from My setup (window.crsWelcome). */
var K="crs:welcome:v1";
function first(){try{var p=JSON.parse(localStorage.getItem("crs:profile:v1"))||{};return (p.first||"").trim()}catch(e){return ""}}
function esc(t){return String(t).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function goSetup(){var b=[].slice.call(document.querySelectorAll(".nav button, .nav a")).filter(function(x){return /setup/i.test(x.textContent)})[0];if(b)b.click();try{scrollTo(0,0)}catch(e){}}
function open(fromSetup){
  if(document.getElementById("crsWelcome"))return;
  var n=first(),dear=n?esc(n):"Student-Athlete",prev=document.activeElement;
  var w=document.createElement("div");w.id="crsWelcome";w.setAttribute("role","dialog");w.setAttribute("aria-modal","true");w.setAttribute("aria-labelledby","crsWelcomeT");
  w.innerHTML='<style>#crsWelcome{position:fixed;inset:0;z-index:9999;background:rgba(11,20,32,.78);overflow-y:auto;-webkit-overflow-scrolling:touch;padding:18px 12px 40px}'+
  '#crsWelcome .wl{max-width:640px;margin:0 auto;background:#FFFDF8;border-radius:12px;border-top:6px solid #C9A227;padding:26px 24px 24px;color:#1C2A40;font-family:\"IBM Plex Sans\",-apple-system,\"Segoe UI\",Roboto,sans-serif;font-size:16px;line-height:1.65;box-shadow:0 10px 40px rgba(0,0,0,.3)}'+
  '#crsWelcome .ey{font-size:12px;font-weight:700;letter-spacing:.12em;color:#86671C;margin:0 0 6px}#crsWelcome h2{font-family:"IBM Plex Serif",Georgia,serif;font-size:27px;line-height:1.2;color:#14233F;margin:0 0 18px}'+
  '#crsWelcome p{margin:0 0 14px}#crsWelcome ul{margin:0 0 14px;padding-left:20px}#crsWelcome li{margin:0 0 8px}#crsWelcome .sig{margin-top:20px}#crsWelcome .sig b{font-family:"IBM Plex Serif",Georgia,serif;font-size:19px;color:#14233F}'+
  '#crsWelcome .go{display:block;width:100%;margin-top:22px;font:inherit;font-weight:700;font-size:16px;background:#14233F;color:#fff;border:0;border-radius:8px;padding:14px;cursor:pointer}#crsWelcome .go:focus-visible{outline:3px solid #C9A227;outline-offset:2px}'+
  '#crsWelcome .x{float:right;font:inherit;font-size:22px;line-height:1;background:none;border:0;color:#5C6B82;cursor:pointer;padding:2px 6px;margin:-10px -10px 0 0}@media(max-width:480px){#crsWelcome .wl{padding:22px 18px}#crsWelcome h2{font-size:24px}}</style>'+
  '<div class="wl"><button type="button" class="x" aria-label="Close">×</button><p class="ey">COLLEGE RECRUITING READINESS</p><h2 id="crsWelcomeT">Welcome to Your Recruiting Journey</h2>'+
  '<p>Dear '+dear+',</p>'+
  '<p>Welcome. Opening this hub means you\u2019ve already done something a lot of athletes never do: you decided to take your college future into your own hands.</p>'+
  '<p>I\u2019ve sat on the other side of this process. As a college coach at Mount St. Mary\u2019s and McDaniel, I watched talented athletes miss opportunities. It usually wasn\u2019t because they weren\u2019t good enough. Nobody had shown them how recruiting really works, and they waited for someone to find them. I also watched athletes who weren\u2019t the biggest names find great fits, because they started early, stayed organized and owned their process.</p>'+
  '<p>That\u2019s what this hub is for. It walks you through 13 Steps, one at a time, from understanding the landscape to stepping onto a college campus. Along the way you\u2019ll build three habits that matter as much as anything you do on the field: taking care of your health, staying informed and organized, and being realistic and resilient.</p>'+
  '<p>A few things to remember:</p><ul>'+
  '<li><b>This is your journey.</b> Your parents, coaches and counselor are your team, but you\u2019re the one leading it.</li>'+
  '<li><b>There\u2019s a place for you.</b> Most college roster spots aren\u2019t in Division I. The goal is the right fit: a school where you can compete, learn and grow.</li>'+
  '<li><b>Small steps add up.</b> You don\u2019t have to do everything at once. Do the next thing, then the next.</li>'+
  '<li><b>It\u2019s okay not to have it figured out.</b> That\u2019s what the process is for.</li></ul>'+
  '<p>Start with Step 1, bring your family in along the way, and come back every week. I\u2019m excited to see where this takes you.</p>'+
  '<p class="sig">Own your process,<br><b>Coach Stack</b><br>Founder, College Recruiting Standard</p>'+
  '<button type="button" class="go">'+(fromSetup?'Close':'Let\u2019s get started \u2192')+'</button></div>';
  document.body.appendChild(w);var ov=document.body.style.overflow;document.body.style.overflow="hidden";
  function close(toSetup){try{localStorage.setItem(K,new Date().toISOString().slice(0,10))}catch(e){}document.body.style.overflow=ov;w.remove();document.removeEventListener("keydown",key);if(toSetup)goSetup();else if(prev&&prev.focus)prev.focus()}
  function key(e){if(e.key==="Escape")close(false)}
  document.addEventListener("keydown",key);
  w.querySelector(".x").onclick=function(){close(false)};
  w.querySelector(".go").onclick=function(){close(!fromSetup)};
  w.addEventListener("click",function(e){if(e.target===w)close(false)});
  setTimeout(function(){w.querySelector(".go").focus({preventScroll:true});w.scrollTop=0},50);
}
window.crsWelcome=function(){open(true)};
var seen=null;try{seen=localStorage.getItem(K)}catch(e){}
if(!seen)setTimeout(function(){open(false)},400);
})();
