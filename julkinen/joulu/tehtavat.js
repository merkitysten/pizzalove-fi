/* Lapsen vuorot. Yksi tehtävä = yksi funktio.

   tehtava(paikka, o, luukku, valmis, apu)
     paikka  elementti johon tehtävä piirretään
     o       tehtavat.json-rivi (laji + omat asetukset)
     luukku  koko luukun data (kuvat, päivä)
     valmis  kutsutaan kun lapsen vuoro on ohi
     apu     { taytteet, toive(), tallennaToive(), luettelo(), naytaJalkeen() }

   ⚠️ KALENTERI EI AJATTELE LAPSEN PUOLESTA. Kolme sääntöä, jotka koskevat
   jokaista tehtävää tässä tiedostossa:

     1. Käyttöliittymän teksti ei kerro määrää, jonka tarina juuri kysyi.
        «Lyhdystä puuttuu kolme kiveä» ja «Viikossa päiviä on 7» kertovat
        vastauksen ennen kuin lapsi ehtii ajatella.
     2. Ei lasketa lapsen puolesta. «Puuttuu vielä 8» on vastaus.
     3. Ei arvioida vastausta, joka voi olla mikä tahansa. «Hyvä.» kaikille
        valinnoille ei kerro mitään — ja silti se kuulostaa arvosanalta.

   Maailma reagoi, ja lapsi näkee seurauksen. «Ohita tehtävä» on aina
   tarjolla samanarvoisena — sen piirtää kalenteri.js. ⚠️ Nimi oli
   «Näytä, miten tarina jatkuu» 3.12.2026 asti (P51): se lupasi katselua,
   vaikka nappi ohittaa tehtävän. */
(function () {
'use strict';

function e(tagi, luokka, teksti) {
  var x = document.createElement(tagi);
  if (luokka) x.className = luokka;
  if (teksti !== undefined) x.textContent = teksti;
  return x;
}
function svg(tagi, attrit) {
  var x = document.createElementNS('http://www.w3.org/2000/svg', tagi);
  for (var k in attrit) x.setAttribute(k, attrit[k]);
  return x;
}
function palauteKentta(paikka) {
  var p = e('p', 'palaute palaute--ohje');
  p.setAttribute('role', 'status');
  paikka.appendChild(p);
  return p;
}
function kerro(kentta, teksti, iloinen) {
  kentta.textContent = teksti;
  kentta.className = 'palaute ' + (iloinen ? 'palaute--iloinen' : 'palaute--ohje');
}
/* ---- yhteinen lopetus: lapsi päättää, milloin siirrytään ----
   ⚠️ YKSI LOPETUS KAIKKIIN TEHTÄVIIN (P57 kohta 2 · Marko 9.12.2026:
   «Laita se kaikkiin, niin se on helppo lapsen oppia»). Ennen tätä
   lopetustapoja oli kolme: ajastin (16 tehtävää, 0,7–2,0 s), animaation
   takaisinkutsu (luukun 1 lyhty) ja käsin tehty nappi (3 tehtävää). Sääntö
   «lopputulos jää, kunnes lapsi itse jatkaa» oli kirjoitettu päätöslokiin,
   mutta koodissa se oli kolmessa paikassa — ja kun luukulle 9 kirjoitettiin
   uusi tehtävä, siihen tuli ajastin takaisin, koska mikään rakenteessa ei
   estänyt sitä. Marko löysi sen puhelimella kolmessa minuutissa. Teksti ei
   aja; tämä funktio ajaa.
   ⛔ ÄLÄ KUTSU TÄTÄ TEHTÄVÄSTÄ, JOSSA LAPSI PÄÄTTÄÄ ITSE MILLOIN LOPETTAA
   (luukut 17 ja 20: «Jatka tarinaa» ilmestyy heti, eikä tehtävällä ole
   valmistumishetkeä). Tämä on valmistumisen lopetus, ei poistumistie.
   ⚠️ `focus()`: lapsen ja ruudunlukijan seuraava teko on tämä nappi. Sama
   kuin holvissa (P57) ennen tätä funktiota. */
function lopeta(paikka, valmis, teksti) {
  /* ⛔ VAIN YKSI LOPETUSNAPPI, VAIKKA KUTSUJA TULISI MONTA.
     📐 Mitattu 9.12.2026: luukussa 1 kivet lentävät lyhtyyn omilla
     animaatioillaan, ja jokainen lennon takaisinkutsu tarkistaa «ovatko
     kaikki löytyneet». Viimeisen kiven jälkeen ehto on tosi useammassa
     kuin yhdessä kutsussa, joten ruudulle tuli kaksi Jatkaa allekkain.
     Ennen tätä sama kaksoiskutsu oli `syty(valmis)`, eikä se näkynyt
     mitenkään — `valmis()` kahdesti on näkymätön, kaksi nappia ei. */
  var vanha = paikka.querySelector('.nappi--lopeta');
  if (vanha) return vanha;
  var n = e('button', 'nappi nappi--keskella nappi--lopeta', teksti || 'Jatka');
  n.type = 'button';
  n.addEventListener('click', function () {
    n.disabled = true;
    valmis();
  });
  paikka.appendChild(n);
  /* ⚠️ `preventScroll`: kohdistus ILMAN vieritystä. Koko säännön tarkoitus
     on, että lopputulos jää siihen mihin lapsi katsoo — nappi, joka
     vierittää näkymän itseensä, veisi juuri sen pois. 📐 Luukussa 8 se
     työnsi tehtävän ohjerivin 45 px ruudun yläpuolelle kuuntelutilassa. */
  n.focus({ preventScroll: true });
  return n;
}

/* Toistettava «satunnaisuus»: sama näkymä joka kerta, ei arpaa. */
function arpa(siemen) {
  var x = siemen * 9301 + 49297;
  return ((x % 233280) / 233280);
}

function tayteKuva(t, koko) {
  if (t.kuva) {
    var k = e('img', 'tayte__kuva');
    k.src = 'kuvat/' + t.kuva;
    k.alt = '';
    if (koko) { k.style.width = koko + 'px'; k.style.height = koko + 'px'; }
    return k;
  }
  var p = e('span', 'tayte__pallo');
  p.style.background = t.vari;
  if (koko) { p.style.width = koko + 'px'; p.style.height = koko + 'px'; }
  return p;
}

/* ⚠️ TEKSTIN VÄRI LASKETAAN TÄYTTEEN VÄRISTÄ, EI ARVATA (P41.5).
   📐 Mitattu 1.12.2026: valittu «oliivi» sai taustakseen oman värinsä
   rgb(20,20,20), ja kiinteä tumma teksti katosi siihen kokonaan. Kymmenen
   täytettä on kymmenen eri taustaa, joten yksi kiinteä väri on väärin
   ainakin osalle niistä. */
function tummaPohja(vari) {
  var d = document.createElement('span');
  d.style.color = vari;
  document.body.appendChild(d);
  var osat = (getComputedStyle(d).color.match(/[\d.]+/g) || []).map(Number);
  d.remove();
  if (osat.length < 3) return false;
  // Suhteellinen kirkkaus (ITU-R BT.601), riittää napin tekstille.
  return (osat[0] * 299 + osat[1] * 587 + osat[2] * 114) / 1000 < 140;
}

function tayteNappi(t, naytaArvo) {
  var n = e('button', 'tayte');
  n.type = 'button';
  n.appendChild(tayteKuva(t, 26));
  n.appendChild(e('span', null, t.nimi));
  if (naytaArvo) n.appendChild(e('span', 'tayte__arvo', String(t.arvo)));
  n.setAttribute('aria-label', t.nimi + (naytaArvo ? ', arvo ' + t.arvo : ''));
  return n;
}

/* 🔴 PIZZAN PAIKKA LASKETAAN KUVAN TODELLISESTA ALASTA, EI SÄILIÖSTÄ.
   📐 Mitattu 10.12.2026: kolme laatikkokuvaa ovat eri muotoisia
   (331x400, 281x310, 415x480) ja `object-fit:contain` jättää kullekin
   eri kokoiset tyhjät reunat yhteisessä 29/34-kehyksessä. Pelkillä
   säiliön prosenteilla pizza istui laatikossa 1 mutta leijui laatikossa
   2 ja valui laatikon 3 reunan yli.
   ⚠️ Osuudet (27 %, 56 %, 46 %) ovat KUVAN omia ja mitattu kaikista
   kolmesta: avoimen laatikon pohja on jokaisessa noin x 18-85 %,
   y 65-95 %. ⛔ Jos laatikkokuvat vaihtuvat, mittaa pohja uudelleen —
   älä säädä näitä silmämääräisesti. */
function asetaLaatikkoPizza(kuva, pizza) {
  var k = kuva.getBoundingClientRect();
  if (!k.width || !k.height || !kuva.naturalWidth) return;
  var suhdeKehys = k.width / k.height;
  var suhdeKuva = kuva.naturalWidth / kuva.naturalHeight;
  var leveys = suhdeKuva > suhdeKehys ? k.width : k.height * suhdeKuva;
  var korkeus = suhdeKuva > suhdeKehys ? k.width / suhdeKuva : k.height;
  var x = (k.width - leveys) / 2;
  var y = (k.height - korkeus) / 2;
  pizza.style.left = (x + leveys * 0.27) + 'px';
  pizza.style.top = (y + korkeus * 0.56) + 'px';
  pizza.style.width = (leveys * 0.46) + 'px';
}

/* Pizzapohja, jolle täytteet levitetään. ⚠️ Aspect-ratio 1:1 ja täytteet
   absoluuttisesti — aiemmin pohja venyi soikeaksi, kun täytteitä lisättiin. */
function pizzaPohja(luokka) {
  var p = e('div', 'pohja' + (luokka ? ' ' + luokka : ''));
  p.setAttribute('role', 'img');
  return p;
}
/* Täytteet pizzapohjalle.

   ⚠️ PALOJEN MÄÄRÄ ON VÄITE, EI KORISTE. Tässä piirrettiin 29.11.2026 asti
   aina KOLME palaa per täyte, olipa täytteen arvo 1 tai 10. Kymppitehtävässä
   kuva sanoi silloin väärin: rivillä luki «1 + 9 = 10» ja pizzassa oli kuusi
   palaa. Lapsi, joka laskee palat, sai kuusi.

   Siksi määrä riippuu siitä, tarkoittaako luku jotain:
     `luku`    palojen määrä = täytteen arvo. Kymppi täyttyy itsestään,
               ja summan voi laskea kuvasta.
     `tiheys`  toivepizzassa luvulla ei ole merkitystä, joten täytetään
               tasaisella tiheydellä — silloin määrä ei väitä mitään.
     `lahja`   luukun 24 pizza: kahdeksan palaa jokaista täytettä (P147).

   ⚠️ SIJOITTELU KULTAISELLA KULMALLA, ei satunnaisella: satunnainen kulma
   kasaa palat ryppäiksi ja jättää aukkoja. Säde skaalautuu neliöjuurella,
   jolloin palat jakautuvat tasaisesti PINTA-ALALLE eikä keskelle. */
var LAHJAN_PALAT = 8;   // palaa täytettä kohti luukun 24 lahjapizzassa (P147)
function levitaPohjalle(pohja, taytteet, arvot, siemen, tapa) {
  pohja.innerHTML = '';
  /* ⚠️ Pohjan kuva kertoo tilan: tyhjä taikina vs. paistettu pohja. Luokka
     on asetettava MOLEMPIIN suuntiin, koska sama pohjaelementti täytetään
     ja tyhjennetään uudelleen (toivepizzan valintoja voi perua). */
  pohja.classList.toggle('pohja--paistettu', arvot.length > 0);
  if (!arvot.length) {
    /* ⚠️ EI TEKSTIÄ TYHJÄN POHJAN PÄÄLLE (P41.5, Marko 1.12.2026).
       «Tyhjä pohja» nimesi sen, minkä lapsi jo näkee — ja toivepizzassa
       se oli ensimmäinen asia, jonka päälle hän napauttaa. Ruudunlukija
       saa saman tiedon `aria-label`ista. */
    pohja.setAttribute('aria-label', 'Tyhjä pizzapohja');
    return;
  }
  var lahja = tapa === 'lahja';
  var luku = tapa !== 'tiheys' && !lahja;
  /* ⚠️ KOLMAS TAPA `'kappale'`: YKSI PALA PER RIVIÄ — pizza, jonka
     täytteet voi LASKEA (luukku 9: kolme herkkusientä). Kumpikaan muu tapa
     ei kelpaa siihen: `'luku'` piirtäisi täytteen ARVON verran paloja
     (herkkusieni 8 → 24 palaa kolmesta sienestä) ja `'tiheys'` täyttää
     pizzan runsaaksi (3 → 36 palaa). Kummassakin lapsi näkisi pizzan,
     jonka sieniä ei voi laskea — ja juuri se laskeminen on luukun tehtävä.
     Koon kaava on `luku`-tilan, koska määrä on täällä nimenomaan väite. */
  var kappale = tapa === 'kappale';
  /* ⚠️ TIHEYSTILASSA PIZZAN ON TÄYTYTTÄVÄ, KUN TÄYTTEITÄ LISÄTÄÄN (Marko
     1.12.2026: «saisi tulla vielä runsaamman näköiseksi … ei sotkuinen,
     mutta täydempi»).

     📐 Mitattu selaimesta 1.12.2026: peitto oli 0,74 yhdellä täytteellä ja
     0,77 kymmenellä — eli kuva ei muuttunut lainkaan. Syy ei ollut säädössä
     vaan kaavassa: palojen summa oli katkaistu noin 28:aan JA koko oli
     `46/√N`, jolloin pinta-ala `N · (46/2√N)²` on VAKIO. Kaksi säädintä
     kumosivat toisensa, ja lapsi näki saman tyhjän pizzan valitsipa hän
     yhden täytteen tai kymmenen.

     Siksi määrä kasvaa valintojen mukana eikä pysy vakiona. Palojen summa
     on silti rajattu: kymmenen täytettä on runsas pizza, ei kaatopaikka. */
  var perTayte = 0;
  if (!luku) {
    var yhteensa = Math.round(22 + 4.8 * arvot.length);
    perTayte = lahja ? LAHJAN_PALAT : Math.max(3, Math.round(yhteensa / arvot.length));
  }

  var palat = [];
  arvot.forEach(function (arvo) {
    var t = taytteet.filter(function (x) { return x.arvo === arvo; })[0];
    if (!t) return;
    var maara = kappale ? 1 : (luku ? t.arvo : perTayte);
    for (var i = 0; i < maara; i++) palat.push(t);
  });
  if (!palat.length) return;

  /* Sekoitus toistettavasti: muuten saman täytteen palat tulisivat peräkkäin
     spiraalille ja pizza näyttäisi lohkotulta. */
  for (var j = palat.length - 1; j > 0; j--) {
    var k = Math.floor(arpa(siemen + j * 17) * (j + 1));
    var apu = palat[j]; palat[j] = palat[k]; palat[k] = apu;
  }

  /* Koko pienenee määrän kasvaessa.

     ⚠️ SÄDE ON MITATTU POHJAKUVASTA, EI ARVATTU. Tässä luki 30.11.2026 asti
     `38 - koko/3`, ja se oli mitattu vanhasta liukuväristä. Markon tilaamassa
     pohjakuvassa juusto loppuu aiemmin: mitattu renkaittain, kirkas juusto
     (251,214,108) ulottuu 72 %:iin säteestä, ja sen jälkeen tulee punainen
     reunus ja kuori. Vanha kaava olisi jättänyt suurimmat palat kuorelle.

     TÄYTTEEN REUNAN on jäätävä juustolle, ei vain sen keskipisteen — siksi
     puolikas koko vähennetään. Pohjan säde on 50 yksikköä (leveys 100 %),
     joten 70 % siitä on 35. */
  /* ⚠️ KAKSI ERI KAAVAA, JA ERO ON TARKOITUKSELLINEN — älä yhdenmukaista.
     `luku`-tilassa palojen määrä on VÄITE (kymppitehtävän lasku), joten koko
     saa kutistua neliöjuurella: kuva ei lupaa runsautta vaan lukumäärän.
     `tiheys`-tilassa kutistuminen on juuri se, mikä esti pizzaa täyttymästä,
     joten koko pienenee hitaammin ja väri lisääntyy palojen mukana. */
  var koko = luku
    ? Math.max(7, Math.min(16, 46 / Math.sqrt(palat.length)))
    : Math.max(9, Math.min(12.5, 30 / Math.pow(palat.length, 0.22)));
  /* P147: kahdeksan palaa on vähän, joten ne ovat isompia. Koko vaihtelee
     ±10 %, ja isoinkin pala jää 75 %:n sisään säteestä. */
  if (lahja) koko = Math.max(9, Math.min(21, 62 / Math.sqrt(palat.length)));
  /* ⚠️ PALA ON KIERRETTY, JOTEN SEN LAATIKKO ON LEVEÄMPI KUIN SE ITSE.
     ±30° kierto kasvattaa reunalaatikon kertoimella cos30+sin30 ≈ 1,37, eli
     puolikas on 0,68 × koko eikä koko/2. Tiheystilassa paloja on nyt niin
     monta, että uloin osuu käytännössä tasan `maxSade`lle — ja mitattuna
     1.12.2026 yksi pala ylitti juuston rajan (72 % säteestä). `luku`-tila
     pitää mitatun kaavansa: siellä paloja on vähemmän eikä uloin yllä reunaan. */
  var maxSade = Math.max(10, luku ? 35 - koko / 2 : 40 - koko * 0.70);
  if (lahja) maxSade = 37.5 - koko * 1.1 / 2;
  var kulta = Math.PI * (3 - Math.sqrt(5));

  palat.forEach(function (t, i) {
    var osuus = (i + 0.5) / palat.length;
    var sade = maxSade * Math.sqrt(osuus);
    var kulma = i * kulta + arpa(siemen + i * 7) * 0.5;
    var pala = tayteKuva(t, 0);
    var oma = lahja ? koko * (0.9 + 0.2 * arpa(siemen + i * 19)) : koko;
    pala.classList.add('pohja__tayte');
    pala.style.width = oma + '%';
    pala.style.height = oma + '%';
    pala.style.left = (50 + Math.cos(kulma) * sade) + '%';
    pala.style.top = (50 + Math.sin(kulma) * sade) + '%';
    pala.style.transform = 'translate(-50%,-50%) rotate('
      + Math.round(arpa(siemen + i * 13) * 60 - 30) + 'deg)';
    pohja.appendChild(pala);
  });

  pohja.setAttribute('aria-label', kappale
    ? 'Pizzassa on ' + palat.length + ' täytettä'
    : 'Pizzassa on ' + arvot.length + ' täytettä (' + palat.length + ' palaa)');
}

/* Vieritettävä etsintäkuva. ⚠️ Tietokoneella myös hiirellä raahaamalla:
   pelkkä rulla ei ole ilmeinen tapa liikuttaa kuvaa. */
/* ⚠️ OMA VIERITYS, EI `kalenteri.js`:N `vierita`. Molemmat tiedostot ovat
   omassa nakyvyysalueessaan, joten `kalenteri.js`:n funktiot EIVAT nay
   taalla — kutsu heitti `ReferenceError`in. 📐 Loytyi luukussa 7, mutta
   olin kirjoittanut saman virheen jo luukkuun 6: siella kutsu oli
   `seuraavaVaihe`n viimeinen lause, joten mikaan nakyva ei rikkoutunut ja
   itsetesti oli vihrea. Hiljainen heitto on silti heitto. */
function vieritaNakyviin(el, kohdistus) {
  if (!el || !el.scrollIntoView) return;
  try { el.scrollIntoView({ behavior: 'smooth', block: kohdistus || 'nearest' }); }
  catch (x) { el.scrollIntoView(); }
}

function etsintaKuva(luukku, alt, kuvaNimi) {
  var kehys = e('div', 'etsinta');
  var sisus = e('div', 'etsinta__sisus');
  var kuva = e('img');
  /* ⚠️ LISATEHTAVA KAYTTAA JALKEEN-KUVAA. Paivan omassa kuvassa kolme
     kiveä on MAALATTU paikalleen, ja lisatehtavassa ne olisivat kolme
     kiveä joita ei voi napauttaa — lapsi etsisi niita turhaan. */
  kuva.src = 'kuvat/' + (kuvaNimi || luukku.kuva || '');
  kuva.alt = alt;
  kuva.draggable = false;
  sisus.appendChild(kuva);
  kehys.appendChild(sisus);

  var suurennus = 2;
  function aseta(uusi) {
    var keskiX = (kehys.scrollLeft + kehys.clientWidth / 2) / (kehys.clientWidth * suurennus);
    var keskiY = (kehys.scrollTop + kehys.clientHeight / 2) / sisus.offsetHeight;
    /* ⚠️ ALARAJA ALLE YHDEN. Yksi tarkoitti «kuvan leveys = kehyksen
       leveys», jolloin pystysuunta jäi silti rajatuksi eikä koko kuvaa
       nähnyt kertaakaan. 0,7 riittää siihen, että kuva mahtuu puhelimen
       kehykseen kokonaan. */
    suurennus = Math.max(0.7, Math.min(3.5, uusi));
    sisus.style.width = (suurennus * 100) + '%';
    setTimeout(function () {
      kehys.scrollLeft = keskiX * kehys.clientWidth * suurennus - kehys.clientWidth / 2;
      kehys.scrollTop = keskiY * sisus.offsetHeight - kehys.clientHeight / 2;
    }, 20);
  }
  sisus.style.width = '200%';

  /* ⚠️ JS RAAHAA VAIN HIIRELLÄ, EI SORMELLA. Kehys on `overflow:auto` ja
     `touch-action: pan-x pan-y`, eli SELAIN vierittää sitä sormella itse.
     Kun tämä käsittelijä kirjoitti lisäksi `scrollLeft`in joka
     `pointermove`ssa, samaa arvoa kirjoitti kaksi vierittäjää — ja kuva
     pomppi niin, ettei kiveä saanut napautettua.

     📐 Oire sopii syyhyn tarkasti (Marko 1.12.2026, käyttäjän Honor):
     pienimmällä suurennuksella (0,7) kuva mahtuu kehykseen, jolloin
     vieritettävää ei ole, selain ei vieritä — eikä pomppimista ole.
     Juuri sillä tavalla käyttäjä sai kivet napattua.

     ⚠️ `ev.preventDefault()` EI AUTA tähän: kun `touch-action` sallii
     panoroinnin, selain on jo ottanut eleen eikä `pointermove` ole enää
     peruttavissa. Siksi vika ei korjaannu estämällä oletustoimintoa.

     ⚠️ Vika näkyi yhdellä laitteella neljästä, ja se on odotettavaa:
     LAITE RATKAISEE KUMPI VIERITTÄJÄ VOITTAA, EI SITÄ ONKO KILPAILUA.
     Tietokoneella kilpailua ei ole lainkaan, koska hiirellä selaimella ei
     ole omaa raahausvieritystä — ja siksi JS-raahaus jää sinne. */
  var raahaa = null;
  kehys.addEventListener('pointerdown', function (ev) {
    if (ev.pointerType && ev.pointerType !== 'mouse') return;
    if (ev.target.closest('.loytopiste')) return;   // napautus ei ole raahaus
    raahaa = { x: ev.clientX, y: ev.clientY, sl: kehys.scrollLeft, st: kehys.scrollTop };
    kehys.classList.add('etsinta--raahataan');
  });
  window.addEventListener('pointermove', function (ev) {
    if (!raahaa) return;
    kehys.scrollLeft = raahaa.sl - (ev.clientX - raahaa.x);
    kehys.scrollTop = raahaa.st - (ev.clientY - raahaa.y);
    ev.preventDefault();
  });
  window.addEventListener('pointerup', function () {
    raahaa = null;
    kehys.classList.remove('etsinta--raahataan');
  });

  function keskita() {
    kehys.scrollLeft = (kehys.scrollWidth - kehys.clientWidth) / 2;
    kehys.scrollTop = (kehys.scrollHeight - kehys.clientHeight) / 2;
  }
  if (kuva.complete) setTimeout(keskita, 30);
  else kuva.addEventListener('load', keskita);

  /* ⚠️ VIHJE EI SAA JÄÄDÄ KEHYKSEN ULKOPUOLELLE. Kuva on kaksi kertaa
     kehyksen levyinen, ja luukun 7 paperinkulma on kohdassa 91 % / 78,5 %:
     ilman tätä «En löydä, näytä mistä etsiä» merkitsi kohdan, joka oli
     ruudun ulkopuolella, eli nappi ei lapsen silmissä tehnyt mitään.
     Mitattu 29.11.2026 selaimessa. Erotus luetaan sijainneista eikä
     prosenteista, jotta se pitää myös lähennettynä. */
  function naytaKohta(piste, yritys) {
    if (!piste) return;
    // ⚠️ KEHYKSELLÄ EI OLE KORKEUTTA ENNEN KUIN KUVA ON LATAUTUNUT (mitattu:
    //    `300x2`). Hitaalla yhteydellä lapsi ehtii painaa nappia ennen sitä,
    //    ja silloin vierityksellä ei ole mihin vierittää. Yritetään uudelleen.
    if (kehys.clientHeight < 20) {
      if ((yritys || 0) < 10) {
        setTimeout(function () { naytaKohta(piste, (yritys || 0) + 1); }, 60);
      }
      return;
    }
    var p = piste.getBoundingClientRect();
    var k = kehys.getBoundingClientRect();
    kehys.scrollLeft += (p.left + p.width / 2) - (k.left + k.width / 2);
    kehys.scrollTop += (p.top + p.height / 2) - (k.top + k.height / 2);
  }

  var saatimet = e('div', 'etsinta__saatimet');
  [['−', 'Loitonna', -0.5], ['+', 'Lähennä', 0.5]].forEach(function (x) {
    var n = e('button', 'zoomnappi', x[0]);
    n.type = 'button';
    n.setAttribute('aria-label', x[1]);
    n.addEventListener('click', function () { aseta(suurennus + x[2]); });
    saatimet.appendChild(n);
  });
  return { kehys: kehys, sisus: sisus, saatimet: saatimet, kuva: kuva,
           naytaKohta: naytaKohta };
}

/* Löydetty esine lentää kuvasta kohteeseensa. Pelkkä tekstipalaute ei
   kerro lapselle, että esine SIIRTYI — ja luukussa 1 juuri se on tarina. */
function lenna(mista, mihin, sisalto, sitten) {
  var a = mista.getBoundingClientRect(), b = mihin.getBoundingClientRect();
  var lentaja = e('div', 'lentaja');
  lentaja.appendChild(sisalto);
  lentaja.style.left = (a.left + a.width / 2) + 'px';
  lentaja.style.top = (a.top + a.height / 2) + 'px';
  document.body.appendChild(lentaja);
  var rauha = window.matchMedia
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (rauha) { lentaja.remove(); sitten(); return; }
  requestAnimationFrame(function () {
    lentaja.style.transform = 'translate(-50%,-50%) translate('
      + (b.left + b.width / 2 - a.left - a.width / 2) + 'px,'
      + (b.top + b.height / 2 - a.top - a.height / 2) + 'px) scale(.8)';
    lentaja.style.opacity = '1';
  });
  setTimeout(function () { lentaja.remove(); sitten(); }, 620);
}

/* Lyhdyn kolojen keskipisteet prosentteina lyhtykuvan koosta, ja kiven
   halkaisija prosentteina kuvan LEVEYDESTÄ. Kivet ovat täytteiden
   järjestyksessä myötäpäivään vasemmalta ylhäältä (1 musta … 10 turkoosi).

   ⚠️ LUVUT OVAT TÄSSÄ TAULUKKONA, EIVÄT AJONAIKAISESTA JSONISTA. Lähde on
   `kuvat/lyhty-tehtava/kivien_paikat.json`, mutta sen hakeminen ajossa olisi
   uusi epäonnistumistapa: jos haku ei onnistu, lapsi ei saa luukkua 1 läpi
   lainkaan. Hinta on, että sama luku on kahdessa paikassa — ja juuri siksi
   `tyokalut/lyhtykoe.py` vertaa tätä taulukkoa JSONiin joka ajolla. Korjaa
   molemmat tai vartija huutaa. */
var LYHDYN_KOLOT = {
  1: [30.35, 39.12], 2: [50.35, 36.00], 3: [70.49, 39.12], 4: [82.24, 50.67],
  5: [84.48, 63.66], 6: [73.01, 75.38], 7: [50.35, 79.68], 8: [28.25, 75.38],
  9: [16.36, 63.66], 10: [18.60, 50.67]
};
var LYHDYN_KOLO_KOKO = 18.46;
var LYHTY_KOLOJA = 10;

function lyhtyNumero(nro) {
  return (nro < 10 ? '0' : '') + nro;
}

/* Lyhty tehtävässä: oikea kuva, ei piirrettyä ruudukkoa.
   `pohjaKuva` on sammunut lyhty, jossa osa koloista on tyhjinä; jo paikallaan
   olevat kivet ovat MAALATTU siihen kuvaan, joten niille ei tehdä elementtiä.
   `paikallaAlussa` on vain lukumäärä saavutettavuustekstiin. */
/* ⚠️ LUOKAT OVAT `tehtavalyhty*`, EIVAT `lyhty*`: ylapalkin lyhty
   omistaa `lyhty`-nimiavaruuden, ja samat nimet kirjoittivat sen
   saannot yli (leveys ja palavan kuvan lapinakyvyys). */
function lyhtyKuva(pohjaKuva, paikallaAlussa) {
  var kehys = e('div', 'tehtavalyhty');
  var pohja = e('img', 'tehtavalyhty__kuva');
  pohja.src = 'kuvat/lyhty-tehtava/' + pohjaKuva;
  pohja.draggable = false;
  /* ⚠️ PALAVA KUVA ON DOMISSA HETI. Ristihäivytys vaatii molemmat kerrokset
     yhtä aikaa, eikä sytytyshetki ole se hetki, jona kuvaa ehtii hakea. */
  var palava = e('img', 'tehtavalyhty__kuva tehtavalyhty__kuva--palava');
  palava.src = 'kuvat/lyhty-tehtava/lyhty-tehtava-palava.webp';
  palava.alt = '';
  palava.setAttribute('aria-hidden', 'true');
  palava.draggable = false;
  kehys.appendChild(pohja);
  kehys.appendChild(palava);

  var paikalla = paikallaAlussa;
  function kerroTila() {
    pohja.alt = paikalla >= LYHTY_KOLOJA
      ? 'Lyhty palaa, kaikki kymmenen kiveä paikallaan'
      : 'Lyhty, ' + paikalla + ' kiveä kymmenestä paikallaan';
  }
  kerroTila();

  var kolot = {};
  for (var nro = 1; nro <= LYHTY_KOLOJA; nro++) {
    var p = LYHDYN_KOLOT[nro];
    var kolo = e('span', 'tehtavalyhty__kolo');
    kolo.style.left = p[0] + '%';
    kolo.style.top = p[1] + '%';
    kolo.style.width = LYHDYN_KOLO_KOKO + '%';
    kehys.appendChild(kolo);
    kolot[nro] = kolo;
  }

  /* Kiven kuva lyhdyn kokoon: lentävä kappale on `position:fixed` eikä peri
     mittaansa mistään, joten koko luetaan kolosta mittaamalla. */
  function kivenKuva(nro, mitattuLeveys) {
    var k = e('img', 'tehtavalyhty__kivi');
    k.src = 'kuvat/lyhty-tehtava/kivi-' + lyhtyNumero(nro) + '-sammunut.webp';
    k.alt = '';
    k.draggable = false;
    if (mitattuLeveys) {
      k.style.width = mitattuLeveys + 'px';
      k.style.height = mitattuLeveys + 'px';
    }
    return k;
  }

  function tayta(nro) {
    kolot[nro].appendChild(kivenKuva(nro));
    paikalla++;
    kerroTila();
  }

  function syty(sitten) {
    kehys.classList.add('tehtavalyhty--palaa');
    paikalla = LYHTY_KOLOJA;
    kerroTila();
    /* ⚠️ TARINA JATKUU VASTA SYTYTYKSEN JÄLKEEN (P31 kohta 3). Häivytys on
       0,8 s, ja hehku ehtii näkyä vasta sen jälkeen. */
    setTimeout(function () { if (sitten) sitten(); }, 1150);
  }

  return { kehys: kehys, kolot: kolot, kivenKuva: kivenKuva,
           tayta: tayta, syty: syty };
}

/* ▶-KOLMIO KUVAKKEENA, EI MERKKINÄ (P110, Marko 12.12.2026). iPhone
   piirtää U+25B6:n harmaana emojilaatikkona, joten symbolimerkki ei ole
   kuvake. ⚠️ Sama polku on `kuvakeJatka`ssa (kalenteri.js), eikä niitä voi
   jakaa: kalenteri.js on IIFE eikä vie funktiota ulos. Kokeiltu — suora
   kutsu kaatoi tehtävän (`kuvakeJatka is not defined`), ja hyvä niin:
   hiljainen varareitti olisi jättänyt napin tyhjäksi.
   📐 Siksi kaksoiskappaleella on vartija: `joulukoe` vertaa polkuja. */
var KOLMIO_D = 'M8.4 5.6 18 12l-9.6 6.4z';

function kuvakeKolmio() {
  return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">'
    + '<path d="' + KOLMIO_D + '" fill="currentColor"'
    + ' stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>'
    + '</svg>';
}

var TEHTAVAT = {};

/* ---------------------------------------------- kertomus (ei vielä omaa tekoa) */
TEHTAVAT.kertomus = function (paikka) {
  paikka.appendChild(e('p', 'palaute palaute--ohje',
    'Tämän luukun oma tehtävä valmistuu ennen sen päivää.'));
};

/* ---------------------------------------------- 1 · lyhdyn valokivet */
TEHTAVAT.kivet = function (paikka, o, luukku, valmis, apu) {
  var loydetyt = [];
  var kehys = e('div', 'kivikehys sailyta');
  /* ⚠️ OIKEA LYHTY, EI PIIRRETTYÄ RUUDUKKOA (P31, Marko 1.12.2026). Sama
     lyhty on yläpalkissa ja tarinassa: kaksi eri kuvaa samasta esineestä on
     lapselle kaksi eri esinettä. Jo paikallaan olevat kivet ovat maalattu
     pohjakuvaan, joten `o.paikalla` on tässä vain lukumäärä. */
  var tehtavanLyhty = lyhtyKuva(o.lyhty || 'lyhty-tehtava.webp',
                                o.paikalla.length);
  kehys.appendChild(tehtavanLyhty.kehys);
  paikka.appendChild(kehys);

  var palaute = palauteKentta(paikka);
  // ⚠️ EI MÄÄRÄÄ: Poksi juuri kysyi, montako puuttuu.
  kerro(palaute, 'Katso kuvaa tarkkaan. Jokin kimaltaa.');

  var haku = etsintaKuva(luukku, 'Pizzatehdas — etsi valokivet');

  o.piilossa.forEach(function (k) {
    var tayte = apu.taytteet.filter(function (t) { return t.arvo === k.arvo; })[0];
    var n = e('button', 'loytopiste');
    n.type = 'button';
    n.style.left = (k.x * 100) + '%';
    n.style.top = (k.y * 100) + '%';
    n.setAttribute('aria-label', 'Kimaltava kohta kuvassa');
    n.addEventListener('click', function () {
      if (loydetyt.indexOf(k.arvo) >= 0) return;
      loydetyt.push(k.arvo);
      n.classList.add('loytopiste--loydetty');
      n.disabled = true;
      /* ⚠️ KIVI KATOAA MYÖS KUVASTA. Merkki katosi, mutta kivi on maalattu
         kuvaan, joten se jäi kimaltamaan säkin viereen senkin jälkeen kun se
         oli jo lyhdyssä. Peitto on sama kuva ILMAN kiviä (`door_01_jalkeen`)
         pyöreäksi rajattuna juuri tästä kohdasta — kohdistus on silloin
         tarkka ilman laskentaa, koska peite on samankokoinen ja -paikkainen
         kuin kuva itse. */
      if (luukku.kuvaJalkeen) {
        var peite = e('img', 'peite');
        peite.src = 'kuvat/' + luukku.kuvaJalkeen;
        peite.alt = '';
        peite.style.clipPath = 'circle(4.2% at ' + (k.x * 100) + '% '
          + (k.y * 100) + '%)';
        haku.sisus.appendChild(peite);
      }
      var kolo = tehtavanLyhty.kolot[k.arvo];
      var lentava = tehtavanLyhty.kivenKuva(k.arvo,
                                            kolo.getBoundingClientRect().width);
      lenna(n, kolo, lentava, function () {
        tehtavanLyhty.tayta(k.arvo);
        if (loydetyt.length === o.piilossa.length) {
          /* ⚠️ EI TEKSTIA (testipalaute 3, A4). «Lyhty syttyi.» on tarinan
             seuraava rivi, ja kuittauksessa se luki samaan aikaan — sama
             lause kahdesti nayttaa virheelta. Lyhdyn syttyminen NAKYY:
             ruudukko syttyy ja ylapalkin lyhty sytytetaan. Sama kuvio kuin
             luukussa 4 (`kerro(palaute, '', true)`). */
          kerro(palaute, '', true);
          /* ⚠️ NAPPI VASTA KUN LYHTY ON SYTTYNYT (P57 kohta 2). Syttyminen
             on animaatio, ja se on itsessaan lapsen teon tulos — nappi
             ilmestyy sen jalkeen, ei paalle. */
          tehtavanLyhty.syty(function () { lopeta(paikka, valmis); });
        } else {
          // ⚠️ Ei määrää: «puuttuu vielä 2» olisi vastaus.
          kerro(palaute, 'Löysit ' + tayte.varinimi_gen + ' kiven!', true);
        }
      });
    });
    haku.sisus.appendChild(n);
  });
  paikka.appendChild(haku.kehys);
  paikka.appendChild(haku.saatimet);
  paikka.appendChild(e('p', 'etsinta__ohje',
    'Liikuta kuvaa sormella tai hiirellä raahaamalla.'));

  var apunappi = e('button', 'nappi nappi--kevyt', 'En löydä, näytä mistä etsiä');
  apunappi.type = 'button';
  apunappi.addEventListener('click', function () {
    var merkityt = Array.prototype.slice.call(haku.sisus.querySelectorAll('.loytopiste'));
    merkityt.forEach(function (x) { x.classList.add('loytopiste--vihje'); });
    haku.naytaKohta(merkityt.filter(function (x) { return !x.disabled; })[0]);
    var jaljella = o.piilossa.filter(function (k) { return loydetyt.indexOf(k.arvo) < 0; });
    kerro(palaute, jaljella.map(function (k) { return k.vihje; }).join(' '));
  });
  var rivi = e('div', 'vuoro__apu');
  rivi.appendChild(apunappi);
  paikka.appendChild(rivi);
};

/* ------------------------------- 1b · vapaaehtoinen lisatehtava: kaikki kymmenen */
/* ⚠️ VAPAAEHTOINEN EIKA PAKOLLINEN (P32). Tama ei vaikuta mihinkaan muuhun:
   luukku on jo koettu, tarina on luettu, eika tasta jaa mitaan tekematta.
   Kivet ovat TASSA kuvan paalle lisattyja elementteja — paatehtavassa ne
   ovat maalattu kuvaan ja napautuskohta on nakymaton merkki. */
TEHTAVAT.kaikkiKivet = function (paikka, o, luukku, valmis, apu) {
  var loydetyt = [];
  var kehys = e('div', 'kivikehys');
  var tehtavanLyhty = lyhtyKuva(o.lyhty || 'lyhty-tyhja.webp', 0);
  kehys.appendChild(tehtavanLyhty.kehys);
  paikka.appendChild(kehys);

  var palaute = palauteKentta(paikka);
  kerro(palaute, 'Yksi kivi jokaisen täytteen luona.');

  var haku = etsintaKuva(luukku, 'Pizzatehdas — etsi kaikki kymmenen valokiveä',
                         luukku.kuvaJalkeen || luukku.kuva);

  o.piilossa.forEach(function (k) {
    var tayte = apu.taytteet.filter(function (t) { return t.arvo === k.arvo; })[0];
    var n = e('button', 'piilokivi');
    n.type = 'button';
    n.style.left = (k.x * 100) + '%';
    n.style.top = (k.y * 100) + '%';
    n.setAttribute('aria-label', 'Valokivi kuvassa');
    n.appendChild(tehtavanLyhty.kivenKuva(k.arvo));
    n.addEventListener('click', function () {
      if (loydetyt.indexOf(k.arvo) >= 0) return;
      loydetyt.push(k.arvo);
      n.disabled = true;
      n.classList.add('piilokivi--loydetty');
      var kolo = tehtavanLyhty.kolot[k.arvo];
      var lentava = tehtavanLyhty.kivenKuva(k.arvo,
                                            kolo.getBoundingClientRect().width);
      lenna(n, kolo, lentava, function () {
        n.remove();
        tehtavanLyhty.tayta(k.arvo);
        if (loydetyt.length === o.piilossa.length) {
          kerro(palaute, o.kuittaus || 'Löysit kaikki kymmenen valokiveä!', true);
          /* ⚠️ NAPPI VASTA KUN LYHTY ON SYTTYNYT (P57 kohta 2). Syttyminen
             on animaatio, ja se on itsessaan lapsen teon tulos — nappi
             ilmestyy sen jalkeen, ei paalle. */
          tehtavanLyhty.syty(function () { lopeta(paikka, valmis); });
        } else {
          kerro(palaute, 'Löysit ' + tayte.varinimi_gen + ' kiven!', true);
        }
      });
    });
    haku.sisus.appendChild(n);
  });

  paikka.appendChild(haku.kehys);
  paikka.appendChild(haku.saatimet);
  paikka.appendChild(e('p', 'etsinta__ohje',
    'Liikuta kuvaa sormella tai hiirellä raahaamalla.'));

  /* ⚠️ APU MERKITSEE, EI LUETTELE. Paatehtavassa on kolme kivea ja vihjeet
     mahtuvat lauseeksi; kymmenen vihjetta olisi tekstiseina. */
  var apunappi = e('button', 'nappi nappi--kevyt', 'En löydä, näytä mistä etsiä');
  apunappi.type = 'button';
  apunappi.addEventListener('click', function () {
    var jaljella = Array.prototype.slice.call(
      haku.sisus.querySelectorAll('.piilokivi:not(.piilokivi--loydetty)'));
    jaljella.forEach(function (x) { x.classList.add('piilokivi--vihje'); });
    if (jaljella[0]) haku.naytaKohta(jaljella[0]);
    kerro(palaute, 'Loput kivet välkkyvät nyt kuvassa.');
  });
  var rivi = e('div', 'vuoro__apu');
  rivi.appendChild(apunappi);
  paikka.appendChild(rivi);
};

/* ⚠️ TILATTU MUTTA SAAPUMATON KUVA NAKYY SANOINA, EI SELAIMEN RIKKINAISEN
   KUVAN MERKKINA. Mitattu 2.12.2026: luukut 14 ja 16 osoittavat nimeen, jota
   ei viela ole, ja selaimen oma merkki nayttaa koodivialta — juuri silta,
   mita se EI ole. Teksti kertoo mika puuttuu, ja haviaa itsestaan sina
   hetkena kun kuva saapuu.
   ⛔ Ala korvaa puuttuvaa kuvaa piirroksella (tyylisaanto 7b): paikanpitaja
   on merkki puutteesta eika kuvitusta. */
function tilattuKuva(polku, luokka, teksti) {
  var kuva = e('img', luokka);
  kuva.alt = '';
  kuva.addEventListener('error', function () {
    if (!kuva.parentNode) return;
    var merkki = e('span', 'kuvapuuttuu', teksti || 'kuva tulossa');
    kuva.parentNode.replaceChild(merkki, kuva);
  });
  kuva.src = polku;
  return kuva;
}

/* ---------------------------------------------- 2a · toivepizza (myös luukun 24 paketissa) */
TEHTAVAT.toivepizza = function (paikka, o, luukku, valmis, apu) {
  /* ⚠️ LAPSI TÖPSYTTELEE TÄYTTEET ITSE (P41.5, Marko 1.12.2026).
     Ennen: nappi päälle/pois ja kone levitti palat spiraalille. Nyt lapsi
     valitsee täytteen ja napauttaa pizzaa — pala tulee siihen kohtaan,
     määrä on rajaton, ja napautus palan päälle poistaa sen.

     ⚠️ KAKSI ERI ASIAA, JOITA EI SAA SEKOITTAA: `palat` on se mitä lapsi
     näkee (monta samaa täytettä, omissa kohdissaan), `toiveLista()` on se
     mitä Bassolle kerrotaan (kukin täyte KERRAN). Kirje ja täyteäänet
     lukevat jälkimmäistä, joten kymmenen oliivia on yksi «oliivi». */
  var PALA_KOKO = 11;          // % pohjan leveydestä
  /* Juusto loppuu 72 %:iin säteestä, ja kierretyn palan laatikko on
     1,37-kertainen — sama mitattu sääntö kuin `levitaPohjalle`ssa. */
  var MAX_SADE = 40 - PALA_KOKO * 0.70;

  /* Luukussa 24 (P146) pohja on avatussa paketissa, ja paketti säilyy
     kuittaukseen pohjineen. */
  var pohja = pizzaPohja(o.pohjanPaikka ? 'lahja__pizza pohja--toive' : 'sailyta pohja--toive');
  var palat = [];
  var valittuArvo = null;
  var palaute = null;

  function toiveLista() {
    var nahty = [], ulos = [];
    palat.forEach(function (x) {
      if (nahty.indexOf(x.arvo) < 0) { nahty.push(x.arvo); ulos.push(x.arvo); }
    });
    return ulos;
  }

  function piirraPohja() {
    pohja.innerHTML = '';
    pohja.classList.toggle('pohja--paistettu', palat.length > 0);
    palat.forEach(function (x, i) {
      var t = apu.taytteet.filter(function (y) { return y.arvo === x.arvo; })[0];
      if (!t) return;
      var pala = tayteKuva(t, 0);
      pala.classList.add('pohja__tayte', 'pohja__tayte--irrotettava');
      pala.style.width = PALA_KOKO + '%';
      pala.style.height = PALA_KOKO + '%';
      pala.style.left = x.x + '%';
      pala.style.top = x.y + '%';
      pala.style.transform = 'translate(-50%,-50%) rotate(' + x.kulma + 'deg)';
      pala.title = 'Napauta: poista ' + t.nimi;
      pala.addEventListener('click', function (ev) {
        // ⚠️ Pysäytä: muuten sama napautus lisäisi heti uuden palan alle.
        ev.stopPropagation();
        palat.splice(i, 1);
        piirraPohja();
        paivitaNapit();
      });
      pohja.appendChild(pala);
    });
    var lista = toiveLista();
    pohja.setAttribute('aria-label', lista.length
      ? 'Pizzassa on ' + lista.length + ' eri täytettä, ' + palat.length + ' palaa'
      : 'Pizzapohja on vielä tyhjä');
    alusta.hidden = palat.length === 0;
  }

  /* Napautuksen kohta pohjan suhteessa. Kuoren päälle ei jätetä palaa:
     liian kauas osunut veto vedetään juuston reunalle. */
  function lisaaKohtaan(xOsuus, yOsuus) {
    var dx = xOsuus * 100 - 50, dy = yOsuus * 100 - 50;
    var sade = Math.sqrt(dx * dx + dy * dy);
    if (sade > MAX_SADE) {
      var k = MAX_SADE / sade;
      dx *= k; dy *= k;
    }
    palat.push({ arvo: valittuArvo, x: 50 + dx, y: 50 + dy,
                 kulma: Math.round(arpa(palat.length * 13 + 5) * 60 - 30) });
    piirraPohja();
    paivitaNapit();
  }

  pohja.addEventListener('click', function (ev) {
    if (valittuArvo === null) {
      kerro(palaute, 'Valitse ensin täyte, sitten napauta pizzaa.');
      return;
    }
    var r = pohja.getBoundingClientRect();
    lisaaKohtaan((ev.clientX - r.left) / r.width, (ev.clientY - r.top) / r.height);
  });
  // Näppäimistöllä pala kultaisen kulman mukaiseen vapaaseen kohtaan.
  pohja.setAttribute('tabindex', '0');
  pohja.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Enter' && ev.key !== ' ') return;
    ev.preventDefault();
    if (valittuArvo === null) { kerro(palaute, 'Valitse ensin täyte.'); return; }
    var i = palat.length;
    var kulma = i * Math.PI * (3 - Math.sqrt(5));
    var sade = MAX_SADE * Math.sqrt((i + 0.5) / 12);
    lisaaKohtaan(0.5 + Math.cos(kulma) * sade / 100,
                 0.5 + Math.sin(kulma) * sade / 100);
  });

  /* ⚠️ REUNUS TÄYTTEEN OMASSA VÄRISSÄ MYÖS VALITSEMATTOMANA (P41.5).
     Väri on sama kuin täytteen valokivellä kuvassa, joten nappi ja pizza
     puhuvat samaa kieltä. Valittu nappi täyttyy samalla värillä. */
  var napit = [];
  var taytteet = e('div', 'taytteet');
  apu.taytteet.forEach(function (t) {
    var n = tayteNappi(t, false);
    n.style.borderColor = t.vari;
    n.addEventListener('click', function () {
      valittuArvo = (valittuArvo === t.arvo) ? null : t.arvo;
      paivitaNapit();
      if (valittuArvo !== null) kerro(palaute, 'Napauta pizzaa, niin täyte tulee siihen.');
    });
    napit.push({ nappi: n, tayte: t });
    taytteet.appendChild(n);
  });

  function paivitaNapit() {
    napit.forEach(function (x) {
      var valittu = valittuArvo === x.tayte.arvo;
      x.nappi.classList.toggle('tayte--valittu', valittu);
      x.nappi.style.background = valittu ? x.tayte.vari : '';
      x.nappi.style.color = valittu
        ? (tummaPohja(x.tayte.vari) ? '#fff' : '#1b1206') : '';
      x.nappi.setAttribute('aria-pressed', valittu ? 'true' : 'false');
    });
  }

  /* ⚠️ OHJE ENNEN TEKOA, EI SEN JÄLKEEN. Palautekenttä luodaan tässä
     järjestyksessä, jotta «Valitse täyte ja napauta pizzaa» on ruudulla
     ennen nappeja — alempana se olisi vastaus kysymykseen, joka lapselta
     jäi jo kysymättä. */
  palaute = palauteKentta(paikka);
  paikka.appendChild(taytteet);
  (o.pohjanPaikka || paikka).appendChild(pohja);

  var alusta = e('button', 'nappi nappi--kevyt toive__alusta', 'Aloita alusta');
  alusta.type = 'button';
  alusta.hidden = true;
  alusta.addEventListener('click', function () {
    palat = [];
    piirraPohja();
  });
  paikka.appendChild(alusta);

  kerro(palaute, 'Valitse täyte ja napauta pizzaa.');

  // Aiemmin tallennettu toive: yksi pala kutakin, jotta työ ei katoa.
  (apu.toive() || []).forEach(function (arvo, i) {
    var kulma = i * Math.PI * (3 - Math.sqrt(5));
    var sade = MAX_SADE * Math.sqrt((i + 0.5) / 12);
    palat.push({ arvo: arvo, x: 50 + Math.cos(kulma) * sade,
                 y: 50 + Math.sin(kulma) * sade,
                 kulma: Math.round(arpa(i * 13 + 5) * 60 - 30) });
  });
  piirraPohja();
  paivitaNapit();

  var rivi = e('div', 'vuoro__apu');
  var nappi = e('button', 'nappi nappi--keskella', 'Valmis');
  nappi.type = 'button';
  nappi.addEventListener('click', function () {
    apu.tallennaToive(toiveLista());
    valmis();
  });
  rivi.appendChild(nappi);
  paikka.appendChild(rivi);
};

/* ---------------------------------------------- 2b · jauhojälkien ennuste */
/* ⚠️ JÄLJET LASKETAAN KUVASTA, EI TEKSTISTÄ. Aiemmin tässä oli abstrakteja
   pisteryhmiä ja tekstit «1. ryhmä: 1» — ne kertoivat lukujonon valmiiksi.
   Nyt lapsi katsoo kuvaa, ennustaa, ja nostaa pahvinpalan. */
TEHTAVAT.ennuste = function (paikka, o, luukku, valmis, apu) {
  var palaute = palauteKentta(paikka);
  kerro(palaute, 'Laske jäljet kuvasta.');

  var valittu = null;
  var valinnat = e('div', 'valinnat');
  var haku = etsintaKuva(luukku, 'Jauhojäljet lattialla');

  var piste = e('button', 'loytopiste loytopiste--iso');
  piste.type = 'button';
  piste.style.left = (o.napautus.x * 100) + '%';
  piste.style.top = (o.napautus.y * 100) + '%';
  piste.setAttribute('aria-label', o.napautus.teksti);
  piste.disabled = true;
  piste.addEventListener('click', function () {
    piste.disabled = true;
    piste.classList.add('loytopiste--loydetty');
    // Ennustenapit katoavat paljastuksen jälkeen.
    valinnat.remove();
    haku.kehys.remove();
    haku.saatimet.remove();
    ohje.remove();
    apu.naytaJalkeen(function () {
      kerro(palaute, o.vastaukset[String(valittu)] || o.vastaukset.muu, true);
      lopeta(paikka, function () { valmis('Ennustit ' + valittu + '.'); });
    });
  });
  haku.sisus.appendChild(piste);

  o.valinnat.forEach(function (luku) {
    var n = e('button', 'valinta', String(luku));
    n.type = 'button';
    n.addEventListener('click', function () {
      Array.prototype.slice.call(valinnat.children).forEach(function (x) {
        x.classList.remove('valinta--valittu');
        x.setAttribute('aria-pressed', 'false');
      });
      n.classList.add('valinta--valittu');
      n.setAttribute('aria-pressed', 'true');
      valittu = luku;
      piste.disabled = false;
      piste.classList.add('loytopiste--vihje');
      haku.naytaKohta(piste);
      // ⚠️ Ei arviota luvusta: se selviää nostamalla pahvinpala.
      kerro(palaute, 'Nosta nyt pahvinpala kuvasta ja katso.');
    });
    valinnat.appendChild(n);
  });
  paikka.appendChild(valinnat);
  paikka.appendChild(haku.kehys);
  paikka.appendChild(haku.saatimet);
  var ohje = e('p', 'etsinta__ohje', 'Liikuta kuvaa sormella tai hiirellä raahaamalla.');
  paikka.appendChild(ohje);
};

/* ---------------------------------------------- 3 · kummitushuhut */
TEHTAVAT.valinta = function (paikka, o, luukku, valmis, apu) {
  var valinnat = e('div', 'valinnat');
  var palaute = palauteKentta(paikka);
  var jatka = e('button', 'nappi nappi--keskella', 'Jatka tarinaa');
  jatka.type = 'button';
  jatka.style.display = 'none';
  var valittu = null;
  function teko() { return valittu ? 'Vastasit: ' + valittu + '.' : null; }
  jatka.addEventListener('click', function () { valmis(teko()); });

  o.valinnat.forEach(function (v) {
    var n = e('button', 'valinta', v.teksti);
    n.type = 'button';
    n.addEventListener('click', function () {
      Array.prototype.slice.call(valinnat.children).forEach(function (x) {
        x.classList.remove('valinta--valittu');
      });
      n.classList.add('valinta--valittu');
      var paattaa = (o.paattaa || []).indexOf(v.tunnus) >= 0;
      kerro(palaute, o.vastaukset[v.tunnus] || o.vastaukset.muu, paattaa);
      valittu = v.teksti;
      /* ⚠️ SAMA NAPPI MOLEMMISSA HAAROISSA (P57 kohta 2, Marko 9.12.2026).
         Tässä luki `if (paattaa) setTimeout(..., 900)`, eli juuri se valinta
         joka PÄÄTTÄÄ luukun katosi itsestään — ja se valinta joka ei päätä
         jäi odottamaan lapsen napautusta. Väärin päin: mitä ratkaisevampi
         teko, sitä vähemmän aikaa sitä sai katsoa.
         ⛔ EI `lopeta()`:a: nappi on jo tehty tämän tehtävän alussa, ja
         kahta Jatkaa ei saa olla ruudulla yhtä aikaa. */
      jatka.style.display = '';
      jatka.focus();
    });
    valinnat.appendChild(n);
  });
  paikka.appendChild(valinnat);
  var rivi = e('div', 'vuoro__apu');
  rivi.appendChild(jatka);
  paikka.appendChild(rivi);
};

/* ---------------------------------------------- 4 · palat takaisin pizzoiksi */
/* ⚠️ EI PIIRRETTYA GRAFIIKKAA (P47, Marko 3.12.2026 — 100 % saanto).
   Tassa oli 3.12. asti koodilla piirretty pizza: SVG-kiila tayttopalloineen
   ja katkoviivaympyra pohjana. Nyt pohja on `kuvat/pizzapohja-tyhja.webp` ja
   pala on RAJAUS valmiista kuvituksesta — `kuvat/pizzapohja.webp` leikattuna
   kiilaksi `clipPath`illa. Siita seuraa se mita piirros ei antanut:
   KOOTTU PIZZA ON YKSI EHJA JUUSTOPIZZA, koska jokainen pala on sen oma
   sektori samasta kuvasta eika oma pieni piirros.

   ⚠️ KIILA LEIKATAAN SIITA KULMASTA JOHON SE MENEE. Jos kaikki palat
   leikattaisiin kulmasta 0, koottu pizza toistaisi saman sektorin n kertaa
   eivatka saumat tasmaisi. Palarivissa kulma on 0 (pala on irrallinen),
   pohjalla se on palan oma paikka.

   ⚠️ EI KOKOLUKKOA (P47 kohta 4). Tassa luki «ensimmainen pala ratkaisee,
   minka kokoisista paloista pizza kootaan», ja se oli vika: neljäsosat
   kahdelle pohjalle laitettuina estivat kahdeksas- ja kuudestoistaosat
   niihin. Pohja pitaa kirjaa paloistaan listana ja tayttyy kun osuuksien
   summa on 1 — mika tahansa pala kay mihin tahansa pohjaan, kunhan mahtuu.

   ⚠️ JA KOHDAT 3 JA 4 OVAT SAMA PAATOS. Vapaa yhdistely voi johtaa
   umpikujaan, ja se on konstruoitu eika arvattu: A ja B kummassakin 1/16
   vapaana, C täynnä, kadessa yksi 1/8 — se ei mahdu mihinkaan. Palan saa
   nostaa pois (kohta 3), joten umpikuja on peruttavissa. Jos kohta 3
   joskus poistetaan, KOHTA 4 ON POISTETTAVA SEN MUKANA. */
var PALAN_KUVA = 'kuvat/pizzapohja.webp';
/* ⚠️ SADE ON MITATTU KUVASTA, EI VALITTU. `pizzapohja.webp` tayttaa 640 px:n
   ruudustaan 99,2 % ja tyhja pohja 99,5 % (mitattu 3.12.2026 alfakanavasta),
   joten kumpikin on kaytannossa koko laatikon levyinen ympyra. Piirretyn
   version sade 46 jatti siksi pohjan nakyviin renkaana taydenkin pizzan
   ympari — ja P47 sanoo etta taysi pizza peittaa pohjan kokonaan.
   ⛔ Ala kirjoita lukua kahteen paikkaan: `clipPath` ja `clip-path` ovat
   sama ympyra kahdella kielella, ja erilleen ajautuessaan osuma-ala ei enaa
   vastaa sita mita ruudulla nakyy. */
var PALAN_SADE = 49.5;
/* Sauman puolikas sadan yksikon laatikossa: naapurien valiin jaa 2 x tama.
   Pizza piirtyy 98 px:n levyisena, joten yksikko on noin pikseli. */
var PALOJEN_RAKO = 0.55;
TEHTAVAT.palat = function (paikka, o, luukku, valmis, apu) {
  var palaute = palauteKentta(paikka);
  /* P46 (Marko 2.12.2026): ruututekstissa ei ajatusviivaa. Kavelija
     kaataa jokaisen napin ja palautteen, jossa sellainen on. */
  kerro(palaute, 'Vedä pala pizzaan tai napauta ensin palaa ja sitten pizzaa.');

  /* Pohja pitaa kirjaa paloistaan, ei kulmasta: koot saa yhdistella. */
  var pohjat = o.pizzat.map(function () { return { palat: [] }; });
  var valittuPala = null;

  var palat = [];
  o.pizzat.forEach(function (maara) {
    for (var k = 0; k < maara; k++) palat.push({ maara: maara, asetettu: false, id: palat.length });
  });
  // Sekoitus ja kierto: siistit rivit tyypeittain tekisivat tehtavasta lajittelua.
  palat.sort(function (a, b) { return arpa(a.id * 17 + 5) - arpa(b.id * 17 + 5); });
  palat.forEach(function (p) { p.kierto = Math.round(arpa(p.id * 29 + 3) * 360); });

  var rivi = e('div', 'palarivi');
  var pizzat = e('div', 'pizzat sailyta');

  /* ⚠️ `clipPath` TARVITSEE OMAN TUNNUKSEN. Naita on ruudulla kymmenia yhta
     aikaa, ja sama tunnus kahdesti leikkaisi molemmat ensimmaisen mukaan —
     eli jokainen pala nayttaisi samalta. */
  var kiilaN = 0;

  function palanKuva(maara, koko, alku, rako) {
    var kulma = 360 / maara;
    var tunnus = 'pl-kiila-' + (++kiilaN);
    var s = svg('svg', { viewBox: '0 0 100 100', width: koko, height: koko });
    var defs = svg('defs', {});
    var leikkuri = svg('clipPath', { id: tunnus });
    leikkuri.appendChild(svg('path', {
      d: palanPolku(50, 50, PALAN_SADE, alku || 0, kulma, rako || 0) }));
    defs.appendChild(leikkuri);
    s.appendChild(defs);
    var kuva = svg('image', {
      x: 0, y: 0, width: 100, height: 100,
      'clip-path': 'url(#' + tunnus + ')'
    });
    /* ⚠️ `href` JA `xlink:href`: SVG 2:n `href` riittaa nykyselaimille,
       mutta vanhempi iOS lukee vain `xlink`in, ja molempien antaminen ei
       haittaa kumpaakaan. */
    kuva.setAttribute('href', PALAN_KUVA);
    kuva.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', PALAN_KUVA);
    s.appendChild(kuva);
    return s;
  }

  /* ⚠️ NAPIN OSUMA-ALA ON RAJATTAVA KIILAKSI. Pohjalla olevat palat ovat
     paallekkain koko pohjan kokoisina nappeina, joten ilman `clip-path`ia
     paallimmainen nappaisi jokaisen napautuksen — eika yksittaista palaa
     saisi pois. Monikulmio riittaa: osuma-ala ei vaadi pikselintarkkuutta.
     Prosentti neliossa on sama vaaka- ja pystysuunnassa, joten `PALAN_SADE`
     prosentteina on sama ympyra kuin SVG:n `PALAN_SADE`/100. */
  function kiilaRajaus(maara, alku) {
    var kulma = 360 / maara;
    var askeleet = Math.max(4, Math.ceil(kulma / 6));
    var p = ['50% 50%'];
    for (var i = 0; i <= askeleet; i++) {
      var a = (alku + kulma * i / askeleet - 90) * Math.PI / 180;
      p.push((50 + PALAN_SADE * Math.cos(a)).toFixed(2) + '% '
             + (50 + PALAN_SADE * Math.sin(a)).toFixed(2) + '%');
    }
    return 'polygon(' + p.join(',') + ')';
  }

  /* Pohjan tila osuutena kokonaisesta. Liukuluku: 1/16 ei ole tarkka. */
  function tila(p) {
    var osuus = 0;
    p.palat.forEach(function (x) { osuus += 1 / x.maara; });
    return osuus;
  }
  function taynna(p) { return tila(p) > 0.9999; }
  function mahtuu(p, maara) { return tila(p) + 1 / maara <= 1.0001; }
  function mahtuuJohonkin(maara) {
    return pohjat.some(function (p) { return mahtuu(p, maara); });
  }

  /* ⚠️ MOLEMPI PAREMPI: RAAHAUS JA NAPAUTUS (Marko 30.11.2026).
     «Esim. niiden pizzan palojen naputtelu eri pizzoihin oli rasittavaa
     painelemalla. Toki mahdollista ja se toimi.» Napautus jaa, koska se
     on ainoa reitti nappaimistolla ja ruudunlukijalla — raahaus tulee
     sen RINNALLE, ei tilalle.

     ⚠️ AKSELILUKITUS, EI PELKKAA PITOA (P75 kohta 2, 7.12.2026). Lista
     vierii itse, joten `touch-action: none` veisi vierityksen juuri siita
     kohdasta jota sormi koskettaa. Mutta pelkka pitoviive oli sekin vaarin:
     lapsi liu'uttaa heti, ja silloin veto peruttiin (ks. luukku 7). Nyt
     sormella AKSELI ratkaisee — vaakaliike aloittaa vedon heti, pystyliike
     jatetaan selaimen vieritykseksi (`.pala { touch-action: pan-y }`).
     ⚠️ TASSA DESIMAALI ON ERI KUIN PAATOKSESSA, JA SYY ON MITATTU.
     P75 kohta 2 sanoo `pan-x` ja «vaakaliike vierittaa rivia» — se olettaa
     vaakasuunnassa vierivan karusellin. 📐 Mitattu `kalenteri.css`:sta:
     `.palarivi` on `flex-wrap: wrap` + `max-height: 250px` +
     `overflow-y: auto` + `scroll-snap-type: y proximity`, eli lista vierii
     PYSTYSUUNNASSA. `pan-x` olisi siis sulkenut listan oman vierityksen ja
     antanut vedon sille akselille jota kukaan ei tarvitse. Akselit ovat
     siksi toisin pain kuin paatoksessa; mekanismi on sama.
     ⚠️ JA TASTA JAA YKSI JAANNOS, joka on Markon paatettava: kohteet
     (`.pizzat`) ovat listan YLAPUOLELLA, joten suoraan ylos liu'uttaminen
     on sama akseli kuin vieritys — se vierittaa, ei veda. Vaakaveto
     kaantyy ylos heti kun veto on alkanut. Ks. raportti 59.
     ⚠️ PITO JAA RINNALLE: paikallaan pidetty sormi aloittaa vedon mihin
     suuntaan tahansa, myos ylos. Hiirella painallus ei ole vierityksen
     alku, joten se aloittaa vedon liikkeesta kuten ennen. */
  var PITO = 180, KYNNYS = 6;
  var veto = null, vedettiin = 0;

  function korostaKohde(solmu) {
    Array.prototype.forEach.call(pizzat.children, function (n) {
      n.classList.toggle('pizza--kohde', n === solmu);
    });
  }

  function paataVeto() {
    if (!veto) return;
    if (veto.ajastin) clearTimeout(veto.ajastin);
    if (veto.haamu && veto.haamu.parentNode) {
      veto.haamu.parentNode.removeChild(veto.haamu);
    }
    if (veto.nappi) veto.nappi.classList.remove('pala--vedossa');
    korostaKohde(null);
    veto = null;
  }

  function siirraHaamu(x, y) {
    veto.haamu.style.left = x + 'px';
    veto.haamu.style.top = y + 'px';
  }

  function aloitaVeto() {
    if (!veto || veto.alkoi) return;
    veto.alkoi = true;
    // Valinta tehdaan ILMAN uudelleenpiirtoa: piirra() korvaisi napin,
    // jolta osoitin on kaapattu, ja veto katkeaisi kesken liikkeen.
    valittuPala = veto.j;
    veto.nappi.classList.add('pala--vedossa');
    var haamu = e('div', 'pala-haamu');
    haamu.appendChild(palanKuva(palat[veto.j].maara, 62, 0));
    document.body.appendChild(haamu);
    veto.haamu = haamu;
    siirraHaamu(veto.x, veto.y);
  }

  /* ⚠️ Vasta aloitettu veto estaa vierityksen, ei painallus. Ilman tata
     selain vierittaisi listaa samalla kun pala seuraa sormea. */
  rivi.addEventListener('touchmove', function (ev) {
    if (veto && veto.alkoi) ev.preventDefault();
  }, { passive: false });

  function kytkeVeto(nappi, j) {
    nappi.addEventListener('pointerdown', function (ev) {
      if (veto) paataVeto();
      veto = { j: j, nappi: nappi, x: ev.clientX, y: ev.clientY,
               alkuX: ev.clientX, alkuY: ev.clientY, alkoi: false,
               hiiri: ev.pointerType === 'mouse' };
      try { nappi.setPointerCapture(ev.pointerId); } catch (x) {}
      if (!veto.hiiri) {
        veto.ajastin = setTimeout(function () {
          if (veto) { veto.ajastin = null; aloitaVeto(); }
        }, PITO);
      }
    });
    nappi.addEventListener('pointermove', function (ev) {
      if (!veto) return;
      veto.x = ev.clientX; veto.y = ev.clientY;
      if (!veto.alkoi) {
        var dx = Math.abs(ev.clientX - veto.alkuX);
        var dy = Math.abs(ev.clientY - veto.alkuY);
        if (dx + dy <= KYNNYS) return;
        // Hiiri: liike riittaa. Sormi: vaaka on veto, pysty on vieritys.
        if (veto.hiiri || dx > dy) aloitaVeto();
        else { paataVeto(); return; }
      }
      siirraHaamu(veto.x, veto.y);
      var alla = document.elementFromPoint(veto.x, veto.y);
      korostaKohde(alla ? alla.closest('.pizza') : null);
    });
    nappi.addEventListener('pointerup', function (ev) {
      if (!veto) return;
      var oliVeto = veto.alkoi, x = ev.clientX, y = ev.clientY;
      // Haamu on osoittimen alla, joten se on poistettava ENNEN osumaa.
      paataVeto();
      if (!oliVeto) return;
      vedettiin = Date.now();
      var alla = document.elementFromPoint(x, y);
      var kohde = alla ? alla.closest('.pizza') : null;
      if (kohde) {
        aseta(Array.prototype.indexOf.call(pizzat.children, kohde));
      } else {
        // ⚠️ Ei moitetta: pala vain palaa riviin, kuten torjuttu palakin.
        valittuPala = null;
        piirra();
      }
    });
    nappi.addEventListener('pointercancel', paataVeto);
  }

  function piirra() {
    rivi.innerHTML = ''; pizzat.innerHTML = '';
    palat.forEach(function (pala, j) {
      if (pala.asetettu) return;
      var nappi = e('button', 'pala');
      nappi.type = 'button';
      /* ⚠️ KIERTO MUUTTUJAAN, EI SISATYYLIIN (P50, 3.12.2026). `transform`
         on yksi ominaisuus, joten sisatyylina kirjoitettu kierto ja
         valinnan nosto eivat mahdu siihen yhta aikaa: vanha
         `.pala--valittu{transform:scale(1.22) !important}` voitti
         sisatyylin ja PYYHKI KIERRON. Mitattu ruudulta 3.12.2026 —
         valitun palan laskettu muunnos oli `matrix(1.22,0,0,1.22,0,0)`
         vaikka sisatyylissa luki `rotate(333deg)`, eli valinta suoristi
         palan. Muuttujana kierto kulkee molempien saantojen mukana. */
      nappi.style.setProperty('--pala-kierto', pala.kierto + 'deg');
      // ⚠️ PALA OLI PUOLET POHJAN KOOSTA, ja pohjalle asetettuna se kasvoi —
      //    lapsi ihmetteli, miksi. 46 -> 62 kaventaa eron (pohja on 98).
      nappi.appendChild(palanKuva(pala.maara, 62, 0));
      nappi.setAttribute('data-maara', pala.maara);
      if (valittuPala === j) nappi.classList.add('pala--valittu');
      nappi.setAttribute('aria-label', 'Pizzan pala');
      nappi.addEventListener('click', function () {
        // Raahaus paattyy napsautukseen: ilman tata valinta kumoutuisi
        // heti sen jalkeen kun pala on asetettu.
        if (Date.now() - vedettiin < 400) return;
        valittuPala = (valittuPala === j ? null : j);
        piirra();
      });
      kytkeVeto(nappi, j);
      rivi.appendChild(nappi);
    });
    pohjat.forEach(function (p, i) { pizzat.appendChild(piirraPizza(i)); });
  }

  function piirraPizza(i) {
    var p = pohjat[i];
    var solmu = e('div', 'pizza');

    /* ⚠️ ALUSTA ON NAPPI JA POHJAKUVA SEN TAUSTA. Nappi tarvitsee kuvan
       koko alalleen, ja tausta pitaa sen osoitintapahtumien alla ilman
       yhtaan lisaelementtia. Alusta on palojen ALLA, joten taydella
       pizzalla sita ei enaa tarvita. */
    var alusta = e('button', 'pizza__alusta');
    alusta.type = 'button';
    alusta.setAttribute('aria-label', p.palat.length
      ? 'Pizza, jota kootaan' : 'Tyhjä pizzapohja');
    alusta.addEventListener('click', function () { aseta(i); });
    solmu.appendChild(alusta);

    /* ⚠️ SUURIN ENSIN JA MYOTAPAIVAAN KELLO 12:STA (P47 kohta 4). Jarjestys
       lasketaan joka piirrossa, joten poiston jalkeen palat pakataan
       uudelleen ilman aukkoja. */
    var jarjestys = p.palat.slice().sort(function (a, b) { return a.maara - b.maara; });
    var kulmaNyt = 0;
    jarjestys.forEach(function (pala) {
      var nappi = e('button', 'pizza__pala');
      nappi.type = 'button';
      nappi.style.clipPath = kiilaRajaus(pala.maara, kulmaNyt);
      /* ⚠️ RAKO VAIN TASSA. Palarivin ja haamun palalla ei ole
         naapuria, joten kavennus vain pienentaisi niita. */
      nappi.appendChild(palanKuva(pala.maara, 98, kulmaNyt, PALOJEN_RAKO));
      nappi.setAttribute('data-maara', pala.maara);
      nappi.setAttribute('aria-label', 'Pala pizzassa — napauta ja pala palaa riviin');
      /* ⚠️ EI VETOSALPAA TASSA. Rivinapilla `vedettiin`-salpa on oikea:
         veto paattyy napsautukseen samaan nappiin, ja ilman salpaa
         valinta kumoutuisi heti. Pohjan pala ei koskaan aloita vetoa, ja
         osoitin on kaapattu rivinapille, joten veto ei lahetä tanne
         napsautusta lainkaan. 📐 Mitattu 3.12.2026: salpa tassa SYO
         napautuksen, koska kavelijan askelviive on 260 ms ja salpa 400 ms
         — ja sama osuu lapseen, joka raahaa palan ja nostaa heti toisen
         pois. Vika nakyi vain siksi, etta poistolle on oma vaitteensa. */
      nappi.addEventListener('click', function (ev) {
        ev.stopPropagation();
        // Kasissa oleva pala voittaa: napautus pizzaan on asettaminen.
        if (valittuPala !== null) { aseta(i); return; }
        poista(i, pala);
      });
      solmu.appendChild(nappi);
      kulmaNyt += 360 / pala.maara;
    });

    /* ⚠️ VAPAA TILA KUUDESTOISTAOSINA, EI KULMA. Tassa oli `data-kulma`,
       joka kertoi mista koosta pizza kootaan — kokolukon mukana sekin
       lahti. Kavelija tarvitsee tiedon siita mihin pala mahtuu, ja
       kokonaisluku on se mita se voi verrata. */
    solmu.setAttribute('data-tilaa', Math.round((1 - tila(p)) * 16));
    solmu.setAttribute('data-paloja', p.palat.length);
    if (taynna(p)) solmu.classList.add('pizza--valmis');
    return solmu;
  }

  function aseta(i) {
    if (valittuPala === null) { kerro(palaute, 'Valitse ensin pala.'); return; }
    var pala = palat[valittuPala];
    var p = pohjat[i];
    if (!mahtuu(p, pala.maara)) {
      // ⚠️ Ei virheilmoitusta: pala vain palaa takaisin.
      var solmu = pizzat.children[i];
      solmu.classList.add('pizza--torjuu');
      setTimeout(function () { solmu.classList.remove('pizza--torjuu'); }, 420);
      /* ⚠️ VIHJE VAIN UMPIKUJASSA. Vapaa yhdistely voi jattaa palan jolle
         ei ole paikkaa, ja silloin lapsi tarvitsee tiedon jota ruudulla ei
         nay: palan saa nostaa pois. Muulloin riittaa se minka han nakee. */
      kerro(palaute, mahtuuJohonkin(pala.maara)
        ? 'Pala liukui takaisin.'
        : 'Pala ei mahdu mihinkään. Napauta jotakin palaa pizzassa, niin se palaa riviin ja saat tilaa.');
      return;
    }
    p.palat.push(pala);
    pala.asetettu = true;
    valittuPala = null;
    piirra();
    if (pohjat.every(taynna)) {
      kerro(palaute, '', true);
      lopeta(paikka, valmis);
    } else {
      // ⚠️ Ei arviota («Hyva.»): lapsi nakee itse, mita tapahtui.
      kerro(palaute, '');
    }
  }

  /* ⚠️ PALA ON SAATAVA POIS (P47 kohta 3, Marko 3.12.2026). Ilman tata
     vapaa yhdistely olisi ansa, ja ilman sita myos vaarin laitettu pala
     jaisi paikalleen lopullisesti. */
  function poista(i, pala) {
    var p = pohjat[i];
    var k = p.palat.indexOf(pala);
    if (k < 0) return;
    p.palat.splice(k, 1);
    pala.asetettu = false;
    valittuPala = null;
    piirra();
    // Palarivi voi olla vieritetty, joten palan paluuta ei nay — sanotaan.
    kerro(palaute, 'Pala palasi riviin.');
  }

  // ⚠️ POHJAT ENSIN. 28 palaa vie puhelimessa koko ruudun, ja jos pohjat
  // ovat niiden alla, lapsi ei nae mihin palat ovat menossa.
  paikka.appendChild(pizzat);
  paikka.appendChild(rivi);
  piirra();
};

/* Pizzan pala: kaikilla SAMA säde, vain kärjen kulma muuttuu. Muuten
   koottu pizza olisi eri kokoinen ja luukun 4 koko ajatus kumoutuisi.

   ⚠️ `rako` KAVENTAA PALAA, JOTTA SAUMA NAKYY (P50 kohta 2, Marko
   3.12.2026). Valmis pizza oli yhtenainen kuva, eika lapsi nahnyt mista
   paloista han sen kokosi. Rako on palan SUORIEN REUNOJEN siirto
   sisaanpain, ja se tehdaan kahdella liikkeella, jotta vali on yhta
   levea karjesta kehalle:
     - karki ulos puolittajaa pitkin `rako / sin(kulma/2)`
     - kumpikin reuna sisaan `atan(rako / sade)` astetta
   ⛔ Ei piirrettya viivaa: vali on TYHJAA, josta paljas pohja nakyy.
   ⛔ Kokonainen pala (360°) ei saa rakoa: silla ei ole naapuria. */
function palanPolku(keskiX, keskiY, sade, alku, kulma, rako) {
  var d = (rako > 0 && kulma < 359.9) ? rako : 0;
  var karki = d ? d / Math.sin(kulma / 2 * Math.PI / 180) : 0;
  var kavennus = d ? Math.atan(d / sade) * 180 / Math.PI : 0;
  var a1 = (alku + kavennus - 90) * Math.PI / 180;
  var a2 = (alku + kulma - kavennus - 90) * Math.PI / 180;
  var ab = (alku + kulma / 2 - 90) * Math.PI / 180;
  var kx = keskiX + karki * Math.cos(ab), ky = keskiY + karki * Math.sin(ab);
  var iso = (kulma - 2 * kavennus) > 180 ? 1 : 0;
  return 'M' + kx + ' ' + ky
    + ' L' + (keskiX + sade * Math.cos(a1)) + ' ' + (keskiY + sade * Math.sin(a1))
    + ' A' + sade + ' ' + sade + ' 0 ' + iso + ' 1 '
    + (keskiX + sade * Math.cos(a2)) + ' ' + (keskiY + sade * Math.sin(a2)) + ' Z';
}

/* ---------------------------------------------- 5 · arvo kymmenen */
/* ⚠️ KYMMENEN PAIKKAA, EI AVOINTA LISTAA (P48, Marko 3.12.2026 klo 19.08).
   Tassa oli lista, joka kasvoi loydosten mukana. Lapsi ei siksi nahnyt,
   montako tapaa on olemassa, eika mikaan kannustanut keksimaan viela yhta —
   ja saman yhdistelman saattoi tehda kahdesti, jolloin se ilmestyi listaan
   uudelleen. Nyt paikat ovat valmiina: rivi = taytteiden maara, ja tyhja
   paikka on kuva tyhjasta pohjasta (7b: ei katkoviivaa eika piirrosta).

   ⚠️ RIVIEN PITUUDET JOHDETAAN, EI LUETELLA. 1, 4, 4 ja 1 seuraavat
   taytteiden arvoista ja tavoitteesta; jos jompikumpi muuttuu, lauta
   muuttuu mukana. Lueteltuna se olisi kolmas paikka, jossa sama tieto on.
   `EHDOTUKSET` on jo toinen, ja se jai vain siksi, etta sen JARJESTYS on
   pedagoginen valinta (parit ensin, pelkka kymppi viimeisena) — ei
   tietosisalto. Sisalto tarkistetaan `TAVAT`ia vasten joka ajolla.

   ⚠️ JA YKSI VIKA KORJAANTUI MATKALLA. «Kymmenen! Kokeile toistakin tapaa»
   ei nakynyt koskaan: onnistumisen jalkeen kutsuttiin `paivita()`, joka
   tyhjalla valinnalla kirjoitti ohjetekstin sen paalle. 📐 Mitattu
   selaimessa 3.12.2026: kympin jalkeen ruudulla luki «Napauta taytteita
   pizzapohjalle.» eika mitaan onnistumisesta. Siksi valinnan piirto ja
   palautteen kirjoitus ovat nyt eri funktioita. */
function kymppiAvain(x) {
  return x.slice().sort(function (a, b) { return a - b; }).join(',');
}
/* Kaikki tavat paasta tavoitteeseen, kukin arvo enintaan kerran — sama
   rajoitus kuin kayttoliittymassa, jossa taytetta napautetaan paalle ja
   pois. Arvoja on kymmenen, joten haku on 2^10 eika sita tarvitse rajata. */
function kymppiTavat(arvot, tavoite) {
  var omat = [], tulos = [];
  arvot.forEach(function (a) { if (omat.indexOf(a) < 0) omat.push(a); });
  omat.sort(function (a, b) { return a - b; });
  (function etsi(i, jaljella, valittu) {
    if (jaljella === 0) { tulos.push(valittu.slice()); return; }
    for (var k = i; k < omat.length; k++) {
      if (omat[k] > jaljella) break;
      valittu.push(omat[k]);
      etsi(k + 1, jaljella - omat[k], valittu);
      valittu.pop();
    }
  })(0, tavoite, []);
  return tulos;
}
TEHTAVAT.kymppi = function (paikka, o, luukku, valmis, apu) {
  var valitut = [];
  var palaute = palauteKentta(paikka);

  var TAVAT = kymppiTavat(apu.taytteet.map(function (t) { return t.arvo; }), o.tavoite);
  var TAPA_AVAIMET = TAVAT.map(kymppiAvain);

  /* Rivi = taytteiden maara; rivin pituus = montako sen kokoista tapaa on. */
  var RIVIT = [];
  TAVAT.forEach(function (x) {
    var r = RIVIT.filter(function (y) { return y.koko === x.length; })[0];
    if (!r) { r = { koko: x.length, maara: 0 }; RIVIT.push(r); }
    r.maara++;
  });
  RIVIT.sort(function (a, b) { return a.koko - b.koko; });

  /* ⚠️ TUPLAT POIS MYOS TALLENNETUISTA (P48 kohta 4). Vanha versio salli
     saman yhdistelman kahdesti, joten levylla voi olla tuplia — ja tupla
     veisi paikan, jolle ei ole omaa tapaa. Samalla karsiutuu rivi, joka
     ei ole kelvollinen tapa lainkaan. */
  var alkup = apu.lueKympit ? (apu.lueKympit() || []) : [];
  var tehdyt = [];
  alkup.forEach(function (x) {
    if (!x || !x.length) return;
    var k = kymppiAvain(x);
    if (TAPA_AVAIMET.indexOf(k) < 0) return;
    if (tehdyt.some(function (y) { return kymppiAvain(y) === k; })) return;
    tehdyt.push(x.slice().sort(function (a, b) { return a - b; }));
  });
  if (apu.tallennaKympit && tehdyt.length !== alkup.length) apu.tallennaKympit(tehdyt);

  /* Poksin tapa nakyy laudalla mutta EI tallennu: se ei ole lapsen loyto. */
  var poksinPizza = null;

  var taytteet = e('div', 'taytteet');
  var napit = {};
  apu.taytteet.forEach(function (t) {
    var n = tayteNappi(t, true);
    n.addEventListener('click', function () {
      var i = valitut.indexOf(t.arvo);
      if (i >= 0) valitut.splice(i, 1); else valitut.push(t.arvo);
      paivita();
    });
    napit[t.arvo] = n;
    taytteet.appendChild(n);
  });
  paikka.appendChild(taytteet);

  var pohja = pizzaPohja('pohja--pieni');
  paikka.appendChild(pohja);
  var summa = e('p', 'summa');
  paikka.appendChild(summa);
  var kympit = e('div', 'kympit sailyta');
  kympit.setAttribute('aria-label', 'Loydetyt tavat');
  paikka.appendChild(kympit);

  var rivi = e('div', 'vuoro__apu');
  var nappi = e('button', 'nappi', 'Valmis');
  nappi.type = 'button';
  nappi.disabled = tehdyt.length === 0;
  rivi.appendChild(nappi);
  paikka.appendChild(rivi);

  function valmisPizza(arvot) {
    var k = e('div', 'valmispizza');
    var p = pizzaPohja('pohja--mini');
    levitaPohjalle(p, apu.taytteet, arvot, arvot.join('') * 3 + 7);
    k.appendChild(p);
    k.appendChild(e('span', 'valmispizza__lasku', arvot.join(' + ') + ' = ' + o.tavoite));
    return k;
  }

  /* ⚠️ EI RIVIOTSIKOITA EIKA NUMEROITA (P48 kohta 1): rakenne puhuu itse.
     Ruudunlukijalle rakenne ei puhu, joten tyhja paikka sanoo sen sanoin —
     se on sama tieto, ei lisatieto. */
  function naytaTehdyt(uusiAvain, tuplaAvain) {
    kympit.innerHTML = '';
    var nro = 0;
    RIVIT.forEach(function (r) {
      var lohko = e('div', 'kympit__rivi');
      var lista = tehdyt.filter(function (x) { return x.length === r.koko; });
      if (poksinPizza && poksinPizza.length === r.koko) lista = lista.concat([poksinPizza]);
      for (var i = 0; i < r.maara; i++) {
        var p = e('div', 'kymppipaikka');
        p.style.setProperty('--kymppi-nro', nro++);
        if (i < lista.length) {
          var a = kymppiAvain(lista[i]);
          p.appendChild(valmisPizza(lista[i]));
          if (a === uusiAvain) p.classList.add('kymppipaikka--uusi');
          if (a === tuplaAvain) p.classList.add('kymppipaikka--tupla');
        } else {
          p.classList.add('kymppipaikka--tyhja');
          p.appendChild(pizzaPohja('pohja--mini'));
          p.setAttribute('aria-label', 'Vielä löytämättä');
        }
        lohko.appendChild(p);
      }
      kympit.appendChild(lohko);
    });
  }
  naytaTehdyt(null, null);

  /* ⚠️ KAKSI ERI TYOTA, KAKSI ERI FUNKTIOTA. `piirraValinta` nayttaa sen
     mita lapsi juuri valitsi; `paivita` paattaa mita siita sanotaan. Kun
     nama olivat yhdessa, onnistumisen palaute jai piirron jalkiainen alle. */
  function piirraValinta() {
    apu.taytteet.forEach(function (t) {
      var on = valitut.indexOf(t.arvo) >= 0;
      napit[t.arvo].classList.toggle('tayte--valittu', on);
      napit[t.arvo].setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    levitaPohjalle(pohja, apu.taytteet, valitut, 23);
    summa.textContent = 'Summa: ' + valitut.reduce(function (a, b) { return a + b; }, 0);
  }

  function paivita() {
    piirraValinta();
    var s = valitut.reduce(function (a, b) { return a + b; }, 0);
    if (s === o.tavoite) { kymppiTehty(); return; }
    if (s > o.tavoite) {
      kerro(palaute, 'Summa meni yli kymmenen. Napauta jotain pois.');
      return;
    }
    // ⚠️ EI «puuttuu vielä X» — se on vastaus. Summa riittää.
    kerro(palaute, valitut.length
      ? 'Napauta täytettä uudelleen, jos haluat ottaa sen pois.'
      : 'Napauta täytteitä pizzapohjalle.');
  }

  function kymppiTehty() {
    var uusi = valitut.slice().sort(function (a, b) { return a - b; });
    var k = kymppiAvain(uusi);
    valitut = [];
    piirraValinta();          // ⛔ ei `paivita()`: se kirjoittaisi ohjeen palautteen paalle
    if (tehdyt.some(function (x) { return kymppiAvain(x) === k; })) {
      /* ⚠️ TUPLAA EI LISATA LISTAAN (P48 kohta 4). Valmis pizza valahtaa
         omassa rivissaan, jotta lapsi nakee MISSA se jo on — pelkka lause
         jattaisi hanet etsimaan sita. */
      naytaTehdyt(null, k);
      kerro(palaute, o.tuplaPalaute || 'Tämä pizza on jo tehty.');
      return;
    }
    tehdyt.push(uusi);
    if (apu.tallennaKympit) apu.tallennaKympit(tehdyt);
    nappi.disabled = false;
    naytaTehdyt(k, null);
    if (tehdyt.length >= TAVAT.length) { paataKaikki(); return; }
    kerro(palaute, 'Kymmenen! Kokeile toistakin tapaa, jos keksit.', true);
  }

  /* ⚠️ POKSILLE EI JAA MITAAN (P48 kohta 7). Han saa silti repliikkinsa,
     koska tehtava paattyy itsestaan eika Valmis-nappia enaa paineta —
     ilman tata han vaikenisi juuri silla kerralla, jolla lapsi onnistui
     parhaiten. Oliivikysymysta ei esiteta: jokainen tapa on tehty, joten
     oliivi on vaistamatta saanut parinsa. */
  /* ⚠️ TEHTAVA LUKITAAN KUN HAHMO ON VASTANNUT. Vastaus nakyy 1,5 s ennen
     kuin paneeli tiivistyy, ja sina aikana taytenapit olivat elossa: yksi
     napautus kirjoitti ohjetekstin Poksin repliikin paalle, ja repliikki
     katosi tiivistykseen. Mitattu kavelijalla 3.12.2026 (P48). Napit
     disabloidaan eika vain vaienneta, jotta lapsi myos nakee ettei
     tehtava enaa odota hanta. */
  function lukitse() {
    nappi.disabled = true;
    apu.taytteet.forEach(function (t) { napit[t.arvo].disabled = true; });
  }

  function paataKaikki() {
    lukitse();
    kympit.classList.add('kympit--juhla');
    kerro(palaute, (o.kaikkiPalaute || 'Kymmenen tapaa tehdä kymmenen!') + ' '
      + (o.poksiKaikki || '– Sinä keksit kaikki kymmenen! Minulle ei jäänyt yhtään.'), true);
    /* Kuittaus kulkee mukana, koska tama loppu on eri loppu kuin Poksin. */
    lopeta(paikka, function () {
      valmis({ teko: null, kuittaus: o.kuittausKaikki || o.kuittaus });
    });
  }

  paivita();

  /* ⚠️ JARJESTYS ON PEDAGOGIIKKAA, SISALTO ON DATAA. Poksi tarjoaa parit
     ensin ja pelkan kympin viimeisena. Lista suodatetaan silti `TAVAT`ia
     vasten, jotta se ei voi tarjota yhdistelmaa jota taytteilla ei saa —
     ja `TAVAT`in loput liitetaan perään, jottei yksikaan paikka jaa
     tayttymatta Poksin takia. */
  var EHDOTUKSET = [[1, 9], [2, 8], [3, 7], [4, 6], [1, 2, 7], [1, 3, 6],
                    [1, 4, 5], [2, 3, 5], [1, 2, 3, 4], [10]];
  var JARJESTYS = EHDOTUKSET.filter(function (x) {
    return TAPA_AVAIMET.indexOf(kymppiAvain(x)) >= 0;
  });
  TAVAT.forEach(function (x) {
    if (JARJESTYS.every(function (y) { return kymppiAvain(y) !== kymppiAvain(x); })) {
      JARJESTYS.push(x);
    }
  });

  function nimi(arvo) {
    return apu.taytteet.filter(function (t) { return t.arvo === arvo; })[0].nimi;
  }
  nappi.addEventListener('click', function () {
    if (tehdyt.length >= TAVAT.length) { paataKaikki(); return; }
    var kaytetyt = tehdyt.map(kymppiAvain);
    var uusi = JARJESTYS.filter(function (x) {
      return kaytetyt.indexOf(kymppiAvain(x)) < 0;
    })[0];
    if (!uusi) { paataKaikki(); return; }
    var teksti = uusi.length === 1
      ? o.poksinTapa + ' Pelkkä ' + nimi(uusi[0]) + ', jonka arvo on ' + uusi[0] + '.'
      : o.poksinTapa + ' ' + apu.isoAlku(apu.luettelo(uusi))
        + ': ' + uusi.join(' + ') + ' = ' + o.tavoite + '.';
    /* ⚠️ POKSIN PIZZA MENEE OMAN RIVINSA VAPAALLE PAIKALLE (P48 kohta 6),
       jotta lapsi nakee mihin se kuului. Listan jatkona se olisi ollut
       irrallaan juuri siita rakenteesta, jota tehtava opettaa. */
    poksinPizza = uusi;
    lukitse();
    naytaTehdyt(kymppiAvain(uusi), null);
    // ⚠️ Basso kysyy oliivista vain, jos sitä EI ollut lapsen eikä Poksin
    // yhdistelmissä. Aiemmin hän kysyi senkin jälkeen, kun oliivi juuri sai parin.
    var oliivi = tehdyt.concat([uusi]).some(function (x) { return x.indexOf(1) >= 0; });
    if (!oliivi) teksti += ' ' + o.oliivikysymys;
    kerro(palaute, teksti, true);
    lopeta(paikka, valmis);
  });
};

/* ---------------------------------------------- 6 · imurisäiliöt */
/* ⚠️ LAPSI SIIRTAA TOMAATIT ITSE (P62, Marko 4.12.2026). Ennen tata kone
   imi ne animaationa ja lapsi katsoi: «nykyinen tehtava ei innosta, ja
   lasku kuullaan vain kerran keskella meininkia, joten sita ei muista».
   Nyt lasku TAPAHTUU lapsen kadessa, ja vastaus on laskettavissa ruudulta.

   ⛔ POIS JAIVAT: imurianimaatio, harmaa «kiinni mennyt sailio», teksti
   «Sailio meni kiinni. Mita sinne jai?» (ei ole tarinassa) ja «Katso
   uudelleen». «Ohita tehtava» (P51, P52) jaa, koska se on kaikissa.

   ⚠️ SAILIOIDEN PAIKAT OVAT KOORDINAATTORIN MITTAAMIA, EIVAT MINUN. Ne
   ovat osuuksia kuvan `luukku-06-imurit.webp` (1200 x 800) omista
   mitoista, ja kuva skaalautuu leveyden mukaan — siksi osuus eika pikseli. */
TEHTAVAT.imurit = function (paikka, o, luukku, valmis, apu) {
  var palaute = palauteKentta(paikka);

  /* Vasemmalta oikealle: punainen = ensimmainen apina (tasta lahdetaan),
     keltainen = toinen, sininen = kolmas. */
  var LASIT = [
    { avain: 'punainen', x1: 0.040, x2: 0.313, sisalla: 'punaisessa säiliössä' },
    { avain: 'keltainen', x1: 0.368, x2: 0.637, sisalla: 'keltaisessa säiliössä' },
    { avain: 'sininen', x1: 0.692, x2: 0.961, sisalla: 'sinisessä säiliössä' }
  ];
  var LASI_Y1 = 0.555, LASI_Y2 = 0.860;

  var kehys = e('div', 'imurit sailyta');
  var kuva = document.createElement('img');
  kuva.className = 'imurit__kuva';
  kuva.src = 'kuvat/' + (o.kuva || 'luukku-06-imurit.webp');
  kuva.alt = 'Kolme apinaa, kullakin oma läpinäkyvä imurisäiliö.';
  kehys.appendChild(kuva);

  var lasit = LASIT.map(function (l) {
    var d = e('div', 'imurit__lasi imurit__lasi--' + l.avain);
    d.style.left = (l.x1 * 100) + '%';
    d.style.width = ((l.x2 - l.x1) * 100) + '%';
    d.style.top = (LASI_Y1 * 100) + '%';
    d.style.height = ((LASI_Y2 - LASI_Y1) * 100) + '%';
    d.setAttribute('data-sailio', l.avain);
    kehys.appendChild(d);
    return d;
  });
  paikka.appendChild(kehys);

  /* Tila: jokaisella tomaatilla on sailio, jossa se juuri nyt on. */
  var ALKU = o.alku || 8;
  var IMUT = o.imut || [3, 2];
  var tomaatit = [];
  var vaihe = 0;             // 0 = keltaiseen, 1 = siniseen, 2 = vastaus
  var hyvaksytty = [false, false];   // keltainen, sininen
  var vastaus = null;
  var valinnat = e('div', 'valinnat');
  valinnat.style.display = 'none';

  function kohde() { return vaihe === 0 ? 1 : (vaihe === 1 ? 2 : -1); }
  function maaraSailiossa(i) {
    return tomaatit.filter(function (t) { return t.sailio === i; }).length;
  }

  /* ⚠️ LASKU RAKENTUU RUUDULLE LAPSEN SIIRROISTA (P66 kohta 1, Marko
     4.12.2026 klo 22.53). Marko testasi puhelimella: «lopun luvun
     painaminen jaa irralliseksi: mita numeroa pitaa painaa ja miksi».
     Nyt rivi kasvaa joka hyvaksynnasta: 8 → 8 − 3 → 8 − 3 − 2 →
     8 − 3 − 2 = ▢ → 8 − 3 − 2 = 3.
     ⚠️ RIVI JOHDETAAN TILASTA JOKA KERTA, EI KOOTA PALASISTA. Jos rivia
     kasvatettaisiin lisaamalla tekstia, «takaisin siirto» (kohta 2)
     vaatisi oman purkunsa — ja kaksi kirjanpitoa samasta luvusta ajautuu
     erilleen. ⛔ Ala tee tasta `+=`-rakennetta.
     ⚠️ MIINUS ON U+2212 (−), EI TAVUVIIVA. Marko: «miinusmerkki aito −
     ja valit molemmin puolin». */
  var laskurivi = e('div', 'imurit__lasku');
  laskurivi.setAttribute('aria-live', 'polite');
  paikka.appendChild(laskurivi);

  function piirraLasku() {
    laskurivi.textContent = '';
    var teksti = String(ALKU);
    for (var i = 0; i < 2; i++) if (hyvaksytty[i]) teksti += ' − ' + IMUT[i];
    if (vaihe > 1) teksti += ' = ';
    laskurivi.appendChild(document.createTextNode(teksti));
    if (vaihe > 1) {
      /* Tyhja paikka on ALLEVIIVAUS, ei laatikko eika symbolimerkki:
         tyylisaanto 3 kieltaa valmiit symbolit, ja piirretty laatikko
         olisi koodilla piirrettya grafiikkaa (P47). Tama on typografiaa
         kuten aukko tehtavamonisteessa. */
      var aukko = e('span', 'imurit__aukko', vastaus === null ? '' : String(vastaus));
      if (vastaus !== null) aukko.classList.add('imurit__aukko--tayttyi');
      laskurivi.appendChild(aukko);
    }
  }

  /* ⚠️ TEKSTI TULEE TASTA, EI KAHDESTA PAIKASTA. Sama lause on myos
     aanitiedoston sisalto (P62 kohta 8), joten se saa olla vain yhdessa
     paikassa — muuten aani ja ruutu alkavat kertoa eri asiaa. */
  var OHJEET = [
    'Toinen apina imee kolme tomaattia. Siirrä ne keltaiseen säiliöön.',
    'Kolmas apina imee kaksi tomaattia. Siirrä ne siniseen säiliöön.',
    'Ensimmäinen apina vilkaisee säiliöönsä. Montako tomaattia sinne jäi?'
  ];
  /* ⚠️ «Laske viela», EI «imi vain kolme» (P66 kohta 3). Nama lauseet
     EIVAT ole aanitettyja (kohta 8), ja ne nakyvat vain tekstina.
     ⛔ Ei punaista, ei «vaarin»: lapsi ei tehnyt virhetta vaan on kesken.
     Tomaatit jaavat paikoilleen. */
  var VIELA = [
    'Toinen apina imi kolme. Laske vielä.',
    'Kolmas apina imi kaksi. Laske vielä.'
  ];

  function ohje() {
    kerro(palaute, OHJEET[vaihe]);
    /* Aani soi vaiheen alussa, kun aani on paalla. Puuttuva tiedosto on
       hiljaisuus: tehtava toimii ennen kuin Marko on aanittanyt ne. */
    if (apu.soitaOhje) apu.soitaOhje('tehtava-06-' + (vaihe + 1));
  }

  function siirra(t, mihin) {
    t.sailio = mihin;
    lasit[mihin].appendChild(t.nappi);
    t.nappi.setAttribute('aria-label', 'Tomaatti ' + LASIT[mihin].sisalla);
    paivitaNapit();
  }

  /* ⚠️ VAIN HYVAKSYTTY SAILIO JAATYY (P66 kohta 2 ja 3). Eilinen saanto
     oli `t.sailio !== 0` eli «vain punaisesta saa poimia», ja se esti
     myos takaisin siirron — jonka P66 nimenomaan vaatii. Nyt kielto on
     kapeampi ja sidottu HYVAKSYNTAAN: kun apina on kerran vahvistanut
     saalinsa, se ei enaa muutu.
     📐 Alkuperainen syy saantoon jaa voimaan toista kautta: `yrita`
     paastaa tomaatin vain punaisen ja VUOROSSA OLEVAN sailion valilla,
     joten keltaisesta ei voi hypata siniseen. Se oli 4.12. mitattu vika
     (punaiseen jai 5 eika 3, ja tehtava hyvaksyi sen). */
  function paivitaNapit() {
    tomaatit.forEach(function (t) {
      var jaassa = t.sailio > 0 && hyvaksytty[t.sailio - 1];
      t.nappi.disabled = vaihe > 1 || jaassa;
    });
  }

  /* ⚠️ TORJUTTU TOMAATTI LIUKUU TAKAISIN JA SANOO MIKSI. ⛔ Ei moitetta
     eika punaista: lapsi ei tehnyt virhetta vaan ehti edelle. */
  function torju(t, viesti) {
    t.nappi.classList.remove('tomaatti--takaisin');
    void t.nappi.offsetWidth;
    t.nappi.classList.add('tomaatti--takaisin');
    kerro(palaute, viesti);
  }

  /* Siirtoyritys: tomaatti `t` sailioon `mihin`. Palauttaa onnistuiko.

     ⚠️ EI KIINTIOTA (P66 kohta 2, Marko: «ei automaattista rajaa»).
     Lapsi saa siirtaa keltaiseen niin monta kuin haluaa, ja «Valmis»
     kertoo osuiko. Vanha versio otti automaattisesti kolme ja vaihtoi
     vaihetta itse — Marko puhelimella: «siirtaminen on putkimaista».
     ⛔ Ala palauta `maaraSailiossa(mihin) >= IMUT[...]` -ehtoa eika
     TAYNNA-lauseita: ne tekivat laskemisesta koneen tyon. */
  function yrita(t, mihin) {
    if (vaihe > 1) return false;                 // vastausvaihe: ei siirtoja
    if (mihin < 0 || mihin > 2) return false;
    if (t.sailio === mihin) return false;        // jo perilla
    if (t.sailio > 0 && hyvaksytty[t.sailio - 1]) return false;   // jaassa
    if (mihin > 0 && hyvaksytty[mihin - 1]) return false;
    if (mihin === 0) { siirra(t, 0); return true; }     // takaisin punaiseen
    if (mihin !== kohde()) {                     // oikea sailio, vaara vuoro
      torju(t, OHJEET[vaihe]);
      return false;
    }
    /* ⚠️ TASSA OLI `if (t.sailio !== 0) return false;` («vain punaisesta
       eteenpain»), ja se poistettiin 4.12.2026 KUOLLEENA KOODINA.
       📐 Mutaatiokoe todisti sen: rivin poistaminen ei muuttanut yhtaan
       vaitetta, koska tilaa, jossa se laukeaisi, ei ole olemassa —
       sailioon 1 paasee vain vaiheessa 0, ja vaiheessa 1 se on jo
       hyvaksytty eli jaassa (`jaassa`-ehto ylempana).
       📐 Ja alkuperainen vika (4.12.: keltaisesta sai hypata siniseen,
       jolloin punaiseen jai 5 eika 3) on yha estetty — sen vartija on
       HYVAKSYNNAN jaadytys, jonka mutaatio «luukun 6 hyvaksytty sailio
       sulaa taas» todistaa. ⛔ Ala palauta rivia: vartija jota ei voi
       todistaa ei ole vartija, ja tama olisi toinen lukko samalle ovelle
       (sama vika kuin luukun 8 `clearTimeout`issa). */
    siirra(t, mihin);
    return true;
  }

  /* ⚠️ VALMIS ON LAPSEN PAATOS, EI KONEEN (P66 kohta 3). Tassa on koko
     tehtavan idea: kone ei enaa laske puolesta, vaan lapsi sanoo milloin
     han on valmis — ja vasta silloin lasku saa seuraavan osansa. */
  var valmisNappi = e('button', 'nappi imurit__valmis', 'Valmis');
  valmisNappi.type = 'button';
  valmisNappi.addEventListener('click', function () {
    if (vaihe > 1) return;
    var k = kohde();
    if (maaraSailiossa(k) !== IMUT[vaihe]) { kerro(palaute, VIELA[vaihe]); return; }
    hyvaksytty[vaihe] = true;
    paivitaNapit();
    seuraavaVaihe();
  });
  paikka.appendChild(valmisNappi);

  function seuraavaVaihe() {
    vaihe++;
    piirraLasku();
    if (vaihe <= 1) { ohje(); return; }
    /* Vaihe 3: tomaatit jaavat NAKYVIIN, jotta lapsi voi laskea ne.
       ⛔ Ala sulje saliota: se oli juuri se kohta, jossa vanha tehtava
       pyysi muistamaan sen minka se oli piilottanut. */
    paataVeto();
    paivitaNapit();                      // vaihe > 1: kaikki pois kaytosta
    valmisNappi.style.display = 'none';
    ohje();
    valinnat.style.display = '';
    vieritaNakyviin(valinnat, 'nearest');
  }

  /* ---- raahaus ja napautus ----
     ⚠️ VETO ALKAA HETI KOSKETUKSESTA (P75 kohta 1, 7.12.2026). Tassa luki
     «PITOVIIVE EIKA touch-action:none», ja se kumottiin samasta syysta kuin
     luukussa 7: lapsi liu'uttaa heti, ja pitoviive teki liu'uttamisesta
     sivun vierityksen. Tomaatit eivat ole vierivassa rivissa (`.imurit__lasi`
     on `position:absolute` ilman omaa vieritysta), joten `touch-action: none`
     ei vie vierityssuuntaa kenellekaan.
     ⚠️ EIKA TAMA OLE ENAA «SAMA KUVIO KUIN LUUKUSSA 4»: siella rivi vierii
     itse, joten siella on akselilukitus eika suora aloitus. */
  var KYNNYS = 6;
  var veto = null, vedettiin = 0;

  function paataVeto() {
    if (!veto) return;
    if (veto.haamu && veto.haamu.parentNode) {
      veto.haamu.parentNode.removeChild(veto.haamu);
    }
    if (veto.t) veto.t.nappi.classList.remove('tomaatti--vedossa');
    veto = null;
  }

  function aloitaVeto() {
    if (!veto || veto.alkoi) return;
    veto.alkoi = true;
    veto.t.nappi.classList.add('tomaatti--vedossa');
    var haamu = e('div', 'tomaatti-haamu');
    haamu.appendChild(tomaattiKuva());
    document.body.appendChild(haamu);
    veto.haamu = haamu;
    haamu.style.left = veto.x + 'px';
    haamu.style.top = veto.y + 'px';
  }

  kehys.addEventListener('touchmove', function (ev) {
    if (veto && veto.alkoi) ev.preventDefault();
  }, { passive: false });

  function tomaattiKuva() {
    var i = document.createElement('img');
    i.src = 'kuvat/' + (o.tomaattikuva || 'tomaatti.webp');
    i.alt = '';
    return i;
  }

  function kytke(t) {
    var n = t.nappi;
    n.addEventListener('pointerdown', function (ev) {
      if (n.disabled) return;
      if (veto) paataVeto();
      veto = { t: t, x: ev.clientX, y: ev.clientY,
               alkuX: ev.clientX, alkuY: ev.clientY, alkoi: false };
      try { n.setPointerCapture(ev.pointerId); } catch (x) {}
    });
    n.addEventListener('pointermove', function (ev) {
      if (!veto) return;
      veto.x = ev.clientX; veto.y = ev.clientY;
      if (!veto.alkoi) {
        var matka = Math.abs(ev.clientX - veto.alkuX)
                  + Math.abs(ev.clientY - veto.alkuY);
        if (matka > KYNNYS) aloitaVeto();     // sormi ja hiiri samalla ehdolla
        else return;
      }
      veto.haamu.style.left = veto.x + 'px';
      veto.haamu.style.top = veto.y + 'px';
    });
    n.addEventListener('pointerup', function (ev) {
      if (!veto) return;
      var oliVeto = veto.alkoi, x = ev.clientX, y = ev.clientY, oma = veto.t;
      paataVeto();                       // haamu pois ENNEN osumatestia
      if (!oliVeto) return;
      vedettiin = Date.now();
      var alla = document.elementFromPoint(x, y);
      var lasi = alla ? alla.closest('.imurit__lasi') : null;
      if (!lasi) return;                 // ei moitetta: tomaatti jaa paikalleen
      yrita(oma, lasit.indexOf(lasi));
    });
    n.addEventListener('pointercancel', paataVeto);
    /* ⚠️ NAPAUTUS JAA RAAHAUKSEN RINNALLE (Marko 30.11.2026). Se on ainoa
       reitti nappaimistolla ja ruudunlukijalla.
       ⚠️ JA NAPAUTUS ON NYT KAKSISUUNTAINEN (P66 kohta 2): punaisessa
       oleva menee vuorossa olevaan sailioon, sailiossa oleva palaa
       punaiseen. Marko: «tomaatteja ei saa takaisin». */
    n.addEventListener('click', function () {
      if (Date.now() - vedettiin < 400) return;
      if (n.disabled) return;
      yrita(t, t.sailio === 0 ? kohde() : 0);
    });
  }

  /* ---- alkutila: 8 tomaattia punaisessa, kaksi neljan rivia ---- */
  for (var i = 0; i < ALKU; i++) {
    var n = e('button', 'tomaatti');
    n.type = 'button';
    n.appendChild(tomaattiKuva());
    var t = { nappi: n, sailio: 0 };
    tomaatit.push(t);
    lasit[0].appendChild(n);
    n.setAttribute('aria-label', 'Tomaatti punaisessa säiliössä');
    kytke(t);
  }
  lasit[0].setAttribute('role', 'group');
  lasit[0].setAttribute('aria-label', ALKU + ' tomaattia punaisessa säiliössä');

  o.valinnat.forEach(function (luku) {
    var vn = e('button', 'valinta', String(luku));
    vn.type = 'button';
    vn.addEventListener('click', function () {
      Array.prototype.slice.call(valinnat.children).forEach(function (x) {
        x.classList.remove('valinta--valittu');
      });
      vn.classList.add('valinta--valittu');
      valinnat.style.display = 'none';
      /* ⚠️ VALITTU LUKU MENEE LASKURIVIIN (P66 kohta 4). Ilman tata
         vastaaminen jaa irralliseksi juuri siita syysta, jonka Marko
         nimesi: lapsi ei nae mihin hanen lukunsa meni. */
      vastaus = luku;
      piirraLasku();
      // Ei arviota: tarinan oma vastaus tulee seuraavassa osassa.
      kerro(palaute, 'Katsotaan, mitä apina sanoo.', true);
      lopeta(paikka, function () { valmis('Vastasit ' + luku + '.'); });
    });
    valinnat.appendChild(vn);
  });
  paikka.appendChild(valinnat);

  piirraLasku();
  ohje();
};

/* ---------------------------------------------- 7 · puuttuvat päivät */
TEHTAVAT.paivat = function (paikka, o, luukku, valmis, apu) {
  var palaute = palauteKentta(paikka);

  /* ⚠️ VAAKAREPEAMA, PUOLIKKAAT PAALLEKKAIN (P53, Marko 3.12.2026).
     Taskun puolikkaassa on maanantai–keskiviikko ja lautasen alla
     torstai–sunnuntai.

     ⚠️ RIVIEN PAIKAT TULEVAT KOORDINAATTORILTA, EIVAT MITTAUKSESTANI.
     Ne on luettu lahdekuvasta (`door_07_lista_kaksi_palaa.png`) ja ne ovat
     osuus PALAN OMASTA korkeudesta — eri palalle eri luvut, koska palat
     ovat eri korkuisia (700 x 451 ja 700 x 556). ⛔ Ala yhdenmukaista
     naita: samannakoinen luku eri palassa tarkoittaa eri kohtaa.

     ⛔ Ei peilausta, ei rinnakkain asettelua. Palojen on oltava samassa
     x-kohdassa ja samanlevyisia, tai repeamat eivat kohtaa. */
  var YLA_KUVA = 'kuvat/' + (/\.webp$/.test(o.paperiYlakuva || '')
                             ? o.paperiYlakuva : 'luukku-07-paperi-yla.webp');
  var ALA_KUVA = 'kuvat/' + (/\.webp$/.test(o.paperiAlakuva || '')
                             ? o.paperiAlakuva : 'luukku-07-paperi-ala.webp');
  var LAATIKKO_KUVA = 'kuvat/' + (/\.webp$/.test(o.laatikkokuva || '')
                             ? o.laatikkokuva : 'luukku-07-laatikko.webp');
  var LAUTAS_KUVA = 'kuvat/' + (/\.webp$/.test(o.lautaskuva || '')
                             ? o.lautaskuva : 'luukku-07-lautanen.webp');
  var YLA_RIVIT = [17, 48, 80];
  var ALA_RIVIT = [14, 39, 61, 85];
  /* Lukusana vain kuittaukseen («Paperista puuttui neljä päivää»). ⛔ Ei
     omaa laskuvaihetta eika `tehtava-07-luku-*`-aania (Marko 14.11.). */
  var LUKUSANAT = ['yksi', 'kaksi', 'kolme', 'neljä',
                   'viisi', 'kuusi', 'seitsemän'];

  /* ⚠️ OHJE TULEE TASTA, EI KAHDESTA PAIKASTA. Sama lause on myos
     aanitiedoston sisalto (P64 kohta 7). */
  var OHJEET = [
    'Viikossa on seitsemän päivää. Montako päivää puuttuu?',
    'Paperin toinen puolikas on jossain Basson lähellä. Etsi se!',
    /* ⚠️ «Liitä paperin palat yhteen», EI «vie puolikas ylapalan alle»
       (Marko 14.11.: «ylapala» ei ole lapsen sana). */
    'Liitä paperin palat yhteen.'
    /* ⛔ EI NELJATTA VAIHETTA (P74 kohta 3, Marko 7.12.: «Kysytäänkö luukun
       aikana siis samaa asiaa kaksi kertaa?»). Sama kysymys esitettiin
       vaiheessa 1 ja uudelleen lopussa; nyt lapsi vastaa KERRAN ja paperi
       testaa vastauksen. `aanet/luukku-07/tehtava-07-4.m4a` jaa repoon
       muttei soi: `ohje()` johtaa aanen nimen vaiheesta, joten neljannen
       ohjeen poisto riittaa — ⛔ ala lisaa tahan riviin uutta kysymysta. */
  ];

  var puuttuvat = o.kaikki.slice(o.nakyvat.length);
  var vaihe = 0;
  var vastaus = null;                    // lapsen oma luku, vaiheesta 1

  function ohje() {
    kerro(palaute, OHJEET[vaihe]);
    if (apu.soitaOhje) apu.soitaOhje('tehtava-07-' + (vaihe + 1));
  }

  function rivinPaikka(rivit, i, n) {
    if (n <= rivit.length) return rivit[i];
    /* Jos nimia on enemman kuin rivija, ne jaetaan tasavalein aarimmaisten
       rivien valiin: silloin ne eivat ole viivoilla, mutta pysyvat palalla
       eivatka valu reunan yli. */
    var a = rivit[0], b = rivit[rivit.length - 1];
    return a + (b - a) * i / (n - 1);
  }

  function pala(nimet, kuva, rivit, luokka) {
    var el = e('div', 'paperi__arkki paperi__arkki--' + luokka);
    var pinta = e('div', 'paperi__pinta');
    pinta.style.backgroundImage = 'url("' + kuva + '")';
    el.appendChild(pinta);
    nimet.forEach(function (nimi, i) {
      var r = e('span', 'paperi__rivi', nimi);
      r.style.top = rivinPaikka(rivit, i, nimet.length) + '%';
      el.appendChild(r);
    });
    return el;
  }

  /* ⚠️ `sailyta`: YHDISTETTY PAPERI JAA NAKYVIIN KUITTAUKSEEN (P77 kohta 1,
     Marko 7.12.: «tama tuli nyt tosi nopeasti sen kuvan paalle, jossa
     siivouslista on yhdistetty. Eli ei todellakaan pysy lapsi perassa.»).
     Syy on P74:n oma: lapsen luku on hypoteesi ja PAPERI TESTAA SEN, joten
     paperi on se tulos jota lapsen pitaa ehtia katsoa — eniten silloin kun
     han vastasi vaarin. ⛔ Ala poista tata luokkaa: `tiivistaVuoro`
     tyhjentaa kortin (`kaari.innerHTML = ''`), ja ilman luokkaa paperi
     katoaa 1 200 ms kuluttua liittymisesta. Vartija: joulukoe
     «luukku 7: yhdistetty paperi jaa nakyviin kuittauksen jalkeen». */
  var paperi = e('div', 'paperi sailyta');
  paperi.appendChild(pala(o.nakyvat, YLA_KUVA, YLA_RIVIT, 'yla'));
  paikka.appendChild(paperi);

  /* ---- vaihe 1: lapsen vastaus, ja se kysytaan VAIN TASSA ----
     ⚠️ YKSI VALINTARIVI KOKO LUUKUSSA (P74 kohta 5). Rivi palasi ennen
     nakyviin palojen liityttya, ja silloin luukku kysyi saman asian
     kahdesti. */
  var valinnat = e('div', 'valinnat');
  o.valinnat.forEach(function (luku) {
    var n = e('button', 'valinta', String(luku));
    n.type = 'button';
    n.addEventListener('click', function () {
      if (vaihe !== 0) return;
      Array.prototype.slice.call(valinnat.children).forEach(function (x) {
        x.classList.remove('valinta--valittu');
      });
      n.classList.add('valinta--valittu');
      vastaus = luku;
      /* ⛔ EI «oikein» EIKA «vaarin» (P64 kohta 2), JA ⛔ EI SANAA
         «ARVATA» MISSAAN MUODOSSA (P74 kohta 4, Marko 7.12.: «ei puhuta
         arvaamisesta… Se on tavallaan hypoteesi, jota sitten lahdetaan
         testaamaan.»). Lapsen luku on hypoteesi, ja paperi testaa sen. */
      kerro(palaute, 'Vastasit ' + luku + '. Tarkistetaan!');
      valinnat.style.display = 'none';
      vaihe = 1;
      setTimeout(function () {
        laatikko.style.display = '';
        vieritaNakyviin(laatikko, 'nearest');
        ohje();
        odotaLoytoa();
      }, 900);
    });
    valinnat.appendChild(n);
  });
  paikka.appendChild(valinnat);

  /* ---- vaihe 2: etsiminen laatikon kannelta ----
     ⚠️ KANNELLA ON KAKSI ESINETTA, JA JARJESTYS ON SE TEHTAVA: alapala on
     kannella ja lautanen sen paalla niin, etta revitty kulma pilkistaa.
     ⛔ Ei `etsintaKuva`a (vieritettava valokuva): P64 kohta 6 poisti sen
     taalta, koska etsiminen on nyt yksi esine eika neulan haku. */
  var laatikko = e('div', 'laatikko');
  laatikko.style.display = 'none';
  var lkuva = document.createElement('img');
  lkuva.className = 'laatikko__kuva';
  lkuva.src = LAATIKKO_KUVA;
  lkuva.alt = 'Basson puulaatikon kansi jäisessä pizzatehtaassa.';
  laatikko.appendChild(lkuva);

  /* Alapala kannella: rivit ovat ALUKSI TYHJAT (kohta 5). */
  var alapala = e('button', 'laatikko__paperi');
  alapala.type = 'button';
  alapala.setAttribute('aria-label', 'Paperin toinen puolikas');
  var apinta = e('div', 'paperi__pinta');
  apinta.style.backgroundImage = 'url("' + ALA_KUVA + '")';
  alapala.appendChild(apinta);
  laatikko.appendChild(alapala);

  var lautanen = e('button', 'laatikko__lautanen');
  lautanen.type = 'button';
  lautanen.setAttribute('aria-label', 'Lautanen ja puoliksi syöty pizzapala');
  var laut = document.createElement('img');
  laut.src = LAUTAS_KUVA;
  laut.alt = '';
  lautanen.appendChild(laut);
  laatikko.appendChild(lautanen);
  paikka.appendChild(laatikko);

  /* ⚠️ HEILAHDUS VASTA 10 SEKUNNIN KULUTTUA, JA KERRAN (kohta 6).
     ⛔ Ei nuolia eika renkaita: ne kertoisivat vastauksen heti. */
  var heilautettu = false, odotus = null;
  function odotaLoytoa() {
    if (odotus) clearTimeout(odotus);
    odotus = setTimeout(function () {
      if (vaihe !== 1 || heilautettu) return;
      heilautettu = true;
      lautanen.classList.add('laatikko__lautanen--heilahdus');
    }, 10000);
  }

  /* ⚠️ VETO JA NAPAUTUS MOLEMMAT (Marko 30.11.2026: «molempi parempi»).
     Tama on eri sopimus kuin luukun 6 raahaus: siella tomaatti PUDOTETAAN
     kohteeseen, tassa esineella on vain yksi tekeminen. Siksi oma, pienempi
     apuri — ⛔ ala yhdista luukun 6 vetoon, jonka haamu ja osumatesti
     ratkaisevat eri kysymyksen.
     ⚠️ VETO ALKAA HETI KOSKETUKSESTA, EI PIDON JALKEEN (P75 kohta 1,
     7.12.2026). Tassa luki «PITOVIIVE EIKA touch-action:none: sivu saa
     vieria sormella» (P60 kohta 4), ja se **kumottiin**: pitoviive oli
     180 ms, ja jos sormi liikkui yli 6 px sita ennen, veto peruttiin ja
     selain vieritti sivua. 📐 Lapsi liu'uttaa heti, joten mitaan ei
     tapahtunut — testaaja 7.12.: «Kesti hiukan, miten ymmarran yhdistaa
     paperit», ja Marko: lapsi «koitti liu'uttaa». Hiirella veto alkoi heti,
     joten vika ei nakynyt tietokoneella eika testiselaimessa.
     ⚠️ JA SIKSI `touch-action: none` NAILLE KAHDELLE ESINEELLE
     (`kalenteri.css`): ne eivat ole vierivassa rivissa, ja sivua voi
     vierittaa muualta. ⛔ Ala palauta pitoa talle esineelle: sivun
     vieritys ei ole sen varassa.
     ⚠️ Kynnys 6 px jaa: se erottaa napautuksen vedosta, eika se ole pito.
     Napautus toimii kuten ennen (`click`-haara alla). */
  var KYNNYS = 6;
  function vedaTaiNapauta(el, teko) {
    var v = null, vedettiin = 0;
    function lopeta() {
      if (!v) return;
      el.classList.remove('vedossa');
      el.style.transform = '';
      v = null;
    }
    el.addEventListener('pointerdown', function (ev) {
      if (el.disabled) return;
      v = { x: ev.clientX, y: ev.clientY, alkoi: false };
      try { el.setPointerCapture(ev.pointerId); } catch (x) {}
    });
    el.addEventListener('pointermove', function (ev) {
      if (!v) return;
      var dx = ev.clientX - v.x, dy = ev.clientY - v.y;
      var matka = Math.abs(dx) + Math.abs(dy);
      /* ⚠️ SAMA EHTO SORMELLE JA HIIRELLE (P75): liike aloittaa vedon,
         kumpi tahansa osoitin on kyseessa. */
      if (!v.alkoi) {
        if (matka > KYNNYS) { v.alkoi = true; el.classList.add('vedossa'); }
        else return;
      }
      el.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
    });
    el.addEventListener('pointerup', function (ev) {
      if (!v) return;
      var oliVeto = v.alkoi;
      var matka = Math.abs(ev.clientX - v.x) + Math.abs(ev.clientY - v.y);
      lopeta();
      if (!oliVeto) return;
      /* ⚠️ VETOSALPA VAIN SILLOIN KUN VETO OIKEASTI TEKI JOTAIN.
         📐 Mitattu 6.12.2026: `vedettiin` asetettiin AINA kun pito oli
         ylittynyt, myos silloin kun sormi ei liikkunut (`matka <= 24`).
         Silloin pitkahko painallus osui kahden tuolin valiin: liian pitka
         napautukseksi (`click` torjuttiin 400 ms:n salvalla) ja liian lyhyt
         vedoksi — eli **mitaan ei tapahtunut**. Juuri se oire josta Marko
         on kirjoittanut moneen kertaan: «nappi ei tee mitaan».
         ⛔ Ala palauta salpaa talle riville: luukun 7 sopimus on «molempi
         parempi» (Marko 30.11.), eika kumpikaan tapa saa kadota siihen
         etta lapsi piti sormea hetken paikallaan.
         ⚠️ JA ALA YHDENMUKAISTA TATA LUUKKUJEN 5-6 VETOON, vaikka rivi
         nayttaa samalta. Siella salpa on OIKEIN: tomaatti pudotetaan
         kohteeseen, ja ohi pudottaminen on lapsen peruutus («pala vain
         palaa riviin»). Jos salpa poistettaisiin sielta, peruutettu veto
         siirtaisi tomaatin silti napautuksena — eli peruuttaminen
         katoaisi. Tassa esineella on vain yksi tekeminen, joten
         peruutusta ei ole olemassa. Sama rivi, eri sopimus. */
      if (matka > 24) { vedettiin = Date.now(); teko(); }
    });
    el.addEventListener('pointercancel', lopeta);
    el.addEventListener('click', function () {
      if (Date.now() - vedettiin < 400) return;
      if (el.disabled) return;
      teko();
    });
  }

  function siirraLautanen() {
    if (vaihe !== 1) return;
    vaihe = 2;
    if (odotus) clearTimeout(odotus);
    lautanen.disabled = true;
    lautanen.classList.remove('laatikko__lautanen--heilahdus');
    lautanen.classList.add('laatikko__lautanen--sivuun');
    alapala.classList.add('laatikko__paperi--esilla');
    ohje();
  }
  vedaTaiNapauta(lautanen, siirraLautanen);

  /* ---- vaihe 3: palat yhteen, ja paivat tulevat niiden mukana ----
     ⚠️ EI ERILLISTA LASKUVAIHETTA (Marko 14.11.2026: turha). Ensimmainen
     versioni rakensi sen — rivit tyhjina ja «Laske seuraava paiva» -nappi —
     ja se oli P64:n vanhan sanamuodon mukainen. Paivat nakyvat nyt heti
     kun palat kohtaavat, kuten P53:ssa, ja lapsi nakee itse montako
     puuttui. */
  function liitaPalat() {
    if (vaihe !== 2) return;
    vaihe = 3;
    alapala.disabled = true;
    laatikko.classList.add('laatikko--pois');
    /* Ylapala jaa paikalleen eika sita piirreta uudelleen — muuten
       maanantai–keskiviikko valahtaisi hetkeksi pois juuri silla hetkella,
       kun lapsen pitaisi nahda palojen kohtaavan. */
    var ala = pala(puuttuvat, ALA_KUVA, ALA_RIVIT, 'ala');
    paperi.appendChild(ala);
    setTimeout(function () { laatikko.remove(); }, 500);
    vieritaNakyviin(paperi, 'nearest');
    /* ⛔ EI `true` (hahmon repliikki): se paatyy vuoron tiivistykseen, ja
       talla rivilla tehtava VIELA JATKUU loppukysymyksella. Kavely huusi
       siita heti: «hahmon vastaus katosi tiivistykseen». */
    kerro(palaute, 'Palat sopivat yhteen.');
    /* ⚠️ TEHTAVA PAATTYY TAHAN (P74 kohta 3). Kuittaus kertoo lapsen oman
       vastauksen ja sen minka paperi nyttemmin nayttaa — ⛔ ei
       oikein/vaarin-arviota, eika valintarivin paluuta. Viive on
       lukuaikaa: «Palat sopivat yhteen» ehtii nakyviin ennen kuittausta,
       joka paattaa vuoron. */
    lopeta(paikka, function () {
      valmis('Vastasit ' + vastaus + '. Paperista puuttui '
             + LUKUSANAT[puuttuvat.length - 1] + ' päivää.');
    });
  }
  vedaTaiNapauta(alapala, liitaPalat);

  ohje();
};

/* ---------------------------------------------- 8 · jaa pala kahtia */
/* ⚠️ KOKONAISUUS SÄILYY, KAKSI SAA OSANSA. Luukun 8 matemaattinen ydin ei
   ole «mikä on puolet» vaan se, että sama pala riittää kahdelle. Siksi
   lapsi LEIKKAA itse: valmiiksi pilkottu pala tekisi tehtävästä palojen
   siirtelyä, ja se on luukun 15 tehtävä.

   ⚠️ RAAHAUS JA NAPAUTUS MOLEMMAT (Marko 30.11.2026: «pidä se
   raahausmahdollisuuskin mukana, koska se on usein se intuitiivisin.
   Eli molempi parempi. Tämä koskee kaikkia pelejä.»). Kolme tapaa:
   raahaa viivaa · napauta kohtaa palassa · nuolinäppäimet. Yksikään ei
   ole ainoa reitti, eikä mikään niistä vaadi tarkkuutta jota lapsen
   sormi ei anna.

   ⛔ EI VIHJETTÄ ENNEN LEIKKAUSTA. Kalenteri ei kerro «nyt on tasan» —
   se olisi vastaus. Lapsi leikkaa ja näkee tuloksen.

   ⚠️ JA TEHTÄVÄ ON HILJAA LOPUKSI: tarina sanoo heti perään «lamppu
   välähti kultaisena». Sama lause kahdesti näyttää virheeltä (A4). */
/* ⚠️ TÄMÄ SVG-PALA ON HAHMOTELMA, EI LOPULLINEN KUVA. Marko 30.11.2026:
   «kaikki piirtäminen ulkoistetaan ChatGPT:lle … voit hahmotella, mutta
   kaikki lopulliset piirrettävät asiat tulee ChatGPT:ltä.» Tilaus ja sen
   kolme geometrista ehtoa: `sisalto/tarina/19_Kuvatilaukset_luukku8_Codelta.md`.
   Kuvan vaihtaminen ei vaadi muuta kuin tiedoston: leikkausviiva, kahva ja
   palojen jako lasketaan erikseen kuvan päälle. */
/* ⚠️ GEOMETRIA ON MITATTU KUVASTA, EI VALITTU (P47, 3.12.2026).
   `door_08_pala.png` (1024 x 1024) luettiin alfakanavasta: kiilan reunat
   sovitettiin pienimman nelionsumman suoriksi riveilla 440-900, kolmella eri
   ikkunalla, ja karki on niiden leikkauspiste.

     karki        (488,5 px, 952,0 px) = viewBox (47,71 · 92,97)
     aukeama      62,8° · 63,3° · 62,4°  ->  63° (puolikulma 31,5°)
     suurin sade  922 px = 90,1 viewBox-yksikkoa (kuoren laki)

   Vanhat luvut olivat 76° ja karki (50 · 97) — ne oli valittu koodilla
   piirretylle kiilalle, eivatka ne osu tahan kuvaan. Jos kuva vaihtuu,
   mittaa uudelleen: suora sovitus ei ole arvaus, mutta se koskee vain
   sita kuvaa josta se on tehty. */
var JAKO_KUVA_OLETUS = 'luukku-08-pala.webp';
/* ⚠️ TASAN EI OLE KULMIEN KESKIKOHTA VAAN PINTA-ALAN PUOLITTAJA
   (P77 kohta 1, Marko 7.12.2026: «Tasaisuus mitataan siitä, miltä palat
   näyttävät»). 📐 Mitattu `luukku-08-pala.webp`:n alfakanavasta (560 x 560,
   `dwebp -pam`, alfa > 128, vain kiilan [ALKU, LOPPU] sisällä olevat
   130 446 pikseliä — loput 4 146 jäävät kumman tahansa lautasen
   ulkopuolelle):

     pinta-alan puolittava kulma   -88,77°  = osuus 0,5196
     kulmien keskikohta            -90,00°  jakaa 48,0 / 52,0 %
     napautus näkyvän keskiviivan
       kohdalle 55 %:n korkeudelta -86,77°  jakaa 53,4 / 46,6 %

   Syy eroon: kärki (47,71 · 92,97) ei ole näkyvän palan keskiviivalla
   (49,91 %), joten kärjestä pystysuoraan kulkeva leikkaus ei puolita
   sitä mitä lapsi katsoo. Ennen tätä hyväksyntä laskettiin osuudesta 0,5,
   ja palan keskelle napautettu viiva (osuus 0,556) HYLÄTTIIN.
   ⛔ Älä siirrä kärkeä näkyvälle keskiviivalle: kärki on mitattu kuvasta
   ja leikkausviiva lähtee siitä mistä pala kärjistyy. Siirretään se
   kysymys, johon vastataan — ei geometria.
   ⚠️ Luku koskee vain tätä kuvaa. Jos `palakuva` vaihtuu, mittaa uudelleen
   (`tyokalut/jakokoe.py --mittaa`). */
var JAKO_TASAN = 0.5196;
/* Sallittu poikkeama (P77 kohta 1: «noin ±6°»). 📐 Mitattu seuraus: ±6°
   hyväksyy pahimmillaan jaon 40 / 60 %, ±3,5° (vanha) 44 / 56 %. Ja
   mitattu lisäys: kun keskikohta on oikein, näkyvän keskiviivan napautus
   40–60 %:n korkeudelta on vain +1,1…+2,6° puolittajasta, eli se mahtuisi
   myös vanhaan ±3,5°:een. Yksi luku tässä (tai `tehtavat.json`in
   `poikkeama`) riittää tiukentamiseen. */
var JAKO_POIKKEAMA = 0.095;
/* Tuomio omana funktiona, jotta se on mitattavissa ilman selainta ja
   ilman napautusten geometriaa (`TEHTAVAT.jakoTasan`). */
function jakoTasan(osuus, poikkeama) {
  return Math.abs(osuus - JAKO_TASAN)
         <= (typeof poikkeama === 'number' ? poikkeama : JAKO_POIKKEAMA);
}
TEHTAVAT.jako = function (paikka, o, luukku, valmis, apu) {
  var ALKU = -121.5, LOPPU = -58.5;        // kiilan reunat asteina
  var KARKI_X = 47.71, KARKI_Y = 92.97, SADE = 90.1;
  var LEIKKUUSADE = 160;                   // reilusti kuvan yli: alfa rajaa
  var KUVA = 'kuvat/' + (/\.webp$/.test(o.palakuva || '')
                         ? o.palakuva : JAKO_KUVA_OLETUS);
  var leikkuriN = 0;
  // Aloituskulma EI ole keskellä: muuten tehtävä olisi valmiina.
  var kulma = ALKU + (LOPPU - ALKU) * 0.78;
  var leikattu = false;
  /* Hylätty leikkaus jää näkyviin kunnes lapsi koskee palaan uudelleen. */
  var odottaaKosketusta = false;

  var palaute = palauteKentta(paikka);

  var kehys = e('div', 'jako sailyta');
  var lautaset = e('div', 'jako__lautaset');
  var lava = svg('svg', { viewBox: '0 0 100 100', class: 'jako__pala' });
  lava.setAttribute('role', 'slider');
  lava.setAttribute('tabindex', '0');
  lava.setAttribute('aria-label', 'Leikkauskohta. Vedä, napauta tai käytä nuolinäppäimiä.');
  lava.setAttribute('aria-valuemin', '0');
  lava.setAttribute('aria-valuemax', '100');
  kehys.appendChild(lava);

  function piste(aste, r) {
    var a = aste * Math.PI / 180;
    return [KARKI_X + r * Math.cos(a), KARKI_Y + r * Math.sin(a)];
  }
  function kiilanPolku(a1, a2, r) {
    var p1 = piste(a1, r), p2 = piste(a2, r);
    return 'M' + KARKI_X + ' ' + KARKI_Y + ' L' + p1[0] + ' ' + p1[1]
      + ' A' + r + ' ' + r + ' 0 0 1 ' + p2[0] + ' ' + p2[1] + ' Z';
  }

  /* Pala tai sen puolikas: AINA sama kuva, leikattuna kiilaan.
     ⚠️ Leikkuusade on reilusti kuvan ulkopuolella, joten ulkoreunan muodon
     antaa kuvan oma alfa eika meidan laskemamme kaari — muuten rapea reuna
     tasoittuisi ympyrankaareksi juuri siina kohdassa, jossa lapsi katsoo. */
  function palakuva(a1, a2) {
    var g = svg('g', {});
    var kiila = (a1 === null);
    if (!kiila) {
      var tunnus = 'pl-jako-' + (++leikkuriN);
      var defs = svg('defs', {});
      var leikkuri = svg('clipPath', { id: tunnus });
      leikkuri.appendChild(svg('path', { d: kiilanPolku(a1, a2, LEIKKUUSADE) }));
      defs.appendChild(leikkuri);
      g.appendChild(defs);
    }
    var kuva = svg('image', { x: 0, y: 0, width: 100, height: 100 });
    if (!kiila) kuva.setAttribute('clip-path', 'url(#' + tunnus + ')');
    kuva.setAttribute('href', KUVA);
    kuva.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', KUVA);
    g.appendChild(kuva);
    return g;
  }

  function piirra() {
    lava.innerHTML = '';
    /* ⚠️ PALA ON KUVA, EI PIIRROS (P47 / tyylisaanto 7b). Tassa oli
       3.12.2026 asti koodilla piirretty kiila: kaksi `path`ia taytevarilla
       `#f0c069`, kuoren kaari ja sydamenmuotoinen tomaatti. Kaikki kolme
       ovat `door_08_pala.png`:ssa, ja ne poistettiin koodista — paallekkain
       ne olisivat olleet kaksi eri pizzaa samassa kohdassa.
       ⚠️ Leikkausviiva ja kahva EIVAT ole grafiikkaa vaan lapsen tyokalu
       (liukusaatimen osoitin), joten ne piirretaan yha. */
    lava.appendChild(palakuva(null, null));
    // Leikkausviiva ja sen kahva.
    var lp = piste(kulma, SADE);
    lava.appendChild(svg('line', {
      x1: KARKI_X, y1: KARKI_Y, x2: lp[0], y2: lp[1],
      stroke: '#fff', 'stroke-width': 2.6, 'stroke-dasharray': '5 4',
      'stroke-linecap': 'round', class: 'jako__viiva'
    }));
    var kahva = piste(kulma, SADE - 4);
    lava.appendChild(svg('circle', {
      cx: kahva[0], cy: kahva[1], r: 7, fill: '#fff', stroke: '#c67f31',
      'stroke-width': 2, class: 'jako__kahva'
    }));
    lava.setAttribute('aria-valuenow',
      String(Math.round((kulma - ALKU) / (LOPPU - ALKU) * 100)));
  }

  /* Kulma osoittimen paikasta. ⚠️ Lasketaan SVG:n omissa yksiköissä eikä
     pikseleinä: kuva skaalautuu ruudun mukaan, ja pikselit olisivat eri
     asia joka laitteella. */
  function kulmaOsoittimesta(ev) {
    var r = lava.getBoundingClientRect();
    if (!r.width) return null;
    var x = (ev.clientX - r.left) / r.width * 100;
    var y = (ev.clientY - r.top) / r.height * 100;
    var a = Math.atan2(y - KARKI_Y, x - KARKI_X) * 180 / Math.PI;
    if (a > 0) a -= 360;                 // pidä kulma ylänurkassa
    return Math.max(ALKU + 4, Math.min(LOPPU - 4, a));
  }
  /* ⚠️ HYLKÄYS ODOTTAA LAPSEN SEURAAVAA KOSKETUSTA, EI KELLOA (P77
     kohta 2). Lautaset ovat vuoron ainoa tulos: niistä lapsi vertaa itse,
     ovatko palat yhtä suuret. Ajastin, joka pyyhkii ne 1,5 s:n kuluttua,
     ottaa vertailun pois juuri siltä jolta sitä pyydetään.
     ⛔ Älä palauta ajastinta. */
  function tyhjennaLautaset() {
    if (!odottaaKosketusta) return;
    odottaaKosketusta = false;
    lautaset.classList.remove('jako__lautaset--nakyy');
    lautaset.innerHTML = '';
    /* ⚠️ TYHJÄ EIKÄ `o.ohje`: tämän tehtävän ohje on kalenterin omassa
       `.vuoro__ohje`-rivissä (ks. `kalenteri.js`), joten sen kirjoittaminen
       tähän näyttäisi ohjeen kahdesti. */
    kerro(palaute, '');
  }
  function aseta(ev) {
    if (leikattu) return;
    tyhjennaLautaset();
    var a = kulmaOsoittimesta(ev);
    if (a === null) return;
    kulma = a;
    piirra();
  }

  // 1 · raahaus
  var raahaa = false;
  lava.addEventListener('pointerdown', function (ev) {
    if (leikattu) return;
    raahaa = true;
    if (lava.setPointerCapture) { try { lava.setPointerCapture(ev.pointerId); } catch (x) {} }
    aseta(ev);
    ev.preventDefault();
  });
  lava.addEventListener('pointermove', function (ev) { if (raahaa) aseta(ev); });
  lava.addEventListener('pointerup', function () { raahaa = false; });
  lava.addEventListener('pointercancel', function () { raahaa = false; });
  // 2 · napautus (myös niille selaimille joissa pointer-tapahtumia ei ole)
  lava.addEventListener('click', aseta);
  // 3 · näppäimistö
  lava.addEventListener('keydown', function (ev) {
    if (leikattu) return;
    var askel = (ev.key === 'ArrowLeft' || ev.key === 'ArrowDown') ? -3
              : (ev.key === 'ArrowRight' || ev.key === 'ArrowUp') ? 3 : 0;
    if (!askel) return;
    ev.preventDefault();
    tyhjennaLautaset();
    kulma = Math.max(ALKU + 4, Math.min(LOPPU - 4, kulma + askel));
    piirra();
  });

  kehys.appendChild(lautaset);
  paikka.appendChild(kehys);

  var nappi = e('button', 'nappi', 'Leikkaa');
  nappi.type = 'button';
  nappi.className = 'nappi jako__leikkaa';
  var rivi = e('div', 'vuoro__apu');
  rivi.appendChild(nappi);
  paikka.appendChild(rivi);

  nappi.addEventListener('click', function () {
    if (leikattu) return;
    var osuus = (kulma - ALKU) / (LOPPU - ALKU);
    var tasan = jakoTasan(osuus, o.poikkeama);
    // ⚠️ Lautaset näyttävät TULOKSEN, myös kun se ei ole tasan: lapsi
    //    näkee itse kumpi sai enemmän. Kalenteri ei sano sitä.
    lautaset.innerHTML = '';
    [[ALKU, kulma], [kulma, LOPPU]].forEach(function (pari) {
      var lautanen = e('div', 'jako__lautanen');
      var s = svg('svg', { viewBox: '0 0 100 100' });
      s.appendChild(palakuva(pari[0], pari[1]));
      lautanen.appendChild(s);
      lautaset.appendChild(lautanen);
    });
    lautaset.classList.add('jako__lautaset--nakyy');
    if (!tasan) {
      /* ⚠️ EI OIKEIN/VÄÄRIN-SANAA (P77 kohta 2). Tässä luki «Palat
         lähtivät takaisin.», joka kertoo koneen teon eikä sitä mitä
         lapsen pitäisi katsoa. Kysymys antaa vertailun hänelle.
         📐 Ja ajastin, joka ennen pyyhki lautaset 1,5 s:n kuluttua, on
         poistettu: se vei nähtävän pois ennen kuin ehti nähdä (sama
         vikaluokka kuin 4.12., jolloin se pyyhki ONNISTUNEEN leikkauksen
         puolikkaat). ⛔ Älä palauta ajastinta tähän. */
      kerro(palaute, 'Ovatko palat yhtä suuret?');
      odottaaKosketusta = true;
      return;
    }
    leikattu = true;
    nappi.disabled = true;
    lava.classList.add('jako__pala--leikattu');
    lava.setAttribute('tabindex', '-1');
    // ⚠️ Ei tekstiä: tarina sanoo heti perään mitä tapahtui.
    kerro(palaute, '', true);
    lopeta(paikka, valmis);
  });

  piirra();
};

/* ------------------------------------- 4b · lisätehtävä: kassakaapin lukko */
/* ⚠️ NUPPI ON KUVITUSTA, EI KOODILLA PIIRRETTY (tyylisääntö 7b). Nuppi ja
   avattu kaappi ovat ChatGPT:n kuvia (`luukku-04-nuppi.webp`,
   `luukku-04-auki.webp`); koodi vain kiertää nuppia ja vaihtaa kuvan.

   ⚠️ OSOITINTA EI OLE, EIKÄ SITÄ PIIRRETÄ. Kuvassa on 16 tasavälistä
   lovea, eli nuppi on 22,5 asteen välein itsensä näköinen — kiinteä
   osoitin osoittaisi joka kerta samannäköistä lovea eikä kertoisi mitään.
   Sen sijaan lapsi näkee kaksi asiaa, jotka kumpikin ovat hänen omia:
   nupin liike (hopeapinnan harjaus ja kullan kiillot kiertyvät mukana) ja
   rivi siitä, montako kertaa hän on kääntänyt tähän suuntaan.

   ⚠️ RIVI EI OLE VASTAUS. Se kertoo lapsen oman teon, ei yhdistelmää.
   Yhdistelmä on tarinassa (neljä, kahdeksan, kuusitoista palaa), ja vihje
   kysyy sitä muistiinpanona — ei lukuina.

   ⚠️ EI VIRHEILMOITUSTA. Väärä suunta tai liian monta naksausta palauttaa
   nupin yläasentoon pehmeästi, eikä mitään sanota. Se on tämän tehtävän
   ainoa kieltäytyminen, ja siksi ainoa paikka, jossa «väärin» voisi
   livahtaa tekstiin. */
TEHTAVAT.lukko = function (paikka, o, luukku, valmis, apu) {
  var LOVIA = o.lovia || 16;
  var ASKEL = 360 / LOVIA;
  var sarja = o.yhdistelma || [];
  var vaihe = 0, suunta = null, naksauksia = 0, kulma = 0, auki = false;

  var palaute = palauteKentta(paikka);

  var kehys = e('div', 'lukko');
  var nuppi = e('img', 'lukko__nuppi');
  nuppi.src = 'kuvat/' + o.nuppikuva;
  nuppi.alt = '';
  nuppi.draggable = false;
  kehys.appendChild(nuppi);
  paikka.appendChild(kehys);

  var laskuri = e('p', 'lukko__laskuri');
  laskuri.setAttribute('role', 'status');
  paikka.appendChild(laskuri);

  /* Nuolinappi on tyylisääntöjen tyyppi 4: pyöreä kuvakenappi, teksti vain
     aria-labelissa. Kuvake on sama kahden viivan nuoli kuin avattavissa
     osioissa (P42), vain käännettynä — ei uutta kuvaketta. */
  function nuoliNappi(d, nimi) {
    var n = e('button', 'saadin lukko__nuoli lukko__nuoli--' + d);
    n.type = 'button';
    n.setAttribute('aria-label', nimi);
    n.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22"'
      + ' aria-hidden="true" focusable="false">'
      + '<path d="M6 9.5l6 6 6-6" fill="none" stroke="currentColor"'
      + ' stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'
      + '</svg>';
    n.addEventListener('click', function () { naksaa(d); });
    return n;
  }
  var nuolet = e('div', 'lukko__nuolet');
  nuolet.appendChild(nuoliNappi('vasen', 'Käännä vasemmalle'));
  nuolet.appendChild(nuoliNappi('oikea', 'Käännä oikealle'));
  paikka.appendChild(nuolet);

  var rivi = e('div', 'vuoro__apu');
  var vihje = e('button', 'nappi nappi--kevyt', 'Vihje');
  vihje.type = 'button';
  vihje.addEventListener('click', function () { kerro(palaute, o.vihje); });
  rivi.appendChild(vihje);
  paikka.appendChild(rivi);

  function piirra() {
    nuppi.style.transform = 'rotate(' + kulma + 'deg)';
    laskuri.textContent = suunta === null ? ''
      : (suunta === 'vasen' ? 'Vasemmalle: ' : 'Oikealle: ') + naksauksia;
    nuppi.setAttribute('aria-valuetext', laskuri.textContent);
  }

  function tasmaa() {
    var v = sarja[vaihe];
    return !!v && v.suunta === suunta && v.naksauksia === naksauksia;
  }

  /* ⚠️ PALAUTUS ON PEHMEÄ JA HILJAINEN. Kulma nollataan, jolloin CSS:n
     siirtymä kelaa nupin takaisin yläasentoon koko matkan — myös silloin
     kun käännöksiä oli kuusitoista. Lapsi näkee, että lukko nollautui. */
  function palauta() {
    vaihe = 0; suunta = null; naksauksia = 0; kulma = 0;
    piirra();
  }

  function avaa() {
    auki = true;
    kehys.classList.add('lukko--auki');
    var kuva = e('img', 'lukko__kaappi');
    kuva.src = 'kuvat/' + o.aukikuva;
    kuva.alt = '';
    kehys.appendChild(kuva);
    (o.auki || []).forEach(function (teksti) {
      var p = e('p', 'lukko__repliikki sailyta', teksti);
      paikka.appendChild(p);
    });
    nuolet.remove();
    vihje.remove();
    laskuri.remove();
    kerro(palaute, '', true);
    /* ⚠️ EI AJASTINTA (P57, Marko 4.12.2026). Tässä luki
       `setTimeout(valmis, 2200)`, ja avattu holvi, pizzamiljonäärin ja
       Basson repliikit katosivat 2,2 sekunnissa — lapsi ehti nähdä oman
       tekonsa tuloksen vilaukselta. Sama sääntö kuin jälkeen-kuvassa
       (E5): lopputulos jää näkyviin, kunnes lapsi itse jatkaa. */
    lopeta(paikka, valmis);
  }

  function naksaa(d) {
    if (auki) return;
    if (suunta !== null && d !== suunta) {
      if (!tasmaa()) return palauta();
      vaihe += 1; suunta = null; naksauksia = 0;
    }
    if (vaihe >= sarja.length || sarja[vaihe].suunta !== d) return palauta();
    suunta = d;
    naksauksia += 1;
    kulma += (d === 'vasen' ? -ASKEL : ASKEL);
    piirra();
    if (naksauksia > sarja[vaihe].naksauksia) return palauta();
    if (vaihe === sarja.length - 1 && naksauksia === sarja[vaihe].naksauksia) avaa();
  }

  /* ⚠️ SORMELLA KÄÄNTÄMINEN ON LISÄ, EI AINOA REITTI (tiedoston sääntö:
     napautus riittää aina). Veto mittaa kulmaa nupin keskipisteen
     ympäri ja laukaisee naksauksen aina kun koko loven verran on
     kierretty — eli sama tapahtuma kuin nuolinapista. */
  var vetoKulma = null, kertyma = 0;
  function kulmaPisteesta(ev) {
    var r = nuppi.getBoundingClientRect();
    return Math.atan2(ev.clientY - (r.top + r.height / 2),
                      ev.clientX - (r.left + r.width / 2)) * 180 / Math.PI;
  }
  nuppi.addEventListener('pointerdown', function (ev) {
    if (auki) return;
    vetoKulma = kulmaPisteesta(ev); kertyma = 0;
    nuppi.setPointerCapture(ev.pointerId);
  });
  nuppi.addEventListener('pointermove', function (ev) {
    if (auki || vetoKulma === null) return;
    var nyt = kulmaPisteesta(ev);
    var ero = nyt - vetoKulma;
    while (ero > 180) ero -= 360;
    while (ero < -180) ero += 360;
    vetoKulma = nyt;
    kertyma += ero;
    while (Math.abs(kertyma) >= ASKEL) {
      var d = kertyma < 0 ? 'vasen' : 'oikea';
      kertyma -= (kertyma < 0 ? -ASKEL : ASKEL);
      naksaa(d);
      if (auki) return;
    }
  });
  function vetoLoppu() { vetoKulma = null; kertyma = 0; }
  nuppi.addEventListener('pointerup', vetoLoppu);
  nuppi.addEventListener('pointercancel', vetoLoppu);

  nuppi.setAttribute('role', 'slider');
  nuppi.setAttribute('tabindex', '0');
  nuppi.setAttribute('aria-label',
    'Kassakaapin nuppi. Käännä nuolinäppäimillä tai sormella.');
  nuppi.addEventListener('keydown', function (ev) {
    if (ev.key === 'ArrowLeft' || ev.key === 'ArrowDown') { ev.preventDefault(); naksaa('vasen'); }
    else if (ev.key === 'ArrowRight' || ev.key === 'ArrowUp') { ev.preventDefault(); naksaa('oikea'); }
  });

  piirra();
};

/* ---------------------------------------------- 10 · toive vai arvo */
/* ⚠️ SAMA ARVO EI OLE SAMA PIZZA — JA SEN ON OLTAVA LAPSEN OMA HAVAINTO.
   Luukku 10 on ainoa paikka, jossa robotin virheen voi TEHDÄ eikä vain
   lukea: kympin voi koota monella tavalla, mutta laatikko on tyytyväinen
   vasta siihen, jota se toivoi. Siksi tehtävä ei estä muita kymppejä —
   se näyttää, mitä niistä seuraa.

   ⚠️ MIKÄÄN EI KIELTÄYDY. Valmistumisen ehto on vain se, että toivotut
   täytteet ovat pizzassa; ylimääräinen täyte ei estä mitään. Robotin
   repliikki on maailman reaktio samaan arvoon, ei tuomio lapsen pizzasta
   (tiedoston kolme sääntöä, kohta 3).

   ⚠️ ARVO NÄKYY TÄSSÄ LUUKUSSA (P2, päätösloki): 5, 10, 11, 19 ja 20 ovat
   ne luukut, joissa täytteen arvo on tehtävän sisältö. Muualla se ei näy,
   ja tämän luukun koko oivallus katoaisi ilman sitä.

   ⚠️ PALOJEN MÄÄRÄ = ARVO (`levitaPohjalle` ilman 'tiheys'-tapaa), jotta
   arvon voi laskea kuvasta eikä vain lukea rivistä. Sama mitattu sääntö
   kuin kymppitehtävässä.

   ⚠️ OMA LUOKKA `.toive`, EI `.summa`. Luukun 5 kävelijähaara tunnistaa
   kymppitehtävän `.summa`-rivistä, ja sama rivi täällä olisi vienyt
   kävelyn väärään haaraan — vihreänä, koska kumpikin tehtävä käyttää
   samoja täytenappeja. */
/* ------------------------------------------- 24 · reki ei tyhjene */
/* ⚠️ TÄMÄN VUORON KOKO IDEA ON, ETTÄ ENNUSTE MENEE PIELEEN. Lapsi
   ennustaa yhdeksän ja laskee kymmenen — ja kymmenen on oikein.
   ⛔ Ei siis palautetta «väärin» eikä oikeaa lukua ennustenapeissa: luku
   selviää vain laskemalla, kuten luukun 2b jauhojäljissä.
   ⚠️ PIZZOJA EI LASKETA LAPSEN PUOLESTA. Ruudulla ei ole lukua eikä
   laskuria: pizza kirkastuu napautuksesta, ja vuoro päättyy vasta, kun
   himmeät ovat loppuneet. Lapsi siis laskee itse, ja se on tämän luukun
   ainoa tapa saada vastaus. */
TEHTAVAT.reki = function (paikka, o, luukku, valmis, apu) {
  var palaute = palauteKentta(paikka);
  var maara = o.maara || 10;
  var ennuste = null;
  var laskettu = 0;
  var ohi = false;

  var valinnat = e('div', 'valinnat');
  var reki = e('div', 'reki sailyta');
  reki.style.display = 'none';

  o.valinnat.forEach(function (luku) {
    var n = e('button', 'valinta', String(luku));
    n.type = 'button';
    n.setAttribute('aria-pressed', 'false');
    n.addEventListener('click', function () {
      if (ennuste !== null) return;
      n.classList.add('valinta--valittu');
      n.setAttribute('aria-pressed', 'true');
      ennuste = luku;
      /* ⚠️ Ei arviota ennusteesta: se selviää laskemalla. */
      kerro(palaute, o.laskuohje || 'Laske nyt pizzat. Napauta jokainen.');
      valinnat.remove();
      reki.style.display = '';
      reki.scrollIntoView({ block: 'center' });
    });
    valinnat.appendChild(n);
  });

  for (var i = 0; i < maara; i++) {
    (function (nro) {
      var n = e('button', 'reki__pizza');
      n.type = 'button';
      n.setAttribute('aria-label', 'Pizza');
      var pohja = pizzaPohja('pohja--mini');
      /* `tiheys`: näiden pizzojen täytteillä ei ole arvoa, joten palojen
         määrä ei saa väittää lukua (ks. levitaPohjalle). */
      levitaPohjalle(pohja, apu.taytteet, o.pizza || [3, 7], nro * 13 + 5, 'tiheys');
      n.appendChild(pohja);
      n.addEventListener('click', function () {
        if (ohi || n.classList.contains('reki__pizza--laskettu')) return;
        n.classList.add('reki__pizza--laskettu');
        n.setAttribute('aria-label', 'Pizza, laskettu');
        laskettu += 1;
        if (laskettu < maara) return;
        ohi = true;
        apu.naytaJalkeen(function () {
          kerro(palaute, o.vastaukset[String(ennuste)] || o.vastaukset.muu, true);
          lopeta(paikka, function () {
            valmis(o.teko ? o.teko.replace('{N}', String(ennuste)) : null);
          });
        });
      });
      reki.appendChild(n);
    })(i);
  }

  paikka.appendChild(valinnat);
  paikka.appendChild(reki);
};

TEHTAVAT.toive = function (paikka, o, luukku, valmis, apu) {
  var TAVOITE = o.tavoite || 10;
  var toivotut = (o.toivotut || []).slice();
  var valitut = [];
  var ohi = false;
  var palaute = palauteKentta(paikka);

  function summa(arvot) {
    return arvot.reduce(function (a, b) { return a + b; }, 0);
  }
  /* Valmis pizza vertailuriville. Robotin pizza on muuttumaton: se on
     vertailukohta eikä tehtävä. */
  function valmisPizza(arvot, nimi) {
    var k = e('div', 'valmispizza');
    var p = pizzaPohja('pohja--mini');
    levitaPohjalle(p, apu.taytteet, arvot, summa(arvot) * 7 + 3);
    k.appendChild(p);
    k.appendChild(e('span', 'valmispizza__lasku',
                    nimi + ' · arvo ' + summa(arvot)));
    return k;
  }

  /* `sailyta`: molemmat pizzat jäävät näkyviin kuittaukseen. Lapsen oma
     työ katosi tiivistykseen 29.11.2026 asti, ja vertailu on tämän
     luukun koko sisältö. */
  var vertailu = e('div', 'kympit vertailu sailyta');
  vertailu.appendChild(valmisPizza(o.robotti || [10],
                                   o.robotinNimi || 'Robotin pizza'));

  var taytteet = e('div', 'taytteet');
  var napit = {};
  apu.taytteet.forEach(function (t) {
    var n = tayteNappi(t, true);
    n.addEventListener('click', function () {
      if (ohi) return;
      var i = valitut.indexOf(t.arvo);
      if (i >= 0) valitut.splice(i, 1); else valitut.push(t.arvo);
      paivita();
    });
    napit[t.arvo] = n;
    taytteet.appendChild(n);
  });
  paikka.appendChild(taytteet);

  var pohja = pizzaPohja('pohja--pieni');
  paikka.appendChild(pohja);
  var arvorivi = e('p', 'toive__arvo');
  paikka.appendChild(arvorivi);
  /* ⚠️ VERTAILU TULEE OMAN POHJAN ALLE, EI YLÄPUOLELLE. 📐 Mitattu
     390 x 844: kymmenen täytenappia on noin 700 px korkea, joten
     yläpäässä ollut vertailurivi ja lapsen oma pohja olivat eri
     näkymissä — ja laatikon pizzan ilmestyminen tapahtui ruudun
     ulkopuolella juuri sillä hetkellä, jolla se on luukun koko sisältö. */
  paikka.appendChild(vertailu);

  function onToive() {
    return toivotut.length > 0 && toivotut.every(function (a) {
      return valitut.indexOf(a) >= 0;
    });
  }

  function paivita() {
    apu.taytteet.forEach(function (t) {
      var v = valitut.indexOf(t.arvo) >= 0;
      napit[t.arvo].classList.toggle('tayte--valittu', v);
      napit[t.arvo].setAttribute('aria-pressed', v ? 'true' : 'false');
    });
    levitaPohjalle(pohja, apu.taytteet, valitut, 17);
    var s = summa(valitut);
    arvorivi.textContent = 'Arvo: ' + s;

    if (onToive()) {
      ohi = true;
      vertailu.appendChild(valmisPizza(valitut.slice(),
                                       o.laatikonNimi || 'Laatikon pizza'));
      kerro(palaute, o.vastaukset.toive, true);
      lopeta(paikka, valmis);
      return;
    }
    if (s === TAVOITE) {
      // Sama arvo, eri pizza: robotin repliikki, ei arviota.
      kerro(palaute, o.vastaukset.arvo, true);
      return;
    }
    // ⚠️ EI «puuttuu vielä X» — se on vastaus. Arvo riittää.
    kerro(palaute, valitut.length
      ? 'Napauta täytettä uudelleen, jos haluat ottaa sen pois.'
      : 'Napauta täytteitä pizzapohjalle.');
  }
  paivita();
};


/* ------- 10 · lapsi kuuntelee toiveen ja laskee arvon (P87 B, 22.45) */
/* ⚠️ TÄMÄ KORVASI KAKSI AIEMPAA VERSIOTA SAMANA PÄIVÄNÄ. Marko 22.42:
   «ei lapsi osaa välttämättä lukea, niin ei voi olla tekstiä paljoa.»
   Siksi toive on PUHEKUPLASSA KUVINA, ei tekstivihjeenä, eikä kuplassa
   näy arvoja eikä tavoitetta. Klo 19.10 version tekstivihjeet olivat
   lukutaidottomalle tyhjä ruutu.

   ⚠️ KAKSI VAIHETTA, JA NE OVAT ERI TEKO. Vaihe 1: lapsi kuuntelee
   toiveen loppuun ja täydentää pizzan. Vaihe 2: robotti kysyy
   («SANO PIZZAN ARVO?», `tehtava-10-2`) ja lapsi vastaa laatikon
   puolesta — äänitetyssä dialogissa laatikko ei tiedä arvoaan.
   Opetus: arvon voi laskea, mutta arvo ei ratkaise onko pizza hyvä.
   ⛔ Tätä ei sanota ääneen missään.

   ⛔ EI KOODILLA PIIRRETTYÄ (P47). Kupla käyttää olemassa olevia
   `tayte-NN.webp`-kuvia ja laatikko `luukku-10-laatikko-N.webp`:tä.
   ⚠️ Suljettua laatikkoa EI ole kuvana, joten «kansi sulkeutuu pizzan
   ympärille» on liikettä: pizza kutistuu laatikkoon ja laatikko
   sykähtää. Jos suljettu laatikko joskus tilataan, se tulee tähän.

   ⛔ EI «VÄÄRIN» KUMMASSAKAAN VAIHEESSA. Väärä täyte ei mene pizzalle,
   laatikko heilahtaa ja kupla sykähtää. Väärä luku näkyy hetken
   laskussa ja palaa pois. Kumpikin on maailman reaktio, ei tuomio.

   ⚠️ ARVOT NÄKYVÄT TÄYTENAPEISSA (P2): 5, 10, 11, 19 ja 20 ovat ne
   luukut, joissa täytteen arvo on tehtävän sisältö.

   ⚠️ OMA LUOKKA `.lasku10`, EI `.summa`. Luukun 5 kävelijähaara tunnistaa
   kymppitehtävän `.summa`-rivistä, ja sama rivi täällä veisi kävelyn
   väärään haaraan — vihreänä, koska molemmat käyttävät täytenappeja. */
TEHTAVAT.laatikot = function (paikka, o, luukku, valmis, apu) {
  var laatikot = (o.laatikot || []).slice();
  var kohta = 0;
  var vaihe = 1;
  var pizzalla = [];
  var ohi = false;
  var lukuOdottaa = false;

  function nyt() { return laatikot[kohta]; }
  function toiveet() { return (nyt() || {}).toivotut || []; }
  function summa(arvot) {
    return arvot.reduce(function (a, b) { return a + b; }, 0);
  }
  function tayteArvolla(arvo) {
    return apu.taytteet.filter(function (t) { return t.arvo === arvo; })[0];
  }

  var palaute = palauteKentta(paikka);

  /* ---- JÄRJESTYS: TOIVE YLIMMÄKSI (P90 A.1) ----
     Marko 10.12.2026 iPhonella: «Pitäisikö tuo toivekuva olla ylinnä?
     Nyt kuvaa joutuu scrollaamaan paljon.»
     🔴 TÄSSÄ LUKI PÄINVASTOIN, JA SYY OLI MITATTU: kymmenen NIMELLISTÄ
     täytenappia oli 390 px:n ruudulla noin 700 px korkea, joten nappien
     yläpuolinen kupla olisi ollut eri näkymässä kuin painettu nappi
     eikä lapsi olisi nähnyt kuplan himmenevän.
     ⚠️ JÄRJESTYKSEN KÄÄNTÖ ON TURVALLINEN VAIN YHDESSÄ A.2:N KANSSA:
     tiiviit napit (kuva + arvo, viisi rivissä) ovat kaksi riviä, eivät
     kymmentä. ⛔ Älä palauta nimiä nappeihin palauttamatta myös
     järjestystä — muuten vanha mitattu vika palaa. */
  var kupla = e('div', 'kupla10');
  kupla.setAttribute('role', 'img');
  paikka.appendChild(kupla);

  /* ⚠️ LAATIKKO ON KEHYS, EI PELKKÄ KUVA (P90 A.4): valmis pizza liukuu
     laatikon pohjalle ja jää sinne näkyviin. Pizza asetetaan kuvan
     päälle absoluuttisesti, joten kuvalla on oltava oma `relative`
     -säiliö. ⛔ Laatikkoa eikä sen pohjaa piirretä koodilla (P47):
     tilatuissa laatikkokuvissa on valmiina tyhjä pohja. */
  var laatikko = e('div', 'laatikko10');
  var laatikkokuva = e('img', 'laatikko10__kuva');
  laatikkokuva.alt = 'Pizzalaatikko odottaa pizzaansa linjaston päässä.';
  laatikko.appendChild(laatikkokuva);
  /* 🔴 `visibility` EIKÄ `hidden`-ATTRIBUUTTI. Vartija huomasi heti:
     pizzan siirto lasketaan tämän paikan suorakulmiosta, ja `hidden`
     tekee siitä 0 x 0 px — jolloin koko laskenta ohitettiin hiljaa ja
     pizza ei liikkunut minnekään. `visibility:hidden` vie saman tilan
     mutta ei näy. */
  /* ⚠️ `pizzaPohja` EIKÄ `e('div', …)`: pelkkä div sai täytteet mutta ei
     pizzan pohjaa, ja laatikossa näkyi vain irrallisia täytteitä
     tyhjän päällä. Pohjan taustakuvan asettaa `pohja`-luokka. */
  var laatikkoPizza = pizzaPohja('laatikko10__pizza laatikko10__pizza--piilossa');
  laatikko.appendChild(laatikkoPizza);
  paikka.appendChild(laatikko);
  /* ⚠️ VASTA KUN KUVA ON LADANNUT: ennen sitä `naturalWidth` on 0 ja
     pizzan paikka jäisi laskematta. Laatikkokuva vaihtuu joka
     laatikossa, joten `load` osuu kolmesti. */
  var asetaTyopizza = function () {
    asetaLaatikkoPizza(laatikkokuva, laatikkoPizza);
  };
  laatikkokuva.addEventListener('load', asetaTyopizza);

  /* ---- P90 A2: PIZZA LAATIKOSSA ON TILATTU KUVA, EI KOODIN KOKOAMA ----
     Marko 10.12.2026 klo 7.26: «vielä nätimpää olisi, jos tuon pizzan
     tekemisen jälkeen se kuva, jossa pizza on siellä laatikossa olisi
     chat-gpt:llä tehty erillinen kuva, jossa se pizza höyryää ja
     pizzalaatikko olisi rakastuneen näköinen.»
     ⚠️ LIIKE JÄÄ KOODIIN, LOPPUKUVA ON TILATTU. Pizzan liuku pohjalle
     (A.4) on yhä laskettu siirto — vasta perillä laatikon kuva vaihtuu
     höyryävään. Kuva ei voi liikkua lapsen tekemän pizzan mukana.
     ⚠️ VARAREITTI ON SE, MIKÄ OLI ENNEN: ilman `pizzakuva`-avainta
     `laatikkoPizza` paljastetaan kuten ennenkin, joten puuttuva kuva ei
     riko mitään (P90 A2: «Jos kuvaa ei ole, nykyinen toteutus jää
     varareitiksi»).
     📐 Mitattu: pizzakuvat ovat kapeampia (0,755-0,778) kuin tyhjät
     laatikot (0,828-0,906), ja `object-fit: contain` pitää korkeuden
     samana ja kaventaa kuvaa noin 11 %. Laatikko on keskitetty, joten
     se asettuu paikalleen eikä hyppää. ⛔ Älä korjaa tätä
     `aspect-ratio`lla: se kasvattaisi laatikkoa 20 px ja veisi
     tehtävän yli 664 px:n (P90 A.1 mittaus). */
  var VAIHTO = 200;
  laatikot.forEach(function (l) {
    if (l.pizzakuva) { var esi = new Image(); esi.src = 'kuvat/' + l.pizzakuva; }
  });
  function vaihdaKuvaksi(nimi, teksti) {
    laatikkokuva.classList.add('laatikko10__kuva--haipyy');
    setTimeout(function () {
      if (ohi) return;
      laatikkokuva.src = 'kuvat/' + nimi;
      laatikkokuva.alt = teksti;
      laatikkokuva.classList.remove('laatikko10__kuva--haipyy');
    }, VAIHTO);
  }
  if (window.ResizeObserver) {
    new ResizeObserver(asetaTyopizza).observe(laatikkokuva);
  }

  /* ⚠️ OMA KOKOLUOKKA `pohja10`: `.pohja--pieni` on neljän tehtävän
     yhteinen (190 px), ja sen kutistaminen olisi muuttanut kolmea muuta
     luukkua. 📐 Mitattu syy, ks. `pohja10` CSS:ssä. */
  var pohja = pizzaPohja('pohja--pieni pohja10');
  paikka.appendChild(pohja);

  /* ---- vaihe 1: täytenapit ----
     ⚠️ OMA LUOKKA `tayte10`, EI YHTEINEN `tayte` (P90 A.2:n oma ehto).
     📐 Mitattu: `tayteNappi` on yksi apuri, mutta nappirivin rakentaa
     KAHDEKSAN eri tehtävää (`apu.taytteet.forEach` 10 kohdassa), joten
     yhteisen `tayte`-luokan muuttaminen olisi muuttanut seitsemää muuta
     tehtävää huomaamatta. ⛔ Tämä on tämän repon toistuvin vikaluokka:
     yhteisen apurin muuttaminen yhden luukun palautteen takia. */
  var taytteet = e('div', 'taytteet taytteet10');
  var napit = {};
  apu.taytteet.forEach(function (t) {
    var n = e('button', 'tayte10');
    n.type = 'button';
    n.appendChild(tayteKuva(t, 30));
    n.appendChild(e('span', 'tayte10__arvo', String(t.arvo)));
    /* ⚠️ NIMI EI KATOA RUUDUNLUKIJALTA vaikka se katoaa ruudulta. */
    n.setAttribute('aria-label', t.nimi + ', arvo ' + t.arvo);
    n.addEventListener('click', function () {
      if (ohi || vaihe !== 1) return;
      napautaTayte(t.arvo);
    });
    napit[t.arvo] = n;
    taytteet.appendChild(n);
  });
  paikka.appendChild(taytteet);

  /* ---- vaihe 2: lasku ja kolme numeronappia ---- */
  var lasku = e('p', 'lasku10__rivi');
  lasku.hidden = true;
  paikka.appendChild(lasku);
  var luvut = e('div', 'luvut10');
  luvut.hidden = true;
  paikka.appendChild(luvut);

  /* ⛔ EI `sailyta`-LUOKKAA (P90 A.6). Kolme laatikkoa ovat tehtävän
     loppunäkymä, eivät tarinan väliin jäävä kuva: kun lapsi painaa
     Jatka, tehtävä tiivistyy yhdeksi riviksi. Marko 10.12.2026:
     «Miksi koukkukysymysten kohdalla tulee vielä uudelleen nuo pizzat
     kuvaan?» */
  /* ⛔ EI `sailyta`-LUOKKAA, JA TÄMÄ ON AINOA LUUKKU JOSSA NÄIN ON.
     ⚠️ Pääsääntö on päinvastainen: lapsen oma tuotos JÄÄ näkyviin
     kuittaukseen, koska lapsi haluaa nähdä tekemänsä — niin tekee 17
     muuta luukkua, ja vartija vaatii sitä (`tuotosMitattu`). Älä siis
     lisää `sailyta`a tähän «yhdenmukaisuuden vuoksi», äläkä poista sitä
     muualta tämän perusteella.
     📐 Mitattu 10.12.2026: tiivistymättä jäävä lohko on 18 luukussa
     24:stä, 62-776 px. Marko katsoi listan ja rajasi muutoksen TÄHÄN
     YHTEEN luukkuun (P90 A.6). Syy on tässä erilainen kuin muualla:
     nämä kolme pizzaa lapsi oli JO NÄHNYT tehtävän lopussa, ja ne
     ilmestyivät uudelleen koukkukysymyksen kohdalle. Luukussa 7 jäävä
     paperi sen sijaan on erikseen päätetty näkymään (P77 kohta 1).
     Perustelut: PAATOSLOKI 10.12.2026. */
  var vertailu = e('div', 'kympit vertailu');
  paikka.appendChild(vertailu);

  /* P90 A.5: avoin laatikko, sen pohjalla oma pizza, arvo alla.
     ⛔ Laatikko on tilattu kuva (P47), ja se on SAMA kuva jossa lapsi
     teki pizzan — niin kuin pizza jäisi juuri siihen laatikkoon. */
  function valmisPizza(arvot, laatikkoKuvaNimi, pizzaKuvaNimi) {
    var k = e('div', 'valmispizza');
    var kehys = e('div', 'laatikko10 laatikko10--mini');
    var kuva = e('img', 'laatikko10__kuva');
    /* P90 A2: tilattu kuva kun se on, muuten entinen koodipizza. */
    kuva.src = 'kuvat/' + (pizzaKuvaNimi || laatikkoKuvaNimi);
    kuva.alt = pizzaKuvaNimi
      ? 'Laatikko, jonka pohjalla höyryää sen toivoma pizza.'
      : 'Laatikko, jonka pohjalla on sen toivoma pizza.';
    kehys.appendChild(kuva);
    if (!pizzaKuvaNimi) {
      var p = pizzaPohja('laatikko10__pizza');
      levitaPohjalle(p, apu.taytteet, arvot, summa(arvot) * 7 + 3);
      kehys.appendChild(p);
      var asetaMini = function () { asetaLaatikkoPizza(kuva, p); };
      if (kuva.complete) asetaMini();
      kuva.addEventListener('load', asetaMini);
      if (window.ResizeObserver) new ResizeObserver(asetaMini).observe(kuva);
    }
    k.appendChild(kehys);
    k.appendChild(e('span', 'valmispizza__lasku', 'arvo ' + summa(arvot)));
    return k;
  }

  /* Kupla piirretään aina kokonaan: himmennys on luokka, ei poisto.
     ⚠️ Laatikon 3 kuplassa on KAKSI SAMAA kuvaa, ja juuri se kertoo
     lapselle «kahta samanlaista» ilman sanaa. */
  function piirraKupla() {
    var l = nyt();
    kupla.textContent = '';
    if (!l) { kupla.hidden = true; return; }
    kupla.hidden = false;
    var jaljella = pizzalla.slice();
    kupla.setAttribute('aria-label', 'Laatikko toivoo: ' + toiveet()
      .map(function (a) { return (tayteArvolla(a) || {}).nimi || a; })
      .join(' ja '));
    toiveet().forEach(function (a) {
      var t = tayteArvolla(a);
      var k = e('span', 'kupla10__tayte');
      if (t) k.appendChild(tayteKuva(t, 38));
      var i = jaljella.indexOf(a);
      if (i >= 0) { jaljella.splice(i, 1); k.classList.add('kupla10__tayte--sai'); }
      kupla.appendChild(k);
    });
  }

  /* ⛔ EI TEKSTIÄ VÄÄRÄSTÄ TÄYTTEESTÄ. Laatikko heilahtaa lempeästi ja
     kupla sykähtää — maailma reagoi, eikä kukaan sano «väärin».
     ⚠️ Luokka poistetaan ennen uutta lisäystä, muuten toinen peräkkäinen
     väärä napautus ei näyttäisi miltään: sama animaatio ei käynnisty
     uudelleen, jos luokka on jo päällä. */
  function heilauta() {
    laatikkokuva.classList.remove('laatikko10__kuva--heila');
    kupla.classList.remove('kupla10--syke');
    void laatikkokuva.offsetWidth;
    laatikkokuva.classList.add('laatikko10__kuva--heila');
    kupla.classList.add('kupla10--syke');
  }

  function napautaTayte(arvo) {
    var jaljella = toiveet().slice();
    pizzalla.forEach(function (a) {
      var i = jaljella.indexOf(a);
      if (i >= 0) jaljella.splice(i, 1);
    });
    if (jaljella.indexOf(arvo) < 0) { heilauta(); return; }
    pizzalla.push(arvo);
    piirra();
    if (pizzalla.length === toiveet().length) {
      setTimeout(function () { if (!ohi) aloitaVaihe2(); }, 700);
    }
  }

  /* ---- vaihe 2 ---- */
  function luvunNapit() {
    var oikea = summa(toiveet());
    /* 🔴 KOLME ERI LUKUA, JOISSA OIKEA ON TASAN KERRAN. Vaihtoehdot ovat
       oikea, oikea − 1 ja oikea + 1 (P87 B.4), eli ne eivät voi olla
       samoja — mutta järjestys arvotaan, ja arvonnan on säilytettävä
       kaikki kolme. Vartija mittaa tämän joka laatikossa. */
    var lista = [oikea, oikea - 1, oikea + 1];
    var i, j, apuluku;
    for (i = lista.length - 1; i > 0; i -= 1) {
      j = Math.floor(Math.random() * (i + 1));
      apuluku = lista[i]; lista[i] = lista[j]; lista[j] = apuluku;
    }
    luvut.textContent = '';
    lista.forEach(function (luku) {
      var n = e('button', 'luku10', String(luku));
      n.type = 'button';
      n.setAttribute('aria-label', 'Vastaus ' + luku);
      n.addEventListener('click', function () {
        if (ohi || vaihe !== 2 || lukuOdottaa) return;
        if (luku === oikea) { oikeaLuku(); return; }
        /* ⛔ EI «VÄÄRIN»: lapsen oma luku näkyy hetken laskussa ja
           palaa pois. Lapsi näkee mitä hän vastasi, ei arviota. */
        lukuOdottaa = true;
        n.classList.add('luku10--valittu');
        piirraLasku(luku);
        setTimeout(function () {
          if (ohi) return;
          lukuOdottaa = false;
          n.classList.remove('luku10--valittu');
          piirraLasku(null);
        }, 900);
      });
      luvut.appendChild(n);
    });
  }

  /* Lasku `3 + 7 = ?`. ⚠️ Täytteet kuvina ja lukuina: lapsi laskee siitä
     mitä pizzalla on, ei muistista. */
  function piirraLasku(nakyva) {
    lasku.textContent = '';
    var eka = true;
    toiveet().forEach(function (a) {
      if (!eka) lasku.appendChild(document.createTextNode(' + '));
      eka = false;
      var t = tayteArvolla(a);
      var s = e('span', 'lasku10__osa');
      if (t) s.appendChild(tayteKuva(t, 20));
      s.appendChild(e('span', 'lasku10__luku', String(a)));
      lasku.appendChild(s);
    });
    lasku.appendChild(document.createTextNode(' = '));
    lasku.appendChild(e('span', 'lasku10__summa',
                        nakyva === null || nakyva === undefined
                          ? '?' : String(nakyva)));
  }

  function aloitaVaihe2() {
    vaihe = 2;
    taytteet.hidden = true;
    piirraLasku(null);
    luvunNapit();
    lasku.hidden = false;
    luvut.hidden = false;
    kerro(palaute, '');
    /* P87 B.4: robotti kysyy arvon. ⚠️ Ääni vasta tässä, ei tehtävän
       syntyessä — kysymys kuuluu vaiheeseen 2, ei luukun alkuun. */
    if (apu.soitaOhje) apu.soitaOhje('tehtava-10-2');
    vieritaNakyviin(lasku, 'nearest');
  }

  function oikeaLuku() {
    var l = nyt();
    lukuOdottaa = true;
    piirraLasku(summa(toiveet()));
    /* P90 A.4: PIZZA LIUKUU LAATIKON POHJALLE JA JÄÄ SINNE NÄKYVIIN.
       Marko 10.12.2026: «Sehän voisi mennä ja se olisi kiva lisä.»
       ⚠️ SIIRTO LASKETAAN, EI ARVATA. Työpizza on omalla rivillään ja
       laatikon pohja kuvan sisällä, joten matka riippuu ruudun
       leveydestä ja siitä, onko lasku näkyvissä. Kahden suorakulmion
       erotus on ainoa tapa, joka pitää kaikilla leveyksillä.
       ⛔ Ei DOM-siirtoa kesken siirtymän: elementin siirtäminen toiseen
       vanhempaan nollaa transformin, ja pizza hyppäisi. */
    var pr10 = pohja.getBoundingClientRect();
    var sr10 = laatikkoPizza.getBoundingClientRect();
    if (pr10.width && sr10.width) {
      var skaala10 = sr10.width / pr10.width;
      pohja.style.transformOrigin = 'top left';
      pohja.style.transform = 'translate(' + (sr10.left - pr10.left) + 'px,'
        + (sr10.top - pr10.top) + 'px) scale(' + skaala10 + ')';
    }
    pohja.classList.add('pohja--laskeutuu');
    laatikkokuva.classList.add('laatikko10__kuva--sulkee');
    /* Pizza on perillä: se piirretään laatikon pohjalle ja työpizza
       palaa omalle paikalleen tyhjänä seuraavaa laatikkoa varten. */
    setTimeout(function () {
      if (ohi) return;
      if (l.pizzakuva) {
        vaihdaKuvaksi(l.pizzakuva,
          'Laatikko, jonka pohjalla höyryää sen toivoma pizza.');
      } else {
        laatikkoPizza.classList.remove('laatikko10__pizza--piilossa');
        levitaPohjalle(laatikkoPizza, apu.taytteet, l.toivotut.slice(), 17);
      }
      pohja.classList.remove('pohja--laskeutuu');
      pohja.style.transform = '';
      pohja.style.transformOrigin = '';
      /* ⚠️ `levitaPohjalle` TYHJALLA LISTALLA, EI `textContent = ''`:
         tyhjan pohjan on naytettava `pizzapohja-tyhja.webp`:ta, ja sen
         vaihtaa vain levitys itse. Vartija huomasi taman heti: «pohjassa
         on 0 palaa, mutta taustakuva ei ole pizzapohja-tyhja.webp». */
      levitaPohjalle(pohja, apu.taytteet, [], 17);
    }, 620);
    setTimeout(function () {
      if (ohi) return;
      laatikkoPizza.classList.add('laatikko10__pizza--piilossa');
      levitaPohjalle(laatikkoPizza, apu.taytteet, [], 17);
      /* ⛔ EI ROBOTIN KALAPIZZOJA (P87 B.5, muutettu 9.12. klo 23.37).
         Marko: «Miksi tässä on nuo kalapizzatkin?» Ilman selittävää
         tekstiä kalapizza laatikon pizzan vieressä ei aukea lapselle, ja
         teksti taas on juuri se mitä tästä luukusta poistettiin. Tarinan
         loppu ja robotin «VIRHE» kertovat saman asian. */
      var valmis10 = e('div', 'vertailu__valmis');
      valmis10.appendChild(valmisPizza(l.toivotut.slice(), l.laatikkokuva, l.pizzakuva));
      vertailu.appendChild(valmis10);
      kohta += 1;
      pizzalla = [];
      vaihe = 1;
      lukuOdottaa = false;
      laatikkokuva.classList.remove('laatikko10__kuva--sulkee');
      if (kohta >= laatikot.length) {
        ohi = true;
        taytteet.remove();
        kupla.remove();
        laatikko.remove();
        pohja.remove();
        lasku.remove();
        luvut.remove();
        kerro(palaute, '');
        lopeta(paikka, valmis);
        return;
      }
      taytteet.hidden = false;
      lasku.hidden = true;
      luvut.hidden = true;
      piirra();
      vieritaNakyviin(kupla, 'nearest');
      /* 📐 1600 ms EIKÄ 1100: pizza on perillä 620 ms:n kohdalla, ja
         P90 A.4 vaatii että se JÄÄ näkyviin laatikossa ennen seuraavaa
         laatikkoa. Ilman omaa hetkeä lasku ja uusi laatikko tulisivat
         päälle juuri siinä sekunnissa, jossa lapsi katsoo tulostaan. */
    }, 1600);
  }

  function piirra() {
    var l = nyt();
    if (!l) return;
    /* ⚠️ Myös `alt` ja häivytysluokka palautetaan: edellinen laatikko jätti
       molemmat pizzatilaan (P90 A2), ja seuraava laatikko on taas tyhjä. */
    laatikkokuva.classList.remove('laatikko10__kuva--haipyy');
    laatikkokuva.src = 'kuvat/' + l.laatikkokuva;
    laatikkokuva.alt = 'Pizzalaatikko odottaa pizzaansa linjaston päässä.';
    laatikkokuva.hidden = false;
    piirraKupla();
    levitaPohjalle(pohja, apu.taytteet, pizzalla, 17);
    if (vaihe === 1) kerro(palaute, o.vastaukset && o.vastaukset.kuuntele
                                      ? o.vastaukset.kuuntele : '');
  }
  piirra();
};

/* ----------------------------------- 9 · riittävätkö sienet (P86) */
/* ⚠️ TÄMÄ OLI ESIKATSELULIPUN `?sienet=1` TAKANA, ja samalla paikalla oli
   vanha sienitehtävä. Marko testasi tämän puhelimella 9.12.2026 klo 9.13
   («Sienitehtävä itsessään toimi nyt paremmin, jopa ihan hyvin») ja päätti
   samana päivänä: «Ota esikatselulippu pois, sienitehtävä kaikille.»
   ⛔ VANHA RUNKO JA `esikatselu`-APURI ON POISTETTU, ei jätetty lipun taakse:
   kaksi tehtävää samassa kirjanpidossa tarkoittaa, että toisen korjaus rikkoo
   toisen ilman että kukaan huomaa, ja saavuttamaton koodi ei mittaudu
   kertaakaan. Lipun oma mittaus (⛔ lippu ei saa tarttua laitteeseen, toisin
   kuin `?ruudut=1`) on tiedostossa
   `sisalto/tarina/65_P86_lippu_pois_Codelta.md`, jotta seuraava esikatselu ei
   toista virhettä.

   Marko 9.12.2026 klo 7.43: «Se sienten vieminen pizzojen päälle on hyvin
   putkimainen. Eli riittää, että sieniä vain painelee.» Vanhassa tehtävässä
   sieni meni automaattisesti ensimmäiselle vajaalle pizzalle, kolmen sienen
   sääntöä noudatti koodi eikä lapsi, eikä yhtään laskua syntynyt.

   ⚠️ KAKSI VAIHETTA, KAKSI LASKURIVIÄ, JA KUMPIKIN RIVI VASTAA YHTÄ LAPSEN
   TEKOA (P86 kohdat 2-4):
     vaihe 1  kuivuneet pois hyllyltä   →  20 · 20 − 1 · … · 20 − 5 = 15
     vaihe 2  sienet pizzoille          →  15 : 3 = 5
   ⛔ EI SULKULAUSEKETTA `(20 − 5) : 3 = 5`: se on kalenterin nuorimmille
   liian aikainen, eikä se vastaisi kahta eri tekoa vaan yhtä lauseketta.
   ⛔ EI LASKURIA EIKÄ «jäljellä N» (tämän tiedoston sääntö 2): laskurivi
   kertoo mitä TAPAHTUI, ei mitä on jäljellä.

   ⚠️ KUIVUNUT SIENI LÄHTEE NYT HYLLYLTÄ, ja vanhan tehtävän kommentti
   kieltää juuri sen. Kielto oli oikea niin kauan kuin ruudulla ei ollut
   laskua: kuivuneet sienet olivat se ainoa jälki siitä, mikä ei riittänyt.
   Nyt rivi `20 − 5 = 15` kertoo sen, ja se jää näkyviin myös kuittaukseen —
   jälki ei siis katoa, se vaihtoi paikkaa kuvasta tekstiin.

   ⛔ EI AUTOMAATTISTA PIZZANVAIHTOA EIKÄ «vuorossa»-korostusta (P86 kohta 3):
   lapsi päättää järjestyksen, ja neljäs sieni samalle pizzalle EI mene.
   Kokin repliikki «Ohjeen mukaan!» on tarinasta tuttu — se toistaa ohjeen
   eikä arvioi lasta.

   ⚠️ KUVIA EI PIIRRETÄ KOODILLA (P47): kuivunut sieni on `luukku-09-kuivunut.webp`
   ja tuore `tayte-08`.
   ⚠️ ERO ON MUODOSSA EIKÄ SÄVYSSÄ (mitattu kuvituksesta, siirretty tähän
   poistetun vanhan tehtävän kommentista): tuore on sileä kupu, kuivunut
   ryppyinen. Siksi kuivunut on oma kuvansa eikä himmennetty tuore — himmennys
   olisi koodilla piirretty ero. */
TEHTAVAT.sienet = function (paikka, o, luukku, valmis, apu) {
  var PER = o.perPizza || 3;
  var kuivuneet = o.kuivuneet || [];
  var maara = o.sienia || 20;
  var pizzoja = o.pizzoja || 5;
  var V = o.vastaukset || {};
  var ohi = false;
  var vaihe = 0;          // 0 kysymys · 1 kuivuneet pois · 2 sienet pizzoille
  var vastaus = null;
  var poistettu = 0;      // kuivuneita pois hyllyltä
  var tayttyneet = 0;
  var valittu = null;     // { nappi: <sieni>, nro: n } tai null
  var palaute = palauteKentta(paikka);

  var tuore = apu.taytteet.filter(function (t) { return t.arvo === (o.tayte || 8); })[0];

  /* ⚠️ OHJEÄÄNEN NIMI JOHDETAAN VAIHEESTA, EI KIRJOITETA KAHTEEN PAIKKAAN.
     ⛔ EI `tehtava-09-2`:ta (P86 kohta 6): se sanoo «Napauta sientä, niin se
     menee odottavalle pizzalle», eikä se enää pidä paikkaansa. Vaiheilla on
     omat nimensä, ja siihen asti kun ne on äänitetty vaiheet ovat hiljaisia
     (P36: puuttuva tiedosto on hiljaisuus). Alun ennuste soi ennallaan. */
  function ohje() {
    if (!apu.soitaOhje) return;
    apu.soitaOhje(vaihe === 0 ? 'tehtava-09-1' : 'tehtava-09-vaihe' + vaihe);
  }

  /* ---- laskurivit ----
     ⚠️ RIVIT JOHDETAAN TILASTA JOKA KERTA, EI KOOTA PALASISTA (sama oppi
     kuin luukussa 6, P66 kohta 1): jos riviä kasvatettaisiin lisäämällä
     tekstiä, kaksi kirjanpitoa samasta luvusta ajautuisi erilleen.
     ⚠️ MIINUS ON U+2212 (−), EI TAVUVIIVA, ja jakomerkki on kaksoispiste
     välilyönnein — niin se kirjoitetaan esikoulun monisteessa.
     ⚠️ `sailyta` TULEE VASTA KUN ENSIMMÄINEN RIVI ON VALMIS LAUSE (P86 kohta 5
     jättää kuittaukseen valmiit pizzat JA molemmat laskurivit). ⛔ Ei heti:
     jos lapsi ohittaa tehtävän kesken ensimmäisen vaiheen, kuittaukseen jäisi
     «20 − 2» — keskeneräinen lasku, jota kukaan ei tehnyt loppuun. Tyhjä rivi
     ei piirry lainkaan (`:empty`). */
  var lasku = e('div', 'sienilasku');
  lasku.setAttribute('aria-live', 'polite');
  var rivi1 = e('div', 'sienilasku__rivi');
  var rivi2 = e('div', 'sienilasku__rivi');
  lasku.appendChild(rivi1);
  lasku.appendChild(rivi2);
  paikka.appendChild(lasku);

  function piirraLasku() {
    rivi1.textContent = vaihe === 0 ? ''
      : poistettu === 0 ? String(maara)
      : poistettu < kuivuneet.length ? maara + ' − ' + poistettu
      : maara + ' − ' + poistettu + ' = ' + (maara - poistettu);
    /* ⚠️ TOINEN RIVI SYNTYY VASTA VIIDENNEN PIZZAN TÄYTTYESSÄ (P86 kohta 3).
       Ehto on `tayttyneet === pizzoja`, ei «hylly tyhjeni»: lapsi voi jättää
       sienen valitsematta, ja silloin tyhjä hylly ei vielä tarkoita, että
       jokainen pizza sai kolme. */
    rivi2.textContent = tayttyneet === pizzoja
      ? (maara - poistettu) + ' : ' + PER + ' = ' + pizzoja : '';
  }

  /* ---- hylly ---- */
  var hylly = e('div', 'hylly hylly--vaiheet');
  var sienet = [];
  for (var i = 0; i < maara; i++) {
    (function (nro) {
      var kuivunut = kuivuneet.indexOf(nro) >= 0;
      var n = e('button', 'sieni' + (kuivunut ? ' sieni--kuivunut' : ''));
      n.type = 'button';
      n.setAttribute('aria-label', kuivunut ? 'Kuivunut herkkusieni' : 'Herkkusieni');
      if (kuivunut) {
        var kuva = e('img', 'sieni__kuva');
        kuva.src = 'kuvat/' + (/\.webp$/.test(o.kuivunutkuva || '')
                               ? o.kuivunutkuva : 'luukku-09-kuivunut.webp');
        kuva.alt = '';
        n.appendChild(kuva);
      } else if (tuore) {
        n.appendChild(tayteKuva(tuore, 30));
      }
      n.addEventListener('click', function () {
        if (ohi || vaihe === 0) return;
        /* Veto päätti jo tämän sienen kohtalon — napautus ei saa tehdä sitä
           toiseen kertaan (sama suoja kuin luukuissa 4 ja 6). */
        if (Date.now() - vedettiin < 400) return;
        if (kuivunut) {
          if (vaihe !== 1) return;
          poista(n);
          return;
        }
        /* ⚠️ VAIHEESSA 1 TUORE SIENI EI LÄHDE MINNEKÄÄN (P86 kohta 2).
           Kokki kertoo miksi, eikä muuta tapahdu — ei arvosanaa. */
        if (vaihe === 1) { kerro(palaute, V.tuore || ''); return; }
        if (n.disabled) return;
        valitse(n, nro);
      });
      kytkeVeto(n, nro, kuivunut);
      sienet.push(n);
      hylly.appendChild(n);
    })(i);
  }

  /* ---- pizzat ----
     ⚠️ PIZZA ON NAPPI, EI PELKKÄ KUVA: lapsi valitsee sienen ja sitten
     pizzan, joten kohteen on oltava napautettava myös näppäimistöllä ja
     ruudunlukijalla. ⛔ Ei `.pohja--vuorossa`-korostusta (P86 kohta 3). */
  var pizzat = [];
  var rivi = e('div', 'odottajat');
  for (var j = 0; j < pizzoja; j++) {
    (function () {
      var nappi = e('button', 'odottaja');
      nappi.type = 'button';
      var pohja = pizzaPohja('pohja--mini');
      nappi.appendChild(pohja);
      nappi.setAttribute('aria-label', 'Pizza odottaa sieniä');
      var kohde = { pohja: pohja, nappi: nappi, maara: 0 };
      nappi.addEventListener('click', function () {
        if (Date.now() - vedettiin < 400) return;
        pizzalle(kohde);
      });
      rivi.appendChild(nappi);
      pizzat.push(kohde);
    })();
  }
  var sailo = e('div', 'odottajat-sailo sailyta');

  /* ---- vaihe 1: kuivuneet pois ---- */
  function poista(nappi) {
    if (nappi.classList.contains('sieni--pois')) return;
    /* ⚠️ PAIKKA JÄÄ HYLLYYN, SIENI KATOAA. Jos nappi poistettaisiin DOMista,
       ruudukko valuisi uudelleen ja loput sienet liikkuisivat juuri sillä
       hetkellä kun lapsen sormi on ruudulla — seuraava napautus osuisi
       toiseen sieneen kuin siihen jota hän katsoi. */
    nappi.classList.add('sieni--pois');
    nappi.disabled = true;
    nappi.setAttribute('aria-hidden', 'true');
    poistettu += 1;
    piirraLasku();
    if (poistettu < kuivuneet.length) { kerro(palaute, V.vaihe1 || ''); return; }
    lasku.classList.add('sailyta');     // rivi on nyt valmis lause, ks. ylla
    vaihe = 2;
    paikka.insertBefore(rivi, sailo);
    kerro(palaute, V.vaihe2 || '');
    ohje();
  }

  /* ---- vaihe 2: sieni ensin, pizza sitten ---- */
  function tyhjennaValinta() {
    if (valittu) valittu.nappi.classList.remove('sieni--valittu');
    valittu = null;
  }

  function aseta(nappi, nro) {
    tyhjennaValinta();
    valittu = { nappi: nappi, nro: nro };
    nappi.classList.add('sieni--valittu');
  }

  /* ⚠️ NAPAUTUS ON KAKSISUUNTAINEN, VETO EI OLE (mitattu selaimesta
     9.12.2026). Saman sienen napautus peruu valinnan — se on lapsen tapa
     muuttaa mieltä. ⛔ MUTTA VETO EI SAA PERUA MITÄÄN: jos lapsi valitsee
     sienen ja sitten vetää SEN SAMAN sienen pizzalle, veto kutsui `valitse`a
     ja valinta purkautui — sieni jäi hyllylle, pizza tyhjäksi, ja ruudulle
     tuli «Valitse ensin sieni hyllyltä.» juuri kun lapsi oli tekemässä
     täsmälleen oikein. Siksi veto käyttää `aseta`a. */
  function valitse(nappi, nro) {
    if (valittu && valittu.nappi === nappi) { tyhjennaValinta(); return; }
    aseta(nappi, nro);
  }

  function pizzalle(kohde) {
    if (ohi || vaihe !== 2 || !kohde) return;
    if (!valittu) { kerro(palaute, V.valitseSieni || ''); return; }
    /* ⚠️ NELJÄS SIENI EI MENE, EIKÄ SE OLE VIRHE VAAN SÄÄNTÖ (P86 kohta 3).
       ⛔ Sieni jää hyllylle JA valituksi, jotta lapsi voi viedä sen toiselle
       pizzalle ilman uutta napautusta — muuten sääntö tuntuisi rangaistukselta. */
    if (kohde.maara >= PER) { kerro(palaute, V.liikaa || ''); return; }
    var nappi = valittu.nappi;
    tyhjennaValinta();
    nappi.classList.add('sieni--annettu');
    nappi.disabled = true;
    kohde.maara += 1;
    /* Palojen määrä = annettujen sienten määrä: pizzan voi laskea kuvasta. */
    var arvot = [];
    for (var m = 0; m < kohde.maara; m++) arvot.push(o.tayte || 8);
    levitaPohjalle(kohde.pohja, apu.taytteet, arvot,
                   23 + pizzat.indexOf(kohde) * 9, 'kappale');
    if (kohde.maara === PER) {
      tayttyneet += 1;
      /* ⚠️ EI MÄÄRÄÄ `aria-label`iin (sääntö 1): «Pizza valmis» kertoo tilan,
         «kolme sientä» kertoisi vastauksen ruudunlukijalle. */
      kohde.nappi.setAttribute('aria-label', 'Pizza valmis');
    }
    piirraLasku();
    if (tayttyneet < pizzoja) { kerro(palaute, V.vaihe2 || ''); return; }
    ohi = true;
    tyhjennaValinta();
    /* ⚠️ VALMIIT PIZZAT JA LASKURIVIT JÄÄVÄT KUITTAUKSEEN, HYLLY EI (P86
       kohta 5). Kaksikymmentä nappia kuittauksessa olisi vain melua.
       (`tiivistaVuoro` kopioi `.sailyta`-osat kuittaukseen.) */
    sailo.appendChild(rivi);
    /* ⚠️ LOPPUKUITTAUS TOISTAA LAPSEN OMAN VASTAUKSEN, EI TUOMITSE SITÄ
       (P78 kohta 3, P86 kohta 5). */
    var loppu = V.valmis || '';
    if (vastaus) loppu += ' Vastasit ' + vastaus + '.';
    kerro(palaute, loppu, true);
    /* ⚠️ EI AJASTINTA (P57 kohta 2). Tässä luki `setTimeout(valmis, 1600)`, ja
       Marko mittasi sen puhelimella 9.12.2026: «Tulosruutu meni liian nopeasti
       sen jälkeen kun oli sienet laitettu pizzojen päälle.» Lapsen oma lasku
       `15 : 3 = 5` syntyy ruudulle juuri sillä sekunnilla, jona vuoro
       tiivistyy kuittaukseksi — teon tulos ehti näkyä vilaukselta. P57 kohta 2
       sanoo tämän koko kalenterista: lopputulos jää, kunnes lapsi itse jatkaa.
       Sama ratkaisu kuin holvissa (`TEHTAVAT.lukko`) ja säkeissä. */
    lopeta(paikka, valmis);
  }

  /* ---- veto sieneltä pizzalle (P86 kohta 3, P75 kohta 1) ----
     ⚠️ VETO ALKAA HETI KOSKETUKSESTA, EI PIDON JÄLKEEN. Sama ratkaisu kuin
     luukussa 6: hylly ei ole vierivä rivi, joten `touch-action: none` ei vie
     vierityssuuntaa keneltäkään. Sääntö on `.hylly--vaiheet`in sisällä, eli
     julkisen luukun 9 hylly käyttäytyy kosketuksella kuten ennen.
     ⚠️ NAPAUTUSPARI JÄÄ VEDON RINNALLE: se on ainoa reitti näppäimistöllä ja
     ruudunlukijalla, ja P86 sanoo vedon olevan lisä eikä korvaaja. */
  var KYNNYS = 6;
  var veto = null, vedettiin = 0;

  function paataVeto() {
    if (!veto) return;
    if (veto.haamu && veto.haamu.parentNode) {
      veto.haamu.parentNode.removeChild(veto.haamu);
    }
    veto.nappi.classList.remove('sieni--vedossa');
    veto = null;
  }

  function aloitaVeto() {
    if (!veto || veto.alkoi) return;
    veto.alkoi = true;
    veto.nappi.classList.add('sieni--vedossa');
    /* ⚠️ HAAMU ON <body>:n LAPSI eikä arkin: arkki on <dialog>, ja sen
       sisällä `position:fixed` rajautuisi arkin omaan vieritykseen. */
    var haamu = e('div', 'sieni-haamu');
    if (tuore) haamu.appendChild(tayteKuva(tuore, 30));
    document.body.appendChild(haamu);
    veto.haamu = haamu;
    haamu.style.left = veto.x + 'px';
    haamu.style.top = veto.y + 'px';
  }

  function kytkeVeto(nappi, nro, kuivunut) {
    nappi.addEventListener('pointerdown', function (ev) {
      if (ohi || kuivunut || vaihe !== 2 || nappi.disabled) return;
      if (veto) paataVeto();
      veto = { nappi: nappi, nro: nro, x: ev.clientX, y: ev.clientY,
               alkuX: ev.clientX, alkuY: ev.clientY, alkoi: false };
      try { nappi.setPointerCapture(ev.pointerId); } catch (x) {}
    });
    nappi.addEventListener('pointermove', function (ev) {
      if (!veto || veto.nappi !== nappi) return;
      veto.x = ev.clientX; veto.y = ev.clientY;
      if (!veto.alkoi) {
        var matka = Math.abs(ev.clientX - veto.alkuX)
                  + Math.abs(ev.clientY - veto.alkuY);
        if (matka > KYNNYS) aloitaVeto();   // sormi ja hiiri samalla ehdolla
        else return;
      }
      veto.haamu.style.left = veto.x + 'px';
      veto.haamu.style.top = veto.y + 'px';
    });
    nappi.addEventListener('pointerup', function (ev) {
      if (!veto || veto.nappi !== nappi) return;
      var oliVeto = veto.alkoi, x = ev.clientX, y = ev.clientY;
      var oma = veto.nappi, omaNro = veto.nro;
      paataVeto();                         // haamu pois ENNEN osumatestia
      if (!oliVeto) return;
      vedettiin = Date.now();
      var alla = document.elementFromPoint(x, y);
      var kohta = alla ? alla.closest('.odottaja') : null;
      if (!kohta) return;                  // ei moitetta: sieni jää hyllylle
      /* Veto on valinta JA kohde yhdellä eleellä — sama sääntö kuin
         napautusparissa, joten neljäs sieni ei mene tälläkään reitillä.
         ⛔ `aseta` EIKÄ `valitse`: ks. `valitse`n kommentti. */
      aseta(oma, omaNro);
      pizzalle(pizzat.filter(function (p) { return p.nappi === kohta; })[0]);
    });
    nappi.addEventListener('pointercancel', paataVeto);
  }

  /* ⚠️ HYLLYÄ EI OLE DOMISSA ENNEN VASTAUSTA (P78 kohta 3): niin kauan kuin
     `.hylly` puuttuu, kysymys on ruudun ainoa asia eikä lapsi voi napauttaa
     sientä ennen kuin on vastannut. */
  function kaynnista() {
    vaihe = 1;
    paikka.appendChild(hylly);
    paikka.appendChild(sailo);
    piirraLasku();
    kerro(palaute, V.vaihe1 || '');
    ohje();
  }

  var valinnat = null;
  if (o.valinnat && o.valinnat.length) {
    valinnat = e('div', 'valinnat valinnat--sienet');
    o.valinnat.forEach(function (sana) {
      var n = e('button', 'valinta', String(sana));
      n.type = 'button';
      n.addEventListener('click', function () {
        if (vaihe !== 0) return;
        Array.prototype.slice.call(valinnat.children).forEach(function (x) {
          x.classList.remove('valinta--valittu');
        });
        n.classList.add('valinta--valittu');
        vastaus = String(sana).toLowerCase();
        /* ⛔ EI «oikein» EIKÄ «väärin» (P78 kohta 3). Ja ⛔ ei «Jaetaan ja
           katsotaan»: tässä tehtävässä seuraava teko on sienten tarkistus,
           ei jakaminen. */
        kerro(palaute, 'Vastasit ' + vastaus + '. Nyt katsotaan.');
        valinnat.style.display = 'none';
        setTimeout(kaynnista, 900);
      });
      valinnat.appendChild(n);
    });
    paikka.appendChild(valinnat);
    kerro(palaute, V.kysymys || '');
    ohje();
  } else {
    kaynnista();
  }
};

/* ------------------------------- 17 · kaksi täytettä, monta pizzaa */
/* ⚠️ TÄMÄ VUORO EI TIEDÄ VASTAUSTA EIKÄ SAA TIETÄÄ. Käsikirjoitus sanoo
   sen itse: «Vastausta ei paljasteta tässä luukussa. Tarinan oma vastaus
   tulee luukun 18 alussa.» Lapsi siis TUTKII, eikä häntä arvostella.
   ⛔ EI LASKURIA JA EI RUUDUKKOA, JOSSA ON KAIKKI PAIKAT. Kumpikin kertoisi
   luvun: laskuri suoraan, tyhjiä paikkoja sisältävä ruudukko laskemalla.
   Ruudulla on vain se, minkä lapsi on itse tehnyt.
   ⛔ EI TÄYTTEEN ARVOA (P2): luukku 17 ei ole laskuluukku. Täällä
   täytteet ovat erilaisia, eivät eriarvoisia.
   ⚠️ LOPETTAMINEN ON LAPSEN OMA: «Jatka tarinaa» ilmestyy ensimmäisen
   parin jälkeen, koska tehtävällä ei ole oikeaa määrää. */
/* ------------------------------------------------- 11 · toivevaaka (P91)

   ⚠️ TÄMÄ KORVASI «ASETA TÄYTTEITÄ VAA'AN TOISELLE PUOLELLE» -TEHTÄVÄN.
   Marko 10.12.2026 klo 20.18: «Nykyinen tehtävä on ihan pöllö, koska siinä
   pitää vain kertaalleen saada se vaaka tasapainoon.» Klo 20.51: «Mikä
   järki, että siellä on vastapainona kala? Olisiko järkeä, että robotti
   olisi rakentanut tällaisen koneen, jolla saadaan toiveet mitattua, mutta
   ei vielä tietäisi mitä täytteitä sinne pitää laittaa?»
   ⛔ EI KALAA EIKÄ MUUTA TÄYTETTÄ VASTAPAINONA: vasemmassa kupissa istuu
   LAATIKKO, ja vaaka mittaa sen toiveen.
   ⛔ VANHAA RUNKOA EI JÄTETTY LIPUN TAAKSE (sama syy kuin luukun 9
   sienitehtävässä): kaksi tehtävää samassa kirjanpidossa tarkoittaa, että
   toisen korjaus rikkoo toisen eikä kukaan huomaa, eikä saavuttamaton
   koodi mittaudu kertaakaan.

   ⚠️ VAAKA ON KUVITUSTA KAHDESSA OSASSA (tyylisääntö 7b), kuten luukun 4
   kassakaappi: jalusta on paikallaan ja VIPU kiertyy. Yksi kuva ei kelpaisi
   — koko vaa'an kiertäminen kallistaisi myös jalustan, ja silloin kuva
   näyttäisi kaatuvalta eikä punnitsevalta.

   ⚠️ KUPPIEN PAIKAT OVAT DATAA, EI KOODIA (`kupit`). Ne mitataan vipukuvasta
   sinä päivänä kun kuva saapuu; koodiin kirjoitettu arvaus olisi arvaus.

   ⚠️ KUPIN SISÄLTÖ PIDETÄÄN PYSTYSSÄ vastakierrolla. Kallistuvan kupin
   mukana kiertyvä laatikko näyttäisi putoavalta.

   ⚠️ KOLME KIERROSTA, JA VAIN KAKSI ASIAA ON TIEDOSSA (P91 kohdat 2–4):
   vaa'an näyttö kertoo toiveen ARVON ja täytteiden MÄÄRÄN, laatikon kupla
   YHDEN täytteen. Loput lapsi päättelee. Kierroksella (c) on kaksi oikeaa
   ratkaisua (1 + 7 tai 3 + 5 tomaatin lisäksi), ja kumpikin kelpaa —
   siksi vastausta ei verrata listaan vaan kolmeen ehtoon: paikat täynnä,
   summa = arvo, ja laatikon oma täyte mukana. ⛔ Älä kirjoita dataan
   «oikeita» täytelistoja: se tekisi toisesta ratkaisusta väärän.

   ⚠️ VÄÄRÄ TÄYTE EI JÄÄ, EIKÄ KUKAAN SANO «VÄÄRIN» (P91 kohta 5): vaaka
   keikahtaa ja täyte palaa. Kolme hylkäysehtoa, ja jokainen on se hetki
   jossa yksi sääntö voi rikkoutua:
     paikat täynnä                                    → liikaa
     summa ylittäisi arvon                            → liian painava
     viimeinen paikka ilman laatikon omaa täytettä    → toive jäisi pois
   Kolmas on se, joka on helppo unohtaa: ilman sitä lapsi voi koota oikean
   SUMMAN ilman laatikon toivetta (10 = 1 + 3 + 6 ilman tomaattia), ja
   vaaka tasapainottuisi väärästä pizzasta. ⛔ Älä korjaa sitä
   tasapainohetkellä: siinä kohdassa laillinen täyte pomppaisi takaisin,
   eikä lapsi näkisi mistä se johtui.

   ⚠️ SAMAA TÄYTETTÄ EI VOI OLLA KAHDESTI, koska toinen napautus OTTAA
   täytteen pois. Sama napautus on lapsen ainoa peruutus, ja sitä tarvitaan:
   umpikuja (paikat täynnä, summa liian pieni) on osa tehtävää, ja siitä on
   päästävä pois ilman että tehtävä alkaa alusta.

   ⚠️ NÄYTTÖ ON YHTÄLÖ ALUSTA ASTI, EI KAHTA ERI ASIAA. P91 kohta 2 pyytää
   arvon ja tyhjät paikat, kohta 6 jättää yhtälön `8 = 5 + 1 + 2` ruudulle —
   ne ovat sama rivi eri hetkinä. Kaksi erillistä elementtiä olisi kaksi
   kirjanpitoa samasta luvusta (sama oppi kuin luukun 6 laskurivillä).
   ⚠️ TYHJÄ PAIKKA ON ALLEVIIVAUS, ei ○ eikä piirretty laatikko:
   tyylisääntö 3 kieltää valmiit symbolimerkit ja P47 koodilla piirretyn
   grafiikan. Tämä on typografiaa kuten aukko tehtävämonisteessa.

   ⚠️ ÄÄNI: ohje `tehtava-11-1` soitetaan kerran tehtävän alkaessa, ja
   robotti lukee valmiin yhtälön sanoina kansiosta `aanet/robotti/`
   (P91 kohta 6). Molemmat ovat hiljaisuutta jos tiedostoa ei ole (P36),
   joten tehtävä toimii myös ennen äänitystä. ⛔ Robotin sanoja EI soiteta
   `soitaOhje`lla: se tekisi niistä ohjeen, jonka «Kuuntele uudelleen»
   -nappi lupaisi ohjetta ja soittaisi yhtälön.

   ⚠️ `sailyta` ON NÄYTÖSSÄ, EI VAA'ASSA. Lapsen tuotos on kolme yhtälöä;
   vaaka on kuvitusta, jonka lapsi on juuri nähnyt. Sama havainto kuin
   luukussa 10 (P90 A.6): tehtävän iso kuva uudelleen koukkukysymyksen
   kohdalla on toistoa. ⚠️ Jos tämän muutat, muuta myös `P77_TULOS[11]`
   kalenteri.js:ssä — se nimeää saman elementin, ja väärä nimi tekisi
   vartijasta hiljaisen. */
TEHTAVAT.vaaka = function (paikka, o, luukku, valmis, apu) {
  var kierrokset = o.kierrokset || [];
  var kohta = 0;
  var valitut = [];          // arvot oikeassa kupissa, napautusjärjestyksessä
  var tehdyt = [];           // valmiiden kierrosten arvot
  var ohi = false;
  var lukko = false;         // tasapainon jälkeen, kierroksen vaihdon ajan
  var palaute = palauteKentta(paikka);
  var kupit = o.kupit || { vasen: [18, 80], oikea: [82, 80] };

  function nyt() { return kierrokset[kohta] || null; }
  function summa(arvot) {
    return arvot.reduce(function (a, b) { return a + b; }, 0);
  }
  function tayteArvolla(arvo) {
    return apu.taytteet.filter(function (t) { return t.arvo === arvo; })[0];
  }

  /* ---- laatikon kupla: YKSI täyte kuvana (P91 kohta 3) ----
     ⚠️ SAMA KUPLA KUIN LUUKUSSA 10 (`kupla10`). ⛔ Kuplassa ei näy
     numeroita: lapsi ei välttämättä osaa lukea (Marko 10.12.2026 klo
     22.42), ja arvot ovat näytössä ja täytenapeissa. */
  var kupla = e('div', 'kupla10');
  kupla.setAttribute('role', 'img');
  paikka.appendChild(kupla);

  /* ---- robotin repliikki kuplan alla (P93 A.2) ----
     Sama lause, jonka robotti sanoo ääneen. ⚠️ Pienellä ja aikuiselle:
     lapsi lukee kuplan kuvista, joten lause ei korvaa kuplaa vaan seuraa
     sitä. ⛔ Älä kirjoita lausetta koodiin — se on datassa (`toive`),
     koska sama lause on äänitiedoston sisältö. */
  var toiverivi = e('div', 'vaaka__toive');
  paikka.appendChild(toiverivi);

  /* ---- vaaka ---- */
  var kehys = e('div', 'vaaka');
  var jalusta = e('img', 'vaaka__jalusta');
  jalusta.src = 'kuvat/' + (/\.webp$/.test(o.jalustakuva || '')
                            ? o.jalustakuva : 'luukku-11-jalusta.webp');
  jalusta.alt = '';
  kehys.appendChild(jalusta);

  /* ⚠️ KEINU ON OMA KERROS, EIKÄ SE OLE KOSMETIIKKAA. Kallistuskulma on
     vivun INLINE-tyylissä, ja keikahdusanimaatio asettaa saman
     `transform`-ominaisuuden — animaatio voittaisi inline-tyylin ja vaaka
     hyppäisi suoraksi juuri väärästä täytteestä. Siksi kulma ja keikahdus
     ovat eri elementeissä. */
  var keinu = e('div', 'vaaka__keinu');
  var vipu = e('div', 'vaaka__vipu');
  var vipukuva = e('img', 'vaaka__vipukuva');
  vipukuva.src = 'kuvat/' + (/\.webp$/.test(o.vipukuva || '')
                             ? o.vipukuva : 'luukku-11-vipu.webp');
  vipukuva.alt = '';
  vipu.appendChild(vipukuva);

  function kuppi(nimi, paikkaProsentit) {
    var k = e('div', 'vaaka__kuppi vaaka__kuppi--' + nimi);
    k.style.left = paikkaProsentit[0] + '%';
    k.style.top = paikkaProsentit[1] + '%';
    vipu.appendChild(k);
    return k;
  }
  var vasen = kuppi('vasen', kupit.vasen);
  var oikea = kuppi('oikea', kupit.oikea);
  keinu.appendChild(vipu);
  kehys.appendChild(keinu);
  /* ---- työpizza vaa'an keskellä (P93 D.1) ----
     ⚠️ KEHYKSESSÄ EIKÄ KEINUSSA: keinu kallistuu, ja kallistuvan kerroksen
     sisällä pizza kiertyisi mukana — ja juuri silloin kun vaaka on
     tasapainossa, eli kulma on 0 eikä virhettä näkisi kuvasta. */
  var tyopizza = pizzaPohja('vaaka__pizza vaaka__pizza--piilossa');
  kehys.appendChild(tyopizza);
  paikka.appendChild(kehys);

  /* Laatikko istuu vasemmassa kupissa, ja valmis pizza ilmestyy sen
     pohjalle (P91 kohta 6).
     ⚠️ SAMA KEHYS KUIN LUUKUSSA 10 (`laatikko10`), koska pizzan paikka
     laatikon pohjalla on siellä MITATTU kolmesta eri muotoisesta
     laatikkokuvasta (`asetaLaatikkoPizza`). Oma kopio laskennasta olisi
     toinen paikka, josta korjaus osuisi vain toiseen.
     ⛔ Laatikkoa eikä sen pohjaa piirretä koodilla (P47). */
  var laatikko = e('div', 'laatikko10');
  var laatikkokuva = e('img', 'laatikko10__kuva');
  laatikkokuva.alt = 'Pizzalaatikko istuu vaa’an kupissa.';
  laatikko.appendChild(laatikkokuva);
  var laatikkoPizza = pizzaPohja('laatikko10__pizza laatikko10__pizza--piilossa');
  laatikko.appendChild(laatikkoPizza);
  vasen.appendChild(laatikko);
  /* ⚠️ VASTA KUN KUVA ON LADANNUT: ennen sitä `naturalWidth` on 0 ja pizzan
     paikka jäisi laskematta. Laatikkokuva vaihtuu joka kierroksella. */
  var asetaPizza = function () { asetaLaatikkoPizza(laatikkokuva, laatikkoPizza); };
  laatikkokuva.addEventListener('load', asetaPizza);
  if (window.ResizeObserver) new ResizeObserver(asetaPizza).observe(laatikkokuva);

  /* ---- vaa'an näyttö: yhtälö, jossa paikat täyttyvät ---- */
  /* ⚠️ `sailyta` LISATAAN VASTA KUN ENSIMMAINEN YHTALO ON VALMIS
     (`valmisKierros`). 📐 Mitattu 10.12.2026: kun lapsi painoi «Ohita
     tehtava» heti, kuittaukseen jai `10 = ___ + ___` ja sen alle
     «Poksi taytti laatikoiden toiveet.» — tyhja yhtalo esitettiin
     tuloksena. P77 sailyttaa LAPSEN TYON, ei tehtavan pohjaa. */
  var naytto = e('div', 'vaakanaytto');
  naytto.setAttribute('aria-live', 'polite');
  paikka.appendChild(naytto);

  /* ---- täytenapit ----
     ⚠️ TIIVIIT NAPIT (`tayte10`), EIVÄT NIMELLISET (P90 A.2). 📐 Mitattu
     luukussa 10: kymmenen nimellistä nappia on 390 px:n ruudulla noin
     700 px korkea, ja silloin kupla ja vaa'an näyttö ovat eri näkymässä
     kuin napit — P91 kohta 8 vaatii päinvastaista. Luokka on luukun 10
     peruja, ja se on nyt kahden luukun yhteinen; ⛔ älä tee tästä kopiota
     nimellä `tayte11`, se olisi sama sääntö kahdessa paikassa. */
  var taytteet = e('div', 'taytteet taytteet10');
  var napit = {};
  apu.taytteet.forEach(function (t) {
    var n = e('button', 'tayte10');
    n.type = 'button';
    n.appendChild(tayteKuva(t, 30));
    /* ARVOT NÄKYVÄT TÄYTENAPEISSA (P2): 11 on laskuluukku. */
    n.appendChild(e('span', 'tayte10__arvo', String(t.arvo)));
    /* ⚠️ NIMI EI KATOA RUUDUNLUKIJALTA vaikka se katoaa ruudulta. */
    n.setAttribute('aria-label', t.nimi + ', arvo ' + t.arvo);
    n.setAttribute('aria-pressed', 'false');
    n.addEventListener('click', function () { napauta(t.arvo); });
    napit[t.arvo] = n;
    taytteet.appendChild(n);
  });
  paikka.appendChild(taytteet);

  /* ---- robotin sanat ----
     ⚠️ YKSI LÄHDE: sanat ja kehys ovat datassa (`luvut`, `plus`,
     `yhtaSuuri`, `robotti`), koska sama lause on myöhemmin äänitiedoston
     sisältö. Koodiin kirjoitettu sana alkaisi kertoa eri asiaa kuin ääni. */
  function sanoin(arvot) {
    var luvut = o.luvut || [];
    return arvot.map(function (a) { return luvut[a - 1] || String(a); });
  }
  function lausekkeeksi(arvot) {
    return sanoin(arvot).join(' ' + (o.plus || 'PLUS') + ' ');
  }
  /* ⚠️ ÄÄNITIEDOSTON NIMI JOHDETAAN SANASTA, EI TOISESTA LISTASTA. Sama
     `luvut`-taulukko on sekä ruudun teksti että äänen sisältö; kaksi listaa
     ajautuisi erilleen juuri siinä kohdassa jossa robotti sanoisi eri asian
     kuin ruudulla lukee. «YHTÄ SUURI» → `yhta-suuri`. */
  function aaneksi(sana) {
    /* ⚠️ POIKKEUS ON DATASSA, EI KOODISSA (P92.5): Marko vaihtoi sanan
       «YHTÄ SUURI» → «YHTÄ SUURI KUIN», mutta tiedosto pysyi nimellä
       `yhta-suuri.m4a`. Ilman tätä karttaa johdettu nimi olisi
       `yhta-suuri-kuin`, jota ei ole — ja puuttuva ääni on HILJAISUUTTA
       (P36), eli yhtäsuuruusmerkki olisi jäänyt robotilta sanomatta
       ilman että mikään kaatuu. ⛔ Älä kirjoita poikkeusta tähän
       funktioon: silloin se olisi koodissa ja sana datassa. */
    var kartta = o.robottiAanet || {};
    if (kartta[sana]) return kartta[sana];
    return String(sana).toLowerCase()
      .replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/\s+/g, '-');
  }
  function robotinAanet(k, arvot) {
    var sanat = sanoin([k.arvo]).concat([o.yhtaSuuri || 'YHTÄ SUURI']);
    sanoin(arvot).forEach(function (s, i) {
      if (i > 0) sanat.push(o.plus || 'PLUS');
      sanat.push(s);
    });
    var nimet = sanat.map(function (s) { return 'robotti/' + aaneksi(s); });
    /* Lopputunniste on tiedoston nimi eikä lapsen näkemä sana, joten se on
       koodissa kuten `tehtava-11-1`. Kehyslause `o.robotti` on ruudun
       teksti; tämä on sen äänivastine. */
    nimet.push('robotti/robotti-ilmoitti');
    return nimet;
  }
  function robotinSanat(k, arvot) {
    var yhtalo = sanoin([k.arvo])[0] + ' ' + (o.yhtaSuuri || 'YHTÄ SUURI')
      + ' ' + lausekkeeksi(arvot);
    return (o.robotti || '– {YHTALO}, robotti ilmoitti.')
      .replace('{YHTALO}', yhtalo);
  }

  /* ---- piirto ---- */
  /* ⚠️ KUPLA KERTOO KOKO TOIVEEN, EI VAIN TUNNETTUA TÄYTETTÄ (P93 A.1).
     Marko 11.12.2026: «Näissä olisi kaikissa hyvä olla sanottuna se, että
     esim. katkarapu ja kaksi tuntematonta.» Tunnettu täyte on
     TÄYSVÄRINEN: himmennys merkitsi «tämä on jo saatu», ja C.2:n jälkeen
     se on kupissa alusta asti — himmennys olisi ollut päällä aina.
     Tuntemattomat ovat kysymysmerkkipaikkoja SAMAA MUOTOA kuin yhtälön
     tyhjät paikat, jotta lapsi näkee ne samoiksi asioiksi. */
  function piirraKupla() {
    var k = nyt();
    kupla.textContent = '';
    toiverivi.textContent = '';
    if (!k) { kupla.hidden = true; toiverivi.hidden = true; return; }
    kupla.hidden = false;
    toiverivi.hidden = !k.toive;
    var t = tayteArvolla(k.kupla);
    var s = e('span', 'kupla10__tayte');
    if (t) s.appendChild(tayteKuva(t, 38));
    kupla.appendChild(s);
    for (var j = 1; j < k.paikkoja; j += 1) {
      kupla.appendChild(e('span', 'kupla10__tuntematon', '?'));
    }
    kupla.setAttribute('aria-label', k.toive
      || ('Laatikko sanoi yhden täytteen: ' + ((t || {}).nimi || k.kupla)));
    if (k.toive) toiverivi.textContent = k.toive;
  }

  /* Täytenappi näyttää valinnan (P93 C.1). ⚠️ Kuplan oma täyte on kupissa
     alusta asti ja sen nappi on valittu ja LUKITTU (C.2) — siksi lapsi ei
     voi edes yrittää tuplatäytettä, ja `napauta`n tuplasuoja jää
     varmistukseksi jota kukaan ei näe (C.3). */
  function piirraNapit() {
    var k = nyt();
    apu.taytteet.forEach(function (t) {
      var n = napit[t.arvo];
      var valittu = valitut.indexOf(t.arvo) >= 0;
      var lukittu = !!k && t.arvo === k.kupla;
      n.classList.toggle('tayte10--valittu', valittu);
      n.setAttribute('aria-pressed', valittu ? 'true' : 'false');
      n.setAttribute('aria-label', t.nimi + ', arvo ' + t.arvo
        + (lukittu ? ', laatikon oma toive'
                   : valittu ? ', valittu — napauta ottaaksesi pois' : ''));
    });
  }

  function piirraKuppi() {
    oikea.textContent = '';
    valitut.forEach(function (a) {
      var t = tayteArvolla(a);
      if (t) oikea.appendChild(tayteKuva(t, 26));
    });
    oikea.setAttribute('aria-label', valitut.length
      ? 'Vaa’an toisella puolella arvo ' + summa(valitut)
      : 'Vaa’an toinen puoli on tyhjä');
  }

  /* ⚠️ TULEVAA KIERROSTA EI PALJASTETA: näytöllä on tähän asti mitatut
     toiveet, ei koko lista. Muuten lapsi näkisi kolmannen laatikon arvon
     ennen kuin se on istahtanut vaakaan. */
  function piirraNaytto() {
    naytto.textContent = '';
    kierrokset.forEach(function (k, i) {
      if (i > kohta) return;
      var rivi = e('div', 'vaakanaytto__rivi'
        + (i < kohta ? ' vaakanaytto__rivi--valmis' : ''));
      rivi.appendChild(e('span', 'vaakanaytto__arvo', String(k.arvo)));
      rivi.appendChild(document.createTextNode(' = '));
      var arvot = i < kohta ? (tehdyt[i] || []) : valitut;
      for (var j = 0; j < k.paikkoja; j += 1) {
        if (j) rivi.appendChild(document.createTextNode(' + '));
        var a = arvot[j];
        var aukko = e('span', 'vaakanaytto__aukko',
                      a === undefined ? '' : String(a));
        if (a !== undefined) aukko.classList.add('vaakanaytto__aukko--tayttyi');
        rivi.appendChild(aukko);
      }
      naytto.appendChild(rivi);
    });
  }

  function piirraKulma() {
    var k = nyt();
    var tarve = k ? k.arvo : 1;
    /* ⚠️ KULMA ON SUHTEELLINEN, EI KERROIN. Vanha versio oli
       `(s - tarve) * 2,2` rajattuna 11 asteeseen — ja silloin kaikki pienet
       summat antoivat saman −11 asteen: lapsi lisäsi täytteen eikä vaaka
       liikahtanut. Vaa'an asento on tämän tehtävän päättelypalaute, joten
       sen on liikuttava joka napautuksesta. */
    var kulma = Math.max(-11, Math.min(11,
      (summa(valitut) - tarve) / tarve * 11));
    vipu.style.transform = 'rotate(' + kulma + 'deg)';
    vasen.style.transform = 'translate(-50%,-50%) rotate(' + (-kulma) + 'deg)';
    oikea.style.transform = 'translate(-50%,-50%) rotate(' + (-kulma) + 'deg)';
    kehys.classList.toggle('vaaka--tasapainossa', tasapainossa());
  }

  function piirraLaatikko() {
    var k = nyt();
    if (!k) return;
    var polku = 'kuvat/' + k.laatikkokuva;
    if (laatikkokuva.getAttribute('src') !== polku) {
      laatikkokuva.setAttribute('src', polku);
    }
  }

  function piirra() {
    piirraLaatikko();
    piirraKupla();
    piirraKuppi();
    piirraNapit();
    piirraNaytto();
    piirraKulma();
    /* 🔴 PALAUTEKENTTÄ ON TYHJÄ ENNEN ROBOTIN VASTAUSTA (P93 B.1 ja B.2).
       Marko 11.12.2026: «Otsikko on suhteessa tosi iso tässä kuvassa» — ja
       ohjetta oli KAKSI riviä päällekkäin: tehtävän ohje («Täytä vaa'an
       toinen puoli…») ja sen alla sama asia toisin sanoin («Napauta
       täytteitä vaa'an tyhjälle puolelle»), yhteensä ne neljä riviä jotka
       hän laski. ⛔ Älä palauta kumpaakaan tekstiä: ohje on ylempänä ja
       äänitettynä, «ota pois» on napin valinta-tilassa ja
       `aria-label`issa, ja tämä kenttä on robotin vastausta varten —
       `tiivistaVuoro` poimii sen kuittaukseen. */
    kerro(palaute, '');
  }

  /* ---- lapsen napautus ---- */
  function tasapainossa() {
    var k = nyt();
    return !!k && valitut.length === k.paikkoja
      && summa(valitut) === k.arvo && valitut.indexOf(k.kupla) >= 0;
  }

  /* ⛔ EI TEKSTIÄ VÄÄRÄSTÄ TÄYTTEESTÄ. Vaaka keikahtaa ja kupla sykähtää —
     maailma reagoi, eikä kukaan arvostele.
     ⚠️ Luokka poistetaan ennen uutta lisäystä, muuten toinen peräkkäinen
     hylkäys ei näyttäisi miltään: sama animaatio ei käynnisty uudelleen,
     jos luokka on jo päällä. */
  function keikahda() {
    kehys.classList.remove('vaaka--keikahdus');
    kupla.classList.remove('kupla10--syke');
    void kehys.offsetWidth;
    kehys.classList.add('vaaka--keikahdus');
    kupla.classList.add('kupla10--syke');
  }

  function napauta(arvo) {
    var k = nyt();
    if (ohi || lukko || !k) return;
    /* ⛔ LAATIKON OMA TOIVE EI LÄHDE KUPISTA (P93 C.2). Se ei ole virhe
       vaan asia joka on päätetty, joten vaaka ei keikahda — mitään ei
       tapahdu. */
    if (arvo === k.kupla) return;
    var i = valitut.indexOf(arvo);
    if (i >= 0) {                       // sama täyte uudelleen: ota pois
      valitut.splice(i, 1);
      piirra();
      return;
    }
    if (valitut.length >= k.paikkoja) { keikahda(); return; }
    if (summa(valitut) + arvo > k.arvo) { keikahda(); return; }
    /* ⛔ TÄSSÄ OLI KOLMAS KIELTO: «viimeistä paikkaa ei saa täyttää,
       jos laatikon oma toive puuttuu». Se poistettiin P93 C.2:n myötä,
       koska siitä tuli TAVOITTAMATON: `aloitaKierros` panee laatikon oman
       täytteen kuppiin, ja tämän funktion ensimmäinen ehto estää sen
       poistamisen — eli `valitut` ei voi olla ilman sitä. Sääntö on yhä
       voimassa, mutta se on nyt rakenteessa eikä vartiossa. ⚠️ Älä
       palauta ehtoa: vartio jonka ehto ei voi toteutua näyttää
       suojaukselta eikä ole sellainen, eikä mikään koe voi laueta siitä. */
    valitut.push(arvo);
    piirra();
    if (tasapainossa()) valmisKierros();
  }

  /* ---- tasapaino: robotti lukee yhtälön ja pizza paistuu ---- */
  function valmisKierros() {
    var k = nyt();
    lukko = true;
    tehdyt[kohta] = valitut.slice();
    naytto.classList.add('sailyta');   // nyt naytossa on lapsen omaa
    apu.taytteet.forEach(function (t) { napit[t.arvo].disabled = true; });
    kerro(palaute, robotinSanat(k, valitut), true);
    if (apu.tallennaLauseke) apu.tallennaLauseke(lausekkeeksi(valitut));
    /* Pizza paistuu ja laatikko saa sen (P91 kohta 6). ⚠️ Palojen määrä on
       täytteen arvo (`levitaPohjalle` oletus), joten pizzan voi laskea. */
    /* ---- P93 D.1: PIZZA TEHDÄÄN NÄKYVÄSTI JA SE MENEE LAATIKKOON ----
       Marko 11.12.2026: «Valmiit pizzat ei osu niihin laatikoihin, jotka on
       siellä vaakakupissa. Se on nyt niin huomaamaton, että sitä ei edes
       oikein näe.» Ennen tätä pizza ilmestyi suoraan laatikon pohjalle,
       noin 30 px leveänä, kahden kupin välissä.

       Neljä vaihetta: täytteet nousevat kupista ISOLLE pohjalle vaa'an
       keskelle · pizza paistuu (hehku) · liukuu laatikkoon · laatikko
       pitää sen näkyvissä 1,5 s ennen seuraavaa.
       ⚠️ SIIRTO MITATAAN (sama kuvio kuin luukussa 10): matka riippuu
       ruudun leveydestä, joten sitä ei voi kirjoittaa CSS:ään. */
    var paistettu = false;
    var PAISTO = 800, LIUKU = 620, PITO = 1500;
    function paista() {
      if (paistettu || ohi) return;
      paistettu = true;
      levitaPohjalle(tyopizza, apu.taytteet, valitut.slice(),
                     summa(valitut) * 7 + 3);
      tyopizza.classList.remove('vaaka__pizza--piilossa');
      tyopizza.classList.add('vaaka__pizza--nousee');
      /* Täytteet lähtivät kupista pizzalle. ⛔ `valitut` EI muutu: yhtälö
         ja robotin lause lukevat siitä, ja tyhjennys nollaisi molemmat. */
      oikea.textContent = '';
      setTimeout(hehkuu, 420);
    }
    function hehkuu() {
      if (ohi) return;
      tyopizza.classList.add('vaaka__pizza--paistuu');
      setTimeout(liukuu, PAISTO);
    }
    function liukuu() {
      if (ohi) return;
      var pr = tyopizza.getBoundingClientRect();
      var sr = laatikkoPizza.getBoundingClientRect();
      if (pr.width && sr.width) {
        tyopizza.style.transformOrigin = 'top left';
        tyopizza.style.transform = 'translate(' + (sr.left - pr.left) + 'px,'
          + (sr.top - pr.top) + 'px) scale(' + (sr.width / pr.width) + ')';
      }
      tyopizza.classList.remove('vaaka__pizza--paistuu');
      tyopizza.classList.add('vaaka__pizza--laskeutuu');
      setTimeout(perilla, LIUKU);
    }
    function perilla() {
      if (ohi) return;
      laatikkoPizza.classList.remove('laatikko10__pizza--piilossa');
      levitaPohjalle(laatikkoPizza, apu.taytteet, valitut.slice(),
                     summa(valitut) * 7 + 3);
      laatikkokuva.classList.add('laatikko10__kuva--sulkee');
      /* Työpizza palaa paikalleen tyhjänä seuraavaa kierrosta varten.
         ⚠️ `levitaPohjalle` tyhjällä listalla, EI `textContent = ''`:
         tyhjän pohjan taustakuvan vaihtaa vain levitys itse. */
      tyopizza.classList.add('vaaka__pizza--piilossa');
      tyopizza.classList.remove('vaaka__pizza--laskeutuu');
      tyopizza.classList.remove('vaaka__pizza--nousee');
      tyopizza.style.transform = '';
      tyopizza.style.transformOrigin = '';
      levitaPohjalle(tyopizza, apu.taytteet, [], 17);
      /* 📐 P93 D.1: pito 1,5 s. ⛔ D.3: kuuntelutilassa seuraava kierros ei
         ala ennen kuin pizza on laatikossa — siksi `seuraava` on TÄMÄN
         ketjun päässä eikä omassa ajastimessaan. */
      setTimeout(seuraava, PITO);
    }
    /* ⚠️ PIZZA ODOTTAA ROBOTIN LAUSETTA (P92 kohta 4): muuten pizza on jo
       laatikossa kun robotti vasta sanoo, mistä se tehtiin. Ilman ääntä
       `soitaSanat` palauttaa `false`, ja silloin viive on 520 ms. */
    var puhe = apu.soitaSanat && apu.soitaSanat(robotinAanet(k, valitut));
    if (puhe && puhe.then) {
      puhe.then(paista);
      /* ⛔ ÄÄNI EI SAA JUMITTAA TEHTÄVÄÄ. Jos lupaus ei jostain syystä
         täyty, kierros ei vaihtuisi koskaan — ja lapsi jäisi katsomaan
         valmista yhtälöä ilman pizzaa.
         📐 20 s mitattu, ei arvattu: kahdeksan sanan lause (`KAHDEKSAN
         YHTÄ SUURI VIISI PLUS YKSI PLUS KAKSI`) kesti selaimessa 9,9 s
         taukoineen. ⛔ Älä laske tätä lähelle sitä — varaverkko joka
         laukeaa ajoissa katkaisee robotin kesken lausetta, ja se näyttää
         samalta kuin rikki mennyt ääni. */
      setTimeout(paista, 20000);
    } else {
      setTimeout(paista, 520);
    }
  }

  /* Kierros alkaa niin, että laatikon oma toive on jo kupissa (P93 C.2).
     ⚠️ Se on myös yhtälön ensimmäinen luku, joten `10 = 3 + ___` näkyy
     alusta asti — juuri se mitä kupla sanoo. */
  function aloitaKierros() {
    var k = nyt();
    valitut = k ? [k.kupla] : [];
  }

  function seuraava() {
    if (ohi) return;
    laatikkokuva.classList.remove('laatikko10__kuva--sulkee');
    kohta += 1;
    aloitaKierros();
    if (kohta >= kierrokset.length) {
      ohi = true;
      kupla.remove();
      /* ⚠️ TOIVERIVI LÄHTEE KUPLAN MUKANA: se on kuplan teksti, ja
         viimeisen kierroksen toive jäisi muuten ruudulle pyytämään
         jotain, joka on jo tehty. 📐 Mitattu ruudulta 11.12.2026. */
      toiverivi.remove();
      taytteet.remove();
      piirraNaytto();
      /* ⛔ PALAUTETTA EI TYHJENNETÄ: robotin viimeinen repliikki on hahmon
         vastaus lapsen työhön, ja `tiivistaVuoro` poimii sen kuittaukseen
         `palaute--iloinen`-luokasta. Tyhjennys hävittäisi sen. */
      lopeta(paikka, valmis);
      return;
    }
    lukko = false;
    apu.taytteet.forEach(function (t) { napit[t.arvo].disabled = false; });
    laatikkoPizza.classList.add('laatikko10__pizza--piilossa');
    levitaPohjalle(laatikkoPizza, apu.taytteet, [], 17);
    piirra();
    vieritaNakyviin(kupla, 'nearest');
    kerroToive(false);
  }

  /* ---- robotti sanoo toiveen ääneen (P93 A.2) ----
     Järjestys ensimmäisellä kierroksella: `tehtava-11-1` (ohje) →
     `tehtava-11-kierros-1` (toive). ⚠️ KETJUTETTU EIKÄ RINNAN: `soita`
     pysäyttää edellisen raidan, joten kaksi peräkkäistä kutsua jättäisi
     ohjeen kesken. Puuttuva tiedosto on hiljaisuus (P36) ja sen lupaus
     täyttyy heti, joten tämä toimii myös ennen äänitystä — kierros ei jää
     odottamaan ääntä jota ei ole. */
  function kerroToive(ensimmainen) {
    if (!apu.soitaOhje) return;
    var nimi = 'tehtava-11-kierros-' + (kohta + 1);
    /* ⛔ EI ILMOITETA OHJEEKSI NIMEÄ JOTA EI OLE ÄÄNITETTY. «Kuuntele
       uudelleen» soittaa sen ohjeen joka on nyt voimassa, joten puuttuva
       kierrosääni tekisi napista mykän — ja luukulla 11 napin takana on
       `tehtava-11-1`, joka on olemassa. Tämä on sama sääntö kuin se, joka
       piti koko kutsun pois siihen asti kunnes ohje oli äänitetty. */
    function toive() {
      if (ohi) return;
      if (!apu.onkoAani) { apu.soitaOhje(nimi); return; }
      apu.onkoAani(nimi).then(function (on) {
        if (on && !ohi) apu.soitaOhje(nimi);
      });
    }
    if (!ensimmainen) { toive(); return; }
    var p = apu.soitaOhje('tehtava-11-1');
    if (p && p.then) p.then(toive); else toive();
  }

  aloitaKierros();
  piirra();
  kerroToive(true);
};

/* ------------------------- 12 ja 18 · avaaminen yksi kerrallaan

   YKSI KONEISTO KAHDELLE LUUKULLE, ja se on tarkoituksellista: molemmissa
   lapsi avaa yksi kerrallaan asioita, joita on tietty määrä ja joista osa
   on jo auki. Kaksi lähes samanlaista funktiota olisi kaksi paikkaa, joista
   korjaus osuisi toiseen (`komponentit.py` mittaa juuri sitä).

     luukku 12  kaksitoista lämpöventtiiliä, neljä auki, yhdeksän tarvitaan
     luukku 18  kymmenen täytesäkkiä, kolme auki, kaksi avautuu itsesään

   ⚠️ EI LASKURIA EIKÄ «VIELÄ KOLME». Kumpikin tarina kysyy määrää
   («montako pitäisi vielä avata», «kuinka monta säkkiä oli vielä
   lukossa»), ja vastaus on se, minkä lapsi näkee itse: viimeisestä
   avauksesta maailma vastaa. Kalenteri ei laske lapsen puolesta.

   ⚠️ AVAUTUMINEN ON KUVITUSTA (tyylisääntö 7b), kahdella tavalla:
     `vipukuva`  oma kuva, joka KIERTYY neljänneskäännöksen (venttiili)
     `aukikuva`  runko VAIHTUU toiseen kuvaan (säkki)
   Väri ei kerro tilaa kummassakaan — asento tai kuva kertoo.

   ⚠️ ALUSSA AUKI OLEVAA EI VOI SULKEA. Ne eivät ole lapsen tekoja, ja
   niiden sulkeminen antaisi mahdollisuuden tehdä tehtävästä ratkeamaton. */
TEHTAVAT.avaa = function (paikka, o, luukku, valmis, apu) {
  var TYYLI = o.tyyli || 'osa';
  var MONTA = o.montaKaikki || 12;
  var TARVE = o.tarve || MONTA;
  var auki = (o.aukiAlussa || []).slice();
  var itsestaan = (o.itsestaan || []).slice();
  var ohi = false;
  var palaute = palauteKentta(paikka);

  var ruudukko = e('div', 'avaus avaus--' + TYYLI);
  var osat = [];

  /* ⚠️ VARAKUVAT OVAT ERI KUVIA, EIVÄT SAMA. Tilattu mutta saapumaton kuva
     jää varalle, ja jos avatun ja suljetun vara olisi sama tiedosto, tehtävän
     koneisto näyttäisi rikkinäiseltä («tilaa ei näe») vaikka vika on vain
     siinä että kuvaa ei ole vielä. Generaattori huutaa puuttuvasta kuvasta
     erikseen, joten tämä ei vaimenna mitään — se vain pitää mittauksen
     kohteena koneiston eikä kuvan toimitusta. */
  function kuvanNimi(avain, vara) {
    return 'kuvat/' + (/\.webp$/.test(o[avain] || '') ? o[avain] : vara);
  }
  var VARA_KIINNI = 'pizzapohja.webp';
  var VARA_AUKI = 'pizzapohja-tyhja.webp';

  for (var i = 0; i < MONTA; i++) {
    (function (nro) {
      var alussa = auki.indexOf(nro) >= 0;
      var n = e('button', 'avaus__osa' + (alussa ? ' avaus__osa--auki' : ''));
      n.type = 'button';
      var runko = e('img', 'avaus__runko');
      runko.src = alussa && o.aukikuva
        ? kuvanNimi('aukikuva', VARA_AUKI)
        : kuvanNimi('runkokuva', VARA_KIINNI);
      runko.alt = '';
      n.appendChild(runko);
      if (o.vipukuva) {
        var vipu = e('img', 'avaus__vipu');
        vipu.src = kuvanNimi('vipukuva', VARA_AUKI);
        vipu.alt = '';
        n.appendChild(vipu);
      }
      n.setAttribute('aria-label', alussa ? o.sanat.auki : o.sanat.kiinni);
      n.setAttribute('aria-pressed', alussa ? 'true' : 'false');
      n.disabled = alussa;
      n.addEventListener('click', function () { avaaOsa(n, nro, true); });
      osat.push(n);
      ruudukko.appendChild(n);
    })(i);
  }
  paikka.appendChild(ruudukko);

  function avaaOsa(n, nro, lapsen) {
    if (ohi || n.classList.contains('avaus__osa--auki')) return;
    n.classList.add('avaus__osa--auki');
    n.setAttribute('aria-pressed', 'true');
    n.setAttribute('aria-label', o.sanat.auki);
    n.disabled = true;
    if (o.aukikuva) n.querySelector('.avaus__runko').src = kuvanNimi('aukikuva', VARA_AUKI);
    auki.push(nro);
    if (auki.length < TARVE) {
      /* ⚠️ VAIN JOS ON SANOTTAVAA: tyhjä teksti pyyhkisi alkuohjeen
         ensimmäisestä napautuksesta, ja «napauta seuraavaa» viisi kertaa
         olisi melua. */
      if (lapsen && o.vastaukset.kesken) kerro(palaute, o.vastaukset.kesken);
      return;
    }
    ohi = true;
    osat.forEach(function (x) { x.disabled = true; });
    ruudukko.classList.add('avaus--valmis');
    kerro(palaute, o.vastaukset.valmis, true);
    /* ⚠️ EI AJASTINTA (P57, Marko 4.12.2026 — luukun 18 säkki on päätöksen
       oma esimerkki). Viimeinen napautus vaihtaa säkin kuvan auki-kuvaan,
       eikä ruudukossa ole `sailyta`-luokkaa, joten `tiivistaVuoro` purkaa
       avatut säkit. 1,6 s oli kaikki aika, jonka lapsi sai katsoa sitä
       mitä hän juuri avasi. Nyt lopputulos jää, kunnes hän jatkaa.
       📐 Mitattu 4.12.2026: tiedostossa oli 21 vuoroa jatkavaa ajastinta,
       ja `lukko` ja tämä ovat ainoat kaksi, joissa ajastinta edeltää
       kuvanvaihto (`o.aukikuva`). Muissa 19:ssä sitä edeltää tilaluokka
       tai viesti, ja viesti siirtyy kuittauksena tarinaan — ne eivät siis
       ole sama asia, ⛔ älä muuta niitä yhtenäisyyden vuoksi. */
    lopeta(paikka, valmis);
  }

  /* Tarinan omat avautumiset: ne eivät ole lapsen tekoja, joten ne tapahtuvat
     itsestään ja näkyvät — luukussa 18 kaksi apinaa suostuu avaamaan omansa. */
  itsestaan.forEach(function (nro, j) {
    setTimeout(function () {
      if (ohi) return;
      var n = osat[nro];
      if (n) avaaOsa(n, nro, false);
    }, (o.itseViive || 800) + j * (o.itseVali || 700));
  });

  kerro(palaute, o.vastaukset.alku || '');
};

/* --------------------------------------- 12 · venttiilit ja uuni (P95)

   ⚠️ OMA FUNKTIO, VAIKKA VENTTIILI ON SAMA KUIN ENNEN. Luukku 12 käytti
   `TEHTAVAT.avaa`a yhdessä luukun 18 kanssa 11.12.2026 asti, ja siihen
   koneistoon tämä ei mahdu: siellä avaaminen on yksisuuntaista, tässä
   lapsi avaa JA sulkee, savu kääntää kaksi takaisin kiinni ja koko
   asetelma palaa alkuun jokaisen yrityksen jälkeen. ⛔ Älä yhdistä näitä
   takaisin — P95 sanoo sen itse: «Luukku 18 ei saa muuttua.»
   Venttiilin ULKOASU on silti yhteinen (`.avaus__osa`, `.avaus__vipu`),
   koska neljänneskäännös on sama asia molemmissa.

   ⚠️ SÄÄNTÖÄ EI KERROTA. Tarina kertoo vain, että uuni tarvitsee
   TÄSMÄLLEEN yhdeksän avointa venttiiliä. Sen, että savu jäädyttää aina
   kaksi viimeksi avattua, lapsi hoksaa kokeilemalla — Marko 11.12.2026:
   «Miksi basso sen sanoo, jos ajatus on, että lapsi sen hoksaa?» Siksi
   täällä ei ole laskuria, ei «vielä kaksi» eikä mitään tekstiä, joka
   kertoisi montako avataan. Kolmannen epäonnistuneen yrityksen jälkeen
   Poksi sanoo mitä savu tekee — ei sitä, montako venttiiliä avataan.

   ⚠️ EI «VÄÄRIN» EIKÄ «YRITÄ UUDELLEEN». Uuni yskäisee tai pihisee, ja
   mittarin neula jää siniselle tai punaiselle. Tekstikenttään jää
   maailman oma lause («Uuni jäi kylmäksi.»), koska uunin ilme ja neulan
   asento eivät välity ruudunlukijalle — se on sama tieto, ei arvosana.

   ⚠️ YRITYS ALKAA AINA SAMASTA KOHDASTA. Epäonnistumisen jälkeen jää
   sulaa ja venttiilit palaavat alkutilaan. Ilman sitä lapsi joutuisi
   laskemaan, mitä edellinen yritys jätti jäljelle — ja tehtävä voisi
   ajautua tilaan, josta yhdeksään ei enää pääse.

   📐 Laskelma, joka tekee tehtävästä ratkeavan: alussa auki neljä, savu
   vie kaksi, joten lapsen on avattava seitsemän (4 + 7 − 2 = 9).
   Suljettavia on kahdeksan, joten seitsemän mahtuu. */
TEHTAVAT.uuni = function (paikka, o, luukku, valmis, apu) {
  var MONTA = o.montaKaikki || 12;
  var TARVE = o.tarve || 9;
  var JAATYY = o.jaatyy === undefined ? 2 : o.jaatyy;
  var APU_KUN = o.apuKun || 3;
  var ALUSSA = (o.aukiAlussa || []).slice();

  /* Yrityksen vaiheet. Savu ensin, sitten neula — siinä järjestyksessä
     lapsi näkee SYYN ennen seurausta. */
  /* P97: savu kestää noin 1,5 s, ja VASTA sen jälkeen viisari kääntyy.
     Jäätyminen osuu hetkeen, jona pilvi on venttiilien päällä (0,7 s) —
     muuten lapsi näkisi jään ennen kuin savu on tullut. */
  var SAVU = 700, SAVU_KESTO = 1500, NEULA = 800, PITO = 1300;

  /* ---- P96: MITAT LUETTU TAUSTAKUVASTA, EI ARVATTU ----
     📐 Mitattu 11.12.2026 `luukku-12-tausta-kylma.webp`:stä (1024 x 1536)
     etsimällä tummat kolot ja kultainen kehä pikseleittäin:
       kolojen keskipisteet  x 0,185 · 0,395 · 0,604 · 0,813 W
                             y 0,225 · 0,363 · 0,501 H   (ero alle 0,3 %
                             P96:n antamiin lukuihin)
       mittarin kehä         keskipiste 0,777 W · 0,753 H, säde 0,201 W
       värivyöhykkeet        sininen −88°…−34°, vihreä −33°…+34°,
                             punainen +34°…+88° (pystysuorasta)
     ⛔ Älä kirjoita näitä uudelleen silmällä. Jos taustakuva vaihtuu,
     mittaa se uudelleen samalla tavalla — kolo on kuvan tummin ympyrä
     ja kehä sen kirkkain kulta. */
  var SAR = [18.5, 39.5, 60.4, 81.3];
  var RIV = [22.5, 36.3, 50.1];
  var MITTARI_X = 77.7, MITTARI_Y = 75.3;

  var ohi = false, kaynnissa = false, epaonnistumisia = 0, vihjeAnnettu = false;
  var savuKerrottu = false;   // P97: kertojan repliikki vain ensimmäisellä
  var omat = [];              // lapsen avaamat, avausjärjestyksessä
  var palaute = palauteKentta(paikka);

  /* P96 kohta 1: «Tehtävän alue on taustakuva koko leveydeltä (ei
     kermanväristä korttia sen takana)». `vuoro-reunasta` kertoo myös
     vartijalle, että tämä ulottuu kortin reunoihin tarkoituksella. */
  var kehys = e('div', 'uuni12 vuoro-reunasta');
  paikka.appendChild(kehys);
  /* P97 kohta 2: kertojan rivi tehtäväalueen ALLA, oma kenttänsä. ⛔ Ei
     palautekenttään: siihen tulee yrityksen tulos («Uuni jäi kylmäksi»),
     ja savun lause katoaisi sekunnissa sen alle. */
  var savuteksti = e('p', 'palaute palaute--ohje uuni12__savuteksti');
  paikka.appendChild(savuteksti);
  /* ⛔ ÄLÄ KÄYTÄ `kerro`a TÄHÄN. 📐 Mitattu 11.12.2026: `kerro` kirjoittaa
     `className`in kokonaan uusiksi («palaute palaute--ohje»), jolloin
     `uuni12__savuteksti` katoaa — kenttä oli ruudulla mutta sitä ei
     löytänyt mikään valitsin, ja vartijan väite oli punainen vaikka
     teksti näkyi. */
  function savuSana(t) { savuteksti.textContent = t; }

  /* ⚠️ TAUSTA ON KOKO NÄKYMÄ, EI KEHYS SEN YMPÄRILLÄ (P96). Marko
     11.12.2026 klo 21.28: «Tämä on nyt tehtävänä aivan todella ruma eikä
     tästä ymmärrä yhtään mitä pitäisi tehdä tai mitä tuo kuvitus
     tarkoittaa.» Edellinen versio kokosi näkymän paloista: samannäköiset
     kultaventtiilit, päiväkuvasta värjätty uuni ja selittämätön
     väripalkki. Nyt tehtaan seinä, venttiilitaulu, uuni ja mittari ovat
     YHTÄ kuvaa, ja vain liekit vaihtuvat. */
  var TAUSTAT = {
    kylma: 'luukku-12-tausta-kylma.webp',
    lammin: 'luukku-12-tausta-lammin.webp',
    kuuma: 'luukku-12-tausta-kuuma.webp'
  };
  var VENTTIILIT = {
    kiinni: 'luukku-12-venttiili-kiinni.webp',
    auki: 'luukku-12-venttiili-auki.webp',
    jaassa: 'luukku-12-venttiili-jaassa.webp'
  };
  var VIISARI = 'luukku-12-viisari.webp';
  var SAVUKUVA = 'luukku-12-savu.webp';
  /* P97 kohta 2, Markon oma lause. ⚠️ Teksti on vakiona eikä datassa,
     koska `tehtavat.json` kääntyy `tarina.js`:ksi generaattorilla, ja
     käsikirjoitus on 11.12. toisen istunnon työn alla — datan muutos
     ajaisi generaattorin kesken sitä. `o.savuTeksti` ohittaa tämän
     heti, kun koordinaattori siirtää lauseen dataan. */
  var SAVU_LAUSE = 'Voi ei! Ahneuden savu jäädytti venttiilejä.';
  /* Esilataus: tilan vaihtuessa kuva on jo muistissa eikä välähdä. */
  [TAUSTAT.kylma, TAUSTAT.lammin, TAUSTAT.kuuma, VENTTIILIT.kiinni,
   VENTTIILIT.auki, VENTTIILIT.jaassa, VIISARI, SAVUKUVA].forEach(function (nimi) {
    var esi = new Image();
    esi.src = 'kuvat/' + nimi;
  });

  var tausta = e('img', 'uuni12__tausta');
  tausta.src = 'kuvat/' + TAUSTAT.kylma;
  tausta.alt = '';
  tausta.setAttribute('aria-hidden', 'true');
  kehys.appendChild(tausta);

  /* ⛔ SAVU ON KUVA, EI KOODATTU PILVI (P97, Marko 11.12.2026 klo 21.44).
     Savu tulee vasemmalta, lukituista säkeistä — sama suunta kuin
     päiväkuvassa. Kuva liikkuu RAJATUN kerroksen sisällä: ilman sitä
     sisääntulo ja haihtuminen veisivät pilven kortin reunan yli, ja
     vartija nappaa sen (P76 kohta 1). */
  var savutie = e('div', 'uuni12__savutie');
  savutie.setAttribute('aria-hidden', 'true');
  var savu = e('img', 'uuni12__savu');
  savu.src = 'kuvat/' + SAVUKUVA;
  savu.alt = '';
  savutie.appendChild(savu);
  kehys.appendChild(savutie);

  /* ---- venttiilit koloihinsa ---- */
  var osat = [];
  for (var i = 0; i < MONTA; i++) {
    (function (nro) {
      var n = e('button', 'avaus__osa uuni12__venttiili');
      n.type = 'button';
      n.style.left = SAR[nro % SAR.length] + '%';
      n.style.top = RIV[Math.floor(nro / SAR.length)] + '%';
      var kuva = e('img', 'uuni12__venttiilikuva');
      kuva.src = 'kuvat/' + VENTTIILIT.kiinni;
      kuva.alt = '';
      n.appendChild(kuva);
      n.kuva = kuva;
      n.addEventListener('click', function () { napauta(nro); });
      osat.push(n);
      kehys.appendChild(n);
    })(i);
  }

  /* ---- uuni: läpinäkyvä napautusalue taustakuvan uunin päällä ---- */
  var uuninappi = e('button', 'uuni12__uuni');
  uuninappi.type = 'button';
  uuninappi.setAttribute('aria-label', o.sanat.uuni || 'Käynnistä uuni');
  uuninappi.disabled = true;
  uuninappi.addEventListener('click', kaynnista);
  kehys.appendChild(uuninappi);

  /* ---- mittarin neula ----
     ⛔ VIISARI ON KUVA, EI KOODATTU VIIVA (P96 kohta 3, Marko 11.12.2026
     klo 21.35: «kuvat ChatGPT:ltä, kuten on sovittu» — sama P47:n sääntö
     kuin muuallakin). Kuva osoittaa suoraan ylös ja nivel on täsmälleen
     kuvan keskellä, joten kierto kuvan keskipisteen ympäri on viisarin
     kierto nivelen ympäri. */
  var neula = e('img', 'uuni12__neula');
  neula.src = 'kuvat/' + VIISARI;
  neula.alt = '';
  neula.setAttribute('role', 'img');
  neula.setAttribute('aria-label', o.sanat.mittari || 'Uunin lämpömittari');
  neula.style.left = MITTARI_X + '%';
  neula.style.top = MITTARI_Y + '%';
  kehys.appendChild(neula);

  /* P96 kohta 3: 9 -> 0° (vihreä) · alle 9 -> −45° − (8−n)·8° (sininen)
     · yli 9 -> +45° + (n−10)·15° (punainen). Mitatut värirajat ovat
     ±34°, joten jokainen arvo osuu omaan vyöhykkeeseensä. */
  function kulma(n) {
    if (n === TARVE) return 0;
    if (n < TARVE) return -45 - (TARVE - 1 - n) * 8;
    return 45 + (n - TARVE - 1) * 15;
  }
  function asetaNeula(n) {
    neula.style.setProperty('--kulma', kulma(n).toFixed(1) + 'deg');
  }
  /* ⚠️ MITTARI NÄYTTÄÄ VIIMEKSI MITATUN, EI SEN HETKISTÄ MÄÄRÄÄ. Neula
     ei seuraa napautuksia — muuten lapsi näkisi vastauksen ennen
     yritystä, eikä savun sääntöä tarvitsisi oivaltaa. */
  asetaNeula(ALUSSA.length);

  /* ---- venttiilien tila ---- */
  function auki(nro) {
    return ALUSSA.indexOf(nro) >= 0 || omat.indexOf(nro) >= 0;
  }

  function piirraVenttiilit() {
    osat.forEach(function (n, nro) {
      var jaassa = n.classList.contains('avaus__osa--jaassa');
      var a = auki(nro) && !jaassa;
      n.classList.toggle('avaus__osa--auki', a);
      /* ⚠️ TILA LUETAAN KUVASTA, EI KAHVAN ASENNOSTA (P96 kohta 2).
         Marko klo 21.26: «Ainakin äsken ne oli kaikki saman näköisiä
         eikä siitä tiedä milloin venttiili on auki ja milloin kiinni.»
         Huurteinen sininen, hehkuva kulta ja violetti jää eroavat
         toisistaan yhdellä silmäyksellä. */
      var tila = jaassa ? 'jaassa' : a ? 'auki' : 'kiinni';
      var polku = 'kuvat/' + VENTTIILIT[tila];
      if (n.kuva.getAttribute('src') !== polku) n.kuva.setAttribute('src', polku);
      n.setAttribute('aria-pressed', a ? 'true' : 'false');
      n.setAttribute('aria-label', jaassa ? (o.sanat.jaassa || o.sanat.kiinni)
        : a ? o.sanat.auki : o.sanat.kiinni);
      /* Alussa auki olevat eivät ole lapsen tekoja, joten niitä ei voi
         sulkea — muuten tehtävästä voisi tehdä ratkeamattoman. */
      n.disabled = kaynnissa || ohi || jaassa || ALUSSA.indexOf(nro) >= 0;
    });
    uuninappi.disabled = kaynnissa || ohi || !omat.length;
    uuninappi.classList.toggle('uuni12__uuni--valmiina',
      !kaynnissa && !ohi && !!omat.length);
  }

  function napauta(nro) {
    if (ohi || kaynnissa) return;
    var i = omat.indexOf(nro);
    if (i >= 0) omat.splice(i, 1);
    else if (ALUSSA.indexOf(nro) < 0) omat.push(nro);
    osat[nro].classList.remove('uuni12__venttiili--valahtaa');
    void osat[nro].offsetWidth;
    osat[nro].classList.add('uuni12__venttiili--valahtaa');
    piirraVenttiilit();
  }

  function taustaksi(tila) {
    var polku = 'kuvat/' + TAUSTAT[tila];
    if (tausta.getAttribute('src') !== polku) tausta.setAttribute('src', polku);
  }

  /* ---- yritys ---- */
  function kaynnista() {
    if (ohi || kaynnissa || !omat.length) return;
    kaynnissa = true;
    kerro(palaute, '');
    /* ⚠️ YRITYS ON OMA TILANSA MYÖS DOMISSA. Ilman tätä luokkaa «yritys
       on kesken» näkyisi vain siitä, että napit ovat pois käytöstä — ja
       se on sama ilme kuin valmiilla tehtävällä. Vartija lukee tämän. */
    kehys.classList.add('uuni12--kaynnissa');
    piirraVenttiilit();
    savu.classList.add('uuni12__savu--liikkuu');
    setTimeout(jaadyta, SAVU);
  }

  function jaadyta() {
    if (ohi) return;
    /* ⚠️ KAKSI VIIMEKSI AVATTUA, EI KAHTA SATUNNAISTA. `omat` on
       avausjärjestyksessä ja sulkeminen poistaa rivin, joten «viimeksi
       avattu» pysyy totena myös silloin kun lapsi avaa ja sulkee samaa
       venttiiliä. */
    var vie = omat.splice(Math.max(0, omat.length - JAATYY), JAATYY);
    vie.forEach(function (nro) { osat[nro].classList.add('avaus__osa--jaassa'); });
    piirraVenttiilit();
    var auki_ = ALUSSA.length + omat.length;
    /* P97: kertoja kertoo MITÄ savu teki — ja vain ensimmäisellä
       kerralla. ⚠️ Toistuva repliikki muuttuisi kohinaksi juuri siinä
       kohdassa, jossa lapsi on jo oivaltanut säännön ja laskee. */
    if (!savuKerrottu) {
      savuKerrottu = true;
      savuSana(o.savuTeksti || SAVU_LAUSE);
      if (apu && apu.onkoAani && apu.onkoAani('tehtava-12-savu')
          && apu.soitaOhje) apu.soitaOhje('tehtava-12-savu');
    }
    /* Viisari kääntyy vasta kun pilvi on haihtunut (P97 kohta 1). */
    setTimeout(function () {
      if (ohi) return;
      asetaNeula(auki_);
      setTimeout(function () { tuomio(auki_); }, NEULA);
    }, SAVU_KESTO - SAVU);
  }

  function tuomio(auki_) {
    if (ohi) return;
    savu.classList.remove('uuni12__savu--liikkuu');
    if (auki_ === TARVE) {
      ohi = true;
      kaynnissa = false;
      kehys.classList.remove('uuni12--kaynnissa');
      piirraVenttiilit();
      taustaksi('lammin');
      kehys.classList.add('uuni12--valmis');
      lopeta(paikka, valmis);
      return;
    }
    /* Maailman oma lause, ei arvio lapsesta: uunin liekit ja neulan
       asento eivät välity ruudunlukijalle. */
    taustaksi(auki_ < TARVE ? 'kylma' : 'kuuma');
    kerro(palaute, auki_ < TARVE ? 'Uuni jäi kylmäksi.' : 'Uuni kuumeni liikaa.');
    epaonnistumisia += 1;
    setTimeout(sula, PITO);
  }

  function sula() {
    if (ohi) return;
    taustaksi('kylma');
    savuSana('');
    osat.forEach(function (n) { n.classList.remove('avaus__osa--jaassa'); });
    omat = [];
    kaynnissa = false;
    kehys.classList.remove('uuni12--kaynnissa');
    asetaNeula(ALUSSA.length);
    piirraVenttiilit();
    if (epaonnistumisia >= APU_KUN) vihje();
  }

  /* ⚠️ POKSI KERTOO MITÄ SAVU TEKEE, EI MONTAKO AVATAAN (P95 kohta 6).
     Repliikki on `palaute--iloinen`, jotta se on hahmon vastaus eikä
     ohje — silloin se myös säilyy `tiivistaVuoro`ssa. */
  function vihje() {
    if (vihjeAnnettu || !o.apuTeksti) return;
    vihjeAnnettu = true;
    var p = e('p', 'palaute palaute--iloinen uuni12__vihje', o.apuTeksti);
    p.setAttribute('role', 'status');
    kehys.parentNode.insertBefore(p, kehys.nextSibling);
    /* 🔴 ÄÄNEN NIMEÄ EI ILMOITETA OHJEEKSI ENNEN KUIN SE ON OLEMASSA
       (P93 A.2): «Kuuntele uudelleen» soittaa aina voimassa olevan
       ohjeen, joten äänittämätön nimi tekisi napista mykän. */
    if (!apu.soitaOhje) return;
    if (!apu.onkoAani) { apu.soitaOhje('tehtava-12-apu'); return; }
    apu.onkoAani('tehtava-12-apu').then(function (on) {
      if (on && !ohi) apu.soitaOhje('tehtava-12-apu');
    });
  }

  piirraVenttiilit();
  /* ⛔ OHJETTA EI KIRJOITETA PALAUTEKENTTAAN. Kalenteri näyttää `ohje`n jo
     tehtävän otsikkorivillä, joten sama lause olisi ruudulla kahdesti —
     se on tasan P93 B.1:n vika, jonka Marko laski luukusta 11 («neljä
     riviä»). Kenttä on silti luotava: «Kuuntele uudelleen» kiinnittyy sen
     sisarukseksi, ja maailman vastaus kirjoitetaan tähän. */
  if (apu.soitaOhje) apu.soitaOhje('tehtava-12-1');
};

/* ---- 13 · P1-ZZ4:n ohjelmointi huoltokäytävässä (P100) ----
   Marko 12.12.2026 klo 12.13 hyväksyi mekaniikan. Hän hylkäsi sitä ennen
   kartan, pelkän labyrintin ja «lyhin reitti» -version, koska niissä ei
   ollut aitoa selvitettävää: tässä lapsi KIRJOITTAA ohjelman, ajaa sen ja
   korjaa sitä.

   ⚠️ KÄSKY SYNTYY KAHDESSA VAIHEESSA, JA KERRALLAAN NÄKYY VAIN TOINEN
   (P100 kohta 2). Ensin «Mihin suuntaan?» ja neljä nuolta, sitten
   «Montako askelta ↑?» ja luvut 1–6. Syy on mitattu lapsella: kun suunta
   ja määrä olivat yhtä aikaa näkyvissä, käsky jäi puolitiehen.

   ⚠️ NUOLI SIIRTYY NÄKYVÄSTI KÄSKYRIVILLE. Lapsi yritti kokeilussa
   RAAHATA nuolta riville. Siksi napautus vie nuolen heti listaan
   vilkkuvaksi keskeneräiseksi käskyksi «↑?» — ⛔ vetämistä ei ole, eikä
   sitä saa lisätä.

   ⚠️ EPÄONNISTUMINEN EI PYYHI LISTAA. Robotti palaa alkuun, mutta käskyt
   jäävät näkyviin korjattavaksi: ohjelman korjaaminen on tehtävän koko
   idea. Kolmannen epäonnistumisen jälkeen Poksi näyttää ensimmäisen
   käskyn (↑4) — ei koko ratkaisua.

   📐 LAUDAN KOKO ON LASKETTU, EI ARVATTU. Ruudukko on 6 × 8, joten se on
   korkeampi kuin leveä, ja sen alle tulee vielä viesti, käskylista,
   kysymysrivi, napit ja «Ohita tehtävä». 240 px leveänä lauta on 320 px
   korkea ja koko sarake noin 580 px — mahtuu 390 × 664 ja 360 × 640
   ruudulle. ⛔ Älä anna laudalle näkymäyksiköitä (vh): selaimen kromi
   muuttaa ne kesken tehtävän.

   ⓘ Ulkoasu on kokeiluversion (P100 kohta 3) mukainen väripinta, kunnes
   ruudukon kuvitus valmistuu (P100 kohta 4). Laatat, esteet ja robotti
   ovat omia elementtejään juuri siksi, että kuva voidaan vaihtaa niiden
   taustaksi koskematta logiikkaan. */
TEHTAVAT.ohjelmointi = function (paikka, o, luukku, valmis, apu) {
  var KARTTA = o.kartta || [];
  var RIVEJA = KARTTA.length;
  var SARAKKEITA = RIVEJA ? KARTTA[0].length : 0;
  var ENINTAAN = o.enintaan || 6;
  var APU_KUN = o.apuKun || 3;
  var ASKEL = 380;                 // ms yhtä ruutua kohden (P100 kohta 2)
  var PALUU = 1600;                // kuinka kauan törmäys jää näkyviin
  /* 📐 KUVAT JA MITAT OVAT P100 KOHDASTA 4, MITATTU LAATTOJEN SAUMOISTA
     (heitto alle 5 px). ⛔ Älä arvaa näitä uudelleen silmämääräisesti:
     ruudukko on kuvan sisällä, eikä sen reuna ole kuvan reuna. */
  var LATTIAKUVA = 'luukku-13-lattia.webp';   // 1024 × 1536
  var RX = 0.88, RL = 98.42;       // ruudukon vasen reuna ja leveys, % kuvasta
  var RY = 14.5, RK = 85;          // ruudukon ylä ja korkeus, % kuvasta
  /* 📐 SEINAKAISTA LEIKATAAN (P101 kohta 2, Marko 12.12.): kuvasta
     näytetään vain alaosa y = 8 %:sta alkaen, jotta laatoille jää tilaa.
     Siitä seuraa, että KAIKKI pystymitat on muunnettava kuvan
     prosenteista LAATIKON prosenteiksi — sama luku tarkoittaa kahta eri
     asiaa ennen ja jälkeen leikkauksen. ⛔ Älä sekoita näitä: `RY` on
     kuvassa 14,5 %, laatikossa 7,07 %. */
  var LEIKKAUS = 8;                           // % kuvan ylaosasta pois
  var JAA = 100 - LEIKKAUS;
  function kuvasta(pros) { return (pros - LEIKKAUS) / JAA * 100; }
  var LY = kuvasta(RY), LK = RK / JAA * 100;  // ruudukko laatikon sisalla
  /* Laatikon kuvasuhde: leveys 1024, korkeus 1536 x 0,92. */
  var SUHDE = 1024 / (1536 * JAA / 100);
  var ESTEKUVAT = { J: 'luukku-13-jaa.webp', S: 'luukku-13-putki.webp' };
  var ROBOKUVA = 'luukku-13-robotti.webp';
  /* ⚠️ NIMET HOUKUTTELEVAT PÄINVASTAISEEN KYTKENTÄÄN, JA TÄMÄ ON P100:n
     OMA MÄÄRITYS (Marko hyväksyi 12.12. klo 17.56): `-liukas` (robotti
     selällään, pizzapalat kiertävät päätä) on JÄÄPAAKKU, `-jaassa`
     (huurtunut, jääpuikot viiksissä) on SAVUPUTKI. ⛔ Älä «korjaa» tätä
     nimen perusteella — jäätyminen on se, mitä ahneuden savu tekee. */
  var TORMAYSKUVAT = { J: 'luukku-13-robotti-liukas.webp',
                       S: 'luukku-13-robotti-jaassa.webp' };
  var SYDANKUVA = 'luukku-13-sydan.webp';
  var s = o.sanat || {};
  /* Suunta: tunnus -> [dx, dy, nuoli, lukuohje]. ⚠️ `y` on YLÖS, ja
     ruudukossa ylös on PIENEMPI rivinumero. */
  var SUUNNAT = {
    y: [0, -1, '↑', s.ylos || 'ylös'],
    a: [0, 1, '↓', s.alas || 'alas'],
    v: [-1, 0, '←', s.vasen || 'vasemmalle'],
    o: [1, 0, '→', s.oikea || 'oikealle']
  };

  var ohjelma = [];                // [[suunta, maara], ...]
  var kesken = null;               // valittu suunta, jolta puuttuu määrä
  var ajossa = false, ohi = false, epaonnistumisia = 0, vihjeAnnettu = false;
  var alku = [0, RIVEJA - 1], maali = [0, 0], nyt = [0, 0];

  var kehys = e('div', 'ohjelmointi');
  paikka.appendChild(kehys);

  /* ---- lauta ---- */
  var lauta = e('div', 'ohjelmointi__lauta');
  lauta.setAttribute('role', 'img');
  lauta.setAttribute('aria-label', s.lauta || 'Lattia');
  var lattia = e('img', 'ohjelmointi__lattia');
  lattia.src = 'kuvat/' + LATTIAKUVA;
  lattia.alt = '';
  /* Kuva on laatikkoa korkeampi ja nostettu ylos: 8 % kuvan korkeudesta
     on 8/92 = 8,696 % laatikon korkeudesta. */
  lattia.style.top = (-LEIKKAUS / JAA * 100) + '%';
  lauta.appendChild(lattia);
  /* Ruudun koko prosentteina KUVASTA — sama laskukaava jokaiselle
     elementille, jotta este, robotti ja hehku osuvat samaan laattaan. */
  var LEV = RL / SARAKKEITA, KOR = LK / RIVEJA;
  function aseta(el, x, y, osuus) {
    var o2 = osuus || 1;
    el.style.left = 'calc(' + (RX + LEV * (x + 0.5)) + '% )';
    el.style.top = 'calc(' + (LY + KOR * (y + 0.5)) + '% )';
    el.style.width = (LEV * o2) + '%';
    el.style.height = (KOR * o2) + '%';
  }
  var ruudut = [];
  KARTTA.forEach(function (rivi, y) {
    rivi.split('').forEach(function (merkki, x) {
      var r = e('div', 'ohjelmointi__ruutu');
      aseta(r, x, y);
      if (ESTEKUVAT[merkki]) {
        r.classList.add(merkki === 'J' ? 'ohjelmointi__ruutu--jaa'
                                       : 'ohjelmointi__ruutu--savu');
        var ek = e('img', 'ohjelmointi__este');
        ek.src = 'kuvat/' + ESTEKUVAT[merkki];
        ek.alt = (merkki === 'J' ? (s.jaa || 'jääpaakku')
                                 : (s.savu || 'savuputki'));
        r.appendChild(ek);
      }
      /* ⚠️ SYDÄN ON MAALIRUUDUSSA — JA TÄMÄ KUMOAA P100 KOHDAN 4.
         Tässä luki «⛔ ei sydäntä maaliruutuun, sydän on seinässä
         ruudukon yläpuolella». Marko 12.12. klo 21.30: «Laita se sydän
         sinne ruutuun, jonne yritetään päästä. Vaikka se on oikeasti
         seinässä, niin tässä kuvakulmassa se näyttää paremmalta.»
         Ylhäältä katsotussa ruudukossa seinäkaista ei lue seinänä, ja
         maali on se, mitä lapsi tähtää. */
      if (merkki === 'M') { r.classList.add('ohjelmointi__ruutu--maali');
                            maali = [x, y]; }
      if (merkki === 'A') alku = [x, y];
      lauta.appendChild(r);
      ruudut.push(r);
    });
  });
  var sydan = e('img', 'ohjelmointi__sydan');
  sydan.src = 'kuvat/' + SYDANKUVA;
  sydan.alt = s.maali || 'sydän seinässä';
  /* Sydän istuu maaliruudussa, samalla kaavalla kuin esteet ja robotti.
     ⛔ Älä sijoita sitä pikseleillä tai omalla prosentillaan: silloin se
     irtoaisi ruudukosta heti, kun laudan koko muuttuu. */
  aseta(sydan, maali[0], maali[1], 0.82);
  lauta.appendChild(sydan);
  var robo = e('img', 'ohjelmointi__robo');
  robo.src = 'kuvat/' + ROBOKUVA;
  robo.alt = s.robotti || 'P1-ZZ4';
  lauta.appendChild(robo);
  kehys.appendChild(lauta);

  var ruutu = function (x, y) { return ruudut[y * SARAKKEITA + x]; };
  function sijoita(x, y) {
    aseta(robo, x, y, 1.05);        // robotti on ruutua aavistuksen isompi
    nyt = [x, y];
  }

  /* ---- robotin ääni: PUHEKUPLA LAUDAN PÄÄLLE (P101 kohta 3) ----
     ⚠️ Kupla on KÄÄRE, ei itse palautekenttä. `kerro()` kirjoittaa
     `className`in kokonaan uusiksi, joten kentälle annettu lisäluokka
     katoaisi ensimmäisellä repliikillä — sama ansa kuin luukun 12
     savutekstissä. Kääre pitää paikan, kenttä saa vaihtaa luokkaansa. */
  var kupla = e('div', 'ohjelmointi__kupla');
  lauta.appendChild(kupla);
  var palaute = palauteKentta(paikka);
  kupla.appendChild(palaute);

  /* ---- käskylista ---- */
  var listarivi = e('div', 'ohjelmointi__listarivi');
  var lista = e('div', 'ohjelmointi__lista');
  lista.setAttribute('aria-label', s.lista || 'Käskylista');
  listarivi.appendChild(lista);
  kehys.appendChild(listarivi);

  /* ⚠️ YKSI KUUNTELIJA KEHYKSESSÄ, ei jokaiseen nappiin erikseen: nappeja
     on kolmetoista, ja unohtunut nappi jättäisi kuplan päälle juuri siinä
     kohdassa, jota kukaan ei testaa. Kaappausvaiheessa, jotta kupla
     vaikenee ennen kuin nappi ehtii kirjoittaa siihen uutta.
     ⛔ `click` eikä `pointerdown`: jälkimmäistä ei synny ohjelmallisesta
     `.click()`-kutsusta, joten vartija ei pääsisi siihen käsiksi. */
  kehys.addEventListener('click', function () { vaikene(); }, true);

  /* ---- napit ----
     ⛔ EI KYSYMYSRIVIA. Marko 12.12. klo 21.17: «Ota kaikki ylimaarainen
     pois, kuten mihin suuntaan robotti menee, koska sehan menee sydanta
     kohti.» Nuolet ja numerot ovat napit, joita painetaan — rivi joka
     nimeaa sen, nimeaa jotain minka pelaaja jo nakee. Vaihe nakyy
     vilkkuvasta «↑?»-sirusta ja siita, mitka napit ovat rivissa.
     📐 Jokainen poistettu rivi on noin 20 px lisaa laudalle. */
  var suuntarivi = e('div', 'ohjelmointi__rivi ohjelmointi__rivi--suunnat');
  suuntarivi.setAttribute('role', 'group');
  var maararivi = e('div', 'ohjelmointi__rivi ohjelmointi__rivi--luvut');
  maararivi.setAttribute('role', 'group');
  /* ⚠️ RIVIT PÄÄLLEKKÄIN SAMAAN RUUTUUN, EI PERÄKKÄIN. Kumpikin vaihe
     varaa saman tilan, joten lauta ei muuta kokoaan kesken tehtävän.
     📐 Mitattu 12.12.: ilman tätä lauta kutistui 278 -> 241 px heti kun
     lapsi valitsi suunnan, koska numerorivi on korkeampi. Hyppivä lauta
     on pahempi kuin hieman pienempi lauta. */
  var ohjaimet = e('div', 'ohjelmointi__ohjaimet');
  ohjaimet.appendChild(suuntarivi);
  ohjaimet.appendChild(maararivi);
  kehys.appendChild(ohjaimet);

  Object.keys(SUUNNAT).forEach(function (k) {
    var b = e('button', 'ohjelmointi__nappi');
    b.type = 'button';
    b.textContent = SUUNNAT[k][2];
    b.setAttribute('aria-label', SUUNNAT[k][3]);
    b.addEventListener('click', function () { valitseSuunta(k); });
    suuntarivi.appendChild(b);
  });
  var maaranapit = [];
  for (var n = 1; n <= ENINTAAN; n++) {
    (function (luku) {
      var b = e('button', 'ohjelmointi__nappi');
      b.type = 'button';
      b.textContent = String(luku);
      b.addEventListener('click', function () { valitseMaara(luku); });
      maararivi.appendChild(b);
      maaranapit.push(b);
    })(n);
  }
  /* ⛔ EI «VAIHDA SUUNTA» -NAPPIA, VAIKKA P101 KOHTA 4 SEN LISTAA.
     Marko 12.12. klo 21.35: «Nuolinäppäimet ovat tarpeettoman suuret.»
     Syy oli tämä nappi: se kietoutui numeroiden alle omalle rivilleen,
     ja koska vaiheet jakavat saman ruudun, NUOLIRIVI venyi sen
     korkuiseksi. 📐 Yksi nappi maksoi siis noin 48 px laudalta.
     Suunnan peruminen on jäljellä kahdella tavalla: ⌫ ja vilkkuvan
     «↑?»-sirun napautus. Kolmas tapa tehdä sama asia ei ole ominaisuus. */
  /* ⌫ käskylistan perään (P101 kohta 4): poistaa viimeisen tai
     keskeneräisen käskyn. «Tyhjennä» poistui — ⌫ ja käskyn napautus
     riittävät, ja jokainen rivi maksaa pystytilaa laudalta. */
  var poista = e('button', 'ohjelmointi__nappi ohjelmointi__poista');
  poista.type = 'button';
  poista.textContent = '⌫';
  poista.setAttribute('aria-label', s.poista || 'Poista viimeinen käsky');
  poista.addEventListener('click', function () {
    if (ajossa || ohi) return;
    if (kesken) kesken = null; else ohjelma.pop();
    piirra();
  });
  listarivi.appendChild(poista);
  var aja = e('button', 'ohjelmointi__nappi ohjelmointi__aja');
  aja.type = 'button';
  /* KUVAKE EIKÄ «Käynnistä» — eikä ▶-merkki (P110, Marko 12.12. klo
     22.45: «Tässä Code on nyt käyttänyt emojeita, vaikka ne on
     nimenomaisesti kiellettyjä»). iPhone piirtää U+25B6:n harmaana
     emojilaatikkona, vaikka koodissa se on tavallinen symboli.
     📐 Sana ei mahtunut: se vaatii 360 px:n ruudulla yli viidenneksen
     rivistä, joten se joko leikkautuu tai kutistaa nuolet.
     ⛔ Älä kirjoita tähän omaa SVG:tä: `kuvakeJatka()` on sama kolmio,
     jota soitin jo käyttää (kalenteri.js). Kaksi kolmiota ajautuisi
     erilleen. Merkitys luetaan `aria-label`ista eikä arvata. */
  aja.innerHTML = kuvakeKolmio();
  aja.setAttribute('aria-label', s.aja || 'Käynnistä');
  aja.title = s.aja || 'Käynnistä';
  aja.addEventListener('click', kaynnista);
  suuntarivi.appendChild(aja);

  /* ---- 📐 LAUTA NIIN ISOKSI KUIN RUUTUUN MAHTUU (P101 kohta 1) ----
     Marko puhelimella 12.12.: «Kartan pitää olla selkeästi isompi, jotta
     tuota pystyy pelaamaan.»
     ⚠️ Mitta on otettava RUUDULTA, ei arvattava: kortin sisäleveys,
     turva-alueet ja ohjainten korkeus ovat eri jokaisella laitteella —
     ja ⛔ näkymäyksiköitä (vh) ei saa käyttää, koska selaimen kromi
     muuttaa ne kesken tehtävän. Siksi lauta levitetään täyteen leveyteen
     ja kutistetaan sen jälkeen juuri sen verran kuin ylivuotoa on.
     ⚠️ Mitta otetaan OHJAINRIVIN pohjasta, ei kortin: «Ohita tehtävä»
     saa jäädä ruudun alle (P101 kohta 5). */
  function sovita() {
    if (!kehys.isConnected) return;
    lauta.style.width = '';
    /* ⚠️ MITTA ON «OHITA TEHTÄVÄ» -NAPIN POHJA, EI OHJAINTEN (P110
       kohta 2). Tässä luki «Ohita tehtävä saa jäädä alle», ja Marko näki
       napin leikkautuvan kortin alareunaan. Nappi lisätään korttiin
       tehtävän JÄLKEEN, joten se voi puuttua ensimmäisellä mittauksella —
       siksi mittaus toistetaan vielä kerran alempana. */
    var kortti13 = kehys.closest('.vuoro');
    var apuRivi = kortti13 && kortti13.querySelector('.vuoro__apu');
    var arkki = kehys.closest('dialog') || kehys.closest('.arkki')
      || kehys.closest('.kirja');      // kuvakirjassa sivu vierittyy
    var raja = arkki ? arkki.getBoundingClientRect().bottom
                     : (window.innerHeight || 0);
    for (var kierros = 0; kierros < 5; kierros++) {
      var pohja = (apuRivi && apuRivi.getBoundingClientRect().height
                   ? apuRivi : ohjaimet).getBoundingClientRect().bottom;
      var yli = pohja - raja + 4;              // 4 px pelivara
      if (yli <= 0) break;
      var nyt2 = lauta.getBoundingClientRect().width;
      var uusi = Math.max(150, nyt2 - yli * SUHDE - 1);
      if (uusi >= nyt2) break;
      lauta.style.width = uusi + 'px';
    }
  }
  var sovitusAjastin = null;
  function sovitaPian() {
    clearTimeout(sovitusAjastin);
    sovitusAjastin = setTimeout(sovita, 60);
  }
  window.addEventListener('resize', sovitaPian);
  if (lattia.complete) sovitaPian(); else lattia.addEventListener('load', sovitaPian);


  function valitseSuunta(k) {
    if (ajossa || ohi) return;
    if (ohjelma.length >= ENINTAAN) {
      puhu(s.tayttyi || 'Lista on täynnä.');
      return;
    }
    kesken = k;
    piirra();
  }
  function valitseMaara(luku) {
    if (ajossa || ohi || !kesken) return;
    ohjelma.push([kesken, luku]);
    kesken = null;
    piirra();
  }

  function piirra() {
    lista.textContent = '';
    ohjelma.forEach(function (k, i) {
      var b = e('button', 'ohjelmointi__kasky');
      b.type = 'button';
      b.textContent = SUUNNAT[k[0]][2] + k[1];
      b.setAttribute('aria-label', SUUNNAT[k[0]][3] + ' ' + k[1]);
      b.addEventListener('click', function () {
        if (ajossa || ohi) return;
        ohjelma.splice(i, 1);
        piirra();
      });
      lista.appendChild(b);
    });
    if (kesken) {
      var kb = e('button', 'ohjelmointi__kasky ohjelmointi__kasky--kesken');
      kb.type = 'button';
      kb.textContent = SUUNNAT[kesken][2] + '?';
      kb.setAttribute('aria-label', SUUNNAT[kesken][3] + ', askelmäärä puuttuu');
      kb.addEventListener('click', function () {
        if (ajossa || ohi) return;
        kesken = null;
        piirra();
      });
      lista.appendChild(kb);
    }
    if (!ohjelma.length && !kesken) {
      var tyhja = e('span', 'ohjelmointi__tyhja');
      tyhja.textContent = s.tyhja || 'Käskylista on tyhjä';
      lista.appendChild(tyhja);
    }
    /* Vain toinen vaihe näkyy kerrallaan (P100 kohta 2). */
    suuntarivi.hidden = !!kesken;
    maararivi.hidden = !kesken;
    sovitaPian();
    var lukossa = ajossa || ohi;
    poista.disabled = lukossa || (!ohjelma.length && !kesken);
    aja.disabled = lukossa || !ohjelma.length || !!kesken;
  }

  function nollaaPolku() {
    ruudut.forEach(function (r) {
      r.classList.remove('ohjelmointi__ruutu--polku',
                         'ohjelmointi__ruutu--osui');
    });
  }

  function korosta(i) {
    var napit = lista.querySelectorAll('.ohjelmointi__kasky');
    Array.prototype.forEach.call(napit, function (b, j) {
      b.classList.toggle('ohjelmointi__kasky--nyt', j === i);
    });
  }

  /* ⏱️ KUPLA VAIKENEE ITSESTÄÄN. Marko 12.12. klo 22.09: «Tekstin pitäisi
     hävitä, keskeltä ruutua viimeistään, kun jotain painaa, mutta muutenkin
     esim. 5 sekunnin päästä.» Kupla on laudan päällä, joten jäädessään se
     peittää laatat — eli juuri sen, mitä seuraavaksi pitää katsoa.
     ⚠️ Kaksi reittiä, koska kumpikaan ei yksin riitä: lapsi, joka vain
     katsoo, ei paina mitään, ja lapsi, joka painaa heti, ei odota 5 s. */
  var vaikeneKello = 0;

  function vaikene() {
    if (vaikeneKello) { clearTimeout(vaikeneKello); vaikeneKello = 0; }
    if (palaute) kerro(palaute, '');
  }

  function puhu(viesti, iloinen) {
    if (vaikeneKello) clearTimeout(vaikeneKello);
    kerro(palaute, viesti, iloinen);
    vaikeneKello = setTimeout(function () {
      vaikeneKello = 0;
      if (!ohi && palaute) kerro(palaute, '');
    }, 5000);
  }

  function epaonnistui(viesti, aani) {
    epaonnistumisia += 1;
    puhu(viesti);
    /* 🎤 ÄÄNINIMET OVAT P112:N, EIVÄT ARVAUKSIA. Marko äänitti
       `tehtava-13-liukas` (jääpaakku) ja `tehtava-13-tormays` (seinä JA
       savuputki) — ei siis omaa ääntä savulle. ⛔ Älä keksi tähän uutta
       nimeä: nimi, jota ei ole nauhalla, on hiljaisuus. */
    if (aani) soitaJosOn('tehtava-13-' + aani);
    if (epaonnistumisia >= APU_KUN && !vihjeAnnettu) vihje();
    setTimeout(function () {
      if (ohi) return;
      ajossa = false;
      korosta(-1);
      nollaaPolku();
      robo.src = 'kuvat/' + ROBOKUVA;   // takaisin tavallisena
      robo.classList.remove('ohjelmointi__robo--isku');
      sijoita(alku[0], alku[1]);
      piirra();
    }, PALUU);
  }

  /* ⚠️ `apu.onkoAani` PALAUTTAA LUPAUKSEN, EI TOTUUSARVOA. Ensimmäinen
     versio luki sitä `&&`:lla, jolloin ehto oli tosi myös silloin kun
     tiedostoa ei ole — ja luukun 13 äänet ovat vasta tulossa (P100
     kohta 6). Tulos olisi ollut 404 jokaisesta törmäyksestä. Tämä on sama
     kuvio, jota vastaan P11 kirjoitettiin: tehtävä toimii tekstinä, ja
     ääni soi vasta kun tiedosto on olemassa. */
  function soitaJosOn(nimi) {
    if (!apu || !apu.soitaOhje) return;
    if (!apu.onkoAani) { apu.soitaOhje(nimi); return; }
    apu.onkoAani(nimi).then(function (on) {
      if (on && !ohi) apu.soitaOhje(nimi);
    });
  }

  /* Poksi näyttää ENSIMMÄISEN käskyn, ei koko ratkaisua (P100 kohta 2). */
  function vihje() {
    vihjeAnnettu = true;
    var p = e('p', 'palaute palaute--iloinen ohjelmointi__vihje');
    p.textContent = (o.apuTeksti || 'Poksi näyttää ensimmäisen käskyn.')
      + ' ' + SUUNNAT[o.apuSuunta || 'y'][2] + (o.apuMaara || 4);
    kehys.parentNode.insertBefore(p, kehys.nextSibling);
    soitaJosOn('tehtava-13-apu');
  }

  function kaynnista() {
    if (ajossa || ohi) return;
    if (!ohjelma.length) {
      puhu(s.tyhjaLista || 'Lisää ensin käskyjä.');
      return;
    }
    kesken = null;
    ajossa = true;
    piirra();
    nollaaPolku();
    sijoita(alku[0], alku[1]);
    vaikene();
    kehys.classList.add('ohjelmointi--ajossa');
    setTimeout(function () { aAskel(0, 0); }, 300);
  }

  /* Yksi askel kerrallaan, ajastimilla — ⛔ ei silmukkaa `await`illa:
     tehtävä voi sulkeutua kesken ajon, ja `ohi` on tarkistettava JOKA
     askeleella. */
  function aAskel(i, s2) {
    if (ohi) return;
    if (i >= ohjelma.length) {
      kehys.classList.remove('ohjelmointi--ajossa');
      epaonnistui(s.loppui || '– OHJEET LOPPUI KESKEN. PALAAN ALKUUN.',
                  'kesken');
      return;
    }
    korosta(i);
    if (s2 >= ohjelma[i][1]) { aAskel(i + 1, 0); return; }
    var d = SUUNNAT[ohjelma[i][0]];
    var x = nyt[0] + d[0], y = nyt[1] + d[1];
    /* 🎤 RUUTUTEKSTI ON SE, MITÄ NAUHALLA SANOTAAN (P113 kohta 4).
       Marko äänitti kolme repliikkiä, ja teksti seuraa niitä — ei toisin
       päin: tekstin muuttaminen on ilmaista, uudelleenäänitys ei.
       ⚠️ Jää ja savu sanovat siis saman, vaikka KUVAT ovat eri: kuva
       kertoo mitä tapahtui, teksti on se mitä robotti sanoo. ⛔ Älä
       kirjoita tähän omaa sanamuotoa — silloin lapsi kuulee yhden
       lauseen ja lukee toisen (P99:n vika luukussa 12). */
    if (x < 0 || y < 0 || x >= SARAKKEITA || y >= RIVEJA) {
      kehys.classList.remove('ohjelmointi--ajossa');
      epaonnistui(s.seina || '– TÖRMÄYS. PALAAN ALKUUN.', 'tormays');
      return;
    }
    var merkki = KARTTA[y][x];
    if (merkki === 'J' || merkki === 'S') {
      /* Robotti menee kiinni esteeseen, vaihtaa kuvaa ja SUURENEE.
         📐 Marko 12.12.: ruudun kokoisena kuva jäi liian pieneksi, jotta
         sen hoksaa — siksi törmäyskuva on 1,8-kertainen. */
      ruutu(x, y).classList.add('ohjelmointi__ruutu--osui');
      sijoita(x, y);
      robo.src = 'kuvat/' + TORMAYSKUVAT[merkki];
      robo.classList.add('ohjelmointi__robo--isku');
      kehys.classList.remove('ohjelmointi--ajossa');
      epaonnistui(merkki === 'J'
        ? (s.liukastui || '– LIUKASTUIN. PALAAN ALKUUN.')
        : (s.jaatyi || '– TÖRMÄYS. PALAAN ALKUUN.'),
        merkki === 'J' ? 'liukas' : 'tormays');
      return;
    }
    ruutu(nyt[0], nyt[1]).classList.add('ohjelmointi__ruutu--polku');
    sijoita(x, y);
    if (x === maali[0] && y === maali[1]) {
      ohi = true;
      ajossa = false;
      kehys.classList.remove('ohjelmointi--ajossa');
      kehys.classList.add('ohjelmointi--valmis');
      korosta(-1);
      piirra();
      puhu(s.perilla || '– PERILLÄ. SYDÄN LÖYTYI.', true);
      lopeta(paikka, valmis);
      return;
    }
    setTimeout(function () { aAskel(i, s2 + 1); }, ASKEL);
  }

  /* Kortti saa oman luokkansa: tehtävänäkymässä sivupehmusteet ovat
     kapeammat ja «Ohita tehtävä» on pieni tekstilinkki (P101 kohdat 1 ja 5). */
  var kortti13 = kehys.closest('.vuoro');
  if (kortti13) kortti13.classList.add('vuoro--ohjelmointi');
  sijoita(alku[0], alku[1]);
  piirra();
  /* ⛔ EI ALOITUSREPLIIKKIA KUPLAAN. Marko 12.12.: «Anna kaskyt. Suunta
     ja askelmaara on myos varmaan turha, koska siella on napit.» Ja
     tarkeampi syy: kupla PEITTI SEINAN SYDAMEN, eli ohjeteksti piilotti
     sen asian, jota tehtava pyytaa etsimaan. Kupla tayttyy vasta kun
     robotilla on sanottavaa (tormays, perilla). Aaniohje soi silti. */
  soitaJosOn('tehtava-13-1');
  sovitaPian();
  /* «Ohita tehtävä» ilmestyy korttiin vasta tämän jälkeen: yksi mittaus
     lisää, kun se on paikallaan (P110 kohta 2). */
  setTimeout(sovitaPian, 300);
};

/* ------------------------------------------------- 14 · viivat seinässä
   P111 (Marko 12.12.2026). Pahvi on vetänyt seinään viivan joka päivä, ja
   lapsi laskee ne nipuittain.

   ⛔ CODE EI PIIRRÄ VIIVOJA. Ne ovat kuvassa `luukku-14-seina.webp`, johon
   koordinaattori kokosi ChatGPT:n liitukuvat. 📐 Tarkistin määrät kuvasta
   pikseleinä enkä listalta: pystyviivoja 8 · 14 · 19 P111:n antamilta
   lankkualueilta — ja se vahvistaa luvut, koska sarakeprojektio ei näe
   nipun POIKKIVIIVAA: 8 = 2x4, 14 = 3x4+2, 19 = 4x4+3, eli 10 · 17 · 23
   ja yhteensä 50.

   ⚠️ KYSYTTY RIVI KOROSTETAAN, MUUT HIMMENNETÄÄN — paitsi kierroksella 3,
   jolla kysytään koko seinää. Himmennys on vastaus siihen, mitä lapsi
   etsii: ilman sitä kolme riviä näyttää yhdeltä viivamereltä.

   ⛔ Ei emojeita eikä emojina piirtyviä merkkejä (P110).
   🎤 Ei tehtäväääniä (P112): Poksin apu on kupla, ei nauha. */
TEHTAVAT.viivat = function (paikka, o, luukku, valmis) {
  var RIVIT = o.rivit || [];
  var X1 = typeof o.x1 === 'number' ? o.x1 : 6;
  var X2 = typeof o.x2 === 'number' ? o.x2 : 92;
  var APU_KUN = o.apuKun || 3;
  var s = o.sanat || {};

  var kehys = e('div', 'viivat');
  paikka.appendChild(kehys);
  var kortti = kehys.closest('.vuoro');
  if (kortti) kortti.classList.add('vuoro--viivat');

  var lauta = e('div', 'viivat__lauta');
  kehys.appendChild(lauta);
  var seina = document.createElement('img');
  seina.className = 'viivat__seina';
  seina.alt = '';
  /* Koordinaattori 14.12. klo 6.45 (P116): tarina.py antaa nimen jo
     päätteen kanssa («luukku-14-seina.webp»), joten pääte lisätään vain,
     jos sitä ei ole. Ennen tätä osoite oli .webp.webp ja kuva puuttui. */
  var seinaNimi = o.seinakuva || 'luukku-14-seina';
  seina.src = 'kuvat/' + (/\.webp$/.test(seinaNimi) ? seinaNimi : seinaNimi + '.webp');
  lauta.appendChild(seina);

  /* Yksi kerros per lankku: sama elementti on sekä kehys että himmennys,
     jotta ne eivät voi joutua eri kohtiin. */
  var kerrokset = RIVIT.map(function (r) {
    var el = e('div', 'viivat__rivi');
    el.style.left = X1 + '%';
    el.style.width = (X2 - X1) + '%';
    el.style.top = r.ya + '%';
    el.style.height = (r.yb - r.ya) + '%';
    /* Koordinaattori 14.12. (P118): koko seinän kierroksella ei ole omaa
       lankkua, joten sen kerros piilotetaan. Muuten se himmentäisi alimman
       rivin kierroksella, jolla alin rivi on itse kysytty. */
    if (r.kaikki) el.style.display = 'none';
    lauta.appendChild(el);
    return el;
  });
  var luvut = RIVIT.map(function (r) {
    var el = e('span', 'viivat__luku');
    /* Koordinaattori 14.12. (P118, Marko 7.15): luku heti rivin viivojen
       perään samalle lankulle, kuin rivin summa kirjoitettuna perään.
       `lukuX` tulee datasta, koska viivojen pituus on kuvassa. */
    el.style.left = (typeof r.lukuX === 'number' ? r.lukuX : X2 - 14) + '%';
    el.style.top = (typeof r.lukuY === 'number' ? r.lukuY : (r.ya + r.yb) / 2) + '%';
    el.style.transform = 'translateY(-50%)';
    lauta.appendChild(el);
    return el;
  });

  var kupla = e('div', 'viivat__kupla');
  var palaute = palauteKentta(kupla);
  lauta.appendChild(kupla);

  var kysymys = e('p', 'viivat__kysymys');
  kehys.appendChild(kysymys);
  var napit = e('div', 'viivat__napit');
  kehys.appendChild(napit);

  var kierros = 0;
  var vaaria = 0;
  var ohi = false;

  function piirra() {
    var r = RIVIT[kierros];
    if (!r) return;
    kysymys.textContent = r.kysymys || '';
    kerrokset.forEach(function (el, i) {
      /* Koordinaattori 14.12. (P120, Marko 7.26): koko seinän kierroksella
         kultainen kehä kaikkien lankkujen ympärille, sama logiikka kuin
         riveillä: se mitä lasketaan, on kehystetty. */
      if (RIVIT[i].kaikki) {
        var tama = r.kaikki && i === kierros;
        el.style.display = tama ? '' : 'none';
        el.classList.toggle('viivat__rivi--valittu', tama);
        el.classList.remove('viivat__rivi--himmea');
        return;
      }
      el.classList.toggle('viivat__rivi--valittu', !r.kaikki && i === kierros);
      el.classList.toggle('viivat__rivi--himmea', !r.kaikki && i !== kierros);
    });
    napit.innerHTML = '';
    (r.vaihtoehdot || []).forEach(function (n) {
      var b = e('button', 'viivat__nappi');
      b.type = 'button';
      b.textContent = String(n);
      b.addEventListener('click', function () { vastaa(n, b); });
      napit.appendChild(b);
    });
  }

  function vastaa(n, nappi) {
    var r = RIVIT[kierros];
    if (ohi || !r || nappi.disabled) return;
    kerro(palaute, '');
    if (n !== r.vastaus) {
      /* ⛔ EI OIKEAA VASTAUSTA PALAUTTEESEEN (P111 kohta 4): tehtävä on
         laskeminen, ja luvun kertominen tekee siitä napin painamisen. */
      vaaria += 1;
      nappi.disabled = true;
      kerro(palaute, s.vaara || 'Ei ihan. Laske uudelleen.');
      if (vaaria >= APU_KUN) {
        kerro(palaute, s.apu || 'Poksi: Laske nipuittain: viisi, kymmenen…');
      }
      return;
    }
    luvut[kierros].textContent = String(r.vastaus);
    luvut[kierros].classList.add('viivat__luku--nakyy');
    kierros += 1;
    vaaria = 0;
    if (kierros >= RIVIT.length) {
      ohi = true;
      kerrokset.forEach(function (el, i) {
        el.classList.remove('viivat__rivi--valittu', 'viivat__rivi--himmea');
        if (RIVIT[i].kaikki) el.style.display = 'none';
      });
      kysymys.textContent = '';
      napit.innerHTML = '';
      kerro(palaute, s.valmis || 'Viisikymmentä viivaa.', true);
      lopeta(paikka, valmis);
      return;
    }
    piirra();
  }

  piirra();
};

/* P124 (14.12.2026): luukun oma ohjeaani `tehtava-NN-1`, jos se on aanitetty.
   Nimi tulee luukun numerosta, joten sama tehtavatyyppi toisessa luukussa ei
   soita vaaraa aanta. ⚠️ `onkoAani` ensin: ilman sita aanittamaton luukku
   antaisi 404:n (sama saanto kuin `soitaJosOn` luukussa 13). */
function soitaLuukunOhje(luukku, apu) {
  if (!apu || !apu.soitaOhje || !luukku || !luukku.paiva) return;
  var nro = Number(luukku.paiva);
  var nimi = 'tehtava-' + (nro < 10 ? '0' : '') + nro + '-1';
  if (!apu.onkoAani) { apu.soitaOhje(nimi); return; }
  apu.onkoAani(nimi).then(function (on) { if (on) apu.soitaOhje(nimi); });
}

/* ----------------------------------------------- 15 · palat ystäville

   Seitsemän palaa, kolme nimettyä lautasta (P117): Basso, Poksi ja Pahvin
   pölyinen lautanen. (Tässä luki kolme pizzaa kuudelle — se jako poistui P109:ssä.)

   ⚠️ EI UMPIKUJAA. Lapsi voi ottaa palan takaisin napauttamalla lautasta,
   joten väärin aloitettua jakoa ei tarvitse aloittaa alusta — eikä mitään
   tarvitse kieltää. Tehtävä valmistuu vasta kun kaikki palat ovat jaettu JA
   jokaisella on yhtä monta.

   ⚠️ «JOKU SAI ENEMMÄN» ON HAVAINTO, EI ARVOSANA. Se sanotaan vasta kun
   kaikki palat ovat pöydässä; siihen asti kalenteri on hiljaa, koska
   keskeneräinen jako ei ole väärä.

   ⚠️ PALOJEN MÄÄRÄÄ EI SANOTA. Tarina kysyy «kuinka monta palaa
   jokaiselle», ja vastaus on se, minkä lapsi näkee lautasillaan. */

TEHTAVAT.lautaset = function (paikka, o, luukku, valmis, apu) {
  /* ⚠️ KOLME NIMETTYA LAUTASTA, EI KUUTTA NIMETONTA (P117 kohta 1,
     14.12.2026). Tassa oli 15.12. asti ensimmaisen juhlan jako (3 pizzaa x
     4 palaa kuudelle ystavalle), joka POISTUI P109:ssa — eli luukku olisi
     auennut tehtavalla, jota tarinassa ei enaa ole.
     Nyt: seitseman palaa, Basso ja Poksi saavat yhta monta, ja Pahvin
     polyinen lautanen odottaa poydan kulmassa. Oivallus ON se kolmas
     lautanen, joten tehtava EI kerro siita mitaan ennen kuin lapsi on itse
     jakanut tasan ja huomannut, etta yksi pala jai.
     ⛔ Tasaisuutta vaaditaan VAIN `tasattava`-lautasilta: jos kaikilta
     vaadittaisiin, seitseman palaa ei menisi kolmelle lautaselle lainkaan
     ja tehtava olisi ratkaisematon. Sama vika kuin «lautanen ei voi saada
     kahta palaa» -kierroksella, vain toisessa paassa. */
  var PALOJA = o.paloja || ((o.pizzoja || 3) * (o.osiin || 4));
  var APU_KUN = o.apuKun || 3;
  /* Nimetty muoto on data; vanha nimeton muoto kaannetaan samaan muotoon,
     jotta piirto ja saanto lukevat yhta rakennetta. */
  var LAUTASET = (o.lautaset && o.lautaset.length)
    ? o.lautaset
    : (function () {
        var lista = [];
        for (var i = 0; i < (o.ystavia || 6); i++) lista.push({ tasattava: true });
        return lista;
      })();
  var jaetut = [];
  var y;
  for (y = 0; y < LAUTASET.length; y++) jaetut.push(0);
  var ohi = false;
  var vaaria = 0;
  var apuNaytetty = false;
  var palaute = palauteKentta(paikka);

  /* ⚠️ PALA ON KUVA, EI PIIRROS (P47 / tyylisaanto 7b) — ja tama oli sen
     saannon viimeinen rikkomus tassa tiedostossa. Tassa oli 4.12.2026 asti
     TASAN SAMA koodilla piirretty kiila kuin luukussa 8: `#f0c069`-kiila,
     `#dba65a`-kuori ja `#d8392b`-tomaatti. Luukusta 8 se poistettiin
     3.12., tasta ei — eli korjaus osui yhteen paikkaan kahdesta, vaikka
     niiden oma kommentti sanoi ne samaksi geometriaksi. */
  var PALA_KUVA = 'kuvat/' + (/\.webp$/.test(o.palakuva || '')
                              ? o.palakuva : 'luukku-08-pala.webp');
  function kiilakuva() {
    var kuva = e('img', 'kiila');
    kuva.src = PALA_KUVA;
    kuva.alt = '';
    kuva.draggable = false;   // muuten selaimen oma kuvaveto ohittaa omamme
    return kuva;
  }

  /* ⚠️ VALITSE, SITTEN KOHDE — TAI VEDA (Marko 15.12.2026 klo 0.17).
     *«Näitä pizzan paloja on vaikea saada lautasille jaettua. Myös
     liu'uttaminen olisi hyvä keino. Jos se pala tulisi aktiiviseksi kun
     sitä painaa ja sitten seuraava painallus määräisi minne se menee, niin
     osumatarkkuus tulisi paremmaksi.»*
     📐 Syy oli mitattavissa: lautasen TYHJA kohta lisasi ja PALA poisti.
     Kun lautasella oli 2–3 palaa, ne peittivat lautasen lahes kokonaan,
     joten melkein jokainen napautus poisti palan — kolmatta oli lahes
     mahdoton saada. Nyt palan napautus EI KOSKAAN POISTA: se valitsee,
     ja seuraava napautus (lautanen tai poyta, mihin kohtaan tahansa)
     vie sen sinne. Sama siirto onnistuu vetamalla.
     Lautasen palat ovat KUVAA (`pointer-events: none`): kohde on koko
     lautanen, koska «valitse pala tasta lautasesta» on sama teko osui
     sormi mihin palaan tahansa. ⛔ Ala palauta «pala poistaa» -saantoa. */
  var valittu = null;          // null · -1 = poyta · lautasen nro
  var estaKlikki = false;      // vedon jalkeinen klikkaus ei saa tehda toista siirtoa

  function siirra(mista, minne) {
    if (mista === minne) return false;
    if (mista === -1) {
      if (PALOJA - jaettuja() <= 0) return false;
    } else if (jaetut[mista] <= 0) return false;
    if (mista !== -1) jaetut[mista] -= 1;
    if (minne !== -1) jaetut[minne] += 1;
    return true;
  }

  function kohteeseen(minne) {
    if (ohi || valittu === null) return false;
    var mista = valittu;
    valittu = null;
    siirra(mista, minne);
    piirra();
    return true;
  }

  /* ⚠️ `poyta--jako` PITAA KORKEUDEN VAKIONA. 📐 Mitattu 15.12. 375 px:lla:
     kun seitsemasta palasta lahti yksi, loput mahtuivat yhdelle riville ja
     poyta madaltui 46 px — koko nakyma hyppasi, ja seuraava napautus osui
     siihen kohtaan jossa pala OLI. */
  var poyta = e('div', 'poyta poyta--jako');
  paikka.appendChild(poyta);
  /* Poyta on kohde: valitun lautaspalan saa takaisin napauttamalla poytaa
     mihin kohtaan tahansa. Poydan oma pala valitaan omalla napillaan. */
  poyta.addEventListener('click', function (ev) {
    if (ohi) return;
    if (estaKlikki) { estaKlikki = false; return; }
    var nappi = ev.target && ev.target.closest && ev.target.closest('.kiila-nappi');
    if (valittu !== null && valittu !== -1) { kohteeseen(-1); return; }
    if (!nappi) { valittu = null; piirra(); return; }
    valittu = (valittu === -1) ? null : -1;
    piirra();
  });

  var lautasrivi = e('div', 'lautaset sailyta');
  paikka.appendChild(lautasrivi);

  var lautaset = [];
  LAUTASET.forEach(function (tiedot, nro) {
    var kehys = e('div', 'lautaspaikka');
    var n = e('button', 'lautanen');
    n.type = 'button';
    n.setAttribute('data-lautanen', String(nro));
    if (tiedot.polyinen) n.classList.add('lautanen--polyinen');
    n.addEventListener('click', function (ev) {
      if (ohi) return;
      if (estaKlikki) { estaKlikki = false; return; }
      /* Valinta odottaa kohdetta: koko lautanen on kohde, myos sen palat. */
      if (valittu !== null) {
        if (valittu === nro) { valittu = null; piirra(); return; }
        kohteeseen(nro);
        return;
      }
      /* Ilman valintaa lautanen VALITSEE oman palansa. ⛔ Ei pikatieta
         «lautasen napautus tuo palan poydalta»: silloin toinen napautus
         samaan lautaseen valitsisikin sen palan, ja seuraava napautus
         siirtaisi sen pois — lapsi luulisi antavansa ja ottaisikin. */
      if (jaetut[nro] > 0) { valittu = nro; piirra(); return; }
      kerro(palaute, o.vastaukset.ensinPala || o.vastaukset.alku || '');
    });
    /* Veto lautaselta: pala lahtee siita lautasesta, jota painetaan. */
    n.addEventListener('pointerdown', function (ev) {
      if (jaetut[nro] > 0) vetoAlkaa(ev, nro);
    });
    lautaset.push(n);
    kehys.appendChild(n);
    /* Nimi on lautasen ULKOPUOLELLA: `piirra` tyhjentaa napin sisallon
       joka kerta, joten nimi nappiin kirjoitettuna katoaisi
       ensimmaisesta napautuksesta. */
    if (tiedot.nimi) kehys.appendChild(e('span', 'lautaspaikka__nimi', tiedot.nimi));
    lautasrivi.appendChild(kehys);
  });

  /* ---- VETO: pala sormen alla, pudotus sinne minne sormi nousee ----
     Alle 8 px:n liike on napautus, joka hoidetaan klikkauksena (valinta).
     ⚠️ `touch-action: none` vain paloille (CSS), jotta kortti vierii yha
     kaikkialta muualta. */
  var veto = null;
  function vetoAlkaa(ev, mista) {
    if (ohi || ev.button > 0) return;
    veto = { mista: mista, x: ev.clientX, y: ev.clientY, haamu: null,
             id: ev.pointerId, lahde: ev.target };
  }
  function vetoLiikkuu(ev) {
    if (!veto || ev.pointerId !== veto.id) return;
    var dx = ev.clientX - veto.x, dy = ev.clientY - veto.y;
    if (!veto.haamu) {
      if (dx * dx + dy * dy < 64) return;
      veto.haamu = kiilakuva();
      veto.haamu.classList.add('kiila--haamu');
      document.body.appendChild(veto.haamu);
      if (veto.lahde && veto.lahde.classList) veto.lahde.classList.add('kiila--matkalla');
    }
    ev.preventDefault();
    veto.haamu.style.left = ev.clientX + 'px';
    veto.haamu.style.top = ev.clientY + 'px';
  }
  function vetoPaattyy(ev) {
    if (!veto || ev.pointerId !== veto.id) return;
    var v = veto;
    veto = null;
    if (!v.haamu) return;              // napautus: klikkaus hoitaa
    v.haamu.remove();
    estaKlikki = true;
    setTimeout(function () { estaKlikki = false; }, 0);
    var alla = document.elementFromPoint(ev.clientX, ev.clientY);
    var lautanen = alla && alla.closest && alla.closest('.lautanen');
    var minne = null;
    if (lautanen && lautaset.indexOf(lautanen) >= 0) minne = lautaset.indexOf(lautanen);
    else if (alla && alla.closest && alla.closest('.poyta') === poyta) minne = -1;
    valittu = null;
    if (minne !== null) siirra(v.mista, minne);
    piirra();
  }
  document.addEventListener('pointermove', vetoLiikkuu, { passive: false });
  document.addEventListener('pointerup', vetoPaattyy);
  document.addEventListener('pointercancel', function (ev) {
    if (!veto || ev.pointerId !== veto.id) return;
    if (veto.haamu) veto.haamu.remove();
    veto = null;
    piirra();
  });

  function jaettuja() {
    return jaetut.reduce(function (a, b) { return a + b; }, 0);
  }

  function tasattavat() {
    return jaetut.filter(function (x, i) { return LAUTASET[i].tasattava; });
  }

  function tasan() {
    var t = tasattavat();
    return t.every(function (x) { return x === t[0]; });
  }

  function piirra() {
    /* Pöydällä olevat palat: ne, joita ei ole vielä jaettu. */
    poyta.innerHTML = '';
    var jaljella = PALOJA - jaettuja();
    if (valittu === -1 && jaljella <= 0) valittu = null;
    if (valittu !== null && valittu >= 0 && jaetut[valittu] <= 0) valittu = null;
    for (var i = 0; i < jaljella; i++) {
      var pn = e('button', 'kiila-nappi');
      pn.type = 'button';
      pn.setAttribute('aria-label', o.sanat.pala || 'Pizzan pala');
      var pk = kiilakuva();
      /* Valittuna nakyy YKSI pala: se joka lahtee seuraavalla napautuksella. */
      var tamaValittu = valittu === -1 && i === jaljella - 1;
      if (tamaValittu) pk.classList.add('kiila--valittu');
      pn.setAttribute('aria-pressed', tamaValittu ? 'true' : 'false');
      pn.appendChild(pk);
      pn.addEventListener('pointerdown', function (ev) { vetoAlkaa(ev, -1); });
      poyta.appendChild(pn);
    }
    poyta.setAttribute('aria-label', jaljella
      ? o.sanat.poydalla : o.sanat.poytaTyhja);
    poyta.classList.toggle('poyta--kohde', valittu !== null && valittu !== -1);

    lautaset.forEach(function (n, nro) {
      n.innerHTML = '';
      for (var k = 0; k < jaetut[nro]; k++) {
        var lk = kiilakuva();
        if (valittu === nro && k === jaetut[nro] - 1) lk.classList.add('kiila--valittu');
        n.appendChild(lk);
      }
      n.classList.toggle('lautanen--kohde', valittu !== null && valittu !== nro);
      n.setAttribute('data-n', String(jaetut[nro]));   // palan koko CSS:ssa
      n.setAttribute('aria-label', (o.sanat.lautanen || '{N}')
        .replace('{nimi}', LAUTASET[nro].nimi || '')
        .replace('{N}', String(jaetut[nro])));
    });

    /* ⚠️ HEHKU ON VIHJE, EI PALKINTO: se syttyy sina hetkena, jona lapsi on
       jakanut tasan ja yksi pala on YHA poydalla — eli juuri silloin, kun
       kysymys «kenelle tama jaa» syntyy itsestaan. ⛔ Ei tekstia tahan:
       oivallus menetetaan, jos kone sanoo sen aanen. */
    var vihje = (tasan() && tasattavat()[0] > 0 && jaljella === 1) || apuNaytetty;
    lautaset.forEach(function (n, nro) {
      n.classList.toggle('lautanen--hehkuu', !!(vihje && LAUTASET[nro].polyinen));
    });

    if (jaljella > 0) {
      kerro(palaute, apuNaytetty ? (o.vastaukset.apu || '')
            : (jaettuja() ? o.vastaukset.kesken : o.vastaukset.alku));
      return;
    }
    if (!tasan()) {
      vaaria += 1;
      kerro(palaute, o.vastaukset.eriSuuret);
      /* Apu vasta kolmannesta: kaksi ensimmaista ovat kokeilua, ei jumia. */
      if (vaaria >= APU_KUN && !apuNaytetty) {
        apuNaytetty = true;
        kerro(palaute, o.vastaukset.apu || o.vastaukset.eriSuuret);
        piirra();
      }
      return;
    }
    ohi = true;
    valittu = null;
    lautaset.forEach(function (n) { n.disabled = true; n.classList.remove('lautanen--kohde'); });
    Array.prototype.forEach.call(poyta.querySelectorAll('button'), function (b) { b.disabled = true; });
    document.removeEventListener('pointermove', vetoLiikkuu);
    document.removeEventListener('pointerup', vetoPaattyy);
    kerro(palaute, o.vastaukset.valmis, true);
    /* ⛔ Ei `apu()`-kutsua: `apu` on APURIOLIO (taytteet, toive(), ...), ei
       takaisinkutsu — ja kutsuttuna se kaataisi tehtavan. Vihje ei
       myoskaan tee tekoa lapsen puolesta, joten kuittaus on sama; vain
       «Ohita tehtava» vaihtaa sen `kuittausApu`un. */
    lopeta(paikka, valmis);
  }

  piirra();
  soitaLuukunOhje(luukku, apu);
};

/* ------------------------------------------- 19 · Pahvin toivepizza

   ⚠️ ODOTTAA LUUKKUA (P132, 18.12.2026): luukku 19 on nyt «Paluu
   häkkivarastoon» (`TEHTAVAT.arvopizzat`), ja vanha teksti «Pahvin toive»
   on lukukäsikirjoituksen säästössä myöhempiä luukkuja varten. Koodi jää
   koskematta, ja yksi rivi `tehtavat.json`:iin palauttaa sen:
     { "laji": "sydan", "ohje": "Tee Pahville se pizza, jota se toivoi.",
       "toivotut": [1, 2], "pohjakuva": "door_19_sydanpohja",
       "summaSana": "Summa",
       "vastaukset": { "alku": "Napauta täytteitä sydämelle.",
         "kesken": "Napauta täytettä uudelleen, jos haluat ottaa sen pois.",
         "muuTayte": "Pahvi toivoi vain kahta täytettä.", "valmis": "" },
       "kuittaus": "Teit Pahvin toivoman pizzan.",
       "kuittausApu": "Basso teki Pahvin toivoman pizzan." }
   Kävelijän vartija on käännetty kuten reseptillä (P126) ja avauksella
   (P131). ⛔ Älä poista tätä funktiota.

   ⚠️ ARVOT NÄKYVÄT (P2: 19 on laskuluukku), ja juuri siksi: luukun koko
   oivallus on se, että toivottu pizza on ARVOLTAAN pieni. Jos arvot
   piilotettaisiin, lapsi ei voisi huomata sitä.

   ⚠️ YLIMÄÄRÄINEN TÄYTE EI OLE VIRHE. Pahvi toivoi kahta, ja kolmas
   täyte saa palautteen joka kertoo TOIVEESTA eikä lapsen valinnasta.
   Sen voi aina ottaa pois napauttamalla uudelleen. */
TEHTAVAT.sydan = function (paikka, o, luukku, valmis, apu) {
  var TOIVOTUT = (o.toivotut || []).slice().sort(function (a, b) { return a - b; });
  var valitut = [];
  var ohi = false;
  var palaute = palauteKentta(paikka);

  var pohja = pizzaPohja('pohja--sydan sailyta');
  /* ⚠️ SYDÄNPOHJA ON OMA KUVANSA (tyylisääntö 7b): taikinasta muotoiltu
     sydän ei ole pyöreä pizza, eikä muotoa tehdä CSS:llä ympäristä pohjasta. */
  if (o.pohjakuva) {
    pohja.style.backgroundImage = 'url(kuvat/'
      + (/\.webp$/.test(o.pohjakuva) ? o.pohjakuva : 'pizzapohja.webp') + ')';
  }
  paikka.appendChild(pohja);

  var summa = e('p', 'summa');
  paikka.appendChild(summa);

  var taytteet = e('div', 'taytteet');
  var napit = {};
  apu.taytteet.forEach(function (t) {
    var n = tayteNappi(t, true);
    n.addEventListener('click', function () {
      if (ohi) return;
      var i = valitut.indexOf(t.arvo);
      if (i >= 0) valitut.splice(i, 1); else valitut.push(t.arvo);
      piirra();
    });
    napit[t.arvo] = n;
    taytteet.appendChild(n);
  });
  paikka.appendChild(taytteet);

  function piirra() {
    var jarjestetty = valitut.slice().sort(function (a, b) { return a - b; });
    apu.taytteet.forEach(function (t) {
      var on = valitut.indexOf(t.arvo) >= 0;
      napit[t.arvo].classList.toggle('tayte--valittu', on);
      napit[t.arvo].setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    levitaPohjalle(pohja, apu.taytteet, valitut, 31);
    var s = valitut.reduce(function (a, b) { return a + b; }, 0);
    summa.textContent = (o.summaSana || 'Summa') + ': ' + s;

    if (jarjestetty.join(',') === TOIVOTUT.join(',')) {
      ohi = true;
      apu.taytteet.forEach(function (t) { napit[t.arvo].disabled = true; });
      if (apu.tallennaToive) apu.tallennaToive(jarjestetty);
      kerro(palaute, o.vastaukset.valmis, true);
      lopeta(paikka, valmis);
      return;
    }
    var yli = jarjestetty.filter(function (a) { return TOIVOTUT.indexOf(a) < 0; });
    kerro(palaute, yli.length ? o.vastaukset.muuTayte
          : (valitut.length ? o.vastaukset.kesken : o.vastaukset.alku));
  }

  piirra();
};

/* ----------------------------------------------- 21 · reen hyllyt

   ⚠️ ODOTTAA LUUKKUA (P135, 19.12.2026): luukku 21 on nyt «Pimein päivä»
   (`TEHTAVAT.lampomittari`). P135: «`hyllyt`-koodia ei poisteta.» Koodi
   jää koskematta, ja yksi rivi `tehtavat.json`:iin palauttaa sen:
     { "laji": "hyllyt", "ohje": "Täytä reen hyllyjä.", "hyllyja": 8,
       "paikkoja": 3, "tayte": 2, "jatko": "Jatka tarinaa",
       "sanat": { "tyhja": "Tyhjä paikka hyllyllä",
                  "pizza": "Pizzalaatikko hyllyllä" },
       "vastaukset": { "alku": "Napauta hyllypaikkaa, niin siihen tulee pizza.",
                       "kesken": "", "hyllyTaysi": "" },
       "kuittaus": "Tutkit, montako pizzaa rekeen mahtuu.",
       "kuittausApu": "Poksi tutki, montako pizzaa rekeen mahtuu." }
   Kävelijän vartija on käännetty kuten sydänpizzalla (P132).
   ⛔ Älä poista tätä funktiota.

   ⚠️ SAMA SOPIMUS KUIN LUUKUSSA 17: vastausta ei paljasteta täällä.
   Tarinan oma vastaus («Rekeen mahtui kaksikymmentäneljä pizzaa») tulee
   luukun 22 alussa, joten tästä vuorosta puuttuu kolme asiaa tarkoituksella:
   laskuri, valmiiksi täytetyt hyllyt ja luku 24 missään muodossa.

   ⚠️ LOPETTAMINEN ON LAPSEN OMA. Tehtävällä ei ole oikeaa määrää, joten
   «Jatka tarinaa» ilmestyy heti kun yksi hylly on täynnä. */
TEHTAVAT.hyllyt = function (paikka, o, luukku, valmis, apu) {
  var HYLLYJA = o.hyllyja || 8;
  var PAIKKOJA = o.paikkoja || 3;
  var ohi = false;
  var palaute = palauteKentta(paikka);

  var reki = e('div', 'hyllyt sailyta');
  var paikat = [];
  for (var h = 0; h < HYLLYJA; h++) {
    var hylly = e('div', 'hyllyt__hylly');
    for (var k = 0; k < PAIKKOJA; k++) {
      (function () {
        var n = e('button', 'hyllyt__paikka');
        n.type = 'button';
        n.setAttribute('aria-label', o.sanat.tyhja);
        n.addEventListener('click', function () {
          if (ohi || n.classList.contains('hyllyt__paikka--taynna')) return;
          n.classList.add('hyllyt__paikka--taynna');
          n.setAttribute('aria-label', o.sanat.pizza);
          var p = pizzaPohja('pohja--mini');
          levitaPohjalle(p, apu.taytteet, [o.tayte || 2], 17 + paikat.length);
          n.appendChild(p);
          naytaJatko();
        });
        paikat.push(n);
        hylly.appendChild(n);
      })();
    }
    reki.appendChild(hylly);
  }
  paikka.appendChild(reki);

  var rivi = e('div', 'vuoro__apu');
  var nappi = e('button', 'nappi', o.jatko || 'Jatka tarinaa');
  nappi.type = 'button';
  nappi.style.display = 'none';
  nappi.addEventListener('click', function () {
    if (ohi) return;
    ohi = true;
    nappi.disabled = true;
    paikat.forEach(function (x) { x.disabled = true; });
    /* ⚠️ EI TEKSTIÄ: tarina sanoo seuraavaksi sen, mitä lapsi juuri teki. */
    kerro(palaute, '', true);
    lopeta(paikka, valmis);
  });
  rivi.appendChild(nappi);
  paikka.appendChild(rivi);

  function naytaJatko() {
    var taysi = Array.prototype.slice.call(reki.querySelectorAll('.hyllyt__hylly'))
      .some(function (h) {
        return h.querySelectorAll('.hyllyt__paikka--taynna').length === PAIKKOJA;
      });
    if (taysi) nappi.style.display = '';
    /* ⚠️ EI «kaksi vielä» EIKÄ SUMMAA — ja vain jos on sanottavaa:
       tyhjä teksti pyyhkisi alkuohjeen ensimmäisestä napautuksesta. */
    var sanoma = taysi ? o.vastaukset.hyllyTaysi : o.vastaukset.kesken;
    if (sanoma) kerro(palaute, sanoma);
  }

  kerro(palaute, o.vastaukset.alku || '');
};

/* ------------------------------------- 24 · todistekortit: kuka on joulupukki (P146)

   Lapsi vie kuusi todistekorttia kolmen kysymyksen alle ja valitsee sitten,
   kuka sopii kaikkiin kolmeen. Oikea vastaus on Pahvi.

   ⚠️ LAPSI EI VÄLTTÄMÄTTÄ OSAA LUKEA (Marko 22.12.2026). Kortin napautus
   valitsee sen JA soittaa `todiste-NN-K` (K = kortin järjestysnumero), ja
   uusi napautus soittaa saman uudelleen. Kysymyksen tekstin napautus
   soittaa `kysymys-NN-K`; lokero sen alla ottaa kortin vastaan.

   ⚠️ KORTIT TULEVAT PAKKAAN DATAN `jarjestys`-LISTAN MUKAAN (P147, Marko
   24.12.2026). Kysymysten järjestyksessä tehtävä ratkesi itsestään. Kortin
   numero, ääni ja oikea kysymys pysyvät kortin mukana. Kysymyksellä on
   lisäksi kaiutinnappi: se soittaa aina, myös kun kertoja on pois päältä.

   ⚠️ VÄÄRÄ PAIKKA EI OLE «VÄÄRIN» (P91 kohta 5): lokero heilahtaa, kortti
   pysyy valittuna ja lapsi kokeilee toista. Väärä nimi soittaa
   `tehtava-NN-vaara`, ja nimet pysyvät valittavina.

   ⚠️ KORTTIEN KUVAT OVAT LUUKKUJEN OMIA KUVIA (P47, P146). `rajaus` on
   [vasen, ylä, leveys] osuuksina kuvasta: pienessä kortissa koko kuvasta
   ei näkisi, kenestä kortti kertoo. */
TEHTAVAT.todisteet = function (paikka, o, luukku, valmis, apu) {
  var kortit = o.kortit || [];
  var kysymykset = o.kysymykset || [];
  var VAST = o.vastaukset || {};
  var SANAT = o.sanat || {};
  var valittuKortti = null;     // { nappi, data }
  var sijoitettu = 0;
  var ohi = false;
  var palaute = palauteKentta(paikka);

  function nro2(n) { return (n < 10 ? '0' : '') + n; }
  function soitaTodiste(alku, loppu) {
    if (apu && apu.soitaSanat) {
      apu.soitaSanat([alku + '-' + nro2(Number(luukku && luukku.paiva) || 24) + '-' + loppu]);
    }
  }
  function torju(n) {
    n.classList.remove('todisteet--torju');
    void n.offsetWidth;
    n.classList.add('todisteet--torju');
  }

  var pakka = e('div', 'todisteet__pakka');
  /* `sailyta`: lapsen ratkaisu jää kuittaukseen näkyviin. */
  var kysymysrivi = e('div', 'todisteet__kysymykset sailyta');
  var valintarivi = e('div', 'todisteet__valinnat sailyta');

  function sijoita(lokero, kysymys) {
    if (ohi) return;
    if (!valittuKortti) { kerro(palaute, VAST.valitseEnsin); return; }
    if (valittuKortti.data.kysymys !== kysymys) {
      kerro(palaute, VAST.toinenKysymys);
      torju(lokero);
      return;
    }
    /* ⚠️ SIJOITETTU KORTTI EI OLE ENÄÄ NAPPI. Nappi napin sisällä on
       kelvotonta HTML:ää ja näyttää lapselle yhä painettavalta. */
    var n = valittuKortti.nappi;
    n.classList.remove('todiste--valittu');
    var kopio = e('span', n.className + ' vuoro__inertti');
    kopio.innerHTML = n.innerHTML;
    kopio.setAttribute('role', 'img');
    kopio.setAttribute('aria-label', valittuKortti.data.teksti);
    lokero.appendChild(kopio);
    n.disabled = true;
    n.style.visibility = 'hidden';
    valittuKortti = null;
    sijoitettu += 1;
    if (sijoitettu < kortit.length) { kerro(palaute, VAST.kesken); return; }
    pakka.style.display = 'none';
    valintarivi.style.display = '';
    kerro(palaute, VAST.kaikkiSijoitettu);
  }

  kysymykset.forEach(function (k, i) {
    var laatikko = e('div', 'todisteet__kysymys');
    var teksti = e('button', 'todisteet__teksti', k);
    teksti.type = 'button';
    teksti.addEventListener('click', function () { soitaTodiste('kysymys', i + 1); });
    var rivi = e('div', 'todisteet__rivi');
    rivi.appendChild(teksti);
    var kuuntele = e('button', 'todisteet__kuuntele');
    kuuntele.type = 'button';
    kuuntele.innerHTML = JOULUJAETTU.kuvake('kaiutin');
    kuuntele.setAttribute('aria-label', (SANAT.kuuntele || 'Kuuntele kysymys {N}').replace('{N}', String(i + 1)));
    kuuntele.addEventListener('click', function () {
      if (apu && apu.soitaNappi) {
        apu.soitaNappi('kysymys-' + nro2(Number(luukku && luukku.paiva) || 24) + '-' + (i + 1));
      }
    });
    rivi.appendChild(kuuntele);
    laatikko.appendChild(rivi);
    var lokero = e('button', 'todisteet__lokero');
    lokero.type = 'button';
    lokero.setAttribute('aria-label', (SANAT.lokero || '').replace('{N}', String(i + 1)));
    lokero.addEventListener('click', function () { sijoita(lokero, i + 1); });
    laatikko.appendChild(lokero);
    kysymysrivi.appendChild(laatikko);
  });

  var jarjestys = o.jarjestys || kortit.map(function (k, i) { return i + 1; });
  jarjestys.forEach(function (numero) {
    var i = numero - 1, k = kortit[i];
    var n = e('button', 'todiste');
    n.type = 'button';
    var kehys = e('span', 'todiste__kehys');
    var kuva = e('img', 'todiste__kuva');
    kuva.src = 'kuvat/luukku-' + nro2(k.paiva) + '.webp';
    kuva.alt = '';
    var r = k.rajaus || [0, 0, 1];
    kuva.style.width = (100 / r[2]) + '%';
    kuva.style.transform = 'translate(' + (-r[0] * 100) + '%,' + (-r[1] * 100) + '%)';
    kehys.appendChild(kuva);
    n.appendChild(kehys);
    /* Robotin nimi ei katkea tavuviivan kohdalta. */
    var teksti = e('span', 'todiste__teksti');
    k.teksti.split(/(P1-ZZ4\S*)/).forEach(function (pala) {
      if (pala) teksti.appendChild(e('span', /^P1/.test(pala) ? 'todiste__nimi' : null, pala));
    });
    n.appendChild(teksti);
    n.setAttribute('aria-pressed', 'false');
    n.addEventListener('click', function () {
      if (ohi || n.disabled) return;
      if (valittuKortti) {
        valittuKortti.nappi.classList.remove('todiste--valittu');
        valittuKortti.nappi.setAttribute('aria-pressed', 'false');
      }
      valittuKortti = { nappi: n, data: k };
      n.classList.add('todiste--valittu');
      n.setAttribute('aria-pressed', 'true');
      kerro(palaute, VAST.korttiValittu);
      soitaTodiste('todiste', i + 1);
    });
    pakka.appendChild(n);
  });

  paikka.appendChild(pakka);
  paikka.appendChild(kysymysrivi);

  valintarivi.style.display = 'none';
  (o.vaihtoehdot || []).forEach(function (v) {
    var n = e('button', 'valinta', v.teksti);
    n.type = 'button';
    n.addEventListener('click', function () {
      if (ohi) return;
      if (!v.oikein) {
        kerro(palaute, VAST.vaara);
        torju(n);
        soitaTodiste('tehtava', 'vaara');
        return;
      }
      ohi = true;
      /* Molemmat rivit jäävät kuittaukseen, eikä siinä saa olla toimivia
         nappeja. */
      [valintarivi, kysymysrivi].forEach(function (rivi) {
        Array.prototype.forEach.call(rivi.querySelectorAll('button'),
          function (x) { x.disabled = true; });
      });
      n.classList.add('valinta--valittu');
      kerro(palaute, '');
      lopeta(paikka, valmis, SANAT.jatka);
    });
    valintarivi.appendChild(n);
  });
  paikka.appendChild(valintarivi);

  kerro(palaute, VAST.alku || '');
  if (apu && apu.soitaOhje) {
    apu.soitaOhje('tehtava-' + nro2(Number(luukku && luukku.paiva) || 24) + '-1');
  }
};

/* ------------------------------------- 24 · joulupukin lahja (P146)

   Pizzanpalan muotoinen paketti aukeaa kolmella napautuksella, ja siinä on
   lapsen oma toivepizza luukusta 2. Ääni: «Pizza, jossa on» + täytteiden
   sanat + «Juuri sitä sinä toivoit…».

   ⚠️ «TOIVOIT JO JOULUKUUN TOISENA PÄIVÄNÄ» VAIN, JOS SE ON TOTTA (P147,
   Marko 24.12.2026). Jos pizza tehdään vasta tässä, `lahja-24-2` ja sen
   teksti jäävät pois, myös kun luukku avataan myöhemmin uudelleen
   (`toiveLuukusta2`: onko luukku 2 koettu).

   ⚠️ KAHDEKSAN PALAA TÄYTETTÄ KOHTI (P147), myös paketissa tehtyyn pizzaan.
   Lapsen oma asettelu jää, jos siinä on jo vähintään yhtä monta palaa.

   Jos laitteella ei ole toivetta, avatussa paketissa on tyhjä pizzapohja ja
   lapsi täyttää sen (`toivepizza`, sama tehtävä kuin luukussa 2). Tyhjä
   lista on eri asia kuin puuttuva toive: pelkkä pohja on sekin toive.

   ⚠️ KUVAT OVAT MARKON (P47). Koodi piirtää paketin päälle vain saman
   pizzan kuin muissakin luukuissa. */
TEHTAVAT.lahja = function (paikka, o, luukku, valmis, apu) {
  var KUVAT = o.kuvat || [];
  var SANAT = o.sanat || {};
  var vaihe = 0;
  var palaute = palauteKentta(paikka);
  var kehys = e('div', 'lahja sailyta');
  var paketti = e('button', 'lahja__paketti');
  paketti.type = 'button';
  paketti.setAttribute('aria-label', SANAT.paketti || 'Lahjapaketti');
  var kuva = e('img', 'lahja__kuva');
  kuva.alt = '';
  kuva.draggable = false;
  kuva.src = 'kuvat/' + KUVAT[0];
  paketti.appendChild(kuva);
  kehys.appendChild(paketti);
  paikka.appendChild(kehys);
  /* Seuraavat vaiheet valmiiksi, jotta napautus näkyy heti. */
  KUVAT.slice(1).forEach(function (k) { new Image().src = 'kuvat/' + k; });

  function esittele(vastaTehty) {
    var toive = apu.toive() || [];
    var toivottu = !vastaTehty && !!apu.toiveLuukusta2 && apu.toiveLuukusta2();
    var VAST = o.vastaukset || {};
    kerro(palaute, ((toivottu ? VAST.avattu : VAST.avattuNyt) || '')
      .replace('{TOIVE}', JOULUJAETTU.toive(toive, false)), true);
    var taytteet = JOULUJAETTU.taytteidenAanet(toive);
    if (apu.soitaSanat) {
      apu.soitaSanat(['lahja-24-1']
        .concat(taytteet.length ? taytteet : ['taytteet/pelkka-pohja'],
                toivottu ? ['lahja-24-2'] : []));
    }
    lopeta(paikka, valmis, SANAT.jatka);
  }

  function avattu() {
    paketti.disabled = true;
    if (apu.toive()) {
      var pizza = pizzaPohja('lahja__pizza');
      levitaPohjalle(pizza, apu.taytteet, apu.toive(), 17, 'lahja');
      kehys.appendChild(pizza);
      esittele();
      return;
    }
    var valitsin = e('div', 'lahja__valitsin');
    paikka.appendChild(valitsin);
    TEHTAVAT.toivepizza(valitsin, { pohjanPaikka: kehys }, luukku, function () {
      var oma = kehys.querySelector('.lahja__pizza');
      var toive = apu.toive() || [];
      if (oma.querySelectorAll('.pohja__tayte').length < toive.length * LAHJAN_PALAT) {
        levitaPohjalle(oma, apu.taytteet, toive, 17, 'lahja');
      }
      oma.removeAttribute('tabindex');
      oma.classList.add('lahja__pizza--valmis');
      paikka.removeChild(valitsin);
      esittele(true);
    }, apu);
  }

  paketti.addEventListener('click', function () {
    if (vaihe >= 3) return;
    vaihe += 1;
    kuva.src = 'kuvat/' + KUVAT[vaihe];
    paketti.classList.remove('lahja__paketti--repeaa');
    void paketti.offsetWidth;
    paketti.classList.add('lahja__paketti--repeaa');
    if (vaihe === 3) avattu();
  });
};

/* ------------------------------------------ 20 · kahden täytteen parit

   Lapsi valitsee kaksi eri täytettä, ja niistä syntyy pizza. Samaa paria
   ei hyväksytä toista kertaa (P134).

   ⚠️ PINOT JA KYSYMYS (Marko 20.12.2026). Ennen tätä pizzat tulivat
   riviin, eikä lapsi nähnyt, montako niitä oli tehty tai montako niitä
   voi olla. Marko: «puuttuu rakenne, jonka avulla ratkaisija tietäisi,
   että paljonko niitä pizzoja on jo tehty ja mikä voi olla maksimimäärä.»
   - Pizza menee sen täytteen pinoon, joka on täyterivissä ENSIN.
     Oliivipinoon tulee siis jokainen oliivipizza (9), tomaattipinoon
     tomaattipizzat ilman tomaatti–oliivia (8) ja niin edelleen, kalaan 0.
   - Parit ovat vierekkäin: 9 | 1, 8 | 2, 7 | 3, 6 | 4 ja 5 | 0. Kun pinot
     täyttyvät, vierekkäisistä tulee yhteensä kymmenen.
   - ⛔ EI TÄYTTEEN NIMEÄ PINON ALLA EIKÄ PARIN SUMMAA. Marko 20.12.:
     «Myös tuon =10 jättäisin pois, koska sen lapsi saa itse oivaltaa,
     että hei näistähän tulee yhteensä 10.» Pinon alla on täytteen kuva
     ja luku, ylhäällä kokonaismäärä.
   - ⛔ EI TYHJIÄ PAIKKOJA. Ne kertoisivat suoraan, mihin asti kukin pino
     kasvaa — ja juuri sen lapsi selvittää.
   - Kysymys «Montako erilaista…» (Marko 20.12.: «Lisää kysymys»). Lapsi
     selvittää määrän joko laskemalla tai tekemällä kaikki pizzat, ja
     kumpikin vie maaliin. «Jatka tarinaa» pysyy silti auki ensimmäisestä
     pizzasta lähtien: avoimuus on Markon mukaan «plussaa».

   ⚠️ EI SELITYSTÄ SANOIN, VAAN LIIKE (Marko 20.12., käyttäjäpalautteen
   jälkeen: «Ei selitetä liikaa sanoin. Mieluummin ei ollenkaan. Jokin
   animaatio pitäisi olla, jonka ehtii näkemään. Pizza voisi vaikka
   suurentua ja mennä animaatiolla pinoon ja sitten pienentyä sinne
   kokoon.»). Testaaja luuli, että pizzalle pitää itse osoittaa laatikko,
   ja piti pinon alla olevaa täytekuvaa ohjeena. Siksi uusi pizza näkyy
   ensin isona pinojen päällä ja lentää sitten omaan pinoonsa.
   ⚠️ PINON PIZZASSA KAKSI ISOA TÄYTEKUVAA, EI SIROTELTUJA PALOJA. Marko
   20.12.: «Sen näkee kyllä, että niissä on eri täytteitä, mutta mitä, niin
   sitä ei erota.» 📐 Ripoteltu pala oli 25 px:n pizzassa noin 4 px.
   Pinon oma täyte on ylhäällä ja pari alhaalla, koska pinossa jokaisesta
   pizzasta näkyy vain alaosa — ja juuri pari erottaa saman pinon pizzat.

   ⚠️ YKSI PALAUTE, JOKA SIIRTYY SINNE MISSÄ LAPSI TOIMII: täytteiden
   alle, kun hän tekee pizzoja, ja kysymyksen alle, kun hän vastaa.
   Puhelimessa täytteet, pinot ja kysymys eivät mahdu yhtä aikaa
   näkyviin, ja ylös jäänyt vastaus Poksilta jäisi näkemättä (vrt.
   luukku 21, mitattu 360 × 640). */
TEHTAVAT.parit = function (paikka, o, luukku, valmis, apu) {
  var S = o.sanat || {};
  var V = o.vastaukset || {};
  var T = apu.taytteet;
  var N = T.length;
  var KAIKKI = N * (N - 1) / 2;
  var valitut = [];          // täytteiden paikat rivissä, valintajärjestyksessä
  var tehdyt = {};           // '0-8' -> pizza pinossa
  var maara = 0;
  var ohi = false;
  var teko = V.teko || 'Kokeilit erilaisia pareja.';
  var lennot = [];           // [pinon pizza, lentävä kopio]
  var LENTO = 1500;          // ms: kasvu, pysähdys isona, lento pinoon
  var ISO = 104;             // px: lentävän pizzan koko isoimmillaan

  function avain(a, b) { return Math.min(a, b) + '-' + Math.max(a, b); }
  function korvaa(s, n) { return String(s || '').replace('{N}', String(n)); }
  /* Animaatio uudelleen samaan elementtiin: luokka pois, asettelu, takaisin. */
  function valahda(x, luokka) {
    x.classList.remove(luokka);
    void x.offsetWidth;
    x.classList.add(luokka);
  }

  /* ---- täytteet ---- */
  var napit = [];
  var taytteet = e('div', 'taytteet');
  T.forEach(function (t, i) {
    var n = tayteNappi(t, false);
    n.addEventListener('click', function () { valitse(i); });
    napit.push(n);
    taytteet.appendChild(n);
  });
  paikka.appendChild(taytteet);
  var palaute = palauteKentta(paikka);

  /* ---- pinot ----
     ⚠️ PARIT: pino i ja pino N−2−i. Niiden pizzamäärät ovat N−1−i ja
     1+i, eli yhteensä N. Keskimmäinen jää yksin: 5.
     ⛔ VIIMEISEN TÄYTTEEN PINOA EI PIIRRETÄ (Marko 20.12.: «Pitäiskö tuo
     kala ottaa kokonaan pois hämäämästä tuosta rivistä, koska siihen ei
     tule mitään. Tällöin myös tilaa tulisi hieman enemmän leveyssuunnassa,
     jolloin pizzat voi olla hiukan isompia.») Jokainen kalapizza on jo
     toisen täytteen pinossa, joten kalan pino olisi aina tyhjä — ja tyhjä
     laatikko näyttää paikalta, joka pitää täyttää. */
  function ryhmat() {
    var r = [];
    for (var i = 0; i < (N - 2) / 2; i++) r.push([i, N - 2 - i]);
    if (N % 2 === 0) r.push([(N - 2) / 2]);
    return r;
  }
  var RYHMAT = ryhmat();
  var tuotos = e('div', 'parit sailyta');
  var laskuri = e('p', 'parit__laskuri');
  tuotos.appendChild(laskuri);
  var tornirivi = e('div', 'parit__tornit');
  tuotos.appendChild(tornirivi);
  var pinot = [];
  function nimeaPino(i) {
    pinot[i].pino.setAttribute('aria-label', String(S.torni || '{TAYTE}: {N}')
      .replace('{TAYTE}', T[i].nimi).replace('{N}', String(pinot[i].n)));
  }
  /* ⚠️ LEVEYS PINOJEN MUKAAN, EI RYHMIEN: yksinäinen pino saa puolet
     parin leveydestä, ja säästetty tila menee pizzojen kokoon. */
  tornirivi.style.gridTemplateColumns = RYHMAT.map(function (g) {
    return 'minmax(0,' + g.length + 'fr)';
  }).join(' ');
  RYHMAT.forEach(function (ryhma) {
    var r = e('div', 'parit__ryhma');
    r.style.gridTemplateColumns = 'repeat(' + ryhma.length + ',minmax(0,1fr))';
    ryhma.forEach(function (i) {
      var sarake = e('div', 'parit__sarake');
      var pino = e('div', 'parit__torni');
      pino.setAttribute('role', 'img');
      var merkki = tayteKuva(T[i], 0);
      merkki.classList.add('parit__merkki');
      merkki.setAttribute('aria-hidden', 'true');
      var luku = e('span', 'parit__luku', '0');
      luku.setAttribute('aria-hidden', 'true');
      sarake.appendChild(pino);
      sarake.appendChild(merkki);
      sarake.appendChild(luku);
      r.appendChild(sarake);
      pinot[i] = { pino: pino, luku: luku, n: 0 };
      nimeaPino(i);
    });
    tornirivi.appendChild(r);
  });
  paikka.appendChild(tuotos);

  /* ---- kysymys ---- */
  var kysymys = e('div', 'parit__kysymys');
  var lause = e('label', 'parit__lause',
                S.kysymys || 'Montako erilaista kahden täytteen pizzaa voi tehdä?');
  var syote = e('input', 'parit__syote');
  syote.type = 'text';
  syote.setAttribute('inputmode', 'numeric');
  syote.setAttribute('pattern', '[0-9]*');
  syote.setAttribute('maxlength', '3');
  syote.setAttribute('autocomplete', 'off');
  syote.id = 'parit-vastaus-' + ((luukku && luukku.paiva) || 0);
  lause.htmlFor = syote.id;
  var vastaa = e('button', 'nappi parit__vastaa', S.vastaa || 'Vastaa');
  vastaa.type = 'button';
  var vastausrivi = e('div', 'parit__vastausrivi');
  vastausrivi.appendChild(syote);
  vastausrivi.appendChild(vastaa);
  kysymys.appendChild(lause);
  kysymys.appendChild(vastausrivi);
  paikka.appendChild(kysymys);

  var jatka = e('button', 'nappi nappi--keskella', S.jatka || 'Jatka tarinaa');
  jatka.type = 'button';
  jatka.style.display = 'none';
  jatka.addEventListener('click', function () {
    /* ⚠️ Kesken olevat lennot perille ennen kuittausta: pinot kopioidaan
       kuittaukseen (P77), ja piilossa odottava pizza jäisi sinne piiloon. */
    lennot.forEach(function (x) { laskeudu(x[0], x[1]); });
    valmis(teko);
  });
  var rivi = e('div', 'vuoro__apu');
  rivi.appendChild(jatka);
  paikka.appendChild(rivi);

  /* Palaute sinne, missä lapsi toimii. */
  function kerroKohdassa(kohta, teksti, iloinen) {
    paikka.insertBefore(palaute, kohta.nextSibling);
    kerro(palaute, teksti, iloinen);
  }
  /* ⚠️ HETI EIKÄ PEHMEÄSTI: pehmeä vieritys ei liikkunut kokeen selaimessa
     luukussa 21, ja repliikki jäi ruututilan alapalkin alle.
     ⚠️ VALMIINA JATKA NÄKYVIIN, EI VAIN REPLIIKKI: 📐 mitattu 390 × 664,
     oikean vastauksen jälkeen repliikki näkyi mutta Jatka jäi sen alle
     piiloon. Jatka on heti repliikin alla, joten kumpikin tulee näkyviin. */
  function nayta() {
    try { (ohi ? rivi : palaute).scrollIntoView({ block: 'nearest' }); } catch (x) {}
  }

  function paivitaNapit() {
    napit.forEach(function (n, i) {
      var v = valitut.indexOf(i) >= 0;
      n.classList.toggle('tayte--valittu', v);
      n.setAttribute('aria-pressed', v ? 'true' : 'false');
    });
  }
  function lukitse() {
    ohi = true;
    napit.forEach(function (n) { n.disabled = true; });
    jatka.style.display = '';
    jatka.focus({ preventScroll: true });
  }

  function valitse(i) {
    if (ohi) return;
    var j = valitut.indexOf(i);
    if (j >= 0) valitut.splice(j, 1);
    else if (valitut.length < 2) valitut.push(i);
    paivitaNapit();
    if (valitut.length < 2) {
      kerroKohdassa(taytteet, valitut.length
        ? (V.toinen || 'Valitse toinen täyte.')
        : (V.ensin || 'Valitse kaksi erilaista täytettä.'));
      return;
    }
    var a = valitut[0], b = valitut[1];
    valitut = [];
    paivitaNapit();
    var k = avain(a, b);
    if (tehdyt[k]) {
      /* ⚠️ Toisto ei ole virhe vaan havainto: pari on jo pinossa, ja se
         pizza hehkahtaa, jotta lapsi näkee missä. */
      kerroKohdassa(taytteet, V.jo || 'Tämä pari on jo tehty. Kokeile toista.');
      valahda(tehdyt[k], 'pohja--loytyi');
      return;
    }
    teePizza(a, b);
  }

  /* Pinon pizza: pinon oma täyte ylhäällä, pari alhaalla näkyvässä
     osassa. Prosentit ovat pizzan leveydestä, joten sama pizza kelpaa
     sekä pinoon että isona lentoon. */
  function pinoPizza(i, k) {
    var pp = pizzaPohja('pohja--mini pohja--paistettu parit__pizza');
    /* ⚠️ KUVAT PYSYVÄT JUUSTOLLA: kuori alkaa 81 %:sta säteestä
       (kävelijän väite), joten keskipisteen etäisyys + puolikas koko on
       enintään 40 % pizzan leveydestä. Pari alhaalla: 16 + 24. */
    [[T[i], 28, 36], [T[k], 66, 48]].forEach(function (x) {
      var kuva = tayteKuva(x[0], 0);
      kuva.classList.add('pohja__tayte');
      kuva.style.left = '50%';
      kuva.style.top = x[1] + '%';
      kuva.style.width = x[2] + '%';
      kuva.style.height = x[2] + '%';
      kuva.style.transform = 'translate(-50%,-50%)';
      pp.appendChild(kuva);
    });
    pp.setAttribute('aria-label', T[i].nimi + ' ja ' + T[k].nimi);
    return pp;
  }

  /* Iso pizza lentää pinoon: kasvaa pinojen keskelle, pysähtyy hetkeksi
     ja kutistuu lentäessään paikalleen. Pinon oikea pizza odottaa
     piilossa, kunnes lento laskeutuu sen kohdalle.
     ⚠️ ISO KOPIO KUTISTUU, PIENI EI SUURENNU: suurennettu 25 px:n kuva
     olisi lennon ajan sumea. */
  function lenna(pp) {
    if (!pp.animate || (apu.rauhallinen && apu.rauhallinen())) return;
    var lento = pp.cloneNode(true);
    lento.classList.add('parit__lento');
    lento.removeAttribute('role');
    lento.removeAttribute('aria-label');
    lento.setAttribute('aria-hidden', 'true');
    lento.style.width = ISO + 'px';
    var a = tuotos.getBoundingClientRect();
    var r = tornirivi.getBoundingClientRect();
    var p = pp.getBoundingClientRect();
    var cx = (a.width - ISO) / 2;
    var cy = (r.top - a.top) + Math.max(0, (r.height - ISO) / 2);
    var tx = p.left - a.left, ty = p.top - a.top;
    var keski = 'translate(' + cx + 'px,' + cy + 'px) ';
    pp.classList.add('parit__odottaa');
    tuotos.appendChild(lento);
    var anim = lento.animate([
      { transform: keski + 'scale(.25)', opacity: 0, easing: 'ease-out' },
      { transform: keski + 'scale(1)', opacity: 1, offset: 0.2 },
      { transform: keski + 'scale(1)', opacity: 1, offset: 0.55, easing: 'ease-in-out' },
      { transform: 'translate(' + tx + 'px,' + ty + 'px) scale(' + (p.width / ISO) + ')', opacity: 1 }
    ], { duration: LENTO, fill: 'forwards' });
    lennot.push([pp, lento]);
    /* ⚠️ LASKEUTUMINEN AJASTIMELLA EIKÄ `onfinish`illa, kuten luukun 1
       kivissä: kokeen selain kelaa ajastimia (`--virtual-time-budget`),
       mutta animaatio ei siellä etene — ja 📐 mitattu: `onfinish`illa
       pizza jäi kokeessa piiloon pysyvästi. */
    setTimeout(function () { laskeudu(pp, lento); }, LENTO);
    void anim;
  }
  function laskeudu(pp, lento) {
    pp.classList.remove('parit__odottaa');
    if (lento.parentNode) lento.parentNode.removeChild(lento);
  }

  function teePizza(a, b) {
    var i = Math.min(a, b);
    var pp = pinoPizza(i, Math.max(a, b));
    tehdyt[avain(a, b)] = pp;
    pinot[i].pino.appendChild(pp);
    pinot[i].n += 1;
    pinot[i].luku.textContent = String(pinot[i].n);
    nimeaPino(i);
    maara += 1;
    laskuri.textContent = korvaa(S.tehty || 'Pizzoja tehty: {N}', maara);
    lenna(pp);
    jatka.style.display = '';
    if (maara >= KAIKKI) {
      /* Kaikki tehty: vastaus on laskurissa, joten kysymys väistyy. */
      teko = V.tekoKaikki || teko;
      kysymys.remove();
      lukitse();
      kerroKohdassa(tuotos, korvaa(V.kaikki || 'Erilaisia pizzoja on {N}.', KAIKKI), true);
      nayta();
      return;
    }
    kerroKohdassa(taytteet, V.uusi || 'Uusi pari valmis. Kokeile seuraavaa.', true);
  }

  function tarkista() {
    if (ohi) return;
    var v = String(syote.value || '').replace(/\s+/g, '');
    /* Näppäimistö kiinni, ettei se peitä Poksin repliikkiä. */
    syote.blur();
    if (!/^\d+$/.test(v)) {
      kerroKohdassa(kysymys, V.tyhja || 'Kirjoita vastaukseksi luku.');
    } else if (Number(v) === KAIKKI) {
      teko = V.tekoLaskettu || teko;
      syote.disabled = true;
      vastaa.disabled = true;
      lukitse();
      kerroKohdassa(kysymys, korvaa(V.oikein || 'Poksi laski saman: {N}.', KAIKKI), true);
    } else if (Number(v) < maara) {
      /* ⚠️ Ei «väärin»: luku, jonka lapsi on jo itse ylittänyt. */
      kerroKohdassa(kysymys, korvaa(V.vahan || 'Olet jo tehnyt {N} erilaista pizzaa.', maara));
    } else {
      kerroKohdassa(kysymys, V.toisin || 'Poksi sai eri luvun.');
    }
    nayta();
  }
  vastaa.addEventListener('click', tarkista);
  syote.addEventListener('keydown', function (ev) {
    if (ev.key === 'Enter') { ev.preventDefault(); tarkista(); }
  });

  laskuri.textContent = korvaa(S.tehty || 'Pizzoja tehty: {N}', 0);
  kerroKohdassa(taytteet, V.ensin || 'Valitse kaksi erilaista täytettä.');
  /* P134: luukun 20 oma ohjeääni `tehtava-20-1` (nauha 101, Marko 18.12.). */
  soitaLuukunOhje(luukku, apu);
};

/* ------------------------------- 20 · kolme tilausta, sama arvo */
/* ⚠️ PUTKI, EI LISTAA. Kolme tilausta tulee yksi kerrallaan: ruudulla
   on aina vain se, jonka pizzaa lapsi juuri tekee. Kolme pohjaa rinnakkain
   olisi vaatinut kolme täytevalikkoa, ja jo yksi on mitattuna noin 700 px
   korkea (ks. TEHTAVAT.toive).
   ⚠️ TÄYTTEEN ARVO NÄKYY, ja se on P2:n mukaan luvallista vain
   laskuluukuissa 5, 10, 11, 19 ja 20 — tämä on niistä viimeinen.
   ⛔ Ei ehdotuksia siitä, mitä pitäisi vielä lisätä: se on vastaus.
   Ratkaisuja on monta, ja juuri se on tämän luukun väite. */
TEHTAVAT.tilaukset = function (paikka, o, luukku, valmis, apu) {
  var TAVOITE = o.tavoite || 10;
  var tilaukset = (o.tilaukset || []).slice();
  var kohta = 0;
  var valitut = [];
  var ohi = false;
  /* ⚠️ TILAUS ENNEN PALAUTETTA. Palautekenttä syntyy ensin, joten
     ilman omaa paikkaansa tilausrivi jäi ohjaavan lauseen ALLE — ja se
     on tämän vuoron tavoite, ei sen kommentti. */
  var kuka = e('p', 'tilaus__kuka');
  paikka.appendChild(kuka);
  var palaute = palauteKentta(paikka);

  function summa(arvot) {
    return arvot.reduce(function (a, b) { return a + b; }, 0);
  }
  function valmisPizza(arvot, nimi) {
    var k = e('div', 'valmispizza');
    var pp = pizzaPohja('pohja--mini');
    levitaPohjalle(pp, apu.taytteet, arvot, summa(arvot) * 7 + 3);
    k.appendChild(pp);
    k.appendChild(e('span', 'valmispizza__lasku', nimi + ' · arvo ' + summa(arvot)));
    return k;
  }

  var taytteet = e('div', 'taytteet');
  var napit = {};
  apu.taytteet.forEach(function (t) {
    var n = tayteNappi(t, true);
    n.addEventListener('click', function () {
      if (ohi) return;
      var i = valitut.indexOf(t.arvo);
      if (i >= 0) valitut.splice(i, 1); else valitut.push(t.arvo);
      paivita();
    });
    napit[t.arvo] = n;
    taytteet.appendChild(n);
  });
  paikka.appendChild(taytteet);

  var pohja = pizzaPohja('pohja--pieni');
  paikka.appendChild(pohja);
  var arvorivi = e('p', 'toive__arvo');
  paikka.appendChild(arvorivi);

  /* `sailyta`: kolme valmista pizzaa jäävät näkyviin kuittaukseen — ne
     ovat tämän luukun koko todiste. Oman pohjan ALLE, kuten luukussa 10. */
  var valmiit = e('div', 'kympit vertailu sailyta');
  paikka.appendChild(valmiit);

  function tayttyy() {
    var t = tilaukset[kohta];
    return !!t && valitut.indexOf(t.tayte) >= 0 && summa(valitut) === TAVOITE;
  }

  function paivita() {
    apu.taytteet.forEach(function (t) {
      var v = valitut.indexOf(t.arvo) >= 0;
      napit[t.arvo].classList.toggle('tayte--valittu', v);
      napit[t.arvo].setAttribute('aria-pressed', v ? 'true' : 'false');
    });
    levitaPohjalle(pohja, apu.taytteet, valitut, 17);
    var s = summa(valitut);
    arvorivi.textContent = 'Arvo: ' + s;
    var t = tilaukset[kohta];
    kuka.textContent = t ? t.toive : '';

    if (tayttyy()) {
      valmiit.appendChild(valmisPizza(valitut.slice(), t.nimi));
      kohta += 1;
      valitut = [];
      if (kohta >= tilaukset.length) {
        ohi = true;
        levitaPohjalle(pohja, apu.taytteet, [], 17);
        arvorivi.textContent = '';
        kuka.textContent = '';
        taytteet.remove();
        pohja.remove();
        kerro(palaute, o.vastaukset.valmis, true);
        lopeta(paikka, valmis);
        return;
      }
      kerro(palaute, t.kuittaus || '', true);
      /* ⚠️ Seuraava tilaus vasta hetken päästä: muuten valmistunut
         pizza ja uusi pyyntö ilmestyvät samalla ruudunpiirrolla, eikä
         lapsi näe kumpaa varten hän teki täytteet. */
      setTimeout(function () { if (!ohi) paivita(); }, 900);
      return;
    }
    if (t && valitut.indexOf(t.tayte) >= 0) {
      kerro(palaute, o.vastaukset.tayte);
      return;
    }
    if (s === TAVOITE) {
      kerro(palaute, o.vastaukset.arvo);
      return;
    }
    kerro(palaute, valitut.length
      ? 'Napauta täytettä uudelleen, jos haluat ottaa sen pois.'
      : 'Napauta täytteitä pizzapohjalle.');
  }
  paivita();
};

/* ------------------------------- 14 · neljä valokuvaa samasta laatikosta

   ⚠️ KAKSI VAIHETTA, EI KAHTA TEHTÄVÄÄ (tyylisääntö 6: putki). Käsikirjoitus
   kysyy kaksi asiaa samassa vuorossa — järjestyksen ja sen, mikä toistuu —
   ja ne ovat sama oivallus eri suunnasta: vasta järjestetyistä kuvista näkee,
   että yksi pieni asia ei muuttunut. Ruudulla on silti aina yksi tavoite ja
   yksi tapa toimia.

   ⚠️ JÄRJESTYS LUETAAN KULUMISESTA, EI NUMEROSTA. Kuvissa ei ole
   vuosilukuja eikä tekstiä (ks. 37_Kuvatilaukset): numero kertoisi
   järjestyksen katsomatta, ja silloin tehtävä ei olisi havainto vaan
   lukujono — ja se on luukun 7 tehtävä.

   ⛔ EI KELLOA EIKÄ LASKURIA: väärä sijoitus ei vie yritystä, koska
   neljästä kuvasta kokeileminen ON tapa katsoa tarkemmin.

   ⚠️ KIELTÄYTYMINEN ON «KUVA PALASI TAKAISIN», EI «VÄÄRIN». Sama sopimus
   kuin luukuissa 4 ja 15: maailma kieltäytyy, lapsi ei. */
TEHTAVAT.valokuvat = function (paikka, o, luukku, valmis, apu) {
  var kuvat = o.kuvat || [];
  var N = kuvat.length;
  var seuraava = 0;                  // montako on jo aikajanalla
  var ohi = false;
  var palaute = palauteKentta(paikka);

  /* ⛔ YKSI VAIHE: JARJESTA, JA SE ON TEHTAVA (Marko 16.12.2026). Tassa oli
     toinen vaihe «etsi jokaisesta kuvasta sama vino kulma», ja Marko poisti
     kulman kasikirjoituksesta: *«oli tosi ilmeista, etta joka kuvassa on sama
     laatikko»*. Jarjestetty rivi kertoo sen jo itse — toinen vaihe pyysi
     lasta etsimaan sita minka han oli juuri nahnyt. ⛔ Ala palauta kulmia. */

  /* Aikajana: `sailyta`, koska lapsen järjestämä rivi on se, josta tarina
     jatkaa («Sehän olet sinä!»). */
  var jana = e('div', 'aikajana sailyta');
  var paat = e('div', 'aikajana__paat');
  paat.appendChild(e('span', 'aikajana__pää', (o.paat || {}).vanhin || 'vanhin'));
  paat.appendChild(e('span', 'aikajana__pää', (o.paat || {}).uusin || 'uusin'));
  var janaRivi = e('div', 'aikajana__rivi');
  var paikat = [];
  for (var i = 0; i < N; i++) {
    var p = e('div', 'aikajana__paikka');
    p.setAttribute('data-nro', String(i + 1));
    janaRivi.appendChild(p);
    paikat.push(p);
  }
  jana.appendChild(paat);
  jana.appendChild(janaRivi);
  paikka.appendChild(jana);

  var pakka = e('div', 'valokuvat__pakka');

  function kuvanOsoite(ika) {
    /* ⚠️ Osoitetaan SIIHEN nimeen, jonka kuva saa, vaikka kuvaa ei vielä
       olisi: tehtävä toimii sinä hetkenä kun kuva saapuu (sama kuvio kuin
       luukussa 9). Varakuva on tahallaan väärän näköinen, jotta puuttuva
       kuva ei näytä rikkinäiseltä koneistolta. */
    /* ⚠️ LUUKUN NUMERO LUETAAN LUUKUSTA, EI KIRJOITETA KASIN. 📐 Tassa luki
       `luukku-14-aika`, ja tehtava siirtyi P113:ssa luukkuun 16 — varanimi
       jai osoittamaan vanhaan numeroon, jollaista kuvaa ei tule koskaan
       olemaan. `tarina.py` nimeaa kuvan luukun mukaan, joten varanimen on
       seurattava samaa saantoa. */
    var kentta = o['aika' + ika + 'kuva'] || '';
    var nro = Number((luukku && luukku.paiva) || 0);
    var vara = 'luukku-' + (nro < 10 ? '0' : '') + nro + '-aika' + ika + '.webp';
    return 'kuvat/' + (/\.webp$/.test(kentta) ? kentta : vara);
  }

  var napit = kuvat.map(function (k) {
    var n = e('button', 'valokuva');
    n.type = 'button';
    n.setAttribute('data-ika', String(k.ika));
    n.appendChild(tilattuKuva(kuvanOsoite(k.ika), 'valokuva__kuva', o.sanat.tulossa));
    n.setAttribute('aria-label', k.teksti || '');
    n.addEventListener('click', function () {
      if (ohi || n.disabled) return;
      if (k.ika !== seuraava + 1) {
        /* ⚠️ Ei kerrota, mikä olisi oikein — vain että tämä ei jäänyt. */
        n.classList.add('valokuva--palasi');
        setTimeout(function () { n.classList.remove('valokuva--palasi'); }, 500);
        kerro(palaute, o.vastaukset.palasi);
        return;
      }
      siirra(n, k);
    });
    return n;
  });

  /* ⛔ PAKKA EI SAA OLLA VALMIIKSI JARJESTYKSESSA (Marko 16.12.2026: «kuvat
     ovat valmiiksi oikeassa jarjestyksessa ... sekoita kuvat, jotta
     ratkaisijan pitaa vahan enemman tehda»). Data luettelee kuvat ian
     mukaan, ja pakka rakennettiin samassa jarjestyksessa: lapsi napautti
     vain vasemmalta oikealle katsomatta kuvia. Sekoitus on nakyma, ei dataa
     — `data-ika` kertoo yha, mihin kukin kuuluu.
     ⚠️ ARVOTAAN, KUNNES YKSIKAAN KUVA EI OLE OMALLA PAIKALLAAN. Pelkka
     sekoitus jattaa joka 24. kerta koko oikean jarjestyksen ja useimmiten
     ainakin yhden kuvan valmiiksi kohdalleen. Yrityksia on rajattu, jottei
     outo data (yksi kuva, sama ika kahdesti) jaa pyorimaan. */
  var pakassa = napit.slice();
  var omallaan = function (n, j) { return Number(n.getAttribute('data-ika')) === j + 1; };
  for (var yritys = 0; N > 1 && yritys < 50; yritys++) {
    for (var s = N - 1; s > 0; s--) {
      var r = Math.floor(Math.random() * (s + 1));
      var vaihto = pakassa[s]; pakassa[s] = pakassa[r]; pakassa[r] = vaihto;
    }
    if (!pakassa.some(omallaan)) break;
  }
  pakassa.forEach(function (n) { pakka.appendChild(n); });
  paikka.appendChild(pakka);

  function siirra(n, k) {
    var kohta = paikat[seuraava];
    seuraava += 1;
    n.disabled = true;
    n.style.visibility = 'hidden';
    var kuoret = e('div', 'aikajana__kuva');
    kuoret.appendChild(tilattuKuva(kuvanOsoite(k.ika), 'valokuva__kuva', o.sanat.tulossa));
    kuoret.setAttribute('role', 'img');
    kuoret.setAttribute('aria-label', k.teksti || '');
    kohta.appendChild(kuoret);
    kohta.classList.add('aikajana__paikka--taynna');
    if (seuraava < N) { kerro(palaute, o.vastaukset.paikalleen); return; }
    ohi = true;
    pakka.remove();
    apurivi.remove();
    kerro(palaute, o.vastaukset.jarjestyksessa, true);
    lopeta(paikka, valmis);
  }

  /* ⚠️ APU KERTOO MISTÄ KATSOA, EI MITÄ VASTATA. Luukussa 7 sama nappi
     näyttää kohdan; tässä se ei voi, koska kohta on eri joka kuvassa —
     ja jos se näyttäisi ne, tehtävästä ei jäisi mitään. */
  var apurivi = e('div', 'vuoro__apu');
  var apunappi = e('button', 'nappi nappi--kevyt', o.apu || '');
  apunappi.type = 'button';
  apunappi.addEventListener('click', function () {
    kerro(palaute, o.apuTeksti);
  });
  apurivi.appendChild(apunappi);
  paikka.appendChild(apurivi);

  kerro(palaute, o.vastaukset.alku || '');
  soitaLuukunOhje(luukku, apu);
};

/* -------------------------------- 17 · paristot robotin rintaluukkuun

   P126 (16.12.2026): P1-ZZ4 sammui luukun 16 lopussa. Rintaluukussa on
   nelja paristolokeroa vierekkain: 8, 4, 2 ja 1 paristoa. Lokeron
   ylapuolella on merkkivalo, joka syttyy VASTA KUN LOKERO ON TAYNNA.
   Nayttö kertoo osan ja maaran, nelja kierrosta: SILMA 5, VIIKSET 6,
   KADET 11, SYDAN 15. Viimeisella kierroksella kaikki valot palavat ja
   robotti kaynnistyy (jalkeen-kuva).

   ⚠️ VALORIVI ON BINAARILUKU, MUTTA YKKOSIA JA NOLLIA EI NAYTETA (P126).
   Lapsi nakee vain valot ja paristot. ⛔ Ala lisaa naytolle «1011»-riviä
   tai lokeroihin numeroita: lokeron koon nakee sen reiista.

   ⚠️ PUOLILLAAN OLEVA LOKERO EI ANNA VIRTAA (P126: «taynna tai tyhja»).
   Sen valo valkahtaa ja sammuu — se on saannon ainoa opettaja, joten
   valkahdys tulee JOKA kerta kun lokero jaa vajaaksi. Kierros valmistuu
   vain, kun yhtaan vajaata lokeroa ei ole JA palavien lokeroiden paristot
   ovat tasan naytön maara.

   ⚠️ PARISTOT JAAVAT LOKEROIHIN KIERROKSELTA TOISELLE. Seuraava kierros
   alkaa edellisen valoista: 5 → 6 on «ota ykkonen pois, tayta kakkonen»,
   ja 11 → 15 on «tayta nelonen». Jos lokerot tyhjennettaisiin joka
   kierroksella, viimeinen kierros olisi viisitoista samaa napautusta
   eika lapsi nakisi, miten luvut muuttuvat toisikseen.

   ⚠️ VALITSE, SITTEN KOHDE — TAI VEDA. Sama tapa kuin luukussa 15 (Marko
   15.12.2026), jotta lapsi ei opettele kahta. Ero: valinta PYSYY, kun
   lahteessa on viela paristoja, joten kahdeksan lokero taytetaan yhdella
   valinnalla ja kahdeksalla napautuksella eika kuudellatoista.

   ⚠️ VALOT JA PARISTOT OVAT KUVITUSTA (P126, tyylisaanto 7b). Paristo on
   `luukku-17-paristo.webp`; palava valo on rajattu jalkeen-kuvan
   otsalampusta (`luukku-17-lamppu.webp`). Paneelin omat valot ovat
   sammuneet, ja palava valo nostetaan niiden paalle. ⛔ Ei piirrettya
   valoa (radial-gradient, ympyra) sen tilalle. */
TEHTAVAT.paristot = function (paikka, o, luukku, valmis, apu) {
  var G = o.geometria || {};
  var KL = G.leveys || 1200, KK = G.korkeus || 800;
  var LOKEROT = o.lokerot || [];
  var KIERROKSET = o.kierrokset || [];
  var PARISTOJA = o.paristoja || LOKEROT.reduce(function (a, l) { return a + l.koko; }, 0);
  var APU_KUN = o.apuKun || 2;
  var PITO = 1500;           // 📐 sama pito kuin luukun 11 kierroksilla (P93 D.1)
  var V = o.vastaukset || {};
  var S = o.sanat || {};

  var lokerossa = LOKEROT.map(function () { return 0; });
  var kierros = 0;
  var lukko = false;          // kierroksen vaihto kesken: napautukset odottavat
  var ohi = false;
  var valittu = null;         // null · -1 = laatikko · lokeron nro
  var estaKlikki = false;     // vedon jalkeinen klikkaus ei saa tehda toista siirtoa
  var liikaa = 0;             // montako kertaa tama kierros meni yli
  var apuNaytetty = false;
  var palaute;

  function kuva(nimi, vara) {
    return 'kuvat/' + (/\.webp$/.test(nimi || '') ? nimi : vara);
  }
  var PARISTO = kuva(o.paristokuva, 'luukku-17-paristo.webp');
  var LAMPPU = kuva(o.lamppukuva, 'luukku-17-lamppu.webp');
  function pros(x, koko) { return (100 * x / koko) + '%'; }
  /* ⚠️ RAJAUS: paneelikuvasta naytetaan vain rintaluukun leveys (`G.rajaus`,
     kuvan pikseleina). 📐 Mitattu 16.12. joulukokeen osassa 5: koko kuva
     258 px:n levyisena antoi kakkosen lokerolle 34 px ja ykkoselle 36 px,
     alle kosketusrajan 36 (P62 kohta 9). Robotin kasivarret reunoilla eivat
     ole tehtavaa, joten ne rajataan pois ja lokerot levenevat. Vaaka-
     asemat lasketaan rajauksen vasemmasta reunasta, pystyasemat koko
     kuvasta (pystyssa ei rajata). */
  var R0 = (G.rajaus || [0, KL])[0], RL = (G.rajaus || [0, KL])[1] - R0;
  function x17(x) { return pros(x - R0, RL); }
  function l17(w) { return pros(w, RL); }

  /* ---- naytto: osa ja maara ----
     Valmiit kierrokset jaavat naytolle pienina (P77: lapsen oma tyo ei
     katoa), nykyinen on iso. Sama ratkaisu kuin luukun 11 vaa'an
     yhtaloissa. `sailyta`: naytto jaa kuittaukseen. */
  var naytto = e('div', 'paristonaytto sailyta');
  naytto.setAttribute('aria-live', 'polite');
  naytto.setAttribute('aria-label', S.naytto || 'Näyttö');
  paikka.appendChild(naytto);
  function piirraNaytto() {
    naytto.textContent = '';
    KIERROKSET.forEach(function (k, i) {
      if (i > kierros) return;
      var valmisRivi = i < kierros || (i === kierros && ohi);
      var rivi = e('div', 'paristonaytto__rivi'
        + (valmisRivi ? ' paristonaytto__rivi--valmis' : ''));
      rivi.appendChild(e('span', 'paristonaytto__osa', k.nimi));
      rivi.appendChild(e('span', 'paristonaytto__maara', String(k.maara)));
      naytto.appendChild(rivi);
    });
  }

  /* ---- rintaluukku: kuva, valot, paristot ja lokerot kohteina ---- */
  var paneeli = e('div', 'paneeli17 sailyta');
  paneeli.style.aspectRatio = RL + ' / ' + KK;
  var pkuva = tilattuKuva(kuva(o.paneelikuva, 'luukku-17-paneeli.webp'),
                          'paneeli17__kuva', S.tulossa);
  pkuva.style.width = l17(KL);
  pkuva.style.left = pros(-R0, RL);
  paneeli.appendChild(pkuva);
  paikka.appendChild(paneeli);

  var lamput = [], napit = [], paristoKuvat = [];
  LOKEROT.forEach(function (l, nro) {
    var lamppu = e('img', 'paneeli17__lamppu');
    lamppu.src = LAMPPU;
    lamppu.alt = '';
    lamppu.draggable = false;
    var sade = G.valoSade || 33;
    lamppu.style.left = x17(l.valo - sade);
    lamppu.style.top = pros((G.valoY || 261) - sade, KK);
    lamppu.style.width = l17(2 * sade);
    paneeli.appendChild(lamppu);
    lamput.push(lamppu);

    /* Paristot seisovat lokeron reiissa: kuvan alareuna reian kohdalle.
       Kuvat ovat valmiina piilossa, ja `piirra` nayttaa niista `lokerossa`
       kappaletta — jokaisella paristolla on oma reikansa. */
    var omat = [];
    var pl = G.paristoLeveys || 80;
    var pk = pl * (G.paristoSuhde || 311 / 200);
    (l.reiat || []).forEach(function (x) {
      var p = e('img', 'paneeli17__paristo');
      p.src = PARISTO;
      p.alt = '';
      p.draggable = false;
      p.style.left = x17(x - pl / 2);
      p.style.top = pros((G.reikaY || 486) - pk, KK);
      p.style.width = l17(pl);
      paneeli.appendChild(p);
      omat.push(p);
    });
    paristoKuvat.push(omat);

    /* Lokero on nappi valon ylareunasta lokeron alareunaan: koko lokero on
       kohde, ei yksittainen reika. ⚠️ Nappien rajat (`vasen`/`oikea`) ovat
       kuvan lokeroita leveammat: naapurit koskettavat toisiaan, ja ykkonen
       ulottuu rajauksen reunaan asti. 📐 Ykkosen oma lokero on vain 110
       kuvapikselia, eli puhelimella alle kosketusrajan (P62 kohta 9). */
    var n = e('button', 'paneeli17__lokero');
    n.type = 'button';
    n.setAttribute('data-lokero', String(nro));
    n.setAttribute('data-koko', String(l.koko));
    n.style.left = x17(l.vasen);
    n.style.width = l17(l.oikea - l.vasen);
    n.style.top = pros(G.lokeroYla || 215, KK);
    n.style.height = pros((G.lokeroAla || 535) - (G.lokeroYla || 215), KK);
    n.addEventListener('click', function () {
      if (ohi || lukko) return;
      if (estaKlikki) { estaKlikki = false; return; }
      if (valittu === null) {
        /* Ilman valintaa lokero VALITSEE oman paristonsa (kuten luukun 15
           lautanen). Tyhja lokero pyytaa valitsemaan pariston. */
        if (lokerossa[nro] > 0) { valittu = nro; piirra(); return; }
        kerro(palaute, V.ensinParisto || V.alku || '');
        return;
      }
      if (valittu === nro) { valittu = null; piirra(); return; }
      /* ⚠️ TAYSI LOKERO VALITSEE OMAN PARISTONSA, VAIKKA JOKIN MUU OLISI
         VALITTUNA. 📐 Mitattu selaimessa 16.12.: kun kahdeksikko oli
         taytetty, laatikon paristo jai valituksi (valinta pysyy), ja lapsen
         seuraava teko «ota nelosesta pois» sai vastaukseksi «lokero on jo
         taynna». Tayteen lokeroon ei voi lisata, joten ainoa jarkeva
         tulkinta napautukselle on «otan tasta». Vedolla taysi lokero
         kieltaytyy edelleen (`siirra`), koska veto kertoo kohteen. */
      if (taynna(nro)) { valittu = nro; piirra(); return; }
      siirra(valittu, nro, true);
    });
    n.addEventListener('pointerdown', function (ev) {
      if (lokerossa[nro] > 0) vetoAlkaa(ev, nro);
    });
    paneeli.appendChild(n);
    napit.push(n);
  });

  /* ---- paristolaatikko: paikat ovat vakiot, jotta nakyma ei hypi ----
     📐 Sama syy kuin luukun 15 `poyta--jako`ssa: kun paristot vahenevat,
     rivi lyhenee ja seuraava napautus osuisi siihen kohtaan, jossa paristo
     OLI. Laatikossa on aina `PARISTOJA` paikkaa; tyhja paikka on nakymaton
     eika nappi. */
  var laatikko = e('div', 'paristot17');
  laatikko.setAttribute('role', 'group');
  paikka.appendChild(laatikko);
  laatikko.addEventListener('click', function (ev) {
    if (ohi || lukko) return;
    if (estaKlikki) { estaKlikki = false; return; }
    var nappi = ev.target && ev.target.closest && ev.target.closest('.paristot17__nappi');
    if (valittu !== null && valittu !== -1) { siirra(valittu, -1, true); return; }
    if (!nappi) { valittu = null; piirra(); return; }
    valittu = (valittu === -1) ? null : -1;
    piirra();
  });

  palaute = palauteKentta(paikka);

  function laatikossa() {
    return PARISTOJA - lokerossa.reduce(function (a, b) { return a + b; }, 0);
  }
  function taynna(i) { return lokerossa[i] >= LOKEROT[i].koko; }
  function vajaa(i) { return lokerossa[i] > 0 && !taynna(i); }
  function virta() {
    return LOKEROT.reduce(function (a, l, i) { return a + (taynna(i) ? l.koko : 0); }, 0);
  }

  /* Yksi paristo lahteesta kohteeseen. `pysy`: napautuksella valinta jaa
     lahteeseen, jos siella on viela paristoja (ks. alun selitys). */
  function siirra(mista, minne, pysy) {
    if (mista === minne || ohi || lukko) return false;
    if (mista === -1 ? laatikossa() <= 0 : lokerossa[mista] <= 0) return false;
    if (minne !== -1 && taynna(minne)) {
      /* Taysi lokero ei ota: sen paristot heilahtavat, ja valinta jaa.
         (Lokeron nappi on lapinakyva, joten heilahdus on paristoissa.) */
      paristoKuvat[minne].forEach(function (p) {
        p.classList.remove('paneeli17__paristo--ei');
        void p.offsetWidth;
        p.classList.add('paneeli17__paristo--ei');
        setTimeout(function () { p.classList.remove('paneeli17__paristo--ei'); }, 450);
      });
      kerro(palaute, V.taynna || '');
      return false;
    }
    if (mista !== -1) lokerossa[mista] -= 1;
    if (minne !== -1) lokerossa[minne] += 1;
    if (!pysy) valittu = null;
    else if (mista === -1 ? laatikossa() <= 0 : lokerossa[mista] <= 0) valittu = null;
    piirra();
    arvioi(minne !== -1 ? minne : mista);
    return true;
  }

  /* ---- VETO: paristo sormen alla, pudotus sinne minne sormi nousee ----
     Alle 8 px:n liike on napautus, joka hoidetaan klikkauksena. */
  var veto = null;
  function vetoAlkaa(ev, mista) {
    if (ohi || lukko || ev.button > 0) return;
    veto = { mista: mista, x: ev.clientX, y: ev.clientY, haamu: null, id: ev.pointerId };
  }
  function vetoLiikkuu(ev) {
    if (!veto || ev.pointerId !== veto.id) return;
    var dx = ev.clientX - veto.x, dy = ev.clientY - veto.y;
    if (!veto.haamu) {
      if (dx * dx + dy * dy < 64) return;
      veto.haamu = e('img', 'paristo17--haamu');
      veto.haamu.src = PARISTO;
      veto.haamu.alt = '';
      document.body.appendChild(veto.haamu);
    }
    ev.preventDefault();
    veto.haamu.style.left = ev.clientX + 'px';
    veto.haamu.style.top = ev.clientY + 'px';
  }
  function vetoPaattyy(ev) {
    if (!veto || ev.pointerId !== veto.id) return;
    var v = veto;
    veto = null;
    if (!v.haamu) return;              // napautus: klikkaus hoitaa
    v.haamu.remove();
    estaKlikki = true;
    setTimeout(function () { estaKlikki = false; }, 0);
    var alla = document.elementFromPoint(ev.clientX, ev.clientY);
    var lokero = alla && alla.closest && alla.closest('.paneeli17__lokero');
    var minne = null;
    if (lokero && napit.indexOf(lokero) >= 0) minne = napit.indexOf(lokero);
    else if (alla && alla.closest && alla.closest('.paristot17') === laatikko) minne = -1;
    valittu = null;
    if (minne === null || !siirra(v.mista, minne, false)) piirra();
  }
  function vetoPeruttu(ev) {
    if (!veto || ev.pointerId !== veto.id) return;
    if (veto.haamu) veto.haamu.remove();
    veto = null;
    piirra();
  }
  document.addEventListener('pointermove', vetoLiikkuu, { passive: false });
  document.addEventListener('pointerup', vetoPaattyy);
  document.addEventListener('pointercancel', vetoPeruttu);

  function piirra() {
    var jaljella = laatikossa();
    if (valittu === -1 && jaljella <= 0) valittu = null;
    if (valittu !== null && valittu >= 0 && lokerossa[valittu] <= 0) valittu = null;

    laatikko.innerHTML = '';
    for (var i = 0; i < PARISTOJA; i++) {
      if (i >= jaljella) { laatikko.appendChild(e('span', 'paristot17__tyhja')); continue; }
      var pn = e('button', 'paristot17__nappi');
      pn.type = 'button';
      pn.setAttribute('aria-label', S.paristo || 'Paristo');
      var pk = e('img', 'paristo17');
      pk.src = PARISTO;
      pk.alt = '';
      pk.draggable = false;
      /* Valittuna nakyy YKSI paristo: se joka lahtee seuraavalla napautuksella. */
      var tamaValittu = valittu === -1 && i === jaljella - 1;
      if (tamaValittu) pk.classList.add('paristo17--valittu');
      pn.setAttribute('aria-pressed', tamaValittu ? 'true' : 'false');
      pn.appendChild(pk);
      pn.addEventListener('pointerdown', function (ev) { vetoAlkaa(ev, -1); });
      laatikko.appendChild(pn);
    }
    laatikko.setAttribute('aria-label', jaljella ? (S.laatikko || '') : (S.laatikkoTyhja || ''));
    laatikko.classList.toggle('paristot17--kohde', valittu !== null && valittu !== -1);

    /* 🔴 YLIMAARAINEN PARISTO VILKKUU (Marko 18.12.2026: «ilmoittaa siita
       ylimaaraisesta paristosta jotenkin. Se ylimaarainen paristokin voi
       alkaa vaikka vilkkua tai hehkua»). Ylimaarainen = vajaan lokeron
       paristo silloin, kun palavat valot ovat jo juuri oikea maara: se on
       ainoa este (ks. `arvioi`). Vilkunta kestaa niin kauan kuin este, eli
       katoaa heti kun paristot on otettu pois.
       ⛔ Ei vilkuntaa tavallisen tayttamisen aikana: kahdeksikkoa
       taytettaessa sen paristot ovat vajaita, mutta eivat ylimaaraisia. */
    var kk = KIERROKSET[kierros];
    var este = !ohi && !!kk && virta() === kk.maara;
    LOKEROT.forEach(function (l, nro) {
      paristoKuvat[nro].forEach(function (p, k) {
        p.classList.toggle('paneeli17__paristo--nakyy', k < lokerossa[nro]);
        p.classList.toggle('paristo17--valittu',
                           valittu === nro && k === lokerossa[nro] - 1);
        p.classList.toggle('paneeli17__paristo--ylimaara',
                           este && vajaa(nro) && k < lokerossa[nro]);
      });
      lamput[nro].classList.toggle('paneeli17__lamppu--palaa', taynna(nro));
      /* ⚠️ TAYSI LOKERO KATKAISEE VALKAHDYKSEN. 📐 Mitattu 16.12.: kun
         neljas paristo tuli alle 0,7 s kolmannen jalkeen, edellisen
         valkahdyksen animaatio peitti palavan valon (animaatio voittaa
         luokan `opacity`n), ja valo nayttaisi sammuneelta kunnes ajastin
         poisti luokan. */
      if (taynna(nro)) lamput[nro].classList.remove('paneeli17__lamppu--valkahtaa');
      var n = napit[nro];
      n.classList.toggle('paneeli17__lokero--kohde', valittu !== null && valittu !== nro);
      n.setAttribute('data-n', String(lokerossa[nro]));
      n.setAttribute('aria-label', (S.lokero || '{N}/{K}')
        .replace('{K}', String(l.koko)).replace('{N}', String(lokerossa[nro]))
        + ', ' + (taynna(nro) ? (S.valoPalaa || '') : (S.valoPimea || '')));
    });
  }

  /* Vajaan lokeron valo valkahtaa ja sammuu. Luokka otetaan pois ja
     lisataan uudelleen, jotta toinen paristo samaan lokeroon valkahtaa
     myos. ⚠️ Valkahdys ei ole palava valo: `--palaa` ja `--valkahtaa`
     eivat ole koskaan paalla yhta aikaa — `piirra` poistaa valkahdyksen
     tayden lokeron valosta, ja `arvioi` valkahduttaa vain vajaan. */
  function valkahda(i) {
    var l = lamput[i];
    l.classList.remove('paneeli17__lamppu--valkahtaa');
    void l.offsetWidth;
    l.classList.add('paneeli17__lamppu--valkahtaa');
    setTimeout(function () { l.classList.remove('paneeli17__lamppu--valkahtaa'); }, 700);
  }

  function arvioi(muuttui) {
    if (muuttui !== undefined && muuttui !== -1 && vajaa(muuttui)) valkahda(muuttui);
    var k = KIERROKSET[kierros];
    if (!k) return;
    var vajaita = LOKEROT.some(function (l, i) { return vajaa(i); });
    var v = virta();
    if (!vajaita && v === k.maara) { kierrosValmis(); return; }
    /* 🔴 VALOT RIITTAVAT, MUTTA VAJAA LOKERO ESTAA (palaute 17.12.2026).
       Mutari: «piti ohittaa tehtava, vaikka oli suorittanut sen» ja
       «menikohan seuraavaan ennen kuin edellinen oli taytetty». 📐 Toistettu
       18.12. 375 px:n ruudulla: yksi paristo kahdeksikkoon, nelonen ja
       ykkonen tayteen → valot 4 + 1 = 5 palavat, naytto pyytaa SILMA 5,
       ja ainoa palaute oli «Valo syttyy vasta, kun lokero on taynna».
       Kahdeksikon yksi paristo on kuvan reunassa eika sita huomaa. Lisaksi
       laatikon paristo pysyi valittuna, joten vajaan lokeron napautus
       LISASI pariston, vaikka aikuinenkin yritti ottaa sen pois.
       Siksi juuri tassa tilassa: kaikki vajaat valot valkahtavat, palaute
       sanoo mika estaa, ja laatikon valinta purkautuu, jolloin vajaan
       lokeron napautus nostaa sen pariston. ⛔ Lokeron valinta jaa: lapsi
       voi olla juuri tyhjentamassa vajaata lokeroa (valinta pysyy). */
    if (vajaita && v === k.maara) {
      LOKEROT.forEach(function (l, i) { if (vajaa(i)) valkahda(i); });
      if (valittu === -1) { valittu = null; piirra(); }
      kerro(palaute, V.vajaaEste || V.kesken || '');
      return;
    }
    if (vajaita) { kerro(palaute, V.kesken || ''); return; }
    if (v === 0) { kerro(palaute, apuNaytetty ? (V.apu || '') : (V.alku || '')); return; }
    if (v < k.maara) { kerro(palaute, apuNaytetty ? (V.apu || '') : (V.vahan || '')); return; }
    /* Liikaa virtaa. ⚠️ Ei lukua: «virtaa on kolme liikaa» olisi vastaus. */
    liikaa += 1;
    if (liikaa >= APU_KUN) apuNaytetty = true;
    kerro(palaute, apuNaytetty ? (V.apu || V.liikaa || '') : (V.liikaa || ''));
  }

  function kierrosValmis() {
    var k = KIERROKSET[kierros];
    valittu = null;
    piirra();
    kerro(palaute, k.teksti || '', true);
    if (kierros >= KIERROKSET.length - 1) {
      /* SYDAN: kaikki valot palavat. Tulos jaa ruudulle (P77), ja lapsi
         jatkaa itse — sen jalkeen kalenteri nayttaa jalkeen-kuvan. */
      ohi = true;
      piirraNaytto();
      napit.forEach(function (n) { n.disabled = true; n.classList.remove('paneeli17__lokero--kohde'); });
      /* Tyhja laatikko lahtee: se ei ole lapsen tyota vaan 110 px tyhjaa
         paneelin ja palautteen valissa (📐 390 px:n ruudulla 16.12.).
         Sama kuin luukun 16 kuvapakka. */
      laatikko.remove();
      document.removeEventListener('pointermove', vetoLiikkuu);
      document.removeEventListener('pointerup', vetoPaattyy);
      document.removeEventListener('pointercancel', vetoPeruttu);
      lopeta(paikka, valmis);
      return;
    }
    /* ⚠️ PITO ENNEN UUTTA KIERROSTA, JA SEN AIKANA KOSKETUS ODOTTAA. Lapsi
       nakee valojen palavan ja nayton rivin valmistuvan ennen kuin naytto
       pyytaa uutta. Paristot jaavat lokeroihin (ks. alku).
       Kierrosaani soi HETI, ei pidon jalkeen: «Robotin silma syttyi!» on
       vastaus siihen mita lapsi juuri teki, ja sen loppu «Seuraavaksi
       viikset» osuu hetkeen jolloin uusi rivi tulee naytolle. */
    lukko = true;
    naytto.classList.add('paristonaytto--valmis');
    kerroKierros(kierros + 1);
    setTimeout(function () {
      if (ohi) return;
      kierros += 1;
      liikaa = 0;
      apuNaytetty = false;
      lukko = false;
      naytto.classList.remove('paristonaytto--valmis');
      piirraNaytto();
    }, PITO);
  }

  /* Kierrosaani `tehtava-17-kierros-N` soi, kun N:s kierros on valmis
     (P126: kolme kierrosaanta neljalle kierrokselle — ohje `tehtava-17-1`
     kertoo ensimmaisen; nauha 97: «Robotin silma syttyi! Seuraavaksi
     viikset.»). Se jaa «Kuuntele uudelleen» -napin ohjeeksi, joten napista
     kuulee, mita robotti nyt tarvitsee. ⛔ EI ILMOITETA OHJEEKSI NIMEA,
     JOTA EI OLE AANITETTY: «Kuuntele uudelleen» soittaisi hiljaisuutta
     (sama saanto kuin luukussa 11). */
  function kerroKierros(n) {
    if (!apu || !apu.soitaOhje || !luukku || !luukku.paiva) return;
    var nro = Number(luukku.paiva);
    var nimi = 'tehtava-' + (nro < 10 ? '0' : '') + nro + '-kierros-' + n;
    if (!apu.onkoAani) { apu.soitaOhje(nimi); return; }
    apu.onkoAani(nimi).then(function (on) { if (on && !ohi) apu.soitaOhje(nimi); });
  }

  piirraNaytto();
  piirra();
  kerro(palaute, V.alku || '');
  soitaLuukunOhje(luukku, apu);
};

/* ------------------------------ 18 · pizzanleikkuu robotin leikkurilla

   P131 (17.12.2026): pizza ylhäältä puulaudalla, laudan reunassa 12
   kultaista nastaa kuin kellotaulussa. Lapsi napauttaa nastaa, ja robotin
   leikkuri leikkaa pizzan KESKIPISTEESTÄ nastan kohdalle. Uusi napautus
   samaan nastaan poistaa leikkauksen. Kolme kierrosta, joka kierroksella
   uusi pizza ja uusi apinaporukka: 2, 4 ja 3 apinaa.
   Lisäksi sormella voi vetää (Marko 18.12.2026), ks. «veto» alempana, ja
   nastat vilkkuvat, kunnes ensimmäinen leikkaus on tehty.

   ⚠️ TASAN = TASAVÄLEIN. N apinalle kelpaa N leikkausta, joiden välit ovat
   kaikki 12 / N nastaa. Kolmella apinalla puolittaminen ei auta (P131):
   12 ja 6 ja mikä tahansa kolmas antaa puolikkaan ja kaksi pienempää.

   ⚠️ VÄÄRÄ JAKO EI SANO «VÄÄRIN» (P77 kohta 2). Apinat riitelevät
   (`tehtava-18-riita`), ja pizzan ympärillä sakenee hetkeksi violetti savu.
   Leikkaukset jäävät, ja lapsi poistaa itse sen, jonka haluaa.
   ⚠️ Robotin sydäntä tehtävän kuvassa ei ole, joten sen välkähdystä ei
   näytetä: Code ei piirrä robottia (P47).

   ⚠️ PALAT OVAT PIZZAKUVAN RAJAUKSIA, EIVÄT PIIRROKSIA (P131, P47). Pala on
   sama kuva leikattuna `clipPath`illa keskipisteestä pizzan mitattua
   reunaa pitkin (`geometria.reuna`, 5 asteen välein), joten lauta ei tule
   palan mukana. Leikkausviiva on lapsen työkalu kuten luukun 8 viiva, ei
   kuvitusta.
   📐 Mitattu 17.12. kuvasta `luukku-18-pizza.webp` (900 x 896): nastojen
   keskipiste (448,3 · 445,1) on myös pizzan keskipiste, ja kuoren tumma
   ääriviiva on 364–380 px:n päässä siitä. Nastojen kulmat poikkeavat 30
   asteen kerrannaisista enintään 2,1 astetta. ⚠️ Ensimmäinen mittaus luki
   kuoren VAALEUDESTA ja sai keskipisteeksi (440,6 · 432,0): varjon puolella
   kuori on tumma, ja reunaviiva leikkasi kuoren läpi oikealla ja alhaalla.
   Tumma ääriviiva on kuvan oma reuna joka puolella.

   ⚠️ VALMIIT PIZZAT JÄÄVÄT RIVIIN (P131): kaksikon, nelikon ja kolmikon
   palat samassa mittakaavassa vierekkäin, jotta b-osan «Teillä on isommat
   palat!» näkyy lapselle: puolikas, neljännes ja kolmannes rinnakkain. */
/* Rajausten tunnukset koko sivulle: valmis vuoro jää kuittaukseen
   (`sailyta`), joten uusi avaus ei saa käyttää samoja tunnuksia. */
var leikkaaTunnus = 0;
TEHTAVAT.leikkaa = function (paikka, o, luukku, valmis, apu) {
  var G = o.geometria || {};
  var KL = G.leveys || 900, KK = G.korkeus || 896;
  var KX = G.keski ? G.keski[0] : KL / 2, KY = G.keski ? G.keski[1] : KK / 2;
  var NASTAT = G.nastat || [];
  var N = NASTAT.length;
  var REUNA = G.reuna || [];
  var NK = G.nastaKoko || 130;
  var KIERROKSET = o.kierrokset || [];
  var V = o.vastaukset || {};
  var S = o.sanat || {};
  var KUVA = 'kuvat/' + (/\.webp$/.test(o.pizzakuva || '') ? o.pizzakuva : 'luukku-18-pizza.webp');
  var PITO = 1500;            // 📐 sama pito kuin luukun 17 kierroksilla
  var SAVU = 900;
  var RAKO = 24;              // palojen väli lautasella, kuvapikseleinä

  var leikattu = [];          // nastojen numerot (0 = kello 12) napautusjärjestyksessä
  var kierros = 0;
  var lukko = false;          // kierroksen vaihto kesken: napautukset odottavat
  var ohi = false;
  var palaute;

  function pros(x, koko) { return (100 * x / koko) + '%'; }
  function piste(aste, r) {
    var a = aste * Math.PI / 180;
    return [KX + r * Math.sin(a), KY - r * Math.cos(a)];
  }
  /* Nastan kulma keskipisteestä: 0 = ylös, myötäpäivään, asteina. */
  function kulma(i) {
    var p = NASTAT[i];
    var a = Math.atan2(p[0] - KX, -(p[1] - KY)) * 180 / Math.PI;
    return a < 0 ? a + 360 : a;
  }
  function sade(aste) {
    if (!REUNA.length) return Math.min(KL, KK) * 0.42;
    var askel = 360 / REUNA.length;
    var a = ((aste % 360) + 360) % 360;
    var i = Math.floor(a / askel), f = (a - i * askel) / askel;
    return REUNA[i % REUNA.length] * (1 - f) + REUNA[(i + 1) % REUNA.length] * f;
  }
  /* Pala keskipisteestä kulmasta a1 kulmaan a2 (a2 > a1) pizzan omaa
     reunaa pitkin. */
  function palanPolku(a1, a2) {
    var d = 'M' + KX + ' ' + KY;
    var askelia = Math.max(2, Math.ceil((a2 - a1) / 2.5));
    for (var k = 0; k <= askelia; k++) {
      var a = a1 + (a2 - a1) * k / askelia;
      var p = piste(a, sade(a));
      d += ' L' + p[0].toFixed(1) + ' ' + p[1].toFixed(1);
    }
    return d + ' Z';
  }
  function pizzakuva() {
    var kuva = svg('image', { x: 0, y: 0, width: KL, height: KK });
    kuva.setAttribute('href', KUVA);
    kuva.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', KUVA);
    return kuva;
  }
  function jarjestyksessa() {
    return leikattu.slice().sort(function (a, b) { return a - b; });
  }

  /* ---- näyttö: apinaporukka. Valmiit rivit jäävät pieninä (P77). ---- */
  var naytto = e('div', 'leikkuunaytto sailyta');
  naytto.setAttribute('aria-live', 'polite');
  paikka.appendChild(naytto);
  function piirraNaytto() {
    naytto.textContent = '';
    KIERROKSET.forEach(function (k, i) {
      if (i > kierros) return;
      var jaettu = i < kierros || (i === kierros && ohi);
      naytto.appendChild(e('div', 'leikkuunaytto__rivi'
        + (jaettu ? ' leikkuunaytto__rivi--valmis' : ''), k.rivi || ''));
    });
  }

  /* ---- lauta: pizzakuva, leikkausviivat ja nastat nappeina ----
     Nastat ovat läpinäkyviä nappeja kuvan nastojen päällä, prosentteina
     kuvan koosta, joten ne pysyvät nastojen kohdalla joka leveydellä. */
  var lauta = e('div', 'leikkuulauta sailyta');
  lauta.style.aspectRatio = KL + ' / ' + KK;
  lauta.setAttribute('role', 'group');
  lauta.setAttribute('aria-label', S.lauta || '');
  var lava = svg('svg', { viewBox: '0 0 ' + KL + ' ' + KK, class: 'leikkuulauta__kuva',
                          'aria-hidden': 'true', focusable: 'false' });
  lava.appendChild(pizzakuva());
  var viivat = svg('g', { class: 'leikkuulauta__viivat' });
  lava.appendChild(viivat);
  lauta.appendChild(lava);
  /* Uuden pizzan tulo soi kerran: valmis vuoro siirtyy kuittaukseen
     (`sailyta`), ja siirto käynnistäisi jääneen animaation uudelleen. */
  lauta.addEventListener('animationend', function () {
    lauta.classList.remove('leikkuulauta--uusi');
  });
  var vetokerros = svg('g', { class: 'leikkuulauta__vetokerros' });
  lava.appendChild(vetokerros);
  var napit = NASTAT.map(function (p, i) {
    var n = e('button', 'leikkuulauta__nasta');
    n.type = 'button';
    n.setAttribute('data-nasta', String(i));
    /* ⚠️ Reunanastan kosketusala pysyy kuvan sisällä (P76 kohta 1):
       kello 3:n ja 9:n nastat ovat 40 px:n päässä kuvan reunasta, ja
       keskitetty 130 px:n ala ylitti kortin 360 px:n ruudulla. */
    var vasen = Math.max(0, Math.min(KL - NK, p[0] - NK / 2));
    var yla = Math.max(0, Math.min(KK - NK, p[1] - NK / 2));
    n.style.left = pros(vasen, KL);
    n.style.top = pros(yla, KK);
    n.style.width = pros(NK, KL);
    n.style.height = pros(NK, KK);
    /* Vihjevalo kuvan nastan keskelle: reunanastan nappi ei ole nastan
       kohdalla keskitetty (yllä), joten valon paikka annetaan erikseen.
       `--i` porrastaa valon kiertämään kellotaulun ympäri. */
    n.style.setProperty('--nx', pros(p[0] - vasen, NK));
    n.style.setProperty('--ny', pros(p[1] - yla, NK));
    n.style.setProperty('--i', String(i));
    n.addEventListener('click', function () { napauta(i); });
    lauta.appendChild(n);
    return n;
  });
  paikka.appendChild(lauta);

  /* ---- veto: sormella leikkaaminen ----
     ⚠️ RAAHAUS JA NAPAUTUS MOLEMMAT (Marko 30.11.2026: «Eli molempi
     parempi. Tämä koskee kaikkia pelejä.»), ja luukussa 8 pala leikataan
     vetämällä. Marko 18.12.2026: «Koitin sormella sitä ensin puolittaa
     mutta se ei hyväksynyt sitä.» Leikkuri leikkaa yhä KESKIPISTEESTÄ
     nastalle (P131), joten veto napsahtaa nastoihin:
       · reunasta reunaan keskikohdan kautta: halkaisija. Lähes suora veto
         suoristuu kahdeksi VASTAKKAISEKSI nastaksi, koska lapsen sormi ei
         osu keskipisteeseen tarkalleen.
       · keskeltä reunalle tai reunalta kohti keskustaa: yksi nasta.
       · veto, joka ei käy lähellä keskustaa (reunan siivu, suikaleet), ei
         leikkaa: sellaista leikkausta robotin leikkuri ei tee. Nastat
         vilkkuvat muistutukseksi, eikä teksti muutu (ei «väärin», P77).
     Veto vain LISÄÄ leikkauksia. Poisto on yhä nastan napautus.
     ⚠️ Kaappaus vasta liikkeestä: jos se otettaisiin jo painalluksessa,
     napautuksen `click` osuisi laudalle eikä nastaan, ja napautus lakkaisi
     toimimasta. */
  var KESKUS = 0.3 * (REUNA.length ? Math.max.apply(null, REUNA) : Math.min(KL, KK) * 0.42);
  var VETO_MIN = 12;          // px ruudulla: lyhyempi liike on napautus (P75: 6 < 12 < 24)
  var veto = null;
  function kuvaPiste(ev) {
    var r = lauta.getBoundingClientRect();
    return [(ev.clientX - r.left) / r.width * KL, (ev.clientY - r.top) / r.height * KK];
  }
  function etaisyys(p) { return Math.sqrt((p[0] - KX) * (p[0] - KX) + (p[1] - KY) * (p[1] - KY)); }
  function pisteenKulma(p) {
    var a = Math.atan2(p[0] - KX, -(p[1] - KY)) * 180 / Math.PI;
    return a < 0 ? a + 360 : a;
  }
  function kulmaero(a, b) { var d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; }
  function lahinNasta(aste) { return Math.round(aste / (360 / N)) % N; }
  /* Vedon reitin lähin kohta keskipisteeseen, myös näytteiden välissä:
     nopea veto antaa vain muutaman `pointermove`n. */
  function lahinKeskusta(polku) {
    var min = etaisyys(polku[0]);
    for (var k = 1; k < polku.length; k++) {
      var a = polku[k - 1], b = polku[k];
      var dx = b[0] - a[0], dy = b[1] - a[1], pit = dx * dx + dy * dy;
      var t = pit ? Math.max(0, Math.min(1, ((KX - a[0]) * dx + (KY - a[1]) * dy) / pit)) : 0;
      min = Math.min(min, etaisyys([a[0] + t * dx, a[1] + t * dy]));
    }
    return min;
  }
  /* Vedon nastat, tai null jos veto ei leikkaa (ks. yllä). */
  function vetoNastat(polku) {
    var a = polku[0], b = polku[polku.length - 1];
    var ra = etaisyys(a), rb = etaisyys(b), ka = pisteenKulma(a), kb = pisteenKulma(b);
    if (ra < KESKUS && rb < KESKUS) return null;
    if (ra < KESKUS) return [lahinNasta(kb)];
    if (rb < KESKUS) return [lahinNasta(ka)];
    if (kulmaero(ka, kb) <= 25) return [lahinNasta(ra >= rb ? ka : kb)];
    if (lahinKeskusta(polku) > KESKUS) return null;
    if (kulmaero(ka, kb) >= 140) {
      var j = lahinNasta(pisteenKulma([KX + b[0] - a[0], KY + b[1] - a[1]]));
      return [(j + N / 2) % N, j];
    }
    return [lahinNasta(ka), lahinNasta(kb)];
  }
  /* Sormen jälki ja tulevat leikkaukset vedon aikana: lapsi näkee, mihin
     nastaan veto napsahtaa, ennen kuin nostaa sormen. */
  function piirraVeto() {
    vetokerros.textContent = '';
    vetokerros.appendChild(svg('polyline', { class: 'leikkuulauta__veto',
      points: veto.polku.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ') }));
    (vetoNastat(veto.polku) || []).forEach(function (i) {
      if (leikattu.indexOf(i) >= 0) return;
      vetokerros.appendChild(svg('line', { x1: KX, y1: KY, x2: NASTAT[i][0], y2: NASTAT[i][1],
                                           class: 'leikkuulauta__tuleva', 'data-nasta': String(i) }));
    });
  }
  function muistuta() {
    lauta.classList.remove('leikkuulauta--muistuta');
    void lauta.offsetWidth;
    lauta.classList.add('leikkuulauta--muistuta');
    setTimeout(function () { lauta.classList.remove('leikkuulauta--muistuta'); }, 3600);
  }
  /* ⚠️ Pidon aikana (`lukko`) veto ei ala lainkaan, ja se riittää: veto
     päättyy vain samaan sormeen, joten kierros ei voi valmistua kesken
     vedon. */
  lauta.addEventListener('pointerdown', function (ev) {
    if (ohi || lukko || (ev.pointerType === 'mouse' && ev.button !== 0)) return;
    veto = { id: ev.pointerId, x: ev.clientX, y: ev.clientY, polku: [kuvaPiste(ev)], liikkui: false };
  });
  lauta.addEventListener('pointermove', function (ev) {
    if (!veto || ev.pointerId !== veto.id) return;
    if (!veto.liikkui) {
      if (Math.abs(ev.clientX - veto.x) + Math.abs(ev.clientY - veto.y) < VETO_MIN) return;
      veto.liikkui = true;
      if (lauta.setPointerCapture) { try { lauta.setPointerCapture(ev.pointerId); } catch (x) {} }
    }
    veto.polku.push(kuvaPiste(ev));
    piirraVeto();
    ev.preventDefault();
  });
  function lopetaVeto(ev, leikkaa) {
    if (!veto || ev.pointerId !== veto.id) return;
    var v = veto;
    veto = null;
    vetokerros.textContent = '';
    if (!v.liikkui || !leikkaa) return;
    v.polku.push(kuvaPiste(ev));
    var uudet = vetoNastat(v.polku);
    if (!uudet) { muistuta(); return; }
    var lisatty = false;
    uudet.forEach(function (i) {
      if (leikattu.indexOf(i) < 0) { leikattu.push(i); lisatty = true; }
    });
    if (!lisatty) return;
    piirra();
    arvioi();
  }
  lauta.addEventListener('pointerup', function (ev) { lopetaVeto(ev, true); });
  lauta.addEventListener('pointercancel', function (ev) { lopetaVeto(ev, false); });

  /* ---- valmiit pizzat lautasilla ---- */
  var tehdyt = e('div', 'leikkuutehdyt sailyta');
  tehdyt.setAttribute('aria-label', S.tehdyt || '');
  paikka.appendChild(tehdyt);

  palaute = palauteKentta(paikka);

  function piirra() {
    viivat.textContent = '';
    leikattu.forEach(function (i) {
      var p = NASTAT[i];
      /* Tumma alle ja vaalea päälle: viiva erottuu sekä juustosta että
         kuoresta. */
      viivat.appendChild(svg('line', { x1: KX, y1: KY, x2: p[0], y2: p[1],
                                       class: 'leikkuulauta__varjo' }));
      viivat.appendChild(svg('line', { x1: KX, y1: KY, x2: p[0], y2: p[1],
                                       class: 'leikkuulauta__viiva', 'data-nasta': String(i) }));
    });
    /* Vihjevalo sammuu ensimmäisestä leikkauksesta eikä palaa uusiin
       pizzoihin: lapsi on jo löytänyt nastat. */
    if (leikattu.length) lauta.classList.add('leikkuulauta--osattu');
    napit.forEach(function (n, i) {
      var on = leikattu.indexOf(i) >= 0;
      n.classList.toggle('leikkuulauta__nasta--leikattu', on);
      n.setAttribute('aria-pressed', on ? 'true' : 'false');
      n.setAttribute('aria-label', (S.nasta || '{K}').replace('{K}', String(i === 0 ? 12 : i))
        + (on ? ', ' + (S.leikattu || '') : ''));
    });
  }

  /* Tasavälein: jokainen väli on 12 / n nastaa. */
  function tasan(n) {
    if (leikattu.length !== n || !n || N % n) return false;
    var s = jarjestyksessa(), vali = N / n;
    for (var k = 0; k < s.length; k++) {
      var seuraava = k + 1 < s.length ? s[k + 1] : s[0] + N;
      if (seuraava - s[k] !== vali) return false;
    }
    return true;
  }

  function napauta(i) {
    if (ohi || lukko) return;
    var j = leikattu.indexOf(i);
    if (j >= 0) leikattu.splice(j, 1);
    else leikattu.push(i);
    piirra();
    arvioi();
  }

  /* ⚠️ VÄHEMMÄN LEIKKAUKSIA KUIN APINOITA EI ARVIOIDA. Lapsi leikkaa neljän
     apinan pizzaa nasta kerrallaan, ja «paloja on liian vähän» jokaisen
     välivaiheen jälkeen laskisi hänen puolestaan (sääntö 2). */
  function arvioi() {
    var k = KIERROKSET[kierros];
    if (!k) return;
    var n = k.apinoita;
    if (leikattu.length < n) { kerro(palaute, V.alku || ''); return; }
    if (leikattu.length > n) { kerro(palaute, V.liikaa || ''); return; }
    if (tasan(n)) { kierrosValmis(); return; }
    riita();
  }

  function riita() {
    kerro(palaute, V.riita || '');
    lauta.classList.remove('leikkuulauta--riita');
    void lauta.offsetWidth;
    lauta.classList.add('leikkuulauta--riita');
    setTimeout(function () { lauta.classList.remove('leikkuulauta--riita'); }, SAVU);
    soitaRiita();
  }
  /* ⚠️ RIITA EI OLE OHJE: `soitaSanat` eikä `soitaOhje`, jotta «Kuuntele
     uudelleen» soittaa yhä ohjeen eikä apinoiden riitaa (sama syy kuin
     luukun 11 robotin sanoissa). Puuttuva tiedosto on hiljaisuus (P36). */
  function soitaRiita() {
    if (!apu || !apu.soitaSanat || !luukku || !luukku.paiva) return;
    var nro = Number(luukku.paiva);
    apu.soitaSanat(['tehtava-' + (nro < 10 ? '0' : '') + nro + '-riita']);
  }

  /* Valmis pizza lautaselle: palat samasta kuvasta, raot väleissä. Jokainen
     lautanen näyttää koko pizzan samassa mittakaavassa, joten puolikas,
     neljännes ja kolmannes ovat verrattavissa. */
  function lautanen(k) {
    var s = jarjestyksessa().map(kulma);
    var R = REUNA.length ? Math.max.apply(null, REUNA) : Math.min(KL, KK) * 0.42;
    var M = R + RAKO + 6;
    var l = e('div', 'leikkuutehdyt__lautanen');
    l.setAttribute('data-paloja', String(s.length));
    l.setAttribute('role', 'img');
    l.setAttribute('aria-label', (S.lautanen || '{NIMI}').replace('{NIMI}', k.nimi || ''));
    var piirros = svg('svg', { viewBox: (KX - M) + ' ' + (KY - M) + ' ' + (2 * M) + ' ' + (2 * M),
                               'aria-hidden': 'true', focusable: 'false' });
    s.forEach(function (a1, j) {
      var a2 = j + 1 < s.length ? s[j + 1] : s[0] + 360;
      var keski = (a1 + a2) / 2 * Math.PI / 180;
      var tunnus = 'pl-leikkaa-' + (++leikkaaTunnus);
      var defs = svg('defs', {});
      var leikkuri = svg('clipPath', { id: tunnus });
      leikkuri.appendChild(svg('path', { d: palanPolku(a1, a2) }));
      defs.appendChild(leikkuri);
      var g = svg('g', { class: 'leikkuutehdyt__pala',
        transform: 'translate(' + (RAKO * Math.sin(keski)).toFixed(1) + ' '
                   + (-RAKO * Math.cos(keski)).toFixed(1) + ')' });
      g.appendChild(defs);
      var kuva = pizzakuva();
      kuva.setAttribute('clip-path', 'url(#' + tunnus + ')');
      g.appendChild(kuva);
      piirros.appendChild(g);
    });
    l.appendChild(piirros);
    l.appendChild(e('span', 'leikkuutehdyt__nimi', k.nimi || ''));
    return l;
  }

  function kierrosValmis() {
    var k = KIERROKSET[kierros];
    lukko = true;
    tehdyt.appendChild(lautanen(k));
    lauta.classList.add('leikkuulauta--valmis');
    if (kierros >= KIERROKSET.length - 1) {
      /* ⚠️ Ei tekstiä: b-osa sanoo heti perään, että jokainen porukka sai
         pizzansa reilusti jaettuna (sama kuin luukussa 8). */
      ohi = true;
      piirraNaytto();
      napit.forEach(function (n) { n.disabled = true; });
      kerro(palaute, '', true);
      lopeta(paikka, valmis);
      return;
    }
    /* ⚠️ PITO ENNEN UUTTA PIZZAA, JA SEN AIKANA KOSKETUS ODOTTAA (sama kuin
       luukussa 17). Lapsi näkee leikkauksensa ja lautasen ennen kuin
       leikkaukset lähtevät. Kierrosääni soi heti: se kertoo seuraavan
       porukan, ja uusi pizza tulee sen aikana. */
    /* ⚠️ KIERROKSEN TEKSTI ON OHJE, EI REPLIIKKI: se kertoo seuraavan
       porukan, ja sama ääni jää «Kuuntele uudelleen» -napin ohjeeksi.
       Onnistumisen näyttävät vihreä rivi ja lautanen. (Iloisena se olisi
       hahmon vastaus, jonka on jäätävä kuittaukseen, ja se katoaisi.) */
    naytto.classList.add('leikkuunaytto--valmis');
    kerro(palaute, (KIERROKSET[kierros + 1] || {}).teksti || '');
    soitaKierros(kierros + 1);
    setTimeout(uusiPizza, PITO);
  }
  /* ⚠️ Ajastin kutsuu NIMETTYÄ funktiota: P57:n lähdekoe lukee kutsun
     jälkeiset 160 merkkiä, ja luokan nimi `--valmis` näyttäisi siltä kuin
     ajastin päättäisi vuoron. */
  function uusiPizza() {
    if (ohi) return;
    kierros += 1;
    leikattu = [];
    lukko = false;
    naytto.classList.remove('leikkuunaytto--valmis');
    lauta.classList.remove('leikkuulauta--valmis');
    lauta.classList.remove('leikkuulauta--uusi');
    void lauta.offsetWidth;
    lauta.classList.add('leikkuulauta--uusi');
    piirra();
    piirraNaytto();
  }

  /* Kierrosääni `tehtava-18-kierros-N` soi, kun N:s kierros on valmis
     (P131: ohje `tehtava-18-1` kertoo ensimmäisen, kierros-1 neljä apinaa
     ja kierros-2 kolme). Se jää «Kuuntele uudelleen» -napin ohjeeksi.
     ⛔ EI ILMOITETA OHJEEKSI NIMEÄ, JOTA EI OLE ÄÄNITETTY (sama sääntö kuin
     luukuissa 11 ja 17). */
  function soitaKierros(n) {
    if (!apu || !apu.soitaOhje || !luukku || !luukku.paiva) return;
    var nro = Number(luukku.paiva);
    var nimi = 'tehtava-' + (nro < 10 ? '0' : '') + nro + '-kierros-' + n;
    if (!apu.onkoAani) { apu.soitaOhje(nimi); return; }
    apu.onkoAani(nimi).then(function (on) { if (on && !ohi) apu.soitaOhje(nimi); });
  }

  piirra();
  piirraNaytto();
  soitaLuukunOhje(luukku, apu);
  kerro(palaute, V.alku || '');
};

/* ------------------------------- 19 · yhtä arvokkaat pizzat (P132)

   P132 (18.12.2026): kokkiapina tuo kolme pizzaa vuorotellen, ja jokaisessa
   on valmiina täytteitä. Lapsi lisää täytteitä, kunnes pizzan arvo on
   täsmälleen viisitoista («Tee pizzoista yhtä arvokkaat»):
     1. kinkku (9)                      → puuttuu 6
     2. tomaatti ja ananas (2 + 3 = 5)  → puuttuu 10
     3. herkkusieni ja oliivi (8 + 1)   → puuttuu 6

   ⚠️ KAIKKI RATKAISUT, JOIDEN SUMMA ON 15, KELPAAVAT (P132). Siksi dataan
   ei kirjoiteta «oikeita» täytteitä, vaan ehto on pelkkä summa — sama oppi
   kuin luukun 11 vaa'assa: lista tekisi toisesta ratkaisusta väärän.

   ⚠️ ARVOT NÄKYVÄT NAPEISSA JA PIZZAN ARVO NÄKYY (P2, P132). ⛔ Ei «puuttuu
   vielä 6»: se on vastaus (tämän tiedoston sääntö 2). Arvo kertoo, mitä
   pizzalla on, ja loput lapsi laskee itse.

   ⚠️ KOKKIAPINAN TÄYTTEET EIVÄT LÄHDE (sama kuin laatikon oma toive
   luukussa 11, P93 C.2). Niiden napit ovat valittuina alusta asti, ja
   napautus ei tee mitään: täyte ei ole virhe vaan asia, joka on jo
   pizzalla. Lapsen lisäämän täytteen saa pois samalla napautuksella.
   ⚠️ SAMAA TÄYTETTÄ EI VOI OLLA KAHDESTI, koska toinen napautus ottaa sen
   pois (sama sääntö kuin luukuissa 5 ja 11).

   ⛔ YLI VIIDENTOISTA EI MENE, EIKÄ KUKAAN SANO «VÄÄRIN» (P132: «täyte
   välähtää ja palaa»). Täyte käy hetken pizzalla, arvo näyttää ylityksen,
   pizza heilahtaa ja täyte palaa nappiinsa. Palautekenttä ei muutu:
   maailma reagoi (P91 kohta 5).

   ⚠️ VALMIIT PIZZAT JÄÄVÄT RIVIIN (P77): kolme paikkaa ylhäällä, ja valmis
   pizza laskuineen («9 + 1 + 5 = 15») asettuu omaansa. Se on lapsen tuotos
   ja jää kuittaukseen, jotta b-osan «Kolme pizzaa, kolme kertaa
   viisitoista» näkyy. ⚠️ `sailyta` vasta ensimmäisestä valmiista pizzasta
   (sama syy kuin vaa'an näytössä): heti ohitettuna kuittaukseen jäisi
   kolme tyhjää pohjaa lapsen tuotoksena.

   ⚠️ ÄÄNET (P132): ohje `tehtava-19-1` alussa, `tehtava-19-kierros-1` ja
   `-2` kun pizza on valmis. Puuttuva tiedosto on hiljaisuus (P36), ja
   kierrosääni ilmoitetaan ohjeeksi vain, jos se on olemassa (sama sääntö
   kuin luukuissa 11, 17 ja 18). Luukun 19 äänitys tulee myöhemmin.

   ⛔ EI PIIRRETTYÄ GRAFIIKKAA (P47, P132): pizza on `pizzapohja.webp` ja
   täytteet `tayte-NN.webp`, palojen määrä on täytteen arvo, joten pizzan
   arvon voi myös laskea kuvasta. */
TEHTAVAT.arvopizzat = function (paikka, o, luukku, valmis, apu) {
  var PIZZAT = o.pizzat || [];
  var TAVOITE = o.tavoite || 15;
  var VAST = o.vastaukset || {};
  var SANAT = o.sanat || {};
  var PITO = 1500;            // 📐 sama pito kuin luukkujen 17 ja 18 kierroksilla
  var VALAHDYS = 700;         // yli vievä täyte näkyy pizzalla näin kauan

  var kierros = 0;
  var lisatyt = [];           // lapsen lisäämät arvot napautusjärjestyksessä
  var lukko = false;          // pizza tehty: seuraava odottaa, napautukset eivät mene
  var ohi = false;
  var valahdys = null;        // yli vievän täytteen ajastin

  function nyt() { return PIZZAT[kierros] || null; }
  function kokin() { return ((nyt() || {}).valmiina || []).slice(); }
  function pizzalla() { return kokin().concat(lisatyt); }
  function summa(arvot) {
    return arvot.reduce(function (a, b) { return a + b; }, 0);
  }
  function siemen() { return 19 + kierros * 7; }

  /* ---- kolme paikkaa: tyhjä pohja odottaa, valmis pizza laskuineen ---- */
  var tehdyt = e('div', 'arvopizzat');
  tehdyt.setAttribute('role', 'list');
  tehdyt.setAttribute('aria-label', SANAT.tehdyt || '');
  var paikat = PIZZAT.map(function () {
    var p = e('div', 'arvopaikka arvopaikka--tyhja');
    p.setAttribute('role', 'listitem');
    p.appendChild(pizzaPohja('pohja--mini'));
    p.setAttribute('aria-label', SANAT.tulossa || '');
    tehdyt.appendChild(p);
    return p;
  });
  paikka.appendChild(tehdyt);

  /* ---- työpizza ja sen arvo ---- */
  var pohja = pizzaPohja('pohja--pieni arvopizza');
  paikka.appendChild(pohja);
  var arvoRivi = e('p', 'arvopizza__arvo');
  arvoRivi.setAttribute('aria-live', 'polite');
  paikka.appendChild(arvoRivi);
  var palaute = palauteKentta(paikka);

  /* ---- täytenapit ----
     ⚠️ TIIVIIT NAPIT (`tayte10`), kuten luukuissa 10 ja 11: kymmenen
     nimellistä nappia veisi puhelimella noin 700 px, ja pizza ja sen arvo
     olisivat eri näkymässä kuin painettu nappi (P90 A.2). */
  var taytteet = e('div', 'taytteet taytteet10');
  var napit = {};
  apu.taytteet.forEach(function (t) {
    var n = e('button', 'tayte10');
    n.type = 'button';
    n.appendChild(tayteKuva(t, 30));
    /* ARVOT NÄKYVÄT TÄYTENAPEISSA (P2): 19 on laskuluukku. */
    n.appendChild(e('span', 'tayte10__arvo', String(t.arvo)));
    n.addEventListener('click', function () { napauta(t.arvo); });
    napit[t.arvo] = n;
    taytteet.appendChild(n);
  });
  paikka.appendChild(taytteet);

  function piirraNapit() {
    var k = kokin();
    apu.taytteet.forEach(function (t) {
      var n = napit[t.arvo];
      var kokinOma = k.indexOf(t.arvo) >= 0;
      var paalla = kokinOma || lisatyt.indexOf(t.arvo) >= 0;
      n.classList.toggle('tayte10--valittu', paalla);
      n.setAttribute('aria-pressed', paalla ? 'true' : 'false');
      /* ⚠️ NIMI EI KATOA RUUDUNLUKIJALTA vaikka se katoaa ruudulta. */
      n.setAttribute('aria-label', t.nimi + ', arvo ' + t.arvo
        + (kokinOma && SANAT.kokin ? ', ' + SANAT.kokin : ''));
    });
  }

  function naytaArvo(arvot) {
    arvoRivi.textContent = (SANAT.arvo || 'Arvo') + ': ' + summa(arvot);
  }

  function piirra() {
    piirraNapit();
    levitaPohjalle(pohja, apu.taytteet, pizzalla(), siemen());
    naytaArvo(pizzalla());
    pohja.classList.remove('arvopizza--yli');
    arvoRivi.classList.remove('arvopizza__arvo--yli');
  }

  function napauta(arvo) {
    if (ohi || lukko || !nyt()) return;
    /* ⛔ KOKKIAPINAN TÄYTE EI LÄHDE: mitään ei tapahdu (P93 C.2:n tapa). */
    if (kokin().indexOf(arvo) >= 0) return;
    palautaTayte();
    var i = lisatyt.indexOf(arvo);
    if (i >= 0) {                       // sama täyte uudelleen: ota pois
      lisatyt.splice(i, 1);
      piirra();
      kerro(palaute, lisatyt.length ? (VAST.kesken || '') : (VAST.alku || ''));
      return;
    }
    if (summa(pizzalla()) + arvo > TAVOITE) { valahda(arvo); return; }
    lisatyt.push(arvo);
    piirra();
    if (summa(pizzalla()) === TAVOITE) { pizzaTehty(); return; }
    kerro(palaute, VAST.kesken || '');
  }

  /* ---- yli viidentoista: täyte välähtää pizzalla ja palaa (P132) ----
     ⚠️ Luokat poistetaan ennen uutta lisäystä: muuten toinen peräkkäinen
     ylitys ei näyttäisi miltään, koska sama animaatio ei käynnisty
     uudelleen. */
  function valahda(arvo) {
    var arvot = pizzalla().concat([arvo]);
    levitaPohjalle(pohja, apu.taytteet, arvot, siemen());
    naytaArvo(arvot);
    pohja.classList.remove('arvopizza--yli');
    napit[arvo].classList.remove('tayte10--palaa');
    void pohja.offsetWidth;
    pohja.classList.add('arvopizza--yli');
    napit[arvo].classList.add('tayte10--palaa');
    arvoRivi.classList.add('arvopizza__arvo--yli');
    valahdys = setTimeout(palautaTayte, VALAHDYS);
  }
  /* Täyte palaa nappiinsa. Kutsutaan myös ennen jokaista uutta napautusta,
     jotta kesken jäänyt välähdys ei jää pizzalle seuraavan päälle. */
  function palautaTayte() {
    if (valahdys === null) return;
    clearTimeout(valahdys);
    valahdys = null;
    apu.taytteet.forEach(function (t) { napit[t.arvo].classList.remove('tayte10--palaa'); });
    piirra();
  }

  /* ---- pizza on viisitoista: se asettuu riviin laskuineen ---- */
  function pizzaTehty() {
    var arvot = pizzalla();
    var p = paikat[kierros];
    lukko = true;
    pohja.classList.add('arvopizza--tehty');
    arvoRivi.classList.add('arvopizza__arvo--tehty');
    if (p) {
      p.textContent = '';
      var mini = pizzaPohja('pohja--mini');
      levitaPohjalle(mini, apu.taytteet, arvot, siemen());
      p.appendChild(mini);
      var lasku = arvot.join(' + ') + ' = ' + TAVOITE;
      p.appendChild(e('span', 'valmispizza__lasku', lasku));
      p.setAttribute('aria-label', lasku);
      p.classList.remove('arvopaikka--tyhja');
      p.classList.add('arvopaikka--uusi');
    }
    tehdyt.classList.add('sailyta');   // nyt rivissä on lapsen omaa
    if (kierros >= PIZZAT.length - 1) {
      /* ⚠️ Ei tekstiä: b-osa sanoo heti perään «Kolme pizzaa, kolme kertaa
         viisitoista» (sama kuin luukussa 18). */
      ohi = true;
      taytteet.remove();
      kerro(palaute, '', true);
      lopeta(paikka, valmis);
      return;
    }
    /* ⚠️ PITO ENNEN UUTTA PIZZAA, JA SEN AIKANA KOSKETUS ODOTTAA (sama kuin
       luukuissa 17 ja 18). Kierroksen teksti on OHJE eikä iloinen repliikki:
       sama ääni jää «Kuuntele uudelleen» -napin ohjeeksi, ja iloisena se
       katoaisi tiivistykseen (P131:n havainto). */
    kerro(palaute, (PIZZAT[kierros + 1] || {}).teksti || '');
    kierrosAani(kierros + 1);
    setTimeout(seuraavaPizza, PITO);
  }
  /* ⚠️ Ajastin kutsuu NIMETTYÄ funktiota: P57:n lähdekoe lukee kutsun
     jälkeiset 160 merkkiä. */
  function seuraavaPizza() {
    if (ohi) return;
    kierros += 1;
    lisatyt = [];
    lukko = false;
    pohja.classList.remove('arvopizza--tehty');
    arvoRivi.classList.remove('arvopizza__arvo--tehty');
    paikat.forEach(function (x) { x.classList.remove('arvopaikka--uusi'); });
    pohja.classList.remove('arvopizza--uusi');
    void pohja.offsetWidth;
    pohja.classList.add('arvopizza--uusi');
    piirra();
  }

  /* Kierrosääni `tehtava-19-kierros-N` soi, kun N:s pizza on valmis:
     kierros-1 «Pizza valmistui. Seuraava!» (äänitteen mukaan, Marko 18.12.;
     P132:ssa «Yksi pizza valmis. Seuraava!»), kierros-2 «Enää yksi pizza.».
     ⛔ EI ILMOITETA OHJEEKSI NIMEÄ, JOTA EI OLE ÄÄNITETTY. */
  function kierrosAani(n) {
    if (!apu || !apu.soitaOhje || !luukku || !luukku.paiva) return;
    var nro = Number(luukku.paiva);
    var nimi = 'tehtava-' + (nro < 10 ? '0' : '') + nro + '-kierros-' + n;
    if (!apu.onkoAani) { apu.soitaOhje(nimi); return; }
    apu.onkoAani(nimi).then(function (on) { if (on && !ohi) apu.soitaOhje(nimi); });
  }

  piirra();
  kerro(palaute, VAST.alku || '');
  soitaLuukunOhje(luukku, apu);
};

/* ------------------------------------------- 21 · lämpömittari (P135)

   «Pimein päivä»: savu jäädyttää tehtaan. Kortit tulevat yksi kerrallaan,
   ja lapsi siirtää punaista viivaa aste kerrallaan ylös tai alas.
   Lukemat 0 → −3 → −2 → −6 → −4 → −10.

   ⚠️ SUUNTA TULEE SANOISTA, EI MERKEISTÄ (P135: «Älä näytä nuolia tai
   merkkejä (+/−) korteissa, lapsi päättelee suunnan sanoista»). «Pakkanen
   lisääntyy» ja «lämpö vähenee» laskevat lukemaa, «pakkanen vähenee» ja
   «lämpö lisääntyy» nostavat. ⛔ Ei lukemaa tekstinä mittarin vieressä:
   mittarin lukeminen on se taito. Asteikon luvut näkyvät mittarissa, ja
   ruudunlukija saa lukeman liukusäätimen arvona.

   ⚠️ ASTE KERRALLAAN TAI VETÄMÄLLÄ (P135): nuolinapit (sama kahden viivan
   kuvake kuin luukun 4 lukossa, P42 ja P110) tai viivan raahaus
   mittarissa. Lukema pysähtyy asteikon päihin (+5 ja −10).

   ⚠️ VÄÄRÄ LUKEMA EI OLE «VÄÄRIN» (P135, P91 kohta 5): Poksi sanoo
   repliikkinsä, mittari heilahtaa ja viiva palaa edelliseen oikeaan
   lukemaan. Repliikki on äänitteen sanamuodossa («Kuuntele kortti
   uudestaan…», nauha 102), koska teksti seuraa äänitettä.

   ⚠️ ÄÄNET (P135): ohje `tehtava-21-1` alussa, ja kortin ääni
   `tehtava-21-kN` kun kortti tulee esiin. Kortin ääni on OHJE: «Kuuntele
   uudelleen» soittaa sen kortin, joka on nyt esillä. Poksin
   `tehtava-21-vaara` EI ole ohje (`soitaSanat`, sama syy kuin luukun 18
   riidassa): sen jälkeenkin nappi soittaa kortin, jota repliikki käskee
   kuuntelemaan. ⛔ Äänittämätöntä nimeä ei ilmoiteta ohjeeksi (P93 A.2):
   `tehtava-21-1` puuttuu nauhalta 102, ja silloin kortti soi heti.

   ⚠️ MITTARI ON KUVA (P47, P135): `luukku-21-mittari.webp` on Markon
   runko. Koodi piirtää vain asteikon viivat, luvut ja punaisen viivan
   käyttöliittymänä — ei SVG:tä. Valmis mittari jää kuittaukseen (P77):
   b-osa alkaa «Lämpömittarin punainen viiva laski miinus kymmeneen».

   ⚠️ LÄHTÖKOHTA JA MATKA NÄKYVÄT MITTARISSA (Marko 20.12.: «Olisi hyvä,
   että siinä lämpömittarissa näkyisi se suunta jotenkin konkreettisesti,
   että kun lähtee jonnekin suuntaan siirtymään, niin tietäisi mistä
   lähdettiin liikkeelle. Nyt se pitää muistaa tai sitten ottaa uusiksi.»)
   Tumma merkki jää kortin alkulukeman kohdalle, ja jokainen siirretty
   aste on putken oikealla puolella oma palansa: viimeinen pala on
   nuolenkärki liikkeen suuntaan. Alas sininen, ylös oranssi. Palat voi
   laskea («3 astetta» = kolme palaa). Tämä EI riko P135:n kieltoa: nuolia
   ei ole korteissa, ja mittari näyttää vain sen, mitä lapsi jo teki —
   ei sitä, mihin suuntaan pitäisi mennä.

   ⚠️ KORTIN MUUTOSLAUSE OMALLE RIVILLEEN (Marko 20.12.: «Se on epäselvä jo
   pelkästään, kun apinat huutavat "lisää", ja sitten sanotaan, että
   pakkanen lisääntyy, niin se lisää-huuto sekoittuu sen lämmön tai
   pakkasen lisäämiseen.») Tarinalause on haaleampi ja viimeinen lause,
   jonka mukaan viivaa siirretään, lihava omalla rivillään. Sanat ja
   äänitteet pysyvät ennallaan; jako tehdään viimeisestä lauseesta, joten
   se toimii myös käännöksissä.

   ⚠️ NAPPI ON «JATKA», EI «VALMIS» (Marko 20.12.: «Ehkä "valmis" on väärä
   sana tarkastusnapille. Olisiko "Jatka" parempi?»). «Valmis» kuulosti
   koko tehtävän lopulta. Viimeisen kortin jälkeen tuleva nappi on
   «Jatka tarinaa», jotta samaan kohtaan ei ilmesty toista «Jatka»-nappia. */
TEHTAVAT.lampomittari = function (paikka, o, luukku, valmis, apu) {
  var KORTIT = o.kortit || [];
  var VAST = o.vastaukset || {};
  var SANAT = o.sanat || {};
  var YLIN = typeof o.ylin === 'number' ? o.ylin : 5;
  var ALIN = typeof o.alin === 'number' ? o.alin : -10;
  var PITO = 1500;            // 📐 sama pito kuin luukkujen 17–19 kierroksilla
  /* 📐 KUVAN KOHDAT PIKSELEISTÄ (342 × 1200, mitattu 19.12.2026): putken
     keskikohta x = 176 (51,6 %), lasiputken yläpää y = 144 (12 %) ja
     säiliöpallon yläreuna y = 926 (77,2 %). Asteikko asetetaan putken
     sisään: +5 kohtaan y = 190 ja −10 kohtaan y = 890, ja punainen viiva
     alkaa pallon sisältä (y = 940), jotta se jatkuu pallosta saumatta.
     Prosentit ovat kuvan korkeudesta, joten ne pätevät joka koossa. */
  var YLA = 15.83, ALA = 74.17, POHJA = 78.33;

  var kierros = 0;
  var lukema = typeof o.alku === 'number' ? o.alku : 0;
  var oikea = lukema;         // edellinen oikea lukema: väärä palaa tähän
  var lahto = lukema;         // kortin alkulukema: merkki ja matka tästä
  var lukko = false;          // oikea lukema: seuraava kortti odottaa
  var ohi = false;
  var veto = null;            // raahaavan sormen tunnus

  function nyt() { return KORTIT[kierros] || null; }
  function rajaa(v) { return Math.max(ALIN, Math.min(YLIN, v)); }
  /* Miinusmerkki on U+2212 eikä tavuviiva: tavuviiva on luvun edessä
     lyhyt ja ohut, ja «−3» luetaan helposti «3»:ksi. */
  function luku(v) { return v < 0 ? '\u2212' + (-v) : String(v); }
  function korkeus(v) { return YLA + (YLIN - v) * (ALA - YLA) / (YLIN - ALIN); }
  function aaniNimi(loppu) {
    var nro = Number((luukku && luukku.paiva) || 21);
    return 'tehtava-' + (nro < 10 ? '0' : '') + nro + '-' + loppu;
  }

  /* ---- vasemmalla mittari, oikealla kortti ja ohjaimet ----
     ⚠️ RINNAKKAIN EIKÄ ALLEKKAIN (P90 A.2): mittari on korkea, ja
     allekkain painettu nappi olisi puhelimella eri näkymässä kuin viiva,
     jota se liikuttaa. */
  var lampo = e('div', 'lampo');
  var kehys = e('div', 'lampo__kehys');
  var mittari = e('div', 'lampo__mittari');
  mittari.setAttribute('role', 'slider');
  mittari.setAttribute('tabindex', '0');
  mittari.setAttribute('aria-label', SANAT.mittari || 'Lämpömittari');
  mittari.setAttribute('aria-valuemin', String(ALIN));
  mittari.setAttribute('aria-valuemax', String(YLIN));
  mittari.setAttribute('aria-orientation', 'vertical');
  var kuva = e('img', 'lampo__kuva');
  kuva.src = 'kuvat/luukku-21-mittari.webp';
  kuva.alt = '';
  kuva.draggable = false;
  mittari.appendChild(kuva);
  var asteikko = e('div', 'lampo__asteikko');
  asteikko.setAttribute('aria-hidden', 'true');
  for (var v = YLIN; v >= ALIN; v--) {
    var nolla = v === 0 ? ' lampo__viiva--nolla' : '';
    var viiva = e('span', 'lampo__viiva' + nolla);
    viiva.style.top = korkeus(v) + '%';
    asteikko.appendChild(viiva);
    var lk = e('span', 'lampo__luku' + (v === 0 ? ' lampo__luku--nolla' : ''), luku(v));
    lk.style.top = korkeus(v) + '%';
    lk.setAttribute('data-lukema', String(v));
    asteikko.appendChild(lk);
  }
  mittari.appendChild(asteikko);
  var punainen = e('div', 'lampo__punainen');
  punainen.style.bottom = (100 - POHJA) + '%';
  mittari.appendChild(punainen);
  /* Lähtömerkki ja matkan palat (ks. otsikko). Pelkkää käyttöliittymää
     kuten punainen viiva: ruudunlukija saa lukeman säätimen arvona. */
  var lahtoMerkki = e('span', 'lampo__lahto');
  lahtoMerkki.setAttribute('aria-hidden', 'true');
  mittari.appendChild(lahtoMerkki);
  var matka = e('div', 'lampo__matka');
  matka.setAttribute('aria-hidden', 'true');
  mittari.appendChild(matka);
  kehys.appendChild(mittari);
  lampo.appendChild(kehys);

  var puoli = e('div', 'lampo__puoli');
  var kortti = e('p', 'lampo__kortti');
  kortti.setAttribute('aria-live', 'polite');
  puoli.appendChild(kortti);

  /* Nuolinappi on tyylisääntöjen tyyppi 4 (luukun 4 lukon `saadin`):
     pyöreä kuvakenappi, teksti vain aria-labelissa. ⚠️ Nimi kertoo viivan
     suunnan eikä lämmön: «lämpimämpää» olisi juuri se päättely, jonka
     lapsi tekee kortin sanoista. */
  function nuoliNappi(d, nimi, askel) {
    var n = e('button', 'saadin lampo__nuoli lampo__nuoli--' + d);
    n.type = 'button';
    n.setAttribute('aria-label', nimi);
    n.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22"'
      + ' aria-hidden="true" focusable="false">'
      + '<path d="M6 9.5l6 6 6-6" fill="none" stroke="currentColor"'
      + ' stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'
      + '</svg>';
    n.addEventListener('click', function () { siirra(askel); });
    return n;
  }
  var ohjaimet = e('div', 'lampo__ohjaimet');
  var nuolet = e('div', 'lampo__nuolet');
  var ylos = nuoliNappi('ylos', SANAT.ylos || 'Viiva ylös', 1);
  var alas = nuoliNappi('alas', SANAT.alas || 'Viiva alas', -1);
  nuolet.appendChild(ylos);
  nuolet.appendChild(alas);
  ohjaimet.appendChild(nuolet);
  var tarkistus = e('button', 'nappi lampo__valmis', SANAT.valmis || 'Jatka');
  tarkistus.type = 'button';
  tarkistus.addEventListener('click', tarkista);
  ohjaimet.appendChild(tarkistus);
  puoli.appendChild(ohjaimet);
  lampo.appendChild(puoli);
  paikka.appendChild(lampo);
  /* ⚠️ PALAUTE OIKEAAN SARAKKEESEEN, EI MITTARIN ALLE. 📐 Mitattu 390 ×
     664 -ruudulta 19.12.2026: mittarin alla Poksin repliikki ja «Kuuntele
     uudelleen» -nappi (ruututilassa palautteen rivillä) jäivät näkymän
     alapuolelle — lapsi ei olisi nähnyt kumpaakaan painaessaan Valmis.
     Sarakkeen LOPPUUN, jotta repliikki ei siirrä nappeja sormen alta. */
  var palaute = palauteKentta(puoli);

  /* ---- lukema ---- */
  /* Yksi pala astetta kohden lähtökohdasta nykyiseen lukemaan. Pala
     ulottuu asteikon viivalta seuraavalle, joten kärki osuu täsmälleen
     nykyisen lukeman kohdalle. */
  function piirraMatka() {
    lahtoMerkki.style.top = korkeus(lahto) + '%';
    matka.textContent = '';
    var suunta = lukema < lahto ? -1 : 1;
    matka.className = 'lampo__matka lampo__matka--' + (suunta < 0 ? 'alas' : 'ylos');
    for (var v = lahto; v !== lukema; v += suunta) {
      var yla = Math.max(v, v + suunta), ala = Math.min(v, v + suunta);
      var pala = e('span', 'lampo__askel' + (v + suunta === lukema ? ' lampo__askel--karki' : ''));
      pala.style.top = 'calc(' + korkeus(yla) + '% + 1px)';
      pala.style.height = 'calc(' + (korkeus(ala) - korkeus(yla)) + '% - 2px)';
      matka.appendChild(pala);
    }
  }
  function aseta(arvo) {
    lukema = rajaa(arvo);
    piirraMatka();
    punainen.style.top = korkeus(lukema) + '%';
    mittari.setAttribute('aria-valuenow', String(lukema));
    mittari.setAttribute('aria-valuetext', luku(lukema) + ' °C');
    ylos.disabled = ohi || lukko || lukema >= YLIN;
    alas.disabled = ohi || lukko || lukema <= ALIN;
    tarkistus.disabled = ohi || lukko;
  }
  function siirra(askel) {
    if (ohi || lukko) return;
    aseta(lukema + askel);
  }

  /* ---- raahaus: sormen korkeus asteikolla, pyöristettynä asteeseen ----
     ⚠️ `touch-action: none` (CSS) pitää sivun paikallaan vedon aikana, ja
     siirtymä on pois vedon ajan, jotta viiva pysyy sormen alla. */
  function lukemaKohdasta(y) {
    var r = mittari.getBoundingClientRect();
    if (!r.height) return lukema;
    var f = (y - r.top) / r.height * 100;
    return rajaa(Math.round(YLIN - (f - YLA) * (YLIN - ALIN) / (ALA - YLA)));
  }
  mittari.addEventListener('pointerdown', function (ev) {
    if (ohi || lukko) return;
    veto = ev.pointerId;
    try { mittari.setPointerCapture(ev.pointerId); } catch (x) {}
    mittari.classList.add('lampo__mittari--veto');
    aseta(lukemaKohdasta(ev.clientY));
    ev.preventDefault();
  });
  mittari.addEventListener('pointermove', function (ev) {
    if (veto === null || ev.pointerId !== veto || ohi || lukko) return;
    aseta(lukemaKohdasta(ev.clientY));
  });
  function irti(ev) {
    if (veto === null || ev.pointerId !== veto) return;
    veto = null;
    mittari.classList.remove('lampo__mittari--veto');
  }
  mittari.addEventListener('pointerup', irti);
  mittari.addEventListener('pointercancel', irti);
  mittari.addEventListener('keydown', function (ev) {
    if (ev.key === 'ArrowUp' || ev.key === 'ArrowRight') { siirra(1); ev.preventDefault(); }
    else if (ev.key === 'ArrowDown' || ev.key === 'ArrowLeft') { siirra(-1); ev.preventDefault(); }
  });

  /* ---- valmis: oikea lukema vai Poksin repliikki ---- */
  function tarkista() {
    var k = nyt();
    if (ohi || lukko || !k) return;
    if (lukema === k.lukema) { oikein(); return; }
    vaara();
  }
  /* ⚠️ Luokka poistetaan ennen uutta lisäystä: muuten toinen peräkkäinen
     väärä lukema ei heilauttaisi mittaria (sama kuin luukussa 19). */
  function vaara() {
    kerro(palaute, VAST.vaara || '');
    mittari.classList.remove('lampo__mittari--torju');
    void mittari.offsetWidth;
    mittari.classList.add('lampo__mittari--torju');
    aseta(oikea);
    soitaVaara();
    /* 📐 360 × 640 -ruudulla pitkän kortin (4) alla repliikistä näkyi vain
       ensimmäinen rivi. `nearest` ei liikuta mitään, jos se jo näkyy.
       ⚠️ HETI EIKÄ PEHMEÄSTI (ei `vieritaNakyviin`): 📐 kokeen selaimessa
       pehmeä vieritys ei edennyt lainkaan, ja repliikki jäi alapalkin alle
       (602 px vs. 516 px) — väite ei olisi voinut todistaa vieritystä. */
    try { palaute.scrollIntoView({ block: 'nearest' }); } catch (x) {}
  }
  function oikein() {
    oikea = lukema;
    lukko = true;
    mittari.classList.add('lampo__mittari--oikein');
    kortti.classList.add('lampo__kortti--tehty');
    if (kierros >= KORTIT.length - 1) {
      /* ⚠️ Ei tekstiä: b-osa sanoo heti perään «Lämpömittarin punainen
         viiva laski miinus kymmeneen» (sama kuin luukuissa 18 ja 19). */
      ohi = true;
      ohjaimet.remove();
      /* Kuittaukseen jää lapsen lukema, ei viimeisen kortin matka. */
      lahtoMerkki.remove();
      matka.remove();
      mittari.removeAttribute('tabindex');
      mittari.setAttribute('role', 'img');
      mittari.setAttribute('aria-label', (SANAT.mittari || 'Lämpömittari')
        + ': ' + luku(lukema) + ' °C');
      /* Nyt mittarissa on lapsen lukema: se jää kuittaukseen (P77). */
      kehys.classList.add('sailyta');
      kerro(palaute, '', true);
      /* ⚠️ «Jatka» OIKEAAN SARAKKEESEEN ohjainten paikalle. 📐 Mitattu
         390 × 664 -ruudulta: mittarin alla se jäi näkymän alapuolelle, ja
         ruudulla näkyi vain valmis mittari ilman seuraavaa tekoa. */
      lopeta(puoli, valmis, SANAT.jatka || 'Jatka tarinaa');
      return;
    }
    kerro(palaute, '');
    aseta(lukema);
    setTimeout(seuraavaKortti, PITO);
  }
  /* ⚠️ Ajastin kutsuu NIMETTYÄ funktiota: P57:n lähdekoe lukee kutsun
     jälkeiset 160 merkkiä. */
  function seuraavaKortti() {
    if (ohi) return;
    kierros += 1;
    lukko = false;
    mittari.classList.remove('lampo__mittari--oikein');
    naytaKortti();
    korttiAani(kierros);
  }
  /* Tarinalause ja muutoslause erikseen: viimeinen lause on se, jonka
     mukaan viivaa siirretään. ⚠️ Välilyönti säilyy omana tekstinään,
     joten kortin `textContent` on yhä sama kuin datan teksti. */
  function korttiTeksti(t) {
    kortti.textContent = '';
    var m = /^([\s\S]*[.!?\u00bb])(\s+)([^.!?\u00bb]+[.!?])$/.exec(t);
    if (!m) { kortti.textContent = t; return; }
    kortti.appendChild(e('span', 'lampo__tarina', m[1]));
    kortti.appendChild(document.createTextNode(m[2]));
    kortti.appendChild(e('span', 'lampo__muutos', m[3]));
  }
  function naytaKortti() {
    var k = nyt();
    korttiTeksti(k ? (k.teksti || '') : '');
    lahto = lukema;
    kortti.classList.remove('lampo__kortti--tehty');
    kortti.classList.remove('lampo__kortti--uusi');
    void kortti.offsetWidth;
    kortti.classList.add('lampo__kortti--uusi');
    aseta(lukema);
  }

  /* ---- äänet ----
     Kortin ääni `tehtava-21-kN` soi, kun kortti tulee esiin, ja jää
     «Kuuntele uudelleen» -napin ohjeeksi. ⚠️ `n === kierros`: ohjeen
     jälkeen ketjutettu kortti ei saa soida, jos lapsi on jo seuraavassa. */
  function korttiAani(n) {
    if (!apu || !apu.soitaOhje) return;
    var nimi = aaniNimi('k' + (n + 1));
    if (!apu.onkoAani) { apu.soitaOhje(nimi); return; }
    apu.onkoAani(nimi).then(function (on) {
      if (on && !ohi && n === kierros) apu.soitaOhje(nimi);
    });
  }
  /* Järjestys alussa: ohje `tehtava-21-1`, sitten ensimmäinen kortti.
     ⚠️ KETJUTETTU EIKÄ RINNAN (sama kuin luukun 11 toive): `soita`
     pysäyttää edellisen raidan, joten rinnakkain ohje jäisi kesken. */
  function alkuAanet() {
    if (!apu || !apu.soitaOhje || !apu.onkoAani) { korttiAani(0); return; }
    var ohje = aaniNimi('1');
    apu.onkoAani(ohje).then(function (on) {
      if (!on) { korttiAani(0); return; }
      var p = apu.soitaOhje(ohje);
      if (p && p.then) p.then(function () { korttiAani(0); });
      else korttiAani(0);
    });
  }
  /* ⚠️ POKSIN REPLIIKKI EI OLE OHJE: `soitaSanat` eikä `soitaOhje`, jotta
     «Kuuntele uudelleen» soittaa yhä kortin (sama syy kuin luukun 18
     riidassa). Puuttuva tiedosto on hiljaisuus (P36). */
  function soitaVaara() {
    if (!apu || !apu.soitaSanat) return;
    apu.soitaSanat([aaniNimi('vaara')]);
  }

  naytaKortti();
  kerro(palaute, VAST.alku || '');
  alkuAanet();
};

/* ------------------------------------------ 22 · kultainen sydän (P141)

   «Kultainen sydän»: P1-ZZ4:n sammunut sydän, 16 yhtä suurta palaa (rivit
   ylhäältä 4, 6, 4, 2). Alussa pala 1 on kultainen (Pahvin muisto). Neljä
   tekstikorttia tulee yksi kerrallaan, ja joka kortilla kulta tuplaantuu:
   1 → 2 → 4 → 8 → 16. Lapsi napauttaa sammuneita paloja kultaisiksi ja
   painaa Jatka.

   ⚠️ LAPSI LASKEE ITSE (P141: «Tuplausta ei näytetä numeroina tai
   merkkeinä; lapsi laskee itse. Kultaisten palojen määrää ei näytetä
   luvulla.») ⛔ Ei laskuria, ei «2 / 4» -merkintää eikä tavoitetta
   tekstinä. Ruudunlukija saa palan tilan (`aria-pressed`), ei määrää.

   ⚠️ PERUUTUS VAIN TÄMÄN KORTIN PALOIHIN (P141): napautus kultaiseen
   palaan sammuttaa sen, jos se on lisätty tällä kortilla. Alun ja
   aiempien korttien palat pysyvät, koska ne ovat tarinassa jo syttyneet.
   Tällä kortilla lisätyillä paloilla on ohut vaalea reuna, jotta lapsi
   näkee, mitkä hän juuri sytytti. Sama periaate kuin luukun 21 matkassa:
   näytetään vain se, mitä lapsi jo teki, ei sitä, montako pitäisi.

   ⚠️ VÄÄRÄ MÄÄRÄ EI OLE «VÄÄRIN» (P141, P91 kohta 5): `tehtava-22-vaara`
   soi, sydän heilahtaa ja palat palaavat edellisen kortin oikeaan tilaan.
   Repliikki on äänitteen sanoin (nauha 00047).

   ⚠️ KUVAT OVAT MARKON (P47, P141): sammunut sydän on pohjana, ja
   kultainen pala on kultakuvan rajaus palan suorakulmiolla sen päällä.
   Rajaukset ovat `luukku-22-sydan-palat.json`:sta osuuksina kuvan
   leveydestä ja korkeudesta, ja ne on kopioitu `tehtavat.json`iin.
   Kävelijä vertaa kopiota tiedostoon. ⛔ Älä piirrä sydäntä koodilla.

   ⚠️ KOSKETUSALA ON PALAA ISOMPI. 📐 360 px:n ruudulla sydän on kortin
   sisällä 258 px leveä ja kapein pala 32 px, eli alle kosketusalan 36 px:n
   rajan (P62 kohta 9). Nappi ulottuu puoliväliin palojen välistä kehystä
   (`VARA_X`, `VARA_Y`: 📐 kehys on 27 px leveä ja 30 px korkea 900 px:n
   kuvassa), jolloin ala on 39 × 43 px, ja kultainen rajaus on napin
   sisällä tarkalla paikallaan. ⛔ Sydäntä ei levennetä kortin reunojen
   yli (P76 kohta 1).

   ⚠️ ÄÄNET kuten luukussa 21 (P135): ensin ohje `tehtava-22-1`, sitten
   kortin ääni `tehtava-22-kN`, joka jää «Kuuntele uudelleen» -napin
   ohjeeksi. `tehtava-22-vaara` ei ole ohje (`soitaSanat`).

   ⚠️ NAPPI ON «JATKA», EI «VALMIS» (Marko 20.12. luukussa 21: «Ehkä
   "valmis" on väärä sana tarkastusnapille. Olisiko "Jatka" parempi?»).
   ⚠️ VIIMEINEN OIKEA «JATKA» VIE SUORAAN TARINAAN, ILMAN «JATKA TARINAA»
   -NAPPIA (Marko 21.12.: «Sydäntehtävässä sen viimeisen jatkan jälkeen
   voisi jatkua suoraan tarina, koska nyt tulee vain kaksi painallusta
   eikä mikään muutu välissä»). P57:n periaate pysyy: lapsi päättää itse
   painamalla, ajastinta ei ole, ja kultainen sydän jää kuittaukseen
   (P77). ⛔ Älä palauta `lopeta()`a tähän. */
TEHTAVAT.kultasydan = function (paikka, o, luukku, valmis, apu) {
  var KORTIT = o.kortit || [];
  var VAST = o.vastaukset || {};
  var SANAT = o.sanat || {};
  var KUVAT = o.kuvat || {};
  var PALAT = o.palat || [];
  var PITO = 1500;            // 📐 sama pito kuin luukuissa 17–21
  var VARA_X = 1.5, VARA_Y = 2.2;   // % kuvan leveydestä / korkeudesta

  var kierros = 0;
  /* Palan tila: 'lukittu' = kultainen ja pysyvä (alku tai aiempi kortti),
     'uusi' = kultainen ja tällä kortilla lisätty, '' = sammunut. */
  var palat = PALAT.map(function () { return ''; });
  (o.alussa || [1]).forEach(function (n) { if (n >= 1 && n <= palat.length) palat[n - 1] = 'lukittu'; });
  var lukko = false;          // oikea määrä: seuraava kortti odottaa
  var ohi = false;

  function nyt() { return KORTIT[kierros] || null; }
  function kultaisia() { return palat.filter(function (t) { return !!t; }).length; }
  function aaniNimi(loppu) {
    var nro = Number((luukku && luukku.paiva) || 22);
    return 'tehtava-' + (nro < 10 ? '0' : '') + nro + '-' + loppu;
  }
  function pros(v) { return (Math.round(v * 10000) / 100) + '%'; }

  var kulta = e('div', 'kulta');
  var kortti = e('p', 'kulta__kortti');
  kortti.setAttribute('aria-live', 'polite');
  kulta.appendChild(kortti);

  var sydanKehys = e('div', 'kulta__kehys');
  var sydan = e('div', 'kulta__sydan');
  sydan.setAttribute('role', 'group');
  sydan.setAttribute('aria-label', SANAT.sydan || 'Robotin sydän');
  sydan.style.setProperty('--kulta-kuva',
    'url("kuvat/' + (KUVAT.kulta || 'luukku-22-sydan-kulta.webp') + '")');
  var pohja = e('img', 'kulta__pohja');
  pohja.src = 'kuvat/' + (KUVAT.sammunut || 'luukku-22-sydan-sammunut.webp');
  pohja.alt = '';
  pohja.draggable = false;
  sydan.appendChild(pohja);

  /* Nappi = pala + puolet kehyksestä joka suuntaan. Kultainen rajaus
     (`.kulta__valo`) on napin sisällä palan tarkalla paikalla, ja sen
     tausta on koko kultakuva siirrettynä niin, että palan kohta osuu
     rajaukseen: koko = 1 / w, paikka = x / (1 − w) (CSS:n
     `background-position`-prosentit). */
  var napit = PALAT.map(function (p, i) {
    var vx = VARA_X / 100, vy = VARA_Y / 100;
    var n = e('button', 'kulta__pala');
    n.type = 'button';
    n.style.left = pros(p.x - vx);
    n.style.top = pros(p.y - vy);
    n.style.width = pros(p.w + 2 * vx);
    n.style.height = pros(p.h + 2 * vy);
    n.setAttribute('data-pala', String(i + 1));
    n.setAttribute('aria-label', (SANAT.pala || 'Pala {N}').replace('{N}', String(i + 1)));
    var valo = e('span', 'kulta__valo');
    valo.setAttribute('aria-hidden', 'true');
    valo.style.left = pros(vx / (p.w + 2 * vx));
    valo.style.top = pros(vy / (p.h + 2 * vy));
    valo.style.width = pros(p.w / (p.w + 2 * vx));
    valo.style.height = pros(p.h / (p.h + 2 * vy));
    valo.style.backgroundSize = pros(1 / p.w) + ' ' + pros(1 / p.h);
    valo.style.backgroundPosition = pros(p.x / (1 - p.w)) + ' ' + pros(p.y / (1 - p.h));
    n.appendChild(valo);
    n.addEventListener('click', function () { napauta(i); });
    sydan.appendChild(n);
    return n;
  });
  sydanKehys.appendChild(sydan);
  kulta.appendChild(sydanKehys);

  /* Jatka sydämen alle ja palaute sen jälkeen: repliikki ei siirrä nappia
     sormen alta (sama oppi kuin luukussa 21). */
  var ala = e('div', 'kulta__ala');
  var ohjaimet = e('div', 'kulta__ohjaimet');
  var tarkistus = e('button', 'nappi kulta__valmis', SANAT.tarkista || 'Jatka');
  tarkistus.type = 'button';
  tarkistus.addEventListener('click', tarkista);
  ohjaimet.appendChild(tarkistus);
  ala.appendChild(ohjaimet);
  kulta.appendChild(ala);
  paikka.appendChild(kulta);
  var viesti = palauteKentta(ala);

  function piirra() {
    napit.forEach(function (n, i) {
      var t = palat[i];
      n.classList.toggle('kulta__pala--kulta', !!t);
      n.classList.toggle('kulta__pala--uusi', t === 'uusi');
      n.setAttribute('aria-pressed', t ? 'true' : 'false');
      n.disabled = ohi || lukko || t === 'lukittu';
    });
    tarkistus.disabled = ohi || lukko;
  }
  function napauta(i) {
    if (ohi || lukko || palat[i] === 'lukittu') return;
    palat[i] = palat[i] === 'uusi' ? '' : 'uusi';
    piirra();
  }

  /* ---- Jatka: oikea määrä vai Poksin repliikki ---- */
  function tarkista() {
    var k = nyt();
    if (ohi || lukko || !k) return;
    if (kultaisia() === k.kultaisia) { oikein(); return; }
    vaara();
  }
  /* ⚠️ Luokka poistetaan ennen uutta lisäystä: muuten toinen peräkkäinen
     väärä määrä ei heilauttaisi sydäntä (sama kuin luukuissa 19 ja 21). */
  function vaara() {
    kerro(viesti, VAST.vaara || '');
    sydan.classList.remove('kulta__sydan--torju');
    void sydan.offsetWidth;
    sydan.classList.add('kulta__sydan--torju');
    palat = palat.map(function (t) { return t === 'uusi' ? '' : t; });
    piirra();
    soitaVaara();
    try { viesti.scrollIntoView({ block: 'nearest' }); } catch (x) {}
  }
  function oikein() {
    palat = palat.map(function (t) { return t ? 'lukittu' : ''; });
    lukko = true;
    sydan.classList.add('kulta__sydan--oikein');
    kortti.classList.add('kulta__kortti--tehty');
    if (kierros >= KORTIT.length - 1) {
      /* ⚠️ Ei tekstiä: b-osa alkaa heti «Viimeinenkin pala syttyi».
         Sydän kuvaksi ennen kuittausta: kehys kopioi `sailyta`-osan
         sellaisenaan (P77). */
      ohi = true;
      piirra();
      napit.forEach(function (n) { n.tabIndex = -1; });
      sydan.setAttribute('role', 'img');
      sydan.setAttribute('aria-label', SANAT.taysi || SANAT.sydan || 'Robotin sydän');
      sydanKehys.classList.add('sailyta');
      /* Suoraan tarinaan (Marko 21.12., ks. otsikko). */
      valmis();
      return;
    }
    kerro(viesti, '');
    piirra();
    setTimeout(seuraavaKortti, PITO);
  }
  /* ⚠️ Ajastin kutsuu NIMETTYÄ funktiota: P57:n lähdekoe lukee kutsun
     jälkeiset 160 merkkiä. */
  function seuraavaKortti() {
    if (ohi) return;
    kierros += 1;
    lukko = false;
    sydan.classList.remove('kulta__sydan--oikein');
    esitaKortti();
    soitaKortti(kierros);
  }
  function esitaKortti() {
    var k = nyt();
    kortti.textContent = k ? (k.teksti || '') : '';
    kortti.classList.remove('kulta__kortti--tehty');
    kortti.classList.remove('kulta__kortti--uusi');
    void kortti.offsetWidth;
    kortti.classList.add('kulta__kortti--uusi');
    piirra();
  }

  /* ---- äänet (ks. luukku 21) ----
     ⚠️ `n === kierros`: ohjeen jälkeen ketjutettu kortti ei saa soida, jos
     lapsi on jo seuraavassa. */
  function soitaKortti(n) {
    if (!apu || !apu.soitaOhje) return;
    var kNimi = aaniNimi('k' + (n + 1));
    if (!apu.onkoAani) { apu.soitaOhje(kNimi); return; }
    apu.onkoAani(kNimi).then(function (on) {
      if (on && !ohi && n === kierros) apu.soitaOhje(kNimi);
    });
  }
  /* Ohje ensin, sitten ensimmäinen kortti. ⚠️ KETJUTETTU EIKÄ RINNAN:
     `soita` pysäyttää edellisen raidan. */
  function alkuAanet() {
    if (!apu || !apu.soitaOhje || !apu.onkoAani) { soitaKortti(0); return; }
    var ohje = aaniNimi('1');
    apu.onkoAani(ohje).then(function (on) {
      if (!on) { soitaKortti(0); return; }
      var p = apu.soitaOhje(ohje);
      if (p && p.then) p.then(function () { soitaKortti(0); });
      else soitaKortti(0);
    });
  }
  /* ⚠️ POKSIN REPLIIKKI EI OLE OHJE (`soitaSanat`), jotta «Kuuntele
     uudelleen» soittaa yhä kortin. Puuttuva tiedosto on hiljaisuus (P36). */
  function soitaVaara() {
    if (!apu || !apu.soitaSanat) return;
    var vNimi = aaniNimi('vaara');
    apu.soitaSanat([vNimi]);
  }

  esitaKortti();
  kerro(viesti, VAST.alku || '');
  alkuAanet();
};

/* ------------------------------------------ 23 · kaksi kannua (P146)

   Vesihana, 3 desin ja 5 desin kannu ja taikinakulho. Lapsi mittaa
   täsmälleen neljä desiä: täyttää kannun hanasta, kaataa sen tyhjäksi tai
   kaataa kannusta toiseen. Kaato loppuu, kun toinen kannu täyttyy tai
   kaadettava tyhjenee.

   ⚠️ KAKSI NAPAUTUSTA: ensin kannu, sitten kohde (hana, toinen kannu tai
   kulho). Hanan voi napauttaa myös ensin. Valinta poistuu jokaisen teon
   jälkeen, jotta seuraava napautus ei kaada vahingossa. «Kaada tyhjäksi» on
   kannun alla, koska sille ei ole kuvaa (P47).

   ⚠️ KANNUISSA TILAVUUS, KULHOSSA VEDEN MÄÄRÄ (Marko 23.12.2026:
   «Mitta-astioiden kokoja ei muista tehtävää tehdessä», korvaa kohdan «ei
   numeroita», P146/P110). Kannun luku on kannun alaosassa eikä muutu,
   kulhon luku muuttuu kaataessa. Kannussa oleva määrä näkyy veden
   korkeutena, ja ruudunlukija saa sen sanoina kannun nimessä.

   ⚠️ KUVAT OVAT MARKON, KOODI PIIRTÄÄ VAIN VEDEN (P47, P146). Vesi on
   kannukuvan ALLA, joten lasi ja ääriviivat jäävät sen päälle. Vesialue on
   datassa osuuksina kuvan mitoista, ja pinta nousee lineaarisesti.
   Kannut piirretään samassa mittakaavassa (`mitat` = kuvan pikselit).

   ⚠️ KULHO KERÄÄ VEDEN (Marko 23.12.2026: «muuta niin, että sen voi
   ratkoa kummallakin tavalla»). Marko kaatoi 2 dl + 2 dl, ja kulho torjui
   oikean ajatuksen. Nyt osissa kaataminen kelpaa, ja kulhon voi tyhjentää.
   Neljä desiä kerralla on lisätehtävä: jos lapsi täytti kulhon osissa,
   häneltä kysytään, onnistuuko se kerralla. «Jatka tarinaa» on koko ajan
   esillä, joten lisätehtävä ei ole ehto. Siinä kelpaa vain neljä desiä.

   ⚠️ LIIKA VESI EI OLE «VÄÄRIN» (P91 kohta 5): kulho heilahtaa,
   `tehtava-23-vaara1` soi, ja vesi jää kannuun, jotta lapsi voi jatkaa
   siitä mihin jäi. Repliikki ei ole ohje (`soitaSanat`). */
TEHTAVAT.kannut = function (paikka, o, luukku, valmis, apu) {
  var KANNUT = o.kannut || [];
  var SANAT = o.sanat || {};
  var VAST = o.vastaukset || {};
  var KUVAT = o.kuvat || {};
  var vesi = KANNUT.map(function () { return 0; });
  var kulhossa = 0;
  var haaste = false;         // lapsi yrittää neljää desiä kerralla
  var haasteRivi = null;
  var valittu = null;         // kannun numero, 'hana' tai null
  var ohi = false;

  function kannuAani(loppu) {
    var nro = Number((luukku && luukku.paiva) || 23);
    return 'tehtava-' + (nro < 10 ? '0' : '') + nro + '-' + loppu;
  }
  function osuus(v) { return (Math.round(v * 10000) / 100) + '%'; }
  function desit(maara) { return maara + '\u00a0dl'; }
  function esine(luokka, kuva, nimi) {
    var n = e('button', 'kannut__esine ' + luokka);
    n.type = 'button';
    n.setAttribute('aria-label', nimi);
    var k = e('img', 'kannut__kuva');
    k.src = 'kuvat/' + kuva;
    k.alt = '';
    k.draggable = false;
    n.appendChild(k);
    return n;
  }

  var alue = e('div', 'kannut');
  var ylarivi = e('div', 'kannut__rivi');
  var hana = esine('kannut__hana', KUVAT.hana, SANAT.hana || 'Vesihana');
  hana.addEventListener('click', function () { napautaHana(); });
  var kulhoPaikka = e('div', 'kannut__kulhopaikka');
  var kulhoKehys = e('div', 'kannut__kulhokehys');
  var kulho = esine('kannut__kulho', KUVAT.kulho, SANAT.kulho || 'Taikinakulho');
  var kulhoVesi = e('span', 'kannut__kulhovesi');
  kulhoVesi.setAttribute('aria-hidden', 'true');
  var pinta = e('span', 'kannut__pinta');
  kulhoVesi.appendChild(pinta);
  kulho.appendChild(kulhoVesi);
  var kulhoLuku = e('span', 'kannut__luku kannut__luku--kulho');
  kulhoLuku.setAttribute('aria-hidden', 'true');
  kulho.appendChild(kulhoLuku);
  kulho.addEventListener('click', function () { napautaKulho(); });
  kulhoKehys.appendChild(kulho);
  ylarivi.appendChild(hana);
  kulhoPaikka.appendChild(kulhoKehys);
  /* Kehyksen ulkopuolella: kehys jää kuittaukseen, nappi ei. */
  var kulhoTyhj = e('button', 'nappi kannut__tyhjenna', SANAT.tyhjenna || 'Kaada tyhjäksi');
  kulhoTyhj.type = 'button';
  kulhoTyhj.setAttribute('aria-label', kulhoTyhj.textContent + ': ' + (SANAT.kulho || 'Taikinakulho'));
  kulhoTyhj.addEventListener('click', function () {
    if (ohi) return;
    kulhossa = 0;
    valitse(null);
  });
  kulhoPaikka.appendChild(kulhoTyhj);
  ylarivi.appendChild(kulhoPaikka);
  alue.appendChild(ylarivi);

  var alarivi = e('div', 'kannut__rivi kannut__rivi--kannut');
  var leveys = KANNUT.reduce(function (s, k) { return s + k.mitat[0]; }, 0) || 1;
  var kannuNapit = KANNUT.map(function (k, i) {
    var paikkaK = e('div', 'kannut__paikka');
    paikkaK.style.flexGrow = String(k.mitat[0] / leveys);
    var n = esine('kannut__kannu', k.kuva, k.nimi);
    n.style.aspectRatio = k.mitat[0] + ' / ' + k.mitat[1];
    n.setAttribute('data-kannu', String(k.tilavuus));
    var tila = e('span', 'kannut__tila');
    tila.setAttribute('aria-hidden', 'true');
    tila.style.left = osuus(k.vesi.vasen);
    tila.style.right = osuus(1 - k.vesi.oikea);
    tila.style.top = osuus(k.vesi.yla);
    tila.style.bottom = osuus(1 - k.vesi.ala);
    tila.appendChild(e('span', 'kannut__vesi'));
    n.insertBefore(tila, n.firstChild);
    var luku = e('span', 'kannut__luku', desit(k.tilavuus));
    luku.setAttribute('aria-hidden', 'true');
    luku.style.left = tila.style.left;
    luku.style.right = tila.style.right;
    luku.style.top = osuus((k.vesi.yla + k.vesi.ala) / 2);
    n.appendChild(luku);
    n.addEventListener('click', function () { napautaKannu(i); });
    paikkaK.appendChild(n);
    var t = e('button', 'nappi kannut__tyhjenna', SANAT.tyhjenna || 'Kaada tyhjäksi');
    t.type = 'button';
    t.setAttribute('aria-label', t.textContent + ': ' + k.nimi);
    t.addEventListener('click', function () { tyhjenna(i); });
    paikkaK.appendChild(t);
    alarivi.appendChild(paikkaK);
    return { nappi: n, vesi: tila.firstChild, tyhjenna: t };
  });
  alue.appendChild(alarivi);
  paikka.appendChild(alue);
  var kannuViesti = palauteKentta(alue);

  function piirraKannut() {
    kannuNapit.forEach(function (n, i) {
      var k = KANNUT[i];
      n.vesi.style.height = osuus(vesi[i] / k.tilavuus);
      n.nappi.classList.toggle('kannut__esine--valittu', valittu === i);
      n.nappi.setAttribute('aria-pressed', valittu === i ? 'true' : 'false');
      n.nappi.setAttribute('aria-label', k.nimi + ', ' + ((SANAT.maarat || [])[vesi[i]] || ''));
      n.nappi.disabled = ohi;
      n.tyhjenna.disabled = ohi || !vesi[i];
    });
    hana.classList.toggle('kannut__esine--valittu', valittu === 'hana');
    hana.setAttribute('aria-pressed', valittu === 'hana' ? 'true' : 'false');
    alue.classList.toggle('kannut--kohde', valittu !== null);
    alue.classList.toggle('kannut--valmis', ohi);
    hana.disabled = ohi;
    kulho.disabled = ohi;
    kulhoTyhj.disabled = ohi || !kulhossa;
    /* Pinta nousee ja levenee, kun kulho täyttyy. */
    var puuttuu = o.tavoite - kulhossa;
    kulhoLuku.textContent = desit(kulhossa);
    kulho.classList.toggle('kannut__kulho--vetta', kulhossa > 0);
    kulho.classList.toggle('kannut__kulho--valmis', kulhossa === o.tavoite);
    pinta.style.top = (42 + puuttuu * 11) + '%';
    pinta.style.left = pinta.style.right = (9 + puuttuu * 5) + '%';
    kulho.setAttribute('aria-label', (SANAT.kulho || 'Taikinakulho') + ', '
      + ((SANAT.maarat || [])[kulhossa] || ''));
  }
  function valitse(mika) { valittu = mika; kerro(kannuViesti, ''); piirraKannut(); }
  /* Luokka pois ennen lisäystä: toinen peräkkäinen torjunta heilahtaa
     myös (sama kuin luukuissa 19, 21 ja 22). */
  function heilauta(n) {
    n.classList.remove('kannut__esine--torju');
    void n.offsetWidth;
    n.classList.add('kannut__esine--torju');
  }
  function huomauta(teksti, n) {
    valittu = null;
    piirraKannut();
    kerro(kannuViesti, teksti || '');
    if (n) heilauta(n);
  }

  function tayta(i) {
    if (vesi[i] === KANNUT[i].tilavuus) { huomauta(VAST.taynna, kannuNapit[i].nappi); return; }
    vesi[i] = KANNUT[i].tilavuus;
    valitse(null);
  }
  function tyhjenna(i) {
    if (ohi) return;
    vesi[i] = 0;
    valitse(null);
  }
  function kaada(mista, mihin) {
    if (!vesi[mista]) { huomauta(VAST.tyhja, kannuNapit[mista].nappi); return; }
    var mahtuu = KANNUT[mihin].tilavuus - vesi[mihin];
    if (!mahtuu) { huomauta(VAST.taynna, kannuNapit[mihin].nappi); return; }
    var maara = Math.min(vesi[mista], mahtuu);
    vesi[mista] -= maara;
    vesi[mihin] += maara;
    valitse(null);
  }

  function napautaKannu(i) {
    if (ohi) return;
    if (valittu === 'hana') { tayta(i); return; }
    if (valittu === i) { valitse(null); return; }
    if (valittu === null) { valitse(i); return; }
    kaada(valittu, i);
  }
  function napautaHana() {
    if (ohi) return;
    if (valittu === null) { valitse('hana'); return; }
    if (valittu === 'hana') { valitse(null); return; }
    tayta(valittu);
  }
  function napautaKulho() {
    if (ohi) return;
    if (typeof valittu !== 'number') { huomauta(VAST.valitseEnsin); return; }
    var i = valittu;
    if (!vesi[i]) { huomauta(VAST.tyhja, kannuNapit[i].nappi); return; }
    if (haaste ? vesi[i] !== o.tavoite : kulhossa + vesi[i] > o.tavoite) {
      huomauta(VAST.vaara, kulho);
      if (apu && apu.soitaSanat) apu.soitaSanat([kannuAani('vaara1')]);
      try { kannuViesti.scrollIntoView({ block: 'nearest' }); } catch (x) {}
      return;
    }
    var kerralla = !kulhossa;
    kulhossa += vesi[i];
    vesi[i] = 0;
    if (kulhossa < o.tavoite) { valitse(null); return; }
    ohi = true;
    valitse(null);
    /* Kulho vesineen jää kuittaukseen (P77). Lapsi näkee veden kulhossa
       ja jatkaa itse (P57). */
    kulhoKehys.classList.add('sailyta');
    if (haaste) {
      haasteRivi.parentNode.removeChild(haasteRivi);
      kerro(kannuViesti, VAST.onnistui || '', true);
    } else if (!kerralla) { naytaHaaste(); }
    var jatko = lopeta(alue, function () {
      /* Kesken jäänyt lisätehtävä ei vie jo mitattua vettä kuittauksesta. */
      ohi = true;
      kulhossa = o.tavoite;
      valittu = null;
      piirraKannut();     // ei `valitse`: se pyyhkisi kuittaukseen jäävän kehun
      valmis();
    }, SANAT.jatka || 'Jatka tarinaa');
    try { jatko.scrollIntoView({ block: 'nearest' }); } catch (x) {}
  }

  function naytaHaaste() {
    haasteRivi = e('div', 'kannut__haaste');
    haasteRivi.setAttribute('role', 'status');
    var teksti = e('p', 'kannut__haasteteksti', (VAST.osissa || '') + ' ' + (VAST.haaste || ''));
    haasteRivi.appendChild(teksti);
    var k = e('button', 'nappi kannut__kokeile', SANAT.kokeile || 'Kokeile');
    k.type = 'button';
    k.addEventListener('click', function () {
      haaste = true;
      ohi = false;
      kulhossa = 0;
      haasteRivi.removeChild(k);
      teksti.textContent = VAST.haaste || '';   // kulho on nyt tyhjä
      valitse(null);
      kannuNapit[0].nappi.focus({ preventScroll: true });
    });
    haasteRivi.appendChild(k);
    /* ⚠️ Ei palautekentän eteen: ruututilassa kenttä on siirretty muualle. */
    alue.insertBefore(haasteRivi, alarivi.nextSibling);
  }

  piirraKannut();
  kerro(kannuViesti, VAST.alku || '');
  if (apu && apu.soitaOhje) apu.soitaOhje(kannuAani('1'));
};

/* ----------------------------------- 16 · revennyt resepti

   ⚠️ ODOTTAA LUUKKUA (P126, 16.12.2026): luukku 17 on nyt «Sammunut robotti»
   (`TEHTAVAT.paristot`), ja vanha luukun 17 teksti resepteineen on
   säästössä myöhempiin luukkuihin. Koodi jää koskematta ja data on
   muistiossa `sisalto/tarina/70_resepti_odottaa_luukkua.md` — yksi liitos
   `tehtavat.json`:iin palauttaa sen. ⛔ Älä poista tätä funktiota.

   ⚠️ YKSI KUVA, JONKA KOODI REPII — EI NELJÄ PALAKUVAA. Erillisinä kuvina
   repeämien reunat eivät osuisi yhteen pikselilleen, ja kokoamisesta tulisi
   sovittamista jota ei voi voittaa. Nyt palat ovat saman kuvan rajauksia
   (`clip-path`), joten ne osuvat aina — ja repeämän muoto on silti se,
   mistä lapsi päättelee, mihin pala kuuluu.

   ⚠️ MUODOT OVAT DATAA (prosenttia palasta), joten paloja voi lisätä tai
   vähentää ilman koodimuutosta. Ja koska `clip-path`in prosentit lasketaan
   elementin omasta koosta, SAMA muoto toimii pikkukuvassa ja täydessä
   koossa: palakuvake on pienoiskoossa oleva resepti, jossa näkyy vain se
   yksi pala. Siitä lapsi näkee sekä muodon että kuvion.

   ⛔ EI RAAHAUSTA TÄSSÄ: valitse pala, napauta paikkaa (sama koneisto kuin
   luukussa 23). Raahaus vaatisi osumatarkkuutta, jota repeämän kärki ei
   anna sormelle.

   ⚠️ TEKSTI EI SAA OLLA LUETTAVISSA. Tarinan oma käänne on se, ettei
   reseptissä lue yhtäkään täytettä — jos kuvasta voi lukea sanat, luukku 17
   kertoo asian, joka on jo nähty. */
TEHTAVAT.resepti = function (paikka, o, luukku, valmis, apu) {
  var palat = o.palat || [];
  var valittu = null;
  var paikallaan = 0;
  var ohi = false;
  var palaute = palauteKentta(paikka);

  function osoite() {
    return 'kuvat/' + (/\.webp$/.test(o.reseptikuva || '') ? o.reseptikuva
                       : 'luukku-16-resepti.webp');
  }

  /* Ohjerivin luo kehys (`lisaaVuoro`) — ks. luukku 14. */

  /* ⚠️ REPEAMA ON NAHTAVA MYOS TYHJANA. Datan muodot peittavat kaaron
     tasan, joten vierekkaiset palat eivat eroa toisistaan ennen kuin
     kuvaa on asetettu — mitattu ruudulta 2.12.2026: tyhja kaaro oli yksi
     harmaa suorakaide, eika lapsi nahnyt montako palaa siihen kuuluu.
     Jokaista muotoa kutistetaan hieman sen OMAA keskipistetta kohti,
     jolloin vaheen jaa sauma. Sama kutistettu muoto kelpaa myos palalle,
     joten palan ja paikan reunat vastaavat yha toisiaan. */
  function kutista(muoto, kerroin) {
    var luvut = (muoto.match(/-?[\d.]+%/g) || []).map(parseFloat);
    if (luvut.length < 6 || luvut.length % 2) return muoto;
    var n = luvut.length / 2, kx = 0, ky = 0, j;
    for (j = 0; j < n; j++) { kx += luvut[j * 2]; ky += luvut[j * 2 + 1]; }
    kx /= n; ky /= n;
    var osat = [];
    for (j = 0; j < n; j++) {
      osat.push((kx + (luvut[j * 2] - kx) * kerroin).toFixed(2) + '% '
                + (ky + (luvut[j * 2 + 1] - ky) * kerroin).toFixed(2) + '%');
    }
    return 'polygon(' + osat.join(', ') + ')';
  }
  palat = palat.map(function (pala) {
    var k = {};
    for (var avain in pala) if (pala.hasOwnProperty(avain)) k[avain] = pala[avain];
    k.muoto = kutista(pala.muoto || '', o.sauma || .97);
    return k;
  });

  /* `sailyta`: koottu resepti jää kuittaukseen, koska tarina jatkaa siitä
     («Vähitellen teksti alkoi hahmottua»). */
  var pohja = e('div', 'resepti sailyta');
  pohja.setAttribute('role', 'img');
  pohja.setAttribute('aria-label', o.sanat.kaaro);
  /* ⚠️ AUKON POHJANA ON ITSE RESEPTIKUVA HIMMEANA (P54, 3.12.2026).
     Ennen tata `.resepti`lla oli oma ruskeanharmaa taustavari, ja
     koordinaattori mittasi sen ruudulta: «iso harmaanbeige suorakulmio
     ohuin vaalein viivoin» — koodilla piirretty laatikko, ei resepti.
     Sama kuva, josta palat on leikattu, harmaana ja noin .22:n
     peitossa: lapsi nakee reseptin aariviivat ja palojen paikat, ja
     paikalleen osunut pala nakyy TAYSIN varein (`--taytetty`).
     ⛔ Ala anna `.resepti`lle omaa taustavaria takaisin. */
  /* Muuttuja on TEHTAVAPAIKASSA eika kaarossa, koska myos palarivi
     (`pakka`) lukee sen — ja se on kaaron sisar, ei lapsi. */
  paikka.style.setProperty('--resepti-kuva', 'url("' + osoite() + '")');
  var himmea = e('div', 'resepti__himmea');
  pohja.appendChild(himmea);
  var aukot = palat.map(function (pala, i) {
    var aukko = e('div', 'resepti__aukko');
    aukko.style.clipPath = pala.muoto;
    aukko.setAttribute('data-pala', String(i));
    var nappi = e('button', 'resepti__paikka');
    nappi.type = 'button';
    nappi.style.clipPath = pala.muoto;
    nappi.setAttribute('aria-label', o.sanat.paikka.replace('{N}', pala.nimi || String(i + 1)));
    nappi.addEventListener('click', function () {
      if (ohi) return;
      if (valittu === null) { kerro(palaute, o.vastaukset.valitseEnsin); return; }
      if (valittu !== i) {
        /* ⚠️ Pala ei kadonnut eikä valinta nollaudu: lapsi voi kokeilla
           seuraavaa paikkaa napauttamatta palaa uudelleen. */
        aukko.classList.add('resepti__aukko--ei');
        setTimeout(function () { aukko.classList.remove('resepti__aukko--ei'); }, 450);
        kerro(palaute, o.vastaukset.eiIstunut);
        return;
      }
      aseta(i);
    });
    aukko.appendChild(nappi);
    pohja.appendChild(aukko);
    return aukko;
  });
  paikka.appendChild(pohja);

  /* ⚠️ PALA EI SAA NAYTTAA PAIKKAANSA. Ensimmainen versio oli pikkukuva
     KOKO kaarosta, jossa nakyi vain yksi pala — ja silloin pala kertoi itse,
     mihin kohtaan se kuuluu: tehtavaa ei ollut. Nyt jokaisesta palasta
     rajataan sen oma laatikko (`muodonRaja`), ja laatikko siirretaan
     nollaan. Mittakaava on KAIKILLA SAMA (`YKSIKKO`), joten palojen
     kokoerot sailyvat — ne ovat osa muotoa — mutta paikka ei.

     ⚠️ Tama on mahdollista vain koska `clip-path`in prosentit lasketaan
     elementin omasta koosta: sama muoto kelpaa isona ja pienena. */
  var YKSIKKO = 150;                 // paloja kantavan rivin mittakaava, px
  function muodonRaja(muoto) {
    var luvut = (muoto.match(/-?[\d.]+%/g) || []).map(parseFloat);
    var xs = luvut.filter(function (_, j) { return j % 2 === 0; });
    var ys = luvut.filter(function (_, j) { return j % 2 === 1; });
    if (!xs.length || !ys.length) return { x: 0, y: 0, w: 1, h: 1 };
    var x0 = Math.min.apply(null, xs) / 100, x1 = Math.max.apply(null, xs) / 100;
    var y0 = Math.min.apply(null, ys) / 100, y1 = Math.max.apply(null, ys) / 100;
    return { x: x0, y: y0, w: Math.max(x1 - x0, .02), h: Math.max(y1 - y0, .02) };
  }

  var pakka = e('div', 'resepti__palat');
  var palanapit = palat.map(function (pala, i) {
    var n = e('button', 'resepti__pala');
    n.type = 'button';
    n.setAttribute('data-pala', String(i));
    var raja = muodonRaja(pala.muoto);
    n.style.width = Math.round(YKSIKKO * raja.w) + 'px';
    n.style.height = Math.round(YKSIKKO * (4 / 3) * raja.h) + 'px';
    var kuva = e('span', 'resepti__palakuva');
    kuva.style.clipPath = pala.muoto;
    kuva.style.width = (100 / raja.w) + '%';
    kuva.style.height = (100 / raja.h) + '%';
    kuva.style.left = (-raja.x / raja.w * 100) + '%';
    kuva.style.top = (-raja.y / raja.h * 100) + '%';
    n.appendChild(kuva);
    n.setAttribute('aria-label', o.sanat.pala.replace('{N}', pala.nimi || String(i + 1)));
    n.addEventListener('click', function () {
      if (ohi || n.disabled) return;
      palanapit.forEach(function (x) { x.classList.remove('resepti__pala--valittu'); });
      valittu = i;
      n.classList.add('resepti__pala--valittu');
      kerro(palaute, o.vastaukset.palaValittu);
    });
    return n;
  });
  /* ⛔ Palat eivat saa olla jarjestyksessa: silloin ensimmainen pala olisi
     aina ensimmainen paikka. Sekoitus on nakyma, ei dataa — `data-pala`
     kertoo yha, mihin kukin kuuluu. */
  palanapit.slice().sort(function () { return Math.random() - .5; })
    .forEach(function (n) { pakka.appendChild(n); });
  paikka.appendChild(pakka);

  function aseta(i) {
    var aukko = aukot[i];
    aukko.classList.add('resepti__aukko--taytetty');
    /* ⚠️ OSOITE TULEE MUUTTUJASTA, EI SISATYYLISTA. Sisatyyli voittaa
       tyylitiedoston aina, joten kuvattomassa tilassa `background-image:
       none` ei paassyt vaikuttamaan — ja jos lapsi ehti asettaa palan
       ENNEN kuin kuvan virhe laukesi, paikka jai rikkinaisen osoitteen
       varaan. Muuttuja on `.resepti`ssa, eika aukolla ole omaa
       sisatyylia, joten kaskevyys ratkeaa normaalisti. */
    aukko.classList.add('resepti__aukko--kuvallinen');
    var nappi = aukko.querySelector('button');
    if (nappi) nappi.disabled = true;
    palanapit[i].disabled = true;
    palanapit[i].classList.remove('resepti__pala--valittu');
    palanapit[i].style.visibility = 'hidden';
    valittu = null;
    paikallaan += 1;
    if (paikallaan < palat.length) { kerro(palaute, o.vastaukset.istui); return; }
    ohi = true;
    pakka.remove();
    pohja.classList.add('resepti--kokonainen');
    /* ⛔ Palaute ei kerro, mitä reseptissä lukee: se on luukun 17 käänne. */
    kerro(palaute, o.vastaukset.kaikki, true);
    lopeta(paikka, valmis);
  }

  /* ⚠️ RESEPTIKUVAA EI VIELA OLE (P47 C). Silloin EI jateta harmaata
     laatikkoa (P54): himmea pohja piilotetaan, paikat naytetaan samalla
     «kuva tulossa» -raidoituksella jota luukku 14 kayttaa, ja ylla lukee
     mika puuttuu. Tehtava pysyy pelattavana — muodot ovat se mita lapsi
     kokoaa — mutta mikaan ruudulla ei esita valmista reseptia.
     ⛔ Ala korvaa puuttuvaa kuvaa piirroksella (tyylisaanto 7b). */
  var kuvakoe = new Image();
  kuvakoe.addEventListener('error', function () {
    pohja.classList.add('resepti--kuvaton');
    pakka.classList.add('resepti__palat--kuvaton');
    /* ⚠️ MERKKI LUODAAN VASTA TASSA. Ensimmainen versio teki sen
       etukateen ja piilotti `hidden`-maareella — ja `hidden` ei piilota
       mitaan, jolla on oma `display`. `.kuvapuuttuu` on `display:flex`,
       joten merkki nakyi myos silloin kun kuva oli olemassa (mitattu
       ruudulta 3.12.2026 sijaiskuvalla). */
    var merkki = e('span', 'kuvapuuttuu kuvapuuttuu--rivi',
                   o.sanat.tulossa || 'reseptikuva tulossa');
    pohja.parentNode.insertBefore(merkki, pohja);
  });
  kuvakoe.src = osoite();

  kerro(palaute, o.vastaukset.alku || '');
};
/* ⚠️ VAIN KOETTA VARTEN, ei sivun oman koodin kutsuttavaksi — sama
   kuvio kuin `window.JOULU`. Täyttösääntö (pizza täyttyy kun täytteitä
   lisätään) on väite, ja väite on mitattava siitä funktiosta jota se
   koskee. Ennen 3.12.2026 koe mittasi `TEHTAVAT.toivepizza`a, joka ei
   enää levitä paloja itse — ja väite oli vihreä rakenteesta. */
TEHTAVAT.__levita = levitaPohjalle;
TEHTAVAT.jakoTasan = jakoTasan;   // vartijalle
window.TEHTAVAT = TEHTAVAT;
})();
