/* ===== ডেমো ডেটা ===== */
let V=[]; // ভিডিওর তালিকা (এখন ফাঁকা; পরে Firebase থেকে আসবে)
let featured=null,q="",shown=CFG.PER_PAGE,logged=false;
/* ===== সহায়ক ===== */
const $=s=>document.querySelector(s);
const bn=n=>String(n).replace(/\d/g,d=>"০১২৩৪৫৬৭৮৯"[d]);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const bg=h=>`background:linear-gradient(135deg,hsl(${h} 40% 24%),hsl(${(h+50)%360} 45% 10%))`;
const ad=(slot,size)=>{const c=CFG.ADS[slot];if(c)return `<div class="ad" data-slot="${slot}">${c}</div>`;
  return CFG.PREVIEW_ADS?`<div class="ad" style="min-height:${size||90}px;width:100%">অ্যাড স্লট: ${slot}</div>`:""};
const thumb=v=>`<div class="thb"><div class="th" style="${bg(v.hue)}">${bn(v.id)}</div><div class="play">▶</div></div>`;
const card=v=>`<a class="card" href="video.html?id=${v.id}">${thumb(v)}<div class="tx"><h3>${esc(v.title)}</h3><div class="mu">${esc(v.date)} · ${bn(v.views)} বার দেখা</div></div></a>`;
const head=(extra="")=>`<header><div class="wrap hd"><a class="logo" href="index.html">${esc(CFG.SITE_NAME)}</a>${extra}<a class="btn" href="admin.html">অ্যাডমিন প্যানেল</a></div></header>`;
const foot=`<footer><div class="wrap"><p><b>${esc(CFG.SITE_NAME)}</b> · যোগাযোগ: example@email.com</p><a href="#">গোপনীয়তা নীতি</a><a href="#">শর্তাবলী</a><a href="#">কপিরাইট অভিযোগ জানান</a><p>এই সাইটের সব ভিডিও আমার নিজস্ব তৈরি বা বৈধ লাইসেন্সপ্রাপ্ত।</p></div></footer>`;
function stickyAd(){const s=$("#sticky");s.querySelectorAll(".ad").forEach(e=>e.remove());const a=ad("sticky_bottom",50);s.insertAdjacentHTML("afterbegin",a);s.classList.toggle("on",!!a)}
/* ===== হোম ===== */
function home(){
  const f=V.find(v=>v.id===featured)||V[0]; // ভিডিও না থাকলে f ফাঁকা
  $("#app").innerHTML=head(`<input class="search" id="q" type="search" placeholder="ভিডিও খুঁজুন…" value="${esc(q)}">`)+
  `<main class="wrap">${ad("home_top",50)}
  ${f?`<section class="hero"><div class="bg" style="${bg(f.hue)}"></div><div class="shade"></div><div class="in"><span class="tag">★ ফিচারড</span><h1>${esc(f.title)}</h1><a class="btn fill" href="#video-${f.id}">▶ এখনই দেখুন</a></div></section>`:""}
  <div id="grid"></div><div class="more" id="more"></div></main>`+foot;
  $("#q").oninput=e=>{q=e.target.value;shown=CFG.PER_PAGE;grid()};
  grid();stickyAd();
}
function grid(){
  const L=V.filter(v=>v.title.includes(q.trim()));const part=L.slice(0,shown);
  $("#grid").innerHTML=L.length?`<div class="grid">${part.map((v,i)=>card(v)+((i+1)%6===0&&i+1<part.length?ad("home_infeed",250):"")).join("")}</div>`:`<div class="empty"><div style="font-size:2.4rem">🎞️</div>${q?"কোনো ভিডিও পাওয়া যায়নি":"এখনো কোনো ভিডিও নেই"}</div>`;
  $("#more").innerHTML=L.length>shown?`<button class="btn" id="mb">আরও দেখুন</button>`:"";
  if($("#mb"))$("#mb").onclick=()=>{shown+=CFG.PER_PAGE;grid()};
}
/* ===== ভিডিও পেজ ===== */
function video(id){
  const v=V.find(x=>x.id==id);if(!v)return location.replace("index.html");
  document.title=v.title+" – "+CFG.SITE_NAME;
  const rel=V.filter(x=>x.id!==v.id).slice(0,6);
  $("#app").innerHTML=head()+`<main class="wrap"><div class="vp"><div>
  <div class="player" style="${bg(v.hue)}"><div class="play" id="pp">▶</div>
  <div class="ctl"><div class="bar"><i id="bi"></i></div><select aria-label="কোয়ালিটি"><option>অটো</option><option>১০৮০p</option><option>৭২০p</option><option>৪৮০p</option><option>৩৬০p</option></select><select aria-label="স্পিড"><option>১x</option><option>০.৭৫x</option><option>১.২৫x</option><option>১.৫x</option><option>২x</option></select><button class="btn sm" onclick="document.querySelector('.player').requestFullscreen&&document.querySelector('.player').requestFullscreen()">⛶</button></div></div>
  ${ad("video_below_player",250)}
  <h1 style="font-size:1.4rem;line-height:1.4">${esc(v.title)}</h1>
  <p class="mu">${esc(v.date)} · ${bn(v.views)} বার দেখা</p><p>${esc(v.desc)}</p>
  <p class="mu">ডেমো প্লেয়ার: আসল সাইটে এখানে HLS প্লেয়ার ও প্রি-রোল/মিড-রোল (${bn(CFG.ADS.midroll_minutes)} মিনিট পরপর) অ্যাড চলবে।</p></div>
  <aside><h2 style="font-size:1.1rem;margin-bottom:10px">আরও ভিডিও</h2><div class="rel">${rel.slice(0,3).map(card).join("")}${ad("video_related",250)}${rel.slice(3).map(card).join("")}</div></aside></div></main>`+foot;
  let p=0,t;$("#pp").onclick=()=>{clearInterval(t);$("#pp").style.display="none";t=setInterval(()=>{p=(p+1)%101;$("#bi").style.width=p+"%"},120)};
  stickyAd();
}
/* ===== পেজ চালু করা ===== */
(function(){const p=document.body.dataset.page;document.title=CFG.SITE_NAME;
if(p==="video")video(new URLSearchParams(location.search).get("id"));else if(p==="admin")admin();else home();})();
