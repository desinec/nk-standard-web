/* Dizajn 10: Prijenos uživo */
DZ.pocetna=function(C,P){
 function tr3(h,s){return `<div class="gfx uz"><span class="gg">${P.grb()}</span><span class="gn">${h}</span><span class="gs">${s}</span></div>`}
 return `
<section class="hero10"><figure>${P.foto("trk",2200,'fetchpriority="high"')}</figure><div class="wrap">
 <div class="don"><span class="gg">${P.grb()}</span><h1 class="gn">${C.ime}</h1><p class="gs">${C.trad}</p></div></div></section>
<section class="naj"><div class="wrap"><p>${C.uvod}</p><div class="x-acts">${P.cta()}${P.cta2()}</div></div></section>
<section class="ut"><div class="wrap">${P.mjesto("h-match")}</div></section>
<section class="kad"><figure class="x-slika" data-p>${P.foto("stadion",2000,'loading="lazy"')}</figure><div class="wrap"><div class="gfx gr uz"><h2>${C.klub.h2r}</h2><div class="tz"><p>${C.klub.p}</p>${P.a(C.klub.link,"link")}</div></div>
 <div class="stat10 uz">${C.klub.st.concat(C.skola.st).map(function(s,i){return `<div style="--i:${i}"><dd>${s.b.replace("<b","<b data-broj")}</dd><dt>${s.t}</dt></div>`}).join("")}</div></div></section>
<section class="kad dr"><figure class="x-slika" data-p>${P.foto("trener",2000,'loading="lazy"')}</figure><div class="wrap"><div class="gfx gr uz"><h2>${C.skola.h2r}</h2><div class="tz"><p>${C.skola.p}</p>${P.a(C.skola.link,"btn")}</div></div></div></section>
${P.nov()}
<section class="sve"><div class="wrap"><div class="glv rv"><h2>${C.sve.h2}</h2><p class="x-p">${C.sve.p}</p></div>
 <div class="ras">${P.karte(function(k){return `<a class="rv" href="${k.href}"><span class="i">${P.ik(k.ic)}</span><b>${k.h3}</b><span class="o">${k.p}</span><i>${k.link}</i></a>`})}</div></div></section>
${P.spon()}
<section class="kr"><div class="wrap"><h2 class="rv">${C.kraj.h2}</h2><p class="x-p rv">${C.kraj.p}</p><div class="rv">${P.cta()}</div></div></section>`};
