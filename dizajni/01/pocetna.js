/* Dizajn 1: Semafor */
DZ.pocetna=function(C,P){var g=(C.klub.st[0].b.match(/\d{4}/)||["1950"])[0];return `
<section class="hero1"><div class="wrap">
 <div class="tx"><h1 class="u1">${C.prvi}<br>${C.ostalo}</h1><p class="trd u2">${C.trad}</p><p class="uv u3">${C.uvod}</p><div class="x-acts u4">${P.cta()}${P.cta2()}</div></div>
 <div class="sem" aria-hidden="true">${g.split("").map(function(z,i){return `<span style="--i:${i}"><b>${z}</b><i>${z}</i></span>`}).join("")}</div>
 <div class="utk u4">${P.mjesto("h-match")}</div>
</div></section>
${P.nov()}
<section class="klb"><div class="wrap"><h2 class="rv">${C.klub.h2}</h2><div class="rv"><p class="x-p">${C.klub.p}</p>${P.a(C.klub.link,"link")}</div>
 <div class="tab rv">${C.klub.st.concat(C.skola.st).map(function(s){return `<div><dt>${s.t}</dt><dd>${s.b.replace("<b","<b data-broj")}</dd></div>`}).join("")}</div></div></section>
<section class="sk"><figure class="x-slika">${P.foto("trk",1900,'loading="lazy"')}</figure><div class="wrap"><div class="plo rv"><h2>${C.skola.h2r}</h2><p class="x-p">${C.skola.p}</p>${P.a(C.skola.link,"btn")}</div></div></section>
<section class="sve"><div class="wrap"><div class="glv rv"><h2>${C.sve.h2}</h2><p class="x-p">${C.sve.p}</p></div>
 <ul>${P.karte(function(k){return `<li class="rv"><a href="${k.href}">${P.ik(k.ic)}<b>${k.h3}</b><span>${k.p}</span><i class="link">${k.link}</i></a></li>`})}</ul></div></section>
${P.spon()}
<section class="kr"><div class="wrap"><h2 class="rv">${C.kraj.h2}</h2><div class="rv"><p class="x-p">${C.kraj.p}</p>${P.cta()}</div></div></section>`};
