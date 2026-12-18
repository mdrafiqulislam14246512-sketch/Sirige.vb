/* ===== অ্যাডমিন ===== */
function admin(){logged?dash():loginView()}
function loginView(){
  $("#app").innerHTML=head()+`<main class="wrap"><div class="panel login"><h2>অ্যাডমিন লগইন</h2>
  <label for="ph">ফোন নম্বর</label><input id="ph" type="tel" inputmode="numeric" placeholder="01XXXXXXXXX" autocomplete="username">
  <label for="pw">পাসওয়ার্ড</label><input id="pw" type="password" autocomplete="current-password">
  <div class="err" id="er"></div><button class="btn fill" style="width:100%" id="lg">লগইন</button>
  <p class="mu">ডেমো: যেকোনো সঠিক ফরম্যাটের নম্বর ও পাসওয়ার্ড দিলেই ঢুকবে। আসল সাইটে Firebase যাচাই হবে।</p></div></main>`;
  $("#lg").onclick=()=>{const ph=$("#ph").value.trim(),pw=$("#pw").value;
    if(!/^01\d{9}$/.test(ph))return $("#er").textContent="সঠিক ১১ সংখ্যার ফোন নম্বর দিন (যেমন: 01712345678)";
    if(pw.length<6)return $("#er").textContent="পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে";
    logged=true;dash()};
  stickyAd();$("#sticky").classList.remove("on");
}
function dash(){
  $("#app").innerHTML=head(`<button class="btn" id="lo">লগআউট</button>`)+`<main class="wrap">
  <div class="panel"><h2>নতুন ভিডিও আপলোড</h2>
  <label>ভিডিও ফাইল</label><input type="file" id="vf" accept="video/*">
  <label>ভিডিওর টাইটেল *</label><input type="text" id="vt">
  <label>থাম্বনেল ছবি (JPG/PNG/WebP, ১৬:৯)</label><input type="file" id="tf" accept="image/jpeg,image/png,image/webp">
  <div id="tp"></div>
  <label>বর্ণনা (ঐচ্ছিক)</label><textarea id="vd" rows="3"></textarea>
  <label>ক্যাটাগরি/ট্যাগ (ঐচ্ছিক)</label><input type="text" id="vg">
  <div class="err" id="ue"></div><div class="prog" id="pg"><i></i></div>
  <p><button class="btn fill" id="pub">পাবলিশ করুন</button></p></div>
  <div class="panel"><h2>সাইট সেটিংস</h2><label for="fs">ফিচারড ভিডিও</label><select class="f" id="fs"></select></div>
  <div class="panel"><h2>ভিডিও ম্যানেজমেন্ট</h2><div id="ml"></div></div></main>`;
  $("#lo").onclick=()=>{logged=false;location.href="index.html"};
  $("#tf").onchange=e=>{const f=e.target.files[0];$("#tp").innerHTML=f?`<img alt="প্রিভিউ" src="${URL.createObjectURL(f)}" style="width:100%;max-width:320px;aspect-ratio:16/9;object-fit:cover;border-radius:10px;margin-top:8px">`:""};
  $("#pub").onclick=()=>{const t=$("#vt").value.trim();
    if(!$("#vf").files[0])return $("#ue").textContent="ভিডিও ফাইল বাছাই করুন";
    if(!t)return $("#ue").textContent="টাইটেল দেওয়া বাধ্যতামূলক";
    $("#ue").textContent="";const pg=$("#pg");pg.style.display="block";let p=0;
    const iv=setInterval(()=>{p+=8;pg.firstChild.style.width=Math.min(p,100)+"%";if(p>=100){clearInterval(iv);
      V.unshift({id:Math.max(0,...V.map(x=>x.id))+1,title:t,views:0,date:"আজ",desc:$("#vd").value||"",hue:Math.floor(Math.random()*360)});dash()}},150)};
  fill();
}
function fill(){
  $("#fs").innerHTML=V.map(v=>`<option value="${v.id}" ${v.id===featured?"selected":""}>${esc(v.title)}</option>`).join("")||"<option>কোনো ভিডিও নেই</option>";
  $("#fs").onchange=e=>featured=+e.target.value;
  $("#ml").innerHTML=V.map(v=>`<div class="row"><div class="mini"><div class="th" style="${bg(v.hue)}">${bn(v.id)}</div></div><div class="info"><b>${esc(v.title)}</b><div class="mu">${esc(v.date)} · ${bn(v.views)} ভিউ</div></div>
  <button class="btn sm" data-e="${v.id}">এডিট</button><button class="btn sm red" data-d="${v.id}">ডিলিট</button></div>`).join("")||'<p class="mu">এখনো কোনো ভিডিও নেই</p>';
  $("#ml").onclick=e=>{const b=e.target.closest("button");if(!b)return;
    if(b.dataset.e){const v=V.find(x=>x.id==b.dataset.e),r=b.parentNode,i=r.querySelector(".info");
      if(b.dataset.s){const n=r.querySelector("input").value.trim();if(n)v.title=n;fill()}
      else{b.dataset.s=1;b.textContent="সেভ";i.innerHTML=`<input type="text" value="${esc(v.title)}" aria-label="টাইটেল">`}}
    if(b.dataset.d){if(b.dataset.c){V=V.filter(x=>x.id!=b.dataset.d);fill()}else{b.dataset.c=1;b.textContent="নিশ্চিত?"}}};
}
