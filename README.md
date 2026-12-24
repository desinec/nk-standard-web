# NK Standard – predložak web stranice

Pokazna stranica za paket **Standard** (600 €). Nastala je iz `nk-osnovno-web` i sadrži sve iz
paketa Osnovno te: obavijesti, utakmice, treninge, tablice, galeriju, trenere, seniore, dokumente,
podršku klubu i česta pitanja.

Za pregled dvaput kliknite `index.html`. Ništa ne treba instalirati.

## Gdje se što mijenja

| Što | Gdje |
|---|---|
| Naziv, godina osnutka, grb, adresa stranice, kontakt, sponzori, IBAN, članarine, treneri, seniori, dokumenti, česta pitanja | `js/club.js` |
| Postava seniora na terenu, statistike i slike igrača | `js/club.js`: `formation`, `lineup` i `squad` |
| Boje kluba (za sve stranice) | vrh datoteke `css/style.css` (uz boju promijenite i njezin `-rgb` zapis) |
| Grb kao slika | u mapu `slike/`, pa `crest:"slike/grb.png"` u `js/club.js` |
| Izbornik, podnožje | `js/layout.js` |
| Uzrasti i opisi u školi nogometa | `js/skola-nogometa.js` |
| Obavijesti, utakmice, treninzi, tablice, galerija | šalje klub preko `posalji.html` (vidi dolje) |
| Primjeri sadržaja za pokaznu stranicu | `js/primjer.js` |
| Obrasci za preuzimanje | `dokumenti/*.html`, zatim obrišite stari PDF i pokrenite `python alati/pripremi.py` |

## Novi klub u tri koraka

1. U `js/club.js` upišite `name`, `team`, `year`, `crest`, `site`, `contact` i `pay`. Boje su na vrhu `css/style.css`.
2. Pokrenite `python alati/pripremi.py`. Složi ikonu u kartici preglednika, sliku za dijeljenje linka i PDF obrasce s novim nazivom.
3. Pročitajte priču kluba, vremensku crtu i brojke u `o-klubu.html`, `index.html` i `skola-nogometa.html`: to je za svaki klub drugačije.

U tekstu stranice `<bdi data-k="ime">` znači „ovdje dođe naziv iz `js/club.js`” (isto i `od`, `godina`, `desetljeca`).
Slika pri dijeljenju linka radi tek kad je stranica objavljena i `site` upisan. Nakon toga pokrenite korak 2 ponovno.

Obrasci u mapi `dokumenti/` su predlošci. Klub ih treba pregledati prije korištenja.

## Kako sadržaj dolazi na stranicu

1. Klub otvori `posalji.html`, upiše svoj kod i pošalje obavijest, utakmicu, trening, slike ili tablicu.
2. Google skripta to spremi u vašu Google tablicu, a slike u vaš Google Drive.
3. Vama odmah stigne e-mail s poveznicom **Objavi odmah / Zaustavi**.
4. Ako ne napravite ništa, sadržaj se nakon 30 minuta sam pojavi na stranici.

Izmjene i uklanjanje idu istim putem. Kad se potroši mjesečni broj objava, nove čekaju vaše odobrenje.
Sve možete ispraviti i izravno u Google tablici; stupac „Objavi od” mora ostati u obliku `2026-12-24 18:00`.

## Postavljanje za novi klub (jednom)

1. Na [script.google.com](https://script.google.com) otvorite **Novi projekt** i umjesto postojećeg koda zalijepite sve iz `apps-script/sadrzaj.gs`.
2. Na vrhu skripte uredite `POSTAVKE`: naziv kluba, odgodu i limit (Prvotimac 30, Zlatna lopta 100).
3. Odaberite funkciju `postavi`, kliknite **Pokreni** i odobrite pristup. U zapisniku se ispišu poveznica na tablicu i **kod za klub**.
4. **Implementiraj → Nova implementacija → Web-aplikacija**. Izvršava se kao: **Ja**. Pristup ima: **Svi**.
5. Kopirajte link koji završava na `/exec` i upišite ga u `js/club.js` kao `api:"…"`, a `demo` postavite na `false`. Primjeri tada nestaju i prikazuje se pravi sadržaj.
6. Pošaljite klubu adresu `…/posalji.html` i kod. Kod ne upisujte u datoteke na GitHubu.

Svaki klub treba svoju kopiju skripte. Ako kod dođe u krive ruke, pokrenite funkciju `promijeniKod`.

Obrasci Kontakt i Upis imaju zasebnu skriptu, `apps-script/obrasci.gs`, i svoj link `formUrl` u `js/club.js`.
Za novi klub promijenite i njega, inače prijave stižu na adresu iz predloška.
