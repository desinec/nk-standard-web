/* Dizajn 7: Staklo */
DZ.pocetna=function(C,P){return `
<div class="poz7" aria-hidden="true">${P.foto("stadion",2200,'fetchpriority="high"').replace(/alt="[^"]*"/,'alt=""')}</div>
<section class="hero7"><div class="wrap"><div class="sta gl7 u1">${P.grb()}<h1>${C.ime}</h1><p class="trd">${C.trad}</p><p class="uv">${C.uvod}</p><div class="x-acts">${P.cta()}${P.cta2()}</div></div></div></section>
<section class="ut"><div class="wrap">${P.mjesto("h-match")}</div></section>
<section class="mz"><div class="wrap">
 <div class="sta a rv"><h2>${C.klub.h2}</h2><p class="x-p">${C.klub.p}</p>${P.a(C.klub.link,"link")}</div>
 ${C.klub.st.map(function(s,i){return `<div class="sta b${i} rv"><dd>${s.b.replace("<b","<b data-broj")}</dd><dt>${s.t}</dt></div>`}).join("")}
 <figure class="x-slika sl rv">${P.foto("trener",1400,'loading="lazy"')}</figure>
 <div class="sta c rv"><h2>${C.skola.h2}</h2><p class="x-p">${C.skola.p}</p>${P.st(C.skola.st)}${P.a(C.skola.link,"btn")}</div>
</div></section>
<section class="pro" aria-hidden="true"></section>
${P.nov()}
<section class="sve"><div class="wrap"><div class="sta li rv"><div><h2>${C.sve.h2}</h2><p class="x-p">${C.sve.p}</p></div>
 <ul>${P.karte(function(k){return `<li><a href="${k.href}">${P.ik(k.ic)}<span><b>${k.h3}</b>${k.p}</span></a></li>`})}</ul></div></div></section>
${P.spon()}
<section class="kr"><div class="wrap"><h2 class="rv">${C.kraj.h2}</h2><p class="x-p rv">${C.kraj.p}</p><div class="rv">${P.cta()}</div></div></section>`};
