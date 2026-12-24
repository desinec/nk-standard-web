/* Skripta samo za stranicu Treninzi */
(function(){
"use strict";
var S=NK.sadrzaj,el=NK.el,box=NK.$("trainings"),ch=NK.$("chips"),cur="",DANI=["Ponedjeljak","Utorak","Srijeda","Četvrtak","Petak","Subota","Nedjelja"];
S.live(box,function(d){
 function draw(){
  var ag=S.ages(d.trainings);if(ag.indexOf(cur)<0)cur=ag[0]||"";
  S.chips(ch,ag,cur,function(a){cur=a;draw()});
  if(!ag.length){S.empty(box,"Termini treninga bit će objavljeni uskoro.");return}
  box.textContent="";box.appendChild(el("h2",null,cur));var g=el("div","tr-days");
  var min=function(t){var m=/(\d{1,2})[:.](\d\d)/.exec(t);return m?+m[1]*60+ +m[2]:0};
  d.trainings.filter(function(t){return t.age===cur}).sort(function(a,b){return DANI.indexOf(a.day)-DANI.indexOf(b.day)||min(a.time)-min(b.time)})
   .forEach(function(t){var c=el("article","tr-d");c.appendChild(el("h3",null,t.day));c.appendChild(el("b",null,t.time));if(t.place)c.appendChild(el("p",null,t.place));if(t.note)c.appendChild(el("p","tr-n",t.note));g.appendChild(c)});
  box.appendChild(g)}
 draw()});
})();
