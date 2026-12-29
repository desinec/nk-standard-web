/* Dizajn 4: Ulaznica */
DZ.pocetna=function(C,P){var g=(C.klub.st[0].b.match(/\d{4}/)||["1950"])[0];return `
<section class="hero4"><div class="wrap"><div class="ul gl4 u1">
 <figure class="x-slika">${P.foto("trk",1500,'fetchpriority="high"')}</figure>
 <div class="tx"><p class="oz">${C.eye}</p><h1>${C.prvi}<br>${C.ostalo}</h1><p class="trd">${C.trad}</p><p class="uv">${C.uvod}</p><div class="x-acts">${P.cta()}${P.cta2()}</div></div>
 <div class="od" aria-hidden="true">${P.grb()}<b>${g}</b></div></div></div></section>
<section class="ut"><div class="wrap">${P.mjesto("h-match")}</div></section>
<section class="klb"><div class="wrap"><div class="rv"><h2>${C.klub.h2}</h2><p class="x-p">${C.klub.p}</p>${P.a(C.klub.link,"link")}</div>
 <div class="dv">${C.klub.st.map(function(s,i){return `<div class="ul ma${i} rv"><dd>${s.b.replace("<b","<b data-broj")}</dd><dt>${s.t}</dt></div>`}).join("")}</div></div></section>
<section class="sk"><div class="wrap"><div class="ul sir rv"><div class="tx"><h2>${C.skola.h2}</h2><p>${C.skola.p}</p>${P.a(C.skola.link,"btn")}</div><figure class="x-slika">${P.foto("trener",1400,'loading="lazy"')}</figure><div class="od">${P.st(C.skola.st)}</div></div></div></section>
${P.nov()}
<section class="sve"><div class="wrap"><div class="glv rv"><h2>${C.sve.h2}</h2><p class="x-p">${C.sve.p}</p></div>
 <div class="ka">${P.karte(function(k){return `<a class="ul rv" href="${k.href}"><span class="g">${P.ik(k.ic)}<b>${k.h3}</b><span>${k.p}</span></span><i class="d">${k.link}</i></a>`})}</div></div></section>
${P.spon()}
<section class="kr"><div class="wrap"><div class="ul crv rv"><div class="tx"><h2>${C.kraj.h2}</h2><p>${C.kraj.p}</p></div><div class="od">${P.cta()}</div></div></div></section>`};
