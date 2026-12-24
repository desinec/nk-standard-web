/* Skripta samo za stranicu Obavijesti */
(function(){
"use strict";
var S=NK.sadrzaj,el=NK.el,box=NK.$("news"),more=NK.$("more"),STEP=10,shown=STEP;
S.live(box,function(d){
 var L=S.newsSorted(d);
 /* poveznica s Početne vodi na određenu obavijest, i kad je starija */
 var id=decodeURIComponent(location.hash.slice(1)),at=L.findIndex(function(n){return "n-"+n.id===id});
 if(at>=shown)shown=at+1;
 function draw(){box.textContent="";if(!L.length){S.empty(box,"Trenutno nema obavijesti.");more.hidden=true;return}
  L.slice(0,shown).forEach(function(n){var a=el("article","n-full");a.id="n-"+n.id;
   var t=el("time",null,S.fmtLong(n.date));t.dateTime=n.date;a.appendChild(t);a.appendChild(el("h2",null,n.title));a.appendChild(el("p",null,n.text));
   if(n.images&&n.images.length)a.appendChild(S.thumbs(n.images,n.title));box.appendChild(a)});
  more.hidden=shown>=L.length}
 more.onclick=function(){shown+=STEP;draw()};
 draw();
 if(at>=0)document.getElementById(id).scrollIntoView()});
})();
