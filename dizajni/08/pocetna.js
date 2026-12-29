/* Dizajn 8: Velika slova. Golemi redovi teksta, fotografija se otvori iza reda na kojem je miš. */
DZ.pocetna=function(C,P){var f=["narancasti","lopta","udarac","stadion"];return `
<section class="hero8"><div class="wrap"><h1 class="u1">${C.prvi}<br>${C.ostalo}</h1><div class="dn u3"><p class="trd">${C.trad}</p><p class="uv">${C.uvod}</p><div class="x-acts">${P.cta()}${P.cta2()}</div></div></div></section>
<section class="vel" id="vel"><div class="sli" aria-hidden="true">${f.map(function(x){return P.foto(x,1700,'loading="lazy"').replace(/alt="[^"]*"/,'alt=""')}).join("")}</div>
 <div class="wrap"><h2 class="sr">${C.sve.h2}</h2><p class="uvd rv">${C.sve.p}</p>${P.karte(function(k,i){return `<a class="rv" data-i="${i}" href="${k.href}"><b>${k.h3}</b><span>${k.p}</span></a>`})}</div></section>
<section class="ut"><div class="wrap">${P.mjesto("h-match")}</div></section>
<section class="klb"><div class="wrap"><h2 class="po" data-p="ulaz">${C.klub.h2}</h2><div class="dvo"><p class="x-p rv">${C.klub.p}</p><div class="rv">${P.st(C.klub.st)}${P.a(C.klub.link,"link")}</div></div></div></section>
<section class="skl"><div class="wrap"><h2 class="po" data-p="ulaz">${C.skola.h2}</h2><figure class="x-slika uz">${P.foto("trk",2000,'loading="lazy"')}</figure><div class="dvo"><p class="x-p rv">${C.skola.p}</p><div class="rv">${P.st(C.skola.st)}${P.a(C.skola.link,"btn")}</div></div></div></section>
${P.nov()}
${P.spon()}
<section class="kr"><div class="wrap"><h2 class="rv">${C.kraj.h2}</h2><div class="rv"><p>${C.kraj.p}</p>${P.cta()}</div></div></section>`};
DZ.ucinak=function(){var v=document.getElementById("vel"),im=v.querySelectorAll("img");
 function o(i){v.classList.toggle("ot",i>-1);im.forEach(function(x,k){x.classList.toggle("on",k===i)})}
 v.querySelectorAll("a").forEach(function(a){var i=+a.dataset.i;a.addEventListener("pointerenter",function(e){if(e.pointerType==="mouse")o(i)});a.addEventListener("focus",function(){if(a.matches(":focus-visible"))o(i)});a.addEventListener("pointerleave",function(){o(-1)});a.addEventListener("blur",function(){o(-1)})})};
