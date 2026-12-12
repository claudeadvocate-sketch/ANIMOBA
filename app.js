const $=id=>document.getElementById(id);
let role="All",favOnly=false;const favs=new Set((()=>{try{return JSON.parse(localStorage.getItem("animoba-favs")||"[]")}catch(e){return[]}})());
const esc=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");
const slug=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const hue=n=>{let h=0;for(const c of n)h=(h*31+c.charCodeAt(0))%360;return h};
const mono=n=>n.split(" ").filter(w=>/^[A-Za-zÀ-ÿ]/.test(w)).slice(0,2).map(w=>w[0]).join("").toUpperCase();

// controls
const chips=$("chips");
["All",...Object.keys(R)].forEach(k=>{
  const b=document.createElement("button");
  b.type="button";b.className="chip";b.setAttribute("aria-pressed",k==="All");
  b.dataset.k=k;
  b.innerHTML=(k==="All"?"":`<i style="--c:var(${R[k][1]})"></i>`)+(k==="All"?"All":R[k][0]);
  chips.appendChild(b);
});
chips.addEventListener("click",e=>{
  const b=e.target.closest(".chip:not(.favchip)");if(!b)return;
  role=b.dataset.k;
  chips.querySelectorAll(".chip:not(.favchip)").forEach(c=>c.setAttribute("aria-pressed",c===b));
  render();
});
S.map((s,i)=>[s,i]).sort((a,b)=>a[0].localeCompare(b[0])).forEach(([s,i])=>{const o=document.createElement("option");o.value=i;o.textContent=s;$("series").appendChild(o)});
$("series").addEventListener("change",render);
/* FX5 lane filter */
["Top","Jungle","Mid","Bot","Roam"].filter(l=>H.some(h=>lanes(h).includes(l))).forEach(l=>{const o=document.createElement("option");o.value=l;o.textContent=l;$("lane").appendChild(o)});
$("lane").addEventListener("change",render);
$("q").addEventListener("input",render);

