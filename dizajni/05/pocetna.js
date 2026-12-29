/* Dizajn 5: Trenerova ploča */
DZ.pocetna=function(C,P){
 function pod(t){return `<span class="pod uz">${t}<svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M3 13C60 5 140 4 200 8S280 13 297 7"/></svg></span>`}
 return `
<section class="hero5"><div class="wrap"><div class="tx"><h1 class="u1">${C.ime}</h1><p class="trd u2">${C.trad}</p><p class="uv u3">${C.uvod}</p><div class="x-acts u4">${P.cta()}${P.cta2()}</div></div>
 <div class="ploca u2" aria-hidden="true"><svg viewBox="0 0 520 620">
  <g class="te"><rect x="14" y="14" width="492" height="592" rx="4"/><path d="M14 606h492M130 14v112h260V14M200 14v44h120V14M212 126a56 56 0 0 0 96 0M170 606a90 90 0 0 1 180 0"/></g>
  <g class="pr"><path d="M86 170l24 24m0-24l-24 24M196 196l24 24m0-24l-24 24M300 190l24 24m0-24l-24 24M410 166l24 24m0-24l-24 24M248 318l24 24m0-24l-24 24"/></g>
  <g class="mi"><circle cx="260" cy="520" r="17"/><circle cx="120" cy="430" r="17"/><circle cx="404" cy="404" r="17"/><circle cx="336" cy="282" r="17"/><circle cx="150" cy="268" r="17"/></g>
  <g class="ak"><path pathLength="1" style="--i:0" d="M243 508C200 480 160 470 137 444"/><path pathLength="1" style="--i:1" d="M128 412C140 360 144 320 149 290"/><path pathLength="1" style="--i:2" d="M168 262C220 230 280 250 318 274"/><path pathLength="1" style="--i:3" d="M345 266C366 210 330 120 276 74"/></g>
  <g class="vrh"><path style="--i:0" d="M150 442l-14 2 3 15"/><path style="--i:1" d="M139 301l11-12 9 13"/><path style="--i:2" d="M306 278l13-3-4-14"/><path style="--i:3" d="M278 90l-3-17 17 4"/></g></svg></div></div></section>
<section class="ut"><div class="wrap">${P.mjesto("h-match")}</div></section>
<section class="klb"><div class="wrap"><h2 class="rv">${pod(C.klub.h2r)}</h2><div class="rv"><p class="x-p">${C.klub.p}</p>${P.a(C.klub.link,"link")}</div>${P.st(C.klub.st,"x-st rv")}</div></section>
<section class="sk"><div class="wrap"><figure class="x-slika rv">${P.foto("trener",1500,'loading="lazy"')}</figure><div class="rv"><h2>${C.skola.h2}</h2><p class="x-p">${C.skola.p}</p>${P.st(C.skola.st)}${P.a(C.skola.link,"btn")}</div></div></section>
${P.nov()}
<section class="sve"><div class="wrap"><h2 class="rv">${pod(C.sve.h2)}</h2><p class="x-p rv">${C.sve.p}</p>
 <div class="mg uz"><svg class="veza" viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M125 60C200 0 300 0 375 60S550 120 625 60 800 0 875 60"/></svg>${P.karte(function(k){return `<a href="${k.href}"><span class="ma">${P.ik(k.ic)}</span><b>${k.h3}</b><span>${k.p}</span><i class="link">${k.link}</i></a>`})}</div></div></section>
${P.spon()}
<section class="kr"><div class="wrap"><h2 class="rv">${pod(C.kraj.h2)}</h2><p class="x-p rv">${C.kraj.p}</p><div class="rv">${P.cta()}</div></div></section>`};
