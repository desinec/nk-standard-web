/* Dizajn 3: Izlazak iz tunela */
DZ.pocetna=function(C,P){return `
<div class="tun" data-p="ljepljivo"><div class="tun-in">
 <svg class="zid" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M0 0L30 57M100 0L70 57M0 100L30 92M100 100L70 92"/></svg>
 <figure>${P.foto("stadion",2200,'fetchpriority="high"')}</figure>
 <div class="wrap tx"><h1 class="u2">${C.ime}</h1><p class="trd u3">${C.trad}</p><p class="uv u3">${C.uvod}</p><div class="x-acts u4">${P.cta()}${P.cta2()}</div></div>
 <p class="na" aria-hidden="true">${C.prica}</p>
</div></div>
<section class="ut"><div class="wrap">${P.mjesto("h-match")}</div></section>
<section class="klb"><div class="wrap"><div><h2 class="rv">${C.klub.h2}</h2><p class="x-p rv">${C.klub.p}</p><div class="rv">${P.a(C.klub.link,"link")}</div></div><div class="rv">${P.st(C.klub.st)}</div></div></section>
<section class="sk"><div class="wrap"><figure class="ot uz">${P.foto("trk",1900,'loading="lazy"')}</figure><div class="ds"><h2 class="rv">${C.skola.h2r}</h2><div class="rv"><p class="x-p">${C.skola.p}</p>${P.st(C.skola.st)}${P.a(C.skola.link,"btn")}</div></div></div></section>
${P.nov()}
<section class="sve"><div class="wrap"><div class="glv rv"><h2>${C.sve.h2}</h2><p class="x-p">${C.sve.p}</p></div>
 <div class="vr">${P.karte(function(k,i){return `<a class="rv" href="${k.href}">${P.foto(["narancasti","lopta","udarac","stadion"][i],800,'loading="lazy"')}<span><b>${k.h3}</b><em>${k.p}</em><i class="link">${k.link}</i></span></a>`})}</div></div></section>
${P.spon()}
<section class="kr"><div class="wrap"><h2 class="rv">${C.kraj.h2}</h2><p class="x-p rv">${C.kraj.p}</p><div class="rv">${P.cta()}</div></div></section>`};