function render(){
  const flip=flipNext?captureRects():null;
  const q=$("q").value.trim().toLowerCase(),sv=$("series").value,lv=$("lane").value;
  const list=H.filter(h=>(role==="All"||h.r.includes(role))&&(!favOnly||favs.has(slug(h.n)))&&(sv===""||h.s===+sv)&&(lv===""||lanes(h).includes(lv))&&(!q||h.n.toLowerCase().includes(q)||S[h.s].toLowerCase().includes(q)));
  sortList(list);
  $("count").textContent=`Showing ${list.length} of ${H.length} heroes`;
  $("grid").innerHTML=list.map((h,n)=>{
    const x=hue(h.n);
    return `<li style="--i:${Math.min(n,10)}"><a class="card" href="#${slug(h.n)}" style="--rc:var(${R[h.r[0]][1]})">
      <img class="art" src="${h.c||h.p}" alt="" loading="lazy" decoding="async">
      <span class="cap"><span class="name">${esc(h.n)}</span>
      <span class="tags">${laneTag(h)}${h.r.map(k=>`<span class="tag" style="--c:var(${R[k][1]})">${ico(k)}${R[k][0]}</span>`).join("")}</span></span>
      <span class="kitpeek" aria-hidden="true">${h.skills.map(k=>`<img src="${k.i}" alt="" loading="lazy" decoding="async">`).join("")}</span>
    </a><button type="button" class="fav" data-s="${slug(h.n)}" aria-pressed="${favs.has(slug(h.n))}" aria-label="Favorite ${esc(h.n)}">${star()}</button></li>`;
  }).join("")||`<li class="empty">${H.length?"No heroes match these filters. Clear the search or pick All to see the full roster.":"No heroes added yet."}</li>`;
  paintGlows(list);
  if(flip)playFlip(flip);flipNext=false;
}
function detail(h){
  const kit=h.skills.map((k,n)=>`<li class="skill${n?"":" on"}" style="--i:${n}"><span class="ic"><img src="${k.i}" alt=""></span><div><div class="sh"><span class="slot">${k.slot}</span><h3>${esc(k.name)}</h3></div><div class="sm">${k.meta.map(m=>`<span><b>${m[0]}:</b> ${esc(m[1])}</span>`).join("")}</div>${cdBar(k)}<p>${esc(k.d)}</p>${rkT(k)}</div></li>`).join("");
  const tags=h.r.map(k=>`<span class="tag" style="--c:var(${R[k][1]})">${ico(k)}${R[k][0]}</span>`).join("");
  return `${pn(h)}
  <div class="hd"><img class="por tall" src="${h.c||h.p}" alt="${esc(h.n)} portrait" tabindex="0" role="button" aria-label="View ${esc(h.n)} art full screen">
  <div><h1>${esc(h.n)}</h1><p class="ttl">${esc(h.title)}</p><div class="tags">${tags}</div>
  <dl class="facts"><div><dt>Series</dt><dd>${esc(S[h.s])}</dd></div><div><dt>Specialties</dt><dd>${esc(h.spec)}</dd></div><div><dt>${lanes(h).length>1?"Lanes":"Lane"}</dt><dd class="ln">${lanes(h).map(l=>`<span class="lnx">${laneIco(l)}${esc(l)}</span>`).join("")}</dd></div><div><dt>Difficulty</dt><dd class="dif" aria-label="${h.d} out of 5">${[1,2,3,4,5].map(i=>`<i class="${i<=h.d?"on":""}" style="--j:${i}"></i>`).join("")}</dd></div>${xf(h)}</dl>
  <p class="ov">${esc(h.ov)}</p><blockquote>“${esc(h.q)}”</blockquote>${wpn(h)}</div></div>
  <h2 class="rv">Kit</h2><div class="sel rv" role="tablist" aria-label="Skills">${h.skills.map((k,n)=>`<button type="button" role="tab" class="pick${n?"":" on"}" data-n="${n}" aria-selected="${!n}" aria-label="${esc(k.slot)}: ${esc(k.name)}"><span class="ic"><img src="${k.i}" alt=""></span><b>${esc(k.slot)}</b></button>`).join("")}</div><ol class="kit pickmode">${kit}</ol>${sth(h)}${itm(h)}${related(h)}`;
}
function glow(src,el){
  const im=new Image();
  im.onload=()=>{try{
    const c=document.createElement("canvas");c.width=c.height=16;
    const x=c.getContext("2d");x.drawImage(im,0,0,16,16);
    const d=x.getImageData(0,0,16,16).data;let best=0,col="";
    for(let i=0;i<d.length;i+=4){const r=d[i],g=d[i+1],b=d[i+2],mx=Math.max(r,g,b),sc=(mx-Math.min(r,g,b))*mx;if(sc>best){best=sc;col=`rgb(${r},${g},${b})`}}
    if(col)el.style.setProperty("--glow",col);
  }catch(e){}};
  im.src=src;
}
function cdBar(k){
  const m=k.meta.find(x=>x[0]==="Cooldown"),n=m&&/^(\d+(?:\.\d+)?)/.exec(m[1]);
  return n?`<div class="cd" style="--w:${Math.min(100,+n[1]/120*100)}%" aria-hidden="true"><i></i></div>`:"";
}
function paintGlows(list){
  list.forEach((h,n)=>{const li=$("grid").children[n],a=li&&li.firstElementChild;if(a&&a.classList.contains("card"))glow(h.c||h.p,a)});
}
const calm=matchMedia("(prefers-reduced-motion:reduce)");
$("grid").addEventListener("pointermove",e=>{
  if(e.pointerType!=="mouse"||calm.matches)return;
  const c=e.target.closest(".card");if(!c)return;
  const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  c.style.setProperty("--ry",(x*12).toFixed(1)+"deg");c.style.setProperty("--rx",(-y*12).toFixed(1)+"deg");
});
$("grid").addEventListener("pointerout",e=>{
  const c=e.target.closest(".card");
  if(c&&!c.contains(e.relatedTarget)){c.style.removeProperty("--rx");c.style.removeProperty("--ry")}
});
/* FX11 icons, FX12 star, FX10 related (function declarations so render can use them) */
function svg(inner){return `<svg class="ic2" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`}
function ico(k){
  const p={F:'<path d="M19 5L8 16M6 14l4 4M8 16l-3 3"/>',A:'<path d="M12 2l3 5v6H9V7zM9 13h6M12 13v8"/>',M:'<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z"/>',T:'<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/>',S:'<path d="M12 5v14M5 12h14"/>',K:'<circle cx="12" cy="12" r="6"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/>'};
  return svg(p[k]||"");
}
function lanes(h){return[].concat(h.lane)}
function shareLane(a,b){return lanes(a).some(l=>lanes(b).includes(l))}
function laneTag(h){return `<span class="tag lane">${lanes(h).map(laneIco).join("")}${lanes(h).map(l=>esc(l)).join(" / ")}</span>`}
function laneIco(l){
  const L={Top:"M3 21V3h18",Bot:"M3 21h18V3",Mid:"M3 21L21 3"};
  let g=Object.entries(L).map(([k,d])=>`<path d="${d}" ${k===l?'stroke="var(--accent)" stroke-width="3"':'stroke-opacity=".35"'}/>`).join("");
  if(l==="Jungle")g+='<circle cx="8.5" cy="8.5" r="2" fill="var(--accent)" stroke="none"/><circle cx="15.5" cy="15.5" r="2" fill="var(--accent)" stroke="none"/>';
  if(l==="Roam")g+='<circle cx="12" cy="12" r="3.5" stroke="var(--accent)" stroke-width="2.5"/>';
  return svg(g);
}
function star(){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>'}
function related(h){
  const sc=x=>(x.s===h.s?4:0)+(shareLane(x,h)?2:0)+(x.r.some(k=>h.r.includes(k))?1:0);
  const why=x=>x.s===h.s?"Same series":shareLane(x,h)?"Same lane":x.r.some(k=>h.r.includes(k))?"Same class":"More to explore";
  const l=H.filter(x=>x!==h).map(x=>[x,sc(x)]).sort((a,b)=>b[1]-a[1]).slice(0,4).map(([x])=>x);
  if(!l.length)return"";
  return `<h2 class="rv">More heroes</h2><ul class="rel rv">${l.map(x=>`<li><a class="mini" href="#${slug(x.n)}"><img src="${x.c||x.p}" alt="" loading="lazy" decoding="async"><span><b>${esc(x.n)}</b><small>${why(x)}</small></span></a></li>`).join("")}</ul>`;
}
/* FX15 scroll reveals */
function revealOnScroll(){
  const els=$("detail").querySelectorAll(".rv");
  if(!("IntersectionObserver" in window)||calm.matches){els.forEach(x=>x.classList.add("in"));return}
  document.documentElement.classList.add("js-rv");
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target)}}),{threshold:.12});
  els.forEach(x=>io.observe(x));
}
/* FX12 favorites: star clicks and Favorites chip */
$("grid").addEventListener("click",e=>{
  const b=e.target.closest(".fav");if(!b)return;
  const k=b.dataset.s;favs.has(k)?favs.delete(k):favs.add(k);
  try{localStorage.setItem("animoba-favs",JSON.stringify([...favs]))}catch(x){}
  b.setAttribute("aria-pressed",favs.has(k));
  if(favOnly)render();
});
(function(){
  const b=document.createElement("button");b.type="button";b.className="chip favchip";b.setAttribute("aria-pressed","false");
  b.innerHTML=star()+"Favorites";chips.appendChild(b);
  b.addEventListener("click",()=>{favOnly=!favOnly;b.setAttribute("aria-pressed",favOnly);render()});
})();
/* FX8 art viewer */
let lbFrom=null;
const curHero=()=>H.find(x=>slug(x.n)===location.hash.slice(1));
function closeArt(){const d=$("lb");if(!d)return;d.remove();document.body.style.overflow="";if(lbFrom&&lbFrom.focus)lbFrom.focus();lbFrom=null}
function openArt(h,from){
  closeArt();lbFrom=from;
  const d=document.createElement("div");d.className="lb";d.id="lb";d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");d.setAttribute("aria-label",h.n+" art");
  d.innerHTML=`<button type="button" class="lbx" aria-label="Close art viewer">\u00d7</button><img src="${h.x||h.c||h.p}" alt="${esc(h.n)} art">`;
  document.body.appendChild(d);document.body.style.overflow="hidden";d.querySelector(".lbx").focus();
}
$("detail").addEventListener("click",e=>{const p=e.target.closest(".por"),h=curHero();if(p&&h)openArt(h,p)});
$("detail").addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.classList&&e.target.classList.contains("por")){e.preventDefault();const h=curHero();if(h)openArt(h,e.target)}});
document.addEventListener("click",e=>{if(e.target.closest("#lb"))closeArt()});
addEventListener("keydown",e=>{if(e.key==="Escape")closeArt()});
addEventListener("hashchange",closeArt);
/* FX9 theme toggle */
(function(){
  const b=$("theme"),mq=matchMedia("(prefers-color-scheme:light)");
  const cur=()=>document.documentElement.dataset.theme||(mq.matches?"light":"dark");
  const sun='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const moon='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  const paint=()=>{const t=cur();b.innerHTML=t==="dark"?sun:moon;b.setAttribute("aria-label",t==="dark"?"Switch to light theme":"Switch to dark theme")};
  b.addEventListener("click",()=>{const n=cur()==="dark"?"light":"dark";document.documentElement.dataset.theme=n;try{localStorage.setItem("animoba-theme",n)}catch(e){}paint()});
  paint();
})();
/* FX13 random hero */
$("rand").addEventListener("click",()=>{const here=location.hash.slice(1),pool=H.filter(h=>slug(h.n)!==here);if(pool.length)location.hash=slug(pool[Math.floor(Math.random()*pool.length)].n)});
/* FX18 sort with sliding cards */
var flipNext=false;
function sortList(l){
  const k=$("sort")?$("sort").value:"order",LO=["Top","Jungle","Mid","Bot","Roam"];
  const by={az:(a,b)=>a.n.localeCompare(b.n),series:(a,b)=>a.s-b.s||a.n.localeCompare(b.n),lane:(a,b)=>LO.indexOf(lanes(a)[0])-LO.indexOf(lanes(b)[0])||a.n.localeCompare(b.n),diff:(a,b)=>a.d-b.d||a.n.localeCompare(b.n)}[k];
  if(by)l.sort(by);return l;
}
function captureRects(){const m={};$("grid").querySelectorAll(".card").forEach(c=>{m[c.getAttribute("href")]=c.getBoundingClientRect()});return m}
function playFlip(prev){
  if(calm.matches)return;
  $("grid").querySelectorAll(".card").forEach(c=>{
    const p=prev[c.getAttribute("href")];if(!p)return;
    const r=c.getBoundingClientRect(),dx=p.left-r.left,dy=p.top-r.top;
    if(dx||dy)c.parentElement.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:"none"}],{duration:450,easing:"cubic-bezier(.2,.7,.2,1)"});
  });
}
$("sort").addEventListener("change",()=>{flipNext=true;$("grid").classList.add("flip");render();setTimeout(()=>$("grid").classList.remove("flip"),500)});
/* FX17 lane map */
(function(){
  const LO=["Top","Jungle","Mid","Bot","Roam"],have=LO.filter(l=>H.some(h=>lanes(h).includes(l))),bar=$("lanebar"),pills=$("lanepills");
  pills.innerHTML=["All",...have].map(l=>`<button type="button" class="chip" data-l="${l==="All"?"":l}" aria-pressed="${l==="All"}">${l==="All"?"All lanes":l}</button>`).join("");
  bar.querySelectorAll(".lm").forEach(g=>{if(!have.includes(g.dataset.lane))g.classList.add("none");g.setAttribute("aria-pressed","false")});
  const sync=()=>{const v=$("lane").value;pills.querySelectorAll(".chip").forEach(c=>c.setAttribute("aria-pressed",c.dataset.l===v));bar.querySelectorAll(".lm").forEach(g=>g.setAttribute("aria-pressed",g.dataset.lane===v))};
  const set=l=>{$("lane").value=$("lane").value===l?"":l;sync();render()};
  pills.addEventListener("click",e=>{const c=e.target.closest(".chip");if(c){$("lane").value=c.dataset.l;sync();render()}});
  bar.addEventListener("click",e=>{const g=e.target.closest(".lm");if(g&&!g.classList.contains("none"))set(g.dataset.lane)});
  bar.addEventListener("keydown",e=>{const g=e.target.closest(".lm");if(g&&(e.key==="Enter"||e.key===" ")){e.preventDefault();if(!g.classList.contains("none"))set(g.dataset.lane)}});
  sync();
})();
/* FX19 hero of the day and stats strip */
function dayHero(){const d=new Date();return H.length?Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)%H.length:0}
(function(){
  const f=$("feat"),nums=[[H.length,"Heroes"],[new Set(H.map(h=>h.s)).size,"Series"],[new Set(H.flatMap(lanes)).size,"Lanes"]];
  f.insertAdjacentHTML("afterend",`<div class="stats" id="stats">${nums.map(([n,l])=>`<div class="stat"><b data-n="${n}">${n}</b><span>${l}</span></div>`).join("")}</div>`);
  const el=$("stats");if(calm.matches||!("IntersectionObserver" in window))return;
  el.querySelectorAll("b").forEach(b=>b.textContent="0");
  const io=new IntersectionObserver(es=>{
    if(!es[0].isIntersecting)return;io.disconnect();const t0=performance.now();
    const tick=t=>{const k=Math.min(1,(t-t0)/900),e=1-Math.pow(1-k,3);el.querySelectorAll("b").forEach(b=>b.textContent=Math.round(+b.dataset.n*e));if(k<1)requestAnimationFrame(tick)};
    requestAnimationFrame(tick);
  },{threshold:.4});
  io.observe(el);
})();
/* FX20 intro splash */
(function(){
  const sp=$("splash");if(!sp)return;
  if(document.documentElement.classList.contains("nosplash")){sp.remove();return}
  try{sessionStorage.setItem("animoba-splash","1")}catch(e){}
  const done=()=>{sp.classList.add("out");setTimeout(()=>sp.remove(),520)};
  setTimeout(done,1500);sp.addEventListener("click",done);addEventListener("keydown",done,{once:true});
})();
/* FX22 keyboard shortcuts */
addEventListener("keydown",e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)||$("lb"))return;
  if(e.key==="/"&&!$("roster").hidden){e.preventDefault();$("q").focus();$("q").select()}
  else if(/^[1-5]$/.test(e.key)&&!$("detail").hidden){const b=$("detail").querySelectorAll(".pick")[+e.key-1];if(b){e.preventDefault();b.click()}}
});
/* reference-style hero data: stats, skill ranks, signature item */
const LVL=[1,3,5,7,9],ULV=[6,11,16,21],MF=[1,1.5,2.08,2.73,3.47],UMF=[1,1.35,1.7,2.05],DF=[1,1.6,2.1,2.7,3.3],UDF=[1,1.25,1.5,1.75],CF=[1,.9625,.925,.8875,.85],UCF=[1,.933,.867,.8];
const cv=t=>t;
const lad=(n,f)=>f.map(x=>Math.round(n*x/5)*5).join("/");
const ld=(t,f)=>t.replace(/(\d+) \(\+(\d+% [^)]+)\)/g,(_,n,r)=>lad(n,f)+" (+"+r+")").replace(/(\d+) (\+\d+% AP)/g,(_,n,r)=>lad(n,f)+" "+r);
Object.entries(UP).forEach(([nm,u])=>{
 const h=H.find(x=>x.n===nm);if(!h)return;
 const s=u.s;
 Object.assign(h,{dm:u.dm,to:u.to,pri:u.pri,rng:u.rng,it:u.it,
  stt:[["Health",s[0],s[1],0],[u.res,s[2],s[3],0],["Attack damage",s[4],s[5],0],["Attacks per second",s[6],s[7],2],["Armor",s[8],s[9],0],["Magic resistance",s[10],s[11],1,"%"],["Move speed",s[12],s[13],0],["Attack range",s[14],0,0," units"]]});
 h.skills.forEach((k,i)=>{
  k.meta=k.meta.map(m=>[m[0],cv(m[1])]);
  if(!i){k.d=cv(k.d);return}
  const ult=i===4,[cd,c,r,a]=u.k[i-1],L=ult?ULV:LVL,cds=(ult?UCF:CF).map(f=>Math.round(cd*f*2)/2),cs=(ult?UMF:MF).map(f=>u.fl?c:Math.round(c*f)),
   ty=k.meta.find(x=>x[0]==="Type"),dt=k.meta.find(x=>x[0]==="Damage type"),rg=v=>L.map(()=>v+" units");
  const rows=[["Cooldown",cds.map(v=>v+" s")],[u.res,cs.map(String)]];
  if(r)rows.push(["Range",rg(r)]);if(a)rows.push(["Area",rg(a)]);
  k.rk={lv:L,rows};
  k.meta=[ty,["Cooldown",cds[0]+"–"+cds[cds.length-1]+" s"],[u.res,u.fl?String(c):cs[0]+"–"+cs[cs.length-1]]].concat(r?[["Range",r+" units"]]:[],a?[["Area",a+" units"]]:[],[dt],ult?[["Unlocks","LV 6"]]:[]);
  k.slot="QWER"[i-1];k.d=ld(cv(k.d),ult?UDF:DF);
 });
});
function dots(l,n){return `<dd class="dif" aria-label="${l} ${n} out of 5">${[1,2,3,4,5].map(i=>`<i class="${i<=n?"on":""}" style="--j:${i}"></i>`).join("")}</dd>`}
function xf(h){return h.dm?`<div><dt>Damage</dt>${dots("Damage",h.dm)}</div><div><dt>Toughness</dt>${dots("Toughness",h.to)}</div><div><dt>Primary</dt><dd>${h.pri}</dd></div><div><dt>Range</dt><dd>${h.rng}</dd></div>`:""}
function rkT(k){return k.rk?`<div class="tw2"><table class="rk"><thead><tr><th></th>${k.rk.lv.map((l,i)=>`<th>Rank ${i+1}<small>LV ${l}</small></th>`).join("")}</tr></thead><tbody>${k.rk.rows.map(r=>`<tr><th>${esc(r[0])}</th>${r[1].map(v=>`<td>${v}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`:""}
const fv=(v,d,s)=>(+v).toFixed(d)+(s||"");
function sth(h){return h.stt?`<h2 class="rv">Stats</h2><div class="lvl rv"><label for="lvr">Level <b id="lv">1</b></label><input type="range" id="lvr" min="1" max="25" value="1"></div><div class="tw2 rv"><table class="st"><thead><tr><th>Stat</th><th>At level</th><th>Level 1</th><th>Level 25</th><th>Per level</th></tr></thead><tbody>${h.stt.map(([l,a,g,d,s])=>`<tr><th>${esc(l)}</th><td class="at" data-a="${a}" data-g="${g}" data-d="${d}" data-s="${s||""}">${fv(a,d,s)}</td><td>${fv(a,d,s)}</td><td>${fv(a+24*g,d,s)}</td><td>${g?"+"+(+g.toFixed(3))+(s||""):"—"}</td></tr>`).join("")}</tbody></table></div>`:""}
function wpn(h){
  const w=WP[h.n],u=UP[h.n];if(!w)return"";
  const t=w.i?`<span class="tile"><img src="${w.i}" alt="${esc(w.n)}" loading="lazy" decoding="async"></span>`:`<span class="tile" aria-hidden="true">${esc(w.n[0])}</span>`;
  return `<div class="itm wpn">${t}<div><small class="lbl">Weapon</small><h3>${esc(w.n)}</h3><small>${esc(w.k)}${u?` · Basic attack: ${esc(u.rng)}, ${u.s[14]} units`:""}</small><p>${esc(w.d)}</p></div></div>`;
}
function itm(h){return h.it?`<h2 class="rv">Signature item</h2><div class="itm rv"><span class="tile" aria-hidden="true">${esc(h.it[0][0])}</span><div><h3>${esc(h.it[0])}</h3><small>${esc(h.it[1])}</small><p>${esc(h.it[2])}</p><div class="pr">${h.it[3].toLocaleString("en-US")} gold</div></div></div>`:""}
$("detail").addEventListener("input",e=>{if(e.target.id!=="lvr")return;const L=+e.target.value;$("lv").textContent=L;$("detail").querySelectorAll(".at").forEach(c=>{c.textContent=(+c.dataset.a+(L-1)*c.dataset.g).toFixed(+c.dataset.d)+c.dataset.s})});
/* FX4 helpers, copy link, keys, swipe */
function pn(h){
  const i=H.indexOf(h),p=H[(i+H.length-1)%H.length],n=H[(i+1)%H.length];
  return `<div class="top"><a class="back" href="#main">Back to heroes</a><span class="pn"><button type="button" class="cp">Copy link</button><a href="#${slug(p.n)}">\u2039 ${esc(p.n)}</a><a href="#${slug(n.n)}">${esc(n.n)} \u203a</a></span></div>`;
}
function copyLink(b){
  const done=t=>{b.textContent=t;setTimeout(()=>b.textContent="Copy link",1600)};
  const fb=()=>{try{const t=document.createElement("textarea");t.value=location.href;t.style.cssText="position:fixed;opacity:0";document.body.appendChild(t);t.select();const ok=document.execCommand("copy");t.remove();done(ok?"Copied!":"Copy failed")}catch(e){done("Copy failed")}};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(location.href).then(()=>done("Copied!"),fb);else fb();
}
function step(d){
  const h=H.find(x=>slug(x.n)===location.hash.slice(1));
  if(h)location.hash=slug(H[(H.indexOf(h)+d+H.length)%H.length].n);
}
addEventListener("keydown",e=>{
  if($("detail").hidden||e.altKey||e.ctrlKey||e.metaKey||/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName))return;
  if(e.key==="ArrowLeft")step(-1);else if(e.key==="ArrowRight")step(1);
});
let tx=0,ty=0,sw=false;
$("detail").addEventListener("touchstart",e=>{sw=!e.target.closest(".sel,.lvl,.tw2");tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
$("detail").addEventListener("touchend",e=>{if(!sw)return;const t=e.changedTouches[0],dx=t.clientX-tx;if(Math.abs(dx)>80&&Math.abs(t.clientY-ty)<50)step(dx>0?-1:1)},{passive:true});
/* FX1 skill selector, FX4 copy button */
$("detail").addEventListener("click",e=>{
  const b=e.target.closest(".pick"),c=e.target.closest(".cp");
  if(c){copyLink(c);return}
  if(!b)return;
  $("detail").querySelectorAll(".pick").forEach(x=>{x.classList.toggle("on",x===b);x.setAttribute("aria-selected",x===b)});
  $("detail").querySelectorAll(".skill").forEach((x,i)=>x.classList.toggle("on",i===+b.dataset.n));
});
/* FX6 featured banner */
(function(){
  const f=$("feat");const today=dayHero();let cur=today,timer=null;
  f.innerHTML=H.map((h,i)=>`<a class="slide${i===today?" on":""}" href="#${slug(h.n)}" tabindex="${i===today?0:-1}"><img class="bg" src="${h.p}" alt="" aria-hidden="true"><img class="pt" src="${h.p}" alt=""><span class="fx"><small>${i===today?"Hero of the day":"Featured hero"}</small><b>${esc(h.n)}</b><em>${esc(S[h.s])}</em><q>${esc(h.q)}</q><span class="go">View hero \u2192</span></span></a>`).join("")+`<div class="dots">${H.map((h,i)=>`<button type="button" class="dot${i===today?" on":""}" data-i="${i}" aria-label="Show ${esc(h.n)}"></button>`).join("")}</div>`;
  const show=i=>{cur=(i+H.length)%H.length;f.querySelectorAll(".slide").forEach((s,n)=>{s.classList.toggle("on",n===cur);s.tabIndex=n===cur?0:-1});f.querySelectorAll(".dot").forEach((d,n)=>d.classList.toggle("on",n===cur))};
  const stop=()=>{clearInterval(timer);timer=null},start=()=>{if(calm.matches||timer)return;timer=setInterval(()=>{if(!$("roster").hidden)show(cur+1)},6000)};
  f.addEventListener("click",e=>{const d=e.target.closest(".dot");if(d)show(+d.dataset.i)});
  ["pointerenter","focusin"].forEach(t=>f.addEventListener(t,stop));
  ["pointerleave","focusout"].forEach(t=>f.addEventListener(t,start));
  start();
})();
/* FX7 typewriter quote */
let tq=0;
function typeQuote(){
  clearInterval(tq);const b=$("detail").querySelector("blockquote");
  if(!b||calm.matches)return;
  const t=b.textContent;b.setAttribute("aria-label",t);b.style.minHeight=b.offsetHeight+"px";b.textContent="";b.classList.add("tw");
  let i=0;tq=setInterval(()=>{b.textContent=t.slice(0,++i);if(i>=t.length){clearInterval(tq);b.classList.remove("tw");b.style.minHeight=""}},24);
}
/* FX3 card-to-page transition, router */
const vt=!!document.startViewTransition&&!calm.matches;
let first=true,lastSlug="";
$("grid").addEventListener("click",e=>{const a=e.target.closest(".card");if(a&&vt){const i=a.querySelector(".art");if(i)i.style.viewTransitionName="hero"}});
function route(){
  const h=H.find(x=>slug(x.n)===location.hash.slice(1));
  const paint=()=>{
    $("roster").hidden=!!h;$("detail").hidden=!h;
    if(h){
      lastSlug=slug(h.n);$("detail").innerHTML=detail(h);glow(h.c||h.p,$("detail"));
      document.title=`${h.n} | THE ANIMOBA`;window.scrollTo(0,0);typeQuote();revealOnScroll();
      const p=$("detail").querySelector(".por");if(p&&vt)p.style.viewTransitionName="hero";
    }else{
      document.title="Heroes | THE ANIMOBA";
      const a=vt&&lastSlug&&$("grid").querySelector(`a[href="#${lastSlug}"] .art`);if(a)a.style.viewTransitionName="hero";
    }
  };
  if(first||!vt){first=false;paint();return}
  const old=$("detail").hidden?null:$("detail").querySelector(".por");
  if(old)old.style.viewTransitionName="hero";
  const R=document.documentElement;R.classList.add("vt");
  document.startViewTransition(paint).finished.finally(()=>{R.classList.remove("vt");document.querySelectorAll('[style*="view-transition-name"]').forEach(x=>x.style.viewTransitionName="")});
}
addEventListener("hashchange",route);
render();route();
