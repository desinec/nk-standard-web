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

var s=$("squad");
if(s)groups(CLUB.squad,2).forEach(function(g){s.appendChild(el("h2",null,g));var w=el("div","sq");
 CLUB.squad.filter(function(p){return p[2]===g}).forEach(function(p){var r=el("div","sq-p");r.appendChild(el("b",null,p[0]));var n=el("span");n.appendChild(el("strong",null,p[1]));n.appendChild(el("span","note",p[3]?p[3]+".":""));r.appendChild(n);
  if(p[0]===CLUB.captain)r.appendChild(el("span","cap","Kapetan"));w.appendChild(r)});s.appendChild(w)});

var d=$("docs");
if(d)groups(CLUB.docs,"group").forEach(function(g){d.appendChild(el("h2",null,g));var w=el("div","dl");
 CLUB.docs.filter(function(x){return x.group===g}).forEach(function(x){var a=el("a");a.href=x.file;a.setAttribute("download","");a.appendChild(el("span","dl-t",x.file.split(".").pop().toUpperCase()));
  var t=el("span");t.appendChild(el("b",null,x.name));t.appendChild(el("span","note",x.note));a.appendChild(t);a.appendChild(el("span","dl-g","Preuzmi"));w.appendChild(a)});d.appendChild(w)});

var f=$("faq");
if(f)CLUB.faq.forEach(function(g){f.appendChild(el("h2",null,g.group));g.items.forEach(function(q){var x=el("details");x.appendChild(el("summary",null,q[0]));x.appendChild(el("p",null,q[1]));f.appendChild(x)})});
})();
