/* Stranice Treneri, Seniori, Dokumenti i Česta pitanja: podaci su u js/club.js */
(function(){
"use strict";
var $=NK.$,el=NK.el;
function groups(list,key){var o=[];list.forEach(function(x){if(o.indexOf(x[key])<0)o.push(x[key])});return o}

var c=$("coaches");
if(c)CLUB.coaches.forEach(function(t){var a=el("article","pc"),i=el("div","pc-img");
 if(t.img){var im=el("img");im.src=t.img;im.alt=t.name;im.loading="lazy";i.appendChild(im)}
 else{i.textContent=t.name.split(/\s+/).map(function(w){return w.charAt(0)}).slice(0,2).join("");i.setAttribute("aria-hidden","true")}
 a.appendChild(i);var b=el("div","pc-b");b.appendChild(el("h3",null,t.name));b.appendChild(el("p","role",t.role));b.appendChild(el("p",null,t.team));if(t.license)b.appendChild(el("p",null,"Licenca: "+t.license));a.appendChild(b);c.appendChild(a)});

/* Seniori: postava na terenu, klupa i kartica igrača */
var s=$("squad");
if(s){
 var by={},used={},card=el("dialog","pl");
 CLUB.squad.forEach(function(p){by[p.n]=p});
 card.setAttribute("aria-labelledby","pl-name");document.body.appendChild(card);
 card.addEventListener("click",function(e){if(e.target===card)card.close()});

 var openCard=function(p){
  card.textContent="";
  var x=el("button","pl-x","×");x.type="button";x.setAttribute("aria-label","Zatvori");x.onclick=function(){card.close()};
  var pic=el("div","pl-pic");
  if(p.img){var im=el("img");im.src=p.img;im.alt=p.name;pic.appendChild(im)}
  else pic.innerHTML='<svg class="pl-sil" viewBox="0 0 200 200" aria-hidden="true"><path d="M100 28c22 0 36 17 36 40 0 17-7 32-17 40v13c30 7 57 16 66 36 5 11 7 25 8 43H7c1-18 3-32 8-43 9-20 36-29 66-36v-13c-10-8-17-23-17-40 0-23 14-40 36-40z"/></svg>';
  pic.appendChild(el("b","pl-n",p.n));
  var b=el("div","pl-b"),h=el("h2",null,p.name);h.id="pl-name";b.appendChild(h);
  var m=el("p","pl-m",p.pos+(p.year?" · "+p.year+". godište":""));if(p.n===CLUB.captain)m.appendChild(el("span","cap","Kapetan"));b.appendChild(m);
  var k=Object.keys(p.stats||{}).slice(0,4);
  if(k.length){var dl=el("dl","pl-s");k.forEach(function(q){var g=el("div");g.appendChild(el("dt",null,q));g.appendChild(el("dd",null,p.stats[q]));dl.appendChild(g)});b.appendChild(dl)}
  card.appendChild(pic);card.appendChild(b);card.appendChild(x);card.showModal()};

 var token=function(p,cls){
  var a=el("button","tk "+cls+(p.pos==="Vratar"?" gk":""));a.type="button";a.setAttribute("aria-haspopup","dialog");
  a.setAttribute("aria-label","Broj "+p.n+", "+p.name+", "+p.pos.toLowerCase()+(p.n===CLUB.captain?", kapetan":""));
  var c=el("span","tk-c",p.n);if(p.n===CLUB.captain)c.appendChild(el("i",null,"K"));a.appendChild(c);
  var t=el("span","tk-t");t.appendChild(el("span","tk-n",p.name));if(cls==="on-bench")t.appendChild(el("small",null,p.pos));a.appendChild(t);
  a.onclick=function(){openCard(p)};return a};

 var board=el("div","board"),field=el("div","field"),bench=el("div","bench");
 field.innerHTML='<svg viewBox="0 0 680 800" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="3"><rect x="24" y="24" width="632" height="752" rx="3"/><path d="M24 400H656"/><circle cx="340" cy="400" r="76"/><path d="M160 24v122h360V24M250 24v46h180V24M160 776V654h360v122M250 776v-46h180v46"/><path d="M280 146a70 70 0 0 0 120 0M280 654a70 70 0 0 1 120 0"/></g><g fill="#fff"><circle cx="340" cy="400" r="5"/><circle cx="340" cy="106" r="5"/><circle cx="340" cy="694" r="5"/></g></svg>';
 var lines=[1].concat(String(CLUB.formation||"").split("-").map(Number).filter(Boolean)),i=0,last=lines.length-1,step=[0,0,34,29,23.5,19];
 lines.forEach(function(k,r){for(var j=0;j<k;j++){
  var p=by[(CLUB.lineup||[])[i++]];if(!p||used[p.n])continue;used[p.n]=1;
  var off=j-(k-1)/2,a=token(p,"on-field");
  a.style.left=50+off*(step[k]||90/k)+"%";
  a.style.top=(last?87-r*(73/last):87)+Math.abs(off)*(r===last?2.5:-2)+"%";
  a.style.setProperty("--i",r*3+j);field.appendChild(a)}});
 var rest=CLUB.squad.filter(function(p){return !used[p.n]});
 bench.appendChild(el("h2",null,"Klupa"));var bl=el("div","bench-l"+(rest.length>8?" many":""));rest.forEach(function(p){bl.appendChild(token(p,"on-bench"))});bench.appendChild(bl);
 var head=el("div","board-h");head.appendChild(el("h2",null,"Postava "+(CLUB.formation||"")));head.appendChild(el("p","note","Kliknite na igrača za njegovu karticu."));
 s.appendChild(head);board.appendChild(field);if(rest.length)board.appendChild(bench);s.appendChild(board);
}

var d=$("docs");
if(d)groups(CLUB.docs,"group").forEach(function(g){d.appendChild(el("h2",null,g));var w=el("div","dl");
 CLUB.docs.filter(function(x){return x.group===g}).forEach(function(x){var a=el("a");a.href=x.file;a.setAttribute("download","");a.appendChild(el("span","dl-t",x.file.split(".").pop().toUpperCase()));
  var t=el("span");t.appendChild(el("b",null,x.name));t.appendChild(el("span","note",x.note));a.appendChild(t);a.appendChild(el("span","dl-g","Preuzmi"));w.appendChild(a)});d.appendChild(w)});

var f=$("faq");
if(f)CLUB.faq.forEach(function(g){f.appendChild(el("h2",null,g.group));g.items.forEach(function(q){var x=el("details");x.appendChild(el("summary",null,q[0]));x.appendChild(el("p",null,q[1]));f.appendChild(x)})});
})();
