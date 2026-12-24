/* Skripta samo za stranicu Tablice */
(function(){
"use strict";
var S=NK.sadrzaj,el=NK.el,box=NK.$("tables"),ch=NK.$("chips"),cur="";
/* naziv stupca, puni naziv, klasa (hm = skriveno na mobitelu) */
var COL=[["#","Mjesto","n"],["Klub","Klub",""],["Ut.","Odigrano","n"],["P","Pobjede","n hm"],["N","Neriješeno","n hm"],["I","Porazi","n hm"],["Gol","Golovi","n"],["Bod.","Bodovi","n pts"]];
S.live(box,function(d){
 function draw(){
  var ag=S.ages(d.tables);if(ag.indexOf(cur)<0)cur=ag[0]||"";
  S.chips(ch,ag,cur,function(a){cur=a;draw()});
  if(!ag.length){S.empty(box,"Tablice će biti objavljene uskoro.");return}
  var t=d.tables.filter(function(x){return x.age===cur})[0];box.textContent="";
  var h=el("div","tb-h");h.appendChild(el("h2",null,t.comp||cur));h.appendChild(el("p","note","Stanje: "+S.fmtLong(t.date)));box.appendChild(h);
  var w=el("div","tb"),tb=el("table"),hd=el("thead"),tr=el("tr");
  COL.forEach(function(c){var x=el("th",c[2],c[0]);x.scope="col";x.title=c[1];tr.appendChild(x)});hd.appendChild(tr);tb.appendChild(hd);
  var bd=el("tbody");t.rows.forEach(function(r){var y=el("tr",S.ours(r[1])?"us":"");COL.forEach(function(c,i){y.appendChild(el("td",c[2],r[i]))});bd.appendChild(y)});
  tb.appendChild(bd);w.appendChild(tb);box.appendChild(w)}
 draw()});
})();
