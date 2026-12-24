/* =========================================================
   PODACI KLUBA: ovdje se mijenja sadržaj za drugi klub
   (naziv, kontakt, sponzori, podaci za uplatu i članarine).
   Vrijedi za sve stranice. Svi podaci su primjeri.
   ========================================================= */
var CLUB={
 name:"NK Standard",
 team:"Standard" /* dio imena po kojem se prepoznaje naš klub u utakmicama i tablicama */,
 ages:["Seniori","Juniori (U-19)","Kadeti (U-17)","Stariji pioniri (U-15)","Mlađi pioniri (U-13)","Limači (U-11)","Početnici (U-9)","Prstići (U-7)"],
 /* link Google skripte za sadržaj (apps-script/sadrzaj.gs), završava na /exec.
    Odatle dolaze obavijesti, utakmice, treninzi, tablice i galerija. Dok je prazno, prikazuju se primjeri iz js/primjer.js. */
 api:"",
 contact:{addr:"Ulica sportaša 1, 10000 Zagreb",email:"info@nkstandard.hr",phone:"+385 1 234 5678",facebook:"#",
  map:"Zagreb, Hrvatska" /* pojam za kartu: adresa ili naziv igrališta */,
  formKey:"a8193372-2185-4764-a18d-85cfd5898d7d" /* Access Key s web3forms.com: određuje na koji e-mail stižu poruke s kontakt obrasca (smije biti javan); dok je prazno, obrazac ne šalje */,
  formUrl:"https://script.google.com/macros/s/AKfycbzlzfGwlTCdyJt3DgXaX8Ra4qAs-hVORkcjcbkO-HS4ll3W32IDgoolQxXLO2SYi7jpOA/exec" /* link Google skripte za obrasce Kontakt i Upis (apps-script/obrasci.gs), završava na /exec; dok je prazno, koristi se Web3Forms (formKey) */},
 /* Sponzori: {name, logo (poveznica na sliku, nije obavezno), url}. Primjeri, zamijenite pravim sponzorima. */
 sponsors:[{name:"Sponzor 1",logo:"",url:"#"},{name:"Sponzor 2",logo:"",url:"#"},{name:"Sponzor 3",logo:"",url:"#"},
  {name:"Sponzor 4",logo:"",url:"#"},{name:"Sponzor 5",logo:"",url:"#"},{name:"Sponzor 6",logo:"",url:"#"}],
 /* Uplata članarine. IBAN je primjer. Uzrasti: "naziv; iznos" po retku */
 pay:{name:"NK Standard",addr:"Ulica sportasa 1",city:"10000 Zagreb",iban:"HR1210010051863000160",model:"HR99",ref:"",
  fees:"Početnici (U-7 do U-11); 25\nPioniri i kadeti (U-13 do U-17); 30\nJuniori i seniori; 35"},
 /* Stručni stožer. img = fotografija (npr. "slike/treneri/ime.jpg"); dok je prazno, prikazuju se inicijali. */
 coaches:[
  {name:"Ivan Primjer",role:"Glavni trener",team:"Seniori",license:"UEFA A",img:""},
  {name:"Marko Primjer",role:"Pomoćni trener",team:"Seniori",license:"UEFA B",img:""},
  {name:"Petar Primjer",role:"Trener vratara",team:"Sve kategorije",license:"UEFA GK B",img:""},
  {name:"Luka Primjer",role:"Trener",team:"Juniori i kadeti",license:"UEFA B",img:""},
  {name:"Ana Primjer",role:"Trenerica",team:"Pioniri",license:"UEFA C",img:""},
  {name:"Josip Primjer",role:"Voditelj škole nogometa",team:"Prstići, početnici i limači",license:"UEFA C",img:""}],
 /* Seniorska momčad: [broj, ime i prezime, pozicija, godište]. Pozicije: Vratari, Braniči, Vezni, Napadači */
 squad:[[1,"Ante Primjer","Vratari",1998],[12,"Filip Primjer","Vratari",2005],
  [2,"Matej Primjer","Braniči",1999],[3,"Karlo Primjer","Braniči",2001],[4,"Dino Primjer","Braniči",1995],[5,"Tin Primjer","Braniči",2003],[15,"Leon Primjer","Braniči",2006],
  [6,"Bruno Primjer","Vezni",1997],[8,"Nikola Primjer","Vezni",2000],[10,"Domagoj Primjer","Vezni",1996],[14,"Jakov Primjer","Vezni",2004],[18,"Roko Primjer","Vezni",2005],
  [7,"Stjepan Primjer","Napadači",2002],[9,"Tomislav Primjer","Napadači",1994],[11,"Borna Primjer","Napadači",2003]],
 captain:10 /* broj kapetana */,
 /* Dokumenti za preuzimanje: datoteke su u mapi dokumenti/ */
 docs:[
  {group:"Obrasci",name:"Pristupnica klubu",note:"Za nove članove svih uzrasta.",file:"dokumenti/pristupnica.pdf"},
  {group:"Suglasnosti",name:"Suglasnost roditelja za treniranje",note:"Obavezna za sve maloljetne igrače.",file:"dokumenti/suglasnost-roditelja.pdf"},
  {group:"Suglasnosti",name:"Privola za fotografiranje",note:"Za objavu fotografija djeteta na stranici kluba.",file:"dokumenti/privola-fotografije.pdf"},
  {group:"Pravilnici",name:"Pravila ponašanja",note:"Za igrače, roditelje i navijače.",file:"dokumenti/pravila-ponasanja.pdf"}],
 faq:[
  {group:"Upis i prvi trening",items:[
   ["S koliko godina dijete može početi trenirati?","U školu nogometa primamo djecu od 5 godina. Najmlađi treniraju kroz igru, bez pritiska rezultata."],
   ["Može li dijete prvo doći isprobati?","Naravno. Prvi trening je besplatan i ne obvezuje vas ni na što. Ispunite kratku prijavu na stranici Upis i trener će vam javiti termin."],
   ["Može li se dijete upisati usred sezone?","Da, upisi traju cijele godine."],
   ["Treniraju li kod vas i djevojčice?","Da. U mlađim uzrastima djevojčice i dječaci treniraju zajedno."]]},
  {group:"Oprema i dokumenti",items:[
   ["Što dijete treba za prvi trening?","Sportsku odjeću, tenisice ili kopačke i bocu vode. Štitnike za potkoljenice možete posuditi u klubu."],
   ["Koji su dokumenti potrebni za upis?","Liječnička potvrda, kopija osobne iskaznice ili rodnog lista, suglasnost roditelja i jedna fotografija. Obrasce možete preuzeti na stranici Dokumenti."],
   ["Tko nabavlja dresove?","Dres za utakmice osigurava klub. Opremu za trening nabavljaju roditelji."]]},
  {group:"Članarina",items:[
   ["Kako se plaća članarina?","Na stranici Članarina odaberite uzrast i skenirajte barkod mobilnim bankarstvom. Članarina se plaća do 15. u mjesecu."],
   ["Postoji li popust za braću i sestre?","Da, za drugo dijete iz iste obitelji članarina je umanjena 50 %."]]},
  {group:"Treninzi i utakmice",items:[
   ["Gdje mogu vidjeti raspored?","Termini su na stranicama Treninzi i Utakmice. Promjene objavljujemo i u Obavijestima."],
   ["Što ako dijete ne može doći na trening?","Javite se treneru porukom ili pozivom, najbolje dan prije."],
   ["Trenira li se po kiši?","Uglavnom da. Ako se trening otkaže zbog vremena, objavit ćemo to na stranici."]]}]
};
