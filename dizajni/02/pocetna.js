/* Dizajn 2: Crvena točka. Jedna crvena lopta prati skrolanje od vrha do dna. */
DZ.pocetna=function(C,P){return `
<div class="mr2"><span class="toc" id="toc" aria-hidden="true"></span>
<section class="hero2" data-x=".8,.36,1"><div class="wrap"><h1 class="u1">${C.prvi}<br>${C.ostalo}</h1><div class="dn"><p class="trd u2">${C.trad}</p><p class="uv u3">${C.uvod}</p><div class="x-acts u4">${P.cta()}${P.cta2("link")}</div></div></div></section>
<section class="klb" data-x=".12,.5,.46"><div class="wrap"><h2 class="rv">${C.klub.h2}</h2><div class="rv"><p class="x-p">${C.klub.p}</p>${P.a(C.klub.link,"link")}</div></div></section>
<section class="br" data-x=".93,.5,.34"><div class="wrap">${C.klub.st.map(function(s){return `<div class="rv"><dd>${s.b.replace("<b","<b data-broj")}</dd><dt>${s.t}</dt></div>`}).join("")}</div></section>
<section class="sk" data-x=".06,.2,.3"><div class="wrap"><figure class="x-slika rv">${P.foto("trener",1700,'loading="lazy"')}</figure><h2 class="rv">${C.skola.h2}</h2><div class="rv"><p class="x-p">${C.skola.p}</p>${P.st(C.skola.st)}${P.a(C.skola.link,"btn")}</div></div></section>
<section class="ut" data-x=".96,.1,.2"><div class="wrap">${P.mjesto("h-match")}</div></section>
<div data-x=".97,.1,.16">${P.nov()}</div>
<section class="sve" data-x=".03,.3,.2"><div class="wrap"><h2 class="rv">${C.sve.h2}</h2><p class="x-p rv">${C.sve.p}</p><div class="ce">${P.karte(function(k){return `<a class="rv" href="${k.href}"><b>${k.h3}</b><span>${k.p}</span><i class="link">${k.link}</i></a>`})}</div></div></section>
${P.spon()}
<section class="kr" data-x=".82,.5,1.15"><div class="wrap"><h2 class="rv">${C.kraj.h2}</h2><p class="x-p rv">${C.kraj.p}</p><div class="rv">${P.cta()}</div></div></section></div>`};
DZ.ucinak=function(){
 var m=document.querySelector(".mr2"),t=document.getElementById("toc"),T=[],w=false;
 function mj(){var r=m.getBoundingClientRect();T=[].map.call(m.querySelectorAll("[data-x]"),function(s){var q=s.getBoundingClientRect(),a=s.dataset.x.split(",").map(Number);return {y:q.top-r.top+q.height*a[1],x:a[0]*r.width,s:a[2]}});T.sort(function(a,b){return a.y-b.y});u()}
 function u(){w=false;var y=DZ.mirno?0:innerHeight*.5-m.getBoundingClientRect().top,i=0;while(i<T.length-1&&T[i+1].y<y)i++;var a=T[i],b=T[Math.min(i+1,T.length-1)],k=a===b?0:Math.max(0,Math.min(1,(y-a.y)/(b.y-a.y)));k=k*k*(3-2*k);
  var x=a.x+(b.x-a.x)*k,s=a.s+(b.s-a.s)*k,yy=a.y+(b.y-a.y)*k;t.style.transform="translate3d("+x.toFixed(1)+"px,"+yy.toFixed(1)+"px,0) scale("+s.toFixed(3)+")"}
 mj();addEventListener("load",mj);if(window.ResizeObserver)new ResizeObserver(mj).observe(m);
 addEventListener("scroll",function(){if(!w){w=true;requestAnimationFrame(u)}},{passive:true})};
