/* Skripta samo za stranicu Galerija */
(function(){
"use strict";
var S=NK.sadrzaj,el=NK.el,box=NK.$("gallery"),more=NK.$("more"),STEP=6,shown=STEP;
S.live(box,function(d){
 var L=d.gallery.slice().sort(function(a,b){return b.date.localeCompare(a.date)});
 function draw(){box.textContent="";if(!L.length){S.empty(box,"Fotografije uskoro.");more.hidden=true;return}
  L.slice(0,shown).forEach(function(g){var s=el("section","g-set");s.style.padding=0;s.appendChild(el("h2",null,g.title));s.appendChild(el("p","note",S.fmtLong(g.date)));s.appendChild(S.thumbs(g.images,g.title));box.appendChild(s)});
  more.hidden=shown>=L.length}
 more.onclick=function(){shown+=STEP;draw()};draw()});
})();
