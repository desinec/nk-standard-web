/* Dizajn 6: Naslovnica */
DZ.pocetna=function(C,P){return `
<section class="hero6" data-p="odlazak"><figure>${P.foto("trk",2200,'fetchpriority="high"')}</figure><div class="wrap">
 <h1 class="u2">${C.ime}</h1>
 <div class="dn u3"><p class="trd">${C.trad}</p><div><p class="uv">${C.uvod}</p><div class="x-acts">${P.cta()}${P.cta2()}</div></div></div></div></section>
<section class="klb"><div class="wrap"><p class="cit rv">${C.klub.h2r}</p><div class="stp rv"><p>${C.klub.p}</p></div><div class="rv">${P.a(C.klub.link,"link")}</div></div></section>
<section class="dup"><figure class="x-slika uz">${P.foto("udarac",1300,'loading="lazy"')}</figure><div class="bri">${P.st(C.klub.st,"x-st rv")}</div></section>
<section class="skl"><div class="wrap"><div class="rv"><h2>${C.skola.h2}</h2><p class="x-p">${C.skola.p}</p>${P.st(C.skola.st)}${P.a(C.skola.link,"btn")}</div></div><figure class="x-slika uz">${P.foto("dvojica",1500,'loading="lazy"')}</figure></section>
<section class="ut"><div class="wrap">${P.mjesto("h-match")}</div></section>
${P.nov()}
<section class="sve"><div class="wrap"><h2 class="rv">${C.sve.h2}</h2><p class="x-p rv">${C.sve.p}</p>
 <div class="ru">${P.karte(function(k,i){return `<a class="rv r${i}" href="${k.href}"><figure class="x-slika">${P.foto(["narancasti","lopta","liga","stadion"][i],900,'loading="lazy"')}</figure><b>${k.h3}</b><span>${k.p}</span><i class="link">${k.link}</i></a>`})}</div></div></section>
${P.spon()}
<section class="kr"><div class="wrap"><h2 class="rv">${C.kraj.h2}</h2><p class="x-p rv">${C.kraj.p}</p><div class="rv">${P.cta()}</div></div></section>`};
