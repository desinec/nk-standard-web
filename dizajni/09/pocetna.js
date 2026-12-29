/* Dizajn 9: Tribina. Sjedalice slože godinu osnutka. */
DZ.pocetna=function(C,P){
 var g=(C.klub.st[0].b.match(/\d{4}/)||["1950"])[0],Z={0:"01110100011000110001100011000101110",1:"00100011000010000100001000010001110",2:"01110100010000100110010001000011111",3:"11110000010000101110000010000111110",4:"00010001100101010010111110001000010",5:"11111100001111000001000011000101110",6:"01110100001000011110100011000101110",7:"11111000010001000100010000100001000",8:"01110100011000101110100011000101110",9:"01110100011000101111000010000101110"};
 var K=84,R=18,o=[],r,c,k;
 for(c=0;c<K;c++){k="";for(r=0;r<R;r++){var u=c-19,z=Math.floor(u/12),x=Math.floor((u%12)/2),y=Math.floor((r-2)/2),on=u>=0&&z<4&&x<5&&y>=0&&y<7&&Z[g[z]][y*5+x]==="1";k+='<rect class="'+(on?"n":"")+'" x="'+(c*20+3)+'" y="'+(r*20+3)+'" width="14" height="13" rx="4"/>'}o.push('<g style="--i:'+c+'">'+k+"</g>")}
 return `
<section class="hero9"><div class="wrap"><h1 class="u1">${C.ime}</h1><p class="trd u2">${C.trad}</p><p class="uv u2">${C.uvod}</p><div class="x-acts u3">${P.cta()}${P.cta2()}</div></div>
 <div class="trib" aria-hidden="true"><svg viewBox="0 0 1680 362" preserveAspectRatio="xMidYMid slice">${o.join("")}</svg><i class="ogr"></i></div></section>
<section class="ut"><div class="wrap">${P.mjesto("h-match")}</div></section>
<section class="klb"><div class="wrap"><h2 class="rv">${C.klub.h2r}</h2><p class="x-p rv">${C.klub.p}</p><div class="rv">${P.st(C.klub.st)}</div><div class="rv">${P.a(C.klub.link,"link")}</div></div></section>
<section class="skl"><div class="wrap"><figure class="lk x-slika uz">${P.foto("trener",1500,'loading="lazy"')}</figure><div><h2 class="rv">${C.skola.h2}</h2><p class="x-p rv">${C.skola.p}</p><div class="rv">${P.st(C.skola.st)}</div><div class="rv">${P.a(C.skola.link,"btn")}</div></div></div></section>
${P.nov()}
<section class="sve"><div class="wrap"><h2 class="rv">${C.sve.h2}</h2><p class="x-p rv">${C.sve.p}</p><div class="sje">${P.karte(function(k){return `<a class="rv" href="${k.href}">${P.ik(k.ic)}<b>${k.h3}</b><span>${k.p}</span><i class="link">${k.link}</i></a>`})}</div></div></section>
${P.spon()}
<section class="kr"><div class="wrap"><h2 class="rv">${C.kraj.h2}</h2><p class="x-p rv">${C.kraj.p}</p><div class="rv">${P.cta()}</div></div><span class="red9" aria-hidden="true"></span></section>`};
