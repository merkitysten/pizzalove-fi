/* Joulupizzan salaisuus — kalenterin runko (nimi vaihtui P14, 30.11.2026;
   oli «Pizzatehtaan kadonnut sydän»).
   Tarina tulee tarina.js:stä (generoitu), tehtävät tehtavat.js:stä.

   ⚠️ KALENTERI EI SANO «VÄÄRIN». Jos lapsen teko ei ratkaise tilannetta,
   maailma reagoi (vaaka ei tasapainotu, uuni ei vielä yski) ja lapsi voi
   kokeilla uudelleen. Avustettu eteneminen on yhtä lailla osallistumista:
   luukku merkitään koetuksi samalla tavalla, ilman eroa.

   ⚠️ PAIKKAMERKKI EI SAA NÄKYÄ LAPSELLE. {TOIVEPIZZA} ja {LAPSEN_LAUSEKE}
   korvataan AINA, myös silloin kun lapsi ei ole tehnyt sitä tehtävää,
   josta arvo syntyisi — oletukset ovat tarina.js:n `paikkamerkit`issä.

   Kehittäjätila: ?kaikki=1 avaa kaikki luukut · ?paiva=N teeskentelee
   joulukuun N. päivää · ?koe=1 ajaa itsetestin. */
(function () {
'use strict';

var T = window.TARINA;
/* ⚠️ AVAIN NOSTETTIIN v2 → v3 30.11.2026 (testipalaute 3, A2). Syy on
   mitattu, ei varotoimi: `avaaLuukku` tallensi avatun luukun MYÖS
   kehittäjätilassa, ja kun kalenteri siirtyi samaan originiin osoitteeseen
   /joulu/, jokaisella testatulla puhelimella olisi ollut 24 luukkua auki
   1. joulukuuta — eli lapset olisivat nähneet tarinan etukäteen.
   Nostettu avain tekee testijäänteestä näkymättömän ilman että kenenkään
   tarvitsee tyhjentää selainta käsin. Kalenteri ei ole vielä auennut, joten
   oikeaa edistymistä ei ole olemassa menetettäväksi.
   ⛔ Älä nosta tätä enää 1.12. jälkeen: silloin se pyyhkisi lapsen joulun.
   ⚠️ ARVO ON `jaettu.js`:ssä (21.12.2026), koska kuvakirja lukee samaa
   avainta: kaksi kirjoitettua arvoa ajautuisivat erilleen. */
var AVAIN = JOULUJAETTU.AVAIN;
var VANHAT_AVAIMET = ['pl-joulu-2026-v2'];
/* ⚠️ SAMA OLIO KUIN `paivat.js`:ssa, ei uusi: kavelija korvaa taman
   `get`-metodin, ja paivasaannon on nahtava korvaus. */
var par = JOULUPAIVA.par;

/* ⚠️ ITSETESTI EI SAA KOSKEA LAPSEN KALENTERIIN. Ajo avaa luukut ja
   kirjoittaa toiveen; aiemmin se palautti tilan vasta lopuksi, mutta
   palautus on tapahtuma eika saanto — sivun sulkeminen kesken ajon
   (ajo kestaa ~30 s) jatti kalenterin auki. Mitattu livena 29.11.2026:
   selaimeen jai `avatut: [1..24]`. Nyt `?koe=1` ei kirjoita lainkaan,
   eika lue mitaan — jolloin koe myos alkaa aina samasta tilasta. */
var KOE = par.get('koe') === '1';

/* ⚠️ KEHITTÄJÄTILA EI KIRJOITA MITÄÄN (testipalaute 3, A2). `?kaikki=1` ja
   `?paiva=N` ovat testaajan välineitä, eikä testaaminen saa jättää jälkeä
   lapsen kalenteriin — sama sääntö kuin itsetestillä yllä. Luetaan URLista
   KERRAN: itsetesti vaihtaa `par.get`in kesken ajon, eikä tämä lippu saa
   muuttua sen mukana. Lukeminen jatkuu normaalisti, koska testaajalla voi
   olla aitoa edistymistä jota hän haluaa katsoa. */
var KEHITYS = par.get('kaikki') === '1' || par.get('paiva') !== null;

/* ⚠️ «ASENNETTU» MERKITAAN JUUREEN, EI PELKKAAN MEDIAEHTOON.
   Lisasin 2.12.2026 kiinteän kaistaleen `@media (display-mode:
   standalone)`in taakse iOS 26:n ylareunan sumennusta vastaan, ja Marko
   kertoi sumennuksen olevan yha siina. Ennen seuraavaa keinoa on
   suljettava pois se, ETTEI SAANTO KOSKAAN OSUNUT: iOS tunnisti
   asennuksen vuosia vain `navigator.standalone`issa, ja mediaehto tuli
   mukaan vasta myohemmin.

   Nyt molemmat tarkistetaan, ja tulos on luokkana — silloin CSS ei ole
   yhden tunnistustavan varassa. ⛔ Ei poista mediaehtoa: kumpikin saa
   jaada, koska ne eivat sulje toisiaan pois. */
(function () {
  var ios = window.navigator.standalone === true;
  var muu = window.matchMedia
    && window.matchMedia('(display-mode: standalone)').matches;
  if (ios || muu) document.documentElement.classList.add('asennettu');
})();

/* Testijäänne pois kerran. ⚠️ Poistaa VAIN nimetyt vanhat avaimet: pelkkä
   `pl-joulu`-etuliite veisi myös tulevat versiot ja arkistoidun
   pulmakalenterin tallenteet. */
function siivoaVanhat() {
  if (KOE) return;
  try {
    VANHAT_AVAIMET.forEach(function (vanha) {
      var poista = [];
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf(vanha) === 0) poista.push(k);
      }
      poista.forEach(function (k) { localStorage.removeItem(k); });
    });
  } catch (e) {}
}
siivoaVanhat();

var tila = {
  avatut:   lue('-avatut', []),
  koetut:   lue('-koetut', []),
  toive:    lue('-toivepizza', null),
  lauseke:  lue('-lauseke', null),
  kympit:   lue('-kympit', []),
  // P32: luukun 1 vapaaehtoinen lisatehtava, lapaistyt paivat.
  lisat:    lue('-lisat', []),
  /* Kuuntelutila (Marko 1.12.2026). Kaksi kytkinta, molemmat muistetaan.
     ⚠️ OLETUS ON NYKYINEN KALENTERI: aani pois, teksti nakyvissa. Lapsi
     joka on jo aloittanut ei saa huomenna eteensa eri sovellusta. */
  aani:     lue('-aani', false),
  teksti:   lue('-teksti', true),
  /* ⚠️ TOIMINNALLINEN TIETO, EI MITTAUS (P16). Tämä on sama laji kuin
     edistyminen: se muistaa, onko lapselle jo näytetty mistä aloitetaan.
     Mittausta varten laitteelle ei tallenneta mitään (P12), ja
     `kirjoitusKoe`n avainlista vartioi sitä. */
  opastus:  lue('-opastus', {})
};

/* ---------------------------------------------------------- varasto */
/* localStorage voi heittää yksityisessä selauksessa. Sivun on toimittava
   silloinkin: muisti katoaa, tarina ei. */
function lue(nimi, oletus) {
  if (KOE) return oletus;
  try {
    var s = localStorage.getItem(AVAIN + nimi);
    return s === null ? oletus : JSON.parse(s);
  } catch (e) { return oletus; }
}
function talleta(nimi, arvo) {
  if (KOE || KEHITYS) return;
  try { localStorage.setItem(AVAIN + nimi, JSON.stringify(arvo)); } catch (e) {}
}

/* Kuva lapsen omasta kalenterista. Itsetesti vertaa tata alusta loppuun:
   jos kuva muuttui, koe kirjoitti jonnekin minne se ei saa. Yksityisessa
   selauksessa luku heittaa — silloin mitaan ei voi kirjoittaakaan. */
function varastoKuva() {
  try {
    var o = [];
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (k.indexOf(AVAIN) === 0) o.push(k + '=' + localStorage.getItem(k));
    }
    return o.sort().join('|');
  } catch (e) { return 'EI MITATTAVISSA'; }
}

/* ------------------------------------------------- nimetön laskuri */
/* Marko 30.11.2026: «olisi tärkeä tieto minulle kehittäjänä, että onko
   kalenterille käyttöä».

   ⚠️ MITÄ TÄSTÄ LÄHTEE: vain tapahtuman nimi suljetusta joukosta
   («avaus», «luukku-05», «koettu-05», «apu-05»). Ei nimeä, ei tunnistetta,
   ei evästettä, ei toivepizzaa, ei mitään lapsesta. Palvelimelle kertyy
   päiväkohtainen lukumäärä, ja `data/` on siellä `Deny from all`.
   ⛔ Jos lisäät tähän kentän, muuta samalla valikon tietosuojateksti —
   lupaus ja koodi eivät saa ajautua erilleen. Vartijat:
   `norsu-site/tools/laskurikoe.py` ja joulukokeen osa 3.

   📐 Mitattu 30.11.2026: palvelin kirjaa IP-osoitteet omaan
   web-lokiinsa (`~/access-logs/`, kuukausiarkistot). Sita ei voi
   kytkea pois taalta, joten se KERROTAAN tietosuojatekstissa sen
   sijaan etta luvattaisiin enemman kuin on totta.

   ⚠️ KUVAMAJAKKA EIKÄ `fetch`: ei CORSia, ei esilentoa, ei evästeitä, ja
   epäonnistuminen on hiljainen — mittaus ei saa koskaan rikkoa kalenteria.

   ⚠️ EI KEHITTÄJÄTILASSA EIKÄ ITSETESTISSÄ. Sama sääntö kuin varastolla:
   joulukoe kävelee kaikki 24 luukkua läpi joka ajolla, ja ilman tätä
   porttia se kirjoittaisi lukuihin satoja olemattomia lapsia. */
var LASKURI = JOULULASKURI.OSOITE;

/* ⚠️ OMA LIIKENNE POIS LASKURISTA ILMAN TALLENNUSTA (Marko 2.12.2026).
   `?kaikki=1` ja `?paiva=N` vaikenivat jo, mutta niissa luukut ovat auki
   eika edistyminen tallennu — ne eivat kelpaa tavalliseen testaamiseen.
   `?oma=1` vaientaa VAIN laskurin; kalenteri toimii muuten normaalisti.

   ⛔ EI LAITTEELLE TALLENNETTUA LIPPUA. P12 kieltaa laskuria lukemasta
   ja kirjoittamasta laitteelle, koska mittausta varten talletettu tieto
   voidaan katsoa «evasteen kaltaiseksi tekniikaksi» (SVPL 205 §). Sama
   peruste koskee poissulkulippua: se olisi yha mittausta varten
   talletettu tieto. Parametri ei jata jalkea.

   Kaytto: avaa `pizzalove.fi/joulu/?oma=1` ja tee siita KIRJANMERKKI.

   ⚠️ KOTIVALIKON KUVAKE EI KANNA PARAMETRIA. Tassa luki niin, ja se oli
   vaarin: `manifest.webmanifest` maarittelee `start_url: "."`, ja
   asennettu kuvake kaynnistyy siita eika siita osoitteesta, josta se
   lisattiin. Kuvakkeesta avattu kalenteri siis LASKETAAN mukaan.

   ⚠️ FUNKTIO EIKA VAKIO, toisin kuin `KEHITYS`. Se luetaan URLista
   joka kutsulla, jotta itsetesti voi vaihtaa `par.get`in ja MITATA etta
   laskuri todella vaikenee. Vakiona vaite olisi voinut vain lukea
   lahdekoodia, ja se ei ole mittaus. */
/* ⚠️ Portti ja lahetys asuvat `laskuri.js`:ssa, koska varityskuvasivu
   laskee kayttoa samoilla saannoilla. Nama ovat kaareita: nimet
   pysyvat, jotta kalenterin oma koodi ja sen kavelija lukevat kuten
   ennenkin. Itsetestitila on kalenterin oma ehto, ja se annetaan
   portille funktiona — `KOE` vaihtuu ajossa. */
JOULULASKURI.portti(function () { return KOE || KEHITYS; });

function omaLiikenne() { return JOULULASKURI.omaLiikenne(); }

function laske(tapahtuma) { JOULULASKURI.laske(tapahtuma); }

function nro(paiva) {
  return (paiva < 10 ? '0' : '') + paiva;
}

/* ⚠️ LASKURI EI LUE EIKÄ KIRJOITA LAITTEELLE MITÄÄN (P12, Marko
   30.11.2026 klo 10.12). Aiempi versio tallensi päivämäärän, jotta sama
   laite laskettaisiin kerran päivässä. Se oli tarkempi mittaus, mutta
   mittausta varten laitteelle tallennettu tieto voidaan katsoa
   «evästeen kaltaiseksi tekniikaksi» (SVPL 205 §) — ja kalenterin oma
   edistyminen on välttämätöntä, mittaus ei ole.

   ⚠️ Laskuri ei myöskään katso kalenterin omaa edistymistä päättääkseen,
   lähetetäänkö tapahtuma: silloin mittaus lukisi laitteelta välillisesti.

   Hinta on kirjattava ääneen: luvut ovat isompia kuin kävijämäärä,
   koska sama laite näkyy joka latauksella. Käyrän MUOTO säilyy, ja se
   on mittauksen tarkoitus. ⛔ Suostumusvalintaa ei tehdä: lapsen
   ensimmäinen näkymä ei ole evästekysymys. */

/* ---------------------------------------------------------- aika
   ⚠️ Paivasaanto asuu `paivat.js`:ssa, koska varityskuvasivu kysyy
   samaa. Nama kolme ovat kaareita: nimet pysyvat, jotta kalenterin
   oma koodi ja sen kavelija lukevat kuten ennenkin. */
function kaikkiAuki() { return JOULUPAIVA.kaikkiAuki(); }
function nyt() { return JOULUPAIVA.nyt(); }

/* Monesko joulukuuta tanaan on; 0 muina kuukausina. ⚠️ Yksi lahde:
   sama lauseke oli kirjoitettuna kahteen paikkaan, ja kolmas kopio oli
   juuri syntymassa. `nyt()` tottelee `?paiva=N`:aa, joten tama on myos
   testattavissa ilman kellon siirtamista. */
function joulukuunPaiva() { return JOULUPAIVA.joulukuunPaiva(); }

/* ⚠️ Kalenterissa luukku on auki myos silloin, kun se on KERRAN
   avattu (`tila.avatut`) — varityskuvasivu ei tunne sita muistia,
   koska se ei lue laitetta. Siksi vain kellon osa on jaettu. */
function avautunut(paiva) {
  if (kaikkiAuki()) return true;
  /* Saanto on `jaettu.js`:ssa: kuvakirja (P10) kysyy samaa. */
  return JOULUJAETTU.avautunut(paiva, tila.avatut);
}
function koettu(paiva) { return tila.koetut.indexOf(paiva) >= 0; }

/* Tehtaan vaihe seuraa EDISTYMISTÄ, ei kelloa: kuva vaihtuu vasta
   tarinallisen käänteen jälkeen. Ja koska ehto on «onko luukku koettu»,
   vanhan luukun avaaminen uudelleen ei voi palauttaa tehdasta synkemmäksi. */
function vaihe() {
  var paras = T.vaiheet[0];
  T.vaiheet.forEach(function (v) {
    if ((v.alkaen <= 1 || koettu(v.alkaen - 1)) && v.nro > paras.nro) paras = v;
  });
  return paras;
}

/* ---------------------------------------------------------- paikkamerkit
   ⚠️ SAANNOT OVAT `jaettu.js`:SSA (21.12.2026), koska kuvakirja (P10)
   kertoo saman tarinan samalla lapsen toiveella. Nama ovat kaareita:
   nimet pysyvat, jotta kalenterin oma koodi ja kavelija lukevat kuten
   ennenkin. ⛔ Ala kirjoita saantoa takaisin tanne. */
function luettelo(arvot) { return JOULUJAETTU.luettelo(arvot); }
function isoAlku(s) { return JOULUJAETTU.isoAlku(s); }
function toivepizzaTeksti(iso) { return JOULUJAETTU.toive(tila.toive, iso); }
function korvaaPaikkamerkit(html) {
  return JOULUJAETTU.korvaa(html, tila.toive, tila.lauseke);
}

/* ⚠️ KOHDISTUSTEN AIKATAULU ON YKSI LUKU, JOTA MYOS KOE LUKEE.
   Muutoshetken jalkeen kuittaus kohdistetaan monta kertaa, koska oikea
   hetki riippuu kuvan koosta ja koneen nopeudesta. Itsetesti mittasi
   tulosta 1200 ms:n kohdalla eli KESKEN aikataulun, ja kun luukun 2
   teksti piteni (P35), vaite alkoi valahdella: sama koodi oli valilla
   vihrea ja valilla punainen 805 px:lla. Koe odottaa nyt viimeisen
   kohdistuksen yli, ja se lukee ajan taalta. */
var KOHDISTUKSET = [0, 120, 320, 700, 1300];

/* ---------------------------------------------------------- lauta */
var kehys  = document.getElementById('kehys');
var tausta = document.getElementById('tausta');
var lista  = document.getElementById('lista');
var tilarivi = document.getElementById('tila');
var arkki  = document.getElementById('arkki');
var sisus  = document.getElementById('arkkiSisus');
var lyhty  = document.getElementById('lyhty');
var valikko = document.getElementById('valikko');

/* ---------------------------------------------------------- valikko
   ⚠️ AIKUISEN PAIKKA. Lapsen näkymässä ei ole linkkejä eikä mainoksia —
   kauppa, tietosuoja ja alusta aloittaminen ovat kaikki täällä. Valikko ei
   kysy mitään lapselta eikä muuta mitään ennen vahvistusta. */
function avaaValikko() {
  if (!valikko) return;
  if (valikko.showModal) valikko.showModal();
  else valikko.setAttribute('open', '');
}
function suljeValikko() {
  if (!valikko) return;
  if (valikko.close) valikko.close();
  else valikko.removeAttribute('open');
}

function kytkeValikko() {
  // ⚠️ LYHTY ON NAPPI (E1, 30.11.2026). Erillinen ☰ poistettiin: kaksi
  //    ovea samaan valikkoon teki lyhdystä pelkän koristeen.
  if (!lyhty || !valikko) return;
  /* ⚠️ SYKE ON KUTSU, EI KORISTE (P16 kohta 3). Lyhty on ainoa ovi
     valikkoon, eikä mikään teksti kerro siitä — joten se kutsuu itse,
     kunnes valikko on avattu kerran tällä laitteella. */
  if (!tila.opastus.valikko) lyhty.classList.add('lyhty--kutsuu');
  lyhty.addEventListener('click', function () {
    lyhty.classList.remove('lyhty--kutsuu');
    merkitseOpastus('valikko');
    avaaValikko();
  });

  /* Lapsen kohdat valikon yläosaan. Rakennetaan koodissa, koska kohta
     näytetään vain kun siitä on hyötyä: marraskuussa ei ole luukkua
     jota etsiä. */
  var lapsi = document.getElementById('valikkoLapsi');
  if (lapsi && !mikaanEiAuennut()) {
    var v = document.createElement('button');
    v.type = 'button';
    v.className = 'valikko__lapsinappi';
    v.textContent = 'Missä tämän päivän luukku on?';
    v.addEventListener('click', function () {
      // ⚠️ Valikko kiinni ENSIN: luukku sykkii kuvassa, jota valikko peittää.
      suljeValikko();
      setTimeout(naytaVihje, 90);
    });
    lapsi.appendChild(v);
    /* «Lue tarina» -kuvakirja (P10, E1). ⚠️ LINKKI, EI NAPPI: kirja on oma
       sivunsa (Marko 21.12.2026: «ihan omansa selattava kirja»), ja
       paluulinkki tuo takaisin. Sama välilehti kuin värityskuvilla.
       Vain kun jokin luukku on auennut: tyhjä kirja ei palvele ketään. */
    var kirja = document.createElement('a');
    kirja.className = 'valikko__lapsinappi';
    kirja.href = 'kirja.html';
    kirja.textContent = 'Lue tarina';
    lapsi.appendChild(kirja);
  }

  /* P17.4 · JOULUN VIIMEINEN TILAUSPÄIVÄ. ⚠️ Rivi katoaa 15.12.: lupaus
     joka ei enää pidä paikkaansa on pahempi kuin ei lupausta. Ehto
     luetaan samasta `nyt()`-funktiosta kuin luukkujen aukeaminen, joten
     `?paiva=` testaa myös tämän. */
  kytkeTilausrivi();

  /* P17.3 · JAA KALENTERI. Web Share avaa puhelimen oman jakovalikon;
     jos sitä ei ole, linkki kopioidaan leikepöydälle. ⚠️ Kumpikaan ei
     tallenna laitteelle mitään eikä kerro meille kenellekään jaettiin. */
  var jaa = document.getElementById('jaaNappi');
  var jaaViesti = document.getElementById('jaaViesti');
  if (jaa) {
    jaa.addEventListener('click', function () {
      var osoite = 'https://pizzalove.fi/joulu/';
      var tiedot = { title: 'Joulupizzan salaisuus', url: osoite };
      if (navigator.share) {
        navigator.share(tiedot).catch(function () {});
        return;
      }
      var kerro = function (teksti) {
        if (!jaaViesti) return;
        jaaViesti.textContent = teksti;
        setTimeout(function () { jaaViesti.textContent = ''; }, 2600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(osoite)
          .then(function () { kerro('Linkki kopioitu'); })
          .catch(function () { kerro(osoite); });
      } else {
        // Vanha selain: näytetään osoite, jotta sen voi kopioida käsin.
        kerro(osoite);
      }
    });
  }

  var alusta = document.getElementById('alustaNappi');
  var vahvistus = document.getElementById('alustaVahvistus');
  var kylla = document.getElementById('alustaKylla');
  var ei = document.getElementById('alustaEi');
  if (!alusta || !vahvistus) return;
  alusta.addEventListener('click', function () {
    vahvistus.hidden = false;
    alusta.hidden = true;
    if (kylla) kylla.focus();
  });
  if (ei) ei.addEventListener('click', function () {
    vahvistus.hidden = true;
    alusta.hidden = false;
    alusta.focus();
  });
  if (kylla) kylla.addEventListener('click', function () {
    tyhjennaKaikki();
    if (valikko.close) valikko.close();
    location.reload();
  });
}

/* ⚠️ POISTAA VAIN TÄMÄN KALENTERIN AVAIMET. Sama etuliite kuin `talleta`lla,
   joten mikään muu sivuston tallenne ei ole vaarassa. */
function tyhjennaKaikki() {
  if (KOE) return;
  tila.opastus = {};
  try {
    var poistettavat = [];
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (k && k.indexOf(AVAIN) === 0) poistettavat.push(k);
    }
    poistettavat.forEach(function (k) { localStorage.removeItem(k); });
  } catch (e) {}
}

function paikka(paiva) {
  return T.paikat.filter(function (p) { return p.paiva === paiva; })[0];
}
function luukkuData(paiva) {
  return T.luukut.filter(function (l) { return l.paiva === paiva; })[0];
}

function piirraLauta() {
  var v = vaihe();
  var uusi = 'kuvat/' + v.kuva;
  if (tausta.getAttribute('src') !== uusi) {
    tausta.setAttribute('src', uusi);
    tausta.classList.add('vaihtuu');
    setTimeout(function () { tausta.classList.remove('vaihtuu'); }, 950);
  }
  tausta.alt = 'Pizzatehdas: ' + v.nimi;

  /* P19.1 · yläpalkin tausta on sama kuva sumeana. Asetetaan tässä, jotta
     se vaihtuu vaiheen mukana itsestään eikä jää jälkeen kuvituksesta.
     ⚠️ YKSI LÄHDE: muuttuja, ei kahta elementtiä. P21 kohta 3 lisäsi sivun
     oman taustan (`body::after`), ja jos kuva asetettaisiin molempiin
     erikseen, toinen jäisi jälkeen heti ensimmäisessä muutoksessa. */
  document.documentElement.style.setProperty('--vaihekuva', 'url("' + uusi + '")');

  Array.prototype.slice.call(kehys.querySelectorAll('.luukku'))
    .forEach(function (e) { e.remove(); });

  var tanaan = joulukuunPaiva();
  T.paikat.forEach(function (p) {
    var nappi = document.createElement('button');
    nappi.className = 'luukku';
    var nroSolmu = document.createElement('span');
    nroSolmu.className = 'luukku__nro';
    nroSolmu.textContent = p.paiva;
    nappi.appendChild(nroSolmu);
    nappi.style.left = (p.x * 100) + '%';
    nappi.style.top  = (p.y * 100) + '%';
    var auki = avautunut(p.paiva);
    nappi.setAttribute('aria-label', luukunNimi(p.paiva, auki));
    nappi.setAttribute('data-paiva', p.paiva);
    if (!auki) {
      nappi.classList.add('luukku--lukossa');
      nappi.disabled = true;
    } else {
      if (koettu(p.paiva)) nappi.classList.add('luukku--koettu');
      /* ⚠️ AVATTU, EI KOETTU (P16 kohta 4). Syke on kutsu etsimään; kun
         lapsi on löytänyt luukun, kutsua ei enää tarvita — vaikka hän
         sulkisi sen kesken. Viive on CSS:ssä: ensimmäiset sekunnit ei
         mitään, jotta lapsi ehtii etsiä itse. */
      if (p.paiva === tanaan && tila.avatut.indexOf(p.paiva) < 0) {
        nappi.classList.add('luukku--tanaan');
      }
      nappi.addEventListener('click', function () { avaaLuukku(p.paiva); });
    }
    kehys.appendChild(nappi);
  });

  piirraLista();
  paivitaLyhty();
  piirraTilarivi();
}

/* «Missä tämän päivän luukku on?» — luukut ovat tarkoituksella pieniä,
   joten etsimisestä on päästävä myös eteenpäin. */
function naytaVihje() {
  var tanaan = joulukuunPaiva();
  var kohde = null;
  T.paikat.forEach(function (p) {
    if (!avautunut(p.paiva)) return;
    if (p.paiva === tanaan || (kohde === null && !koettu(p.paiva))) kohde = p.paiva;
  });
  if (kohde === null) { kohde = 1; }
  var nappi = kehys.querySelector('.luukku[data-paiva="' + kohde + '"]');
  if (!nappi) return;
  nappi.classList.remove('luukku--vihje');
  void nappi.offsetWidth;            // pakota animaatio alkamaan alusta
  nappi.classList.add('luukku--vihje');
  nappi.scrollIntoView({ block: 'nearest' });
  setTimeout(function () { nappi.classList.remove('luukku--vihje'); }, 3600);
}

function luukunNimi(paiva, auki) {
  var l = luukkuData(paiva);
  if (!auki) return paiva + '. joulukuuta — aukeaa vasta omana päivänään';
  return paiva + '. joulukuuta — ' + l.otsikko + (koettu(paiva) ? ' (koettu)' : '');
}

/* Kuvasta etsiminen on leikkiä. Se ei saa olla ainoa tie sisään. */
function piirraLista() {
  lista.innerHTML = '';
  var ohje = document.createElement('p');
  ohje.className = 'lista__ohje';
  ohje.textContent = 'Luukut ovat piilossa kuvassa. Tästä pääset myös suoraan.';
  lista.appendChild(ohje);
  T.paikat.forEach(function (p) {
    var n = document.createElement('button');
    n.className = 'lista__nappi';
    n.textContent = p.paiva;
    var auki = avautunut(p.paiva);
    n.setAttribute('aria-label', luukunNimi(p.paiva, auki));
    if (!auki) { n.disabled = true; }
    else {
      if (koettu(p.paiva)) n.classList.add('lista__nappi--koettu');
      n.addEventListener('click', function () { avaaLuukku(p.paiva); });
    }
    lista.appendChild(n);
  });
}

/* 24 porrasta, ei numeroa eikä pisteitä.
   ⚠️ ENSIMMÄINEN LUUKKU SYTYTTÄÄ LYHDYN, eikä himmeästi: tasajaolla
   luukku 1 antoi arvon 0,04 eikä eroa nähnyt. Siksi sytytys on 0,4 ja
   loput 23 luukkua jakavat jäljellä olevan 0,6. */
function paivitaLyhty() {
  var n = tila.koetut.length;
  var valo = n === 0 ? 0 : Math.min(1, 0.4 + 0.6 * (n - 1) / 23);
  var ennen = parseFloat(lyhty.style.getPropertyValue('--valo') || '0');
  lyhty.style.setProperty('--valo', String(valo));
  /* P146: luukussa 24 Basson lyhty sammuu, koska valo on nyt kuusessa. */
  var sammunut = tila.koetut.indexOf(24) >= 0;
  lyhty.classList.toggle('lyhty--sammunut', sammunut);
  if (sammunut) return;
  if (valo > ennen + 0.001) {
    lyhty.classList.add('lyhty--valahtaa');
    setTimeout(function () { lyhty.classList.remove('lyhty--valahtaa'); }, 900);
  }
}

/* ⚠️ TILARIVI ON NYT KEHITTÄJÄN, EI LAPSEN. Lapsen näkymässä on kuva ja yksi
   nappi; «7 luukkua odottaa sinua» oli tekstiä kuvan edessä. Rivi näkyy vain,
   kun kehittäjätilan parametri on käytössä. */
function piirraTilarivi() {
  var n = nyt();
  if (kaikkiAuki()) { tilarivi.textContent = 'Kehittäjätila: kaikki luukut auki.'; return; }
  if (par.get('paiva')) {
    tilarivi.textContent = 'Kehittäjätila: ' + n.getDate() + '. joulukuuta.';
    return;
  }
  tilarivi.textContent = '';
}

/* ---------------------------------------------------------- arkki */
var nyky = null;   // { luukku, kohta }

/* ⚠️ ÄÄNIKYTKIN NÄKYY VAIN SILLÄ LUUKULLA, JOLLA ON ÄÄNITYS.
   📐 Mitattu 1.12.2026 luukulla 5: nappi oli joka luukussa, ja sen
   painaminen piilotti tarinan (näkyvissä 1 -> 0) ja haki 404:n. Lapsi
   siis menetti tekstin saamatta tilalle ääntä. P11 päätti tämän jo
   («nappi piilossa, jos tiedostoa ei ole»), mutta `NorsuAani.onko` jäi
   kutsumatta yhdestäkään paikasta.

   null = ei vielä tiedossa. Silloin näytetään TEKSTI eikä kytkimiä:
   väärä oletus kumpaankin suuntaan vilahtaa ruudulla, ja tyhjä ruutu on
   niistä se pahempi. */
var aaniKaytossa = null;

function avaaLuukku(paiva) {
  var l = luukkuData(paiva);
  if (!l || !avautunut(paiva)) return;
  if (tila.avatut.indexOf(paiva) < 0) {
    tila.avatut.push(paiva);
    talleta('-avatut', tila.avatut);
  }
  // P12: joka avauksesta. Ehto `jos ei ole vielä avattu` olisi laitteen
  // muistin lukemista mittausta varten.
  laske('luukku-' + nro(paiva));
  nyky = { luukku: l, kohta: 0 };
  sisus.innerHTML = '';
  kertojaKatkaise(true);
  ruudutLopeta();
  /* ⚠️ MUISTI LUETAAN ENNEN `jatka()`A. Ruutujen syntyminen kirjoittaa
     muistiin sen ruudun jossa ollaan, joten luku vasta jälkikäteen
     palauttaisi aina uusimman ruudun — eli tuore luukku avautuisi
     tehtävästä eikä alusta. */
  var muistettu = ruututila() ? muistettuRuutu(paiva) : 0;
  if (ruututila()) ruudutAlusta(l).appendChild(otsikkoOsa(l));
  else sisus.appendChild(otsikkoOsa(l));
  aaniKaytossa = null;
  paivitaSaatimet();
  kysyAani(l.paiva);
  if (!arkki.open) arkki.showModal();
  jatka();
  /* Muisti (P60 kohta 6): kesken jäänyt luukku avautuu siihen ruutuun
     johon lapsi jäi. `jatka()` on ehtinyt rakentaa ruudut tähän asti,
     joten muistettu numero on jo auki — tai rajautuu auki olevaan. */
  if (ruudut) ruutuSiirry(muistettu, true);
  sisus.focus();
}

/* ⚠️ KUVISSA EI OLE TEKSTIA — SE ON KUVABRIEFIN SAANTO (E6). Kuvassa
   nakyva teksti kirjoitetaan kuvan PAALLE koodilla, jotta se kaantyy
   tarinan mukana. Ilman tata jokainen kieli vaatisi uuden kuvituksen,
   ja se on kaannoksen kallein yksittainen asia.

   ⚠️ PAIKKA LASKETAAN KUVAN PIIRTOALUEESTA, EI ELEMENTISTA. Paivakuva on
   rajattu (`object-fit: cover`, `object-position: center 28%`) ja
   `--koko`-tilassa `contain`, joten elementin prosentit osoittaisivat
   eri kohtaan kuin kuvan omat. Nama kaksi eroavat tassa yli sadalla
   pikselilla. */
function kuvanAla(kuva) {
  var r = kuva.getBoundingClientRect();
  var lw = kuva.naturalWidth, lh = kuva.naturalHeight;
  if (!lw || !lh) return null;
  var tyyli = getComputedStyle(kuva);
  var sovitus = tyyli.objectFit || 'fill';
  var k = sovitus === 'contain'
    ? Math.min(r.width / lw, r.height / lh)
    : Math.max(r.width / lw, r.height / lh);
  var pw = lw * k, ph = lh * k;
  // object-position, esim. «50% 28%»
  var osat = (tyyli.objectPosition || '50% 50%').split(/\s+/);
  var px = parseFloat(osat[0]) / 100, py = parseFloat(osat[1] || osat[0]) / 100;
  if (isNaN(px)) px = 0.5;
  if (isNaN(py)) py = 0.5;
  return {
    x: (r.width - pw) * px, y: (r.height - ph) * py,
    leveys: pw, korkeus: ph
  };
}

function lisaaKyltti(kaari, kuva, kyltti) {
  kaari.classList.add('kuvakaari');
  var laatikko = document.createElement('div');
  laatikko.className = 'kyltti';
  // ⚠️ `aria-hidden`: sama teksti on tarinassa heti alla, eika
  //    ruudunlukijan kuulu lukea sita kahdesti.
  laatikko.setAttribute('aria-hidden', 'true');
  kyltti.rivit.forEach(function (rivi) {
    var r = document.createElement('span');
    r.className = 'kyltti__rivi kyltti__rivi--' + (rivi.tyyli || 'painettu');
    r.textContent = rivi.teksti;
    laatikko.appendChild(r);
  });
  kaari.appendChild(laatikko);

  /* ⚠️ KYLTTI KUULUU VAIN ALKUPERÄISEEN PÄIVÄKUVAAN (P39, 1.12.2026).
     Teksti on maalattu siihen kuvaan. Luukun 2 lähikuvassa kylttiä ei ole,
     mutta laatikko jäi sen päälle — eli lupasi tekstiä kohdassa, jossa ei
     ole mitään. ⛔ Ei `jos paiva === 2`: side on KUVAAN eikä luukkuun, ja
     sama osuisi jokaiseen tulevaan kylttiluukkuun, jolla on `kuvaJalkeen`.
     Tunnistus `src`:stä eikä lipusta, jotta se pitää riippumatta siitä,
     kuka kuvan vaihtaa. */
  var alkuperainen = kuva.getAttribute('src');
  function tarkistaKuva() {
    laatikko.classList.toggle('kyltti--pois',
      kuva.getAttribute('src') !== alkuperainen);
  }
  kuva.addEventListener('load', tarkistaKuva);
  kuva.addEventListener('error', tarkistaKuva);

  function aseta() {
    var a = kuvanAla(kuva);
    if (!a) { laatikko.style.visibility = 'hidden'; return; }
    var v = kyltti.ala;
    laatikko.style.visibility = '';
    laatikko.style.left   = (a.x + v[0] * a.leveys) + 'px';
    laatikko.style.top    = (a.y + v[1] * a.korkeus) + 'px';
    laatikko.style.width  = ((v[2] - v[0]) * a.leveys) + 'px';
    laatikko.style.height = ((v[3] - v[1]) * a.korkeus) + 'px';
    /* ⚠️ KYLTTI EI OLE KUVASSA SUORASSA, JOTEN TEKSTIKAAN EI SAA OLLA.
       Marko 1.12.2026: «kyltin teksti saisi olla vähän vinossa, jotta se
       menisi perspektiiviin paremmin». 📐 Mitattu luukun 2 kuvasta: paneelin
       ylä- ja alareuna nousevat oikealle noin 7°. Kulma tulee datasta eikä
       tyylitiedostosta, koska se on KUVAN ominaisuus kuten `ala` — toisen
       luukun kyltti on toisessa kulmassa. */
    laatikko.style.transform = kyltti.kallistus
      ? 'rotate(' + kyltti.kallistus + 'deg)' : '';
    // Itsetesti lukee kulman tasta: `transform`in matriisista se pitaisi
    // purkaa takaisin asteiksi, ja purku on oma virhelahteensa.
    laatikko.dataset.kallistus = kyltti.kallistus || 0;
    /* Kirjasinkoko seuraa kylttia, jottei teksti valu reunojen yli.
       📐 `/9` oli 1.12.2026 kaksi pikselia liian suuri kolmelle riville
       (77 px / 75 px), ja itsetesti sanoi sen heti. `/10` on yha 30 %
       suurempi kuin alkuperainen `/13`. */
    laatikko.style.fontSize = Math.max(7, (v[2] - v[0]) * a.leveys / 10) + 'px';
  }
  if (kuva.complete) aseta();
  kuva.addEventListener('load', aseta);
  // Kuva vaihtaa kokoa napautuksesta (`--koko`) ja ruudun kaantyessa.
  if (window.ResizeObserver) new ResizeObserver(aseta).observe(kuva);
  else window.addEventListener('resize', aseta);
}

function otsikkoOsa(l) {
  var kaari = document.createElement('div');

  var kuva = document.createElement('img');
  kuva.className = 'paivakuva';
  kuva.alt = l.otsikko;
  if (l.kuva) {
    kuva.src = 'kuvat/' + l.kuva;
  } else {
    // Oma päiväkuva puuttuu: rajaus vaihekuvasta luukun kohdalta.
    var p = paikka(l.paiva);
    kuva.src = 'kuvat/' + vaihe().kuva;
    kuva.classList.add('paivakuva--rajaus');
    kuva.style.objectPosition = (p.x * 100) + '% ' + (p.y * 100) + '%';
    kuva.alt = l.otsikko + ' (kuva tulee myöhemmin)';
  }
  kuva.id = 'paivakuva';
  kuva.setAttribute('role', 'button');
  kuva.setAttribute('tabindex', '0');
  kuva.title = 'Napauta: näytä koko kuva';
  function vaihdaKoko() {
    var koko = kuva.classList.toggle('paivakuva--koko');
    kuva.title = koko ? 'Napauta: pienennä kuva' : 'Napauta: näytä koko kuva';
  }
  kuva.addEventListener('click', vaihdaKoko);
  kuva.addEventListener('keydown', function (ev) {
    if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); vaihdaKoko(); }
  });
  kaari.appendChild(kuva);
  if (l.kyltti) lisaaKyltti(kaari, kuva, l.kyltti);

  var s = document.createElement('div');
  s.className = 'sisus';
  // P25: osan nimi (OSA I – ...) on suunnittelumerkintä, ei näy lapselle.
  /* ⚠️ LUUKUN TUNNISTE ON OSA OTSIKKOA, EI OMA LAPPUNSA (P55, Marko
     4.12.2026). Tässä oli oranssi pylpyrä «4. joulukuuta» (.paivamerkki):
     päivämäärä kertoo milloin luukku aukeaa, eikä se ole se mitä lapsi
     luukusta etsii. Nyt otsikko on «Luukku 4: Pizzamiljonääri» — sama
     muoto kuin värityskuvien alarivissä. Päivämäärä jää kalenterin
     luukkulistaan ja aria-labeliin, joissa se vastaa kysymykseen «milloin».
     ⛔ Ei taustalaatikkoa.
     ⚠️ TUNNISTE ON OMA SPANINSA KAHDESTA SYYSTÄ. Ensimmäinen on väri:
     arkki on kerma (#FFFDF8), ja P55:n kulta #FFC53D on sillä kontrastina
     1,55:1, kun pienen tekstin raja on 4,5:1. Tunniste käyttää siksi saman
     sävyn tummaa kultaa (--kulta-tumma, 5,77:1) ja nimi pitää oman
     --musta-värinsä. Toinen on rivitys: pelkkä nimi on puhelimella
     1–2 riviä, ja mitattuna yhdistäminen maksaa rivin vain keskipitkissä
     otsikoissa — pisimmillä (luukut 18 ja 24) ei mitään. */
  var h = document.createElement('h2');
  h.className = 'otsikko';
  h.id = 'arkkiOtsikko';
  var tunnus = document.createElement('span');
  tunnus.className = 'luukkutunnus';
  tunnus.textContent = 'Luukku ' + l.paiva + ':';
  h.appendChild(tunnus);
  h.appendChild(document.createTextNode(' ' + l.otsikko));
  /* ⚠️ KYTKIMET KUULUVAT YLÄPALKKIIN, EIVÄT TARINAN SEKAAN (Marko 1.12.2026).
     Otsikon alla oikeassa reunassa ne näyttivät sinne vahingossa jääneiltä
     lomakepainikkeilta. Omalla rivillään otsikon yläpuolella ne ovat luukun
     yläpalkkia — ja otsikko saa oman tilansa. ⛔ Ei kuvan päälle: kuvan
     alakulmissa on tehtävien kohteita (luukku 2: pahvinpala oikeassa
     alakulmassa). ⚠️ Tässä luki «päivälapun rivillä» P55:een asti; lappu
     poistettiin 4.12.2026, ja palkissa ovat nyt vain kytkimet. */
  /* ⚠️ YKSI RIVI, EI KAKSI (P73, Marko 7.12.2026: «Tässä on minusta nyt
     hukattu tilaa… Voisiko soitin olla kapeampi»). Soitin ja kytkimet
     ovat samassa palkissa: [tauko] [palkki] [aika] [Ääni] [Teksti].
     📐 Mitattu 360 px:n ruudulla ennen muutosta: kaksi 44 px:n riviä ja
     niiden välit, kuvan alareunasta otsikkoon 65 px ÄÄNETTÖMÄNÄ ja noin
     100 px soittimen näkyessä. ⛔ Ei omaa kytkinriviä: rivi joka on
     tyhjä aina kun mitään ei soi, on hukattua tilaa juuri siinä
     kohdassa jossa luukku alkaa. */
  /* ⚠️ RUUTUTILASSA PALKKI EI SYNNY TÄÄLLÄ (ks. `palkkiOsa`): koko
     `otsikkoOsa` menee ruutuun 1, ja palkki kuuluu karusellin kehykseen
     jotta se näkyy joka ruudussa. */
  if (!ruututila()) s.appendChild(palkkiOsa(false));
  s.appendChild(h);
  kaari.appendChild(s);
  return kaari;
}

/* ⚠️ PALKKI ON OMA FUNKTIONSA, KOSKA SE SYNTYY KAHTEEN ERI PAIKKAAN
   (Marko 9.12.2026, puhelimella: «tulee ruutu, jossa kuuluu ääni, mutta ei
   näy kuvaa tai soitinta tai mitään. Pelkkä jatka-nappi.»). Palkki syntyi
   `otsikkoOsa`ssa, ja ruututilassa `otsikkoOsa` menee kokonaan ruutuun 1 —
   eli soitin ja Ääni/Teksti-kytkimet olivat olemassa yhdessä ruudussa
   24:stä. Vieritettävässä näkymässä palkki pysyy tasan siellä missä se on
   aina ollut, otsikon yläpuolella; ruututilassa `ruudutAlusta` tekee sen
   kehykseen, `.rata`n yläpuolelle, jossa se on saman verran otsikon
   yläpuolella mutta ei liiku ruutujen mukana.
   📐 Mitattu 390×844 kuuntelutilassa: Jatko-osio oli 84 px korkea ja
   sisälsi pelkän «Jatka»-napin. Teksti on kuuntelutilassa piilossa, joten
   ilman palkkia osiossa ei ollut yhtään näkyvää asiaa.
   ⚠️ TÄMÄ ON YHÄ SE YKSI PALKKI (P73), EI PALKKI PER RUUTU. Siksi
   `otsikkoOsa` jättää sen pois juuri silloin kun `ruudutAlusta` tekee sen:
   ⛔ kahta palkkia ei saa olla yhtä aikaa, koska kahden eri kappaleen
   pitäminen samassa tahdissa (toisto, aika, kytkimien tila) on juuri se
   vika jota kukaan ei huomaa ruudulta. */
function palkkiOsa(kehys) {
  var palkki = document.createElement('div');
  palkki.className = 'ylapalkki' + (kehys ? ' ylapalkki--kehys' : '');
  palkki.appendChild(soitinOsa());
  palkki.appendChild(saatimetOsa());
  return palkki;
}

/* Putki: tarina → lapsen vuoro → tarina. Yksi vaihe kerrallaan, ja
   jälkiosa näkyy vasta teon jälkeen. */
function jatka() {
  var l = nyky.luukku;
  while (nyky.kohta < l.osat.length) {
    var o = l.osat[nyky.kohta];

    if (o.laji === 'tarina') {
      var lupaus = lisaaTarina(o.html);
      nyky.kohta++;
      /* ⚠️ KUUNTELUTILASSA KERTOJAN OSAT SOIVAT PERÄKKÄIN, EIVÄT
         PÄÄLLEKKÄIN — MUTTA VAIN KERTOJAN OSAT.
         📐 Mitattu 2.12.2026: ensimmäinen korjaukseni odotti JOKAISEN
         osan loppuun, ja `luukku-02-b.m4a` on 97 sekuntia. Lapsi olisi
         kuunnellut puolitoista minuuttia ennen kuin tehtävä edes ilmestyy.
         Tehtävä saa siis tulla heti; kertoja jatkaa sen päällä, ja
         `naytaVuoroKuuntelussa` nostaa tehtävän esiin kun ääni loppuu.
         Odotus koskee vain seuraavaa KERTOJAN osaa (tarina tai koukku),
         jonka ääni muuten katkaisisi edellisen alkuunsa.
         ⛔ Älä poista `oma`-tarkistusta: luukku voi sulkeutua kesken
         raidan, ja silloin `jatka()` kirjoittaisi suljettuun arkkiin. */
      var seuraava = l.osat[nyky.kohta];
      var kertojaJatkaa = seuraava
        && (seuraava.laji === 'tarina' || seuraava.laji === 'koukku');
      if (kuunnellaan() && kertojaJatkaa) {
        var oma = nyky;
        lupaus.then(function () { if (nyky === oma) jatka(); });
        return;
      }
      continue;
    }
    /* ⚠️ KOUKKU ON LUUKUN VIIMEINEN ASIA (P18). Se tulee lyhdyn
       syttymisen ja muutoshetken jälkeen, eikä siinä ole nappia eikä
       vastauskenttää: kysymyksiin ei vastata kalenterissa, vaan ne
       jäävät mieleen huomiseen. */
    if (o.laji === 'koukku') { lisaaKoukku(o.html); nyky.kohta++; continue; }
    lisaaVuoro(o);
    return;
  }
  paata();
}

/* Tarina ja lapsen vuoro menevät SAMAAN säiliöön siinä järjestyksessä
   kuin ne tapahtuvat. ⚠️ Jos vuoro lisätään #arkkiSisus-tasolle ja tarina
   sen sisällä olevaan .sisus-lohkoon, kaikki paneelit valuvat tarinan
   perään — ja juuri sitä lukujärjestystä tässä korjattiin. */
function virta() {
  /* ⚠️ RUUTUTILASSA ENSIMMÄISEN RUUDUN SISÄLLÄ ON `otsikkoOsa`n oma
     `.sisus` (kuva, kytkimet, otsikko), ja tarinan on mentävä SEN
     sisään — ei sen perään. Perään lisättynä teksti jäi ruudun
     alareunan alapuolelle, koska kuvakaari täyttää koko ruudun.
     Muissa ruuduissa `.sisus`ia ei ole, ja sisältö menee ruudun omaan
     säiliöön. Sama kuvio kuin vieritettävässä näkymässä. */
  if (ruudut) {
    var r = ruutuNykyinen();
    return r ? (r.querySelector('.sisus') || r) : null;
  }
  return sisus.querySelector('.sisus') || sisus;
}

/* ======================================================= P60 · LUUKKU RUUDUIKSI
   Marko 4.12.2026 klo 12.57: «luukun osat ovat kuin välilehtiä tai
   karusellin kuvia, joiden välillä voi pyyhkäistä myös takaisin edelliseen
   vaiheeseen; jokainen kuva ja tehtävä mahtuu yhteen ruutuun, koska nyt
   osa tehtävistä ei mahdu vieritettävään luukkunäkymään.»

   ⚠️ TÄMÄ ON ESIKATSELU (P60 kohta 9). Vieritettävä näkymä on yhä oletus,
   ja ruututila kytketään osoitteesta `?ruudut=1` (pois `?ruudut=0`).
   Valinta muistetaan laitteelle, jotta puhelimella voi käydä koko
   kalenterin läpi ilman parametria joka linkissä.

   ⚠️ RUUTU EI OLE SAMA ASIA KUIN TARINAN OSA. Osat ovat tarina · vuoro ·
   tarina · koukku; ruudut alku · tehtävä · jälkeen · koukku · värityskuva.
   Peräkkäiset tarinaosat jäävät samaan ruutuun, ja luukun loppu
   (lisätehtäväkortti, värityskuva) saa omat ruutunsa vaikka ei ole
   `osat`-listassa lainkaan. Suunnitelma lasketaan siis erikseen, ja osa 2
   vertaa sitä SYNTYNEISIIN ruutuihin: jos ne eroavat, pisterivi lupaa eri
   määrän vaiheita kuin luukku antaa — ja se on juuri se vika, jota
   kukaan ei huomaisi ruudulta.

   ⚠️ SISÄLTÖ MENEE AINA UUSIMPAAN RUUTUUN, EI NÄKYVÄÄN. Lapsi saa
   pyyhkäistä taaksepäin kesken luukun (kohta 2), eikä tarinan seuraava
   osa silloin saa pudota siihen ruutuun jota hän katsoo. `virta()`
   palauttaa siksi uusimman ruudun, ja siirto tehdään vain jos lapsi oli
   sen ruudussa. */
var ruudut = null;      // { rata, pisterivi, lista, nyt, auki, suunnitelma }

function ruututila() {
  try {
    var p = new URLSearchParams(location.search).get('ruudut');
    if (p === '1' || p === '0') {
      localStorage.setItem('joulu-ruudut', p);
      return p === '1';
    }
    return localStorage.getItem('joulu-ruudut') === '1';
  } catch (x) { return false; }
}

/* ================================================== P72 · NELJA OSIOTA
   Marko 7.12.2026 klo 7.16-7.46, luukun 5 iPhone-testin jalkeen: «en nae
   taytteita enka pizzoja kaikkia… toteutus ei nyt ole kovin tyylikas».
   Juurisyy oli P60 kohta 3 («kaikki mahtuu yhteen ruutuun»), ja P72
   kumoaa sen: osiot ovat (1) Alku (2) Tehtava (3) Jatko (4) Varityskuva,
   jokainen vierittyy pystysuunnassa normaalisti, eika sisakkaisia
   vieritysalueita ole.

   ⚠️ KOUKKU EI OLE OMA OSIONSA (Marko 7.27: «eiko se koukku ole sen
   jatkon loppuosa?»). Sama koskee lisatehtavaa ja luukun 24 loppukorttia:
   ne ovat Jatko-osion loppua.

   📐 OSIOINTI LASKETAAN DATASTA, EIKA NELJA OLE OLETUS. Mitattu
   7.12.2026 `tarina.js`:sta: 22 luukkua 24:sta on
   `tarina · vuoro · tarina [· koukku]`, eli tasan nelja osiota — mutta
   luukuissa 2 ja 24 on KAKSI vuoroa (2: `a · vuoro · b · vuoro · c ·
   koukku`). Siksi raja ei ole «ensimmainen tehtava» vaan VIIMEINEN:
   tehtavien valinen tarinaosa jaa Tehtava-osioon, ja Jatko alkaa vasta
   viimeisen tehtavan jalkeen. Nain luukun 2 osa c on Jatkossa niin kuin
   paatos sanoo, eivatka osiot mene epajarjestykseen.
   ⛔ Ala tee luukulle 2 viidetta osiota: paatos sanoo nelja. */
function viimeinenVuoro(l) {
  var v = -1;
  (l.osat || []).forEach(function (o, i) { if (o.laji === 'vuoro') v = i; });
  return v;
}

function ensimmainenVuoro(l) {
  var v = -1;
  (l.osat || []).forEach(function (o, i) {
    if (v < 0 && o.laji === 'vuoro') v = i;
  });
  return v;
}

/* Mihin osioon kohdassa `kohta` oleva tarinaosa kuuluu? */
function tarinanOsio(l, kohta) {
  var eka = ensimmainenVuoro(l), vika = viimeinenVuoro(l);
  if (eka < 0 || kohta < eka) return 'alku';
  if (kohta < vika) return 'tehtava';
  return 'jatko';
}

/* Mitka osiot tassa luukussa on? Lasketaan datasta, ei DOMista. */
function ruutusuunnitelma(l) {
  var tehtava = false, jatko = false, lisa = null, edellinen = null;
  var vika = viimeinenVuoro(l);
  (l.osat || []).forEach(function (o, i) {
    if (o.laji === 'vuoro') {
      tehtava = true;
      if (o.lisatehtava) lisa = o.lisatehtava;
    } else if (o.laji === 'koukku') {
      jatko = true;
    } else if (o.laji === 'tarina' && i > vika && vika >= 0) {
      jatko = true;
    }
    edellinen = o.laji;
  });
  // Luukun loppu: nämä syntyvät `paata()`ssa eivätkä ole `osat`-listassa.
  if (l.paiva === 24) jatko = true;
  // Sama ehto kuin `lisatehtavanTarjous`issa: tehtävää jota ei ole ei
  // luvata pisterivillä.
  if (lisa && window.TEHTAVAT && window.TEHTAVAT[lisa.laji]) jatko = true;
  var lista = ['alku'];
  if (tehtava) lista.push('tehtava');
  if (jatko) lista.push('jatko');
  lista.push('varitys');
  return lista;
}

function ruudutAlusta(l) {
  arkki.classList.add('arkki--ruudut');
  ruudut = { rata: null, pisterivi: null, lista: [], nyt: 0, auki: 0,
             suunnitelma: ruutusuunnitelma(l), paiva: l.paiva,
             /* P72: osio nimella, jotta koukku ja lisatehtava loytavat
                Jatko-osion eivatka luo uutta. `kohde` on se osio johon
                sisalto juuri nyt kirjoitetaan (ks. `virta`). */
             osiot: {}, kohde: 'alku', lahtoAjastin: null,
             /* P72 kohta 4 + Marko 9.12.2026: tosi silloin kun seuraavan
                osion syntyminen johtuu lapsen omasta napautuksesta (ks.
                `ruutuUusi`). Kuluu kerralla pois. */
             lapsiPainoi: false };

  /* ⚠️ KAKSI ELEMENTTIÄ, EI YHTÄ. `.rata` on ikkuna (leveys 100 %,
     `overflow:hidden`) ja `.raita` on sen sisällä liikkuva nauha, joka
     on ruutujen levyinen. Ensimmäinen versioni siirsi ikkunaa itseään,
     jolloin sen oma leikkausalue liikkui mukana — ruudut olivat oikeilla
     paikoillaan mutta leikkautuivat kokonaan pois, ja ruutu oli tyhjä
     vaikka `getBoundingClientRect` näytti oikeat mitat. */
  var rata = document.createElement('div');
  rata.className = 'rata';
  var raita = document.createElement('div');
  raita.className = 'raita';
  rata.appendChild(raita);
  ruudut.rata = rata;
  ruudut.raita = raita;
  /* Yksi palkki, ja ruututilassa se on kehyksessä eikä ruudussa (ks.
     `palkkiOsa`). ⚠️ KEHYKSEN ALAREUNASSA, RUUTUPISTEIDEN YLÄPUOLELLA
     (P89, Marko 9.12.2026 klo 23.31 iPhonella: palkki oli kuvan
     yläpuolella ja sulkemisen X peitti Teksti-napin). Järjestys on siis
     `rata` → palkki → pisterivi, jolloin kuva on ruudun ylin asia eikä
     mikään ole X:n alla. Koska vieritys on arkin eikä ruudun, palkki
     pysyy paikallaan ruutua vaihtaessa niin kuin ennenkin.
     ⚠️ Tämä on yhä SE YKSI PALKKI (P73), ei palkki per ruutu. */
  sisus.appendChild(rata);

  /* 🔴 PALKKI JA PISTEET SAMAAN KIINNITTYVÄÄN ALAOSAAN. 📐 Mitattu heti
     P89:n ensimmäisessä yrityksessä: pelkkä järjestyksen vaihto (rata →
     palkki → pisterivi) vei palkin taitteen alle, koska `.pisterivi` on
     `position:sticky; bottom:0` ja palkki jäi tavalliseen virtaukseen
     radan perään — palkin alareuna oli 1002 px kun ruutu on 664 px.
     Palkki olisi siis ollut olemassa mutta näkymättä, eli juuri se vika
     josta P73 ja c07f73c syntyivät. ⛔ Älä tee palkista omaa
     `sticky bottom:0` -elementtiään: kaksi samaan reunaan kiinnittyvää
     menisi päällekkäin. */
  var alaosa = document.createElement('div');
  alaosa.className = 'kehysala';
  alaosa.appendChild(palkkiOsa(true));

  var rivi = document.createElement('nav');
  rivi.className = 'pisterivi';
  rivi.setAttribute('aria-label', 'Luukun vaiheet');
  ruudut.pisterivi = rivi;
  alaosa.appendChild(rivi);
  sisus.appendChild(alaosa);

  /* Nuolet ovat tabletille ja tietokoneelle (kohta 2). Kosketusnäytöllä
     ne vain peittäisivät sisältöä, ja CSS piilottaa ne silloin. */
  ['vasen', 'oikea'].forEach(function (suunta) {
    var n = document.createElement('button');
    n.type = 'button';
    n.className = 'ruutunuoli ruutunuoli--' + suunta;
    n.setAttribute('aria-label', suunta === 'vasen' ? 'Edellinen vaihe' : 'Seuraava vaihe');
    n.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">'
      + '<path d="' + (suunta === 'vasen' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7')
      + '" fill="none" stroke="currentColor" stroke-width="2.4"'
      + ' stroke-linecap="round" stroke-linejoin="round"/></svg>';
    n.addEventListener('click', function () {
      ruutuSiirry(ruudut.nyt + (suunta === 'vasen' ? -1 : 1));
    });
    sisus.appendChild(n);
    ruudut[suunta] = n;
  });

  ruudutPyyhkaisy(rata);
  ruudutNappaimet();
  return ruutuUusi('alku');
}

function ruudutLopeta() {
  arkki.classList.remove('arkki--ruudut');
  if (ruudut && ruudut.lahtoAjastin) clearTimeout(ruudut.lahtoAjastin);
  ruudut = null;
}

/* ⚠️ OSIO HAETAAN NIMELLA, EIKA UUTTA SYNNY JOKA OSASTA (P72 kohta 1).
   Koukku, lisatehtava ja luukun 24 loppukortti ovat Jatko-osion loppua,
   joten ne kutsuvat tata samalla nimella kuin tarinan jalkiosa — ja
   saavat saman osion. ⛔ Ala kutsu `ruutuUusi`ta suoraan: silloin
   pisterivi lupaisi eri maaran vaiheita kuin luukussa on. */
function ruutuOsio(nimi) {
  if (!ruudut) return null;
  if (ruudut.osiot[nimi]) {
    ruudut.kohde = nimi;
    /* ⚠️ «JATKA» ON AINA OSION VIIMEINEN ASIA (P72 kohta 4). Osioon voi
       tulla lisaa sisaltoa sen jalkeen kun nappi on syntynyt: 📐 mitattu
       luukusta 24, jossa Jatko-osio sai loppukortin JA lisatehtavan
       tarjouksen — nappi jai niiden valiin, ja «jatka» tarkoitti
       «ohita». Siirretaan nappi perään, kun kutsujan omat lisaykset on
       tehty. ⛔ Ala tee tata heti: kutsuja lisaa sisaltonsa TAMAN
       kutsun jalkeen, joten siirto olisi liian aikainen. */
    jatkaPeraan(ruudut.osiot[nimi]);
    return ruudut.osiot[nimi].sisus;
  }
  return ruutuUusi(nimi);
}

function jatkaPeraan(osio) {
  if (!osio || !osio.jatka) return;
  setTimeout(function () {
    if (!osio.jatka || !osio.jatka.parentNode) return;
    osio.jatka.parentNode.appendChild(osio.jatka);
  }, 0);
}

/* Uusi ruutu virran päähän. Palauttaa sisältösäiliön, johon tarina ja
   vuorot kirjoitetaan. */
function ruutuUusi(nimi) {
  if (!ruudut) return null;
  var r = document.createElement('section');
  r.className = 'ruutu ruutu--' + nimi;
  r.setAttribute('aria-roledescription', 'vaihe');
  var s = document.createElement('div');
  s.className = 'ruutu__sisus';
  /* 🔴 JATKO-RUUTU EI SAA OLLA TYHJÄ (P89 kohta 5, Marko 9.12.2026 klo
     23.38, luukku 10, iPhone, ruututila, Tekstit pois: «Tästä viimeisestä
     tarinasta puuttuu kuva»). 📐 Mitattu: jatko-ruudussa oli 0 kuvaa.
     Jälkeen-kuva näkyy vain hetken siirtymänä («Katso mitä tapahtui»),
     joten tekstit pois -tilassa ruudussa ei ollut yhtään näkyvää asiaa ja
     jäljelle jäi pelkkä palkki.
     ⚠️ VARAREITTI ON KÄYTÖSSÄ HETI, EI TEOREETTINEN: 📐 mitattu 9.12.2026,
     `kuvaJalkeen` on vain luukuilla 1, 2, 4–10. Luukku 3 ja kaikki luukut
     11–24 ottavat päiväkuvan, joka on kaikilla 24:llä. ⛔ Älä poista
     varareittiä «koska kuvat kyllä tulevat» — ilman sitä joulukuun loput
     luukut näyttäisivät tyhjää ruutua.
     ⛔ Ei omaa id:tä: `#paivakuva` on alku-ruudun kuvalla, ja kahta samaa
     id:tä ei saa olla. Ei myöskään napautettava: suurennus kuuluu
     alku-ruudun kuvaan (P47: ei uutta grafiikkaa, vanhat kuvat). */
  if (nimi === 'jatko' && nyky && nyky.luukku) {
    var jk = document.createElement('img');
    jk.className = 'jatkokuva';
    jk.alt = nyky.luukku.otsikko || '';
    jk.src = 'kuvat/' + (nyky.luukku.kuvaJalkeen || nyky.luukku.kuva);
    s.appendChild(jk);
  }
  r.appendChild(s);
  ruudut.raita.appendChild(r);
  /* `toistot`: taman osion kertojaosat uudelleensoittoa varten — soitin
     tarjoaa ne osan loputtua (Marko 7.12.2026). */
  var osio = { el: r, sisus: s, nimi: nimi, aanet: [], soitettu: false,
               jatka: null, toistot: [] };
  ruudut.lista.push(osio);
  ruudut.osiot[nimi] = osio;
  ruudut.kohde = nimi;
  var i = ruudut.lista.length - 1;
  /* Eteenpäin ei pääse tehtäväruudusta ennen kuin tehtävä on tehty
     (kohta 2) — mutta uusi osio syntyy vasta kun se on ansaittu, joten
     syntyminen ON avaaminen. */
  ruudut.auki = i;
  piirraPisteet();
  /* ⚠️ EI AUTOMAATTISTA SIIRTOA (P72 kohta 4). Tassa luki «siirra vain
     jos lapsi katsoi edellista uusinta ruutua», ja silloin nakyma vaihtui
     lapsen alta: tarinan jalkiosa syntyy heti kun tehtava on tehty.
     Nyt edellinen osio saa **Jatka**-napin, ja lapsi paattaa itse.
     📐 Samalla taman osion aanet jaavat odottamaan (`ruutuSiirry`):
     ilman sita Jatko-osion kertoja alkaisi puhua Tehtava-osion paalla —
     sama vika kuin P70:ssa, mutta eri syysta. */
  /* ⚠️ LAPSEN OMA NAPPI VIE SUORAAN ETEENPÄIN (Marko 9.12.2026: «Yksi
     nappi: vie suoraan eteenpäin»). Tämä EI riko yllä olevaa kieltoa:
     kielletty on AUTOMAATTINEN siirto, jossa «näkymä vaihtui lapsen alta».
     Tässä lapsi juuri painoi tehtävän «Jatka»-nappia, ja siirto on sen
     napin vastaus — ei tapahtuma jota hän ei pyytänyt.
     🔴 ILMAN TÄTÄ LAPSI NÄKI SAMAN KUITTAUKSEN KAHDESTI: tehtävän oma
     «Jatka» kuittasi tuloksen, ja perään ilmestyi toinen «Jatka» joka
     vasta siirsi karusellia. Marko puhelimella: «Tässä tuli pari kertaa
     tuo lähes sama ruutu, että sienet riittivät.»
     ⚠️ ALKU → TEHTÄVÄ JÄÄ NAPIN TAAKSE, EIKÄ SE OLE EPÄJOHDONMUKAISUUS.
     Tehtävä-osio syntyy luukun avautuessa ilman että lapsi painoi mitään,
     joten siihen siirtyminen olisi juuri se automaattinen siirto jonka
     P72 kohta 4 kieltää. Lippu on siksi lapsen napautuksen lippu eikä
     «onko seuraava osio» -lippu.
     📐 Tarkistettu 9.12.2026, että `vuoroValmis` saavutetaan aina
     napautuksesta: tehtävien kuusi suoraa `valmis()`-kutsua
     (`tehtavat.js` 848, 922, 1573, 2251, 2781, 3878) ovat kaikki
     click-käsittelijän sisällä, ja `ohita()` tulee varmistuskortin
     napista.
     ⛔ Älä siirrä tätä `ruutuSiirry`-kutsua sisällön rakentamisen jälkeen
     «varmuuden vuoksi»: osio on jo `ruudut.lista`ssa ja `auki` on
     asetettu, eikä `ruutuSiirry` rakenna sisältöä, joten rekursiota ei
     ole. Sisältö kirjoittuu heti perään samassa tahdissa, ja koska osio on
     silloin nykyinen, `osioAani` soittaa kertojan siinä osiossa jota lapsi
     katsoo — juuri niin kuin kohta 5 vaatii. */
  if (i > 0) {
    if (ruudut.lapsiPainoi) {
      ruudut.lapsiPainoi = false;
      ruutuSiirry(i);
    } else {
      lisaaJatkaNappi(ruudut.lista[i - 1]);
    }
  }
  paivitaNuolet();
  return s;
}

/* ⚠️ «JATKA» ON OSION LOPPU, EI PALKKI (P72 kohta 4). Nappi syntyy
   silloin kun SEURAAVA osio on olemassa — siis tehtavaosioon vasta kun
   tehtava on tehty tai ohitettu, koska Jatko-osio syntyy vasta silloin.
   ⛔ Ei Varityskuva-osioon: se on viimeinen, ja siella on «Sulje luukku».
   ⛔ Ei kahdesti samaan osioon. */
function lisaaJatkaNappi(osio) {
  if (!osio || osio.jatka) return;
  var n = document.createElement('button');
  n.type = 'button';
  n.className = 'nappi ruutu__jatka';
  n.textContent = 'Jatka';
  n.addEventListener('click', function () {
    var i = ruudut ? ruudut.lista.indexOf(osio) : -1;
    if (i >= 0) ruutuSiirry(i + 1);
  });
  /* ⚠️ SAMAAN SÄILIÖÖN KUIN SISÄLTÖ (ks. `virta`): Alku-osiossa se on
     `otsikkoOsa`n `.sisus`, muissa ruudun oma säiliö. Suoraan
     `osio.sisus`iin lisättynä nappi jäi Alku-osiossa pehmusteen
     ulkopuolelle, reunasta reunaan. */
  (osio.el.querySelector('.sisus') || osio.sisus).appendChild(n);
  osio.jatka = n;
}

/* ⚠️ OSION AANET ALKAVAT OSIOON TULTAESSA, EI SISALLON SYNTYESSA
   (P72 kohta 5). Sisalto syntyy etuajassa: tarinan jalkiosa kirjoitetaan
   heti kun tehtava on tehty, mutta lapsi on viela Tehtava-osiossa.
   ⛔ Ala kutsu `NorsuAani.soita`a taalta jonon ohi — `soita`-funktio
   annetaan parametrina ja se kulkee P71:n varauksen kautta.
   ⚠️ Nykyinen osio soittaa HETI ja palauttaa lupauksensa, jotta
   perakkaiset kertojan osat osaavat yha odottaa toisiaan (P70). */
function osioAani(nimi, soita) {
  if (!ruudut) return soita();
  var osio = ruudut.osiot[nimi];
  if (!osio) return soita();
  var tassa = ruudut.lista[ruudut.nyt];
  if (osio === tassa) { osio.soitettu = true; return soita(); }
  osio.aanet.push(soita);
  return Promise.resolve();
}

/* Soita osion odottavat aanet jarjestyksessa: «Jatko: b ja koukku
   perakkain» (kohta 5). Kerran per osio — takaisin palatessa aani ei ala
   itsestaan, vaan osiossa on «Kuuntele uudelleen». */
function soitaOsionAanet(osio) {
  if (!osio || osio.soitettu) return;
  osio.soitettu = true;
  var jono = osio.aanet.slice();
  osio.aanet.length = 0;
  (function seuraava() {
    var f = jono.shift();
    if (!f) return;
    var lupaus = f();
    if (lupaus && lupaus.then) lupaus.then(seuraava, seuraava);
    else seuraava();
  })();
}

function ruutuNykyinen() {
  if (!ruudut || !ruudut.lista.length) return null;
  var o = ruudut.osiot[ruudut.kohde];
  return (o || ruudut.lista[ruudut.lista.length - 1]).sisus;
}

/* 🔴 KAKSI ERI OSIOTA, JA NIIDEN SEKOITTAMINEN VEI KERTOJAN (P72).
   `ruutuNykyinen` on se osio johon juuri nyt KIRJOITETAAN (`kohde`), tämä
   on se jossa lapsi KATSOO (`nyt`). Sisältö kuuluu ensimmäiseen, ääni
   toiseen.
   📐 Mitattu 7.12.2026 (Marko: «Nyt ei audio kuulunut»): luukun avautuessa
   `kysyAani`n olemassaolotarkistus valmistuu vasta verkon jälkeen, ja
   siihen hetkeen kirjoituskohta on jo ehtinyt Tehtävä-osioon — kun
   tarinapala on Alku-osiossa. Luotain samasta hetkestä:
     julkinen   tarinoita=1 -> soittaa
     ruututila  tarinoita=0, kohde=tehtava -> palaa tyhjänä
   Eli kertoja ei käynnistynyt ruututilassa KERTAAKAAN. Julkisessa
   näkymässä vika on näkymätön, koska siellä kaikki osat ovat yhtä
   palstaa. ⛔ Älä käytä `virta()`a äänen lähteen etsimiseen. */
function ruutuNakyva() {
  if (!ruudut || !ruudut.lista.length) return null;
  var o = ruudut.lista[ruudut.nyt] || ruudut.lista[ruudut.lista.length - 1];
  return o ? o.sisus : null;
}

/* ⚠️ RUUDUN VAIHTO KATKAISEE ÄÄNEN (kohta 5). Kertojan raita kuuluu
   siihen ruutuun jossa se alkoi; ilman katkaisua lapsi kuulisi edellisen
   vaiheen äänen seuraavan kuvan päällä. Takaisin palatessa ääni ei ala
   itsestään — ruudussa on toistonappi. */
function ruutuSiirry(i, heti) {
  if (!ruudut) return;
  i = Math.max(0, Math.min(i, ruudut.auki));
  if (i === ruudut.nyt && !heti) { paivitaNuolet(); return; }
  if (i !== ruudut.nyt) kertojaKatkaise(true);
  /* ⚠️ LAHTEVA OSIO PIDETAAN KORKEUDESSAAN LIU'UN AJAN (P72 kohta 3).
     Osio joka ei ole nykyinen romahtaa nollaan (`.ruutu--lahtee` CSS:ssa),
     jotta arkin korkeus on nakyvan osion korkeus — mutta jos se romahtaa
     samalla hetkella kun liuku alkaa, ohi liukuu tyhja kaista. */
  var lahtee = ruudut.lista[ruudut.nyt];
  if (lahtee && i !== ruudut.nyt) {
    lahtee.el.classList.add('ruutu--lahtee');
    if (ruudut.lahtoAjastin) clearTimeout(ruudut.lahtoAjastin);
    ruudut.lahtoAjastin = setTimeout(function () {
      lahtee.el.classList.remove('ruutu--lahtee');
      if (ruudut) ruudut.lahtoAjastin = null;
    }, 360);
  }
  ruudut.nyt = i;
  var rauhallinen = window.matchMedia
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  ruudut.raita.style.transition = (heti || rauhallinen) ? 'none' : '';
  ruudut.raita.style.transform = 'translateX(' + (-100 * i) + '%)';
  ruudut.lista.forEach(function (r, j) {
    r.el.setAttribute('aria-hidden', j === i ? 'false' : 'true');
    r.el.classList.toggle('ruutu--nyt', j === i);
  });
  piirraPisteet();
  paivitaNuolet();
  talletaRuutu();
  jatkaPeraan(ruudut.lista[i]);
  /* ⚠️ UUSI OSIO ALKAA ALUSTA. Arkki on se yksi vieritysalue (kohta 3),
     joten vieritys on arkin eika ruudun — ja ilman nollausta lapsi
     saapuisi uuteen osioon keskelle sita, koska selain pitaa
     vierityskohdan. */
  if (arkki && arkki.scrollTop) arkki.scrollTop = 0;
  /* ⚠️ VAIN ETEENPAIN TULTAESSA, JA VAIN KERRAN. `heti` on luukun
     avaaminen muistettuun osioon: silloinkin osion aanet saavat alkaa,
     koska lapsi NAKEE sen osion. */
  soitaOsionAanet(ruudut.lista[i]);
}

function paivitaNuolet() {
  if (!ruudut) return;
  if (ruudut.vasen) ruudut.vasen.disabled = ruudut.nyt <= 0;
  if (ruudut.oikea) ruudut.oikea.disabled = ruudut.nyt >= ruudut.auki;
}

function piirraPisteet() {
  if (!ruudut) return;
  var kaikki = Math.max(ruudut.suunnitelma.length, ruudut.lista.length);
  var rivi = ruudut.pisterivi;
  rivi.innerHTML = '';
  for (var i = 0; i < kaikki; i++) {
    var p = document.createElement('button');
    p.type = 'button';
    p.className = 'piste'
      + (i === ruudut.nyt ? ' piste--nyt' : '')
      + (i > ruudut.auki ? ' piste--lukossa' : '');
    p.setAttribute('aria-label', 'Vaihe ' + (i + 1) + '/' + kaikki);
    if (i === ruudut.nyt) p.setAttribute('aria-current', 'step');
    p.disabled = i > ruudut.auki;
    (function (n) {
      p.addEventListener('click', function () { ruutuSiirry(n); });
    })(i);
    rivi.appendChild(p);
  }
}

/* Muisti (kohta 6): kesken jäänyt luukku avautuu siihen ruutuun johon
   lapsi jäi, valmis luukku ruudusta 1. */
function talletaRuutu() {
  if (!ruudut) return;
  var m = lue('-ruutu', {});
  if (koettu(ruudut.paiva)) delete m[ruudut.paiva];
  else m[ruudut.paiva] = ruudut.nyt;
  talleta('-ruutu', m);
}

function muistettuRuutu(paiva) {
  if (koettu(paiva)) return 0;
  var m = lue('-ruutu', {});
  var i = m && m[paiva];
  return typeof i === 'number' && i > 0 ? i : 0;
}

/* ⛔ TEHTAVARUUDUSSA EI PYYHKAISYA LAINKAAN (P72 kohta 4). Luukussa 4
   siirretaan paloja, luukussa 7 paperia, ja sama ele vaihtaisi ruudun.
   ⚠️ TASSA LUKI «pyyhkaisy alkaa vain ruudun reunasta» (P60), JA SE
   KUMOUTUI: reuna on se kaista jossa peukalo lepaa, ja luukun 4 palarivi
   ulottuu reunaan asti. Tehtavaruudusta paastaan eteenpain **Jatka**-
   napista, pisteista ja nuolista — ei eleesta.
   ⚠️ Pystysuunta voittaa muissakin ruuduissa: osio vierittyy pystyyn
   (kohta 3), eika vieritys saa vaihtaa vaihetta. */
function ruudutPyyhkaisy(rata) {
  var alkuX = 0, alkuY = 0, seurataan = false, vaaka = false, id = null;
  rata.addEventListener('pointerdown', function (e) {
    if (!ruudut || e.isPrimary === false) return;
    var ruutu = ruudut.lista[ruudut.nyt];
    if (ruutu && ruutu.el.classList.contains('ruutu--tehtava')) return;
    seurataan = true; vaaka = false; id = e.pointerId;
    alkuX = e.clientX; alkuY = e.clientY;
  });
  rata.addEventListener('pointermove', function (e) {
    if (!seurataan || e.pointerId !== id) return;
    var dx = e.clientX - alkuX, dy = e.clientY - alkuY;
    if (!vaaka && Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.4) vaaka = true;
    if (vaaka && e.cancelable) e.preventDefault();
  });
  function loppu(e) {
    if (!seurataan || (e.pointerId !== undefined && e.pointerId !== id)) return;
    var dx = e.clientX - alkuX;
    seurataan = false;
    if (vaaka && Math.abs(dx) > 48) ruutuSiirry(ruudut.nyt + (dx < 0 ? 1 : -1));
    vaaka = false;
  }
  rata.addEventListener('pointerup', loppu);
  rata.addEventListener('pointercancel', function () { seurataan = false; vaaka = false; });
}

/* ⚠️ NÄPPÄIMISTÖN NUOLET KYTKETÄÄN KERRAN, EIVÄT JOKA LUUKULLA. Kuuntelija
   on arkissa, joka säilyy luukusta toiseen — joka avauksella lisätty
   kuuntelija siirtäisi ruutua yhtä monta askelta kuin luukkuja on avattu.
   ⛔ Nuoli ei saa viedä ruutua, jos lapsi on kentässä tai napissa: siellä
   nuoli tarkoittaa kohdistusta. */
var ruudutNappaimetKytketty = false;
function ruudutNappaimet() {
  if (ruudutNappaimetKytketty) return;
  ruudutNappaimetKytketty = true;
  arkki.addEventListener('keydown', function (e) {
    if (!ruudut) return;
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    var k = document.activeElement;
    if (k && /^(INPUT|TEXTAREA|SELECT)$/.test(k.tagName)) return;
    if (k && k.isContentEditable) return;
    e.preventDefault();
    ruutuSiirry(ruudut.nyt + (e.key === 'ArrowLeft' ? -1 : 1));
  });
}

/* Toistonappi (kohta 5): takaisin palatessa ääni ei ala itsestään, joten
   jokaisessa kertojan ruudussa on nappi jolla sen voi kuulla uudelleen.
   ⛔ Ei omaa soitinpalkkia per ruutu: palkki on yksi ja se on ruudussa 1. */
/* ⚠️ TEHTÄVÄOHJEEN NAPPI SEN TEKSTIN VIEREEN, JOTA SE SOITTAA (P76
   kohta 2). Tässä luki `sisalto.appendChild(n)`, eli nappi meni OSION
   sisällön loppuun — tehtäväosiossa siis kortin alle, erilleen ohjeesta
   jota se soittaa. ⛔ Älä palauta `appendChild`ia. Vartija: joulukoe
   «toistonappi on samassa kortissa kuin ohje ja enintään 16 px:n
   päässä siitä».
   ⚠️ TARINASSA EI OLE NAPPIA LAINKAAN (Marko 7.12.2026: «Eihän sitä edes
   tarvita. Eikö se voi mennä oletuksena alkuun sitten kun se osa
   tarinasta on kuunneltu?»). Siellä se oli ääriviivapilleri tekstietiketillä
   — ja kuuntelutilassa teksti on piilossa, joten nappi jäi leijumaan
   otsikon ja Jatkan väliin kiinni tyhjään. Tilalla on SOITIN, joka jää
   osion loppumisen jälkeen näkyviin alkuun kelattuna (ks. `paivitaSoitin`).
   ⛔ Älä palauta `.ruutu__toisto--alku`-nappia tarinaan. */
function kuvakeToisto() { return JOULUJAETTU.kuvake('kaiutin'); }
/* Tehtäväohjeen pieni kaiutinnappi. ⚠️ Pelkkä kuvake, mutta KOSKETUSALUE
   on 44 px (⛔ älä pienennä: sormi ei osu 20 px:n nappiin). */
function ruutuToistoNappi(soita) {
  var n = document.createElement('button');
  n.type = 'button';
  n.className = 'ruutu__toisto ruutu__toisto--pieni';
  n.innerHTML = kuvakeToisto();
  n.setAttribute('aria-label', 'Kuuntele uudelleen');
  n.addEventListener('click', function () { kertojaKatkaise(false); soita(); });
  return n;
}
/* Kertojan osan uudelleensoitto kirjataan OSIOON, ei nappiin. Yhdessa
   osiossa voi olla monta kertojan osaa (Jatko = tarinan c + koukku),
   joten tama on LISTA: soitin soittaa ne samassa jarjestyksessa kuin
   lapsi ne kuuli. ⛔ Ala korvaa listaa yhdella funktiolla — silloin
   «alkuun» tarkoittaisi viimeisen raidan alkua eika osan alkua. */
function ruutuToistoKirjaa(soita) {
  /* ⚠️ `ruudut.kohde` ON OSION NIMI, EI OSIO (mitattu 7.12.2026: ensimmainen
     versioni kirjoitti `'alku'.toistot`in ja kaatoi koko ruututilan —
     «Cannot create property 'toistot' on string 'alku'»). Osio-oliot ovat
     `ruudut.osiot`issa ja `ruudut.lista`ssa. */
  var o = ruudut && ruudut.osiot[ruudut.kohde];
  if (!o) return;
  if (!o.toistot) o.toistot = [];
  o.toistot.push(soita);
}
/* Osion koko kertojaosuus uudelleen, perakkain. `null` kun osiossa ei ole
   kertojaa — silloin soitin ei saa nayttaa toistonappia (tehtavaosiossa
   ohjeella on oma pieni kaiutinnappinsa). */
function osionToisto(osio) {
  var lista = osio && osio.toistot;
  if (!lista || !lista.length) return null;
  return function () {
    var i = 0;
    function seuraava() {
      if (i >= lista.length) return Promise.resolve();
      var f = lista[i++];
      /* ⚠️ `Promise.resolve(f())` eika `.then(f)`: ensimmainen osa alkaa
         SAMALLA kierroksella kuin napautus. Syy on iOS (P68 kohta 1):
         `play()` sallitaan vain kayttajan eleen sisalla, ja lupauksen
         `then` on jo eleen ulkopuolella. Sivutuote: vaite voi mitata
         aloituksen synkronisesti. */
      return Promise.resolve(f()).then(seuraava);
    }
    return seuraava();
  };
}

/* ---------------------------------------------- kuuntelutila (P11) */
/* Marko 1.12.2026: «Jos luukun haluaa kuunnella, niin silloin se teksti
   voisi olla oletuksena piilossa. … Tekstit pitäisi sitten saada
   halutessaan näkyviin napista. Pidä toteutus yksinkertaisena. Selkeitä
   nappeja, joista saa äänet pois ja päälle ja samalla tavalla tekstit
   näkyviin tai pois.»

   Kaksi kytkintä ja YKSI sääntö niiden välillä: ääni päälle piilottaa
   tekstin, ääni pois tuo sen takaisin. Tekstinapista sen saa näkyviin
   milloin vain, eikä se enää katoa itsestään — lapsen oma valinta voittaa
   säännön. Ilman tätä kytkimiä olisi kaksi, ja lapsen pitäisi ymmärtää
   molemmat ennen kuin kumpikaan auttaa.

   ⚠️ KUVAKKEET OVAT SVG:TÄ EIVÄTKÄ EMOJEITA. Emoji näyttää eri laitteilla
   eri kuvan, ja 20 pikselissä bittikartta sumenee. Nämä piirtyvät terävinä
   joka näytöllä, väri tulee `currentColor`ista, ja pois-tila on sama kuva
   vinoviivalla — ei toista tiedostoa. */
function kuvakeAani() {
  return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">'
    + '<path d="M4 9.5h3.2L12 5.6v12.8L7.2 14.5H4z" fill="currentColor"'
    + ' fill-opacity=".22" stroke="currentColor" stroke-width="1.6"'
    + ' stroke-linejoin="round"/>'
    + '<g class="saadin__aalto" fill="none" stroke="currentColor"'
    + ' stroke-width="1.6" stroke-linecap="round">'
    + '<path d="M15.4 9.2a4 4 0 0 1 0 5.6"/>'
    + '<path d="M18 6.8a7.5 7.5 0 0 1 0 10.4"/></g>'
    + '<path class="saadin__yli" d="M5 19 19 5" fill="none"'
    + ' stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
    + '</svg>';
}
/* Basson rypistynyt kirjepaperi (P41.2, Marko 1.12.2026). ⛔ Ei sileä
   lomakelehti: kirje on tarinan esine — se, jonka Basso kaivaa taskustaan
   luukussa 2. Rypyt ovat ääriviivassa ja kahdessa taitteessa, teksti kahtena
   rivinä `saadin__aalto`-ryhmässä, joka katoaa kun tekstit ovat pois. */
function kuvakeTeksti() {
  return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">'
    + '<path d="M5.9 4.9 10.4 3.3l4.3 1.5 4.3-1.2-.8 5.1 1.1 4.3'
    + '-1.4 7.1-5.1-1.3-5.2 1.5-1.5-5.2 1.3-5.1z" fill="currentColor"'
    + ' fill-opacity=".22" stroke="currentColor" stroke-width="1.5"'
    + ' stroke-linejoin="round"/>'
    /* ⚠️ YKSI TAITE, EI VERKKOA. 📐 Katsottu 21 px:n koossa 1.12.2026:
       kaksi taitetta ja kolme tekstiriviä muuttuivat möykyksi. Rypyn
       kertoo ääriviiva; sisälle mahtuu yksi taite ja kaksi riviä. */
    + '<path d="M13.6 3.9 12.4 10.3l4.9 1.1" fill="none"'
    + ' stroke="currentColor" stroke-width="1.1" stroke-linejoin="round"'
    + ' stroke-linecap="round" opacity=".7"/>'
    + '<g class="saadin__aalto" fill="none" stroke="currentColor"'
    + ' stroke-width="1.5" stroke-linecap="round">'
    + '<path d="M8 13.4h3"/><path d="M8.4 16.6h4.6"/>'
    + '</g>'
    + '<path class="saadin__yli" d="M5 19 19 5" fill="none"'
    + ' stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
    + '</svg>';
}


function saadinNappi(laji, kuvake, sana) {
  var n = document.createElement('button');
  n.type = 'button';
  n.className = 'saadin saadin--' + laji;
  n.innerHTML = kuvake + '<span class="saadin__sana">' + sana + '</span>';
  return n;
}

/* Kytkimien tila yhdessä paikassa: luokka kertoo sekä nappien ulkoasun
   että sen, näkyykö tarina. ⚠️ Teksti piilotetaan CSS:llä eikä
   poistamalla: ruudunlukija ja «näytä tekstit» tarvitsevat sen yhä. */
function paivitaSaatimet() {
  /* Ilman äänitystä teksti on ainoa tarina, joten sitä ei piiloteta —
     vaikka lapsi olisi jättänyt äänen päälle edelliseltä luukulta. */
  var kuuntelee = aaniKaytossa === true && tila.aani;
  arkki.classList.toggle('arkki--ei-aania', aaniKaytossa !== true);
  arkki.classList.toggle('arkki--ei-tekstia', aaniKaytossa === true && !tila.teksti);
  /* Kuuntelutilassa tehtava on ruudun paaasia, ei tarinan alaviite. */
  arkki.classList.toggle('arkki--kuuntelu', kuuntelee);
  /* Vain kaksi kytkinta, ei jokainen .saadin: soittimen nappi kayttaa
     samaa tyylia, ja yleinen valitsin antoi sille aanisaatimen nimen
     (mitattu 3.12.2026: taukonappi ilmoitti itsensa nimella
     «Tekstit: paalla») seka saadin--pois-luokan. */
  var napit = sisus.querySelectorAll('.saadin--aani, .saadin--teksti');
  Array.prototype.forEach.call(napit, function (n) {
    var aani = n.classList.contains('saadin--aani');
    var paalla = aani ? tila.aani : tila.teksti;
    n.classList.toggle('saadin--pois', !paalla);
    n.setAttribute('aria-pressed', paalla ? 'true' : 'false');
    n.setAttribute('aria-label', (aani ? 'Ääni' : 'Tekstit') + ': '
      + (paalla ? 'päällä' : 'pois'));
  });
  paivitaSoitin();
}

/* ⚠️ KUN ÄÄNI PIILOTTAA TEKSTIN, AUKI OLEVA TEHTÄVÄ EI SAA PUTOTA
   YLÄREUNASTAAN RUUDUN YLÄPUOLELLE. Tarinateksti katoaa tehtävän
   yläpuolelta, arkin sisältö lyhenee ja selain leikkaa vierityskohdan
   sisällön loppuun. Lyhyt tehtävä näkyy silloin kokonaan, mutta ruutua
   korkeampi ei. 📐 Mitattu 21.12.2026 (luukku 22, ruutu 701 px): kortti
   oli kuuntelutilassa 733 px ja näkyvä ala 631 px, vieritys leikkautui
   1906 → 655 px, ja ohjerivi jäi 75 px ruudun yläpuolelle; lapsi näki
   vain sydämen alaosan ja Jatkan. Kertoja aloittaa raidan alusta, ja
   `naytaVuoroKuuntelussa` vierittää tehtävän esiin vasta sen jälkeen.
   ⚠️ Heti eikä pehmeästi: tämä korjaa asettelun, joka juuri hyppäsi, ei
   vie katsetta uuteen paikkaan. Ei mitään, jos yläreuna on jo näkyvissä,
   joten lyhyiden tehtävien näkymä ei liiku pikseliäkään. */
function pidaVuoroNakyvissa() {
  if (ruudut || !nyky || !arkki || !arkki.open) return;
  var v = virta().querySelector('.vuoro:not(.vuoro--tehty)');
  if (!v || !v.scrollIntoView) return;
  if (v.getBoundingClientRect().top >= arkki.getBoundingClientRect().top) return;
  try { v.scrollIntoView({ block: 'start' }); } catch (x) { v.scrollIntoView(true); }
}

function saatimetOsa() {
  var rivi = document.createElement('div');
  rivi.className = 'saatimet';

  var a = saadinNappi('aani', kuvakeAani(), 'Ääni');
  a.addEventListener('click', function () {
    tila.aani = !tila.aani;
    talleta('-aani', tila.aani);
    /* Tykataanko aanesta? `aani` kertoo kokeilusta, `aanipois` siita
       etta se sammutettiin — jalkimmainen on selvin «ei toiminut». */
    if (nyky) laske((tila.aani ? 'aani-' : 'aanipois-') + nro(nyky.luukku.paiva));
    /* Sääntö: ääni päälle piilottaa tekstin, pois tuo sen takaisin.
       Jos lapsi on itse avannut tekstit äänen ollessa päällä, valinta
       jää voimaan — `tekstiValittu` muistaa sen luukun ajan. */
    if (!rivi.dataset.tekstiValittu) tila.teksti = !tila.aani;
    talleta('-teksti', tila.teksti);
    if (tila.aani) soitaNykyinen(); else kertojaKatkaise(true);
    paivitaSaatimet();
    if (tila.aani && !tila.teksti) pidaVuoroNakyvissa();
  });

  var t = saadinNappi('teksti', kuvakeTeksti(), 'Teksti');
  t.addEventListener('click', function () {
    tila.teksti = !tila.teksti;
    talleta('-teksti', tila.teksti);
    rivi.dataset.tekstiValittu = '1';
    paivitaSaatimet();
  });

  rivi.appendChild(a);
  rivi.appendChild(t);
  return rivi;
}

/* ⏸ KERTOJAN SOITIN: tauko, jatko ja kelaus (Marko 3.12.2026).

   ⚠️ TÄMÄ EI OLE SAMA ASIA KUIN ÄÄNINAPPI. Yläpalkin 🔊 on TILA — se
   päättää, kertooko kertoja tarinan lainkaan. Tämä on SOITIN: se koskee
   sitä raitaa, joka juuri nyt soi. Kaksi eri asiaa samassa napissa
   tarkoittaisi, että «tauko» sammuttaisi kertojan koko luukun ajaksi.

   📐 Miksi: luukun 1 ensimmäinen osa on 2 min 59 s, ja ennen tätä ainoa
   tapa keskeyttää oli sammuttaa ääni — mikä aloitti osan alusta.

   ⚠️ PALKKI ON NYKYISEN OSAN YLI, EI KOKO TARINAN. Tarina on ketju
   (3 osaa, luukussa 2 viisi), ja luukun 2 keskiosa vaihtuu lapsen oman
   vastauksen mukaan — koko tarinan palkki vaatisi kaikkien osien kestot
   etukäteen ja näkymän seuraamaan kelausta. Osat ovat 1–3 min, joten
   osan sisäinen palkki kattaa tarpeen. */
function soitinOsa() {
  var rivi = document.createElement('div');
  rivi.className = 'soitin';

  var nappi = document.createElement('button');
  nappi.type = 'button';
  nappi.className = 'saadin soitin__kytkin';
  nappi.setAttribute('aria-label', 'Tauko');
  nappi.addEventListener('click', function () {
    /* Kolme tilaa, kolme tekoa: alussa → osa uudelleen, tauolla → jatko,
       muuten → tauko. ⚠️ `kertojaKatkaise(false)` ensin: sama kuvio kuin
       vanhassa «Kuuntele uudelleen» -napissa — ilman sitä varaus jäisi
       edelliselle raidalle. */
    var k = NorsuAani.kohta();
    var osioNyt = (ruudut && ruudut.lista) ? ruudut.lista[ruudut.nyt] : null;
    var uudelleen = (k && k.valmis) ? osionToisto(osioNyt) : null;
    if (uudelleen) { kertojaKatkaise(false); uudelleen(); }
    else if (NorsuAani.tauolla()) NorsuAani.jatka();
    else NorsuAani.tauko();
    paivitaSoitin();
  });

  var ura = document.createElement('div');
  ura.className = 'soitin__ura';
  ura.setAttribute('role', 'slider');
  ura.setAttribute('tabindex', '0');
  ura.setAttribute('aria-label', 'Kelaa tarinaa');
  var tay = document.createElement('div');
  tay.className = 'soitin__tay';
  ura.appendChild(tay);

  var aika = document.createElement('span');
  aika.className = 'soitin__aika';

  /* Kelaus: sama laskenta napautukselle ja raahaukselle. */
  function kelaaTapahtumasta(ev) {
    var r = ura.getBoundingClientRect();
    var x = (ev.clientX !== undefined ? ev.clientX
             : (ev.touches && ev.touches[0] ? ev.touches[0].clientX : 0));
    if (NorsuAani.kelaa(soitinOsuus(r.width, x - r.left))) { paivitaSoitin(); return; }
    /* ⚠️ URA EI SAA OLLA KUOLLUT ALUSSA. Kun osa on kuunneltu loppuun,
       mikään ei soi, joten `kelaa` palauttaa epätoden — ja ura, joka
       näyttää raahattavalta muttei tee mitään, on lupaus jota se ei
       lunasta. Napautus aloittaa saman osan kuin ▶. */
    var kk = NorsuAani.kohta();
    var oo = (ruudut && ruudut.lista) ? ruudut.lista[ruudut.nyt] : null;
    var uu = (kk && kk.valmis) ? osionToisto(oo) : null;
    if (uu) { kertojaKatkaise(false); uu(); paivitaSoitin(); }
  }
  var raahaa = false;
  ura.addEventListener('pointerdown', function (ev) {
    raahaa = true;
    if (ura.setPointerCapture) { try { ura.setPointerCapture(ev.pointerId); } catch (e) {} }
    kelaaTapahtumasta(ev);
    ev.preventDefault();
  });
  ura.addEventListener('pointermove', function (ev) {
    if (raahaa) kelaaTapahtumasta(ev);
  });
  ura.addEventListener('pointerup', function () { raahaa = false; });
  ura.addEventListener('pointercancel', function () { raahaa = false; });
  /* Näppäimistöllä 5 s kerrallaan — sama ele kuin nuolinäppäimet
     missä tahansa soittimessa. */
  ura.addEventListener('keydown', function (ev) {
    var k = NorsuAani.kohta();
    if (!k || !k.kesto || !isFinite(k.kesto)) return;
    var askel = 0;
    if (ev.key === 'ArrowRight') askel = 5;
    else if (ev.key === 'ArrowLeft') askel = -5;
    else return;
    ev.preventDefault();
    NorsuAani.kelaa((k.sijainti + askel) / k.kesto);
    paivitaSoitin();
  });

  /* ⚠️ VARAVERKKO (P68 kohta 2). Jos selain esti toiston, tama nappi on
     ainoa reitti aaneen — ja se toimii, koska napautus on juuri se ele,
     jota selain vaati. ⛔ Ala piilota sita «soitin--piilossa»n mukana:
     estetyssa tilassa `kohta()` on null, eli soitin olisi piilossa juuri
     silloin kun tata nappia tarvitaan. */
  var kuuntele = document.createElement('button');
  kuuntele.type = 'button';
  kuuntele.className = 'nappi soitin__kuuntele';
  kuuntele.innerHTML = kuvakeJatka() + '<span>Kuuntele</span>';
  kuuntele.addEventListener('click', function () {
    /* ⚠️ VARAUS MYOS TASSA (P71). Tama ei aloita uutta raitaa vaan jatkaa
       estettya kertojaa, joten se on kertojan osa — ja odottavan ohjeen
       on odotettava sen loppuun samalla saannolla kuin muutenkin. */
    kertojaVaraus(NorsuAani.uudelleen());
    paivitaSoitin();
  });

  rivi.appendChild(nappi);
  rivi.appendChild(ura);
  rivi.appendChild(aika);
  rivi.appendChild(kuuntele);
  return rivi;
}

/* Napautuksen tai raahauksen kohta osuutena (0–1).

   ⚠️ Oma funktio, koska tämä on ainoa osa soittimesta jonka voi mitata
   ilman ääntä: päätön selain ei soita mitään, joten kävelijä vartioi
   tätä laskentaa eikä toistoa. */
function soitinOsuus(leveys, x) { return JOULUJAETTU.soitinOsuus(leveys, x); }

function kello(sek) { return JOULUJAETTU.kello(sek); }

/* Soittimen ulkoasu yhdestä paikasta. Kutsutaan sekä napista että
   `NorsuAani`n ilmoituksesta (timeupdate), joten tämä on ainoa kohta
   joka tietää miltä soitin näyttää. */
function paivitaSoitin() {
  var rivi = sisus && sisus.querySelector('.soitin');
  if (!rivi) return;
  /* ⚠️ ESTETTY TOISTO KASITELLAAN ENNEN KAIKKEA MUUTA (P68 kohta 2).
     Tassa tilassa mitaan ei soi, joten `kohta()` on null ja soitin
     piiloutuisi — eli lapsi jaisi ilman aanta JA ilman nappia, josta sen
     saisi. Teksti tulee nakyviin TAMAN LUUKUN AJAKSI: `tila.teksti`a ei
     kosketa, joten asetus ei muutu lapsen selan takana. */
  var esto = NorsuAani.estetty();
  arkki.classList.toggle('arkki--aani-estetty', !!esto);
  rivi.classList.toggle('soitin--estetty', !!esto);
  if (esto) {
    rivi.classList.remove('soitin--piilossa');
    return;
  }
  var k = NorsuAani.kohta();
  /* ⚠️ KUUNNELTU OSA JÄÄ SOITTIMEEN, ALKUUN KELATTUNA (Marko 7.12.2026).
     `k.valmis` on se kolmas tila: mitään ei soi, mutta osa on kuunneltu
     loppuun. Silloin nappi on ▶ «Kuuntele uudelleen» ja se soittaa TÄMÄN
     ruudun kertojaosuuden alusta. ⚠️ Ehto on osiokohtainen eikä
     globaali: ilman `osionToisto`a tehtäväosio tarjoaisi uudelleen
     ohjeen, jolla on jo oma pieni kaiutinnappinsa ohjeen vieressä. */
  var osioNyt = (ruudut && ruudut.lista) ? ruudut.lista[ruudut.nyt] : null;
  var uudelleen = (k && k.valmis) ? osionToisto(osioNyt) : null;
  /* ⚠️ Soitin näkyy vain kun on jotain soitettavaa. «Ääni päällä» ei
     riitä: luukun alussa ja tehtävän aikana mitään ei soi, ja tyhjä
     palkki näyttäisi rikkinäiseltä. */
  var nakyy = kuunnellaan() && !!k && (!k.valmis || !!uudelleen);
  rivi.classList.toggle('soitin--piilossa', !nakyy);
  rivi.classList.toggle('soitin--alussa', !!uudelleen);
  if (!nakyy) return;
  var tauolla = NorsuAani.tauolla();
  var alussa = !!uudelleen;
  var nappi = rivi.querySelector('.soitin__kytkin');
  nappi.innerHTML = ((tauolla || alussa) ? kuvakeJatka() : kuvakeTauko())
    + '<span class="saadin__sana">'
    + (alussa ? 'Kuuntele uudelleen' : (tauolla ? 'Jatka' : 'Tauko'))
    + '</span>';
  nappi.setAttribute('aria-label',
    alussa ? 'Kuuntele uudelleen' : (tauolla ? 'Jatka' : 'Tauko'));
  var kesto = (k.kesto && isFinite(k.kesto)) ? k.kesto : 0;
  var osuus = kesto ? (k.sijainti / kesto) : 0;
  rivi.querySelector('.soitin__tay').style.width = (osuus * 100) + '%';
  var ura = rivi.querySelector('.soitin__ura');
  ura.setAttribute('aria-valuemin', '0');
  ura.setAttribute('aria-valuemax', String(Math.round(kesto)));
  ura.setAttribute('aria-valuenow', String(Math.round(k.sijainti)));
  ura.setAttribute('aria-valuetext', kello(k.sijainti) + ' / ' + kello(kesto));
  rivi.querySelector('.soitin__aika').textContent =
    kesto ? (kello(k.sijainti) + ' / ' + kello(kesto)) : '';
}

function kuvakeTauko() { return JOULUJAETTU.kuvake('tauko'); }
function kuvakeJatka() { return JOULUJAETTU.kuvake('jatka'); }

/* Onko tällä luukulla äänitys? Vastaus ratkaisee, näkyvätkö kytkimet.

   ⚠️ KERTOJA KÄYNNISTYY VASTA TÄSTÄ, EI `lisaaTarina`STA. Niin kilpailua
   ei ole: ensimmäinen pala soitetaan vasta kun tiedetään, että tiedosto
   on olemassa — ja seuraavat palat kulkevat tavallista tietä, koska
   silloin vastaus on jo tiedossa. */
function kysyAani(paiva) {
  var oma = nyky;
  /* ⚠️ VARAUS ENNEN TARKISTUSTA (P70). Alkutarina on «tulossa» heti kun
     luukku avautuu, vaikka vasta HEAD-pyynto kertoo onko sita olemassa.
     Ilman tata ohje ehtii valiin aina kun sen oma tarkistus on nopeampi
     — ja se on silkkaa verkkoa, ei koodia. */
  var varausPaastetty = false;
  function paastaVaraus() {
    if (varausPaastetty) return;
    varausPaastetty = true;
    if (kertojaKaynnissa > 0) kertojaKaynnissa--;
    if (kertojaKaynnissa === 0) soitaOdottavaOhje();
  }
  if (tila.aani) kertojaKaynnissa++; else varausPaastetty = true;
  /* Uusi luukku, uusi kuuntelukerta: edellisen luukun kelaukset eivät
     saa mitätöidä tämän «kuunneltu loppuun» -merkintää. */
  NorsuAani.nollaaKelaus();
  NorsuAani.onko('luukku-' + nro(paiva) + '-a').then(function (on) {
    if (nyky !== oma) { paastaVaraus(); return; }   // luukku vaihtui
    aaniKaytossa = on;
    paivitaSaatimet();
    /* ⚠️ `soitaNykyinen` OTTAA OMAN VARAUKSENSA ENNEN KUIN TAMA PAASTETAAN,
       joten laskuri ei kay nollassa valissa — muuten odottava ohje ehtisi
       soimaan juuri silla hetkella. */
    if (on && tila.aani) soitaNykyinen();
    paastaVaraus();
  });
}

/* ⚠️ ÄÄNEN AVAAMINEN KESKEN LUUKUN SOITTAA SEN KOHDAN JOSSA LAPSI ON.
   📐 Mitattu 1.12.2026: ilman tätä nappi näytti rikkinäiseltä. Lapsi
   avaa äänen keskellä tarinaa, teksti katoaa — ja mitään ei kuulu ennen
   kuin hän on itse napauttanut eteenpäin. Hän on siis juuri menettänyt
   tekstin saamatta tilalle ääntä. */
function soitaNykyinen() {
  /* Ks. `ruutuNakyva`: ääni kuuluu siihen osioon jossa lapsi on. */
  var v = (ruudut && ruutuNakyva()) || virta();
  var osat = v.querySelectorAll('.tarina, .koukku');
  var viime = osat[osat.length - 1];
  if (!viime || !nyky) return;
  if (viime.classList.contains('koukku')) {
    kertojaVaraus(NorsuAani.soita(NorsuAani.koukunAani(nyky.luukku.paiva)));
    return;
  }
  /* ⚠️ SAMA JATKO KUIN `lisaaTarina`SSA. 📐 Mitattu 1.12.2026: ilman tätä
     kesken luukun avattu ääni soitti kyllä raidan, mutta tehtävä jäi
     ruudun alareunan taakse (näkyvissä 12 %) — eli juuri se vika, jota
     vastaan `naytaVuoroKuuntelussa` kirjoitettiin, jäi yhteen reittiin. */
  /* ⚠️ JÄRJESTYS KOKO LUUKUSTA, EI OSIOSTA — sama ansa jonka
     `lisaaTarina` kirjaa: osion sisäinen laskenta antaisi aina 0, ja
     jokainen osa soittaisi raidan a. */
  var kaikki = Array.prototype.slice.call(sisus.querySelectorAll('.tarina'));
  var jarjestys = kaikki.indexOf(viime);
  if (jarjestys < 0) jarjestys = kaikki.length - 1;
  soitaPala(jarjestys).then(naytaVuoroKuuntelussa);
}

/* Soittaa luukun tarinapalan, jos ääni on päällä. Palauttaa lupauksen,
   joka täyttyy aina — myös silloin kun ääntä ei ole. */
/* ---------------------------------------------------------------- P70
   ⚠️ OHJEAANI EI KOSKAAN KATKAISE KERTOJAA (Marko 7.12.2026: «luukku 7
   menee suoraan siihen tehtavaan. Eli luukun alkutarinaa ei kuule»).

   📐 Syy oli KILPAILU, ei jarjestys koodissa. Luukun avautuessa kaksi
   tarkistusta lahtee yhta aikaa: `kysyAani` kysyy `luukku-NN-a`:ta ja
   tehtava kysyy `tehtava-NN-1`:ta. Kumpi tahansa voi valmistua ensin, ja
   `soita()` aloittaa `seis()`:lla — eli myohemmin valmistuva katkaisee
   toisen. Yleensa ohje voitti. Koordinaattori mittasi 7.12.: luukku 7
   soitti heti `tehtava-07-1` (5 s) eika `luukku-07-a`:ta (1 min 27 s)
   kuulunut lainkaan; 6.12. sama luukku 6 soitti alkuosan. Sama koodi,
   eri lopputulos — siksi korjaus ei voi olla kutsujarjestys.

   Kertojalle otetaan VARAUS heti kun se on tulossa (siis ennen kuin
   tiedetaan onko aanta olemassa), ja ohje odottaa varauksen vapautumista.
   ⛔ Ala korjaa tata siirtamalla kutsuja: kilpailun voittaja ei ole
   kutsujarjestyksen asia vaan verkon. */
var kertojaKaynnissa = 0;
var odottavaOhje = null;

/* Varaa kertoja lupauksen ajaksi. Palauttaa saman lupauksen. */
function kertojaVaraus(lupaus) {
  kertojaKaynnissa++;
  var paasta = function (arvo) {
    if (kertojaKaynnissa > 0) kertojaKaynnissa--;
    if (kertojaKaynnissa === 0) soitaOdottavaOhje();
    return arvo;
  };
  if (lupaus && lupaus.then) lupaus.then(paasta, paasta);
  else paasta();
  return lupaus;
}

/* Kertoja ei enaa soi eika ole tulossa. ⚠️ `ohjeKin` vain silloin kun
   tehtavaa ei ole enaa olemassa (luukku kiinni, aani pois): muuten
   odottava ohje saa jaada jonoon, koska tehtava on yha ruudulla. */
function kertojaVapaa(ohjeKin) {
  kertojaKaynnissa = 0;
  if (ohjeKin && odottavaOhje) {
    var o = odottavaOhje;
    odottavaOhje = null;
    o.valmis(false);
  }
}

function kertojaKatkaise(ohjeKin) {
  kertojaVapaa(ohjeKin);
  NorsuAani.katkaise();
}

/* ---------------------------------------------------------------- P71
   ⚠️ LAPSEN OMA NAPAUTUS ON AINOA JOKA SAA KATKAISTA SOIVAN RAIDAN
   (Marko 7.12.2026: «tämän tason ongelmia ei kyllä pitäisi pystyä
   syntymään»). Tama on se reitti silloin kun lapsi aloittaa JONKIN MUUN
   raidan kuin kertojan jatkon — ja se nollaa kirjanpidon ensin, koska
   suoraan `NorsuAani.katkaise()`a kutsuva kohta jatti varauksen voimaan
   ja odottava ohje olisi jaanyt jonoon ikuisesti.
   ⛔ Ala kutsu `NorsuAani.soita`a taman ohi: `tools/joulukoe.py` hylkaa
   jokaisen aanen aloituksen jota ei ole varattu (`jono ohitettu`). */
function lapsiSoitto(aloita) {
  kertojaVapaa(true);
  NorsuAani.katkaise();
  return aloita();
}

function soitaOdottavaOhje() {
  var o = odottavaOhje;
  odottavaOhje = null;
  if (!o) return;
  if (!tila.aani) { o.valmis(false); return; }
  NorsuAani.soita(o.nimi).then(o.valmis, function () { o.valmis(false); });
}

function soitaPala(jarjestys) {
  if (!tila.aani || !aaniKaytossa || !nyky) return Promise.resolve();
  var taytteet = JOULUJAETTU.taytteidenAanet(tila.toive);
  var nimet = NorsuAani.palanAanet(nyky.luukku.paiva, jarjestys,
                                   taytteet.length ? taytteet : null);
  return kertojaVaraus(NorsuAani.jono(nimet, 300));
}

function lisaaTarina(html) {
  /* ⚠️ PERÄKKÄISET TARINAOSAT JÄÄVÄT SAMAAN RUUTUUN, vuoron jälkeinen saa
     oman. */
  /* ⚠️ OSIO LASKETAAN DATASTA, EI DOMISTA (P72). Tassa luki «jos uusimman
     ruudun sisalto on vuoro tai koukku, tee uusi ruutu», ja se tuotti
     luukulle 2 viisi ruutua. Nyt osio on `tarinanOsio`n paatos, joten
     tehtavien valinen osa b jaa Tehtava-osioon ja c menee Jatkoon. */
  if (ruudut && nyky) ruutuOsio(tarinanOsio(nyky.luukku, nyky.kohta));
  var d = document.createElement('div');
  d.className = 'tarina tarina--uusi';
  d.innerHTML = korvaaPaikkamerkit(html);
  virta().appendChild(d);
  /* Kuuntelutilassa teksti on piilossa, joten sen luo vierittäminen veisi
     ruudun tyhjään kohtaan — kuva on se, mitä kuunnellessa katsotaan. */
  if (kuunnellaan()) naytaKuvaKuunnellessa();
  else if (!kuvanHetki()) vierita(d);
  /* Monesko tarinapala tässä luukussa? Siitä tulee äänitiedoston
     kirjain (a, b, c…), eikä sitä tarvitse kirjoittaa dataan. */
  /* ⚠️ KOKO LUUKUSTA, EI RUUDUSTA. Ruututilassa joka tarinaosa on omassa
     ruudussaan, joten ruudun sisäinen laskenta antaisi aina 0 — ja
     jokainen osa soittaisi raidan a. Vieritettävässä näkymässä luku on
     sama kummin päin, koska kaikki osat ovat silloin yhdessä säiliössä. */
  var jarjestys = sisus.querySelectorAll('.tarina').length - 1;
  /* P142: osa, jonka aikana kuva vaihtuu. Toinen kuva ladataan heti, jotta
     häivytys alkaa ajallaan, ja lukija saa sen heti (ks. `kuvanvaihtoVahti`).
     Vahti kysytään myös osan loputtua: rikkinäinen tiedosto päättää raidan
     ilman soittimen ilmoitusta. */
  var vaihtoOsa = kuvanvaihtoPala(jarjestys);
  if (vaihtoOsa) {
    nyky.vaihto.pala = true;
    new Image().src = 'kuvat/' + nyky.luukku.kuvanvaihto.kuva;
    kuvanvaihtoVahti();
  }
  function vaihtoLopuksi(arvo) {
    if (vaihtoOsa) kuvanvaihtoVahti();
    return arvo;
  }
  /* ⚠️ LUPAUS PALAUTETAAN, JOTTA SEURAAVA OSA VOI ODOTTAA TÄMÄN LOPPUUN.
     📐 Mitattu 2.12.2026 luukusta 2: `jatka()` lisäsi tarinaosan ja koukun
     SAMALLA KIERROKSELLA, ja koukun ääni katkaisi osan c:n heti alkuunsa.
     Äänilokissa se näkyi kolmena rivinä: ▶ c · ✂ c · ▶ koukku. Lapselle se
     näytti siltä, että tarina hyppäsi tehtävästä suoraan loppukysymyksiin. */
  if (ruudut) ruutuToistoKirjaa(function () { return soitaPala(jarjestys); });
  if (ruudut) {
    return osioAani(ruudut.kohde, function () { return soitaPala(jarjestys); })
      .then(vaihtoLopuksi).then(naytaVuoroKuuntelussa);
  }
  return soitaPala(jarjestys).then(vaihtoLopuksi).then(naytaVuoroKuuntelussa);
}

/* Kuunnellaanko juuri nyt? Ääni päällä JA tällä luukulla on äänitys. */
function kuunnellaan() {
  return tila.aani === true && aaniKaytossa === true;
}

/* ⚠️ KUN KERTOJA PUHUU, RUUDULLA ON KUVA (Marko 2.12.2026: «oletus
   pitäisi aina olla, että kun ääntä käyttää, niin silloin on joku kuva
   näkymässä isona»).
   📐 Mitattu luukusta 2: osan c soidessa päiväkuvasta näkyi 55 % —
   yläreuna oli 235 px ruudun yläpuolella, koska näkymä oli jäänyt
   edellisen tehtävän kohdalle. Kuunteleva lapsi katsoi siis puolikasta
   kuvaa ja kolmea kuitattua tehtävää.
   Rytmi on nyt: kertoja alkaa -> kuva esiin · kertoja vaikenee ->
   tehtävä esiin (`naytaVuoroKuuntelussa`). */
function naytaKuvaKuunnellessa() {
  /* ⚠️ EHTO ON `hetkiAuki`, EI `kuvanHetki()`. 📐 Mitattu 2.12.2026:
     `kuvanHetki()` on tosi vielä 1 500 ms muutoshetken sulkeutumisen
     jälkeen, ja juuri siinä ikkunassa seuraava tarinaosa lisätään —
     joten kuva jäi nostamatta ja siitä näkyi 64 %. Se raja on olemassa
     `vierita()`a varten, jotta se ei taistele kohdistuksen kanssa; tämä
     funktio ON kuuntelutilan kohdistus, joten raja ei koske sitä. */
  if (!kuunnellaan() || !nyky || nyky.hetkiAuki) return;
  if (ruudut) {
    var r = ruudut.lista[ruudut.nyt];
    if (r) Array.prototype.forEach.call(
      r.el.querySelectorAll('.ruutu__sisus, .sisus'),
      function (x) { x.scrollTop = 0; });
    return;
  }
  arkki.scrollTop = 0;
}

/* ⚠️ KUN KERTOJA VAIKENEE, LAPSEN ON NÄHTÄVÄ MITÄ TEHDÄ.
   Marko 1.12.2026: «Nyt sitä jaksokuvaa jää katsomaan ja sitten vain
   yhtäkkiä ääni loppuu eikä käyttäjä tiedä mitä pitäisi tehdä, jos ei
   tiedä että tehtävä löytyy ruudulta alempaa.»

   📐 Syy on kuuntelutilan oma: teksti on piilossa, joten ruudulla on vain
   iso jaksokuva — eikä mikään vieritä sitä pois. Lukutilassa tätä ei ole,
   koska lapsi on lukenut itsensä alas tehtävän viereen.

   ⚠️ Tarkistetaan `tila.aani` VASTA TÄSSÄ eikä kutsuhetkellä: lupaus
   täyttyy myös silloin kun lapsi sammuttaa äänen kesken lauseen
   (`katkaise`), eikä se saa silloin hypäyttää näkymää. */
function naytaVuoroKuuntelussa() {
  if (!tila.aani || !aaniKaytossa || !nyky) return;
  var v = virta().querySelector('.vuoro:not(.vuoro--tehty)');
  if (!v) return;
  /* 'start' eika 'center': keskitettyna pitkan tehtavan ylaosa (ohjerivi)
     jaa ruudun ylapuolelle — mitattu -94 px. Ohje on se mita lapsi lukee
     ensin, joten se ei saa olla se mika leikkautuu. */
  vierita(v, 'start');
  v.classList.add('vuoro--nyt');
}

/* P18 · kertojan koukkukysymykset luukun lopussa. */
function lisaaKoukku(html) {
  /* Koukku on Jatko-osion loppuosa (P72 kohta 1), ei oma osionsa. */
  if (ruudut) ruutuOsio('jatko');
  var d = document.createElement('div');
  d.className = 'koukku tarina--uusi';
  d.innerHTML = korvaaPaikkamerkit(html);
  virta().appendChild(d);
  if (ruudut) {
    var paivaKoukku = nyky && nyky.luukku.paiva;
    ruutuToistoKirjaa(function () {
      return kertojaVaraus(NorsuAani.soita(NorsuAani.koukunAani(paivaKoukku)));
    });
  }
  /* Koukku on kertojan osa siinä missä muutkin: kuunnellessa kuva esiin. */
  if (kuunnellaan()) naytaKuvaKuunnellessa();
  else if (!kuvanHetki()) vierita(d);
  if (tila.aani && nyky) {
    /* ⚠️ KOUKKU ON LUUKUN VIIMEINEN KERTOJAOSA (P18), joten sen
       loppuunkuuntelu on se hetki, jossa tarina on kuultu kokonaan.
       `soita` kertoo paluuarvossa, LOPPUIKO raita vai keskeytyikö se —
       ilman sita puuttuva tiedosto nayttaisi loppuun kuunnellulta. */
    var paivaNyt = nyky.luukku.paiva;
    var koukunSoitto = function () {
      return kertojaVaraus(NorsuAani.soita(NorsuAani.koukunAani(paivaNyt)));
    };
    (ruudut ? osioAani('jatko', koukunSoitto) : koukunSoitto())
      .then(function (loppuun) {
      /* ⚠️ KELATTU KUUNTELU EI OLE «KUUNNELTU LOPPUUN» (Marko 3.12.2026).
         Palkin vetäminen loppuun täyttäisi muuten saman ehdon kuin
         tarinan kuunteleminen, ja mittari tarkoittaisi kahta eri asiaa.
         Laskuri nollataan luukkua avatessa (`kysyAani`), joten tämä
         koskee vain tämän luukun kelauksia. */
      if (loppuun && !NorsuAani.kelattu()) laske('kuultu-' + nro(paivaNyt));
    });
  }
}

function lisaaVuoro(o) {
  if (ruudut) ruutuOsio('tehtava');
  var kaari = document.createElement('section');
  kaari.className = 'vuoro';
  kaari.setAttribute('aria-label', 'Sinun vuorosi');

  if (o.ohje) {
    var ohje = document.createElement('p');
    ohje.className = 'vuoro__ohje';
    ohje.textContent = o.ohje;
    kaari.appendChild(ohje);
  }
  var paikkaTeholle = document.createElement('div');
  kaari.appendChild(paikkaTeholle);

  var apu = document.createElement('div');
  apu.className = 'vuoro__apu';
  var nappi = document.createElement('button');
  /* ⚠️ TOISSIJAINEN NAPPI, EI TEKSTILINKKI (P51, Marko 3.12.2026).
     Tässä oli `nappi--kevyt` eli alleviivattu tekstilinkki, ja
     tyylisäännöt sanovat sen nyt itse: tehtävän ohitus ei ole
     tekstilinkki. Nimi myös kertoo mitä nappi tekee — «Näytä, miten
     tarina jatkuu» lupasi katselua, vaikka se ohittaa tehtävän. */
  nappi.className = 'nappi nappi--toinen';
  nappi.textContent = 'Ohita tehtävä';

  /* ⚠️ AVUSTETTU ETENEMINEN EI SAA SANOA, ETTÄ LAPSI TEKI SEN. Kuittaus
     «Kolme pizzaa koossa.» luki samalla tavalla riippumatta siitä, kokosiko
     lapsi ne vai näytettiinkö ne hänelle. `kuittausApu` kertoo, kuka teki. */
  function ohita() {
    // ⚠️ Tämä on laskurin pedagogisesti kiinnostavin luku: se kertoo,
    //    kuinka moni lapsi ei päässyt tehtävästä omin avuin.
    if (nyky) laske('apu-' + nro(nyky.luukku.paiva));
    vuoroValmis(kaari, o.kuittausApu || o.kuittaus);
  }
  nappi.addEventListener('click', function () { ohitusVarmistus(nappi, ohita); });
  apu.appendChild(nappi);
  kaari.appendChild(apu);

  virta().appendChild(kaari);
  vierita(kaari);

  var tee = window.TEHTAVAT[o.tehtava || o.laji] || window.TEHTAVAT.kertomus;
  tee(paikkaTeholle, o, nyky.luukku, function (teko) {
    // ⚠️ `valmis` on paikoin suoraan napin käsittelijänä, jolloin tämä olisi
    //    Event-olio. Vain merkkijono kelpaa lapsen teon kuvaukseksi.
    /* ⚠️ TEHTAVA SAA VAIHTAA KUITTAUKSEN (P48, luukku 5). Sama vuoro voi
       paattya kahdella eri tavalla — Poksi nayttaa viimeisen tavan, tai
       lapsi loytaa kaikki kymmenen — eika yksi kiintea kuittaus voi kertoa
       molempia. Tehtava kertoo sen oliolla `{ teko, kuittaus }`.
       ⚠️ `teko.type` erottaa Event-olion: sita ei saa lukea olioksi, koska
       napin kasittelija antaa juuri sen. */
    var kuittaus = o.kuittaus, kuvaus = null;
    if (typeof teko === 'string') kuvaus = teko;
    else if (teko && typeof teko === 'object' && teko.type === undefined) {
      if (teko.kuittaus) kuittaus = teko.kuittaus;
      if (typeof teko.teko === 'string') kuvaus = teko.teko;
    }
    vuoroValmis(kaari, kuittaus, kuvaus);
  }, apuvalineet());
}

/* ⚠️ OHITUS KYSYY VARMISTUKSEN POKSIN SUULLA (P52, Marko 3.12.2026).
   Ohitus on yhden napautuksen paassa keskella tehtavaa, ja se vie lapselta
   sen mita han oli juuri tekemassa. Varmistus ei ole varoitus: ei punaista,
   ei huutomerkkia, ei aanta — Poksi kysyy, ja paanappi vie TAKAISIN
   tehtavaan. Laskuri `ohitus-peruttu-NN` kertoo, montako avasi kortin ja
   palasi, eli pysayttaako varmistus vahinkopainalluksia.

   ⚠️ KORTTI MENEE `arkki`-DIALOGIIN, EI `body`YN. Sama syy kuin
   muutoshetkella: `showModal()` nostaa dialogin selaimen YLIMPAAN
   KERROKSEEN, jonka yli `z-index` ei ylla, joten bodyyn lisatty peite jaisi
   luukun alle eika nakyisi lainkaan.

   ⛔ Ala sulje korttia ohituksen jalkeen vasta `vuoroValmis`in sisalla:
   kortti on peite, ja se on poistettava ENNEN kuin nakyma vierittyy
   kuittaukseen. */
function ohitusVarmistus(lahde, ohita) {
  var rauhallinen = window.matchMedia
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var peite = document.createElement('div');
  peite.className = 'ohitus' + (rauhallinen ? ' ohitus--heti' : '');

  var kortti = document.createElement('div');
  kortti.className = 'ohitus__kortti';
  kortti.setAttribute('role', 'dialog');
  kortti.setAttribute('aria-modal', 'true');
  kortti.setAttribute('aria-label', 'Hypätäänkö tämä yli?');

  var kuva = document.createElement('img');
  kuva.className = 'ohitus__kuva';
  kuva.src = 'kuvat/poksi-kysyy.webp';
  kuva.alt = '';
  kortti.appendChild(kuva);

  var teksti = document.createElement('p');
  teksti.className = 'ohitus__teksti';
  teksti.textContent = '– Hypätäänkö tämä yli? Tarina jatkuu silti.';
  kortti.appendChild(teksti);

  var napit = document.createElement('div');
  napit.className = 'ohitus__napit';
  /* Paanappi ensin ja oletusfokuksessa: helpoin teko on jatkaa. */
  /* ⛔ EI `jatka`: tiedostossa on ylatason `function jatka()`, ja
     paikallinen `var jatka` peittaisi sen koko tasta funktiosta. Sama
     ansa on kirjattu `naytaJalkeen`in kohdalla, ja nimitormaysvartija
     nappasi taman 4.12.2026. */
  var jatkoNappi = document.createElement('button');
  jatkoNappi.type = 'button';
  jatkoNappi.className = 'nappi';
  jatkoNappi.textContent = 'Kokeilen vielä';
  var ohi = document.createElement('button');
  ohi.type = 'button';
  ohi.className = 'nappi nappi--toinen';
  ohi.textContent = 'Ohita tehtävä';
  napit.appendChild(jatkoNappi);
  napit.appendChild(ohi);
  kortti.appendChild(napit);
  peite.appendChild(kortti);

  var suljettu = false;
  function poista() {
    if (suljettu) return true;
    suljettu = true;
    document.removeEventListener('keydown', nappain);
    if (peite.parentNode) peite.parentNode.removeChild(peite);
    return false;
  }
  function peruuta() {
    if (poista()) return;
    if (nyky) laske('ohitus-peruttu-' + nro(nyky.luukku.paiva));
    /* Tehtävä on ennallaan: kortti ei koskenut siihen. Fokus takaisin
       siihen nappiin, josta lapsi tuli. */
    if (lahde && lahde.focus) lahde.focus();
  }
  function nappain(e) { if (e.key === 'Escape') { e.preventDefault(); peruuta(); } }

  jatkoNappi.addEventListener('click', peruuta);
  ohi.addEventListener('click', function () {
    if (poista()) return;
    ohita();
  });
  peite.addEventListener('click', function (e) { if (e.target === peite) peruuta(); });
  document.addEventListener('keydown', nappain);

  arkki.appendChild(peite);
  jatkoNappi.focus();
}

function vuoroValmis(kaari, kuittaus, teko) {
  // ⚠️ Tehtävä voi kutsua tämän viiveellä. Jos lapsi ehtii sulkea arkin
  // sillä välin, `nyky` on jo null — ja ilman tätä riviä sivu kaatuisi
  // juuri siinä kohdassa, jossa lapsi teki kaiken oikein.
  if (!nyky) return;
  if (kaari.classList.contains('vuoro--tehty')) return;
  /* Lapsen napautus päätti vuoron, joten ruututilassa seuraava osio saa
     tulla heti näkyviin (ks. `ruutuUusi`). */
  if (ruudut) ruudut.lapsiPainoi = true;
  tiivistaVuoro(kaari, kuittaus, teko);
  jatkaVuorosta();
}

/* Paneelin tiivistys omana tekonaan, koska luukun 1 vapaaehtoinen
   lisätehtävä (P32) päättyy samalla tavalla mutta EI jatka tarinaa:
   luukku on jo luettu loppuun, kun se alkaa. */
/* ⚠️ TIIVISTYS ON `jaettu.js`:SSÄ (23.12.2026): kuvakirjan tehtävät
   (P10) päättyvät samaan kuittaukseen kuin luukun. */
function tiivistaVuoro(kaari, kuittaus, teko) {
  JOULUJAETTU.tiivistaVuoro(kaari, kuittaus, teko);
}

function jatkaVuorosta() {
  nyky.kohta++;
  // ⚠️ JÄLKEEN-KUVA VAIN LUUKUN VIIMEISEN VUORON JÄLKEEN. Luukussa 2 on
  // kaksi vuoroa, ja kuva kuuluu jälkimmäiseen (pahvinpala nostetaan).
  // Automaattinen näyttö ensimmäisen jälkeen paljastaisi jäljet ennen
  // kuin lapsi on ehtinyt ennustaa.
  /* P146: vuoro voi kantaa kuvan myös itse (`jalkeenKuva`). Luukussa 24
     kuva kuuluu todisteiden jälkeen, ennen lahjan avaamista. */
  var omistaa = nyky.luukku.osat.some(function (x) { return x.jalkeenKuva; })
    ? !!nyky.luukku.osat[nyky.kohta - 1].jalkeenKuva
    : !nyky.luukku.osat.slice(nyky.kohta)
        .some(function (x) { return x.laji === 'vuoro'; });
  if (!omistaa) { jatka(); return; }
  naytaJalkeen(jatka);
}

/* ⚠️ MUUTOSHETKI: KUVA ON TÄRKEÄMPI KUIN TEKSTI (E5, Marko 30.11.2026).
   Korvaa testipalautteen 3 kohdan A3.

   Jälkeen-kuva näytetään KOKO RUUDUN hetkenä luukun päällä, ei pienenä
   vaihdoksena tarinan seassa. Neljä sääntöä:

     1. koko ruutu, luukun päällä
     2. sommittelu sama → ristiinhäivytys · sommittelu eri → zoomaus
        (`luukku.muutos`, lähde `tehtavat.json`/`muutoshetki`)
     3. EI AJASTINTA: kuva jää, kunnes lapsi napauttaa sitä tai «Jatka»
     4. sen jälkeen näkymä on kuittauksessa, ei luukun yläreunassa

   ⚠️ AJASTIN OLI SE, JOKA POISTETTIIN. Aiempi versio odotti 2,4 s ja
   jatkoi itsestään. Lapsi ei ehdi rekisteröidä muutosta vieraassa
   tahdissa, ja hitaalla yhteydellä kuva saattoi ilmestyä vasta kun hetki
   oli jo ohi.

   ⚠️ HETKI MENEE `arkki`-DIALOGIN SISÄÄN, EI `body`YN. `showModal()`
   nostaa dialogin selaimen YLIMPÄÄN KERROKSEEN, jonka yli `z-index` ei
   yllä — bodyyn lisätty peite jäisi luukun alle eikä näkyisi lainkaan. */
function naytaJalkeen(sitten) {
  if (!nyky || nyky.jalkeenNaytetty || !nyky.luukku.kuvaJalkeen) {
    sitten();
    return;
  }
  nyky.jalkeenNaytetty = true;
  nyky.hetkiAuki = true;
  var l = nyky.luukku;
  var rauhallinen = window.matchMedia
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var hetki = document.createElement('div');
  hetki.className = 'muutos muutos--' + (l.muutos === 'zoom' ? 'zoom' : 'haivytys');
  hetki.setAttribute('role', 'button');
  hetki.setAttribute('tabindex', '-1');
  hetki.setAttribute('aria-label', 'Katso mitä tapahtui. Jatka napauttamalla.');

  var kuvat = document.createElement('div');
  kuvat.className = 'muutos__kuvat';
  // Ennen-kuva pohjalle vain häivytyksessä: zoomissa sommittelu on eri,
  // ja kahden eri rajauksen ristiinhäivytys näyttää sekasotkulta.
  if (l.kuva && l.muutos !== 'zoom') {
    var ennen = document.createElement('img');
    ennen.className = 'muutos__kuva muutos__kuva--ennen';
    ennen.src = 'kuvat/' + l.kuva;
    ennen.alt = '';
    kuvat.appendChild(ennen);
  }
  var jalkeen = document.createElement('img');
  jalkeen.className = 'muutos__kuva muutos__kuva--jalkeen';
  jalkeen.alt = l.otsikko || '';
  kuvat.appendChild(jalkeen);
  hetki.appendChild(kuvat);

  /* ⚠️ EI `jatka`: tiedostossa on jo `function jatka()`, ja paikallinen
     `var jatka` peittaa sen koko tasta funktiosta. Tanaan se oli
     harmiton, mutta se on sama ansa joka kaatoi itsetestin 30.11.2026
     (`var virta` vs. `function virta`). Vartija: osa 0. */
  var jatkaNappi = document.createElement('button');
  jatkaNappi.type = 'button';
  jatkaNappi.className = 'muutos__jatka';
  jatkaNappi.textContent = 'Jatka';
  hetki.appendChild(jatkaNappi);

  var suljettu = false;
  var hetkiAjastin = null;
  function sulje() {
    if (suljettu) return;
    suljettu = true;
    if (hetkiAjastin) { clearTimeout(hetkiAjastin); hetkiAjastin = null; }
    if (nyky) { nyky.hetkiAuki = false; nyky.kuvaHetki = Date.now(); }
    document.removeEventListener('keydown', nappain);
    if (hetki.parentNode) hetki.parentNode.removeChild(hetki);
    /* Luukun oma kuva jää muuttuneeseen tilaan: kun lapsi vierittää
       ylös, maailma on se jonka hän juuri muutti. */
    var kuva = document.getElementById('paivakuva');

    /* ⚠️ LASKETTU KOHDISTUS, EI `scrollIntoView`, EIKA SILEA VIERITYS.
       Mitattu 30.11.2026 kahdesti:
         · `block: 'start'` jatti luukun 1 kuittauksen 312 px:n paahan ja
           luukun 2:n ruudun YLAPUOLELLE — dialogin oma siirtyma muuttaa
           lahtokohtaa;
         · `arkki.scrollTo({behavior:'smooth'})` EI LIIKUTA tata dialogia
           lainkaan (1234 -> 1234), kun suora sijoitus toimii (-> 900).
       Suora on tassa myos oikein: lapsi juuri napautti «Jatka». */
    /* `omaVieritys` = viimeisin arvo JONKA ME asetimme. Sita vasten
       erotetaan lapsen oma vieritys meidan omastamme. -1 = emme ole
       viela vierittaneet kertaakaan. */
    var omaVieritys = -1;
    function kohdista() {
      /* ⚠️ KUUNTELUTILASSA KUVA VOITTAA KUITTAUKSEN (Marko 2.12.2026).
         📐 Mitattu: `naytaKuvaKuunnellessa` vieritti kuvan esiin, ja
         tämä toistuva kohdistus veti näkymän heti takaisin kuitattuun
         tehtävään — kuvasta jäi 55 %. Kuittaus on lukijan apu: hän
         haluaa nähdä mitä juuri teki. Kuuntelija katsoo kuvaa, ja
         kertoja kertoo saman asian ääneen. */
      if (kuunnellaan()) { naytaKuvaKuunnellessa(); omaVieritys = arkki.scrollTop; return; }
      var tehdyt = sisus.querySelectorAll('.vuoro--tehty');
      var tehty = tehdyt[tehdyt.length - 1];
      if (!tehty) return;
      var r = tehty.getBoundingClientRect(), a = arkki.getBoundingClientRect();
      arkki.scrollTop = arkki.scrollTop + (r.top - a.top) - 12;
      omaVieritys = arkki.scrollTop;
    }
    /* ⚠️ TOISTUVA KOHDISTUS, EIKA YKSI OIKEA HETKI. Tata yritettiin
       kahdesti yhdella ajoituksella, ja molemmat toimivat VAIN
       toisessa ymparistossa:
         · `requestAnimationFrame` — oikeassa selaimessa oikein, mutta
           rAF ei laukea lainkaan paattomassa selaimessa eika
           taustavalilehdessa (kuittaus jai 1549 px:aan);
         · pelkka `setTimeout(0/150)` — paattomassa oikein, mutta
           oikeassa selaimessa luukun 2 lahikuva kasvoi vasta sen
           jalkeen (kuittaus jai 839 px:aan, ruutu 812).
       Oikea hetki riippuu kuvan koosta ja koneen nopeudesta, eika sita
       voi tietaa etukateen. Siksi kohdistetaan muutaman kerran, kunnes
       asettelu on asettunut — ja lopetetaan heti kun lapsi vierittaa
       itse. Toisto on halpa; arvaus ei ollut. */
    function kohdistaPian() {
      KOHDISTUKSET.forEach(function (ms) {
        setTimeout(function () {
          // Lapsen oma vieritys voittaa aina meidan.
          if (omaVieritys >= 0 && Math.abs(arkki.scrollTop - omaVieritys) > 2) return;
          kohdista();
        }, ms);
      });
    }

    if (kuva) {
      /* ⚠️ KUUNTELIJA ENNEN `src`:ia. `complete`-tarkistus oli arvaus:
         valimuistissa oleva kuva ehti valilla valmiiksi ennen tarkistusta
         ja valilla ei, joten kohdistus ajoittui eri tavalla eri luukuissa. */
      kuva.addEventListener('load', kohdistaPian, { once: true });
      kuva.addEventListener('error', kohdistaPian, { once: true });
      kuva.src = 'kuvat/' + l.kuvaJalkeen;
      /* ⚠️ `--koko` ON PAKKO SAILYTTAA. Paivakuva on rajattu, ja luukussa 2
         jalkien alarivi jai rajauksen ulkopuolelle — lapsi laski silloin
         vaarin. Jalkeen-kuva on se jota katsotaan. */
      kuva.classList.add('paivakuva--koko');
    }
    sitten();
    kohdistaPian();

    /* ⚠️ AJASTIN EI RIITA, JA SE MITATTIIN. Luukun 2 jalkeen-kuva on
       lahikuva: se kasvattaa sisaltoa VASTA kohdistuksen jalkeen, ja
       vieritys rajautui 547 px liian aikaisin — kuittaus jai ruudun
       alapuolelle (839 px, ruutu 812). Yhden 500 ms:n korjauksen jalkeen
       se oli yha 839: arvaus osui vaaraan hetkeen.

       Siksi kuunnellaan kuvan TODELLISTA kokoa eika kelloa. Korjaus
       loppuu heti kun lapsi itse vierittaa — hanen katseensa voittaa
       aina meidan. */
    if (window.ResizeObserver && kuva) {
      var vahti = new ResizeObserver(function () {
        /* ⚠️ VERTAA OMAAN VIERITYKSEEN, EI ALKUTILAAN. `ResizeObserver`
           laukeaa HETI `observe()`-kutsusta, ja ensimmainen versio luki
           silloin MEIDAN oman vierityksemme lapsen vieritykseksi ja
           sulki vahdin — luukku 2 jai 839 px:aan kolmella perakkaisella
           mittauksella. Ennen kuin olemme vierittaneet kertaakaan
           (`omaVieritys < 0`), mitaan ei ole verrattavana. */
        if (omaVieritys >= 0 && Math.abs(arkki.scrollTop - omaVieritys) > 2) {
          vahti.disconnect();
          return;
        }
        kohdista();
      });
      vahti.observe(kuva);
      // Hetken paasta kuva on asettunut, eika vahtia enaa tarvita.
      setTimeout(function () { vahti.disconnect(); }, 2500);
    }
  }
  function nappain(e) {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
      e.preventDefault();
      sulje();
    }
  }
  /* ⚠️ KUUNTELUTILASSA HETKI EI JÄÄ ODOTTAMAAN NAPAUTUSTA (Marko
     2.12.2026: «kun tehtävä on suoritettu, niin tarina jatkuu esim.
     3 sekunnin jälkeen, ellei käyttäjä paina jotain»). Kertoja vie
     tarinaa, ja hiljainen odotus keskellä jaksoa on kuolleena aikaa.

     ⚠️ LUKUTILASSA HETKI EI OLE AJASTETTU, JA SE ON VANHA PÄÄTÖS
     (E5 kohta 3). Lukija etenee omaan tahtiinsa, eikä kuva saa kadota
     kesken katselun. Ero on siis tila, ei mielipide: ajastin on siellä
     missä joku muu pitää tahtia.

     Napautus ja «Jatka» toimivat yhä, ja kumpikin peruu ajastimen. */
  if (kuunnellaan()) {
    hetkiAjastin = setTimeout(sulje, 3000);
  }
  hetki.addEventListener('click', sulje);
  jatkaNappi.addEventListener('click', function (e) { e.stopPropagation(); sulje(); });
  document.addEventListener('keydown', nappain);

  /* ⚠️ SIIRTYMÄ ALKAA VASTA KUN KUVA ON LADATTU. Muuten häivytys ajetaan
     tyhjälle kuvalle ja lapsi näkee mustan ruudun — ja hitaalla yhteydellä
     juuri hän näkisi sen. `onerror` päästää myös rikkoutuneen kuvan läpi:
     mittaus ei saa jumittaa tarinaa. */
  jalkeen.onload = jalkeen.onerror = function () {
    if (rauhallinen) hetki.classList.add('muutos--heti');
    // Kaksi kehystä, jotta selain ehtii maalata alkutilan ennen siirtymää.
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { hetki.classList.add('muutos--kaynnissa'); });
    });
    jatkaNappi.focus();
  };
  jalkeen.src = 'kuvat/' + l.kuvaJalkeen;
  arkki.appendChild(hetki);
}

/* ===================================================== P142 · KUVANVAIHTO
   Marko 21.12.2026 (P142): luukun 22 b-osassa hologrammi näyttää kaksi
   muistoa. Jälkeen-kuva vaihtuu toiseen kohdassa «Sitten kuva vaihtui.»
   pehmeällä ristihäivytyksellä (0,8 s), ja toinen kuva jää näkyviin osan
   loppuun ja tehtävän jälkeiseen näkymään.

   ⚠️ VAIHTOHETKI ON DATAA, EI KOODIA: `luukku.kuvanvaihto.sekunti`
   (lähde `tehtavat.json`/`kuvanvaihto`). Marko antaa tarkan sekunnin, ja
   sen vaihtaminen ei saa vaatia koodimuutosta.

   Yksi vahti, kolme ehtoa:
     1. osan ääni on ladattuna (myös tauolla) → vaihto, kun kohta ≥
        sekunti. Kelaus vaihtohetken ohi on sama asia.
     2. osan ääni loppui, katkesi tai estettiin → vaihto heti
        (lapsi ohitti tai keskeytti äänen)
     3. osan teksti on ruudulla eikä kuunnella → vaihto heti (lukija)
   ⚠️ TAUKO EI OLE KESKEYTYS: kertoja jatkaa samasta kohdasta, ja kuva
   vaihtuu silloin kun lause kuuluu.
   ⚠️ YKSISUUNTAINEN. Kelaus taaksepäin tai osan uusinta ei palauta
   ensimmäistä kuvaa: P142 sanoo «toinen kuva jää näkyviin».
   ⛔ Älä tee tästä luukun 22 ehtoa (`paiva === 22`): vaihto kuuluu dataan,
   ja muilla luukuilla `kuvanvaihto` on null. */
var KUVANVAIHTO_HAIVYTYS = 800;   // ms; sama kuin `.kuvanvaihto` kalenteri.css:ssä

function kuvanvaihto() {
  var v = nyky && nyky.luukku && nyky.luukku.kuvanvaihto;
  if (!v) return null;
  if (!nyky.vaihto) nyky.vaihto = { pala: false, soi: false, tehty: false };
  return v;
}

/* Kantaako luukun tarinaosa (järjestysluku luukussa) vaihdon äänen? */
function kuvanvaihtoPala(jarjestys) {
  var v = kuvanvaihto();
  return !!v && NorsuAani.palanAanet(nyky.luukku.paiva, jarjestys, null)
    .indexOf(v.aani) >= 0;
}

function kuvanvaihtoVahti() {
  var v = kuvanvaihto();
  if (!v || nyky.vaihto.tehty) return;
  if (NorsuAani.nimi() === v.aani) {
    nyky.vaihto.soi = true;
    var k = NorsuAani.kohta();
    if (k && k.sijainti >= v.sekunti) vaihdaKuva();
    return;
  }
  if (nyky.vaihto.soi) { vaihdaKuva(); return; }
  if (nyky.vaihto.pala && !kuunnellaan()) vaihdaKuva();
}

/* Kaikki tarinan kuvat vaihtuvat: päiväkuva ja ruututilan jatkokuva. */
function vaihdaKuva() {
  var v = kuvanvaihto();
  if (!v || nyky.vaihto.tehty) return;
  nyky.vaihto.tehty = true;
  var pehmea = !(window.matchMedia
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  Array.prototype.forEach.call(sisus.querySelectorAll('#paivakuva, .jatkokuva'),
    function (kuva) { ristihaivyta(kuva, 'kuvat/' + v.kuva, pehmea); });
}

/* ⚠️ UUSI KUVA HETI OIKEAAN ELEMENTTIIN, VANHAN KOPIO PÄÄLLE HÄIPYMÄÄN.
   Näin näkymän tila on oikea samalla hetkellä kuin vaihto päätetään,
   vaikka häivytys kestää 0,8 s. Kopio peittää kuvan, kunnes uusi on
   ladattu, ja häipyy vasta sitten: hitaalla yhteydellä lapsi ei näe
   tyhjää kehystä.
   ⚠️ KOPIO ON VIRRASSA NEGATIIVISELLA MARGINAALILLA, EI `position:absolute`.
   Päiväkuvan vanhempi ei ole asemoitu (`.kuvakaari` vain kyltin kanssa),
   ja asemointi siirtäisi kaikki sen absoluuttiset lapset. Ylämarginaali on
   −(kuvan korkeus + kuvan oma alamarginaali) ja alamarginaali palauttaa
   sen, joten kopio osuu kuvan päälle ja viereinen sisältö ei liiku: sama
   tulos tavallisessa lohkossa (marginaalit yhdistyvät) ja flex-sarakkeessa
   (eivät yhdisty). */
function ristihaivyta(kuva, uusi, pehmea) {
  var vanha = kuva.getAttribute('src');
  var lev = kuva.offsetWidth, kork = kuva.offsetHeight;
  if (!pehmea || !vanha || vanha === uusi || !lev || !kork || !kuva.parentNode) {
    kuva.src = uusi;
    return;
  }
  var st = getComputedStyle(kuva);
  var ala = parseFloat(st.marginBottom) || 0;
  var paalle = document.createElement('img');
  paalle.className = 'kuvanvaihto';
  paalle.alt = '';
  paalle.setAttribute('aria-hidden', 'true');
  paalle.src = vanha;
  paalle.style.width = lev + 'px';
  paalle.style.height = kork + 'px';
  paalle.style.marginTop = -(kork + ala) + 'px';
  paalle.style.marginBottom = ala + 'px';
  paalle.style.borderRadius = st.borderRadius;
  paalle.style.objectFit = st.objectFit;
  kuva.parentNode.insertBefore(paalle, kuva.nextSibling);
  var alkanut = false;
  function haivyta() {
    if (alkanut) return;
    alkanut = true;
    /* Tyylin luku ennen luokkaa: siirtymä alkaa peittävästä tilasta.
       ⛔ Ei `requestAnimationFrame`: se ei laukea taustavälilehdessä, ja
       kopio jäisi silloin peittämään uutta kuvaa. */
    void getComputedStyle(paalle).opacity;
    paalle.classList.add('kuvanvaihto--pois');
    setTimeout(function () {
      if (paalle.parentNode) paalle.parentNode.removeChild(paalle);
    }, KUVANVAIHTO_HAIVYTYS + 150);
  }
  kuva.addEventListener('load', haivyta, { once: true });
  kuva.addEventListener('error', haivyta, { once: true });
  kuva.src = uusi;
  setTimeout(haivyta, 4000);    // varaverkko: lataus ei saa jumittaa kopiota
}

function paata() {
  var paiva = nyky.luukku.paiva;
  if (!koettu(paiva)) {
    tila.koetut.push(paiva);
    talleta('-koetut', tila.koetut);
  }
  laske('koettu-' + nro(paiva));   // P12: joka kerta
  /* ⚠️ TAMA ON SE RIVI, JOKA VASTAA LISAARVOKYSYMYKSEEN. `koettu-aani`
     suhteessa `aani`in kertoo, paaseeko kuunteleva lapsi luukun lapi
     useammin vai harvemmin kuin lukeva — eika sita voi paatella muista
     luvuista, koska laskuri ei yhdista tapahtumia toisiinsa. */
  if (kuunnellaan()) laske('koettu-aani-' + nro(paiva));
  /* ⚠️ AINOA PAIKKA, JOSSA KALENTERI PUHUU KAUPASTA. Luukkujen sisällä ei
     ole linkkejä eikä mainoksia; jouluaaton loppukortti on se poikkeus, ja
     se tulee vasta kun koko tarina on luettu. EI 1.12. ehtoa — kortti seuraa
     tarinan loppua, ei kalenteria.
     📝 Teksti on luonnos: Marko sopii lopullisen sanamuodon. */
  if (paiva === 24) {
    var kortti = document.createElement('div');
    kortti.className = 'loppukortti';
    kortti.innerHTML =
      '<h3>Tehtaan tarina jatkuu pöydällä</h3>'
      + '<p>Basso ja Poksi pelaavat mielellään uudelleen — nyt sinun kanssasi.</p>'
      /* ⚠️ MYÖS NÄMÄ UUTEEN VÄLILEHTEEN (P17). Loppukortti tulee vasta
         koko tarinan jälkeen, mutta lapsi voi yhä haluta palata siihen
         — eikä kauppa saa viedä kalenteria pois. Vartija löysi nämä:
         ne olivat jääneet, koska ne syntyvät koodissa eivätkä HTML:ssä. */
      + '<p class="loppukortti__linkit">'
      + '<a href="https://pizzalove.fi" target="_blank" rel="noopener">'
      + 'Tutustu Pizza Love -peleihin</a>'
      + '<a href="https://merkitysten.fi/tuote/pizza-love-korttipeli/'
      + '?utm_source=joulukalenteri&amp;utm_medium=loppukortti" '
      + 'target="_blank" rel="noopener">Kauppaan</a></p>'
      + '<p class="loppukortti__nimi">'
      + '<a href="https://merkitysten.fi" target="_blank" rel="noopener" aria-label="Merkitysten">'
      + '<img src="kuvat/merkitysten-logo.svg" alt="" width="314" height="110"></a></p>';
    if (ruudut) ruutuOsio('jatko');     // P72: loppukortti on Jatkon loppua
    virta().appendChild(kortti);
  }

  lisatehtavanTarjous();

  /* Värityskuva ja «Sulje luukku» ovat luukun viimeinen ruutu (P60
     kohta 1.6). ⛔ Älä yhdistä tätä koukkuun: koukkukysymykset jäävät
     mieleen huomiseen, eikä niiden viereen kuulu tulostusnappi. */
  if (ruudut) ruutuOsio('varitys');
  var loppu = document.createElement('div');
  loppu.className = 'vuoro__apu vuoro__apu--loppu';
  varityskuva(loppu);
  var n = document.createElement('button');
  n.className = 'nappi';
  n.textContent = 'Sulje luukku';
  n.addEventListener('click', function () { arkki.close(); });
  loppu.appendChild(n);
  virta().appendChild(loppu);
  if (!kuvanHetki()) vierita(loppu);
  piirraLauta();
}

/* P46 · paivan varityskuva luukun lopussa (Marko 3.12.2026:
   «Tamahan on lasta osallistava asia, eika mainos»).

   ⚠️ KUVA ON SIINA, EI NAPIN TAKANA (Marko 3.12.2026 illalla:
   «onko siina jarkea, etta Kalenteri tarjoaisi varityskuvaa oletuksena
   tarinan jalkeen»). 📐 Syy on mitattu: nappi «Avaa varityskuva» sai
   luokat `.lisatehtava .nappi` JA `.nappi--kevyt`, ja selain poimi
   niista eri ominaisuudet — laatikon ja kehyksen edellisesta,
   ALLEVIIVAUKSEN, 13,5 px:n ja 8 px:n kulman jalkimmaisesta. Se nayttaa
   linkilta laatikossa, eli silta minka Marko kielsi luukun sisalta
   29.11. Oletuksena nakyva kuva poistaa koko napin.
   ⛔ Ala lisaa tanne «Avaa»- tai «Sulje kuva» -nappia: juuri
   nappirimpsusta valitettiin («tama nappien kokonaisuus ei ole nyt
   hyva»), ja kolmas nappi palauttaisi sen.

   ⚠️ RUUDULLE ESIKATSELU, TULOSTUKSEEN ISO. 📐 Mitattu 3.12.2026:
   esikatselu 55–69 kt, tulostusarkki 218–273 kt. Arkki haetaan vasta
   kun joku painaa Tulosta, joten luukku ei kanna sita turhaan — ja
   nayttokokoinen kuva olisi A4:lla rakeinen.

   ⛔ `varitys-NN` EI OLE ENAA MITTARI. Kun kuva nakyy aina, se mittaisi
   samaa kuin `avaus`. Teon mittaa `tulostus-NN`. Avain on yha palvelimen
   valkolistassa, mutta sita ei laheteta.

   ⚠️ Kuva on jokaiselle luukulle (24/24), joten ehtoa «onko kuvaa» ei
   ole. Jos kuvia joskus puuttuu, ehto on lisattava tahan — muuten lapsi
   saa tyhjan laatikon. Vartija: `joulukoe.py` osa 1. */
function varityskuva(rivi) {
  var n = nro(nyky.luukku.paiva);
  var otsikko = nyky.luukku.otsikko;
  var laatikko = document.createElement('section');
  laatikko.className = 'varitys';
  laatikko.setAttribute('aria-label', 'Värityskuva');
  var kuva = document.createElement('img');
  kuva.className = 'varitys__kuva';
  kuva.src = JOULUTULOSTUS.esikatseluPolku(n);
  kuva.width = 560; kuva.height = 792;
  kuva.loading = 'lazy';
  kuva.alt = 'Värityskuva: ' + (otsikko || '');
  var ohje = document.createElement('p');
  ohje.className = 'varitys__ohje';
  ohje.textContent = 'Tulosta kuva A4-paperille ja väritä se.';
  laatikko.appendChild(kuva);
  laatikko.appendChild(ohje);
  virta().appendChild(laatikko);

  /* ⚠️ TULOSTUSNAPPI SAMAAN RIVIIN «Sulje luukku» -napin kanssa, ei
     omaan laatikkoonsa. `.vuoro__apu` on jo flex-rivi, joten luukun
     loppuun jaa yksi rivi ja kaksi samanmuotoista nappia.
     ⚠️ NAPPI, EI LINKKI: tiedostolinkki vei kotivalikon sovelluksessa
     umpikujaan (Marko 3.12.2026). */
  var tulosta = document.createElement('button');
  tulosta.type = 'button';
  tulosta.className = 'nappi nappi--vaalea';
  tulosta.setAttribute('data-arkki', n);
  tulosta.textContent = 'Tulosta';
  tulosta.addEventListener('click', function () {
    /* Marko 3.12.2026: «Tahan pitaa sitten myos tehda laskuri, etta
       kuinka moni sita kayttaa.» ⛔ Ei kerro, tuliko paperia — sita
       selain ei kerro. */
    laske('tulostus-' + n);
    JOULUTULOSTUS.tulosta(n, otsikko);
  });
  rivi.appendChild(tulosta);
}

/* P32 · vapaaehtoinen lisatehtava luukun lopussa, koukun jalkeen.

   ⚠️ TARJOUS, EI TEHTAVA. Luukku on tassa kohtaa jo koettu ja tarina
   luettu; tama ei vaikuta mihinkaan muuhun eika jaa kenellekaan
   tekematta. Siksi se ei ole `osat`-listan vuoro vaan oma nappinsa:
   vuorona se olisi kasvattanut `nyky.kohta`a ja ajanut luukun lopun
   toiseen kertaan.

   Lahde on luukun oman tehtavan `lisatehtava`-kentta, eli sisalto on
   `tehtavat.json`:issa — koordinaattori muokkaa tekstit ja kivien
   paikat siella, ei taalla. */
function lisatehtavanTarjous() {
  var lisa = null;
  nyky.luukku.osat.forEach(function (o) { if (o.lisatehtava) lisa = o.lisatehtava; });
  if (!lisa || nyky.lisaAvattu) return;
  /* ⚠️ ALA TARJOA TEHTAVAA JOTA EI OLE. Lisatehtavia on nyt kaksi lajia
     (luukku 1: valokivet, luukku 4: kassakaapin lukko), ja tuntematon
     `laji` tarkoittaisi nappia joka avaa tyhjan paneelin. Hiljainen
     puuttuminen on parempi kuin nappi joka ei tee mitaan. */
  if (!window.TEHTAVAT[lisa.laji]) return;

  var paiva = nyky.luukku.paiva;
  /* P72 kohta 1: lisatehtava on «samassa kohdassa kuin vieritettavassa
     nakymassa», eli Jatko-osion lopussa — ei oma osionsa. */
  if (ruudut) ruutuOsio('jatko');
  var rivi = document.createElement('div');
  rivi.className = 'lisatehtava';

  /* ⚠️ KORTTI, EI PILLERI (P57, Marko 4.12.2026 puhelimella: hän ei
     huomannut lisätehtävää lainkaan). Kermanvärinen pilleri «Lisätehtävä:
     Avaa pizzaholvi» hukkui luukun loppuun, silmä hyppäsi värityskuvaan,
     eikä napista näkynyt mitä siinä tehdään. Nyt sama paikka on kortti:
     vasemmalla pieni kuva, oikealla kertojan houkuttelulause ja sen alla
     PÄÄNAPPI — lisätehtävä on luukun loppuosan ainoa uusi asia.
     ⚠️ Sisältö on `tehtavat.json`:issa (`korttiKuva`, `korttiLause`,
     `korttiNappi`), ei täällä. ⛔ Jos kuvaa ei ole, korttiin ei piirretä
     mitään sen tilalle (P47 / tyylisääntö 7b) — kortti toimii ilman. */
  var kortti = document.createElement('div');
  kortti.className = 'lisakortti';
  if (lisa.korttiKuva) {
    var kuva = document.createElement('img');
    kuva.className = 'lisakortti__kuva';
    kuva.src = 'kuvat/' + lisa.korttiKuva;
    kuva.alt = '';
    kuva.loading = 'lazy';
    kortti.appendChild(kuva);
  }
  var teksti = document.createElement('div');
  teksti.className = 'lisakortti__teksti';
  if (lisa.korttiLause) {
    var lause = document.createElement('p');
    lause.className = 'lisakortti__lause';
    lause.textContent = lisa.korttiLause;
    teksti.appendChild(lause);
  }
  var n = document.createElement('button');
  n.type = 'button';
  /* PÄÄNAPPI (kultainen pilleri). ⚠️ Tässä oli `nappi--vaalea`, ja sitä
     ennen `.nappi--kevyt`, joka näytti linkiltä laatikossa (mitattu
     3.12.2026). «Tulosta» ja «Sulje luukku» jäävät kortin alle omaan
     tyyliinsä, joten kortin nappi on ainoa päänappi luukun lopussa. */
  n.className = 'nappi';
  n.textContent = lisa.korttiNappi || lisa.nappi || 'Lisätehtävä';
  n.addEventListener('click', function () {
    nyky.lisaAvattu = true;
    /* ⚠️ PANEELI TULEE TARJOUKSEN PAIKALLE, EI VIRRAN LOPPUUN. Appendilla
       se putosi «Sulje luukku» -napin ALAPUOLELLE, ja luukun lopetusnappi
       jai keskelle tehtavaa. */
    var kohta = rivi.nextSibling;
    rivi.remove();
    avaaLisatehtava(lisa, paiva, kohta);
  });
  teksti.appendChild(n);
  kortti.appendChild(teksti);
  rivi.appendChild(kortti);
  if (tila.lisat.indexOf(paiva) >= 0) {
    var t = document.createElement('p');
    t.className = 'lisatehtava__tehty';
    /* ⚠️ TEKSTI DATASTA. Tassa luki «Olet löytänyt kaikki kymmenen.»,
       mika on luukun 1 valokivitehtava — ja sama rivi olisi luvannut
       luukun 4 kassakaapista, etta lapsi on loytanyt kymmenen kivea. */
    t.textContent = lisa.tehty || lisa.kuittaus || 'Tehty.';
    rivi.appendChild(t);
  }
  virta().appendChild(rivi);
}

function avaaLisatehtava(lisa, paiva, kohta) {
  var kaari = document.createElement('section');
  kaari.className = 'vuoro';
  kaari.setAttribute('aria-label', 'Lisätehtävä');
  if (lisa.ohje) {
    var ohje = document.createElement('p');
    ohje.className = 'vuoro__ohje';
    ohje.textContent = lisa.ohje;
    kaari.appendChild(ohje);
  }
  var paikkaTeholle = document.createElement('div');
  kaari.appendChild(paikkaTeholle);
  if (kohta && kohta.parentNode === virta()) virta().insertBefore(kaari, kohta);
  else virta().appendChild(kaari);
  vierita(kaari);

  /* ⚠️ LAJI RATKAISEE, EI KIINTEA NIMI. Tassa kutsuttiin `kaikkiKivet`ia
     nimella, joten luukun 4 kassakaapille olisi avautunut luukun 1
     valokivitehtava — ja koska molemmat ovat lisatehtavia, mikaan ei
     olisi kaatunut. Sama kuvio kuin paatehtavissa (`o.tehtava || o.laji`). */
  window.TEHTAVAT[lisa.laji](paikkaTeholle, lisa, nyky.luukku, function () {
    /* ⚠️ EI `vuoroValmis`: se jatkaisi tarinaa, joka on jo luettu
       loppuun. Paneeli tiivistyy samalla tavalla, mutta siihen se jaa. */
    if (!nyky) return;
    if (tila.lisat.indexOf(paiva) < 0) {
      tila.lisat.push(paiva);
      talleta('-lisat', tila.lisat);
    }
    tiivistaVuoro(kaari, lisa.kuittaus);
  }, apuvalineet());
}

/* ⚠️ JÄLKEEN-KUVA SAA HETKENSÄ. Luukun 1 tärkein hetki on syttyvä lyhty,
   ja aiemmin jatkoteksti vei katseen samalla sekunnilla — lapsi ei nähnyt
   sitä kertaakaan. Tämän ikkunan ajan mikään lisätty osa ei vieritä: teksti
   ilmestyy paikalleen, mutta katse jää kuvaan. */
/* ⚠️ HETKEN AIKANA MIKAAN MUU EI SAA VIEDA KATSETTA. `lisaaTarina` ja
   `paata` vierittavat omiin kohtiinsa; muutoshetken aikana ne lisaavat
   sisaltoa sen ALLE, eika kumpikaan saa liikuttaa nakymaa.
   ⚠️ Kun ajastin poistui (E5), tama ehto jai hetkeksi pysyvasti
   epatodeksi — ja silloin «Sulje luukku» veti nakyman pohjalle juuri kun
   lapsi oli palaamassa kuittaukseen. Mitattu 30.11.2026. */
function kuvanHetki() {
  if (!nyky) return false;
  if (nyky.hetkiAuki) return true;
  return !!(nyky.kuvaHetki && Date.now() - nyky.kuvaHetki < 1500);
}

function vierita(e, kohdistus) {
  if (!e.scrollIntoView) return;
  /* ⚠️ RUUTUTILASSA `scrollIntoView` SIIRTÄISI RATAA VAAKASUUNNASSA.
     Rata on `overflow:hidden`, mutta piilotettu laatikko on silti
     vieritettävissä koodista — ja silloin näkyvä ruutu ja pisterivi
     olisivat eri mieltä siitä, mikä vaihe on menossa. Vieritetään siis
     vain ruudun omaa pystysuuntaa. */
  if (ruudut) {
    /* ⚠️ VIERITETTAVA LAATIKKO ON ARKKI, EI RUUDUN SISUS (P72 kohta 3).
       🔴 TASSA ETSITTIIN 7.12.2026 ASTI «ensimmainen esi-isa jolla on
       `overflow-y:auto`» ja palattiin tyhjin kasin jos sellaista ei
       loytynyt `.ruutu`un asti. P72 poisti sisakkaiset vieritysalueet,
       joten ehto ei enaa osunut yhteenkaan laatikkoon — eika mikaan
       vierittynyt. 📐 Mitattu: luukkujen 4 ja 6 kuittaus jai ruudun
       ylapuolelle (−20 ja −45 px) vaikka arkissa oli 1 148 px
       vieritettavaa. ⛔ Ala palauta hakua: yksi vieritysalue on nyt
       saanto, ja haku loytaisi uudelleen vain sellaisen jota ei pitaisi
       olla. */
    var pesa = arkki;
    if (!pesa || pesa.scrollHeight <= pesa.clientHeight + 1) return;
    var r = e.getBoundingClientRect(), pr = pesa.getBoundingClientRect();
    var kohde = pesa.scrollTop + (r.top - pr.top)
      - (kohdistus === 'start' ? 8 : Math.max(0, (pr.height - r.height) / 2));
    kohde = Math.max(0, kohde);
    try { pesa.scrollTo({ top: kohde, behavior: 'smooth' }); }
    catch (x) { pesa.scrollTop = kohde; }
    return;
  }
  try { e.scrollIntoView({ behavior: 'smooth', block: kohdistus || 'nearest' }); }
  catch (x) { e.scrollIntoView(); }
}

/* Tehtävien käytettävissä oleva vähimmäisrajapinta. Tehtävä ei kosketa
   localStorageen eikä tarinaan suoraan. */
function apuvalineet() {
  return {
    taytteet: T.taytteet,
    toive: function () { return tila.toive; },
    tallennaToive: function (arvot) {
      tila.toive = arvot.slice(); talleta('-toivepizza', tila.toive);
    },
    /* Luukun 24 lahja (P147): tehtiinkö toive luukussa 2 vai vasta nyt? */
    toiveLuukusta2: function () { return koettu(2); },
    tallennaLauseke: function (s) {
      tila.lauseke = s; talleta('-lauseke', s);
    },
    // Luukku 5: lapsen tekemät kympit säilyvät, kun luukku avataan
    // uudelleen — muuten oma työ katoaisi näkyvistä.
    lueKympit: function () { return (tila.kympit || []).slice(); },
    tallennaKympit: function (lista) {
      tila.kympit = lista.slice(); talleta('-kympit', tila.kympit);
    },
    luettelo: luettelo,
    isoAlku: isoAlku,
    // Tehtävä voi näyttää jälkeen-kuvan itse, jos se kuuluu keskelle
    // vuoroa (luukku 2: pahvinpala nostetaan ennen Poksin repliikkiä).
    naytaJalkeen: naytaJalkeen,
    rauhallinen: function () {
      return !!(window.matchMedia
        && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    },
    /* Robotin yhtälö SANOINA (P91 kohta 6): `robotti/kahdeksan`,
       `robotti/yhta-suuri`, … ⚠️ EI `soitaOhje`a, vaikka molemmat
       soittavat tehtävän ääntä: ohje saa «Kuuntele uudelleen» -napin, ja
       se nappi lupaisi ohjeen mutta soittaisi viimeisimmän yhtälön.
       Puuttuva tiedosto on hiljaisuus (P36), joten tämä toimii myös
       silloin kun vain osa sanoista on äänitetty. */
    soitaSanat: function (nimet) {
      /* ⚠️ PALAUTTAA `false` EIKA LUPAUSTA kun aani on pois. Kutsuja
         odottaa lauseen loppua (P92 kohta 4), ja heti tayttyva lupaus
         nayttaisi silta kuin lause olisi jo soinut — pizza paistuisi
         ensimmaisella mikrotehtavalla eika 0,52 s:n kohdalla. */
      if (!tila.aani || !nimet || !nimet.length) return false;
      /* P92 kohta 1: 0,1 s sanojen valiin, 0,3 s ennen viimeista
         (`robotti-ilmoitti`), ja P92 kohta 2: 0,4 s hiljaisuus jonon
         alkuun, koska naista tiedostoista se on leikattu pois. */
      return NorsuAani.jono(nimet, function (nimi, i) {
        return i === nimet.length - 2 ? 300 : 100;
      }, 400);
    },
    /* Tehtävän oma kaiutinnappi (P147): lapsi pyysi ääntä, joten se soi
       myös silloin, kun kertoja on pois päältä. */
    soitaNappi: function (nimi) {
      return lapsiSoitto(function () { NorsuAani.avaa(); return NorsuAani.soita(nimi); });
    },
    /* 🔴 ONKO TÄTÄ ÄÄNTÄ OLEMASSA? (P93 A.2) Tehtävä joka ketjuttaa
       ohjeen jälkeen toisen äänen EI saa ilmoittaa ohjeeksi nimeä, jota
       ei ole äänitetty: «Kuuntele uudelleen» soittaa aina SEN ohjeen joka
       on nyt voimassa, joten puuttuva nimi tekisi napista mykän.
       ⛔ Älä käytä tätä soittamisen ehtona — puuttuva tiedosto on jo
       hiljaisuus (P36). Tämä on olemassa napin takia. */
    onkoAani: function (nimi) {
      if (!nimi || typeof NorsuAani === 'undefined') {
        return Promise.resolve(false);
      }
      return NorsuAani.onko(nimi);
    },
    /* Tehtävän oma ohjeääni (P62 kohta 8). ⚠️ Ehto on `tila.aani`, EI
       `kuunnellaan()`: jälkimmäinen vaatii että luukulla on kertojan
       äänitys, ja tehtäväohje voi olla olemassa ennen sitä. Puuttuva
       tiedosto on hiljaisuus (`NorsuAani`), joten tehtävä toimii ennen
       kuin ääniä on äänitetty. */
    soitaOhje: function (nimi) {
      /* 🔴 NAPPI SYNTYY VAIKKA AANI OLISI JUURI NYT POIS (P76 kohta 2).
         📐 Mitattu 7.12.2026: `ohjeToisto` oli taman `return`in ALAPUOLELLA,
         joten koko nappi riippui siita onko aani PAALLA sina hetkena kun
         ohje ilmoitetaan. Lapsi joka laittaa aanen paalle kesken tehtavan
         ei saanut nappia lainkaan — eika sita huomannut kukaan, koska
         paaton selain ei soita mitaan ja nappi oli silloin aina poissa.
         Nakyvyys on CSS:n asia (`arkki--ei-aania`), ei DOMin. */
      if (ruudut && nimi) ohjeToisto(nimi);
      if (!tila.aani || !nimi) return Promise.resolve(false);
      /* ⚠️ RUUTUTILASSA OHJE ON TEHTAVA-OSION AANI (P72 kohta 5). Tehtava
         syntyy heti kun tarinan alkuosa on luettu, mutta lapsi on viela
         Alku-osiossa — ja ilman tata ohje puhuisi paivakuvan paalla.
         ⛔ Ala siirra kutsua tehtavan sisalla: tehtava ei tieda osioista,
         ja sama vika syntyisi uudelleen jokaisessa uudessa tehtavassa. */
      if (ruudut) {
        ohjeToisto(nimi);
        return osioAani('tehtava', function () { return ohjeNyt(nimi); });
      }
      return ohjeNyt(nimi);
    }
  };

  /* ⚠️ MYOS TEHTAVAOSIOSSA ON «KUUNTELE UUDELLEEN» (P72 kohta 5): osioon
     palatessa aani ei ala itsestaan, joten ohjeen on saatava kuulla
     uudelleen. ⛔ Ei nappia per vaihe: yksi nappi, joka soittaa SEN
     ohjeen joka on nyt voimassa — muuten tehtavan loppuun kertyisi
     rivi vanhentuneita ohjeita. */
  function ohjeToisto(nimi) {
    var osio = ruudut && ruudut.osiot['tehtava'];
    if (!osio) return;
    osio.ohjeNimi = nimi;
    if (osio.toisto) return;
    /* ⚠️ NAPPI OHJERIVILLE, EI OSION LOPPUUN (P76 kohta 2). `.palaute` on
       YKSI pysyva kentta, jonka tekstin `kerro()` vaihtaa vaiheittain —
       siksi nappi kestaa ohjeen vaihtumisen kun se on kentan SISARUS
       rivikaareessa. ⛔ Ei nappia `.palaute`n sisaan: `kerro` kirjoittaa
       `textContent`in, joka pyyhkii lapset.
       ⚠️ Ja lukko jaa auki jos kentta puuttuu: osa tehtavista ilmoittaa
       ohjeen ennen kuin palautekentta on rakennettu, ja silloin nappi on
       luotava vasta seuraavalla ohjeella — latchaus tassa kohdassa jattaisi
       luukun kokonaan ilman nappia. */
    kiinnitaOhjeToisto(osio, 0);
  }

  /* 🔴 OHJE ILMOITETAAN ENNEN KUIN PALAUTEKENTTA ON OLEMASSA. 📐 Mitattu
     7.12.2026: ensimmainen versioni loi napin vain jos `.palaute` loytyi
     heti, ja uusi vaite huusi KAIKISTA 24 LUUKUSTA «ohjeen kortissa ei ole
     nappia» — tehtavan DOM rakennetaan vasta ohjekutsun jalkeen. ⛔ Ala
     palauta kertayritysta: nappi jaisi pois jokaisesta luukusta, ja
     ilman tata vaitetta se olisi ollut hiljaista.
     Yritys toistuu rajatusti: 25 x 60 ms. Raja on olemassa siksi, etta
     tehtava jolla EI ole palautekenttaa ei jattaisi ikuista ajastinta. */
  function kiinnitaOhjeToisto(osio, yritys) {
    if (!osio || osio.toisto) return;
    var pal = osio.sisus && osio.sisus.querySelector('.palaute');
    if (!pal || !pal.parentNode) {
      if (yritys < 25) {
        setTimeout(function () { kiinnitaOhjeToisto(osio, yritys + 1); }, 60);
      }
      return;
    }
    osio.toisto = true;
    var rivi = document.createElement('div');
    rivi.className = 'ohjerivi';
    pal.parentNode.insertBefore(rivi, pal);
    rivi.appendChild(pal);
    rivi.appendChild(ruutuToistoNappi(function () { ohjeNyt(osio.ohjeNimi); }));
  }

  /* Ohjeen soitto ilman osioporttia: kertoja ensin (P70 kohta 1). */
  function ohjeNyt(nimi) {
      return NorsuAani.onko(nimi).then(function (on) {
        if (!on) return false;
        /* P70 kohta 1: kertoja ensin. ⚠️ Vain UUSIN ohje jaa jonoon —
           jos lapsi on ehtinyt seuraavaan vaiheeseen, vanhentunutta
           ohjetta ei soiteta lainkaan. */
        if (kertojaKaynnissa > 0) {
          return new Promise(function (valmis) {
            if (odottavaOhje) odottavaOhje.valmis(false);
            odottavaOhje = { nimi: nimi, valmis: valmis };
          });
        }
        return NorsuAani.soita(nimi);
      });
  }
}

/* ⚠️ `close` EI TULE HETI. Selain lähettää sen omana tehtävänään, siis
   vasta seuraavalla kierroksella — ja jos lapsi on siinä välissä ehtinyt
   avata uuden luukun, tämä nollaisi juuri avatun luukun tilan. Silloin
   kaikki napit näyttäisivät toimivan, mutta tarina ei etenisi.
   `arkki.open` kertoo, onko luukku jo uudelleen auki. */
arkki.addEventListener('close', function () {
  // ⚠️ Kertoja ei saa jäädä puhumaan suljetulle luukulle.
  kertojaKatkaise(true);
  if (!arkki.open) nyky = null;
  piirraLauta();
});

/* ---------------------------------------------------------- itsetesti */
function koeAjo() {
  var vaitteita = 0, virheet = [];
  function vaite(ehto, teksti) {
    vaitteita++;
    if (!ehto) virheet.push(teksti);
  }

  /* ⚠️ KIINNI JÄÄNYT HEITTO ON VIKA, VAIKKA RUUTU NÄYTTÄISI OIKEALTA.
     📐 Mitattu 4.12.2026 (P64): `vierita()` ei ole olemassa `tehtavat.js`:n
     näkyvyysalueessa, ja kutsu heitti `ReferenceError`in joka kerta kun
     luukun 6 vaihe vaihtui. Kutsu oli funktion VIIMEINEN lause, joten
     mikään näkyvä ei rikkoutunut — ja kävely oli vihreä koko ajan.
     ⛔ Tämä ei korvaa yhtäkään väitettä: se vain kertoo, että jokin
     käsittelijä kaatui matkalla. */
  var kaatumiset = [];
  window.addEventListener('error', function (ev) {
    kaatumiset.push((ev.message || 'virhe') + ' @ '
                    + (ev.filename || '?').split('/').pop() + ':' + (ev.lineno || 0));
  });
  window.addEventListener('unhandledrejection', function (ev) {
    kaatumiset.push('lupaus hylättiin: ' + ((ev.reason && ev.reason.message) || ev.reason));
  });

  /* ⚠️ AANITILAN ASETTELU MITATAAN KAHDESTA LUUKUSTA, JA RAJA ON MITATTU.
     Tassa oli ennen 6.12.2026 yksi lippu ja ehto `paiva === 2`, eli
     aanitilan asettelu mitattiin TASAN YHDESTA luukusta — ja P68 oli
     nimenomaan aanitilan vika, jonka Marko nakyi luukussa 6.
     Aanitys on luukuilla 1-7 (32 tiedostoa). Kattavuutta yritettiin
     nostaa kuuteen, ja 📐 mittaus kertoi hinnan: luukkujen 3-5 mittaus
     vei KAKSI luukun 6 mutaatiota («tomaatti menee siniseen keltaisen
     vuorolla», «vaara vuoro moittii lasta»). Ne eivat kaatuneet vaan
     jaivat AJAMATTA — koko koe oli vihrea ja sokea. Syy: aanikytkimen
     napautus, 800 ms:n odotus ja saman askeleen uudelleenajo vievat
     myohempien luukkujen vedot eri tilaan. `tila.teksti`n palautus
     kokeiltiin eika se auttanut.
     Luukku 1 jaa pois omasta syystaan: sen lisatehtavan (P32) lyhty palaa
     noin sekunnin ennen kuin paneeli tiivistyy, ja mittauksen
     pysahtyminen siihen kaatoi aivan toisen vaitteen.
     Mitattavat ovat siis 2 ja **7** — luukku 7 aukeaa 7.12.
     ⛔ ALA LISAA LUUKKUJA TAHAN AJAMATTA `--mutaatiot --vain="luukun 6"`:
     kattavuuden kasvattaminen voi maksaa jo olemassa olevia vartijoita,
     ja hinta nakyy VAIN mutaatiossa. */
  var KUUNTELU_OHI = [1, 3, 4, 5, 6];
  /* 📐 LATTIA, MITATTU — EI ARVATTU (8.12.2026). Luukkujen 8 ja 9 aanet
     saapuivat, ja mitattu kattavuus nousi 2:sta neljaan (luukut 2, 7, 8,
     9). Odotusta ei nostettu samalla, joten vartija loystyi hiljaa:
     mutaatio joka poisti luukun 7 mittauksesta lapaisi, koska jaljelle
     jai yha kolme. ⚠️ Luku on LATTIA: uusi aanitetty luukku nostaa
     kattavuutta eika riko tata, mutta kadonnut mittaus huomataan.
     ⛔ Ala laske tata «paastaksesi eteenpain» — silloin se mittaa vain
     sita mita juuri nyt sattuu toimimaan. */
  /* 📐 NOSTETTU 4 -> 5 (9.12.2026). Luukun 10 ohjeaani saapui, ja mitattu
     kattavuus nousi luukkuihin 2, 7, 8, 9 ja 10. Lattia jai hetkeksi
     neljaan, ja juuri silloin mutaatio «kuuntelutila mitataan vain yhdesta
     luukusta» (joka poistaa luukun 7 mittauksesta) LAPAISI: jaljelle jai
     yha nelja. Vartija loystyi siis hiljaa saman lisayksen seurauksena,
     joka paransi kattavuutta — tasan se, mista alla oleva kommentti
     varoittaa. Mitattu nostamalla luku 99:aan ja lukemalla vaitteen
     tulostama lista, ei arvaamalla. */
  /* 📐 MITATTU 10.12.2026: kuuntelutilassa mitataan kuusi luukkua
     (2, 7, 8, 9, 10, 11). Luku oli `5` siitä asti kun sääntö kirjoitettiin
     luukun 7 aikaan, ja kalenterin kasvaessa se lakkasi sitomasta: koko
     mutaatio «kuuntelutila mitataan vain yhdestä luukusta» meni läpi,
     koska viisi jäljelle jäävää luukkua riitti yhä. Vartija oli siis
     kuollut eikä kukaan nähnyt sitä — ainoa oire oli vihreä.
     ⚠️ NOSTA TÄTÄ kun uusi luukku saa kuuntelutilassa mitattavan
     tehtävän. ⛔ Älä laske: silloin vaimennat saman vartijan uudelleen. */
  /* 📐 NOSTETTU 6 -> 7 (12.12.2026). Luukun 12 uuni tuli mukaan, ja sama
     vaimennus toistui KOLMANNEN kerran: mutaatio «kuuntelutila mitataan
     vain yhdestä luukusta» läpäisi, koska kuusi jäljelle jäävää riitti.
     Mitattu kuten edellinenkin, nostamalla luku 99:ään ja lukemalla
     väitteen tulostama lista.
     📐 13.12.2026: **9** (2, 7, 8, 9, 10, 11, 12, 13, 14). Luukun 13 ääni
     on saapunut — tässä luki 8.12. että `luukku-13-a.m4a` puuttuu — ja
     luukku 14 tuli mukaan P111:n myötä.
     ⚠️ JA LATTIA OLI LÖYSTYNYT JUURI NIIN KUIN YLLÄ VAROITETAAN: lattia
     jäi 7:ään, kun mitattu kattavuus nousi 9:ään, ja kahden luukun vara
     söi vartijan — mutaatio «kuuntelutila mitataan vain yhdesta luukusta»
     (joka poistaa luukun 7 mittauksesta) meni koko sarjassa läpi. Se EI
     näkynyt tavallisessa ajossa, koska väite oli tosi; vain mutaatio
     kertoi. Nosta tämä luku samalla kun kattavuus nousee. */
  var KUUNTELU_ODOTUS = 9;
  var koePalautaAani = koeAaniHiljaiseksi();

  // 1 · data
  vaite(T.luukut.length === 24, 'luukkuja ei ole 24');
  vaite(T.paikat.length === 24, 'luukkupaikkoja ei ole 24');
  vaite(T.vaiheet.length === 5, 'vaiheita ei ole 5');
  vaite(T.taytteet.length === 10, 'täytteitä ei ole 10');
  var vuoroja = 0;
  T.luukut.forEach(function (l) {
    vaite(!!l.otsikko, 'luukulta ' + l.paiva + ' puuttuu otsikko');
    vaite(l.osat.length > 0, 'luukku ' + l.paiva + ' on tyhjä');
    vaite(l.osat.some(function (o) { return o.laji === 'tarina'; }),
          'luukussa ' + l.paiva + ' ei ole tarinaa');
    l.osat.forEach(function (o) {
      if (o.laji === 'vuoro') {
        vuoroja++;
        vaite(!!window.TEHTAVAT[o.tehtava || o.laji],
              'luukku ' + l.paiva + ': tehtävää ' + o.tehtava + ' ei ole');
      } else {
        // ⚠️ Työryhmän ohjausmerkinnät eivät kuulu lapselle: merkintä,
        //    osan otsikko eikä osan tunnetila.
        vaite(o.html.indexOf('LAPSEN VUORO') < 0 && o.html.indexOf('VARAPOLKU') < 0,
              'luukku ' + l.paiva + ': ohjemerkintä vuotaa näkyviin');
        vaite(o.html.indexOf('Tunnetila:') < 0,
              'luukku ' + l.paiva + ': osan tunnetila vuotaa näkyviin');
        vaite(!/OSA\s+[IVX]+\s/.test(o.html),
              'luukku ' + l.paiva + ': osan otsikko vuotaa näkyviin');
      }
    });
  });
  /* ⚠️ LUKU ON KASIN YLLAPIDETTY, JA SE ON TARKOITUS: se on ainoa vartija
     sille, etta lapsen vuoro katoaa kasikirjoituksesta huomaamatta. Jos
     laskisimme luvun samasta lahteesta, vaite todistaisi vain itsensa.
     25 → 26 luukun 23 salapoliisitehtavan myota (koordinaattorin paatos
     P5, 30.11.2026). */
  vaite(vuoroja === 26, 'lapsen vuoroja on ' + vuoroja + ', pitäisi olla 26');

  // 2 · paikkamerkit korvautuvat AINA, myös ilman tallennettua toivetta
  var vanhaToive = tila.toive;
  [null, [], [10, 3], [1, 2, 10]].forEach(function (t) {
    tila.toive = t;
    T.luukut.forEach(function (l) {
      l.osat.forEach(function (o) {
        if (o.laji !== 'tarina') return;
        var s = korvaaPaikkamerkit(o.html);
        vaite(s.indexOf('{') < 0,
              'luukku ' + l.paiva + ': paikkamerkki jäi korvaamatta (toive=' + JSON.stringify(t) + ')');
      });
    });
  });
  tila.toive = [10, 3];
  vaite(toivepizzaTeksti(false) === 'ananasta ja kalaa',
        'luettelo ei ole arvojärjestyksessä: ' + toivepizzaTeksti(false));
  vaite(toivepizzaTeksti(true) === 'Ananasta ja kalaa', 'iso alkukirjain puuttuu');
  tila.toive = [1, 2, 10];
  vaite(toivepizzaTeksti(false) === 'oliivia, tomaattia ja kalaa',
        'kolmen luettelo väärin: ' + toivepizzaTeksti(false));
  tila.toive = [];
  vaite(toivepizzaTeksti(false) === T.paikkamerkit.TOIVEPIZZA_tyhja_pieni,
        'tyhjä toive ei saa omaa tekstiään');
  /* ⚠️ SAANTO MITATAAN SAANNOSTA, EI YHDESTA VIRKKEESTA. Tama vaite oli
     kiinni luukun 2 sanamuodossa kahdella tavalla, ja molemmat hajosivat
     saman paivan aikana: ensin osa etsittiin sanalla «huokaisi» (P34 toi
     saman sanan toiseen kappaleeseen), sitten odotettiin «– Kalaa!»
     (P35 siirsi paikkamerkin keskelle virketta, jossa pieni kirjain on
     OIKEIN). Koe sanoi punaista oikeasta tekstista kahdesti.

     Nyt kirjainkoko mitataan kahdella omalla virkkeella, jotka eivat
     kuulu kenellekaan — ja tarinasta tarkistetaan vain se, mika siita
     oikeasti pitaa paikkansa: paikkamerkki on olemassa ja se korvataan. */
  tila.toive = [10];
  vaite(korvaaPaikkamerkit('<p>– {TOIVEPIZZA}!</p>').indexOf('– Kalaa!') >= 0,
        'virkkeen alussa toive ei ala isolla: '
        + korvaaPaikkamerkit('<p>– {TOIVEPIZZA}!</p>'));
  vaite(korvaaPaikkamerkit('<p>Siinä oli {TOIVEPIZZA}.</p>')
          .indexOf('Siinä oli kalaa.') >= 0,
        'keskellä virkettä toive ei ole pienellä: '
        + korvaaPaikkamerkit('<p>Siinä oli {TOIVEPIZZA}.</p>'));
  // Ja paikkamerkki on yha siella, missa lapsen toive luvataan nayttaa.
  [[1, 'luukku 2']].forEach(function (p) {
    var osa = T.luukut[p[0]].osat.filter(function (o) {
      return o.laji === 'tarina' && o.html.indexOf('{TOIVEPIZZA}') >= 0; })[0];
    vaite(!!osa, p[1] + ': {TOIVEPIZZA}-paikkamerkki on kadonnut tarinasta');
    if (!osa) return;
    var teksti = korvaaPaikkamerkit(osa.html);
    vaite(teksti.indexOf('{TOIVEPIZZA}') < 0,
          p[1] + ': paikkamerkki jäi korvaamatta — lapsi näkee «{TOIVEPIZZA}»');
    vaite(teksti.toLowerCase().indexOf('kalaa') >= 0,
          p[1] + ': lapsen toive ei päätynyt tekstiin');
  });
  /* ⚠️ PIZZAN ON TÄYTYTTÄVÄ, KUN TÄYTTEITÄ LISÄTÄÄN. Marko 1.12.2026:
     «saisi tulla vielä runsaamman näköiseksi … ei sotkuinen, mutta täydempi».

     📐 Mitattu selaimesta samana päivänä: ennen korjausta pizzassa oli YHTÄ
     PALJON väriä yhdellä ja kymmenellä täytteellä (peitto 0,74 ja 0,77).
     Vika ei ollut säädössä vaan kaavassa: palan koko oli `46/√N`, jolloin
     `N · (koko/2)²` on VAKIO — kaksi säädintä kumosivat toisensa, ja lapsen
     valinnat eivät muuttaneet kuvaa lainkaan. Se ei kaadu eikä näy
     konsolissa, joten sille tarvitaan väite.

     ⚠️ MITATAAN TYYLIARVOISTA EIKÄ RUUDULTA. `style.width` on prosenttia
     pohjasta, joten irrallinen solmu riittää eikä mittaus jää odottamaan
     asettelua — ruudulta mitattuna tämä olisi 0 × 0 ja väite läpäisisi
     tyhjästä (sama ansa kuin «olikohan mitattavaa olemassa»). */
  /* ⚠️ MITATAAN SITÄ KOODIA, JOTA VÄITE KOSKEE — EI SEN NAAPURIA
     (3.12.2026). Tämä kutsui `TEHTAVAT.toivepizza`a, mutta toivepizza
     lakkasi 1.12. (P41.5) levittämästä paloja itse: lapsi töpsyttelee ne,
     koko on kiinteä `PALA_KOKO = 11` eikä kaavaa ole. Silloin väite oli
     vihreä RAKENTEESTA: yksi pala per tallennettu täyte, 1 → 10 kpl ja
     vakiokoko, eli kasvu 10× riippumatta siitä mitä kaavalle tehdään.
     📐 Mitattu mutaatiolla: vanha rikkinäinen kaava `46/√N` meni läpi.
     Täyttösääntö asuu nyt `levitaPohjalle`n tiheystilassa (luukut 11 ja
     22), joten väite mittaa sitä. */
  function pizzanVari(arvot) {
    var laatikko = document.createElement('div');
    TEHTAVAT.__levita(laatikko, T.taytteet, arvot, 23, 'tiheys');
    var palat = laatikko.querySelectorAll('.pohja__tayte');
    var summa = 0;
    Array.prototype.forEach.call(palat, function (x) {
      var k = parseFloat(x.style.width) || 0;
      summa += k * k;
    });
    return { palat: palat.length, vari: summa };
  }
  var yksiTayte = pizzanVari([1]);
  var kaikkiTaytteet = pizzanVari([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  vaite(yksiTayte.palat > 0 && yksiTayte.vari > 0,
        'toivepizzaa ei saatu piirretyksi — väitettä ei mitattu');
  vaite(kaikkiTaytteet.palat >= yksiTayte.palat * 2,
        'kymmenen täytettä ei tuo enempää paloja kuin yksi ('
        + yksiTayte.palat + ' → ' + kaikkiTaytteet.palat + ')');
  vaite(kaikkiTaytteet.vari >= yksiTayte.vari * 1.8,
        'pizza ei täyty täytteitä lisättäessä: väriä ' + Math.round(yksiTayte.vari)
        + ' → ' + Math.round(kaikkiTaytteet.vari) + ' (kasvun oltava ≥ 1,8×)');

  tila.toive = vanhaToive;

  // 3 · päivämäärä: lukossa oleva luukku ei aukea
  var vanhatAvatut = tila.avatut;
  tila.avatut = [];
  var oikeaHaku = par.get;
  par.get = function (k) { return k === 'paiva' ? '5' : (k === 'kaikki' ? null : oikeaHaku.call(par, k)); };
  vaite(avautunut(5) === true, '5. päivä ei aukea 5. joulukuuta');
  vaite(avautunut(4) === true, '4. päivä ei aukea 5. joulukuuta');
  vaite(avautunut(6) === false, '6. päivä aukeaa liian aikaisin');
  vaite(avautunut(24) === false, '24. päivä aukeaa liian aikaisin');
  par.get = oikeaHaku;
  tila.avatut = vanhatAvatut;

  // 4 · vaihe seuraa edistymistä eikä palaa taaksepäin
  //     P139 (21.12., korjaa P129:n): vaihe näkyy, kun luukku `alkaen − 1`
  //     on koettu. Savu pahenee luukuissa 18–21 ja käänne tulee luukussa
  //     22, joten tausta kirkastuu vasta luukun 22 JÄLKEEN: vaihe 2 näkyy
  //     luukun 22 kokemiseen asti, vaihe 3 alkaa 23, vaihe 4 alkaa 24.
  var vanhatKoetut = tila.koetut;
  tila.koetut = [];                     vaite(vaihe().nro === 1, 'alkuvaihe ei ole 1');
  tila.koetut = [8];                    vaite(vaihe().nro === 2, 'luukku 8 ei vaihda vaihetta 2:een');
  tila.koetut = [8, 17, 20];            vaite(vaihe().nro === 2, 'tehdas kirkastui ennen luukun 22 käännettä (P139)');
  tila.koetut = [8, 21];                vaite(vaihe().nro === 2, 'tehdas kirkastui jo pimeimmän päivän (luukku 21) jälkeen (P139)');
  tila.koetut = [8, 21, 22];            vaite(vaihe().nro === 3, 'luukku 22 ei vaihda vaihetta 3:een (P139)');
  tila.koetut = [8, 21, 22, 23];        vaite(vaihe().nro === 4, 'luukku 23 ei vaihda vaihetta 4:een (P139)');
  tila.koetut = [8, 21, 22, 23, 24];    vaite(vaihe().nro === 5, 'luukku 24 ei vaihda vaihetta 5:een');
  tila.koetut = [8, 21, 22, 23, 24, 1]; vaite(vaihe().nro === 5, 'vanhan luukun avaaminen synkensi tehtaan');
  tila.koetut = vanhatKoetut;

  // 5 · jokainen luukku piirtyy, ja jokaisessa vuorossa on avustettu
  //     eteneminen. Tama avaa luukut oikeasti — se on ainoa tapa nahda,
  //     etta tehtava ylipaataan piirtyy.
  var varastoAlussa = varastoKuva();
  var pKoetut = tila.koetut.slice(), pAvatut = tila.avatut.slice(), pToive = tila.toive;
  var haku = par.get;
  par.get = function (k) { return k === 'kaikki' ? '1' : haku.call(par, k); };
  var varmistusMitattu = false;
  T.luukut.forEach(function (l) {
    avaaLuukku(l.paiva);
    vaite(sisus.querySelectorAll('.tarina').length > 0,
          'luukku ' + l.paiva + ': tarina ei piirry');
    if (l.osat.some(function (o) { return o.laji === 'vuoro'; })) {
      var kaikki = sisus.querySelectorAll('.vuoro');
      var v = kaikki[kaikki.length - 1];
      vaite(!!v, 'luukku ' + l.paiva + ': lapsen vuoro ei piirry');
      if (v) {
        var napit = Array.prototype.slice.call(v.querySelectorAll('button'));
        vaite(napit.some(function (n) {
          return n.textContent.indexOf('Ohita tehtävä') >= 0
                 && n.classList.contains('nappi--toinen');
        }), 'luukku ' + l.paiva + ': avustettu eteneminen puuttuu tai ei ole '
            + 'toissijainen nappi (P51)');

        /* ⚠️ P52: OHITUS KYSYY ENSIN. Mitataan kerran — kortti on sama
           joka luukussa, ja peruutus palauttaa tehtävän koskemattomana,
           joten tämä ei häiritse muuta kävelyä. */
        if (!varmistusMitattu) {
          var ohitusNappi = napit.filter(function (n) {
            return n.textContent.indexOf('Ohita tehtävä') >= 0;
          })[0];
          if (ohitusNappi) {
            varmistusMitattu = true;
            ohitusNappi.click();
            var kortti = document.querySelector('.ohitus');
            vaite(!!kortti, 'luukku ' + l.paiva + ': ohitus ei kysy varmistusta (P52)');
            if (kortti) {
              var kuva = kortti.querySelector('img');
              vaite(!!kuva && /poksi-kysyy/.test(kuva.getAttribute('src') || ''),
                    'luukku ' + l.paiva + ': varmistuksessa ei ole Poksin kuvaa');
              var kn = Array.prototype.slice.call(kortti.querySelectorAll('button'));
              vaite(kn.length === 2, 'luukku ' + l.paiva
                    + ': varmistuksessa ei ole kahta nappia (' + kn.length + ')');
              vaite(kn[0] && !kn[0].classList.contains('nappi--toinen'),
                    'luukku ' + l.paiva + ': varmistuksen ensimmäinen nappi ei ole päänappi');
              vaite(kn[0] === document.activeElement,
                    'luukku ' + l.paiva + ': varmistuksen päänappi ei ole fokuksessa');
              /* ⛔ EI VAROITUSVAREJA: tama on kysymys, ei hairytys. */
              var kt = (kortti.textContent || '').toLowerCase();
              vaite(kt.indexOf('!') < 0 && kt.indexOf('varoitus') < 0,
                    'luukku ' + l.paiva + ': varmistus varoittaa');
              if (kn[0]) kn[0].click();
              vaite(!document.querySelector('.ohitus'),
                    'luukku ' + l.paiva + ': «Kokeilen vielä» ei sulje varmistusta');
              vaite(!v.classList.contains('vuoro--tehty'),
                    'luukku ' + l.paiva + ': «Kokeilen vielä» ohitti tehtävän');
            }
          }
        }
      }
    }
    if (arkki.open) arkki.close();
  });
  par.get = haku;
  tila.koetut = pKoetut; tila.avatut = pAvatut; tila.toive = pToive;
  talleta('-koetut', pKoetut); talleta('-avatut', pAvatut); talleta('-toivepizza', pToive);
  piirraLauta();

  /* 5b · TUHOAVAA TOIMINTOA EI SAA VOIDA PAINAA VAHINGOSSA (Marko
     30.11.2026). «Aloita alusta» tyhjentää lapsen koko joulukuun, ja se
     on valikossa kauppalinkkien vieressä.
     ⚠️ OSUMATESTI, EI `offsetParent`. Mitattu 30.11.: suljetun
     `<details>`in sisällä nappi palauttaa `offsetParent`in (selain
     käyttää `content-visibility`a eikä `display:none`ia), joten
     näkyvyystesti sanoisi «näkyvissä» vaikka nappiin ei voi osua.
     `elementFromPoint` kertoo mikä on oikeasti päällä. */
  var alustaNappi = document.getElementById('alustaNappi');
  var alustaOsio = alustaNappi && alustaNappi.parentNode;
  while (alustaOsio && alustaOsio.tagName !== 'DETAILS') alustaOsio = alustaOsio.parentNode;
  vaite(!!alustaOsio, 'Aloita alusta ei ole avattavan osion sisällä');
  if (alustaOsio && valikko) {
    vaite(!alustaOsio.open, 'Aloita alusta -osio on auki valmiiksi');
    var oliAuki = valikko.open;
    if (!oliAuki && valikko.showModal) valikko.showModal();
    var ar = alustaNappi.getBoundingClientRect();
    if (ar.width > 0) {
      var paalla = document.elementFromPoint(ar.left + ar.width / 2,
                                             ar.top + ar.height / 2);
      vaite(paalla !== alustaNappi,
            'Aloita alusta on napautettavissa ilman osion avaamista');
    }
    if (!oliAuki && valikko.close) valikko.close();
  }

  /* 5c · ENSIKÄYNNIN OPASTUS NÄKYY KERRAN (P16). Itsetesti ei näytä sitä
     läpikävelyn aikana (modaali peittäisi luukun), joten se mitataan
     tässä suoraan: ensimmäisellä kutsulla aukeaa, toisella ei. */
  var opastusIkkuna = document.getElementById('opastus');
  vaite(!!opastusIkkuna, 'ensikäynnin opastusikkunaa ei ole');
  if (opastusIkkuna) {
    var pOpastus = tila.opastus;
    tila.opastus = {};
    naytaOpastus();
    vaite(opastusIkkuna.open === true, 'opastus ei aukea ensimmäisellä käynnillä');
    /* ⚠️ «oikean yläkulman lyhdystä» (Marko 1.12.2026 klo 23.10): tämän
       ruudun kuvassa Basso pitelee lyhtyä, joten pelkkä «lyhdystä»
       osoittaa väärään paikkaan. Väite tarkistaa molemmat sanat. */
    var opastusTeksti = (opastusIkkuna.innerText || '').toLowerCase();
    vaite(opastusTeksti.indexOf('lyhdyst') >= 0
          && opastusTeksti.indexOf('yläkulman') >= 0,
          'opastus ei kerro mistä valikko löytyy');
    vaite(opastusTeksti.indexOf('basso') >= 0,
          'opastuksesta puuttuu Basson tervehdys');
    if (opastusIkkuna.close) opastusIkkuna.close();
    naytaOpastus();
    vaite(opastusIkkuna.open === false, 'opastus aukeaa toisellakin käynnillä');
    if (opastusIkkuna.close) opastusIkkuna.close();

    /* ⚠️ VANHAN RUUDUN NÄHNEET SAAVAT UUDEN KERRAN 2.12. ALKAEN.
       📐 Mitattu 1.12.2026: ruutu muistetaan laitekohtaisesti, joten
       1.12. pelanneet eivät olisi nähneet Basson tervehdystä koskaan —
       uusi sisältö olisi jäänyt vain uusille laitteille. Päivämäärä
       teeskennellään `?paiva=N`:lla, ei kelloa siirtämällä. */
    /* ⚠️ OMA LIIKENNE EI SAA PAATYA LASKURIIN (Marko 2.12.2026).
       Mitataan ajamalla `laske()` oikeasti: kaapataan `Image`, pyydetaan
       kirjausta kahdesti — kerran ilman `?oma=1`:ta ja kerran sen
       kanssa — ja verrataan. ⛔ Ei lueta lahdekoodia: se kertoisi vain
       etta ehto on kirjoitettu, ei etta se toimii. */
    var kuvaEnnen = window.Image;
    var hakuOma = par.get;
    var pyynnot = [];
    window.Image = function () {
      var o = new kuvaEnnen();
      Object.defineProperty(o, 'src', { set: function (v) { pyynnot.push(v); } });
      return o;
    };
    var koeEnnen = KOE, kehitysEnnen = KEHITYS;
    try {
      KOE = false; KEHITYS = false;
      par.get = function (k) { return k === 'oma' ? null : hakuOma.call(par, k); };
      laske('avaus');
      var ilman = pyynnot.length;
      par.get = function (k) { return k === 'oma' ? '1' : hakuOma.call(par, k); };
      laske('avaus');
      vaite(ilman === 1, 'laskuri ei kirjaa edes ilman ?oma=1 (' + ilman + ')');
      vaite(pyynnot.length === ilman,
            'oma liikenne (?oma=1) paatyi laskuriin');
    } finally {
      window.Image = kuvaEnnen;
      par.get = hakuOma;
      KOE = koeEnnen; KEHITYS = kehitysEnnen;
    }

    var haku5c = par.get;
    function paivana(n, mita) {
      par.get = function (k) { return k === 'paiva' ? String(n) : haku5c.call(par, k); };
      try { mita(); } finally { par.get = haku5c; }
    }
    tila.opastus = { tervetuloa: true };
    paivana(1, naytaOpastus);
    vaite(opastusIkkuna.open === false,
          'uusi aloitusruutu hyppäsi esiin jo 1. joulukuuta');
    if (opastusIkkuna.close) opastusIkkuna.close();
    paivana(2, naytaOpastus);
    vaite(opastusIkkuna.open === true,
          'vanhan ruudun nähnyt ei saa uutta aloitusruutua 2. joulukuuta');
    if (opastusIkkuna.close) opastusIkkuna.close();
    // Ja vain kerran: toisella kerralla se ei enää tule.
    paivana(3, naytaOpastus);
    vaite(opastusIkkuna.open === false,
          'uusi aloitusruutu tulee useammin kuin kerran');
    if (opastusIkkuna.close) opastusIkkuna.close();
    tila.opastus = pOpastus;
  }

  /* 5d · LYHTY KUTSUU, KUNNES VALIKKO ON AVATTU (P16). Lyhty on ainoa ovi
     valikkoon, eikä mikään teksti kerro siitä. */
  vaite(!!lyhty && lyhty.tagName === 'BUTTON', 'lyhty ei ole nappi');

  /* 5e · PÄIVÄN LUUKKU EI PALJASTA ITSEÄÄN HETI (P16 kohta 4). Syke on
     apu sille joka ei löydä, ei vastaus kaikille — ensimmäiset sekunnit
     lapsi saa etsiä itse.
     ⚠️ Vaatii teeskennellyn joulukuun päivän: marraskuussa tämän päivän
     luukkua ei ole olemassa, eikä väite ajautuisi kertaakaan. */
  var pAvatutP16 = tila.avatut.slice();
  var hakuP16 = par.get;
  par.get = function (k) { return k === 'paiva' ? '5' : (k === 'kaikki' ? null : hakuP16.call(par, k)); };
  tila.avatut = [];
  piirraLauta();
  var tanaanNappi = kehys.querySelector('.luukku--tanaan');
  vaite(!!tanaanNappi, 'päivän luukku ei saa omaa merkintäänsä 5. joulukuuta');
  if (tanaanNappi) {
    var tyyliP16 = getComputedStyle(tanaanNappi, '::before');
    var viive = parseFloat(tyyliP16.animationDelay) || 0;
    vaite(viive >= 2,
          'päivän luukku paljastaa itsensä heti (viive ' + viive + ' s)');
    vaite(tanaanNappi.querySelectorAll('.luukku__nuoli, .luukku__rengas').length === 0,
          'päivän luukussa on nuoli tai rengas — vain oma valo');
  }
  /* Ja syke loppuu avaamisesta, ei vasta loppuun pääsystä. */
  tila.avatut = [5];
  piirraLauta();
  vaite(!kehys.querySelector('.luukku--tanaan'),
        'päivän luukku sykkii vielä senkin jälkeen kun se on avattu');
  par.get = hakuP16;
  tila.avatut = pAvatutP16;
  piirraLauta();

  /* 5f · ULKOISET LINKIT AVAUTUVAT UUTEEN VÄLILEHTEEN (P17). Kalenteri
     on kesken: saman välilehden vievä linkki veisi lapsen paikan
     tarinassa. `rel="noopener"` on turvallisuussyy. */
  Array.prototype.slice.call(document.querySelectorAll('a[href^="http"]'))
    .forEach(function (a) {
      var mihin = a.getAttribute('href') || '';
      vaite(a.getAttribute('target') === '_blank',
            'ulkoinen linkki vie saman välilehden pois: ' + mihin.slice(0, 48));
      vaite((a.getAttribute('rel') || '').indexOf('noopener') >= 0,
            'ulkoiselta linkiltä puuttuu rel="noopener": ' + mihin.slice(0, 48));
    });

  /* 5f2 · VALIKON LAATIKOT JA TEKIJÄT (P22, 30.11.2026).
     ⚠️ Martta-Kaisa Virta ei ole kalenterin tekijä vaan Pizza Loven
     alkuperäinen kuvittaja, ja se on sovittu hänen kanssaan. Siksi hänen
     nimensä ei saa olla tiivisteessä eikä «Tarina ja maailma» -rivillä.
     Tämä on lupaus ihmiselle, joten se on väite eikä kommentti. */
  var laatikot = Array.prototype.slice.call(
    document.querySelectorAll('#valikko .valikko__laatikko'));
  var otsikot = laatikot.map(function (d) {
    var s1 = d.querySelector('summary span');
    return s1 ? s1.textContent.trim() : '';
  });
  vaite(otsikot.join('|') === 'Tietosuoja|Aloita alusta|Tekijät',
        'valikon laatikot ovat väärässä järjestyksessä: ' + otsikot.join('|'));
  var tekijat = laatikot[otsikot.indexOf('Tekijät')];
  vaite(!!tekijat, 'valikosta puuttuu Tekijät-laatikko');
  if (tekijat) {
    var tiiviste = tekijat.querySelector('.valikko__tiiviste');
    vaite(!!tiiviste && tiiviste.textContent.indexOf('Marko') >= 0,
          'Tekijät-laatikon tiiviste ei ole «Marko Blomqvist»');
    vaite(!!tiiviste && tiiviste.textContent.indexOf('Martta') < 0,
          'Martta-Kaisa Virran nimi on Tekijät-laatikon tiivisteessä');
    var rivit = Array.prototype.slice.call(tekijat.querySelectorAll('p'));
    var eka = rivit[0] ? rivit[0].textContent : '';
    vaite(eka.indexOf('Martta') < 0,
          'Martta-Kaisa Virran nimi on «Tarina ja maailma» -rivillä');
    /* ⚠️ EI `virta`: tiedostossa on jo `function virta()`, ja `var virta`
       korvasi sen ennen kuin sita kutsuttiin — koko itsetesti kaatui
       «virta is not a function», eika yksikaan vaite ajautunut. */
    var kuvittajaRivi = rivit.filter(function (r) {
      return r.textContent.indexOf('Martta') >= 0; })[0];
    vaite(!!kuvittajaRivi, 'Pizza Loven alkuperäinen kuvittaja puuttuu Tekijät-laatikosta');
    vaite(!kuvittajaRivi || kuvittajaRivi.classList.contains('valikko__pieni'),
          'kuvittajan rivi ei ole pienellä tekstillä (.valikko__pieni)');
    /* ⚠️ KERTOJA HETI «TARINA JA MAAILMA» -RIVIN JALKEEN (P22). Rivi
       luvattiin «kun aanitteet tulevat», aanet tulivat 1.12.2026, ja rivi
       puuttui 21.12.2026 asti, koska lupaus oli vain HTML-kommentissa. */
    var toka = rivit[1] ? rivit[1].textContent.replace(/\s+/g, ' ').trim() : '';
    vaite(toka === 'Kertoja: Marko Blomqvist',
          'Tekijät-laatikon toinen rivi ei ole «Kertoja: Marko Blomqvist» («'
          + toka.slice(0, 40) + '»)');
    /* Laatikko on ennen Merkitysten-logoa, ei sen jälkeen. */
    var allek = document.querySelector('#valikko .valikko__signeeraus');
    vaite(!!allek && (tekijat.compareDocumentPosition(allek)
          & Node.DOCUMENT_POSITION_FOLLOWING) !== 0,
          'Tekijät-laatikko ei ole ennen Merkitysten-logoa');
  }
  /* Kalenterinäkymään ei tule mitään (P22). */
  vaite(!document.querySelector('.tehdas .valikko__laatikko'),
        'Tekijät-laatikko vuoti kalenterinäkymään');

  /* 5f2 · «LUE TARINA» VALIKON LAPSEN KOHDISSA (P10, E1), kun jokin luukku
     on auennut. Kirja on oma sivu, joten kohta on linkki kirja.html:ään. */
  var kirjaLinkki = document.querySelector('#valikkoLapsi a[href="kirja.html"]');
  vaite(!!kirjaLinkki === !mikaanEiAuennut(),
        'valikon «Lue tarina» -linkki ' + (kirjaLinkki ? 'näkyy, vaikka mikään ei ole auennut'
                                                     : 'puuttuu (P10)'));
  if (kirjaLinkki) {
    vaite(kirjaLinkki.textContent.trim() === 'Lue tarina',
          'valikon kirjalinkin teksti on «' + kirjaLinkki.textContent.trim() + '», ei «Lue tarina» (E1)');
    vaite(!kirjaLinkki.target, 'kirjalinkki avautuu uuteen välilehteen');
    vaite(getComputedStyle(kirjaLinkki).textDecorationLine === 'none',
          'kirjalinkki on alleviivattu: se näyttää tekstilinkiltä eikä napilta');
  }

  /* 5g · JOULUN VIIMEINEN TILAUSPÄIVÄ KATOAA 15.12. Lupaus joka ei enää
     pidä paikkaansa on pahempi kuin ei lupausta. */
  var tilaus = document.getElementById('tilausRivi');
  vaite(!!tilaus, 'tilausriviä ei ole');
  if (tilaus) {
    var hakuP17 = par.get;
    var paivana = function (pv) {
      par.get = function (k) { return k === 'paiva' ? pv : (k === 'kaikki' ? null : hakuP17.call(par, k)); };
      kytkeTilausrivi();
      var nakyy = !tilaus.hidden;
      par.get = hakuP17;
      return nakyy;
    };
    vaite(paivana('14') === true, 'tilausrivi ei näy 14. joulukuuta');
    vaite(paivana('15') === false, 'tilausrivi näkyy vielä 15. joulukuuta');
    vaite(paivana('24') === false, 'tilausrivi näkyy jouluaattona');
    kytkeTilausrivi();
  }

  /* 5h · VIIRI EI SAA PEITTÄÄ YHTÄÄN LUUKKUA (P19 kohta 2). Viiri
     roikkuu kuvan päälle, ja luukut 15, 3 ja 10 ovat kuvan yläreunassa
     (y 0,096–0,105). Koordinaattori pyysi tarkistamaan mittaamalla —
     tämä tekee sen joka ajolla, myös kun kuvan koko muuttuu. */
  var viiriKuva = document.querySelector('.palkki__pl img');
  vaite(!!viiriKuva, 'Pizza Love -viiriä ei ole yläpalkissa');
  if (viiriKuva) {
    var vr = viiriKuva.getBoundingClientRect();
    if (vr.width > 0) {
      var peitetyt = [];
      Array.prototype.slice.call(kehys.querySelectorAll('.luukku'))
        .forEach(function (e) {
          var r = e.getBoundingClientRect();
          if (!(vr.right < r.left || vr.left > r.right ||
                vr.bottom < r.top || vr.top > r.bottom)) {
            peitetyt.push(e.getAttribute('data-paiva'));
          }
        });
      vaite(peitetyt.length === 0,
            'viiri peittää luukut: ' + peitetyt.join(', '));
    }
  }

  /* 5j · LUUKUN NUMERO ON LÖYDETTÄVISSÄ (P61, Marko 4.12.2026:
     «numeroita on välillä tosi vaikea löytää», ja keltaisen luukun musta
     numero mustalla varjolla «on epäselvä»).

     ⚠️ NELJÄ VÄITETTÄ, JA NE OVAT ERI ASIOITA:
       a) numero seuraa luukun kokoa eikä ole kiinteä alle 13 px
       b) lukossa oleva luukku ei saa omaa pienempää kokoaan takaisin
       c) koetun luukun numero on ILMAN varjoa — varjo periytyi
          `.luukku__nro`sta, ja juuri se teki numerosta epäselvän
       d) koetun numero mahtuu KOKONAAN keltaisen ympyrän päälle

     ⚠️ Mittaus tehdään ruudulta eikä CSS:stä: `font-size` on
     `max(13px, calc(var(--luukku) * .44))`, eikä sen arvoa voi lukea
     tiedostosta — se riippuu ruudun koosta. */
  var luukutP61 = Array.prototype.slice.call(kehys.querySelectorAll('.luukku'));
  vaite(luukutP61.length === 24, 'P61: luukkuja ei ole 24 mitattavaksi');
  if (luukutP61.length) {
    var pienin = null, lukossaEri = [];
    var perusKoko = parseFloat(getComputedStyle(luukutP61[0]).fontSize);
    luukutP61.forEach(function (l) {
      /* ⚠️ EI `nro`: ylatasolla on `function nro(paiva)`, ja sen
         peittaminen on oma vartijansa (Nimitormaykset). */
      var nroSolmu61 = l.querySelector('.luukku__nro');
      if (!nroSolmu61) return;
      var koko = parseFloat(getComputedStyle(nroSolmu61).fontSize);
      if (pienin === null || koko < pienin) pienin = koko;
      if (Math.abs(koko - perusKoko) > 0.01) {
        lukossaEri.push(l.getAttribute('data-paiva'));
      }
    });
    vaite(pienin >= 13, 'P61: pienin numero on ' + pienin + ' px, alle 13');
    vaite(lukossaEri.length === 0,
          'P61: numeron koko vaihtelee luukuittain: ' + lukossaEri.join(', '));

    /* ⚠️ LUUKUN KOSKETUSALA. Tama on kalenterin eniten napautettu
       kontrolli, ja se oli 30 x 30 px — kuusi pikselia alle 36 px:n.
       📐 Mitattu 4.12.2026: `tehtavat.js`:n yleinen 36 px:n vaite kattaa
       vain `.vuoro`n eli tehtavaalueen, joten ruudukko oli sen ulkopuolella
       ja hiljaisuus luettiin kunnossa olemiseksi. Liian kapea tunnistus ei
       tuota melua vaan hiljaisuutta.
       ⚠️ MITATTAVA ON ALA (`::after`) EIKA NAPPI. Nappi on 30 px ja saa
       olla: nakyva hohde on vain 17 px, ja luukku on pieni valo kuvassa
       (P16). Nappia mittaava vaite huutaisi oikeasta koodista.
       ⚠️ JA ETAISYYS MITATAAN SAMALLA: ala joka limittyy naapuriin ei ole
       korjaus vaan uusi vika. Pienin etaisyys on luukkujen 10 ja 15 valilla
       (40 px 320 px:n ruudulla), joten 36 px on katto. */
    var alaPienin = null, alaLuukku = null;
    luukutP61.forEach(function (l) {
      var ja61 = getComputedStyle(l, '::after');
      var r61 = l.getBoundingClientRect();
      var ala = Math.min(Math.max(r61.width, parseFloat(ja61.width) || 0),
                         Math.max(r61.height, parseFloat(ja61.height) || 0));
      if (alaPienin === null || ala < alaPienin) {
        alaPienin = ala; alaLuukku = l.getAttribute('data-paiva');
      }
    });
    vaite(alaPienin >= 36,
          'luukun kosketusala alle 36 px: luukku ' + alaLuukku + ' on '
          + Math.round(alaPienin) + ' px');
    var keskukset = luukutP61.map(function (l) {
      var r = l.getBoundingClientRect();
      return { p: l.getAttribute('data-paiva'),
               x: r.left + r.width / 2, y: r.top + r.height / 2 };
    });
    var lahin = null, lahinPari = '';
    keskukset.forEach(function (a, i) {
      keskukset.slice(i + 1).forEach(function (b) {
        var e = Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y));
        if (lahin === null || e < lahin) { lahin = e; lahinPari = a.p + ' ja ' + b.p; }
      });
    });
    vaite(lahin >= alaPienin,
          'luukkujen kosketusalat limittyvat: ' + lahinPari + ' ovat '
          + Math.round(lahin) + ' px:n paassa, ala on '
          + Math.round(alaPienin) + ' px');

    /* ⚠️ SIIRTYMÄ ON SAMMUTETTAVA TYYLISÄÄNNÖLLÄ, EI INLINE-TYYLILLÄ.
       `inset` on `::before`llä, ja pseudoelementti EI peri vanhemman
       inline-`transition`ia — mitattu 4.12.2026: koe luki lukossa olevan
       luukun 34 %:n ympyrän (9,6 px) vaikka koettu on 12 % (22,8 px), ja
       olisi hylännyt oikean koodin. Arvo oli matkalla vanhasta uuteen. */
    var sammutin = document.createElement('style');
    sammutin.textContent = '.luukku::before{transition:none !important}';
    document.head.appendChild(sammutin);
    var koe61 = luukutP61[luukutP61.length - 1];
    var nro61 = koe61.querySelector('.luukku__nro');
    var oliKoettu = koe61.classList.contains('luukku--koettu');
    var oliLukossa = koe61.classList.contains('luukku--lukossa');
    koe61.classList.remove('luukku--lukossa');
    koe61.classList.add('luukku--koettu');
    void koe61.offsetWidth;
    var tyyliNro = getComputedStyle(nro61);
    var halkaisija = parseFloat(getComputedStyle(koe61, '::before').width);
    var rn61 = nro61.getBoundingClientRect();
    var puoliDiag = Math.sqrt(rn61.width * rn61.width + rn61.height * rn61.height) / 2;
    vaite(tyyliNro.textShadow === 'none',
          'P61: koetun luukun numerolla on varjo (' + tyyliNro.textShadow + ')');
    vaite(puoliDiag <= halkaisija / 2,
          'P61: numero ' + nro61.textContent + ' ei mahdu keltaiseen ympyrään ('
          + puoliDiag.toFixed(1) + ' > ' + (halkaisija / 2).toFixed(1) + ')');
    if (!oliKoettu) koe61.classList.remove('luukku--koettu');
    if (oliLukossa) koe61.classList.add('luukku--lukossa');
    sammutin.remove();

    /* e) Isompi numero ei saa tuoda luukkuja päällekkäin. */
    var osuvat = [];
    for (var i61 = 0; i61 < luukutP61.length; i61++) {
      for (var j61 = i61 + 1; j61 < luukutP61.length; j61++) {
        var ra = luukutP61[i61].getBoundingClientRect();
        var rb = luukutP61[j61].getBoundingClientRect();
        if (ra.left < rb.right && rb.left < ra.right &&
            ra.top < rb.bottom && rb.top < ra.bottom) {
          osuvat.push(luukutP61[i61].getAttribute('data-paiva') + '/' +
                      luukutP61[j61].getAttribute('data-paiva'));
        }
      }
    }
    vaite(osuvat.length === 0, 'P61: luukut menevät päällekkäin: ' + osuvat.join(', '));
  }

  /* 5i · YLÄPALKIN TAUSTA SEURAA VAIHEKUVAA (P19 kohta 1). Jos se jää
     kiinteäksi, kuvitus lakkaa jatkumasta ylös vaiheen vaihtuessa. */
  /* ⚠️ ESITTELY ON TÄSSÄ EIKÄ MUIDEN LIPPUJEN SEASSA. `var x = false`
     suoritetaan rivijärjestyksessä, ja muut liput esitellään vasta tämän
     jälkeen — siellä alustus nollasi oman mittauksensa, ja koe sanoi
     «ei mitattu kertaakaan» vaikka mittaus oli juuri ajettu. */
  var taustaMitattu = false;
  var soitinMitattu = false;
  /* P62: luukun 6 väitteet ajetaan kerran, ei joka askeleella. */
  var imuritMitattu = false;
  var luukku7Mitattu = false;
  var luukku7PitoMitattu = false;
  var luukku7Kesken = null;
  var luukku7LoppuMitattu = false;
  var luukku7LaskuMitattu = false;
  var imuritKiintioMitattu = false;
  var imuritVuoroMitattu = false;
  var imuritLoppuMitattu = false;
  /* ⚠️ SIVU EI SAA VIERITTYA VAAKASUUNNASSA. Mitattu 30.11.2026: P21:n
     taysleveassa palkissa taustan 4 %:n ylivenytys teki 1 440 px:n
     ruudulla 1 498 px:n levyisen kerroksen, ja koko sivu sai
     vaakavierityksen. Mikaan ei kaatunut eika konsoliin tullut mitaan. */
  /* ⚠️ VAITTEEN ON NIMETTAVA SYYLLINEN. «Sivu vierittyy» kertoo etta jokin
     on vialla muttei mika, ja etsiminen kasin on se osa joka maksaa. */
  /* Ruututilan nykyinen ruutu, tai null vieritettavassa nakymassa.
     ⚠️ `.arkki--ruudut` on se mika erottaa tilat; ilman sita sama mittaus
     luettaisiin pitkasta palstasta, jossa se ei tarkoita mitaan.
     ⚠️ JA ARGUMENTIN ON OLTAVA RUUDUN SISALLA OLEVA ELEMENTTI, EI `sisus`.
     📐 Mitattu 4.12.2026: `sisus` on `#arkkiSisus` eli ULOMPI kehys, ja
     `.ruutu`-elementit ovat sen sisalla — `closest` haki vastasuuntaan ja
     palautti aina `null`. Vaite ei ajanut kertaakaan, eika vaitemaara
     liikahtanut (7182 → 7182). ⛔ Anna tehtavan oma elementti. */
  function kehysRuutu(el) {
    if (!document.querySelector('.arkki--ruudut')) return null;
    return el ? el.closest('.ruutu') : null;
  }

  function ylivuotaja() {
    var w = window.innerWidth, paras = null;
    Array.prototype.slice.call(document.querySelectorAll('body *')).forEach(function (e) {
      var r = e.getBoundingClientRect();
      if (r.width === 0 || r.right <= w + 1) return;
      // Leikattu esi-isa ei vuoda, vaikka lapsi ulottuisi sen yli.
      for (var k = e.parentElement; k && k !== document.body; k = k.parentElement) {
        var ko = getComputedStyle(k).overflowX;
        if (ko === 'hidden' || ko === 'clip' || ko === 'auto' || ko === 'scroll') return;
      }
      if (!paras || r.right > paras.right) {
        paras = { right: r.right, nimi: (e.className && e.className.baseVal !== undefined
          ? e.className.baseVal : e.className) || e.tagName };
      }
    });
    return paras ? paras.nimi + ' (oikea reuna ' + Math.round(paras.right) + ')' : 'ei yksittaista syyllista';
  }
  vaite(document.documentElement.scrollWidth <= window.innerWidth + 1,
        'sivu vierittyy vaakasuunnassa: ' + document.documentElement.scrollWidth
        + ' > ' + window.innerWidth + ' — ' + ylivuotaja());
  var pTausta = document.getElementById('palkkiTausta');
  vaite(!!pTausta, 'yläpalkin taustakerrosta ei ole');
  if (pTausta) {
    /* ⚠️ LUETAAN LASKETTU ARVO, EI `style`-attribuuttia: kuva tulee nyt
       muuttujasta (P21), joten oma kirjoituksemme ei enää todista mitään
       siitä, mitä selain maalaa. */
    // Kuva on ::before-kerroksessa (leikkaus ulommassa, venytys sisemmassa).
    var pKuva = getComputedStyle(pTausta, '::before').backgroundImage || '';
    vaite(pKuva.indexOf('vaihe-') >= 0,
          'yläpalkin tausta ei ole vaihekuva: ' + pKuva);
    /* P21 kohta 3 · sivun tausta on SAMA kuva. Leveillä ruuduilla se on
       `body::after`; kapealla sitä ei ole, eikä se silloin ole vika. */
    taustaMitattu = true;
    if (window.matchMedia('(min-width:700px)').matches) {
      var bKuva = getComputedStyle(document.body, '::after').backgroundImage || '';
      vaite(bKuva.indexOf('vaihe-') >= 0,
            'sivun tausta ei seuraa vaihekuvaa leveällä ruudulla: ' + bKuva);
    }
  }

  // 6 · käyttöliittymän teksteissä ei saa olla sanaa «väärin»
  var teksti = document.body.innerText || '';
  vaite(teksti.toLowerCase().indexOf('väärin') < 0,
        'sivulla lukee «väärin»');

  // 7 · LÄPIKÄVELY: jokainen valmis luukku pitää voida kokea loppuun asti
  //     lapsen omin napautuksin. Tämä on ainoa väite, joka näkee tehtävän
  //     toimivan — kaikki muu tarkistaa rakennetta.
  // ⚠️ Läpikävely on aloitettava tyhjästä. Jos selaimessa on jo koettuja
  //    luukkuja edelliseltä kerralta, `toimi` lopettaa heti ensimmäisellä
  //    askeleella — ja koe näyttäisi vihreältä mittaamatta mitään.
  tila.koetut = [];
  tila.toive = null;
  tila.kympit = [];
  kavele(1, function () { varapolkuKoe(lopeta); });

  /* ⚠️ LUUKKU 24 ILMAN TALLENNETTUA TOIVETTA (P146). Avatussa paketissa on
     tyhjä pohja, ja lapsi täyttää sen itse. Tarinan loppu tulee sen jälkeen
     samoin kuin muillakin. */
  function varapolkuKoe(lopuksi) {
    tila.toive = null;
    tila.koetut = tila.koetut.filter(function (p) { return p !== 24; });
    par.get = function (k) { return k === 'kaikki' ? '1' : haku.call(par, k); };
    avaaLuukku(24);
    par.get = haku;
    lahjaValitsinMitattu = false;
    toimi(24, 0, function () {
      var teksti = sisus.innerText || '';
      vaite(lahjaValitsinMitattu,
            'luukku 24: paketti ei anna valita täytteitä, vaikka toivetta ei ole (P146)');
      vaite(teksti.indexOf('Oikein hyvää joulua!') >= 0,
            'luukku 24: tarinan loppu jäi näyttämättä, kun toive valittiin vasta paketissa');
      vaite(tila.toive && tila.toive.length > 0, 'luukku 24: paketissa valittu toive ei tallentunut');
      if (tila.toive && tila.toive.length) {
        vaite(teksti.indexOf('Pizza, jossa on ' + luettelo(tila.toive) + '.') >= 0,
              'luukku 24: lapsen oma toive ei näy paketin vieressä (' + luettelo(tila.toive) + ')');
        vaite(teksti.indexOf('toisena päivänä') < 0,
              'luukku 24: vasta nyt tehdystä pizzasta sanotaan, että se toivottiin joulukuun toisena (P147)');
      }
      vaite(!sisus.querySelector('.lahja__valitsin'),
            'luukku 24: täytevalitsin jäi näkyviin valinnan jälkeen');
      vaite(teksti.indexOf('{') < 0, 'luukku 24: paikkamerkki jäi näkyviin');
      if (arkki.open) arkki.close();
      lopuksi();
    });
  }

  /* ⏸ SOITIN: kävelijä mittaa sen osan, jonka se VOI mitata.
     ⚠️ Päätön selain ei soita ääntä eikä sillä ole äänilaitetta, joten
     toistoa, taukoa ja kelausta EI voi todentaa täällä — ne jäävät
     Markon laitetestiin. Tässä vartioidaan kolme asiaa jotka eivät
     tarvitse ääntä: kelauslaskenta on oikein, soitin on piilossa kun
     mitään ei soi, ja tauko/jatko eivät kaadu tyhjänä. */
  function mittaaSoitin() {
    var o = window.JOULU.osuus;
    vaite(o(200, 0) === 0, 'soittimen vasen reuna ei ole 0');
    vaite(o(200, 200) === 1, 'soittimen oikea reuna ei ole 1');
    vaite(o(200, 100) === 0.5, 'soittimen keskikohta ei ole 0.5');
    vaite(o(200, -50) === 0 && o(200, 999) === 1,
          'soittimen kelaus ei rajaudu uran sisään');
    vaite(o(0, 50) === 0, 'nollan levyinen ura ei palauta nollaa (jako nollalla)');
    vaite(window.JOULU.kello(0) === '0:00' && window.JOULU.kello(95) === '1:35',
          'soittimen kellonaika muotoillaan väärin');
    /* Tyhjänä kutsuminen on se tilanne, joka sivulla on ensin: nappi
       on ruudulla ennen kuin raita on latautunut. */
    var kaatui = false;
    try { NorsuAani.tauko(); NorsuAani.jatka(); } catch (e) { kaatui = true; }
    vaite(!kaatui, 'tauko/jatko kaatuu kun mitään ei soi');
    vaite(NorsuAani.kohta() === null,
          'soitin väittää tietävänsä kohdan vaikka mitään ei soi');
    vaite(NorsuAani.kelaa(0.5) === false,
          'kelaus onnistui vaikka raitaa ei ole');
    vaite(NorsuAani.kelattu() === false,
          'kelauslaskuri kasvoi epäonnistuneesta kelauksesta');
    /* ⚠️ OSAN UUDELLEENSOITTO ON LISTA, EI YKSI FUNKTIO (Marko 7.12.2026).
       Jatko-osiossa kertojalla on kaksi osaa (tarinan c ja koukku), ja
       «alkuun» tarkoittaa OSAN alkua eikä viimeisen raidan alkua.
       ⚠️ Mitä tämä EI mittaa: `ended` ei voi lauketa päättömässä
       selaimessa (ei äänilaitetta), joten itse kolmas tila — soitin
       näkyvissä alkuun kelattuna — jää Markon laitetestiin. Tässä
       vartioidaan se osa, joka on puhdasta logiikkaa. */
    var ot = window.JOULU.osionToisto;
    vaite(ot(null) === null && ot({}) === null && ot({ toistot: [] }) === null,
          'kertojaton osio tarjoaa uudelleensoittoa');
    var jarj = [];
    var moni = ot({ toistot: [function () { jarj.push('a'); },
                              function () { jarj.push('b'); }] });
    vaite(typeof moni === 'function', 'kahden osan uudelleensoitto puuttuu');
    if (typeof moni === 'function') {
      moni();
      /* ⚠️ KAKSI SYNKRONISTA FAKTAA, EI YHTÄ ASYNKRONISTA. Lykätty väite
         ehtisi kävelijän tuomion JÄLKEEN, eli se olisi väite jota ei
         lasketa — tyhjä mittaus näyttää vihreältä. Nämä kaksi riittävät:
         ensimmäinen osa alkoi heti, ja toinen EI alkanut samalla
         kierroksella (eli osat ovat ketjussa, eivät rinnakkain). */
      vaite(jarj.join('') === 'a',
            'osan uudelleensoitto ei aloita ensimmäistä osaa heti '
            + '(' + jarj.join('') + ')');
    }
    var rivi = sisus && sisus.querySelector('.soitin');
    vaite(!!rivi, 'soitinriviä ei ole luukun arkissa');
    if (rivi) {
      vaite(rivi.classList.contains('soitin--piilossa'),
            'soitin näkyy vaikka mitään ei soi');
      vaite(!!rivi.querySelector('.soitin__ura'),
            'soittimelta puuttuu kelausura');
      /* 📐 Mitattu 3.12.2026: paivitaSaatimet kavi lapi jokaisen
         .saadin-napin, joten taukonappi ilmoitti itsensa nimella
         «Tekstit: paalla» ja himmeni tekstien mukana. */
      var kytkin = rivi.querySelector('.soitin__kytkin');
      vaite(!!kytkin, 'soittimelta puuttuu tauko/jatka-nappi');
      if (kytkin) {
        var nimi = kytkin.getAttribute('aria-label') || '';
        vaite(nimi === 'Tauko' || nimi === 'Jatka',
              'taukonapin nimi on «' + nimi + '», ei Tauko tai Jatka');
        vaite(!kytkin.classList.contains('saadin--pois'),
              'taukonappi himmeni aani- tai tekstisaatimen mukana');
        vaite(!kytkin.hasAttribute('aria-pressed'),
              'taukonappi esittaytyy kytkimena (aria-pressed)');
      }
      /* ⚠️ P73: SOITIN JA KYTKIMET OVAT YHDELLA RIVILLA (Marko 7.12.2026:
         «Tässä on minusta nyt hukattu tilaa»). Mitataan RAKENNE ja
         KORKEUS, ei ulkonaoa: kaksi 44 px:n rivia nayttaisi samalta
         CSS:ssa mutta kaksinkertaistaisi palkin. */
      var palkki73 = sisus.querySelector('.ylapalkki');
      vaite(!!palkki73 && rivi.parentNode === palkki73,
            'soitin ei ole yläpalkissa — kytkinrivi on palannut (P73 kohta 1)');
      vaite(sisus.querySelectorAll('.soitin').length === 1,
            'luukussa on ' + sisus.querySelectorAll('.soitin').length
            + ' soitinta, ei yksi');
      if (palkki73) {
        vaite(!!palkki73.querySelector('.saatimet'),
              'Ääni- ja Teksti-napit eivät ole samalla rivillä soittimen kanssa');
      }
      /* ⚠️ MITAT MITATAAN AVATUSTA LUUKUSTA, EI TASTA. 📐 Ensimmainen
         versioni mittasi tassa, ja kaikki kolme nappia olivat 0 x 0 px:
         arkki ei ole auki, joten asettelua ei ole olemassa. Tyhja mittaus
         nayttaa talta kuin kutistunut nappi — siksi geometria on
         `palkkiMahtuu`issa, jota `toimi` kutsuu joka luukusta, ja sille
         on oma «ei mitattu kertaakaan» -vaite. */
    }
    soitinMitattu = true;
  }

  function lopeta() {
    mittaaSoitin();
    tila.koetut = pKoetut; tila.avatut = pAvatut; tila.toive = pToive;
    talleta('-koetut', pKoetut); talleta('-avatut', pAvatut); talleta('-toivepizza', pToive);
    vaite(varastoKuva() === varastoAlussa,
          'itsetesti kirjoitti lapsen kalenteriin (luukut jaisivat auki)');
    // ⚠️ MITTAAMATON VIHJE NÄYTTÄÄ LÄPIMENOLTA. Jos kehys ei ehtinyt saada
    //    kokoaan kertaakaan, vihjeväite ei ajautunut — ja hiljaisuus luettaisiin
    //    vihreäksi.
    vaite(soitinMitattu, 'kertojan soitinta ei mitattu kertaakaan');
    vaite(vihjeMitattu, 'vihjeen näkyvyyttä ei mitattu kertaakaan');
    vaite(raahausMitattu, 'etsintakuvan raahausta ei mitattu kertaakaan');
    vaite(lyhtyMitattu, 'lyhdyn kuvaa ja sytytysta ei mitattu kertaakaan');
    vaite(lisaMitattu, 'lisätehtävän tarjousta ei mitattu kertaakaan');
    vaite(jatkaMitattu, 'muutoshetken «Jatka»-napin paikkaa ei mitattu kertaakaan');
    /* ⚠️ VAIN RUUTUTILASSA: vieritettavassa nakymassa osioita ei ole,
       eika puuttuvaa nappia voi vaatia. */
    if (ruudut) vaite(osioPorttiMitattu && tehtPyyhkaisyMitattu,
          'karusellin sääntöjä ei mitattu kertaakaan (P72)');
    if (ruudut) vaite(osioJatkaMitattu,
          'osion «Jatka»-nappia ei mitattu kertaakaan (P72 kohta 4)');
    if (ruudut) vaite(kertojaLahdeMitattu,
          'kertojan lahdetta ei mitattu kertaakaan (P72: soitaNykyinen)');
    if (ruudut) vaite(yksiNappiMitattu,
          'Tehtava-osion «Jatka»-napin puuttumista ei mitattu kertaakaan — '
          + 'syntyiko Jatko-osio lainkaan? (yksi nappi, 9.12.2026)');
    if (ruudut) vaite(alapehmusteMitattu,
          'ruudun alapehmustetta ei mitattu kertaakaan (P90 A.7)');
    if (ruudut) vaite(jatkoKuvaMitattu,
          'jatko-ruudun kuvaa ei mitattu kertaakaan (P89 kohta 5)');
    if (ruudut) vaite(palkkiKehysMitattu,
          'ylapalkin paikkaa karusellissa ei mitattu kertaakaan');
    if (ruudut) vaite(palkkiMuuallaMitattu,
          'ylapalkkia ei mitattu kertaakaan muualla kuin ruudussa 1 — '
          + 'juuri siella se katosi (9.12.2026)');
    vaite(palkkiMitattu, 'yläpalkin mittoja ei mitattu kertaakaan (P73)');
  /* ⚠️ KOLME «EI MITATTU KERTAAKAAN» -VAITETTA. Jokainen ylla oleva
     vartija on ehdollinen (ruututila, palautekentta, sailytettava tuotos),
     ja ehdollinen vartija joka ei laukea nayttaa tasan samalta kuin
     vartija joka on vihrea. Nama kolme rivia ovat se ero.
     ⚠️ Toistonappi ja tuotos mitataan VAIN ruututilassa: julkisessa
     nakymassa nappia ei ole eika kuittaus ole kortti. */
  if (ruudut) {
    vaite(asetteluMitattu, 'kortin sisareunaa ei mitattu kertaakaan (P76 kohta 3)');
    vaite(toistoMitattu,
          '«Kuuntele uudelleen» -napin paikkaa ei mitattu kertaakaan (P76 kohta 2)');
    vaite(tulosMitattu,
          'kuittauksen tuotosta ei mitattu kertaakaan (P77 kohta 4)');
  }
    var kuunneltuja = Object.keys(kuunteluMitatut);
    vaite(kuunneltuja.length > 0,
          'kuuntelutilan tehtävänäkymää ei mitattu kertaakaan');
    /* ⚠️ MONTAKO, EI VAIN «ONKO». Pelkka «mitattiin kertaakaan» oli tosi
       myos silloin kun mittaus kattoi yhden luukun kuudesta. */
    vaite(kuunneltuja.length >= KUUNTELU_ODOTUS,
          'kuuntelutila mitattiin vain ' + kuunneltuja.length + '/'
          + KUUNTELU_ODOTUS + ' luukusta (' + kuunneltuja.join(',') + ')');
    vaite(kylttiJalkeenMitattu, 'kyltin ja lähikuvan yhteiseloa ei mitattu kertaakaan');
    vaite(topsyMitattu, 'toivepizzan täytteiden töpsyttelyä ei mitattu kertaakaan');
    vaite(sulkuMitattu, 'sulkunapin kosketusaluetta ei mitattu kertaakaan');
    vaite(kymppiMitattu, 'kymppipizzan palamäärää ei mitattu kertaakaan');
    vaite(pohjaMitattu, 'pizzapohjan kuvaa ja täytteiden paikkaa ei mitattu kertaakaan');
    vaite(kylttiMitattu, 'kyltin tekstin mahtumista ei mitattu kertaakaan');
    vaite(repliikkiMitattu, 'hahmon vastauksen säilymistä ei mitattu kertaakaan');
    vaite(tuotosMitattu, 'lapsen tuotoksen säilymistä ei mitattu kertaakaan');
    vaite(linkkiMitattu, 'luukkujen linkittömyyttä ei mitattu kertaakaan');
    vaite(varitysMitattu, 'värityskuvaa ei mitattu kertaakaan');
    vaite(viivaMitattu, 'ruututekstien ajatusviivaa ei mitattu kertaakaan (P46)');
    vaite(kirjeMitattu, 'Basson kirjekorttia ei mitattu kertaakaan (P35)');
    vaite(korttiMitattu, 'jouluaaton loppukorttia ei mitattu kertaakaan');
    vaite(hetkiMitattu, 'muutoshetkea ei mitattu kertaakaan — onko ajastin palannut?');
    vaite(koukkuMitattu, 'kertojan koukkua ei mitattu kertaakaan');
    vaite(jakoMitattu, 'luukun 8 kolmea syöttötapaa ei mitattu kertaakaan');
    vaite(vaaraTayteMitattu,
          'luukun 10 väärää täytettä ei mitattu kertaakaan');
    vaite(lukuMitattu,
          'luukun 10 numeronappeja ei mitattu kertaakaan');
    vaite(kolmeParia10,
          'luukun 10 kolmea pizzaparia ei mitattu kertaakaan');
    /* ⚠️ VAIN RUUTUTILASSA. Soitettu ohje jää osion `ohjeNimi`-kenttään
       vain ruututilassa (`soitaOhje` kutsuu `ohjeToisto`a ehdolla
       `ruudut`), joten vierittävässä näkymässä tämä lippu ei voi nousta —
       ja ehdoton väite kaataisi koko kävelyn syystä, joka ei ole vika. */
    if (ruudut) {
      vaite(kysymysAaniMitattu,
            'luukun 10 robotin kysymysääntä ei mitattu kertaakaan');
    }
    vaite(lukkoMitattu, 'luukun 4 kassakaapin lukkoa ei mitattu kertaakaan');
    vaite(valintaMitattu, 'valinnan jatkonappia ei mitattu kertaakaan');
    /* P146: `reki` väistyi luukusta 24 ja odottaa luukkua. */
    vaite(!kalenterissa('reki') || rekiMitattu, 'reen pizzoja ei laskettu kertaakaan');
    vaite(kalenterissa('reki') || !!window.TEHTAVAT.reki,
          'reki-tehtävä hävisi sekä kalenterista että koodista');
    /* ⚠️ `tilaukset` VAISTYI LUUKUSTA 20 (P114): samanarvoisuus on jo
       luukuissa 10 ja 11, ja `parit` tuli tilalle. Sama kaannetty vartija
       kuin parilla oli — ks. `kalenterissa`. */
    vaite(!kalenterissa('tilaukset') || tilausMitattu,
          'luukun 20 kolmea tilausta ei mitattu kertaakaan');
    vaite(kalenterissa('tilaukset') || !!window.TEHTAVAT.tilaukset,
          'tilaus-tehtävä hävisi sekä kalenterista että koodista');
    /* ⚠️ TEHTAVA VOI ODOTTAA LUUKKUA (P113, P114): `parit` odotti
       luukusta 17 luukkuun 20 asti, ja `tilaukset` odottaa nyt.
       ⛔ Kattavuusväitettä ei saa vain poistaa — se olisi hiljainen
       vaimennin. Se käännetään: JOS jokin luukku käyttää tehtävää, se on
       myös mitattava, ja tehtävä ei saa kadota kummastakin paikasta.
       Kun koordinaattori antaa sille luukun, vartija herää itsestään. */
    vaite(!kalenterissa('parit') || paritMitattu,
          'luukun 20 pareja ei mitattu kertaakaan');
    vaite(kalenterissa('parit') || !!window.TEHTAVAT.parit,
          'pari-tehtävä hävisi sekä kalenterista että koodista');
    vaite(viivatMitattu, 'luukun 14 viivoja ei mitattu kertaakaan');
    vaite(sienetMitattu, 'luukun 9 sieniä ei mitattu kertaakaan');
    vaite(sienetVaiheetMitattu,
          'luukun 9 kahta sienivaihetta ei mitattu kertaakaan — '
          + 'syntyikö hylly lainkaan? (P86 kohta 7)');
    /* 🔴 TÄMÄ ON SE VÄITE, JOKA HUOMAA PALANNEEN AJASTIMEN. Jos lopputulos
       katoaa itsestään, koko `.hylly--vaiheet`-haara on jo poissa DOMista kun
       kävelijä palaa — eikä yksikään haaran sisäinen väite ehdi puhua.
       Siksi kysymys on täällä: tuliko nappia koskaan painettua? */
    vaite(sienet9JatkaMitattu,
          'luukun 9 lopputuloksen «Jatka»-nappia ei painettu kertaakaan — '
          + 'katosiko lopputulos ajastimella ennen kuin lapsi ehti katsoa? '
          + '(P57 kohta 2)');
    vaite(vaakaMitattu, 'luukun 11 vaakaa ei mitattu kertaakaan');
    /* ⚠️ AVAUS ODOTTAA LUUKKUA (P131): luukku 18 on nyt pizzanleikkuu.
       Vartija KÄÄNNETTIIN eikä poistettu, kuten reseptillä (P126). */
    vaite(!kalenterissa('avaa') || avausMitattu,
          'avaamista ei mitattu kertaakaan, vaikka se on kalenterissa');
    vaite(kalenterissa('avaa') || !!window.TEHTAVAT.avaa,
          'avaa-tehtävä hävisi sekä kalenterista että koodista');
    vaite(!kalenterissa('leikkaa') || leikkaaMitattu,
          'luukun 18 pizzanleikkuuta ei mitattu kertaakaan');
    vaite(uuniMitattu, 'luukun 12 venttiileitä ja uunia ei mitattu kertaakaan');
    vaite(ohjelmointiMitattu,
          'luukun 13 robotin ohjelmointia ei mitattu kertaakaan');
    vaite(lautasMitattu, 'luukun 15 lautasia ei mitattu kertaakaan');
    /* ⚠️ SYDÄN ODOTTAA LUUKKUA (P132): luukku 19 on nyt yhtä arvokkaat
       pizzat. Vartija KÄÄNNETTIIN eikä poistettu, kuten reseptillä (P126)
       ja avaamisella (P131). */
    vaite(!kalenterissa('sydan') || sydanMitattu,
          'sydänpizzaa ei mitattu kertaakaan, vaikka se on kalenterissa');
    vaite(kalenterissa('sydan') || !!window.TEHTAVAT.sydan,
          'sydän-tehtävä hävisi sekä kalenterista että koodista');
    vaite(!kalenterissa('arvopizzat') || arvopizzatMitattu,
          'luukun 19 yhtä arvokkaita pizzoja ei mitattu kertaakaan');
    /* ⚠️ HYLLYT ODOTTAVAT LUUKKUA (P135): luukku 21 on nyt lämpömittari.
       Vartija KÄÄNNETTIIN eikä poistettu, kuten sydänpizzalla (P132). */
    vaite(!kalenterissa('hyllyt') || hyllyMitattu,
          'luukun 21 hyllyjä ei mitattu kertaakaan');
    vaite(kalenterissa('hyllyt') || !!window.TEHTAVAT.hyllyt,
          'hylly-tehtävä hävisi sekä kalenterista että koodista');
    vaite(!kalenterissa('lampomittari') || lampoMitattu,
          'luukun 21 lämpömittaria ei mitattu kertaakaan');
    vaite(!kalenterissa('kultasydan') || kultaMitattu,
          'luukun 22 kultaista sydäntä ei mitattu kertaakaan');
    /* ---- P142 · kuvanvaihto kesken b-osan (luukku 22) ----
       Data: vain luukulla 22, toinen hologrammikuva, b-osan ääni, ja
       vaihtohetki b-osan sisällä. 📐 `luukku-22-b.m4a` on 98,8 s
       (ffprobe 21.12.2026, toinen leikkaus: keskeytynyt «Tehtaassa oli…»
       pois kohdasta 1:06; «Sitten kuva vaihtui» yhä 35,36–36,70 s). Jos
       osa leikataan uudelleen, mittaa vaihtohetki ja tämä raja uudelleen. */
    var vaihdot142 = T.luukut.filter(function (l) { return l.kuvanvaihto; });
    vaite(vaihdot142.length === 1 && vaihdot142[0].paiva === 22,
          'P142: kuvanvaihto on luukuilla [' + vaihdot142.map(function (l) { return l.paiva; })
          + '], odotus vain luukku 22');
    var v142 = (vaihdot142[0] || {}).kuvanvaihto || {};
    vaite(v142.kuva === 'luukku-22-jalkeen-2.webp' && v142.aani === 'luukku-22-b',
          'P142: luukun 22 kuvanvaihto on «' + v142.kuva + '» / «' + v142.aani
          + '», odotus luukku-22-jalkeen-2.webp / luukku-22-b');
    vaite(typeof v142.sekunti === 'number' && v142.sekunti > 0 && v142.sekunti < 98.8,
          'P142: vaihtohetki ' + v142.sekunti + ' s ei ole b-osan sisällä (0–98,8 s)');
    vaite(kuvanvaihtoMitattu, 'P142: luukun 22 tehtävän jälkeistä kuvaa ei mitattu kertaakaan');
    var t142 = koeP142tulos;
    vaite(t142.ajettu, 'P142: kuvanvaihdon simulaatio ei ajautunut (osa löytyi: ' + t142.osa + ')');
    if (t142.ajettu) {
      var e142 = ' (odotus ' + t142.ensin + ')', j142 = ' (odotus ' + t142.toinen + ')';
      vaite(t142.nimi === v142.aani,
            'P142: b-osa ei alkanut soida lisaaTarinasta (soi: ' + t142.nimi + ')');
      vaite(t142.alussa === t142.ensin,
            'P142: kuva vaihtui heti b-osan alussa: ' + t142.alussa + e142);
      vaite(t142.tauolla === t142.ensin,
            'P142: tauko vaihtoi kuvan (tauko ei ole keskeytys): ' + t142.tauolla + e142);
      vaite(t142.ennen === t142.ensin,
            'P142: kuva vaihtui ennen «Sitten kuva vaihtui.» (0,3 s ennen): ' + t142.ennen + e142);
      vaite(t142.jalkeen === t142.toinen,
            'P142: kuva ei vaihtunut vaihtohetkellä: ' + t142.jalkeen + j142);
      vaite(t142.paalle === t142.ensin,
            'P142: vaihto ilman ristihäivytystä — ensimmäinen kuva ei jäänyt häipymään '
            + 'uuden päälle (' + t142.paalle + ')');
      vaite(t142.kesto === '0.8s',
            'P142: häivytys kestää ' + t142.kesto + ', odotus 0.8s');
      vaite(t142.ero <= 1.5,
            'P142: häipyvä kuva ei ole päiväkuvan päällä (ero ' + t142.ero + ' px)');
      vaite(t142.siirtyma <= 1,
            'P142: häivytys siirsi kuvan alla olevaa sisältöä ' + t142.siirtyma + ' px');
      vaite(t142.takaisin === t142.toinen,
            'P142: kelaus taaksepäin palautti ensimmäisen kuvan: ' + t142.takaisin + j142);
      vaite(t142.lopussa === t142.toinen && t142.ladattu,
            'P142: toinen kuva ei jäänyt näkyviin häivytyksen jälkeen: ' + t142.lopussa
            + ' (ladattu ' + t142.ladattu + ')');
      vaite(t142.haipyy,
            'P142: ensimmäinen kuva ei häipynyt (kopio peitti uutta kuvaa ilman häivytystä)');
      vaite(!t142.paalleJai, 'P142: häipynyt kuva jäi ruudulle häivytyksen jälkeen');
      vaite(t142.rikkiEnnen === t142.ensin && t142.rikki === t142.toinen,
            'P142: rikkinäinen äänitiedosto jätti ensimmäisen kuvan: ' + t142.rikkiEnnen
            + ' → ' + t142.rikki + j142);
      vaite(t142.katkeaaEnnen === t142.ensin && t142.katkeaa === t142.toinen,
            'P142: katkennut ääni ei näyttänyt toista kuvaa: ' + t142.katkeaaEnnen
            + ' → ' + t142.katkeaa + j142);
      vaite(t142.aaniPois === t142.toinen,
            'P142: äänen sammutus kesken ei näyttänyt toista kuvaa: ' + t142.aaniPois + j142);
      vaite(t142.kelausEnnen === t142.ensin && t142.kelaus === t142.toinen,
            'P142: kelaus vaihtohetken ohi ei vaihtanut kuvaa: ' + t142.kelausEnnen
            + ' → ' + t142.kelaus + j142);
      vaite(t142.lukija === t142.toinen,
            'P142: lukija (ei ääntä) ei saanut toista kuvaa: ' + t142.lukija + j142);
      /* Ruututilan jatko-osiossa on oma kopio jälkeen-kuvasta (P89
         kohta 5), ja lapsi katsoo juuri sitä b-osan aikana. */
      if (t142.ruudut) {
        vaite(t142.jatkoAlussa === t142.ensin && t142.jatkoJalkeen === t142.toinen,
              'P142: ruututilan jatkokuva ei vaihtunut: ' + t142.jatkoAlussa + ' → '
              + t142.jatkoJalkeen + j142);
        vaite(t142.jatkoLukija === t142.toinen,
              'P142: ruututilan jatkokuva lukijalle: ' + t142.jatkoLukija + j142);
      }
    }
    /* ⚠️ TODISTEET ODOTTAVAT LUUKKUA 24 (P146): luukku 23 on nyt kaksi
       kannua. Vartija KÄÄNNETTIIN eikä poistettu, kuten hyllyillä (P135). */
    vaite(!kalenterissa('todisteet') || todisteMitattu,
          'todisteita ei mitattu kertaakaan, vaikka ne ovat kalenterissa');
    vaite(!kalenterissa('lahja') || lahjaMitattu,
          'lahjaa ei mitattu kertaakaan, vaikka se on kalenterissa (P146)');
    vaite(!kalenterissa('kannut') || kannutMitattu,
          'luukun 23 kannuja ei mitattu kertaakaan');
    vaite(valokuvaMitattu, 'luukun 14 valokuvia ei mitattu kertaakaan');
    /* ⚠️ RESEPTI ODOTTAA LUUKKUA (P126, muistio 70): luukku 17 on nyt
       paristot. Vartija KAANNETTIIN eika poistettu, kuten `parit` ja
       `tilaukset`: jos jokin luukku ottaa reseptin kayttoon, kavelijan on
       mitattava se — ja tehtava ei saa kadota kummastakin paikasta. */
    vaite(!kalenterissa('resepti') || reseptiMitattu,
          'reseptiä ei mitattu kertaakaan, vaikka se on kalenterissa');
    vaite(kalenterissa('resepti') || !!window.TEHTAVAT.resepti,
          'resepti-tehtävä hävisi sekä kalenterista että koodista');
    vaite(!kalenterissa('paristot') || paristotMitattu,
          'luukun 17 paristoja ei mitattu kertaakaan');
    vaite(vetoMitattu, 'luukun 4 raahausta ei mitattu kertaakaan');
    vaite(taustaMitattu, 'yläpalkin ja sivun taustaa ei mitattu kertaakaan');
    vaite(tunnusMitattu, 'luukun tunnistetta ei mitattu kertaakaan (P55)');
    vaite(lisakorttiMitattu, 'lisätehtävän korttia ei mitattu kertaakaan (P57)');
    /* ⚠️ HILJAINEN OHITUS ON OMA VIKANSA. Kuvan kokoväite on ehdon takana
       («vain kun leveys > 0»), ja ilman tätä riviä piiloon jäänyt kortti
       lukisi vihreänä — juuri se tyhjä mittaus, jonka mutaatiosarja
       paljasti edellisestä versiosta. */
    vaite(lisakorttiKuvaMitattu, 'lisätehtäväkortin kuvan kokoa ei mitattu kertaakaan (P57)');
    vaite(jatkoMitattu, 'lopputuloksen «Jatka»-nappia ei mitattu kertaakaan (P57)');
    vaite(lopetusMitattu, 'yhteistä lopetusnappia (.nappi--lopeta) ei nähty kertaakaan — päättyykö jokin tehtävä taas ajastimella? (P57 kohta 2)');
    /* ⚠️ HILJAINEN OHITUS ON OMA VIKANSA (sama kuvio kuin yllä). */
    vaite(luukku7Mitattu, 'luukun 7 kantta ei mitattu kertaakaan (P64)');
    vaite(luukku7LaskuMitattu, 'luukun 7 liitosta ei mitattu kertaakaan (P64)');
    vaite(luukku7LoppuMitattu, 'luukun 7 kuittausta ei mitattu kertaakaan (P74)');
    vaite(imuritMitattu, 'luukun 6 säiliöitä ei mitattu kertaakaan (P62)');
    vaite(imuritKiintioMitattu, 'luukun 6 kiintiötä ei mitattu kertaakaan (P62)');
    vaite(imuritVuoroMitattu,
          'luukun 6 väärää vuoroa ei mitattu kertaakaan (P62 kohta 3)');
    /* P68 kohta 2: estetty toisto ei saa nayttaa puuttuvalta tiedostolta. */
    vaite(koeP68.ajettu, 'P68: estetyn toiston simulaatio ei ajautunut kertaakaan');
    /* P70: ohjeaani ei katkaise kertojaa, kumpi tahansa tarkistus voittaa. */
    vaite(koeP70tulos.length === 4,
          'P70/P71: neljaa tilannetta ei ajettu ('
          + koeP70tulos.length + '/4)');
    koeP70tulos.forEach(function (t) {
      var kuka = t.nro === 'kesken'
               ? 'ohje kesken kertojan'
               : t.nro === 'lapsi'
               ? 'lapsen napautus kesken kertojan'
               : 'luukku ' + t.nro + ', '
                 + (t.ohjeEnsin ? 'ohjeen tarkistus ehti ensin'
                                : 'kertojan tarkistus ehti ensin');
      /* ⚠️ Puuttuva alkuosa on tyhja mittaus: ilman tata jarjestysvaite
         menisi lapi myos silloin kun kertojaa ei yritetty lainkaan. */
      vaite(t.kertoja >= 0,
            'P70: ' + kuka + ' — alkutarinaa ei yritetty lainkaan ['
            + t.jarjestys.join(' | ') + ']');
      vaite(t.ohjeKohta < 0 || t.kertoja < t.ohjeKohta,
            'P70: ' + kuka + ' — ohje lahti alkutarinan edelle ['
            + t.jarjestys.join(' | ') + ']');
      if (t.nro === 'lapsi') {
        vaite(t.tervehdys >= 0,
              'P71: lapsen napautus ei saanut omaa raitaansa soimaan ['
              + t.jarjestys.join(' | ') + ']');
        vaite(t.uusiOhje >= 0,
              'P71: lapsen napautus jatti varauksen voimaan — sen jalkeen '
              + 'tullut ohje ei soinut lainkaan [' + t.jarjestys.join(' | ') + ']');
        vaite(t.ohjeKohta < 0,
              'P71: jonossa odottanut vanha ohje soi silti ['
              + t.jarjestys.join(' | ') + ']');
      }
      if (t.nro === 'kesken') {
        vaite(t.ohjeKohta < 0,
              'P70: ' + kuka + ' — ohje soi vaikka kertoja oli kesken ['
              + t.jarjestys.join(' | ') + ']');
      }
    });
    vaite(koeP68.estetty === 'luukku-01-a',
          'P68: esto ei pysayttanyt jonoa ensimmaiseen raitaan (estetty: '
          + koeP68.estetty + ')');
    vaite(NorsuAani.estetty() === null,
          'P68: `katkaise()` ei nollannut estoa (' + NorsuAani.estetty() + ')');
    /* P68 kohta 2 · NAPPI ITSE, ei vain moduulin tila. Kolme ylla olevaa
       vaitetta mittaavat `estetty()`a; tama mittaa sen mita lapsi nakee.
       ⚠️ AJETAAN VASTA TASSA, lapikavelyn JALKEEN: estetty tila tuo tekstin
       nakyviin, ja kavelyn sisalla ajettuna luukun 2 tehtava nousi siita
       402 px alemmas (ks. raportti 51 luku 4). Verdikti kirjoitetaan heti
       taman jalkeen, joten mikaan ei enaa mittaa taman jaljilta.
       Esto tuotetaan SYNKRONISELLA heitolla, jotta tila on luettavissa
       ilman mikrotaskia — ja se on sama haara jonka `soita()` nyt tuntee. */
    koePalautaAani();
    (function () {
      if (!window.NorsuAani || !window.HTMLMediaElement) return;
      var alkup = HTMLMediaElement.prototype.play;
      HTMLMediaElement.prototype.play = function () {
        var e = new Error('simuloitu esto');
        e.name = 'NotAllowedError';
        throw e;
      };
      try {
        /* ⚠️ JARJESTYS ON MITATTU. `avaaLuukku` nollaa `aaniKaytossa`n ja
           kysyy aanen olemassaolon LUPAUKSELLA (`kysyAani`), joka ratkeaa
           vasta taman jalkeen. Jos liput asetetaan ennen avausta, arkki ei
           saa `arkki--ei-tekstia`-luokkaa — ja silloin teksti nakyy siksi
           etta tekstitila on paalla, EI siksi etta varaverkko paljasti sen.
           📐 Mutaatio «estetty toisto ei tuo tekstia nakyviin» lapaisi
           tasta syysta: vaite oli tosi vaarasta syysta. */
        avaaLuukku(1);
        tila.aani = true;
        tila.teksti = false;
        aaniKaytossa = true;
        paivitaSaatimet();
        NorsuAani.soita('luukku-01-a');
      } catch (e) {
        virheet.push('P68: estetyn tilan pystytys kaatui: ' + e);
      }
      HTMLMediaElement.prototype.play = alkup;
      vaite(NorsuAani.estetty() === 'luukku-01-a',
            'P68: synkronista `NotAllowedError`ia ei tunnistettu estoksi ('
            + NorsuAani.estetty() + ')');
      var nappi = document.querySelector('.soitin__kuuntele');
      var kytkin = document.querySelector('.soitin__kytkin');
      vaite(!!nappi, 'P68: «Kuuntele»-nappia ei ole soittimessa');
      if (nappi) {
        vaite(getComputedStyle(nappi).display !== 'none',
              'P68: «Kuuntele» on piilossa estetyssa tilassa');
        vaite(nappi.getBoundingClientRect().height >= 44,
              'P68: «Kuuntele» on alle 44 px korkea ('
              + Math.round(nappi.getBoundingClientRect().height) + ' px)');
      }
      if (kytkin) {
        vaite(getComputedStyle(kytkin).display === 'none',
              'P68: soittimen kytkin nakyy estetyssa tilassa (mitaan ei ole '
              + 'ladattu, joten se lupaisi toistoa jota ei ole)');
      }
      var estettyArkki = document.querySelector('.arkki--aani-estetty');
      vaite(!!estettyArkki, 'P68: arkki ei saanut `arkki--aani-estetty`-luokkaa');
      /* ⚠️ ILMAN TATA TEKSTIVAITE ON TYHJA: ilman `arkki--ei-tekstia`a
         teksti nakyy jo itsestaan, eika varaverkkoa mitata lainkaan. */
      vaite(!!estettyArkki
            && estettyArkki.classList.contains('arkki--ei-tekstia'),
            'P68: arkki ei ole kuuntelutilassa, joten tekstin paljastumista '
            + 'ei mitattu');
      /* ⚠️ EI EHDON TAKANA. Ensimmainen versio luki `if (tarinaOsa)`, ja
         mutaatio «estetty toisto ei tuo tekstia nakyviin» LAPAISI: osaa ei
         ollut, ehto ohitti vaitteen, ja mittaus oli tyhja. */
      var tarinaOsa = estettyArkki
        && estettyArkki.querySelector('.tarina, .koukku');
      vaite(!!tarinaOsa,
            'P68: estetyssa arkissa ei ole yhtaan tarinaosaa — tekstin '
            + 'nakyvyytta ei siis mitattu lainkaan');
      if (tarinaOsa) {
        vaite(getComputedStyle(tarinaOsa).display !== 'none',
              'P68: teksti jai piiloon estetyssa tilassa — tarina etenisi '
              + 'nakymattomasti');
      }
      NorsuAani.katkaise();
      vaite(!document.querySelector('.arkki--aani-estetty'),
            'P68: `arkki--aani-estetty` jai paalle eston nollauksen jalkeen');
      /* ⚠️ SOITIN NAKYY HETI, EI VASTA ENSIMMAISESTA TAPAHTUMASTA.
         Marko 6.12.2026: «6 luukussa aluksi soitinta ei nay». Mitataan
         lupauksella joka EI ratkea: silloin `play`, `loadedmetadata` ja
         `timeupdate` eivat ole ehtineet, ja nakyvyys voi tulla vain
         `soita()`n omasta ilmoituksesta. */
      var jumi = HTMLMediaElement.prototype.play;
      HTMLMediaElement.prototype.play = function () {
        return new Promise(function () {});
      };
      NorsuAani.soita('luukku-01-a');
      HTMLMediaElement.prototype.play = jumi;
      var rivi68 = sisus && sisus.querySelector('.soitin');
      vaite(!!rivi68 && !rivi68.classList.contains('soitin--piilossa'),
            'soitin on piilossa heti soiton alettua — lapsi nakee tyhjan '
            + 'kohdan kunnes selain lahettaa ensimmaisen tapahtuman');
      NorsuAani.katkaise();
    })();
    vaite(kaatumiset.length === 0,
          'kävelyn aikana kaatui ' + kaatumiset.length + ' kertaa: '
          + kaatumiset.slice(0, 4).join(' · '));
    var pre = document.createElement('pre');
    pre.id = 'koetulos';
    pre.textContent = (virheet.length ? '🔴 ' + virheet.length + ' virhettä\n' + virheet.join('\n')
                                      : '✅ kaikki kunnossa')
      + '\nAjettuja väitteitä: ' + vaitteita;
    document.body.appendChild(pre);
  }

  /* Käy luukut 1–7 läpi oikeilla napautuksilla. Askel kerrallaan, koska
     tehtävät etenevät viiveillä (kuvan häivytys, palautteen lukuaika). */
  function kavele(paiva, lopuksi) {
    if (paiva > 24) { lopuksi(); return; }
    // ⚠️ Repliikki kuuluu omaan luukkuunsa: ilman nollausta edellisen luukun
    //    vastausta etsittäisiin seuraavan luukun arkista.
    viimeRepliikki = null;
    /* 🔴 LUUKUN 7 TILA EI SAA VUOTAA SEURAAVIIN LUUKKUIHIN (mitattu
       8.12.2026). `luukku7Kesken` nollattiin vain siina haarassa joka
       luki sen, ja haaran ehto on `.laatikko` TAI tama muuttuja — joten
       jos haara ei ehtinyt ajaa luukussa 7, se kaappasi seuraavan
       luukun jolla ei ole laatikkoa ja luki SEN ruutua luukun 7
       saannoilla. 📐 Oire: «luukku 13: valintarivi palasi nakyviin»,
       vaikka luukku 13 on valintatehtava jonka napit KUULUU nakya. Ja
       pahempi puoli oli hiljainen: `luukku7LoppuMitattu` nousi siina
       samassa, eli kattavuuslippu vakuutti luukun 7 lopusta jota ei
       oltu mitattu — sama vikaluokka kuin `sienetMitattu` 7.12. */
    luukku7Kesken = null;
    par.get = function (k) { return k === 'kaikki' ? '1' : haku.call(par, k); };
    avaaLuukku(paiva);
    par.get = haku;
    mittaaTunnus(paiva, (nyky.luukku || {}).otsikko || '');
    toimi(paiva, 0, function () {
      var loppu = Array.prototype.slice.call(sisus.querySelectorAll('button'))
        .some(function (b) { return b.textContent === 'Sulje luukku'; });
      var jaljella = Array.prototype.slice.call(sisus.querySelectorAll('.vuoro button'))
        .filter(function (b) { return !b.disabled; })
        .map(function (b) { return b.textContent.slice(0, 22); }).join(' / ');
      vaite(loppu, 'luukku ' + paiva + ': tarina ei päässyt loppuun lapsen omin '
        + 'napautuksin (jäljellä: ' + (jaljella || 'ei nappeja') + '; palaute: '
        + ((sisus.querySelector('.palaute') || {}).textContent || '—').slice(0, 60) + ')');
      vaite(koettu(paiva), 'luukku ' + paiva + ': luukku ei merkitty koetuksi');
      /* P142 · TEHTÄVÄN JÄLKEINEN NÄKYMÄ NÄYTTÄÄ TOISEN KUVAN. Kävely on
         lukutila (ei ääntä), joten kuva on vaihtunut jo osan tullessa
         ruudulle, eikä mikään luukun lopussa saa palauttaa ensimmäistä. */
      if (nyky.luukku.kuvanvaihto) {
        kuvanvaihtoMitattu = true;
        var pk142 = sisus.querySelector('#paivakuva');
        vaite(!!pk142 && pk142.getAttribute('src') === 'kuvat/' + nyky.luukku.kuvanvaihto.kuva,
              'luukku ' + paiva + ': luukun lopussa päiväkuva on «'
              + (pk142 ? pk142.getAttribute('src') : 'ei kuvaa') + '», odotus toinen kuva '
              + nyky.luukku.kuvanvaihto.kuva + ' (P142)');
      }
      /* P46 · värityskuva. ⚠️ Väite on KUVAN OSOITTEESTA: väärä numero
         näyttäisi toisen luukun kuvan, ja ruudulla se näyttäisi täysin
         oikealta. ⚠️ Nappia «Avaa värityskuva» ei enää ole (Marko
         3.12.2026), joten yksi väite on siitä ettei se palaa. */
      var vn = nro(paiva);
      /* P123: odotettu osoite lasketaan TASSA datasta eika `JOULUTULOSTUS`in
         kautta — muuten vartija vertaisi funktiota itseensa. Leiman on oltava
         datassa: ilman sita osoite toimii, mutta vaihdettu kuva nakyy vanhana. */
      var varitysOdotus = function (nimi) {
        var lm = (window.TARINA && window.TARINA.varitysleimat) || {};
        return 'varityskuvat/' + nimi + '?v=' + lm[nimi];
      };
      vaite(!!((window.TARINA && window.TARINA.varitysleimat) || {})['esikatselu-' + vn + '.webp'],
            'luukku ' + paiva + ': värityskuvalla ei ole leimaa (aja tyokalut/tarina.py, P123)');
      var vlaatikko = sisus.querySelector('.varitys');
      vaite(!!vlaatikko, 'luukku ' + paiva + ': värityskuva ei näy luukun lopussa');
      if (vlaatikko) {
        varitysMitattu = true;
        var vkuva = vlaatikko.querySelector('img');
        vaite(vkuva && vkuva.getAttribute('src') === varitysOdotus('esikatselu-' + vn + '.webp'),
              'luukku ' + paiva + ': värityskuva on väärästä luukusta ('
              + (vkuva ? vkuva.getAttribute('src') : 'ei kuvaa') + ')');
        vaite(!vlaatikko.querySelector('a'),
              'luukku ' + paiva + ': värityskuvassa on linkki, joka vie pois luukusta');
        vaite(!vlaatikko.querySelector('button'),
              'luukku ' + paiva + ': värityskuvan laatikossa on nappi — napit kuuluvat loppuriviin');
        /* ⚠️ Napit yhteen riviin: juuri rimpsusta valitettiin. Kaksi on
           luukun loppu — Tulosta ja Sulje luukku. ⚠️ Tulostusta EI
           naputeta: se avaisi tulostusikkunan ja jumittaisi kokeen. */
        var vrivi = sisus.querySelector('.vuoro__apu--loppu');
        var vnapit = vrivi ? vrivi.querySelectorAll('button').length : 0;
        vaite(vnapit === 2, 'luukku ' + paiva + ': luukun loppurivissä on '
              + vnapit + ' nappia, ei kahta (Tulosta + Sulje luukku)');
        var vtulosta = vrivi && vrivi.querySelector('button[data-arkki]');
        vaite(!!vtulosta && vtulosta.getAttribute('data-arkki') === vn,
              'luukku ' + paiva + ': tulostusnappi ei ole loppurivissä tai tulostaisi '
              + 'väärän arkin (' + (vtulosta ? vtulosta.getAttribute('data-arkki') : 'ei nappia') + ')');
        vaite(JOULUTULOSTUS.kuvaPolku(vn) === varitysOdotus('iso-' + vn + '.webp'),
              'luukku ' + paiva + ': tulostus hakisi arkin väärästä osoitteesta');
        vaite(!Array.prototype.slice.call(sisus.querySelectorAll('button'))
               .some(function (b) { return b.textContent === 'Avaa värityskuva'; }),
              'luukku ' + paiva + ': «Avaa värityskuva» -nappi on palannut');
      }
      /* ⚠️ ALLEVIIVAUS JA LAATIKKO EIVÄT SAA OSUA SAMAAN NAPPIIN.
         📐 3.12.2026: «Avaa värityskuva» sai kaksi luokkaa, ja selain
         poimi laatikon toisesta ja alleviivauksen toisesta. Tämä väite
         ei vartioi sitä yhtä nappia vaan koko vikaluokkaa: linkiltä
         näyttävä nappi löytyy mistä tahansa luukusta. */
      var sekava = Array.prototype.slice.call(sisus.querySelectorAll('button'))
        .filter(function (b) {
          var r = b.getBoundingClientRect();
          if (!r.width || !r.height) return false;
          var st = getComputedStyle(b);
          var laatikko = st.backgroundColor !== 'rgba(0, 0, 0, 0)'
                      || st.backgroundImage !== 'none'
                      || st.borderTopWidth !== '0px';
          return laatikko && /underline/.test(st.textDecorationLine);
        })
        .map(function (b) { return (b.textContent || '').trim().slice(0, 20) || b.className; });
      vaite(sekava.length === 0, 'luukku ' + paiva + ': alleviivattu laatikkonappi ('
            + sekava.join(' / ') + ') — linkki ja nappi samassa');
      /* ⚠️ SULKUNAPIN KOSKETUSALUE ON 44 PX, PIIRRETTY YMPYRA PIENEMPI
         (P21 30.11. + Marko 1.12.: «ruksi on aika iso»). Nama kaksi
         vetavat eri suuntiin, ja ilman mittausta seuraava pienennys
         osuu helposti kosketusalueeseen — sita ei nay mistaan, se vain
         tekee napista vaikean lapsen sormelle. */
      if (!sulkuMitattu) {
        var sulku = sisus.parentNode.querySelector('.arkki__sulku button');
        var sr = sulku && sulku.getBoundingClientRect();
        if (sr && sr.width > 0) {
          sulkuMitattu = true;
          vaite(sr.width >= 44 && sr.height >= 44,
                'luukun sulkunapin kosketusalue on alle 44 px ('
                + Math.round(sr.width) + ' × ' + Math.round(sr.height) + ')');
        }
      }
      /* ⚠️ VAPAAEHTOINEN TEHTAVA KATOAA HILJAA (P32). Se on luukun lopussa
         eika kavelija koskaan tarvitse sita, joten rikkoutunut tarjous ei
         nayttaisi missaan — lapselle vain ei tarjota sita. */
      var lisaOsa = null, lukkoTarjous = null;
      nyky.luukku.osat.forEach(function (x) { if (x.lisatehtava) lisaOsa = x.lisatehtava; });
      if (lisaOsa) {
        lisaMitattu = true;
        var tarjous = sisus.querySelector('.lisatehtava button');
        vaite(!!tarjous, 'luukku ' + paiva + ': lisätehtävää ei tarjota lopussa');
        vaite(!tarjous || tarjous.textContent === (lisaOsa.korttiNappi || lisaOsa.nappi),
              'luukku ' + paiva + ': lisätehtävän napissa on eri teksti kuin datassa');
        /* ⚠️ P57 · KORTTI, EI PILLERI. Marko ei huomannut lisätehtävää
           puhelimella 4.12.2026 lainkaan. Pelkkä «nappi löytyi» ei siis
           riitä väitteeksi: se oli totta silloinkin kun vika oli. Nämä
           mittaavat sen, mikä teki tarjouksesta näkymättömän — kortin
           puuttuvan kehyksen, oman taustan ja päänapin. */
        var kortti57 = sisus.querySelector('.lisatehtava .lisakortti');
        vaite(!!kortti57, 'luukku ' + paiva + ': lisätehtävä ei ole kortissa (P57)');
        if (kortti57 && tarjous) {
          lisakorttiMitattu = true;
          var ks = getComputedStyle(kortti57);
          vaite(parseFloat(ks.borderTopWidth) >= 2,
                'luukku ' + paiva + ': lisätehtäväkortilla ei ole kehystä ('
                + ks.borderTopWidth + ')');
          vaite(ks.backgroundColor !== 'rgba(0, 0, 0, 0)'
                && ks.backgroundColor !== getComputedStyle(virta()).backgroundColor,
                'luukku ' + paiva + ': lisätehtäväkortti sulautuu luukun pohjaan ('
                + ks.backgroundColor + ')');
          /* ⚠️ PÄÄNAPPI, SAMA KUIN «Sulje luukku». Tässä oli ensin
             `nappi--vaalea` ja sitä ennen `nappi--kevyt`, joka näytti
             linkiltä laatikossa. Vertailu oikeaan päänappiin on se mittaus,
             joka huomaa seuraavankin kevennyksen — luokkanimi ei ole. */
          var sulje57 = Array.prototype.slice.call(sisus.querySelectorAll('button'))
            .filter(function (b) { return b.textContent === 'Sulje luukku'; })[0];
          var ns = getComputedStyle(tarjous);
          if (sulje57) {
            var ss = getComputedStyle(sulje57);
            vaite(ns.backgroundImage === ss.backgroundImage
                  && ns.backgroundColor === ss.backgroundColor,
                  'luukku ' + paiva + ': kortin nappi ei ole päänappi ('
                  + ns.backgroundColor + ' / ' + ns.backgroundImage.slice(0, 40) + ')');
          }
          vaite(!/underline/.test(ns.textDecorationLine),
                'luukku ' + paiva + ': kortin nappi on alleviivattu');
          vaite(tarjous.closest('.lisakortti__teksti') === kortti57.querySelector('.lisakortti__teksti'),
                'luukku ' + paiva + ': kortin nappi ei ole kortin tekstiosassa');
          /* ⛔ KUVATON KORTTI EI SAA SAADA PIIRROSTA TILALLE (P47 /
             tyylisääntö 7b). Siksi kaksi väitettä, ei yhtä: kuva on
             datasta, ja ilman dataa kortissa ei ole kuvaa lainkaan. */
          var kkuva = kortti57.querySelector('img');
          if (lisaOsa.korttiKuva) {
            vaite(!!kkuva && kkuva.getAttribute('src') === 'kuvat/' + lisaOsa.korttiKuva,
                  'luukku ' + paiva + ': kortin kuva on eri kuin datassa ('
                  + (kkuva ? kkuva.getAttribute('src') : 'ei kuvaa') + ')');
          } else {
            vaite(!kkuva, 'luukku ' + paiva + ': kortissa on kuva, jota datassa ei ole');
          }
          var klause = kortti57.querySelector('.lisakortti__lause');
          if (lisaOsa.korttiLause) {
            vaite(!!klause && klause.textContent === lisaOsa.korttiLause,
                  'luukku ' + paiva + ': kortin houkutuslause ei tule datasta');
          }
          /* ⚠️ KUVAN KOKO MITATAAN RUUDULTA, 72–96 px (P57).
             📐 Ensimmäinen versio tästä vertasi kortin korkeutta napin
             korkeuteen, ja mutaatiosarja osoitti sen tyhjäksi: kun kuva
             kutistettiin 10 pikseliin, kortti oli yhä 134 px eli napin
             korkeus + 84, ja väite meni läpi. Väite joka ei voi
             epäonnistua ei ole väite — se mittaa nyt sitä, mikä mutaatiossa
             muuttuu. Yläraja on mukana, koska liian iso kuva työntää
             lauseen ja napin kortin ulkopuolelle.
             ⚠️ VAIN KUN KUVA ON MITATTAVISSA: `loading=lazy` ja ruudun
             alapuolella leveys on 0, ja silloin vertailu olisi tyhjä
             mittaus joka näyttäisi vihreältä. */
          var kuvaEl = kortti57.querySelector('.lisakortti__kuva');
          var kkr = kuvaEl && kuvaEl.getBoundingClientRect();
          if (kkr && kkr.height > 0) {
            lisakorttiKuvaMitattu = true;
            vaite(kkr.height >= 60 && kkr.height <= 120,
                  'luukku ' + paiva + ': kortin kuva on ' + Math.round(kkr.height)
                  + ' px korkea, ei 72–96 px (P57)');
          }
        }
        /* ⚠️ LUKKO AVATAAN JA RATKAISTAAN, EI VAIN TARJOTA. Kavelija ei
           tarvitse vapaaehtoista tehtavaa mihinkaan, joten ilman tata se
           jaisi kokonaan ajamatta — ja luukun 4 lisatehtava on ainoa
           paikka koko kalenterissa, jossa yhdistelma voi menna vaarin. */
        if (tarjous && lisaOsa.laji === 'lukko' && !lukkoMitattu) lukkoTarjous = tarjous;
      }
      /* ⚠️ KOUKKU ON LUUKUN VIIMEINEN ASIA (P18). Jos se renderöityy
         tavallisena tarinana, se sulautuu kohtaukseen eikä erotu
         kertojan ääneksi — eikä mikään kaadu. */
      if (nyky && nyky.luukku.osat.some(function (x) { return x.laji === 'koukku'; })) {
        koukkuMitattu = true;
        var k = sisus.querySelector('.koukku');
        vaite(!!k, 'luukku ' + paiva + ': koukku ei piirry');
        if (k) {
          var jalkeenKoukun = false, osuiKoukku = false;
          Array.prototype.slice.call(virta().children).forEach(function (x) {
            if (x === k) { osuiKoukku = true; return; }
            if (osuiKoukku && x.classList.contains('tarina')) jalkeenKoukun = true;
          });
          vaite(!jalkeenKoukun, 'luukku ' + paiva + ': tarinaa tulee koukun jälkeen');
          vaite(k.querySelectorAll('button, input').length === 0,
                'luukku ' + paiva + ': koukussa on nappi tai vastauskenttä');
        }
      }
      /* ⚠️ LUUKUN SISÄLLÄ EI OLE LINKKEJÄ EIKÄ MAINOKSIA (Marko 29.11.2026).
         Ainoa poikkeus on jouluaaton loppukortti, joka tulee vasta koko
         tarinan jälkeen. ⚠️ Värityskuva EI ole poikkeus: sen «Tulosta»
         on nappi, joka tulostaa kuvan tässä sivussa — juuri siksi, että
         tiedostolinkki vei kotivalikon sovelluksessa umpikujaan. */
      var linkit = Array.prototype.slice.call(sisus.querySelectorAll('a'))
        .filter(function (a) { return !a.closest('.loppukortti'); });
      linkkiMitattu = true;
      vaite(linkit.length === 0, 'luukku ' + paiva + ': arkissa on ' + linkit.length
            + ' linkkiä («' + ((linkit[0] || {}).textContent || '').slice(0, 30) + '»)');
      /* ⚠️ BASSON KIRJE ON KORTTI (P35 kohta 1, Marko 1.12.2026; P41.5).
         Kirje naytti 21.12.2026 asti tavalliselta kursiivilta, koska
         saanto oli vain lokissa. Kortti tunnistetaan tyylista: oma
         laatikko, paperin tausta ja kallistus. Kirjeen on myos alettava
         kirjeena, ettei vaite mittaa jotain muuta kursiivia. */
      if (paiva === 2) {
        var kirje = sisus.querySelector('.tarina em');
        vaite(!!kirje, 'luukku 2: Basson kirjettä joulupukille ei näy');
        if (kirje) {
          kirjeMitattu = true;
          var kty = getComputedStyle(kirje);
          vaite(kirje.textContent.indexOf('Rakas joulupukki') === 0,
                'luukku 2: kursiivi ei ole Basson kirje («'
                + kirje.textContent.slice(0, 30) + '»)');
          vaite(kty.display === 'block',
                'luukku 2: Basson kirje ei ole oma korttinsa (display: '
                + kty.display + ')');
          vaite(kty.backgroundColor !== 'rgba(0, 0, 0, 0)'
                && kty.backgroundColor !== 'transparent',
                'luukku 2: kirjekortilla ei ole paperin taustaa');
          vaite(!!kty.transform && kty.transform !== 'none',
                'luukku 2: kirjekortti ei ole kallellaan');
        }
      }
      if (paiva === 24) {
        korttiMitattu = true;
        var kortti = sisus.querySelector('.loppukortti');
        vaite(!!kortti, 'luukku 24: jouluaaton loppukorttia ei tullut');
        vaite(!!kortti && kortti.querySelectorAll('a').length >= 2,
              'luukku 24: loppukortista puuttuvat linkit');
        vaite(!!sisus.querySelector('.vuoro--tehty .lahja .lahja__pizza .pohja__tayte'),
              'luukku 24: avattu lahja pizzoineen katosi kuittauksessa (P77, P146)');
        vaite(NorsuAani.koukunAani(24) === 'luukku-24-loppu',
              'luukku 24: lopetuksen ääni on ' + NorsuAani.koukunAani(24) + ' (P146)');
        /* P146: lyhty sammuu luukussa 24. Siirtymä pois mittauksen ajaksi. */
        var l24 = lyhty.querySelector('.lyhty__kuva--palava'), l24h = lyhty.querySelector('.lyhty__hehku');
        l24.style.transition = l24h.style.transition = 'none';
        vaite(parseFloat(getComputedStyle(l24).opacity) === 0
              && parseFloat(getComputedStyle(l24h).opacity) === 0,
              'luukku 24: yläpalkin lyhty palaa yhä, vaikka se sammui tarinassa (P146)');
        l24.style.transition = l24h.style.transition = '';
      } else {
        vaite(!sisus.querySelector('.loppukortti'),
              'luukku ' + paiva + ': loppukortti tuli ennen jouluaattoa');
        vaite(!lyhty.classList.contains('lyhty--sammunut'),
              'luukku ' + paiva + ': lyhty sammui ennen luukkua 24 (P146)');
      }
      /* ⚠️ HAHMON VASTAUS EI SAA KADOTA. Tiivistys pyyhki paneelin, ja Poksin
         repliikki lapsen omaan valintaan hävisi sen mukana (luukut 2, 3, 5, 6). */
      if (viimeRepliikki) {
        repliikkiMitattu = true;
        // Välimerkit ja isot kirjaimet pois: «Lyhty syttyi.» kelpaa, kun
        // repliikki oli «Lyhty syttyi!» — sama lause, ei kadonnut vastaus.
        var siisti = function (x) {
          return (x || '').toLowerCase().replace(/[.!?,:;\s«»–—-]/g, '');
        };
        vaite(siisti(sisus.innerText).indexOf(siisti(viimeRepliikki)) >= 0,
              'luukku ' + paiva + ': hahmon vastaus katosi tiivistykseen: «'
              + viimeRepliikki.slice(0, 40) + '»');
      }
      /* ⚠️ JA LAPSEN OMA TUOTOS JÄÄ NÄKYVIIN: toivepizza (2) ja kympit (5). */
      if (paiva === 2 || paiva === 5) {
        tuotosMitattu = true;
        vaite(!!sisus.querySelector('.vuoro--tehty .pohja'),
              'luukku ' + paiva + ': lapsen oma pizza katosi kuittaukseen');
      }
      vaite((sisus.innerText || '').toLowerCase().indexOf('väärin') < 0,
            'luukku ' + paiva + ': arkissa lukee «väärin»');
      // ⚠️ LUKUJÄRJESTYS: tarinan jatko on tehdyn vuoron ALAPUOLELLA.
      //    Jos se ilmestyy paneelin yläpuolelle, lapsi ei huomaa sitä.
      var tehty = sisus.querySelector('.vuoro--tehty');
      if (tehty) {
        /* ⚠️ JÄRJESTYS LUETAAN KOKO LUUKUSTA, EI YHDESTÄ SÄILIÖSTÄ.
           📐 Ruututilassa (P60) tehty vuoro ja tarinan jatko ovat eri
           ruuduissa, ja säiliökohtainen vertailu sanoi «jatko ei tule
           vuoron alle» KAIKISTA 24 luukusta — vaikka järjestys oli
           oikea. Asiakirjajärjestys vastaa samaan kysymykseen
           molemmissa näkymissä. */
        var jalkeen = Array.prototype.slice.call(sisus.querySelectorAll('.tarina'))
          .some(function (x) {
            return !tehty.contains(x)
              && (tehty.compareDocumentPosition(x) & 4) !== 0;   // FOLLOWING
          });
        vaite(jalkeen, 'luukku ' + paiva + ': tarinan jatko ei tule vuoron alle');
        vaite(tehty.querySelectorAll('button').length === 0,
              'luukku ' + paiva + ': tehdyssä vuorossa on vielä nappeja');
      }
      /* ⚠️ VAPAAEHTOINEN TEHTÄVÄ AJETAAN VASTA TÄSSÄ, kun luukun omat
         väitteet on luettu — se avaa arkkiin uutta sisältöä, ja sitä ennen
         luettu «väärin»-tarkistus koskee luukkua itseään. */
      if (lukkoTarjous) {
        lukkoTarjous.click();
        setTimeout(function () {
          ajaLukko(paiva);
          if (arkki.open) arkki.close();
          kavele(paiva + 1, lopuksi);
        }, 160);
        return;
      }
      if (arkki.open) arkki.close();
      kavele(paiva + 1, lopuksi);
    });
  }

  /* ⚠️ OMA FUNKTIO EIKÄ toimi():N HAARA, KOSKA LUKKO AJETAAN KAHDESTA
     PAIKASTA: ketjusta (jos kaappi on jo auki arkissa) ja luukun lopusta,
     jossa kävelijä napauttaa vapaaehtoisen tehtävän itse auki.
     ⚠️ toimi() EI KÄY lopusta: sen ensimmäinen rivi palaa heti, kun luukku
     on merkitty koetuksi — ja luukun lopussa se jo on. Ensimmäinen yritys
     kutsui sitä silti, ja koko itsetesti kuoli äänettömästi. */
  function ajaLukko(paiva) {
    var nuoliVasen = sisus.querySelector('.lukko__nuoli--vasen');
    if (!nuoliVasen || lukkoMitattu) return;
    lukkoMitattu = true;
    var nuoliOikea = sisus.querySelector('.lukko__nuoli--oikea');
    var laskuriRivi = sisus.querySelector('.lukko__laskuri');
    var nuppiKuva = sisus.querySelector('.lukko__nuppi');
    var sarjaNyt = [];
    nyky.luukku.osat.forEach(function (x) {
      if (x.lisatehtava && x.lisatehtava.yhdistelma) sarjaNyt = x.lisatehtava.yhdistelma;
    });
    vaite(sarjaNyt.length > 0,
          'luukku 4: lukon yhdistelmää ei ole datassa — tehtävää ei voi ratkaista');
    var naksauta = function (d) {
      (d === 'vasen' ? nuoliVasen : nuoliOikea).click();
    };
    var kulmaNyt = function () {
      var m = (nuppiKuva.style.transform || '').match(/-?[\d.]+/);
      return m ? parseFloat(m[0]) : 0;
    };
    /* ⚠️ ENSIN TAHALLAAN VÄÄRÄ SUUNTA. Se on tämän tehtävän ainoa
       kieltäytyminen, ja siksi ainoa paikka, jossa «väärin» voisi
       livahtaa tekstiin. */
    var vaaraSuunta = sarjaNyt[0].suunta === 'vasen' ? 'oikea' : 'vasen';
    naksauta(vaaraSuunta);
    var pal4 = sisus.querySelector('.palaute');
    vaite(kulmaNyt() === 0,
          'luukku 4: väärä suunta ei palauttanut nuppia yläasentoon ('
          + kulmaNyt() + ' astetta)');
    vaite(!laskuriRivi || laskuriRivi.textContent === '',
          'luukku 4: väärän suunnan jälkeen laskurissa lukee «'
          + (laskuriRivi || {}).textContent + '»');
    vaite(!pal4 || pal4.textContent.toLowerCase().indexOf('väärin') < 0,
          'luukku 4: väärästä suunnasta sanotaan «väärin»: '
          + (pal4 || {}).textContent);
    vaite(!sisus.querySelector('.lukko__kaappi'),
          'luukku 4: kaappi aukesi väärällä suunnalla');
    /* ⚠️ JA LIIKAA KÄÄNNETTY ON YHTÄ LAILLA VÄÄRIN. Ilman tätä väitettä
       ylikäännös menisi läpi, ja lukko aukeaisi millä tahansa
       vähintään oikean mittaisella käännöksellä. */
    for (var yli = 0; yli <= sarjaNyt[0].naksauksia; yli++) naksauta(sarjaNyt[0].suunta);
    vaite(kulmaNyt() === 0,
          'luukku 4: liian monta naksausta ei palauttanut nuppia ('
          + kulmaNyt() + ' astetta)');
    // Ja sitten oikea yhdistelmä.
    sarjaNyt.forEach(function (v) {
      for (var i = 0; i < v.naksauksia; i++) naksauta(v.suunta);
    });
    vaite(!!sisus.querySelector('.lukko__kaappi'),
          'luukku 4: oikea yhdistelmä ei avannut kassakaappia');
    vaite(!sisus.querySelector('.lukko__nuolet'),
          'luukku 4: nuolinapit jäivät näkyviin kaapin auettua');
    /* ⚠️ P57 · HOLVI JÄÄ NÄKYVIIN, KUNNES LAPSI JATKAA. Tässä oli
       `setTimeout(valmis, 2200)`, ja avattu holvi repliikkeineen katosi
       2,2 sekunnissa. Väite on kaksiosainen, koska ajastin voi palata
       kahdella tavalla: nappi katoaa, tai nappi jää mutta kuva ei.
       ⚠️ ODOTUS ON PAKKO: jos ajastin palaa, nappi voi olla olemassa
       juuri tällä hetkellä ja silti kadota hetken päästä — siksi
       `lukkoJatka` napautetaan vasta kun kuva on yhä paikallaan. */
    var jatka4 = Array.prototype.slice.call(sisus.querySelectorAll('button'))
      .filter(function (b) { return b.textContent === 'Jatka' && !b.disabled; })[0];
    vaite(!!jatka4, 'luukku 4: holvin auettua ei ole «Jatka»-nappia — '
          + 'lopputulos katoaisi ajastimella (P57)');
    /* ⚠️ VIIMEISENÄ, EI REPLIIKKIEN VÄLISSÄ. Kaapin kuva ja hahmojen
       repliikit ovat se lopputulos, jota lapsi katsoo; nappi niiden
       jälkeen. Ylempi `.lukko__kaappi`-väite kertoo, että holvi aukesi —
       tämä kertoo, ettei nappi ole hautautunut sen alle. */
    vaite(!jatka4 || jatka4.parentNode.lastElementChild === jatka4,
          'luukku 4: «Jatka» ei ole lopputuloksen jälkeen viimeisenä (P57)');
    if (jatka4) jatkoMitattu = true;
  }

  function nappi(teksti) {
    return Array.prototype.slice.call(sisus.querySelectorAll('.vuoro button'))
      .filter(function (b) { return b.textContent.indexOf(teksti) >= 0 && !b.disabled; })[0];
  }
  function uudet(valitsin) {
    return Array.prototype.slice.call(sisus.querySelectorAll(valitsin))
      .filter(function (x) { return !x.disabled && x.offsetParent !== null; });
  }

  /* Täytenappi arvon perusteella.

     ⚠️ NAPIN `textContent` EI OLE ARVO: siinä on myös täytteen nimi
     («oliivi1»). Luukun 19 haara haki ensin nappia ehdolla
     `textContent.trim() === '1'`, ei löytänyt mitään, kutsui `.click()`
     olemattomalle — ja koko itsetesti kuoli kesken kävelyn niin, ettei
     `#koetulos` syntynyt lainkaan. Siksi arvo luetaan SIITÄ elementistä,
     joka sen näyttää, ja varalta aria-labelista.

     ⚠️ JA NIMI ON `arvonTayte` EIKÄ `tayteArvolla`: `toimi`in sisällä on
     jo paikallinen `var tayteArvolla = function …`, ja `var` nostetaan koko
     funktion alkuun `undefined`ina — jolloin se VARJOSTAA tämän ulommassa
     näkyvyysalueessa olevan funktion kaikkialla `toimi`issa. Oire oli
     «tayteArvolla is not a function» sellaisessa kohdassa, jossa funktio on
     selvästi näkyvissä — eikä yksikään syntaksitarkistin näe sitä. */
  function arvonTayte(arvo) {
    var haluttu = String(arvo);
    return uudet('.tayte').filter(function (n) {
      var merkki = n.querySelector('.tayte__arvo');
      if (merkki) return merkki.textContent.trim() === haluttu;
      return (n.getAttribute('aria-label') || '').indexOf(', arvo ' + haluttu) >= 0;
    })[0];
  }

  /* ⚠️ «En löydä, näytä mistä etsiä» ON LUPAUS NÄYTTÄMISESTÄ. Kuva on
     kaksi kertaa kehyksen levyinen, joten merkitty kohta voi olla ruudun
     ulkopuolella — silloin nappi ei lapsen silmissä tee mitään. Mitattu
     29.11.2026 luukussa 7: paperinkulma on 91 % / 78,5 %. */
  /* ⚠️ KUVAN ON SANOTTAVA SAMA KUIN LASKUN. Täytteitä piirrettiin 29.11.2026
     asti kolme per täyte riippumatta arvosta, joten «1 + 9 = 10» näkyi
     kuutena palana — lapsi, joka laskee palat, sai kuusi. Mitataan KESKEN
     kävelyn: valmiit kymppipizzat ovat näkyvissä vain silloin. */
  var viimeRepliikki = null, repliikkiMitattu = false, tuotosMitattu = false;
  var linkkiMitattu = false, korttiMitattu = false, vetoMitattu = false;
  var varitysMitattu = false;
  var viivaMitattu = false;   // P46: ruututekstien ajatusviiva
  var kirjeMitattu = false;   // P35: Basson kirje korttina
  var kymppiMitattu = false;
  var tunnusMitattu = false;
  var lisakorttiMitattu = false;
  var lisakorttiKuvaMitattu = false;
  var jatkoMitattu = false;
  var lopetusMitattu = false;   // P57: yhteinen lopetusnappi mitattu

  /* ⚠️ P55 · LUUKUN TUNNISTE. Mitataan jokaisesta luukusta heti avaamisen
     jälkeen, koska otsikko syntyy silloin. Neljä asiaa, ja kolmas on se,
     jonka takia tämä on mittaus eikä silmäys: kulta on vaalealla arkilla
     eri väri kuin tummalla pohjalla, eikä sitä näe koodista. */
  function kontrasti(a, b) {
    function L(v) {
      var o = v.match(/\d+/g).slice(0, 3).map(function (x) {
        var c = x / 255;
        return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
      });
      return 0.2126 * o[0] + 0.7152 * o[1] + 0.0722 * o[2];
    }
    var x = L(a), y = L(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  }
  function pohjavari(e) {
    for (var n = e; n; n = n.parentElement) {
      var v = getComputedStyle(n).backgroundColor;
      if (v && v !== 'rgba(0, 0, 0, 0)' && v !== 'transparent') return v;
    }
    return 'rgb(255, 255, 255)';
  }
  function mittaaTunnus(paiva, otsikko) {
    var h = document.getElementById('arkkiOtsikko');
    if (!h) { vaite(false, 'luukku ' + paiva + ': arkin otsikkoa ei ole'); return; }
    var t = h.querySelector('.luukkutunnus');
    vaite(!!t, 'luukku ' + paiva + ': otsikosta puuttuu luukun tunniste «Luukku N:»');
    vaite(!sisus.querySelector('.paivamerkki'),
          'luukku ' + paiva + ': oranssi päivämäärälappu on palannut (P55)');
    vaite((h.textContent || '').indexOf('joulukuuta') < 0,
          'luukku ' + paiva + ': otsikossa on päivämäärä — se kuuluu luukkulistaan (P55): '
          + h.textContent);
    if (!t) return;
    vaite(t.textContent === 'Luukku ' + paiva + ':',
          'luukku ' + paiva + ': tunniste on «' + t.textContent
          + '», pitäisi olla «Luukku ' + paiva + ':» (kaksoispiste, ei ajatusviivaa)');
    vaite((h.textContent || '').indexOf('Luukku ' + paiva + ': ' + otsikko) === 0,
          'luukku ' + paiva + ': otsikko ei ole «Luukku N: Nimi»: ' + h.textContent);
    var ts = getComputedStyle(t);
    vaite(ts.backgroundColor === 'rgba(0, 0, 0, 0)' || ts.backgroundColor === 'transparent',
          'luukku ' + paiva + ': tunnisteella on taustalaatikko (' + ts.backgroundColor + ')');
    /* ⚠️ TÄMÄ VÄITE ON SE, JOKA ESTÄÄ P55:N «KORJAAMISEN» TAKAISIN
       LUKUKELVOTTOMAKSI. --kulta #FFC53D on arkin kermalla 1,55:1. */
    var k = kontrasti(ts.color, pohjavari(t));
    vaite(k >= 4.5, 'luukku ' + paiva + ': tunnisteen kontrasti on vain '
          + k.toFixed(2) + ':1 (' + ts.color + ' pohjalla ' + pohjavari(t)
          + ') — pienen tekstin raja on 4,5:1');
    /* Ääni- ja tekstikytkimet pysyvät omalla rivillään OIKEASSA REUNASSA
       (P55). ⚠️ Paikka on mitattava eikä pääteltävä: palkki oli
       `space-between`, ja kun päivälappu poistui sen ensimmäisenä lapsena,
       ainoa jäljelle jäänyt lapsi valui rivin alkuun. Mikään ei kaatunut.
       ⚠️ Luukussa jolla ei ole äänitystä kytkimet ovat 0 × 0, eikä se ole
       vika — paikka mitataan vain kun ne näkyvät. */
    var palkki = sisus.querySelector('.ylapalkki');
    vaite(palkki && palkki.querySelectorAll('button').length >= 2,
          'luukku ' + paiva + ': ääni- ja tekstikytkimet eivät ole yläpalkissa');
    if (palkki) {
      /* ⚠️ SÄÄNTÖ MITATAAN AINA, GEOMETRIA VAIN KUN ON MITATTAVAA.
         Ensimmäinen versio luki vain nappien paikan — ja päättömässä
         ajossa kytkimet ovat 0 × 0 (äänitystä ei ole ladattu), joten
         väite ohitettiin jokaisessa luukussa: väitemäärä ei noussut
         yhtään. Vartija joka ei aja näyttää katteelta. */
      /* ⚠️ Chrome laskee `flex-end`in muotoon `flow-end`, joten molemmat
         kirjoitusasut kelpaavat — samoin `end` ja `right`. Ensimmäinen
         versio vertasi vain merkkijonoon 'flex-end' ja oli punainen
         jokaisessa luukussa oikeasta koodista. */
      var tasaus = getComputedStyle(palkki).justifyContent;
      vaite(['flex-end', 'flow-end', 'end', 'right'].indexOf(tasaus) >= 0,
            'luukku ' + paiva + ': yläpalkki ei työnnä kytkimiä oikeaan '
            + 'reunaan (justify-content: ' + tasaus + ')');
      var napit = palkki.querySelectorAll('button');
      var vika = napit[napit.length - 1];
      var nr = vika ? vika.getBoundingClientRect() : null;
      var pr = palkki.getBoundingClientRect();
      if (nr && nr.width > 0) {
        vaite(pr.right - nr.right <= 4,
              'luukku ' + paiva + ': kytkimet eivät ole yläpalkin oikeassa '
              + 'reunassa (nappi päättyy ' + Math.round(nr.right)
              + ', palkki ' + Math.round(pr.right) + ')');
      }
    }
    tunnusMitattu = true;
  }
  function kymppikuva(paiva) {
    Array.prototype.slice.call(sisus.querySelectorAll('.valmispizza'))
      .forEach(function (k) {
        var lasku = (k.querySelector('.valmispizza__lasku') || {}).textContent || '';
        var summa = lasku.split('=')[0].split('+').reduce(function (a, b) {
          return a + (parseInt(b, 10) || 0);
        }, 0);
        if (!summa) return;
        var palat = k.querySelectorAll('.pohja__tayte').length;
        kymppiMitattu = true;
        vaite(palat === summa, 'luukku ' + paiva + ': kymppipizzassa ' + palat
              + ' palaa, mutta lasku sanoo «' + lasku + '»');
      });
  }

  /* ⚠️ TÄYTE EI SAA MAATA KUORELLA, JA POHJAN TILAN ON VASTATTAVA SISÄLTÖÄ.
     Pohja on 30.11.2026 alkaen oikea kuva eikä liukuväri, ja kuvan juusto
     loppuu 72 %:iin säteestä (mitattu renkaittain lähdekuvasta). Vanha
     sijoittelu oli mitattu liukuväristä ja olisi jättänyt suurimmat palat
     kuorelle — se ei kaadu, ei näy konsolissa eikä rikkoudu äänekkäästi,
     joten se mitataan ruudulta.

     Kaksi väitettä samassa: palan reuna juustolla, ja oikea pohjakuva
     (tyhjä taikina vs. paistettu). Jälkimmäinen myös paljastaa rikkoutuneen
     polun — CSS:n taustakuva ei kerro puuttumisestaan mitään. */
  /* ⚠️ KYLTIN TEKSTIN ON MAHDUTTAVA PANEELILLE. Teksti kirjoitetaan koodilla
     kuvan päälle (E6), ja sen koko seuraa kyltin leveyttä. Kirjasinta
     suurennettiin 1.12.2026 (`/13` → `/11`) ja laatikko kallistettiin, joten
     pidempi lause valuisi puulle — eikä se kaada mitään: teksti vain menee
     reunan yli ja näyttää siltä kuin kyltti olisi väärän kokoinen.
     Kallistus kasvattaa korkeutta `leveys · sin(kulma)` verran, ja se
     lasketaan mukaan — muuten väite läpäisisi juuri sen muutoksen takia,
     jota varten se kirjoitettiin. */
  var kylttiMitattu = false;
  function kylttiMahtuu(paiva) {
    Array.prototype.slice.call(sisus.querySelectorAll('.kyltti'))
      .forEach(function (k) {
        if (k.style.visibility === 'hidden') return;
        /* ⚠️ `offsetWidth` EIKA `getBoundingClientRect` — KIERTO ON JO SIINA.
           Kierretyn elementin rect on akselien suuntainen reunalaatikko, eli
           se SISALTAA jo `leveys · sin(kulma)` -lisan. Ensimmainen versio
           laski sen paalle viela kerran ja vaitti kolmirivisen kyltin
           ylivuotavan 94 px:lla 74:sta, vaikka se mahtui. Kaksinkertainen
           kirjaus on sita ilkeampi, etta se nakyy vasta kallistetulla
           kyltilla — eli juuri silla muutoksella jota varten vaite on. */
        var kleveys = k.offsetWidth, kkorkeus = k.offsetHeight;
        // Kuvan latautuessa laatikolla ei ole kokoa: silloin mitattaisiin latausta.
        if (kleveys < 20) return;
        var kulma = Math.abs(parseFloat(k.dataset.kallistus || '0')) * Math.PI / 180;
        var korkein = 0, levein = 0;
        Array.prototype.slice.call(k.querySelectorAll('.kyltti__rivi'))
          .forEach(function (r) {
            levein = Math.max(levein, r.offsetWidth);
            korkein += r.offsetHeight;
          });
        if (!levein) return;
        kylttiMitattu = true;
        /* Data sanoo kulman, ja tyylin on noudatettava sita. Ilman tata
           `kallistus` voisi lakata vaikuttamasta hiljaa — teksti olisi vain
           taas suorassa vinolla kyltilla. */
        vaite(!kulma || getComputedStyle(k).transform !== 'none',
              'luukku ' + paiva + ': kyltille on annettu kallistus, mutta '
              + 'teksti on suorassa');
        /* Kierto levittaa tekstilohkoa molempiin suuntiin: leveys kasvaa
           `korkeus · sin`, korkeus `leveys · sin`. Molemmat on laskettava,
           tai kallistus vie tekstin reunan yli huomaamatta. */
        var sin = Math.sin(kulma), cos = Math.cos(kulma);
        var tarveL = levein * cos + korkein * sin;
        var tarveK = korkein * cos + levein * sin;
        vaite(tarveL <= kleveys + 1,
              'luukku ' + paiva + ': kyltin teksti on leveämpi kuin kyltti ('
              + Math.round(tarveL) + ' px / ' + Math.round(kleveys) + ' px)');
        vaite(tarveK <= kkorkeus + 1,
              'luukku ' + paiva + ': kyltin teksti ei mahdu korkeussuunnassa ('
              + Math.round(tarveK) + ' px / ' + Math.round(kkorkeus) + ' px)');
      });
  }

  var pohjaMitattu = false;
  function pohjakuvaOikein(paiva) {
    Array.prototype.slice.call(sisus.querySelectorAll('.pohja'))
      .forEach(function (pohja) {
        var r = pohja.getBoundingClientRect();
        // Kuvan latautuessa koko on olematon: silloin mitattaisiin latausta.
        if (r.width < 20) return;
        var palat = pohja.querySelectorAll('.pohja__tayte');
        var tausta = getComputedStyle(pohja).backgroundImage || '';
        /* ⚠️ OMAN KUVANSA KANTAVA POHJA EI OLE TÄMÄN SÄÄNNÖN ALAINEN.
           Luukun 19 sydänpohja on taikinasta muotoiltu sydän, ei pyöreä
           pizza, ja sen kuva tulee datasta (`pohjakuva`). Tyhjä/paistettu
           -pari koskee jaettua pizzapohjaa; täällä se vaatisi kaksi
           sydänkuvaa, mikä ei ole päätetty. */
        if (pohja.classList.contains('pohja--sydan')) return;
        var odotus = palat.length ? 'pizzapohja.webp' : 'pizzapohja-tyhja.webp';
        pohjaMitattu = true;
        vaite(tausta.indexOf(odotus) >= 0,
              'luukku ' + paiva + ': pohjassa on ' + palat.length
              + ' palaa, mutta taustakuva ei ole «' + odotus + '» (' + tausta + ')');
        var sade = r.width / 2, kx = r.left + sade, ky = r.top + r.height / 2;
        Array.prototype.slice.call(palat).forEach(function (pala) {
          var q = pala.getBoundingClientRect();
          var dx = q.left + q.width / 2 - kx, dy = q.top + q.height / 2 - ky;
          var etaisyys = Math.sqrt(dx * dx + dy * dy) + Math.max(q.width, q.height) / 2;
          /* ⚠️ RAJA ON KUORI, EI JUUSTO — JA NE OVAT ERI LUKU. Tässä luki
             1.12.2026 asti 72 %, joka on mitattu JUUSTON reuna; väite taas
             sanoo «täyte makaa kuorella». Kaksi eri asiaa oli niputettu
             yhdeksi luvuksi, ja seuraus oli näkyvä: täytteet jäivät läjään
             keskelle, koska kastinreuna 75–81 % jäi käyttämättä.
             📐 Mitattu renkaittain `pizzapohja.webp`:stä 1.12.2026:
             juusto 0–73 % · punainen kastinreuna 75–81 % · kuori 81–95 %. */
          vaite(etaisyys <= sade * 0.80 + 1,
                'luukku ' + paiva + ': täyte makaa kuorella ('
                + Math.round(100 * etaisyys / sade) + ' % säteestä, kuori '
                + 'alkaa 81 %:stä)');
        });
      });
  }

  var hetkiMitattu = false;
  var koukkuMitattu = false;
  var jakoMitattu = false;
  var vihjeMitattu = false;
  var raahausMitattu = false;
  var lyhtyMitattu = false;
  var lisaMitattu = false;
  var jatkaMitattu = false;
  var osioPorttiMitattu = false, tehtPyyhkaisyMitattu = false;   // P72, 23.12.2026
  var osioJatkaMitattu = false;   // P72: osion oma «Jatka» (ei muutoshetken)
  var yksiNappiMitattu = false;   // 9.12.2026: Tehtava-osiossa EI omaa «Jatka»a
  var palkkiKehysMitattu = false; // 9.12.2026: palkki karusellin kehyksessa
  var jatkoKuvaMitattu = false;  // P89 kohta 5
  var alapehmusteMitattu = false;  // P90 A.7
  var palkkiMuuallaMitattu = false; // ...ja nakyvissa muussa kuin ruudussa 1
  var kertojaLahdeMitattu = false; // P72: mista soitaNykyinen etsii raidan
  var palkkiMitattu = false;      // P73: ylapalkin mitat avatusta luukusta
  var asetteluMitattu = false;    // P76 kohta 3: kortin sisareuna
  var asetteluHuomiot = {};
  var toistoMitattu = false;      // P76 kohta 2: nappi ohjeen vieressa
  var toistoHuomiot = {};
  var pilleriHuomiot = {};        // Marko 7.12.: tarinassa ei nappia
  var tulosMitattu = false;       // P77 kohta 4: tuotos jaa kuittaukseen
  var tulosOdotus = {};
  /* ⚠️ LUUKKU KERRALLAAN, EI YKSI KOKO KAVELYSTA. Tassa oli yksi lippu
     ja ehto `paiva === 2`, eli aanitilan asettelua mitattiin TASAN YHDESTA
     luukusta. 📐 6.12.2026: P68 oli nimenomaan aanitilan vika, jonka Marko
     nakyi luukussa 6 — ja juuri luukut 3-7 olivat mittaamattomia.
     Aanitys on luukuilla 1-7 (32 tiedostoa), joten mitattavia on kuusi:
     luukku 1 jaa pois mitatusta syysta (ks. alla). */
  var kuunteluMitatut = {};
  var topsyMitattu = false;
  var kylttiJalkeenMitattu = false;
  var sulkuMitattu = false;

  /* Luukun 10 kattavuusliput (P87). ⚠️ Haara, jota ei kuljeta, näyttää
     tasan samalta kuin haara joka pitää — siksi jokainen näistä on
     asetettava käynnin aikana ja väitetään kävelyn lopussa. */
  var vaaraTayteMitattu = false;
  var pizzakuva10Nahty = false;
  var lukuMitattu = false;
  var kysymysAaniMitattu = false;
  var kolmeParia10 = false;
  var lukkoMitattu = false;
  var valintaMitattu = false;
  var rekiMitattu = false;
  var tilausMitattu = false;
  var paritMitattu = false;
  var viivatMitattu = false;

  /* Käyttääkö jokin luukku tätä tehtävälajia juuri nyt? */
  /* Mitä sanajonoja teko soittaisi? Päätön selain ei soita mitään. */
  function koeJono(teko) {
    var nimet = [], aOli = tila.aani, jOli = NorsuAani.jono;
    tila.aani = true;
    NorsuAani.jono = function (ns) { nimet = nimet.concat(ns || []); return Promise.resolve(true); };
    try { teko(); }
    finally { NorsuAani.jono = jOli; tila.aani = aOli; }
    return nimet;
  }
  function kalenterissa(laji) {
    return ((window.TARINA && window.TARINA.luukut) || []).some(function (l) {
      return ((l && l.osat) || []).some(function (x) {
        return x && (x.laji === laji || x.tehtava === laji);
      });
    });
  }
  var sienetMitattu = false;
  /* ⚠️ LUUKULLA 9 ON KAKSI LIPPUA, VAIKKA TEHTAVA ON YKSI. `sienetMitattu`
     nousee jo kysymyksesta, ja kun se 7.12.2026 oli ainoa lippu, koko
     hyllyvaihe jai saavuttamatta ilman etta yksikaan vaite punertui: sarja
     oli vihrea koska se ei mitannut mitaan. Siksi hyllylla on oma lippunsa.
     📐 9.12.2026 taalla oli kolmas lippu `sienetVanhaMitattu` ja osoitelippu
     `ESIKATSELU9`, koska luukku 9 oli kahtena tehtavana (`?sienet=1`).
     Marko poisti lipun samana paivana, vanha runko poistettiin, ja naiden
     mukana laheni myos osan 2 kolmas kavely. */
  var sienetVaiheetMitattu = false;
  var sienet9JatkaMitattu = false;   // P57: luukun 9 lopputuloksen «Jatka» painettu
  /* 🖼️ KUVAKAAPPAUSGALLERIA (P76 kohta 5). `?koe=1&pysayta=9-3` kavelee
     aivan normaalisti ja JAA SEISOMAAN luukun 9 kolmanteen askeleeseen,
     jotta Chromen `--screenshot` nakee sen mita lapsi siina kohdassa
     nakee. ⛔ EI OMAA KAVELIJAA: galleria kayttaa samaa `toimi`a kuin
     vartija, koska kaksi kavelijaa ajautuisi erilleen ja galleria
     alkaisi nayttaa ruutua jota kukaan ei mittaa. */
  var PYSAYTA = (function () {
    var v = par.get('pysayta');
    if (!v) return null;
    var osat = String(v).split('-');
    return { paiva: parseInt(osat[0], 10) || 0,
             askel: Math.max(0, parseInt(osat[1], 10) || 0) };
  })();
  var vaakaMitattu = false;
  var avausMitattu = false;
  var uuniMitattu = false;
  var ohjelmointiMitattu = false;
  var lautasMitattu = false;
  var sydanMitattu = false;
  var hyllyMitattu = false;
  var todisteMitattu = false;
  var lahjaMitattu = false, lahjaValitsinMitattu = false;   // P146
  var valokuvaMitattu = false;
  var reseptiMitattu = false;
  var paristotMitattu = false;
  var leikkaaMitattu = false;
  var arvopizzatMitattu = false;
  var lampoMitattu = false;
  var kultaMitattu = false;
  var kannutMitattu = false;
  var kuvanvaihtoMitattu = false;   // P142: tehtavan jalkeinen kuva kavelyssa
  /* ⚠️ SORMI EI SAA KÄYNNISTÄÄ JS-RAAHAUSTA. Etsintäkehystä vierittää
     sormella selain itse (`touch-action: pan-x pan-y`); jos JS kirjoittaa
     samaan aikaan `scrollLeft`ia, kuva pomppii eikä kiveen osu. Vika näkyi
     1.12.2026 yhdellä puhelimella neljästä, joten väite on tehtävä
     KOODISTA eikä laitteesta — laite ratkaisee vain sen, kumpi vierittäjä
     voittaa, ei sitä onko kilpailua. */
  function raahausVainHiirella(kehys) {
    function alkaako(laji) {
      kehys.dispatchEvent(new PointerEvent('pointerdown',
        { pointerType: laji, bubbles: true, clientX: 10, clientY: 10 }));
      var alkoi = kehys.classList.contains('etsinta--raahataan');
      window.dispatchEvent(new PointerEvent('pointerup', { bubbles: true }));
      return alkoi;
    }
    raahausMitattu = true;
    vaite(alkaako('mouse') === true,
          'etsintakuvan raahaus ei ala hiirella — tietokoneella kuvaa ei voi liikuttaa');
    vaite(alkaako('touch') === false,
          'etsintakuvan raahaus alkaa SORMELLA: selain ja JS vierittavat samaa '
          + 'kehysta yhta aikaa, ja kuva pomppii');
  }
  /* ⚠️ LYHTY ON LUUKUN 1 PALKINTO, JA SEN RIKKOUTUMINEN ON HILJAISTA.
     Puuttuva kuva ei kaada mitään, väärä kolon prosentti vie kiven kuvan
     ulkopuolelle, ja poistettu CSS-sääntö jättää lyhdyn sammuneeksi —
     eikä yksikään niistä kirjoita konsoliin.

     ⚠️ SYTYTYS MITATAAN LUOKASTA JA LASKETUSTA TYYLISTÄ, EI HETKESTÄ.
     Lyhty palaa noin sekunnin ennen kuin paneeli tiivistyy ja koko
     elementti poistetaan DOMista, joten oikean hetken odottaminen olisi
     kilpa-ajo kävelijän askelten kanssa: joskus vihreä, joskus punainen.
     Luokka lisätään tässä itse ja poistetaan heti. Se, että `syty()`
     todella kutsutaan, on `tyokalut/lyhtykoe.py`:n väite. */
  function lyhtyNakyy(paiva) {
    var l = sisus.querySelector('.tehtavalyhty');
    var pohja = l && l.querySelector('.tehtavalyhty__kuva:not(.tehtavalyhty__kuva--palava)');
    var palava = l && l.querySelector('.tehtavalyhty__kuva--palava');
    /* ⚠️ EI MITATA ENNEN KUIN KUVA ON LADATTU. `complete` on epätosi niin
       kauan kuin haku on kesken, ja silloin kuvalla ei ole korkeutta —
       jolloin JOKA kolo olisi «kuvan ulkopuolella» ja väite mittaisi
       latausjärjestystä. Seuraava askel yrittää uudelleen, ja
       `lyhtyMitattu` paljastaa, jos mittaus ei osu kertaakaan. */
    if (!l || !pohja || !palava) return;
    if (!pohja.complete || !palava.complete) return;
    lyhtyMitattu = true;
    vaite(pohja.naturalWidth > 0,
          'luukku ' + paiva + ': lyhtykuvaa ei ole (' + pohja.getAttribute('src') + ')');
    vaite(palava.naturalWidth > 0,
          'luukku ' + paiva + ': palavaa lyhtykuvaa ei ole ('
          + palava.getAttribute('src') + ')');
    // Puuttuvalla kuvalla ei ole korkeutta: asettelua ei voi mitata.
    if (pohja.clientWidth < 20 || pohja.clientHeight < 20) return;
    var kolot = Array.prototype.slice.call(l.querySelectorAll('.tehtavalyhty__kolo'));
    vaite(kolot.length === 10,
          'luukku ' + paiva + ': lyhdyssä on ' + kolot.length + ' koloa, ei kymmentä');
    var r = pohja.getBoundingClientRect();
    var ulkona = kolot.filter(function (x) {
      var p = x.getBoundingClientRect();
      return p.left < r.left - 1 || p.right > r.right + 1
          || p.top < r.top - 1 || p.bottom > r.bottom + 1;
    });
    vaite(ulkona.length === 0, 'luukku ' + paiva + ': ' + ulkona.length
          + ' kiven kolo on lyhtykuvan ulkopuolella');
    /* ⚠️ HÄIVYTYS ON KYTKETTÄVÄ POIS MITTAUKSEN AJAKSI. Kun luokka
       lisätään, siirtymä alkaa nollasta — ja `getComputedStyle` palauttaa
       sen hetken arvon, siis 0. Mittaus kertoi «sytytysluokka ei sytytä»
       vaikka sääntö oli kunnossa: mitattiin animaation alkua, ei sääntöä. */
    var siirtyma = palava.style.transition;
    palava.style.transition = 'none';
    var pimeana = parseFloat(getComputedStyle(palava).opacity);
    l.classList.add('tehtavalyhty--palaa');
    var palaen = parseFloat(getComputedStyle(palava).opacity);
    l.classList.remove('tehtavalyhty--palaa');
    palava.style.transition = siirtyma;
    vaite(pimeana < 0.1,
          'luukku ' + paiva + ': palava lyhty näkyy jo ennen sytytystä');
    vaite(palaen > 0.9, 'luukku ' + paiva + ': sytytysluokka ei sytytä lyhtyä '
          + '(palavan kuvan läpinäkyvyys ' + palaen + ')');
  }

  function vihjeNakyy(paiva) {
    var apu = nappi('En löydä');
    var kehys = sisus.querySelector('.etsinta');
    // ⚠️ EI MITATA ENNEN KUIN KEHYKSELLÄ ON KOKO. Kuvan latautuessa korkeus
    //    on 2 px, ja silloin jokainen kohta olisi «ulkopuolella» — väite
    //    mittaisi latausjärjestystä eikä vihjettä. Seuraava askel yrittää
    //    uudelleen, ja `vihjeMitattu` paljastaa, jos mittaus ei osu kertaakaan.
    if (!apu || !kehys || kehys.clientHeight < 20) return;
    if (!raahausMitattu) raahausVainHiirella(kehys);
    apu.click();
    var piste = uudet('.loytopiste--vihje')[0];
    if (!piste) return;
    var p = piste.getBoundingClientRect(), k = kehys.getBoundingClientRect();
    vihjeMitattu = true;
    vaite(p.left >= k.left - 1 && p.right <= k.right + 1 &&
          p.top >= k.top - 1 && p.bottom <= k.bottom + 1,
          'luukku ' + paiva + ': vihje merkitsi kohdan kehyksen ulkopuolelta '
          + '(kohta ' + Math.round(p.left - k.left) + ',' + Math.round(p.top - k.top)
          + ' kehyksessä ' + Math.round(k.width) + '×' + Math.round(k.height) + ')');
  }

  /* Yksi askel = yksi napautus. Jatkaa kunnes luukku on koettu tai
     askeleita on liikaa (silloin jokin tehtävä ei etene — ja se näkyy
     ylempänä «ei päässyt loppuun» -väitteenä). */
  /* P73: yläpalkki avatussa luukussa — yksi rivi, napit 44 px, ei
     rivitystä, ja kuvan alareunasta otsikkoon enintään 60 px. */
  function palkkiMahtuu(paiva) {
    var palkki73 = sisus.querySelector('.ylapalkki');
    var rivi = sisus.querySelector('.soitin');
    if (!palkki73 || !rivi || !arkki.open) return;
    if (!palkki73.getBoundingClientRect().width) return;
    /* 🔴 MITATAAN TASAN KERRAN, EI JOKA LUUKUSTA. 📐 Mitattu 7.12.2026:
       luukkukohtainen salpa (`data-koe-p73`) maksoi KOLME luukun 6
       mutaatiota — «tehtava ei mahdu ruutuun», «tomaatti menee siniseen
       keltaisen vuorolla» ja «vaara vuoro moittii lasta». Ne eivat
       kaatuneet vaan jaivat AJAMATTA: mittaus ottaa `arkki--ei-aania`n
       pois ja kapeuttaa arkin 336 px:iin, ja luukun 6 vedot menevat siita
       eri tilaan. Sama hinta jonka aanitilan mittaus maksoi 6.12. —
       ⛔ ALA LAAJENNA TATA USEAMPAAN LUUKKUUN AJAMATTA
       `--mutaatiot --vain="luukun 6"`: kattavuuden kasvattaminen voi
       maksaa olemassa olevia vartijoita, ja hinta nakyy VAIN mutaatiossa.
       Palkki on sama komponentti joka luukussa, joten yksi riittaa. */
    if (palkkiMitattu) return;
    palkkiMitattu = true;
    /* ⚠️ SOITIN NAKYVIIN MITTAUKSEN AJAKSI: piilossa oleva soitin ei vie
       tilaa, joten piilotettuna rivitysmittaus olisi tyhja. */
    var piiloon = rivi.classList.contains('soitin--piilossa');
    if (piiloon) rivi.classList.remove('soitin--piilossa');
    /* 🔴 JA AANI- JA TEKSTI-NAPIT OVAT PIILOSSA KOKO KOKEEN AJAN. Paaton
       selain ei soita mitaan, joten arkki saa `arkki--ei-aania`n, joka
       piilottaa `.saatimet`in — ja rivi, jota P73 koskee, ei ollut
       mitattavissa lainkaan. 📐 Mitattu 7.12.2026: uralle jai 88 px
       366 px:n arkissa, vaikka kolmen napin kanssa rivi ylivuotaa.
       Mittauksen ajaksi luokka otetaan pois: lapsi jolla aani on paalla
       nakee taman rivin. ⛔ Ala mittaa ilman tata — se on tyhja mittaus
       joka nayttaa vihrealta. */
    var eiAania = arkki.classList.contains('arkki--ei-aania');
    if (eiAania) arkki.classList.remove('arkki--ei-aania');
    var aika73 = rivi.querySelector('.soitin__aika');
    var vanhaAika = aika73 ? aika73.textContent : '';
    if (aika73) aika73.textContent = '0:02 / 0:34';
    /* 🔴 PAATON SELAIN EI MENE PUHELIMEN LEVEYTEEN: `--window-size=390,844`
       antaa `innerWidth`in 500 px (mitattu 7.12.2026; macOS:n ikkunan
       vahimmaisleveys). Siksi rivin mitat mitataan KAHDELLA PUHELIMEN
       LEVEYDELLA kapeuttamalla arkkia itseaan — 390 ja 360 px miinus
       arkin oma 24 px:n marginaali. 📐 Ilman tata mutaatio joka
       kasvatti ajan fontin 2,4 rem:iin MENI LAPI: 500 px:n ruudulla
       uralle jai 198 px, vaikka puhelimella se kuivui nollaan.
       ⛔ Ala mittaa pelkalla ikkunan leveydella: se ei ole se leveys
       jolla luukkua luetaan. */
    var vanhaLeveys = arkki.style.width;
    [366, 336].forEach(function (lev) {
      arkki.style.width = lev + 'px';
      var pr = palkki73.getBoundingClientRect();
      vaite(palkki73.scrollWidth <= palkki73.clientWidth + 1,
            'luukku ' + paiva + ': yläpalkki rivittyy ' + lev
            + ' px:n arkissa (' + palkki73.scrollWidth + ' > '
            + palkki73.clientWidth + ')');
      vaite(pr.height <= 56,
            'luukku ' + paiva + ': yläpalkki on ' + Math.round(pr.height)
            + ' px korkea ' + lev + ' px:n arkissa — kaksi riviä (P73 kohta 1)');
      /* ⛔ Napit eivat pienene (P73 kohta 2): tila otetaan toiselta
         rivilta, ei kosketusalueelta. */
      Array.prototype.slice.call(palkki73.querySelectorAll('.saadin'))
        .forEach(function (b) {
          var br = b.getBoundingClientRect();
          if (!br.width) return;        // piilossa oleva ei ole kutistunut
          vaite(br.height >= 43.5 && br.width >= 43.5,
                'luukku ' + paiva + ': yläpalkin nappi kutistui ('
                + Math.round(br.width) + ' × ' + Math.round(br.height)
                + ' px, pitää olla 44) ' + lev + ' px:n arkissa');
        });
      /* ⚠️ URA EI SAA KUIVUA NOLLAAN (P73 kohta 3: «palkki joustaa»).
         📐 Mitattu 7.12.2026: ura on 119 px 390 px:n puhelimella ja
         77 px ruututilassa 360 px:lla. Ja tama on se vaite jota ensin
         EI ollut: `.soitin` joustaa (`flex:1 1 auto; min-width:0`),
         joten rivi ei ylivuoda — ura vain katoaa. Ylivuotovaite ei siis
         kata kelauksen katoamista. */
      var ura = palkki73.querySelector('.soitin__ura');
      if (ura) {
        vaite(ura.getBoundingClientRect().width >= 56,
              'luukku ' + paiva + ': kelausura kapeni '
              + Math.round(ura.getBoundingClientRect().width)
              + ' px:iin ' + lev + ' px:n arkissa (vähintään 56)');
      }
    });
    arkki.style.width = vanhaLeveys;
    var kuva73 = sisus.querySelector('.paivakuva');
    var ots73 = sisus.querySelector('.otsikko');
    if (kuva73 && ots73 && kuva73.getBoundingClientRect().height) {
      var vali73 = ots73.getBoundingClientRect().top
                 - kuva73.getBoundingClientRect().bottom;
      vaite(vali73 <= 60,
            'luukku ' + paiva + ': kuvan alareunasta otsikkoon '
            + Math.round(vali73) + ' px (enintään 60, P73 kohta 2)');
    }
    if (aika73) aika73.textContent = vanhaAika;
    if (piiloon) rivi.classList.add('soitin--piilossa');
    if (eiAania) arkki.classList.add('arkki--ei-aania');
  }

  /* 🔴 P76 kohta 3 · MIKAAN EI YLITA KORTIN SISAREUNAA. Marko 7.12.2026
     puhelimen kuvakaappauksesta: «Tama kuva ei asetu natisti ruudulle.»
     📐 Syy oli `.laatikko{margin:12px -32px 0}` — negatiivinen marginaali,
     joka oli oikein vieritettavassa nakymassa ja vaara sen jalkeen kun
     P72 toi tehtavan kultareunaisen kortin sisaan.

     ⚠️ TAMA ON ERI VAITE KUIN «EI VAAKAVIERITYSTA». Kortti on arkin
     sisalla, joten 32 px kortin yli ei viela vierita arkkia lainkaan —
     vanha vaite oli vihrea koko ajan. Mitattava on KORTIN sisareuna.

     ⛔ ALA KAPEUTA ARKKIA TASSA. `palkkiMahtuu` tekee niin, ja se maksoi
     kolme luukun 6 mutaatiota: kapeutus vaihtaa vetojen tilan kesken
     tehtavan. Oikea puhelinleveys tulee osasta 5, joka ajaa KOKO
     lapikavelyn 390 ja 360 px:n kehyksessa — siella media-ehdot ovat
     aidot, eika mitaan kapeuteta.

     ⚠️ KLIPATTU EI OLE YLIVUOTO: jos valissa on esi-isa jolla on
     `overflow` muu kuin `visible`, se leikkaa — lapsi ei nae mitaan
     kortin yli. Ilman tata ehtoa vaite huutaisi oikeasta koodista
     (`.opastus__kuva` on tasan sellainen), ja vaara halytys opettaa
     ohittamaan halytykset. */
  function asetteluMahtuu(paiva) {
    if (!ruudut || !arkki.open) return;
    var osio = ruudut.lista[ruudut.nyt];
    if (!osio || !osio.sisus) return;
    var kortit = Array.prototype.slice.call(osio.sisus.querySelectorAll('.vuoro'));
    kortit.forEach(function (kortti) {
      var kr = kortti.getBoundingClientRect();
      if (!kr.width) return;
      var t = getComputedStyle(kortti);
      var vasen = kr.left + parseFloat(t.borderLeftWidth || 0)
                + parseFloat(t.paddingLeft || 0);
      var oikea = kr.right - parseFloat(t.borderRightWidth || 0)
                - parseFloat(t.paddingRight || 0);
      /* ⚠️ YKSI VAITE PER KORTTI, EI PER ELEMENTTI. Kortissa on satoja
         elementteja ja lapikavelylla kuusikymmenta askelta: alkiokohtainen
         `vaite` tuplaisi vaitemaaran kymmenkertaiseksi eika kertoisi
         enempaa. Yli menevat kerataan ja raportoidaan nimilla. */
      var yli = [];
      Array.prototype.slice.call(kortti.querySelectorAll('*')).forEach(function (x) {
        var r = x.getBoundingClientRect();
        if (!r.width || !r.height) return;
        var ts = getComputedStyle(x);
        if (ts.visibility === 'hidden' || ts.position === 'fixed') return;
        // Leikkaako jokin esi-isa? Silloin yli menevaa ei nae kukaan.
        for (var e = x.parentNode; e && e !== kortti; e = e.parentNode) {
          var es = getComputedStyle(e);
          if (es.overflowX !== 'visible' || es.overflowY !== 'visible') return;
        }
        /* ⚠️ «REUNASTA REUNAAN» ON NIMETTY POIKKEUS, EI VAIMENNIN.
           Luukun 12 tehtava on yksi kuvitettu nakyma, joka P96 kohdan 1
           mukaan ulottuu kortin reunoihin («ei kermanvarista korttia sen
           takana») — sama periaate kuin paivakuvalla ja `.opastus__kuva`lla
           (luukku 6, «kuva reunasta reunaan»). Sellainen elementti saa
           ulottua kortin ULKOREUNAAN, muttei sen yli: saanto ei loyseny
           kaikille, vaan vain sille joka sanoo sen itse luokallaan. ⛔ Ala
           lisaa tata luokkaa vaientaaksesi hälytyksen — P76:n vika oli
           tehtavalaatikko joka vuoti KORTIN ULKOPUOLELLE, ja se jaa yha
           kiinni. */
        var reunasta = !!(x.closest && x.closest('.vuoro-reunasta'));
        var v2 = reunasta ? kr.left : vasen;
        var o2 = reunasta ? kr.right : oikea;
        if (r.left >= v2 - 0.6 && r.right <= o2 + 0.6) return;
        /* ⚠️ POLKU MUKAAN VIESTIIN. Pelkka luokkanimi ja kaksi lukua eivat
           kerro MIKSI elementti on siella missa se on — mitattuna (7.12.)
           sama viesti sopi kolmeen eri selitykseen, ja arvaaminen maksoi
           kolme kierrosta. Polku kertoo kumpi saanto venyttaa. */
        /* ⚠️ SVG-ELEMENTIN `className` ON OBJEKTI, EI MERKKIJONO
           (`SVGAnimatedString`), ja se tulosti viestiin «[object …».
           `getAttribute` antaa saman arvon molemmille. */
        var nimi = function (y) {
          return ((y.getAttribute && y.getAttribute('class'))
                  || y.tagName || '?').split(' ')[0];
        };
        var polku = [];
        for (var y = x.parentNode; y && y !== kortti; y = y.parentNode) {
          polku.push(nimi(y));
        }
        yli.push(nimi(x)
                 + ' ' + Math.round(r.left) + '…' + Math.round(r.right)
                 + ' [' + polku.join('<') + ']');
      });
      asetteluMitattu = true;
      var avain = 'yli:' + paiva + ':' + yli.join('|');
      if (yli.length && asetteluHuomiot[avain]) return;
      if (yli.length) asetteluHuomiot[avain] = true;
      vaite(yli.length === 0,
            'luukku ' + paiva + ': kortin sisareunan ylittaa '
            + Math.round(window.innerWidth) + ' px:n ruudulla: '
            + yli.slice(0, 4).join(' · ') + ' (kortti '
            + Math.round(vasen) + '…' + Math.round(oikea) + ', P76 kohta 1)');
    });
    /* ⚠️ TARINASSA EI OLE «KUUNTELE UUDELLEEN» -NAPPIA (Marko 7.12.2026).
       Ainoa sallittu paikka on tehtavaohjeen rivi: siella nappi on kiinni
       NAKYVASSA tekstissa. Tarinaosiossa teksti on kuuntelutilassa
       piilossa, joten nappi jai leijumaan otsikon ja Jatkan valiin — ja
       sen tilalla on nyt soitin, joka jaa osan loputtua alkuun kelattuna.
       ⚠️ Mittaus on luukkukohtainen eika osiokohtainen: 60 askelta x 24
       luukkua tuplaisi vaitemaaran kertomatta enempaa. */
    /* 🔴 KOKO RAITA, EI NAKYVA OSIO. Ensimmainen versioni haki
       `osio.sisus`ista eli siita osiosta joka on nakyvissa kun tama
       mittaus ajetaan (tehtavaosio) — ja mutaatio, joka palautti pillerin
       TARINAOSIOON, ei huomattu. Vaite oli siis tyhja juuri siina
       kohdassa jota vastaan se on. ⛔ Ala kapeuta takaisin osioon. */
    if (!pilleriHuomiot[paiva] && ruudut.raita) {
      var irralliset = Array.prototype.slice.call(
        ruudut.raita.querySelectorAll('.ruutu__toisto'))
        .filter(function (n) { return !n.closest('.ohjerivi'); })
        .map(function (n) {
          var r = n.closest('.ruutu');
          return (r && r.className.replace('ruutu ', '')) || '?';
        });
      pilleriHuomiot[paiva] = true;
      vaite(irralliset.length === 0,
            'luukku ' + paiva + ': «Kuuntele uudelleen» -nappi on ohjerivin '
            + 'ULKOPUOLELLA (' + irralliset.join(' · ') + ') — tarinassa sita '
            + 'ei pida olla lainkaan (Marko 7.12.2026)');
    }
    /* P76 kohta 3b · toistonappi on ohjeen vieressa, samassa kortissa. */
    /* ⚠️ NAPPI ETSITAAN OHJEEN OMASTA KORTISTA, EI OSIOSTA. Ensimmainen
       versioni haki `osio.sisus`ista, ja luukussa 2 se osui tarinaosion
       isoon nappiin 867 px:n paassa — «eri kortissa» oli silloin kokeen
       oma mittausvirhe eika luukun vika. Kysymys on: onko OHJEEN
       vieressa oma kaiutinnappi. ⛔ Ala palauta osiohakua. */
    /* ⚠️ VAIN LUUKUT JOILLA ON OHJEAANI. 📐 Mitattu 7.12.2026: 22 luukkua
       24:sta ei kutsu `soitaOhje`a lainkaan (ohjetta ei ole aanitetty),
       ja silloin «Kuuntele uudelleen» ei kuulukaan olla olemassa — se
       lupaisi aanen jota ei ole. Ensimmainen versioni vaati nappia joka
       luukusta ja huusi oikeasta koodista 22 kertaa.
       Kattavuus on mitattu `toistoMitattu`-vaitteella: jos YKSIKAAN
       luukku ei ilmoita ohjetta, tama vartija on tyhja ja se sanotaan. */
    var teht = ruudut.osiot['tehtava'];
    if (!teht || !teht.ohjeNimi) return;
    var pal = osio.sisus.querySelector('.palaute');
    if (!pal || toistoHuomiot[paiva]) return;
    var pr = pal.getBoundingClientRect();
    if (!pr.width) return;                   // piilossa: ei mitattavissa
    var kortti2 = pal.closest('.vuoro');
    if (!kortti2) return;
    var nappi = kortti2.querySelector('.ruutu__toisto--pieni');
    toistoHuomiot[paiva] = true;
    toistoMitattu = true;
    vaite(!!nappi,
          'luukku ' + paiva + ': ohjeen kortissa ei ole «Kuuntele uudelleen» '
          + '-nappia (P76 kohta 2)');
    if (!nappi) return;
    /* 🔴 NAPPI ON PIILOSSA KOKO KOKEEN AJAN, JOS SITA EI OTETA ESIIN.
       Paaton selain ei pura m4a:ta, joten arkki saa `arkki--ei-aania`n,
       joka piilottaa toistonapin — ja mitta olisi 0 x 0 px eli TYHJA
       MITTAUS JOKA NAYTTAA VIHREALTA (sama kuvio kuin P73:n soitinrivilla).
       Luokka otetaan pois tasan taman mittauksen ajaksi ja palautetaan
       samalla kierroksella. ⛔ Ala kapeuta arkkia tassa: se vaihtaisi
       vetojen tilan kesken tehtavan (ks. `palkkiMahtuu`in hinta). */
    var eiA = arkki.classList.contains('arkki--ei-aania');
    if (eiA) arkki.classList.remove('arkki--ei-aania');
    var nr = nappi.getBoundingClientRect();
    pr = pal.getBoundingClientRect();
    if (eiA) arkki.classList.add('arkki--ei-aania');
    if (!nr.width) return;
    vaite(nr.width >= 43.5 && nr.height >= 43.5,
          'luukku ' + paiva + ': toistonapin kosketusala on '
          + Math.round(nr.width) + ' x ' + Math.round(nr.height)
          + ' px (vahintaan 44, P76 kohta 2)');
    /* Etaisyys lahimmasta reunasta: nappi voi olla vieressa tai alla. */
    var vaaka = Math.max(0, Math.max(pr.left - nr.right, nr.left - pr.right));
    var pysty = Math.max(0, Math.max(pr.top - nr.bottom, nr.top - pr.bottom));
    vaite(Math.max(vaaka, pysty) <= 16,
          'luukku ' + paiva + ': «Kuuntele uudelleen» on '
          + Math.round(Math.max(vaaka, pysty)) + ' px:n paassa ohjeesta '
          + '(enintaan 16, P76 kohta 2)');
  }

  /* 🔴 P77 kohta 4 · LAPSEN TEKEMA EI KATOA KUITTAUKSESSA. Marko
     7.12.2026 luukun 7 kuittauksesta: «tama tuli nyt tosi nopeasti sen
     kuvan paalle, jossa siivouslista on yhdistetty. Eli ei todellakaan
     pysy lapsi perassa.»

     Kaksi vaitetta, ja ne tarvitaan molemmat. Yleinen: jos tehtava oli
     merkinnyt jotain `sailyta`-luokalla, kuittauksessa on `.vuoro__tuotos`
     ja se on NAKYVISSA (nollakorkuinen tuotos on DOMissa muttei
     nakyvissa). Luukkukohtainen: luukussa 7 molemmat paperin palat ja
     kaikki seitseman paivaa.

     ⚠️ ODOTUS KERATAAN ENNEN TIIVISTYSTA: `tiivistaVuoro` tyhjentaa
     kortin, joten jalkikateen ei voi tietaa olisiko siella pitanyt olla
     tuotos. Ilman tata vaite olisi tyhja juuri niissa luukuissa joissa
     tuotos katosi — eli tasan silloin kun se on rikki. */
  function tulosSailyi(paiva) {
    if (!arkki.open) return;
    /* 🔴 ODOTUS MERKITAAN KORTTIIN, EI LUUKKUUN. 📐 Mitattu 7.12.2026:
       ensimmainen versioni piti odotusta luukkukohtaisena ja luki
       `querySelector('.vuoro--tehty')`, joka palauttaa ENSIMMAISEN
       tiivistetyn kortin. Luukussa 24 on kaksi tehtavaa — valinta (ei
       sailytettavaa) ja reki (sailytettava) — ja vartija vertasi reen
       odotusta valinnan korttiin: punainen taysin oikeasta koodista.
       ⛔ Ala palauta luukkukohtaista odotusta: kahden tehtavan luukuissa
       se vertaa vaaraa paria, ja vaara halytys opettaa ohittamaan
       halytykset. */
    Array.prototype.slice.call(sisus.querySelectorAll('.vuoro:not(.vuoro--tehty)'))
      .forEach(function (k) {
        var n = k.querySelectorAll('.sailyta').length;
        if (n) k.setAttribute('data-koe-sailyta', n);
      });
    /* 🔴 LUUKKUKOHTAINEN ODOTUS, JOTA `sailyta` EI VOI VAIENTAA. 📐 Mitattu
       7.12.2026 mutaatiolla: kun luokka `sailyta` poistettiin luukun 7
       paperista, ylla oleva vaite EI mennyt punaiseksi — se johtaa
       odotuksensa SAMASTA luokasta jonka mutaatio poistaa, joten luokan
       katoaminen vei myos odotuksen. Vartija oli siis sokea tasan silla
       viasta jota vastaan P77 kohta 4 on kirjoitettu.
       ⛔ Ala poista tata taulukkoa: ilman sita «poista sailyta» on
       hiljainen muutos. Uusi luukku jonka tehtavalla on nakyva tulos
       lisataan tanne (P77 kohta 3). */
    /* ⚠️ VAIN NE LUUKUT JOTKA KAVELIJA VIE LOPPUUN TULEVAT MITATUIKSI
       (1, 2, 4, 5, 6, 7, 24). Luukkujen 8, 11 ja 19 rivit ovat tassa
       odottamassa, ja ne alkavat mitata samana hetkena kun kavelija
       oppii tekemaan niiden tehtavan — ⛔ ala poista niita siksi etta ne
       eivat viela laukea. */
    var P77_TULOS = {
      1: '.kivikehys',      // syttynyt lyhty ja loydetyt kivet
      4: '.pizzat',         // paloista koottu pizza
      6: '.imurit',         // laskettu kuva merkintoineen
      7: '.paperi',         // yhdistetty siivouslista
      8: '.jako',           // leikattu pizza
      /* ⚠️ `.vaakanaytto` EIKA `.vaaka` (P91): luukun 11 tuotos on kolme
         yhtaloa, ei vaaka. Vaaka on kuvitusta, jonka lapsi on juuri
         nahnyt — ja sen palaaminen koukkukysymyksen kohdalle on tasan se,
         mista Marko sanoi luukussa 10 «Miksi koukkukysymysten kohdalla
         tulee vielä uudelleen nuo pizzat kuvaan?» (P90 A.6). ⛔ Ala
         palauta `.vaaka`a: tehtava ei merkitse sita `sailyta`lla, joten
         vartija olisi pysyvasti punainen oikeasta koodista. */
      11: '.vaakanaytto',  // lapsen kolme yhtaloa
      /* P132: luukun 19 tuotos on kolmen valmiin pizzan rivi laskuineen
         («9 + 1 + 5 = 15»). Ennen sita tassa oli `.pohja--sydan`
         (Pahvin toive, odottaa nyt luukkua). */
      19: '.arvopizzat',    // kolme yhta arvokasta pizzaa
      /* Marko 20.12.: luukun 20 tuotos on pinot, joista lapsi luki
         (tai laski) erilaisten pizzojen maaran. */
      20: '.parit__tornit', // pizzat taytteittain pinoissa
      /* P135: luukun 21 tuotos on mittari, jonka viivan lapsi siirsi
         miinus kymmeneen. b-osa alkaa juuri siita. */
      21: '.lampo__mittari', // lapsen lukema mittarissa
      /* P141: luukun 22 tuotos on täysin kultainen sydän. b-osa alkaa
         «Viimeinenkin pala syttyi». */
      22: '.kulta__sydan',  // lapsen kultaama sydän
      /* P146: luukun 23 tuotos on kulho, jossa on lapsen mittaama vesi. */
      23: '.kannut__kulho--valmis',
      /* P146: luukussa 24 on kaksi tuotosta, ratkaistut kysymykset ja
         avattu paketti pizzoineen. */
      24: '.todisteet__kysymykset, .lahja .lahja__pizza'
    };
    if (P77_TULOS[paiva]) {
      var k7 = sisus.querySelector('.vuoro--tehty:not([data-koe-p77])');
      if (k7) {
        k7.setAttribute('data-koe-p77', '1');
        tulosMitattu = true;
        vaite(!!k7.querySelector(P77_TULOS[paiva]),
              'luukku ' + paiva + ': tehtavan nakyva tulos («'
              + P77_TULOS[paiva] + '») katosi kuittauksessa (P77 kohta 4)');
      }
    }
    var tehty = sisus.querySelector('.vuoro--tehty[data-koe-sailyta]:not([data-koe-tulos])');
    if (!tehty) return;
    tehty.setAttribute('data-koe-tulos', '1');
    tulosOdotus[paiva] = tehty.getAttribute('data-koe-sailyta');
    tulosMitattu = true;
    var tuotos = tehty.querySelector('.vuoro__tuotos');
    vaite(!!tuotos,
          'luukku ' + paiva + ': lapsen oma tuotos katosi kuittauksessa '
          + '(odotettiin ' + tulosOdotus[paiva] + ' sailytettavaa, P77)');
    if (!tuotos) return;
    var tr = tuotos.getBoundingClientRect();
    vaite(tr.width > 0 && tr.height > 0,
          'luukku ' + paiva + ': tuotos on DOMissa muttei nakyvissa '
          + '(' + Math.round(tr.width) + ' x ' + Math.round(tr.height) + ' px, P77)');
    /* ⚠️ KUITTAUSLAUSE TULEE TUOTOKSEN ALLE, EI SEN PAALLE (P77 kohta 1).
       Jarjestys on osa vaitetta: lause ennen tuotosta kertoo tuloksen
       valmiiksi ennen kuin lapsi on ehtinyt katsoa tekemaansa. */
    var lause = tehty.querySelector('.vuoro__kuittaus');
    if (lause) {
      vaite(tuotos.compareDocumentPosition(lause) & 4,
            'luukku ' + paiva + ': kuittauslause on tuotoksen YLLA (P77 kohta 1)');
    }
    if (paiva === 7) {
      var paperi = tuotos.querySelector('.paperi');
      vaite(!!paperi, 'luukku 7: yhdistetty paperi katosi kuittauksessa (P77 kohta 1)');
      if (!paperi) return;
      var palat = paperi.querySelectorAll('.paperi__arkki').length;
      var paivat = paperi.querySelectorAll('.paperi__rivi').length;
      vaite(palat === 2,
            'luukku 7: kuittauksessa on ' + palat + ' paperin palaa (pitaa olla 2)');
      vaite(paivat === 7,
            'luukku 7: kuittauksessa nakyy ' + paivat + ' paivaa (pitaa olla 7)');
      var pr7 = paperi.getBoundingClientRect();
      vaite(pr7.height >= 60,
            'luukku 7: paperi kutistui kuittauksessa ' + Math.round(pr7.height)
            + ' px:iin — se on tehtavan tulos eika muisto (P77 kohta 1)');
    }
  }

  /* 🔴 LUUKUN 7 LOPPU MITATAAN KETJUN ALUSSA, EI HAARASSA (mitattu
     8.12.2026). 📐 Haara oli ketjussa niin alhaalla, etta «Jatka» voitti
     sen heti kun vuoro oli tehty — eli P74:n lopputarkistus ei ajanut
     luukussa 7 kertaakaan. Vihreana se pysyi vain siksi, etta vanhentunut
     `luukku7Kesken` kaappasi luukun 13 ja nosti kattavuuslipun siella.
     ⚠️ Tama EI ole oma askeleensa: se mittaa ja antaa kavelyn jatkua. */
  function luukku7Lopetus(paiva) {
    if (!luukku7Kesken
        || !luukku7Kesken.classList.contains('vuoro--tehty')) return;
    luukku7LoppuMitattu = true;
    /* ⛔ EI TOISTA VALINTARIVIÄ (P74 kohta 5). Rivi on DOMissa yhä
       (`display:none`), joten ehto on NÄKYVYYS: `uudet()` suodattaa
       piilotetut pois.
       ⚠️ TÄMÄ LUETAAN VASTA KUN VUORO ON TEHTY, EI HETI. 📐 Rivi
       ilmestyisi samalla 1,2 s:n ajastimella kuin kuittaus, ja
       kävelijän askel tulee 300 ms:n välein — heti luettuna väite
       olisi vihreä myös silloin kun rivi palaa, eli sokea juuri
       sille mutaatiolle jota vastaan se on. */
    vaite(uudet('.valinta').length === 0,
          'luukku ' + paiva + ': valintarivi palasi näkyviin — sama '
          + 'kysymys kysytään kahdesti');
    var t7 = luukku7Kesken.textContent;
    vaite(/Vastasit\s*4/.test(t7) && /puuttui nelj/i.test(t7),
          'luukku 7: kuittaus ei kerro sekä lapsen vastausta että '
          + 'paperista puuttuneita päiviä | nähty: '
          + t7.replace(/\s+/g, ' ').slice(-120));
    /* ⛔ SANA «ARVATA» EI ESIINNY LUUKUSSA MISSÄÄN MUODOSSA (P74
       kohta 4). Luetaan koko luukun teksti, ei vain kuittaus: ohje,
       palaute ja vuorot ovat kaikki lapsen nähtävissä. */
    vaite(!/arva/i.test(sisus.innerText || ''),
          'luukku 7: sana «arvata» esiintyy luukun tekstissä: '
          + (((sisus.innerText || '').match(/[^.!?]*arva[^.!?]*/i)
              || [''])[0]).trim().slice(0, 90));
    luukku7Kesken = null;
  }

  /* ⚠️ RUUTUTILAN RUNKO MITATAAN JOKA ASKELEELLA, EI VAIN JATKA-NAPIN
     KOHDALLA. Molemmat alla olevat viat olivat sellaisia, etta kavelija
     kavi luukun lapi vihreana ja Marko naki ne puhelimella ensimmaisella
     silmayksella. Ne eivat olleet sisaltovirheita vaan runkovirheita:
     vaara elementti vaarassa sailiossa.
     ⛔ Ala siirra naita `osioNyt.jatka`-haaran sisaan: se haara ajetaan
     vain silloin kun osiossa ON Jatka-nappi, ja kumpikin naista mittaa
     nimenomaan tilaa jossa nappia ei ole tai ei pida olla. */
  function ruututilanRunko(paiva) {
    /* ⛔ `nyky` on null suljetun arkin jalkeen, ja tama kutsutaan nyt myos
       `koettu`-luukusta — ilman tarkistusta koe kaatuisi juuri siihen
       kohtaan jossa luukku meni oikein lapi. */
    if (!ruudut || !nyky || !nyky.luukku) return;

    /* ⚠️ YKSI NAPPI, EI KAHTA (Marko 9.12.2026: «Yksi nappi: vie suoraan
       eteenpain»). Tehtavan oma «Jatka» kuittaa tuloksen JA siirtaa
       karusellia, joten Tehtava-osioon ei saa jaada toista «Jatka»a.
       🔴 NAIN SE NAKYI: lapsi painoi Jatkaa, kuittaus tiivistyi, ja
       perakkain tuli kaksi lahes samanlaista ruutua.
       📐 Mitattu 390x844 ennen korjausta: Tehtava-osio 661 px -> 335 px
       samalla sisallolla, ja osion alimpana toinen «Jatka».
       ⚠️ MITTAUS VASTA KUN SEURAAVA OSIO ON AUKI. Ennen sita napin
       puuttuminen ei kerro mitaan — nappi syntyy vasta kun seuraava osio
       syntyy, eli vaite olisi vihrea myos rikkinaisesta koodista. */
    var teht = ruudut.osiot.tehtava;
    if (teht && ruudut.auki > ruudut.lista.indexOf(teht)) {
      var onJatka = !!(teht.jatka || teht.el.querySelector('.ruutu__jatka'));
      {
        yksiNappiMitattu = true;
        vaite(!onJatka,
              'luukku ' + paiva + ': Tehtava-osiossa on oma «Jatka»-nappi, '
              + 'vaikka tehtavan oma nappi vie jo eteenpain — lapsi nakee '
              + 'saman kuittauksen kahdesti');
      }
    }

    /* ⚠️ PALKKI ON KARUSELLIN KEHYKSESSA, EI RUUDUN SISALLA (Marko
       9.12.2026 puhelimella: «tulee ruutu, jossa kuuluu aani, mutta ei nay
       kuvaa tai soitinta tai mitaan. Pelkka jatka-nappi.»).
       🔴 JUURISYY OLI SAILIO EIKA TYYLI: palkki syntyi `otsikkoOsa`ssa, ja
       ruututilassa koko `otsikkoOsa` menee ruutuun 1 — eli soitin ja
       Aani/Teksti-kytkimet olivat olemassa yhdessa ruudussa 24:sta, ja
       muissa romahtaneen ruudun sisalla (`height:0`).
       📐 Mitattu 390x844 kuuntelutilassa: Jatko-osio oli 84 px korkea ja
       sisalsi pelkan «Jatka»-napin. */
    var palkit = sisus.querySelectorAll('.ylapalkki');
    palkkiKehysMitattu = true;
    vaite(palkit.length === 1,
          'luukku ' + paiva + ': ylapalkkeja on ' + palkit.length
          + ', pitaa olla tasan yksi (P73: soitin ja kytkimet samassa '
          + 'palkissa, ja se palkki on yksi)');
    vaite(!sisus.querySelector('.rata .ylapalkki'),
          'luukku ' + paiva + ': ylapalkki on radan sisalla eli ruudussa — '
          + 'silloin se katoaa kaikista muista ruuduista');
    /* 🔴 JA TOINEN PUOLIKAS: PALKIN PITAA NAKYA MYOS MUUALLA KUIN
       RUUDUSSA 1. Pelkka «ei radan sisalla» olisi vihrea myos silloin kun
       palkki on kehyksessa mutta nollakorkuinen tai piilossa, ja juuri
       nakymattomyys oli se mita Marko naki. */
    if (ruudut.nyt > 0 && palkit.length) {
      var pr = palkit[0].getBoundingClientRect();
      palkkiMuuallaMitattu = true;
      vaite(pr.width > 0 && pr.height > 0,
            'luukku ' + paiva + ': ylapalkki on 0-kokoinen ruudussa '
            + ruudut.nyt + ' (' + Math.round(pr.width) + 'x'
            + Math.round(pr.height) + ' px)');
      /* 🔴 KAANNETTY P89:SSA (9.12.2026 klo 23.31): palkki on kehyksen
         ALAREUNASSA, pisterivin ylapuolella. Marko testasi iPhonella:
         ylhaalla palkki tyonsi kuvan alas ja sulkemisen X peitti
         Teksti-napin.
         ⚠️ SIJAINTI ON JARJESTYS + NAKYVYYS, EI «RADAN ALAPUOLELLA».
         📐 Mitattu: palkki ja pisterivi ovat kiinnittyva alaosa
         (`.kehysala`, `position:sticky`), joten ne ovat tarkoituksella
         radan ALAPAAN PAALLA kun ruudun sisalto on ruutua korkeampi
         (palkin ylareuna 539 px, radan alareuna 952 px). Geometrinen
         «radan alapuolella» oli siis vaara vaite, ei loydos. */
      vaite(!!(ruudut.rata.compareDocumentPosition(palkit[0])
               & Node.DOCUMENT_POSITION_FOLLOWING),
            'luukku ' + paiva + ': ylapalkki ei ole radan jaljessa — '
            + 'se on palannut kehyksen ylareunaan (P89 kohta 1)');
      /* 🔴 JA NAKYVISSA ILMAN VIERITYSTA. Tama on se puolikas, jota
         jarjestys ei kata: palkki, joka on radan perassa mutta ei
         kiinnittynyt, valahtaa taitteen alle ja on olemassa nakymatta —
         juuri se vika josta P73 ja c07f73c syntyivat. */
      vaite(pr.bottom <= window.innerHeight + 1 && pr.top >= -1,
            'luukku ' + paiva + ': ylapalkki ei nay ilman vieritysta '
            + '(ylareuna ' + Math.round(pr.top) + ' px, alareuna '
            + Math.round(pr.bottom) + ' px, ruutu '
            + window.innerHeight + ' px)');
      /* 🔴 P89 KOHTA 5: JATKO-RUUTU EI SAA OLLA TYHJA. Marko 9.12. klo
         23.38 (luukku 10, iPhone, ruututila, Tekstit pois): «Tasta
         viimeisesta tarinasta puuttuu kuva.» 📐 Mitattu: jatko-ruudussa
         oli 0 kuvaa, joten tekstien ollessa pois ruudussa ei ollut
         yhtaan nakyvaa asiaa ja jaljelle jai pelkka palkki.
         ⚠️ NELJA VAITETTA, KOSKA KOLME NIISTA VOISI OLLA VIHREITA
         ERIKSEEN: kuva voi olla olemassa mutta 0-kokoinen, oikean
         kokoinen mutta `kuvat/undefined` (varareitin katketessa), tai
         oikea mutta sijoitettu tekstin alle. */
      /* 🔴 RUUDUN VIIMEINEN ASIA EI SAA JAADA KIINNITTYVAN ALAOSAN ALLE
         (P90 A.7). 📐 Mitattu 390 x 664: alaosa on noin 125 px, ja ilman
         ruudun omaa alapehmustetta luukun 10 koko taytenappirivi
         (523-645 px) oli pysyvasti sen alla — lapsi olisi napauttanut
         palkkia nappien sijaan. ⚠️ Pehmuste mitataan tyylista eika
         vierittamalla: vieritys kesken kavelyn muuttaisi juuri sita
         tilaa, jota muut vaitteet lukevat. */
      var nytR = ruudut.lista[ruudut.nyt];
      var alaosaEl = sisus.querySelector('.kehysala');
      if (nytR && nytR.sisus && alaosaEl) {
        alapehmusteMitattu = true;
        var pb = parseFloat(
          window.getComputedStyle(nytR.sisus).paddingBottom) || 0;
        var ah = alaosaEl.getBoundingClientRect().height;
        vaite(pb >= ah - 2,
              'luukku ' + paiva + ': ruudun alapehmuste on ' + Math.round(pb)
              + ' px mutta kehyksen alaosa ' + Math.round(ah)
              + ' px — ruudun loppu jaa palkin alle');
      }
      var r89 = ruudut.lista[ruudut.nyt];
      if (r89 && r89.nimi === 'jatko') {
        jatkoKuvaMitattu = true;
        var jk89 = r89.sisus.querySelector('.jatkokuva');
        vaite(!!jk89,
              'luukku ' + paiva + ': jatko-ruudussa ei ole kuvaa — '
              + 'Tekstit pois -tilassa ruutu olisi tyhja (P89 kohta 5)');
        if (jk89) {
          var jr89 = jk89.getBoundingClientRect();
          /* ⚠️ SAMA SAANTO KUIN PAIVAKUVALLA (P115): naytetaan kokonaan.
             📐 Tama vaite on TASSA eika luukkukavelyn yhteisessa
             pyyhkaisyssa, koska jatko-kuva asuu toisen ruudun `sisus`issa
             — mitattu: mutaatio «jatkokuva rajataan nelioksi» meni lapi,
             kun vaite oli vain luukun kortissa. */
          /* ⚠️ `cover` MITATAAN AINA, SUHDE VAIN LADATUSTA KUVASTA.
             📐 Mitattu: jatko-ruudun kuva on vasta luotu, joten
             `naturalWidth` on 0 — suhdevaite jai silloin ajamatta ja
             mutaatio «jatkokuva rajataan nelioksi» meni lapi. Tyylisaanto
             on luettavissa ilman latausta, suhde ei. */
          vaite(getComputedStyle(jk89).objectFit !== 'cover',
                'luukku ' + paiva + ': jatko-ruudun kuvassa on cover-rajaus');
          if (jk89.naturalWidth && jk89.naturalHeight && jr89.width) {
            var jEro = Math.abs((jr89.height / jr89.width)
                                - (jk89.naturalHeight / jk89.naturalWidth));
            vaite(jEro < 0.03,
                  'luukku ' + paiva + ': jatko-ruudun kuva on rajattu '
                  + '(laatikko ' + Math.round(jr89.width) + ' x '
                  + Math.round(jr89.height) + ', kuva ' + jk89.naturalWidth
                  + ' x ' + jk89.naturalHeight + ')');
          }
          vaite(jr89.width > 0 && jr89.height > 0,
                'luukku ' + paiva + ': jatko-ruudun kuva on 0-kokoinen ('
                + Math.round(jr89.width) + 'x' + Math.round(jr89.height)
                + ' px)');
          /* 🔴 VARAREITTI ON KAYTOSSA HETI: `kuvaJalkeen` puuttuu
             luukuista 3 ja 11-24, jotka ottavat paivakuvan. Ilman tata
             vaitetta katkennut varareitti nayttaisi `kuvat/undefined`,
             eli rikkinaisen kuvan, ja se huomattaisiin vasta 11.12. */
          vaite(/\.webp$/.test(jk89.getAttribute('src') || ''),
                'luukku ' + paiva + ': jatko-ruudun kuvan osoite ei ole '
                + 'kuva: ' + jk89.getAttribute('src'));
          vaite(r89.sisus.firstElementChild === jk89,
                'luukku ' + paiva + ': jatko-ruudun kuva ei ole ruudun '
                + 'ylin asia (P89 kohta 1)');
        }
      }
      if (ruudut.pisterivi) {
        var pisR = ruudut.pisterivi.getBoundingClientRect();
        vaite(pr.bottom <= Math.ceil(pisR.top) + 1,
              'luukku ' + paiva + ': ylapalkki ei ole pisterivin '
              + 'ylapuolella (palkin alareuna ' + Math.round(pr.bottom)
              + ' px, pisterivin ylareuna ' + Math.round(pisR.top) + ' px)');
      }
      /* 🔴 P89 KOHTA 2: MIKAAN EI OLE X:N ALLA. Marko naki Teksti-napin
         sulkemisnapin alla. Tama mitataan jokaisella leveydella, koska
         juuri kapea ruutu tyontaa kytkimet oikeaan ylakulmaan.
         ⚠️ VAIN KEHYKSEN OMAT PYSYVAT NAPIT (palkki ja pisterivi), ei
         ruudun sisalto. 📐 Mitattu: laajempi versio tasta huusi luukun 4
         pizzanapeista, jotka VIERIVAT X:n ali — se on vierittyvan
         nakyman normaali toiminta, ei vika. Kehyksen napit sen sijaan
         ovat aina samassa kohdassa, joten niiden osuminen X:n alle on
         pysyva este juuri niin kuin Marko sen naki. */
      var xNappi = document.querySelector('.arkki__sulku button');
      if (xNappi) {
        var xr = xNappi.getBoundingClientRect();
        Array.prototype.forEach.call(
          sisus.querySelectorAll('.ylapalkki button, .pisterivi button'),
          function (b) {
            if (b === xNappi || b.disabled) return;
            var br = b.getBoundingClientRect();
            if (!br.width || !br.height) return;
            var peittyy = br.left < xr.right && br.right > xr.left
                       && br.top < xr.bottom && br.bottom > xr.top;
            vaite(!peittyy,
                  'luukku ' + paiva + ': nappi «'
                  + (b.getAttribute('aria-label') || b.textContent).trim()
                  + '» on sulkemisen X:n alla leveydella '
                  + window.innerWidth + ' px');
          });
      }
    }
  }

  /* ⚠️ RUUTUTEKSTISSA EI AJATUSVIIVAA (P46, Marko 2.12.2026). Kolme
     tekstia jai korjaamatta 21.12.2026 asti, koska saanto oli vain
     lokissa: «En löydä — näytä mistä etsiä» kahdessa tehtavassa ja
     luukun 4 palaute. Nyt jokainen nappi ja palaute luetaan joka
     askeleella. Repliikin vuorosanaviiva on lyhyt «–», eika kuulu tahan. */
  function ruututekstiIlmanViivaa(paiva) {
    Array.prototype.slice.call(sisus.querySelectorAll('.vuoro button, .palaute'))
      .forEach(function (x) {
        var t = (x.textContent || '').trim();
        if (!t) return;
        viivaMitattu = true;
        vaite(t.indexOf('\u2014') < 0,
              'luukku ' + paiva + ': ruututekstissä on ajatusviiva (P46): «'
              + t.slice(0, 50) + '»');
      });
  }

  /* ⚠️ KOLME KARUSELLIN SÄÄNTÖÄ SUORAAN (P72, 23.12.2026). Ne mittasi
     aiemmin vain luukun 24 vanha varapolku, jossa lapsi jäi Tehtävä-osioon
     Jatkon jo auettua. P146 poisti sen reitin, ja 📐 kolme mutaatiota jäi
     huomaamatta. Säännöt eivät kuulu mihinkään luukkuun, joten ne mitataan
     oikeilla funktioilla kerran. */
  function karusellinSaannot(paiva) {
    if (!ruudut) return false;
    var osio = ruudut.lista[ruudut.nyt];
    if (osio && osio.nimi === 'alku' && osio.jatka && ruudut.osiot.tehtava
        && !osioPorttiMitattu) {
      osioPorttiMitattu = true;
      /* Toisen osion ääni jää jonoon, eikä soi lapsen osion päällä. */
      var teht = ruudut.osiot.tehtava, soi = false, soitettuOli = teht.soitettu;
      var spy = function () { soi = true; return Promise.resolve(); };
      osioAani('tehtava', spy);
      vaite(!soi && teht.aanet.indexOf(spy) >= 0,
            'luukku ' + paiva + ': Tehtävä-osion ääni alkoi jo Alku-osiossa (P72 kohta 5)');
      teht.aanet = teht.aanet.filter(function (f) { return f !== spy; });
      teht.soitettu = soitettuOli;
      /* Osioon tullut lisäsisältö ei jää «Jatka»-napin alle. */
      var kohdeOli = ruudut.kohde, sailio = osio.jatka.parentNode;
      ruutuOsio('alku');
      var lisa = document.createElement('div');
      sailio.appendChild(lisa);
      ruudut.kohde = kohdeOli;
      setTimeout(function () {
        vaite(sailio.lastElementChild === osio.jatka,
              'luukku ' + paiva + ': «Jatka» jäi lisätyn sisällön yläpuolelle (P72 kohta 4)');
        if (lisa.parentNode) lisa.parentNode.removeChild(lisa);
      }, 30);
      return true;
    }
    if (osio && osio.nimi === 'tehtava' && ruudut.nyt > 0 && !tehtPyyhkaisyMitattu) {
      tehtPyyhkaisyMitattu = true;
      /* Veto oikealle veisi muissa osioissa edelliseen. */
      var nytOli = ruudut.nyt, rata = arkki.querySelector('.rata');
      [['pointerdown', 100], ['pointermove', 220], ['pointerup', 280]].forEach(function (x) {
        rata.dispatchEvent(new PointerEvent(x[0], { clientX: x[1], clientY: 200, bubbles: true,
          cancelable: true, pointerId: 9, pointerType: 'touch', isPrimary: true }));
      });
      vaite(ruudut.nyt === nytOli,
            'luukku ' + paiva + ': pyyhkäisy vaihtoi osiota tehtäväruudussa (P72 kohta 4)');
    }
    return false;
  }

  function toimi(paiva, askel, valmis) {
    /* ⚠️ PYSAHDYS ENNEN KOETTUA: `koettu` paastaa luukun lapi heti, joten
       taman jalkeen ei olisi mitaan nakyvissa. Ja `valmis`ia EI kutsuta —
       ruutu jaa juuri siihen mihin se jai. */
    if (PYSAYTA && paiva === PYSAYTA.paiva && askel >= PYSAYTA.askel) {
      var pys = document.createElement('pre');
      pys.id = 'koetulos';
      /* ⛔ PIILOSSA: tulos on gallerian kuittaus Pythonille, ei osa
         ruutua jota katsotaan. Nakyvana se peittaisi juuri sen alareunan
         jonka takia kuvakaappaus otetaan. */
      pys.style.display = 'none';
      pys.textContent = 'PYSAYTETTY luukku ' + paiva + ' askel ' + askel;
      document.body.appendChild(pys);
      return;
    }
    /* ⚠️ RUNKO MITATAAN ENNEN `koettu`-PALUUTA. 🔴 Mitattu 9.12.2026:
       tehtavan jalkeinen tila (Jatko auki, lapsi siella) ehtii useimmissa
       luukuissa vasta sen jalkeen kun luukku on jo `koettu`, joten taman
       rivin ALAPUOLELLA koko yhden napin saanto mittautui vain luukusta
       24 — ja kun luukku 24 muuttui poikkeukseksi, saanto jai ilman
       yhtaan mittausta. Vaite joka ei mittaudu nayttaa tasan samalta kuin
       vaite joka pitaa. */
    ruututilanRunko(paiva);
    if (!koettu(paiva) && karusellinSaannot(paiva)) {
      /* Koe-elementti pois ennen kuin muut väitteet lukevat osion. */
      setTimeout(function () { toimi(paiva, askel, valmis); }, 80);
      return;
    }
    ruututekstiIlmanViivaa(paiva);
    if (koettu(paiva) || askel > 60) { setTimeout(valmis, 120); return; }
    /* Luukun 7 loppu mitataan ENNEN ketjua: «Jatka» voittaa sen ketjussa
       heti kun vuoro on tehty. Tama ei kuluta askelta eika ohita mitaan. */
    luukku7Lopetus(paiva);
    /* ⚠️ RUUTUTILASSA KAVELIJA PAINAA «JATKA» KUTEN LAPSI (P72 kohta 4).
       🔴 TASSA EI OLLUT MITAAN 7.12.2026 ASTI, KOSKA P60:SSA NAKYMA
       SIIRTYI ITSESTAAN. P72 poisti automaattisen siirron — ja kavelija
       jai Alku-osioon ja teki tehtavan ROMAHTANEESSA osiossa
       (`height:0`). Oire ei ollut «osio ei vaihtunut» vaan neljä
       sisaltovirhetta aivan muualla: luukun 4 pala ei paatynyt pizzaan
       ja luukun 6 lasku hyvaksyi vaaran maaran. 📐 Mitattu: kuittaus
       oli −20 px ruudun ylapuolella, `nyt=0`, osio `ruutu--tehtava`.
       ⛔ Ala «korjaa» tata siirtamalla kavelija osioon suoraan
       (`ruutuSiirry`): nappi on se jota lapsi painaa, ja kutsu ei ole
       napautus (sama saanto kuin Norsun pelipolkukokeessa). */
    if (ruudut && ruudut.lista.length) {
      var osioNyt = ruudut.lista[ruudut.nyt];
      if (osioNyt && osioNyt.jatka && ruudut.nyt < ruudut.auki) {
        if (!osioNyt.jatka.getAttribute('data-koe-jatka')) {
          osioNyt.jatka.setAttribute('data-koe-jatka', '1');
          /* ⛔ EI `jatkaMitattu`: se on MUUTOSHETKEN napin lippu, ja sen
             paalle kirjoittaminen vaientaisi vaitteen «muutoshetken
             Jatka-napin paikkaa ei mitattu kertaakaan». Sama nimi, eri
             nappi. */
          osioJatkaMitattu = true;
          var jr72 = osioNyt.jatka.getBoundingClientRect();
          vaite(jr72.height >= 44,
                'luukku ' + paiva + ': osion «Jatka» on liian matala ('
                + Math.round(jr72.height) + ' px, vähintään 44)');
          /* Nappi on osion LOPUSSA: sen jalkeen ei tule sisaltoa. */
          var viim = osioNyt.jatka.parentNode.lastElementChild;
          vaite(viim === osioNyt.jatka,
                'luukku ' + paiva + ': «Jatka» ei ole osion viimeinen asia ('
                + ((viim && viim.className) || '?') + ')');
          /* ⚠️ PISTERIVI LUPAA KOKO LUUKUN, EI VAIN SYNTYNEITA OSIOITA
             (P72 kohta 2). Tulevat pisteet ovat himmeita JA `disabled`:
             pelkka himmennys nayttaisi samalta mutta paastaisi lapsen
             osioon jota ei ole. */
          /* ⛔ EI `uudet()`: se suodattaa `disabled`-elementit pois, ja
             juuri lukitut pisteet ovat se mita tassa mitataan. 📐 Ensin
             kirjoitin `uudet`illa, ja vaite huusi 24 luukusta «2
             pistetta, suunnitelmassa 4» taysin oikeasta koodista. */
          var pisteet = Array.prototype.slice
            .call(sisus.querySelectorAll('.pisterivi .piste'));
          vaite(pisteet.length === ruudut.suunnitelma.length,
                'luukku ' + paiva + ': pisterivilla ' + pisteet.length
                + ' pistetta, suunnitelmassa ' + ruudut.suunnitelma.length);
          var lukossa = pisteet.filter(function (x) { return x.disabled; });
          vaite(lukossa.length === Math.max(0, pisteet.length - ruudut.auki - 1),
                'luukku ' + paiva + ': lukittuja pisteita ' + lukossa.length
                + ', pitaisi olla '
                + Math.max(0, pisteet.length - ruudut.auki - 1));
          /* ⚠️ OSION AANET EIVAT OLE ALKANEET ENNEN KUIN OSIOON ON TULTU
             (P72 kohta 5). Mitataan `soitettu`, koska se asettuu myos
             aanettomana — muuten vaite olisi mitattavissa vain silloin
             kun aanet ovat kaytossa, eli melkein ei koskaan kokeessa. */
          var seuraava = ruudut.lista[ruudut.nyt + 1];
          vaite(!seuraava || seuraava.soitettu === false,
                'luukku ' + paiva + ': seuraavan osion aanet alkoivat ennen '
                + 'kuin osioon tultiin');
          /* 🔴 JA TOINEN PUOLIKAS: SE OSIO JOSSA LAPSI ON, ON ALOITTANUT.
             📐 Marko 7.12.2026: «Nyt ei audio kuulunut» ruututilassa.
             Ylla oleva vaite mittaa vain etta aani ei ala LIIAN AIKAISIN —
             jos portti jonottaa ensimmaisen raidan eika soita sita
             koskaan, koe on vihrea ja lapsi istuu hiljaisuudessa. Siksi
             nama kaksi kuuluvat yhteen: nykyinen on aloittanut, seuraava
             ei. ⛔ Ala mittaa tata `soiko()`lla: koeselain ei pura m4a:ta,
             joten soimista ei voi mitata — `soitettu` asettuu myos
             aanettomana, ja juuri se tekee vaitteesta mitattavan. */
          vaite(osioNyt.soitettu === true,
                'luukku ' + paiva + ': osion «' + osioNyt.nimi + '» aanet '
                + 'eivat alkaneet lainkaan, vaikka osiossa ollaan '
                + '(jonossa ' + osioNyt.aanet.length + ', P72 kohta 5)');
          /* ⚠️ VAIN TEHTAVAN OMAT IKKUNAT SAAVAT VIERITTYA (P72 kohta 3).
             📐 Luukun 4 paletti ja luukun 1 etsintakuva ovat tehtavan
             ikkunoita myos julkisessa nakymassa; kolmas vieritysalue
             tarkoittaisi etta ruututila loi sen itse. */
          var pesat = [];
          Array.prototype.slice.call(arkki.querySelectorAll('*'))
            .forEach(function (x) {
              var yy = getComputedStyle(x).overflowY;
              if ((yy === 'auto' || yy === 'scroll')
                  && x.scrollHeight > x.clientHeight + 1
                  && !x.classList.contains('palarivi')
                  && !x.classList.contains('etsinta')) {
                pesat.push((x.className || x.tagName).split(' ')[0]);
              }
            });
          vaite(pesat.length === 0,
                'luukku ' + paiva + ': arkin sisalla on sisakkainen '
                + 'vieritysalue (' + pesat.join(', ') + ')');
          /* 🔴 KERTOJA LAHTEE SIITA OSIOSTA JOSSA LAPSI ON (P72, Marko
             7.12.2026: «Nyt ei audio kuulunut»). 📐 Mitattu luotaimella:
             ruututilassa `soitaNykyinen` palasi tyhjana JOKA KERTA, koska
             se etsi tarinapalaa `virta()`sta eli KIRJOITUSkohdasta, joka
             oli jo ehtinyt Tehtava-osioon. Julkisessa nakymassa vika on
             nakymaton (kaikki osat ovat yhta palstaa), joten se kesti
             vihrean kokeen lapi.
             ⚠️ TAMA KUTSUU OIKEAA FUNKTIOTA, EI JALJITELMAA: `NorsuAani`
             sijaistetaan vain nimen talteenottoon, ja `tila.aani`
             palautetaan SYNKRONISESTI ennen kuin lupaus ratkeaa — muuten
             `naytaVuoroKuuntelussa` vierittaisi nakymaa kesken kavelyn.
             ⚠️ Ja raidan nimi mitataan: osion sisainen laskenta antaisi
             aina raidan «a», joten pelkka «jotain soi» olisi liian
             loysa vaite. */
          /* ⚠️ EI `aaniKaytossa === true` -EHTOA: se asettuu vasta kun
             HEAD-tarkistus on valmis, ja kavely ehtii Jatka-nappiin ennen
             sita. 📐 Ensimmainen versioni odotti sita, ja mittaus EI
             AJAUTUNUT KERTAAKAAN — oman «ei mitattu kertaakaan»
             -vaitteensa ansiosta se nakyi punaisena eika vihreana.
             Siksi molemmat liput pannaan paalle mittauksen ajaksi ja
             palautetaan heti: mitattava asia on «kun aani on paalla ja
             saatavilla, loytaako soitaNykyinen tarinapalan», eika se mita
             verkko ehti. */
          if (osioNyt.nimi === 'alku' && !kertojaLahdeMitattu
              && window.NorsuAani) {
            kertojaLahdeMitattu = true;
            var aOli9 = tila.aani, kOli9 = aaniKaytossa;
            var soitaOli9 = NorsuAani.soita, jonoOli9 = NorsuAani.jono;
            var nimet9 = [];
            tila.aani = true;
            aaniKaytossa = true;
            NorsuAani.soita = function (n) {
              nimet9.push(n); return Promise.resolve(true);
            };
            NorsuAani.jono = function (ns) {
              nimet9 = nimet9.concat(ns || []); return Promise.resolve(true);
            };
            try { soitaNykyinen(); }
            catch (e9) { nimet9.push('KAATUI: ' + e9.message); }
            NorsuAani.soita = soitaOli9;
            NorsuAani.jono = jonoOli9;
            tila.aani = aOli9;
            aaniKaytossa = kOli9;
            kertojaKatkaise(true);
            vaite(nimet9.length > 0,
                  'luukku ' + paiva + ': kertoja ei lahde liikkeelle '
                  + 'Alku-osiossa — soitaNykyinen ei loyda tarinapalaa '
                  + '(P72, luukun alkutarinaa ei kuule)');
            vaite(!nimet9.length
                  || /luukku-\d\d-a$/.test(String(nimet9[0])),
                  'luukku ' + paiva + ': kertoja aloitti raidasta «'
                  + nimet9[0] + '», ei luukun a-osasta');
          }
          /* ⛔ TEHTAVAOSIOSSA PYYHKAISY EI VAIHDA OSIOTA (P72 kohta 4).
             📐 Luukussa 4 siirretaan paloja ja luukussa 7 paperia; sama
             ele vaihtaisi osion kesken vedon. */
          if (osioNyt.nimi === 'tehtava') {
            var ennenOsio = ruudut.nyt;
            var rata72 = arkki.querySelector('.rata');
            var pyyh = function (tyyppi, x) {
              rata72.dispatchEvent(new PointerEvent(tyyppi, {
                clientX: x, clientY: 200, bubbles: true, cancelable: true,
                pointerId: 9, pointerType: 'touch', isPrimary: true
              }));
            };
            pyyh('pointerdown', 300);
            pyyh('pointermove', 180);
            pyyh('pointerup', 120);
            vaite(ruudut.nyt === ennenOsio,
                  'luukku ' + paiva + ': pyyhkaisy vaihtoi osiota '
                  + 'tehtavaruudussa (' + ennenOsio + ' -> ' + ruudut.nyt + ')');
          }
        }
        osioNyt.jatka.click();
        setTimeout(function () { toimi(paiva, askel + 1, valmis); }, 420);
        return;
      }
    }
    kymppikuva(paiva);
    pohjakuvaOikein(paiva);
    kylttiMahtuu(paiva);
    palkkiMahtuu(paiva);
    asetteluMahtuu(paiva);
    tulosSailyi(paiva);
    var iloinen = sisus.querySelector('.vuoro:not(.vuoro--tehty) .palaute--iloinen');
    if (iloinen && iloinen.textContent.trim().length > 3) {
      viimeRepliikki = iloinen.textContent.trim();
    }
    /* ⚠️ KOSKETUSKOHDE ON 36 PX — JA MITATTAVA ON ALA, EI ELEMENTTI.
       📐 Mitattu 4.12.2026 kaikilta 24 luukulta 360 px:n ruudulla: ainoa
       alle 36 px:n kontrolli oli luukun 6 tomaatti (23 x 34 px), ja juuri
       sen ala on `::after`illa 36 x 36. Jos tama vaite lukisi vain
       `getBoundingClientRect`ia, se huutaisi oikeasta koodista — ja vaara
       halytys opettaa ohittamaan halytykset.
       📐 Samalla mittauksella loytyi kaksi oikeaa alitusta: luukun 15 pala
       lautasella ja luukun 14 kulmapiste, molemmat 30 x 30 px. Kumpikaan
       ei nay tehtavan aloitustilassa — ja luukun 15 pala ilmestyy vasta
       kun lapsi on antanut sen lautaselle. ⚠️ ENSIMMAINEN VERSIONI
       mittasi kerran per luukku, ja juuri siksi se EI huomannut
       30 px:n palaa: lautaset ovat tyhjia silla hetkella. Mutaatio
       («luukun 15 pala lautasella kutistuu») meni lapi. Nyt jokainen
       kontrolli merkitaan mitatuksi erikseen, joten myohemmin syntyva
       nappi mitataan silloin kun se syntyy.
       ⚠️ ENSIMMAINEN VERSIONI OLI `toimi`n valmis-kutsussa, ja siella
       kaikki kontrollit ovat jo `disabled`: se mittasi nolla kertaa ja
       vaitemaara ei liikahtanut. Tyhja mittaus nayttaa vihrealta.
       ⚠️ `.lautanen .kiila` ON MUKANA VAIKKA SE EI OLE NAPPI. Luukussa 15
       nappi on LAUTANEN, ja pala vain ratkaisee kumpi haara ajetaan
       (`ev.target.closest('.kiila')`): lisataanko pala vai otetaanko se
       pois. Sormen kannalta pala on siis kosketuskohde, vaikka DOM sanoo
       muuta — ja juuri siksi se jai ensin mittaamatta, ja mutaatio meni
       lapi. ⛔ Ala kavenna tata takaisin pelkkiin nappeihin.
       ⚠️ 15.12.2026 (Marko: «vaikea saada lautasille»): lautasen pala on nyt
       KUVAA (`pointer-events: none`), ja kohde on koko lautanen — sormi ei
       osu palaan vaan lautaseen. Siksi mitataan se mihin sormi OSUU:
       elementti jonka `pointer-events` on `none` ei ole kosketuskohde, ja
       sen pienuus ei haittaa. Pala joka on taas napattava mitataan yha. */
    Array.prototype.slice
      .call(sisus.querySelectorAll('.vuoro button, .vuoro [role="slider"], '
                                   + '.vuoro .lautanen .kiila'))
      .forEach(function (x) {
        if (x.getAttribute('data-koe-kosketus')) return;
        if (x.disabled || !x.offsetParent) return;
        if (getComputedStyle(x).pointerEvents === 'none') return;
        var kr = x.getBoundingClientRect();
        if (!kr.width) return;
        x.setAttribute('data-koe-kosketus', '1');
        var ja = getComputedStyle(x, '::after');
        var kw = Math.max(kr.width, parseFloat(ja.width) || 0);
        var kh = Math.max(kr.height, parseFloat(ja.height) || 0);
        vaite(kw >= 36 && kh >= 36,
              'luukku ' + paiva + ': kosketuskohde alle 36 px — '
              + ((x.className || '').split(' ')[0] || x.tagName) + ' '
              + Math.round(kw) + ' × ' + Math.round(kh));
      });
    /* ---- yhteinen lopetusnappi (P57 kohta 2 · Marko 9.12.2026) ----
       ⚠️ TARKISTUS TÄÄLLÄ, NAPAUTUS VASTA HAAROJEN JÄLKEEN. Nappi on sama
       kaikissa luukuissa, mutta sen napauttaja ei ole: luukun 9 kävely
       odottaa 2,2 s ennen napautusta, ja valintaluukut napauttavat omassa
       haarassaan. Paikka mitataan siis siellä, mistä kaikki luukut kulkevat
       ohi — yksi väite 24:n sijaan.
       🔴 KESKELLÄ, EI VASEMMASSA LAIDASSA (Marko 9.12.2026). Ilman tätä
       väitettä `.nappi--lopeta`n tasaus voisi kadota yhdestä CSS-rivistä,
       eikä mikään huomaisi. */
    var lopNappi = sisus.querySelector('.vuoro:not(.vuoro--tehty) .nappi--keskella');
    if (lopNappi && lopNappi.offsetParent !== null && !lopNappi.disabled) {
      lopetusMitattu = true;
      var lopVika = lopNappi.parentNode.lastElementChild;
      vaite(lopVika === lopNappi,
            'luukku ' + paiva + ': lopetusnappi ei ole viimeisenä — sen alle jäi '
            + '«' + (lopVika ? (lopVika.className || lopVika.tagName) : '?') + '» '
            + '(P57 kohta 2)');
      var lnr = lopNappi.getBoundingClientRect();
      var lvr = lopNappi.parentNode.getBoundingClientRect();
      var lVasen = lnr.left - lvr.left;
      var lOikea = lvr.right - lnr.right;
      vaite(lnr.width > 0 && Math.abs(lVasen - lOikea) <= 2,
            'luukku ' + paiva + ': lopetusnappi ei ole keskellä (vasemmalla '
            + Math.round(lVasen) + ' px, oikealla ' + Math.round(lOikea)
            + ' px) — Marko 9.12.2026: «ei ainakaan vasempaan laitaan tasattuna»');
      /* ⚠️ NAPAUTUS TÄSSÄ JA PALUU HETI, EI KETJUN LOPUSSA.
         📐 Mitattu 9.12.2026: ketjun lopussa tämä ei napauttanut kertaakaan.
         Luukkukohtainen haara tunnistaa luukkunsa tehtävän DOMista, ja se
         DOM jää nyt ruudulle lopetusnapin ajaksi — haara siis osui yhä,
         ei löytänyt mitään napautettavaa, mutta kuitti askeleen `tehty`ksi.
         Kävely jauhoi 60 askeleen rajaan asti kuudessa luukussa ja antoi
         periksi. Oire oli «tarina ei päässyt loppuun lapsen omin
         napautuksin», neljän mutkan päässä syystä.
         ⚠️ LOPETUSNAPPI ON AINA MYÖHÄSSÄ: se syntyy vasta kun tehtävä on
         valmis, joten tässä kohdassa yhdelläkään haaralla ei ole enää
         asiaa. Siksi tämä saa olla ensimmäisenä.
         ⛔ PAITSI KAHDESSA LUUKUSSA, jotka napauttavat sen itse: luukku 9
         odottaa 2,2 s todistaakseen ettei ajastin ole palannut, ja säkit
         (12, 18) lukevat avatun ruudukon ennen napautusta. Ne nostavat
         `nyky.lopetusOma`n, ja tämä väistää. */
      /* ⚠️ YKSI ASKEL ARMONAIKAA ENNEN NAPAUTUSTA.
         📐 Mitattu 9.12.2026: ilman tätä luukkujen 10 ja 1 omat loppuväitteet
         jäivät ajamatta — ne lukevat lopputuloksen vasta sillä askeleella,
         jolla nappi jo on ruudulla, ja napautus ehti ensin. Kattavuuslippu
         kertoi sen («luukun 10 kahta pizzaa rinnakkain ei mitattu»), mutta
         vasta koska lippu oli olemassa. Nyt jokainen luukku saa yhden
         täyden askeleen napin kanssa ennen kuin kävely jatkaa.
         ⛔ EI «napauta vain jos haara ei tehnyt mitään»: luukkukohtainen
         haara tunnistaa luukkunsa DOMista, ja se DOM jää nyt ruudulle —
         haara kuittasi askeleen tehdyksi loputtomiin, ja kävely jauhoi
         60 askeleen rajaan asti kuudessa luukussa. */
      if (lopNappi.classList.contains('nappi--lopeta') && !nyky.lopetusOma) {
        if (!nyky.lopetusNahty) {
          nyky.lopetusNahty = 1;
        } else {
          lopNappi.click();
          setTimeout(function () { toimi(paiva, askel + 1, valmis); }, 260);
          return;
        }
      }
    }
    var tehty = false;
    /* ⚠️ MUUTOSHETKI ODOTTAA NAPAUTUSTA (E5). Aiemmin se jatkui 2,4 s
       ajastimella, ja kävelijä eteni sen yli itsestään. Nyt hetki on
       lapsen oma, joten myös kokeen on napautettava se.
       ⚠️ `arkki` eikä `sisus`: hetki on dialogissa itsessään, ja
       `uudet()` suodattaisi sen pois — `position: fixed` -elementillä
       `offsetParent` on null. */
    var hetki = arkki.querySelector('.muutos');
    /* ⚠️ HETKI EI SAA OLLA AJASTETTU (E5 kohta 3), JA SE ON MITATTAVA
       ODOTTAMALLA. Pelkka «nappi loytyi» -lippu ei riita: jos hetki
       katoaa itsestaan, kavelija vain ei nae sita, ja lippu on jo
       ehtinyt asettua toisessa luukussa. Siksi ENSIMMAISELLA
       kohtaamisella odotetaan — ja vaitetaan, etta hetki on yha auki. */
    if (hetki && !hetki.getAttribute('data-koe-odotti')) {
      hetki.setAttribute('data-koe-odotti', '1');
      setTimeout(function () {
        hetkiMitattu = true;
        vaite(!!arkki.querySelector('.muutos'),
              'luukku ' + paiva + ': muutoshetki katosi itsestaan — '
              + 'onko ajastin palannut?');
        toimi(paiva, askel + 1, valmis);
      }, 1500);
      return;
    }
    /* ⚠️ KUUNTELUTILASSA TEHTÄVÄN ON OLTAVA RUUDULLA, KUN KERTOJA VAIKENEE.
       Marko 1.12.2026: «sitten vain yhtäkkiä ääni loppuu eikä käyttäjä
       tiedä mitä pitäisi tehdä». 📐 Mitattu samana päivänä: tehtävästä
       näkyi 12 % — se oli kuvan alapuolella eikä mikään vienyt sinne.
       Väite ajaa oikean funktion oikealla näkymällä; ääni kytketään
       päälle vain mittauksen ajaksi eikä mitään soiteta. */
    /* ⚠️ KYLTTI KUULUU VAIN ALKUPERÄISEEN PÄIVÄKUVAAN (P39).
       Kyltin teksti on maalattu kuvaan; lähikuvassa sitä ei ole, joten
       päälle jäävä laatikko lupaa tekstiä kohdassa, jossa ei ole kylttiä. */
    /* ⚠️ TÄTÄ EI TULE VASTAAN KÄVELLESSÄ. 📐 Mitattu 1.12.2026: luukun 2
       koko kävelyn ajan `#paivakuva` oli `luukku-02.webp` — lähikuvaan
       vaihdetaan vasta hetkessä, jonka jälkeen koe sulkee luukun. Siksi
       väite AJAA mekanismin itse: vaihtaa `src`:n kuten `naytaJalkeen`
       tekee, lukee tuloksen ja palauttaa kuvan. ⛔ Ei omaa jäljitelmää
       piilotuksesta — `load` ja `tarkistaKuva` ovat ne oikeat. */
    /* 🔴 RIKKINAISEN KUVAN MERKKI ON VIKA, JOKA EI KAADA MITAAN (P116).
       📐 Marko 14.12. klo 6.38: luukku 14 avautui harmaana, koska osoite oli
       `luukku-14-seina.webp.webp` — `tarina.py` antaa `...kuva`-kentan jo
       paatteen kanssa, ja tehtava liitti sen toiseen kertaan. Mikaan ei
       kaatunut, konsoli oli tyhja, ja koe oli vihrea.
       ⛔ EI PYYHKAISY VAAN KUUNTELIJA. 📐 Mitattu: `complete &&
       naturalWidth === 0` nakee vain kuvat jotka ovat jo EHTINEET
       epaonnistua, ja mutaatio «luukun 4 nupin kuva» meni siita lapi.
       ⛔ `error` ei kupli → kaappausvaihe (`true`).
       ⛔ ALUSTUS TAPAHTUU TASSA, EI MUUTTUJALOHKOSSA. 📐 Mitattu kahdesti:
       `var`-rivi muualla on nostettu mutta ARVO asetetaan vasta kun rivi
       ajetaan, ja kavely alkaa ennen sita → `undefined.length` kaatoi koko
       itsetestin, joka ei kirjoittanut tulosta lainkaan («#koetulos
       puuttuu», 1,3 s). `window`-kentta on jarjestyksesta riippumaton.
       ⛔ Paatteeton nimi rajataan pois: se on P47:n kuvatilaus, jota EI OLE
       VIELA OLEMASSA, ja `joulukoe` sanoo sen jo 🟡:lla. */
    if (!window.koeRikkiKuvat) {
      window.koeRikkiKuvat = [];
      window.koeRikkiNahty = {};
      document.addEventListener('error', function (ev) {
        var im = ev && ev.target;
        if (!im || im.tagName !== 'IMG') return;
        var osoite = im.getAttribute('src') || '';
        if (!osoite || osoite.indexOf('data:') === 0) return;
        if (!/\.webp(\?|$)/.test(osoite)) return;
        window.koeRikkiKuvat.push({ src: osoite, im: im });
      }, true);
    }
    var rikkiKuvat = window.koeRikkiKuvat;
    var rikkiNahty = window.koeRikkiNahty;

    /* Vaite on tassa, jotta se nimeaa luukun jossa kuva naytettiin.
       ⚠️ EPAONNISTUMINEN EI OLE SAMA KUIN RIKKINAINEN NAKYMA. 📐 Mitattu:
       `tilattuKuva` (luukut 9, 16-19) KUUNTELEE virhetta ja korvaa kuvan
       «kuva tulossa» -merkilla, eli P47:n tilaamaton kuva nayttaa oikealta
       — ja ensimmainen versio tasta vaitteesta huusi siita 12 728 kertaa.
       Ratkaiseva ero on, onko <img> YHA DOMissa virheen jalkeen: kasittelty
       on poistettu, kasittelematta jaanyt jaa harmaaksi merkiksi ruudulle.
       Kaappausvaihe ajaa ennen elementin omaa kuuntelijaa, joten tarkistus
       on tehtava VASTA tassa, seuraavalla askeleella.
       ⛔ Kerran per osoite (`rikkiNahty`): sama kuva piirtyy uudelleen joka
       askeleella, ja vaitetulva kaatoi itsetestin kesken kavelyn. */
    if (rikkiKuvat.length) {
      var rikki = rikkiKuvat.slice();
      rikkiKuvat.length = 0;
      rikki.forEach(function (r) {
        if (!r.im || !r.im.parentNode || rikkiNahty[r.src]) return;
        rikkiNahty[r.src] = true;
        vaite(false, 'luukku ' + paiva + ': kuva ei latautunut ('
              + r.src + ')');
      });
    }

    /* 🔴 «OHITA TEHTAVA» ON NAPPI JA SEN ON NAYTTAVA KOKONAAN (P51, ja
       P117 kohta 2: P51 voittaa P110 kohdan 2). Nappi on tehtavan ainoa
       ulospaasy, jos lapsi juuttuu — leikkautuneena se on yhta hyvin
       poissa. 📐 Tama oli ennen vain luukun 13 vaite, vaikka ehto koskee
       jokaista luukkua.
       ⚠️ MITTA ON LEIKKAUTUMINEN, EI «NAKYYKO NYT». 📐 Ensimmainen versio
       vertasi napin paikkaa arkin alareunaan ja antoi 132 virhetta: useimmat
       kortit VIERIVAT, eli nappi on ruudun alla mutta taysin saavutettavissa.
       Siksi ruutu vieritetaan loppuun, mitataan, ja vieritys palautetaan —
       kysymys on «paaseeko lapsi siihen kokonaisena», ei «onko se nyt
       nakyvissa».
       ⛔ VAIN RUUTUTILASSA ja kerran per luukku: vieritettava nakyma saa
       olla ruutua pidempi, ja vieritys kesken kavelyn hairitsisi muita
       mittauksia jos se toistuisi joka askeleella. */
    if (ruututila() && !nyky.ohitusMitattu) {
      var ohNappi = sisus.querySelector('.vuoro__apu .nappi');
      if (ohNappi && ohNappi.offsetParent) {
        nyky.ohitusMitattu = true;
        /* 📐 KOLME MITATTUA UMPIKUJAA, ennen kuin mitta oli oikea:
           (1) vertaa arkin alareunaan → 132 virhetta, koska useimmat
               kortit VIERIVAT eli nappi on ruudun alla mutta
               saavutettavissa;
           (2) vierita loppuun ja mittaa → luukun 4 raahaus meni sekaisin,
               kun kavely vieritti kesken eleen;
           (3) etsi `overflow: hidden` -esi-isa → 21 virhetta karusellin
               radasta, joka piilottaa VAAKASUUNNAN.
           Oikea ero: kortti joko VIERII tai ei. Vierivassa kortissa nappi
           on aina saavutettavissa; vierittamattomassa (kuten luukun 13
           ohjelmointiruutu, josta P110 kohta 2 syntyi) sen on mahduttava
           ruudulle sellaisenaan. */
        var ohVieriva = false;
        var ohEsi = ohNappi.parentNode;
        while (ohEsi && ohEsi.nodeType === 1 && ohEsi !== document.body) {
          var ohT = getComputedStyle(ohEsi);
          if ((ohT.overflowY === 'auto' || ohT.overflowY === 'scroll')
              && ohEsi.scrollHeight > ohEsi.clientHeight + 1) {
            ohVieriva = true;
            break;
          }
          ohEsi = ohEsi.parentNode;
        }
        if (!ohVieriva) {
          var ohArkki = sisus.closest('dialog') || sisus.closest('.arkki');
          var ohRaja = ohArkki ? ohArkki.getBoundingClientRect().bottom
                               : window.innerHeight;
          var ohR = ohNappi.getBoundingClientRect();
          vaite(ohR.bottom <= ohRaja + 1 && ohR.height > 20,
                'luukku ' + paiva + ': «' + (ohNappi.textContent || '').trim()
                + '» leikkautuu kortin alareunaan (' + Math.round(ohR.bottom)
                + ' > ' + Math.round(ohRaja) + '), eika kortti vieri');
        }
      }
    }

    /* ⚠️ TARINAKUVA NAYTETAAN KOKONAAN (P115, Marko 13.12. klo 00.23).
       📐 Mitta on SUHDE eika tyylisaanto: kuvat ovat 900 x 1350 eli 2:3,
       joten jos laatikon suhde eroaa siita, jotain on leikattu pois —
       tuli leikkaus sitten `cover`ista, `aspect-ratio`sta tai
       `min-height`ista. Yksi vaite kattaa ne kaikki, eika se vanhene jos
       rajaus palaa jotain uutta tieta.
       ⛔ `--rajaus` rajataan pois: silla luukulla EI OLE omaa kuvaa, ja
       rajaus vaihekuvasta on silloin se mita naytetaan. */
    Array.prototype.slice.call(
      sisus.querySelectorAll('#paivakuva, .jatkokuva')
    ).forEach(function (ku) {
      if (ku.classList.contains('paivakuva--rajaus')) return;
      /* Tyylisaanto on luettavissa ilman latausta, suhde ei — ks.
         jatko-ruudun sama ero. */
      vaite(getComputedStyle(ku).objectFit !== 'cover',
            'luukku ' + paiva + ': tarinakuvassa on cover-rajaus');
      if (!ku.naturalWidth || !ku.naturalHeight) return;
      var ko = ku.getBoundingClientRect();
      if (!ko.width || !ko.height) return;
      var ero = Math.abs((ko.height / ko.width)
                         - (ku.naturalHeight / ku.naturalWidth));
      vaite(ero < 0.03,
            'luukku ' + paiva + ': tarinakuva on rajattu (laatikko '
            + Math.round(ko.width) + ' x ' + Math.round(ko.height)
            + ', kuva ' + ku.naturalWidth + ' x ' + ku.naturalHeight + ')');
    });

    var kuvaNyt = sisus.querySelector('#paivakuva');
    var kylttiNyt = sisus.querySelector('.kyltti');
    if (kuvaNyt && kylttiNyt && !kylttiJalkeenMitattu
        && nyky && nyky.luukku.kuvaJalkeen) {
      kylttiJalkeenMitattu = true;
      var palaa = kuvaNyt.getAttribute('src');
      kuvaNyt.addEventListener('load', function () {
        vaite(getComputedStyle(kylttiNyt).display === 'none',
              'luukku ' + paiva + ': kyltin teksti jää lähikuvan päälle');
        kuvaNyt.setAttribute('src', palaa);
      }, { once: true });
      kuvaNyt.setAttribute('src', 'kuvat/' + nyky.luukku.kuvaJalkeen);
    }

    /* ⚠️ ÄÄNETÖN LUUKKU: KYTKIMIÄ EI SAA OLLA, TEKSTIN ON NÄYTTÄVÄ.
       📐 Mitattu 1.12.2026 luukulla 5: nappi oli, ja sen painaminen vei
       tarinan (näkyvissä 1 -> 0) ja haki 404:n. */
    if (aaniKaytossa === false) {
      var palkki = sisus.querySelector('.saatimet');
      vaite(!palkki || getComputedStyle(palkki).display === 'none',
            'luukku ' + paiva + ': äänitystä ei ole, mutta äänikytkin näkyy');
      var tarinaNyt = sisus.querySelector('.tarina');
      if (tarinaNyt) {
        vaite(getComputedStyle(tarinaNyt).display !== 'none',
              'luukku ' + paiva + ': äänitystä ei ole, ja teksti on silti piilossa');
      }
    }
    /* ⚠️ MITTAUS TEHDÄÄN LUUKULLA 2, EI ENSIMMÄISELLÄ VASTAANTULEVALLA.
       📐 Mitattu 1.12.2026: luukun 1 lisätehtävässä (P32) lyhty palaa noin
       sekunnin ennen kuin paneeli tiivistyy. Kun mittaus pysähtyi siihen
       800 ms:ksi, Poksin repliikki ehti tiivistyä pois — ja koe huusi
       «hahmon vastaus katosi tiivistykseen», eli aivan muusta kuin siitä
       mitä rikkoontui. ⚠️ Jos luukun 2 äänitys joskus poistetaan, tämä
       väite jää tekemättä ja alempi `vaite(kuunteluMitattu)` sanoo sen
       ääneen — hiljaisuus ei kelpaa mittaustulokseksi. */
    var vuoroNyt = sisus.querySelector('.vuoro:not(.vuoro--tehty)');
    if (vuoroNyt && aaniKaytossa === true && KUUNTELU_OHI.indexOf(paiva) < 0
        && !kuunteluMitatut[paiva]) {
      kuunteluMitatut[paiva] = true;
      /* ⚠️ NAPISTA, EI MUUTTUJASTA. Ensimmäinen versio asetti `tila.aani`
         suoraan, jolloin tekstit jäivät näkyviin eikä `arkki--kuuntelu`
         ollut päällä — näkymä oli siis eri kuin lapsella, ja väite oli
         punainen 1855 px:llä syystä jota ei ollut olemassa. Nappi tekee
         saman kuin lapsen sormi: piilottaa tekstin, soittaa kohdan ja
         vierittää tehtävän esiin. */
      var aaniNappi = sisus.querySelector('.saadin--aani');
      var aaniOli = tila.aani;
      /* ⚠️ `tila.teksti` ON PALAUTETTAVA ERIKSEEN. Aanikytkin asettaa sen
         sivutuotteena (`tila.teksti = !tila.aani`), eika takaisinkytkenta
         palauta sita: teksti jaa piiloon, ja kavely jatkuu ERI
         asettelussa kuin se alkoi. 📐 Mitattu 6.12.2026: kun mittaus
         laajeni luukkuun 6, kaksi luukun 6 mutaatiota lakkasi
         laukeamasta — vaitteet eivat kaatuneet vaan jaivat ajamatta,
         koska vedot osuivat siirtyneeseen asetteluun. Koe oli vihrea ja
         sokea. */
      var tekstiOli = tila.teksti;
      if (aaniNappi && !aaniOli) aaniNappi.click();
      /* ⚠️ VIERITYS ON PEHMEÄ ELI ASYNKRONINEN, JA SITÄ ON ODOTETTAVA.
         📐 Mitattu 1.12.2026: heti kutsun jälkeen luettuna yläreuna oli
         1821 px eli vanha sijainti, ja väite oli punainen vaikka koodi
         oli oikein. Sama kuvio kuin muutoshetken odotuksessa ylempänä:
         kun mittaus ja tapahtuma ovat eri tahdissa, odota tapahtumaa
         äläkä kelloa — ja kun kelloa on pakko käyttää, sano se ääneen. */
      setTimeout(function () {
        var vr = vuoroNyt.getBoundingClientRect();
        var ohje = vuoroNyt.querySelector('.vuoro__ohje');
        vaite(vr.top < window.innerHeight - 40,
              'luukku ' + paiva + ': kuuntelutilassa tehtävä jää ruudun '
              + 'alapuolelle (yläreuna ' + Math.round(vr.top) + ' px, ruutu '
              + window.innerHeight + ')');
        if (ohje) {
          var o = ohje.getBoundingClientRect();
          vaite(o.top >= 0,
                'luukku ' + paiva + ': kuuntelutilassa tehtävän ohjerivi jää '
                + 'ruudun yläpuolelle (' + Math.round(o.top) + ' px)');
        }
        // Takaisin lukutilaan, jottei kävely jatku eri näkymässä.
        if (aaniNappi && !aaniOli && tila.aani) aaniNappi.click();
        tila.aani = aaniOli;
        tila.teksti = tekstiOli;
        paivitaSaatimet();
        /* ⚠️ SAMA ASKEL UUDELLEEN, EI SEURAAVA. 📐 Mitattu 1.12.2026:
           `askel + 1` ohitti sen askeleen, jolla mittaus osui — ja kun
           mittaus siirtyi toiseen kohtaan, ohitetuksi tuli luukun 1
           lisätehtävä. Oire ei ollut «kuuntelutila rikki» vaan «hahmon
           vastaus katosi tiivistykseen», eli neljän mutkan päässä syystä.
           `kuunteluMitattu` estää silmukan. */
        toimi(paiva, askel, valmis);
      }, 800);
      return;
    }

    var hetkiJatka = arkki.querySelector('.muutos__jatka');
    if (hetkiJatka) {
      /* ⚠️ «JATKA» ON MAHDUTTAVA RUUDULLE JA OLTAVA PAALLIMMAISENA
         (Marko 1.12.2026, iPhone). Nappi oli kuvan PAALLA 16 px:n
         paassa alareunasta, eika mikaan mitannut sita: kavelija loysi
         sen DOMista ja napautti, oli se ruudulla tai ei. */
      var jr = hetkiJatka.getBoundingClientRect();
      jatkaMitattu = true;
      /* ⚠️ 24 px EIKA 8 px. Kahdeksan riitti todistamaan etta nappi on
         ruudulla, muttei etta se on IRTI alareunasta — ja iOS-Safarissa
         alareuna on tyokalupalkin takana. Marko 1.12.2026: «saisi olla
         vähän ylempänä». Palkkia itseaan ei voi mitata talla koneella,
         joten vaite mittaa sen mita voi: valin. */
      vaite(jr.height > 10 && jr.top >= 0
            && window.innerHeight - jr.bottom >= 24,
            'luukku ' + paiva + ': muutoshetken «Jatka» on liian lähellä '
            + 'alareunaa (' + Math.round(window.innerHeight - jr.bottom)
            + ' px, vaaditaan 24)');
      var paalla = document.elementFromPoint(jr.left + jr.width / 2,
                                             jr.top + jr.height / 2);
      vaite(!!paalla && (paalla === hetkiJatka || hetkiJatka.contains(paalla)),
            'luukku ' + paiva + ': jokin on muutoshetken «Jatka»-napin päällä');
      /* ⚠️ NAPIN ON OLTAVA KUVAN ALLA, EI KESKELLÄ MUSTAA (Marko
         2.12.2026: «ei jatkunutkaan se kertomus»). 📐 Mitattu 375 x 812:
         kuvakehys venyi 730 px:iin vaikka kuva on 563, joten nappi jäi
         96 px:n päähän siitä mitä lapsi katsoo — ja koska se oli lisäksi
         läpikuultava laatikko mustalla, se luettiin tien päättymiseksi.
         Mitataan ETÄISYYS eikä ulkonäkö: ulkonäön voi tehdä monella
         tavalla oikein, mutta irrallaan oleva nappi on aina väärin. */
      var hetkiKuva = document.querySelector('.muutos__kuva--jalkeen')
                   || document.querySelector('.muutos__kuva');
      if (hetkiKuva) {
        var kr = hetkiKuva.getBoundingClientRect();
        vaite(jr.top - kr.bottom <= 40,
              'luukku ' + paiva + ': muutoshetken «Jatka» on irrallaan '
              + 'kuvasta (' + Math.round(jr.top - kr.bottom)
              + ' px, enintään 40)');
      }
      /* Päänappi on kosketusalueeltaan vähintään 44 px (tyylisäännöt 2). */
      vaite(jr.height >= 44,
            'luukku ' + paiva + ': muutoshetken «Jatka» on liian matala ('
            + Math.round(jr.height) + ' px, vähintään 44)');
      hetkiJatka.click();
      setTimeout(function () {
        /* E5 kohta 4: kuittaus on nakyvissa, ei luukun ylareunassa.
           📐 Mitattu 30.11.2026: luukku 2:n lahikuva kasvatti sisaltoa
           vasta kohdistuksen jalkeen, ja kuittaus jai 839 px:aan
           (ruutu 812). Kolme perakkaista korjausyritysta nayttivat
           vihrealta ilman tata vaitetta. */
        var tehdyt = sisus.querySelectorAll('.vuoro--tehty');
        var t = tehdyt[tehdyt.length - 1];
        if (t) {
          var r = t.getBoundingClientRect();
          /* ⚠️ VIKAILMOITUS KERTOO MYOS RAJAT. «805 px, ruutu 757» ei
             erota kahta eri vikaa: kohdistus osui liian aikaisin, vai
             onko sisaltoa yksinkertaisesti liian vahan jotta kuittaus
             MAHTUISI ylos. Jalkimmainen ei ole kohdistuksen vika. */
          vaite(r.top > 0 && r.top < window.innerHeight,
                'luukku ' + paiva + ': muutoshetken jalkeen kuittaus ei ole '
                + 'nakyvissa (' + Math.round(r.top) + ' px, ruutu '
                + window.innerHeight + '; vieritys ' + Math.round(arkki.scrollTop)
                + '/' + Math.round(arkki.scrollHeight - arkki.clientHeight) + ')');
        }
        toimi(paiva, askel + 1, valmis);
      }, KOHDISTUKSET[KOHDISTUKSET.length - 1] + 250);
      return;
    }
    /* ⚠️ LUUKKU 8 ON ENSIMMÄINEN TEHTÄVÄ, JOSSA NAPAUTUKSEN PAIKALLA
       ON MERKITYSTÄ. `element.click()` antaisi clientX = 0, eli
       leikkauskohdaksi tulisi kiilan reuna — ja koe «ratkaisisi»
       tehtävän väärin joka kerta. Siksi napautus lähetetään
       koordinaatteineen, kuten lapsen sormi tekee.
       ⚠️ Ensin TAHALLAAN VÄÄRÄ leikkaus: se on tämän luukun ainoa
       kohta jossa maailma kieltäytyy, ja siksi ainoa paikka jossa
       «väärin» voisi livahtaa tekstiin. */
    var jakoPala = sisus.querySelector('.jako__pala');
    if (jakoPala && !jakoPala.classList.contains('jako__pala--leikattu')) {
      var jr = jakoPala.getBoundingClientRect();
      var napautaKohtaan = function (osuusX, osuusY) {
        jakoPala.dispatchEvent(new MouseEvent('click', {
          clientX: jr.left + jr.width * osuusX,
          clientY: jr.top + jr.height * osuusY,
          bubbles: true, cancelable: true
        }));
      };
      var leikkaa = nappi('Leikkaa');
      /* ⚠️ EI PIIRRETTYA GRAFIIKKAA (P47, 100 % saanto). Pala on kuva,
         ja ainoat koodilla piirretyt muodot ovat lapsen tyokalu:
         leikkausviiva (`line`) ja sen kahva (`circle`). Jos joku piirtaa
         pizzan takaisin, `path`eja ilmestyy — ja silloin ruudulla on
         kaksi eri pizzaa paallekkain. */
      if (!nyky.jakoKuvaMitattu) {
        nyky.jakoKuvaMitattu = true;
        /* P77 kohta 1 · TUOMIO ILMAN NAPAUTUKSIA. Napautuskoe kertoo vain
           yhdestä pisteestä; nämä neljä kertovat MISSÄ keskikohta on ja
           kuinka leveä hyväksyntä on. 📐 Mitattu kuvan alfasta:
           pinta-alan puolittaja on osuus 0,5196 (kulmien keskikohta 0,5
           jakaa 48 / 52 %). ⚠️ Epäsymmetria on se mikä paljastaa
           siirretyn keskikohdan: 0,61 kelpaa ja 0,40 ei. */
        var jt = TEHTAVAT.jakoTasan;
        vaite(typeof jt === 'function', 'luukku 8: jakoTasan puuttuu');
        if (typeof jt === 'function') {
          vaite(jt(0.5196) && jt(0.5),
                'luukku 8: pinta-alan puolittaja tai kulmien keskikohta '
                + 'hylätään tasaisena');
          vaite(jt(0.61) && !jt(0.40),
                'luukku 8: hyväksyntä ei ole palan näkyvän keskikohdan '
                + 'ympärillä (0,61 ja 0,40 kohtelevat samoin)');
          vaite(!jt(0.78) && !jt(0.22),
                'luukku 8: selvästi vino leikkaus hyväksytään');
          vaite(!jt(0.61, 0.055),
                'luukku 8: `poikkeama`-kenttä ei kapeuta hyväksyntää');
        }
        var jkuva = jakoPala.querySelector('image');
        vaite(!!jkuva && /luukku-08|door_08/.test(jkuva.getAttribute('href') || ''),
              'luukku 8: pala ei ole kuva (P47)');
        vaite(jakoPala.querySelectorAll('path').length === 0,
              'luukku 8: palassa on koodilla piirretty muoto (P47)');
        vaite(jakoPala.querySelectorAll('line').length === 1
              && jakoPala.querySelectorAll('circle').length === 1,
              'luukku 8: leikkausviiva tai kahva katosi');
      }
      if (jr.width > 20 && leikkaa) {
        if (!nyky.jakoVaara) {
          nyky.jakoVaara = true;
          /* ⚠️ RAAHAUS ON MITATTAVA ERIKSEEN (Marko 30.11.2026: «molempi
             parempi»). Kävelijä napauttaa, joten pelkkä läpimeno ei
             kerro raahauksesta mitään — ja jos se lakkaa toimimasta,
             mikään ei kaadu. Kolme tapaa, kolme väitettä. */
          jakoMitattu = true;
          var arvo = function () {
            return parseInt(jakoPala.getAttribute('aria-valuenow'), 10);
          };
          var osoitin = function (tyyppi, ox, oy) {
            jakoPala.dispatchEvent(new PointerEvent(tyyppi, {
              clientX: jr.left + jr.width * ox, clientY: jr.top + jr.height * oy,
              bubbles: true, cancelable: true, pointerId: 1
            }));
          };
          /* ⚠️ MITTAA LIIKE, EI PAINALLUSTA. Ensimmäinen versio
             väitti pelkkää muutosta `pointerdown`in jälkeen — ja koska
             painallus siirtää kohdan jo itse, väite meni läpi vaikka
             `pointermove` oli poistettu. Raahaus joka toimii vain
             painalluksesta ei ole raahaus. */
          osoitin('pointerdown', 0.82, 0.34);
          var painalluksen_jalkeen = arvo();
          osoitin('pointermove', 0.22, 0.30);
          vaite(arvo() !== painalluksen_jalkeen,
                'luukku 8: sormen liike ei siirrä leikkauskohtaa (raahaus rikki)');
          osoitin('pointerup', 0.22, 0.30);
          var ennenNappainta = arvo();
          jakoPala.dispatchEvent(new KeyboardEvent('keydown',
            { key: 'ArrowRight', bubbles: true, cancelable: true }));
          vaite(arvo() !== ennenNappainta,
                'luukku 8: nuolinäppäin ei siirrä leikkauskohtaa');
          var ennenNapautusta = arvo();
          napautaKohtaan(0.50, 0.05);
          vaite(arvo() !== ennenNapautusta,
                'luukku 8: napautus ei siirrä leikkauskohtaa');
          napautaKohtaan(0.86, 0.30);      // selvästi sivussa
          leikkaa.click();
          var jp = sisus.querySelector('.palaute');
          vaite(jp && jp.textContent.length > 3,
                'luukku 8: epätasainen leikkaus ei sano mitään');
          vaite(!jp || jp.textContent.toLowerCase().indexOf('väärin') < 0,
                'luukku 8: epätasaisesta leikkauksesta sanotaan «väärin»');
          /* P77 kohta 2 · hylkäys KYSYY, ei kerro koneen tekoa. */
          vaite(!!jp && /yhtä suuret/i.test(jp.textContent),
                'luukku 8: hylkäys ei kysy ovatko palat yhtä suuret — '
                + '«' + (jp ? jp.textContent : '') + '» (P77 kohta 2)');
          vaite(!!jp && !/lähtivät takaisin/i.test(jp.textContent),
                'luukku 8: hylkäys kertoo koneen teon («Palat lähtivät '
                + 'takaisin») eikä anna vertailua lapselle');
          /* ⚠️ ODOTUS ON OSA VAITETTA, EI SATTUMAA (P77 kohta 2).
             Hylatyt lautaset jaavat nyt nakyviin KUNNES lapsi koskee
             palaan uudelleen, joten odotus on 1 700 ms eli yli sen vanhan
             1 500 ms:n ajastimen joka ne ennen pyyhki. Lyhyempi odotus
             mittaisi tyhjaa: vanha ajastin olisi yha laukeamaton, ja
             vaite menisi lapi myos sita vastaan.
             📐 Vanha mittaus 4.12.2026 (sama kohta, eri oire): lapsi
             leikkasi vinoon, korjasi heti ja leikkasi tasan — ja ajastin
             pyyhki ONNISTUNEEN leikkauksen puolikkaat. Molemmat tapaukset
             ovat nyt saman saannon alla: kello ei pyyhi tulosta. */
          setTimeout(function () {
            var lt0 = sisus.querySelector('.jako__lautaset');
            vaite(!!lt0 && lt0.classList.contains('jako__lautaset--nakyy')
                  && lt0.children.length === 2,
                  'luukku 8: hylätyt lautaset katosivat itsestään 1,7 s:ssa '
                  + '— lapsi ei ehdi verrata (P77 kohta 2)');
            /* P77 kohta 1 · PALAN KESKELLE NAPAUTETTU VIIVA HYVAKSYTAAN.
               📐 Mitattu `luukku-08-pala.webp`:n alfasta: nakyva pala on
               x 44…515 / 560, eli keskiviiva on 49,91 % — ja kaarki on
               47,71 %:ssa. Marko mittasi 7.12. etta tahan napautettu viiva
               HYLATTIIN. ⛔ Ala palauta napautusta kohtaan (0,50 · 0,05):
               se on kuvan ylareuna, jossa ero kaarjen ja keskiviivan
               valilla on 0,3° — siis tasan se kohta jossa vika EI nay. */
            napautaKohtaan(0.4991, 0.55);
            leikkaa.click();
            setTimeout(function () {
              var lt = sisus.querySelector('.jako__lautaset');
              vaite(!!lt && lt.classList.contains('jako__lautaset--nakyy')
                    && lt.children.length === 2,
                    'luukku 8: korjatun leikkauksen puolikkaat katosivat');
              vaite(jakoPala.classList.contains('jako__pala--leikattu'),
                    'luukku 8: palan NAKYVALLE keskiviivalle 55 %:n '
                    + 'korkeudelta napautettu leikkaus hylattiin '
                    + '(P77 kohta 1)');
              toimi(paiva, askel + 1, valmis);
            }, 600);
          }, 1700);
          return;
        } else {
          /* Nakyva keskiviiva 55 %:n korkeudelta — ks. yllä. */
          napautaKohtaan(0.4991, 0.55);
          leikkaa.click();
        }
        setTimeout(function () { toimi(paiva, askel + 1, valmis); }, 420);
        return;
      }
    }
    /* ⚠️ LUUKUN 15 PALA ON KUVA, EI PIIRROS (P47 / tyylisaanto 7b).
       📐 Mitattu 4.12.2026: luukussa 8 piirros poistettiin 3.12., tassa
       EI — ja molempien oma kommentti sanoi ne samaksi geometriaksi. Yksi
       korjaus, kaksi paikkaa, osui toiseen. Siksi tama vaite on omansa
       eika luukun 8 vaitteen jatke. */
    var kiila15 = sisus.querySelector('.kiila');
    if (kiila15 && nyky && !nyky.kiilaMitattu) {
      nyky.kiilaMitattu = true;
      vaite(kiila15.tagName === 'IMG'
            && /luukku-\d+-pala/.test(kiila15.getAttribute('src') || ''),
            'luukku ' + paiva + ': pala ei ole kuva (P47) — '
            + kiila15.tagName + ' ' + (kiila15.getAttribute('src') || ''));
      vaite(sisus.querySelectorAll('.kiila path, .kiila circle').length === 0,
            'luukku ' + paiva + ': palassa on koodilla piirretty muoto (P47)');
    }
    /* Luukku 4:n lisatehtava: kassakaapin lukko (ks. ajaLukko). */
    if (sisus.querySelector('.lukko__nuoli--vasen') && !lukkoMitattu) {
      ajaLukko(paiva);
      setTimeout(function () { toimi(paiva, askel + 1, valmis); }, 300);
      return;
    }
    var pisteet = uudet('.loytopiste');
    var taytteet = uudet('.tayte');
    var valinnat = uudet('.valinta');
    var palat = uudet('.pala');
    var kymppeja = sisus.querySelectorAll('.valmispizza').length;
    var rekiOsa = sisus.querySelector('.reki');
    var valittuja = sisus.querySelectorAll('.tayte--valittu').length;

    /* ⚠️ EI PIIRRETTYA GRAFIIKKAA (P47) JA VAAKAREPEAMA (P53). Luukun 7
       paperi oli 3.12.2026 aamulla CSS-laatikko ja illalla sama kuva
       PEILATTUNA rinnalle; molemmat olivat vaarin. Kolme vaitetta, koska
       kolme eri asiaa voi menna rikki erikseen:
         1. arkki on kuva eika laatikko
         2. arkilla itsellaan ei ole piirrettya taustaa
         3. ⛔ mikaan pala ei ole peilattu — peilaus palaisi siina
            hetkessa, kun joku «siistii» CSS:n takaisin yhteen kuvaan,
            eika se nay mistaan muusta kuin tasta. */
    var paperiArkki = sisus.querySelector('.paperi__arkki .paperi__pinta');
    if (paperiArkki && !nyky.paperiMitattu) {
      nyky.paperiMitattu = true;
      vaite(/luukku-07/.test(getComputedStyle(paperiArkki).backgroundImage),
            'luukku ' + paiva + ': paperi ei ole kuva (P47)');
      vaite(getComputedStyle(paperiArkki.parentNode).backgroundImage === 'none',
            'luukku ' + paiva + ': arkilla on koodilla piirretty tausta (P47)');
      var peilattuja = 0;
      Array.prototype.forEach.call(sisus.querySelectorAll('.paperi__pinta'),
        function (x) {
          var m = getComputedStyle(x).transform;
          if (m !== 'none' && m.indexOf('-1') >= 0) peilattuja++;
        });
      vaite(peilattuja === 0,
            'luukku ' + paiva + ': paperin pala on peilattu (P53 kieltaa)');
    }

    /* ⚠️ REPEAMAT KOHTAAVAT VAIN SAMALLA LEVEYDELLA JA SAMASSA
       X-KOHDASSA (P53). Palat ovat kaksi eri kuvaa samasta lahdekuvasta,
       joten kapeampi tai eri tavalla keskitetty alapala nayttaa silta kuin
       lappu olisi revitty kahdesta eri paperista — eika se kaada mitaan.
       Rako saa olla 0–4 px; negatiivinen tarkoittaa paallekkain. */
    /* ⚠️ KUITTAUS KERTOO MOLEMMAT LUVUT (P74 kohta 3): lapsen oman
       vastauksen ja sen minka paperi nayttaa. Se kirjoitetaan vuoroon vasta
       1,2 s palojen liittymisen jalkeen, eli haara on jo ohi — siksi tama
       luetaan jokaisella askeleella eika tehtavahaarassa. */
    var arkit = sisus.querySelectorAll('.paperi__arkki');
    if (arkit.length >= 2 && !nyky.paperiLiitosMitattu) {
      nyky.paperiLiitosMitattu = true;
      /* ⚠️ ASETTELU, EI ANIMAATION HETKI. `getBoundingClientRect` antaa
         liukuvalle alapalalle sen hetkisen `translateY`:n, ja ensimmainen
         versio tasta vaitteesta mittasi juuri sen: − 14 px, eli «palat
         ovat paallekkain», vaikka ne asettuvat tasan vierekkain. `offset*`
         ei nae muunnoksia, joten se mittaa sen mihin palat jaavat. */
      var yla = { left: arkit[0].offsetLeft, width: arkit[0].offsetWidth,
                  bottom: arkit[0].offsetTop + arkit[0].offsetHeight };
      var ala = { left: arkit[1].offsetLeft, width: arkit[1].offsetWidth,
                  top: arkit[1].offsetTop };
      vaite(Math.abs(yla.left - ala.left) < 1 && Math.abs(yla.width - ala.width) < 1,
            'luukku ' + paiva + ': paperin palat eivat ole samassa linjassa ('
            + Math.round(yla.left) + '/' + Math.round(yla.width) + ' vs. '
            + Math.round(ala.left) + '/' + Math.round(ala.width) + ')');
      var rako = ala.top - yla.bottom;
      vaite(rako >= -1 && rako <= 4,
            'luukku ' + paiva + ': repeamien valissa ' + Math.round(rako)
            + ' px (sallittu 0–4)');
    }

    if (pisteet.length) {
      vihjeNakyy(paiva);
      if (!lyhtyMitattu) lyhtyNakyy(paiva);
      pisteet[0].click();
      tehty = true;
    }
    else if (nappi('Työnnä kaappia')) { nappi('Työnnä kaappia').click(); tehty = true; }
    else if (palat.length) {
      var maara = parseInt(palat[0].getAttribute('data-maara'), 10);
      var tarvitsee = Math.round(16 / maara);   // pala kuudestoistaosina
      var pizzoja = function () { return uudet('.pizza'); };
      var tilaa = function (x) { return parseInt(x.getAttribute('data-tilaa'), 10); };
      var mahtuu = function (x) { return tilaa(x) >= tarvitsee; };

      /* ⚠️ EI PIIRRETTYA GRAFIIKKAA (P47, 100 % saanto). Pala ja pohja
         ovat kuvia, eika kumpikaan ole koodilla piirretty. Tama on
         SIVUN oma vaite eika tiedostohaku: lahdekoodista nakisi vain
         sen mita siella lukee, ei sita mita selain piirtaa. */
      if (!nyky.kuvatMitattu) {
        nyky.kuvatMitattu = true;
        vaite(!!palat[0].querySelector('svg image'),
              'luukku 4: pala ei ole kuva (P47)');
        vaite(!palat[0].querySelector('circle, ellipse'),
              'luukku 4: palassa on koodilla piirretty muoto (P47)');
        var alusta0 = sisus.querySelector('.pizza__alusta');
        vaite(!!alusta0 && /pizzapohja/.test(getComputedStyle(alusta0).backgroundImage),
              'luukku 4: pohja ei ole kuva (P47)');
        vaite(!sisus.querySelector('.pizza circle, .pizza ellipse'),
              'luukku 4: pohjassa on koodilla piirretty muoto (P47)');
      }

      /* ⚠️ TAHALLAAN VAARA SIIRTO TAYTEEN POHJAAN. Se on ainoa kohta,
         jossa maailma kieltaytyy — ja siksi ainoa paikka, jossa «vaarin»
         voisi livahtaa tekstiin.
         ⚠️ TAYSI POHJA EIKA ERI KOKO (P47 kohta 4): kokolukko poistui,
         joten eri koko ei enaa ole esteena. Taysi pohja on, ja se on
         myos VARMA — kavelija tayttaa pohjat jarjestyksessa. */
      /* ⚠️ P50: VALITTU PALA NOUSEE POYDASTA, EI ISTU NELIOLLA. Kaksi
         asiaa, jotka molemmat mitattiin rikki 3.12.2026: napin kerman
         nelio palan alla, ja kierto joka KATOSI valinnassa, koska
         `transform` on yksi ominaisuus ja `!important` voitti
         sisatyylin. */
      if (!nyky.nostoMitattu && palat.length) {
        nyky.nostoMitattu = true;
        palat[0].click();
        var val4 = sisus.querySelector('.pala--valittu');
        var vcs4 = val4 ? getComputedStyle(val4) : null;
        vaite(!!val4, 'luukku 4: napautettu pala ei tullut valituksi');
        vaite(!vcs4 || vcs4.backgroundColor === 'rgba(0, 0, 0, 0)'
              || vcs4.backgroundColor === 'transparent',
              'luukku 4: valitulla palalla on taustavari ('
              + (vcs4 || {}).backgroundColor + ')');
        vaite(!vcs4 || vcs4.boxShadow === 'none',
              'luukku 4: valitun palan alla on nelion muotoinen varjo');
        vaite(!vcs4 || vcs4.filter.indexOf('drop-shadow') >= 0,
              'luukku 4: valittu pala ei nosta omaa varjoaan');
        /* Kierto luetaan matriisista: se on ainoa paikka, jossa nakyy
           mita selain OIKEASTI teki. */
        var m4 = vcs4 && vcs4.transform.match(/matrix\(([^)]+)\)/);
        var a4 = m4 ? m4[1].split(',').map(parseFloat) : null;
        var kulma4 = a4 ? Math.round(Math.atan2(a4[1], a4[0]) * 180 / Math.PI) : 0;
        var toive4 = parseInt(val4 ? val4.style.getPropertyValue('--pala-kierto') : '0', 10) || 0;
        if (toive4 > 180) toive4 -= 360;
        vaite(!a4 || Math.abs(kulma4 - toive4) <= 2,
              'luukku 4: valinta pyyhki palan kierron (' + kulma4 + ' vs. ' + toive4 + ')');
        palat[0].click();        // vapauta valinta
        /* ⚠️ VUORO PAATTYY TAHAN. Napautus ajaa `piirra()`n, joka
           korvaa koko palarivin — `palat` osoittaa sen jalkeen DOMista
           IRROTETTUIHIN nappeihin, joiden `getBoundingClientRect` on
           pelkkia nollia. Ilman tata kaksi myohempaa vaitetta kaatui
           mittaamalla poistettua elementtia. */
        tehty = true;
      }

      /* ⚠️ P50 KOHTA 2: SAUMAT NAKYVAT VALMIISSA PIZZASSA. Koottu pizza
         oli yhtenainen kuva, eika lapsi nahnyt mista paloista han sen
         kokosi. Kaksi keinoa yhdessa, ja molemmat ovat oma vaitteensa:
         pala on kavennettu (karki ei ole enaa keskipisteessa) ja sen
         reunaa seuraa kapea tumma varjo. Tama lohko ei napauta mitaan,
         joten se ei katkaise vuoroa. */
      if (!nyky.saumaMitattu) {
        var saumaPala = sisus.querySelector('.pizza__pala');
        if (saumaPala) {
          nyky.saumaMitattu = true;
          var polku = saumaPala.querySelector('clipPath path');
          var alkuM = polku && polku.getAttribute('d').match(/^M([\d.]+) ([\d.]+)/);
          var dx = alkuM ? parseFloat(alkuM[1]) - 50 : 0;
          var dy = alkuM ? parseFloat(alkuM[2]) - 50 : 0;
          vaite(!!alkuM, 'luukku 4: pizzan palalla ei ole rajauspolkua');
          vaite(!alkuM || Math.sqrt(dx * dx + dy * dy) > 0.3,
                'luukku 4: pizzan palaa ei ole kavennettu — saumaa ei synny');
          var scs = getComputedStyle(saumaPala);
          vaite((scs.filter.match(/drop-shadow/g) || []).length >= 2,
                'luukku 4: pizzan palalla ei ole omaa reunaa (' + scs.filter + ')');
          /* Sama reuna kuuluu palariviin ja haamuun: pala nayttaa
             samalta kaikkialla, tai lapsi luulee niita eri asioiksi. */
          var rivinPala = sisus.querySelector('.palarivi .pala');
          var rcs = rivinPala ? getComputedStyle(rivinPala) : null;
          vaite(!rcs || (rcs.filter.match(/drop-shadow/g) || []).length >= 2,
                'luukku 4: palarivin palalla ei ole samaa reunaa');
        }
      }

      var tayttyneet = pizzoja().filter(function (x) { return tilaa(x) === 0; });
      if (!nyky.vaaraTehty && tayttyneet.length) {
        nyky.vaaraTehty = true;
        palat[0].click();
        tayttyneet[0].querySelector('.pizza__alusta').click();
        var pal = sisus.querySelector('.palaute');
        vaite(pal && pal.textContent.length > 3,
              'luukku 4: vaara siirto ei sano mitaan');
        vaite(pal && pal.textContent.toLowerCase().indexOf('vaarin') < 0
              && pal.textContent.toLowerCase().indexOf('väärin') < 0,
              'luukku 4: vaarasta siirrosta sanotaan «vaarin»: ' + (pal || {}).textContent);
        vaite(uudet('.pala').length === palat.length,
              'luukku 4: torjuttu pala katosi rivista');
        palat[0].click();        // vapauta valinta
        tehty = true;
      }

      /* ⚠️ PALA ON SAATAVA POIS (P47 kohta 3). Ilman tata vaitetta
         vapaa yhdistely olisi ansa: umpikuja on mahdollinen, ja sen
         ainoa purku on palan nostaminen pois pohjalta. */
      if (!tehty && !nyky.poistoMitattu) {
        var taysi = pizzoja().filter(function (x) {
          return parseInt(x.getAttribute('data-paloja'), 10) > 0;
        })[0];
        if (taysi) {
          nyky.poistoMitattu = true;
          var ennen = uudet('.pala').length;
          var paloja = parseInt(taysi.getAttribute('data-paloja'), 10);
          var kiila = taysi.querySelector('.pizza__pala');
          vaite(!!kiila, 'luukku 4: pohjalla olevalla palalla ei ole omaa nappia');
          kiila.click();
          vaite(uudet('.pala').length === ennen + 1,
                'luukku 4: napautettu pala ei palannut riviin (P47 kohta 3)');
          var nytPizza = pizzoja().filter(function (x) {
            return x.getAttribute('data-paloja') !== null;
          });
          vaite(parseInt(nytPizza[0].getAttribute('data-paloja'), 10) >= 0
                && paloja > 0, 'luukku 4: pohjan palamaaraa ei voi lukea');
          tehty = true;
        }
      }

      /* ⚠️ RAAHAUS ON MITATTAVA ERIKSEEN (Marko 30.11.2026: «molempi
         parempi», ja nimenomaan tasta luukusta). Kavelija napauttaa,
         joten lapimeno ei kerro raahauksesta mitaan — ja jos se lakkaa
         toimimasta, mikaan ei kaadu. */
      if (!tehty && !nyky.vetoMitattu) {
        nyky.vetoMitattu = true;
        vetoMitattu = true;
        var vetoKohde = pizzoja().filter(mahtuu)[0];
        if (vetoKohde) {
          /* ⚠️ RAAHAUS ON MAHDOTONTA, JOS KOHDE EI OLE RUUDULLA.
             `elementFromPoint` palauttaa ruudun ulkopuolelta `null`, ja
             niin tekee myos lapsen sormi: 28 palaa + kolme pizzaa on
             pidempi kuin puhelimen ruutu. Tarttuva pizzarivi
             (`.pizzat{position:sticky}`) on se, joka pitaa kohteen
             nakyvissa — ja siksi se on oma vaitteensa eika oletus. */
          palat[0].scrollIntoView({ block: 'center' });
          var pr = vetoKohde.getBoundingClientRect();
          var lr = palat[0].getBoundingClientRect();
          vaite(pr.bottom > 0 && pr.top < window.innerHeight
                && lr.bottom > 0 && lr.top < window.innerHeight,
                'luukku 4: pizzat ja palat eivät ole ruudulla yhtä aikaa — palaa ei voi raahata');
          var pala0 = palat[0];
          var vosoitin = function (tyyppi, x, y) {
            pala0.dispatchEvent(new PointerEvent(tyyppi, {
              clientX: x, clientY: y, bubbles: true, cancelable: true,
              pointerId: 2, pointerType: 'mouse'
            }));
          };
          var haamu = function () { return !!document.querySelector('.pala-haamu'); };
          /* ⚠️ SORMELLA AKSELI RATKAISEE (P75 kohta 2). Alla oleva veto
             mitataan HIIRELLÄ, ja hiiri ei ole koskaan odottanut pitoa —
             joten ilman tätä lohkoa sormen reitti jäi mittaamatta, ja juuri
             se oli rikki: veto alkoi vasta 180 ms:n pidon jälkeen.
             ⚠️ AKSELIT OVAT TOISIN PÄIN KUIN PÄÄTÖKSESSÄ, ja syy on
             mitattu: `.palarivi` vierii `overflow-y`:llä, joten pysty on
             listan vieritys ja vaaka jää vedolle. Ks. `tehtavat.js`,
             luukku 4. */
          var sosoitin = function (tyyppi, x, y) {
            pala0.dispatchEvent(new PointerEvent(tyyppi, {
              clientX: x, clientY: y, bubbles: true, cancelable: true,
              pointerId: 3, pointerType: 'touch'
            }));
          };
          vaite(getComputedStyle(pala0).touchAction === 'pan-y',
                'luukku 4: palan touch-action on «'
                + getComputedStyle(pala0).touchAction + '», ei «pan-y» — '
                + 'akselilukitus puuttuu');
          var kx4 = lr.left + lr.width / 2, ky4 = lr.top + lr.height / 2;
          sosoitin('pointerdown', kx4, ky4);
          sosoitin('pointermove', kx4, ky4 - 30);        // pysty = vieritys
          vaite(!haamu(),
                'luukku 4: pystysuora veto sormella aloitti raahauksen — '
                + 'palariviä ei voi enää vierittää');
          sosoitin('pointercancel', kx4, ky4 - 30);
          sosoitin('pointerdown', kx4, ky4);
          sosoitin('pointermove', kx4 + 30, ky4);        // vaaka = veto heti
          vaite(haamu(),
                'luukku 4: vaakasuora veto sormella ei alkanut heti — '
                + 'pitoviive on palannut');
          sosoitin('pointercancel', kx4 + 30, ky4);
          vaite(!haamu(), 'luukku 4: peruttu veto jätti haamun ruudulle');
          var ennenPaloja = palat.length;
          vosoitin('pointerdown', lr.left + lr.width / 2, lr.top + lr.height / 2);
          /* ⚠️ MITTAA LIIKE, EI PAINALLUSTA — sama oppi kuin luukussa 8.
             Ja painalluksesta alkava veto olisi oma vikansa: palarivi
             vierii, ja silloin sita ei voisi enaa vierittaa sormella. */
          vaite(!haamu(),
                'luukku 4: pelkka painallus aloittaa vedon — palariviä ei voi enää vierittää');
          vosoitin('pointermove', pr.left + pr.width / 2, pr.top + pr.height / 2);
          vaite(haamu(), 'luukku 4: sormen liike ei aloita vetoa (raahaus rikki)');
          vosoitin('pointerup', pr.left + pr.width / 2, pr.top + pr.height / 2);
          vaite(!haamu(), 'luukku 4: vedon haamu jäi ruudulle');
          vaite(uudet('.pala').length === ennenPaloja - 1,
                'luukku 4: raahattu pala ei päätynyt pizzaan');
          tehty = true;
        }
      }
      if (!tehty) {
        palat[0].click();
        var kohde = pizzoja().filter(mahtuu)[0];
        if (kohde) { kohde.querySelector('.pizza__alusta').click(); tehty = true; }
      }
    }
    /* ---- luukku 14: viivat seinassa (P111) ----
       Kolme kierrosta: ylin rivi 10, keskimmainen 17, koko seina 50.
       ⚠️ KAVELIJA VASTAA ENSIN VAARIN kierroksella 1, koska oikea ajo ei
       kay niissa tiloissa, joita P111 kohta 4 vaatii: nappi pois
       kaytosta, palaute ILMAN oikeaa lukua, ja Poksin apu kolmannesta
       vaarasta. Ilman tahta ne olisivat vartioimattomia. */
    else if (sisus.querySelector('.viivat')) {
      viivatMitattu = true;
      var vNapit = function () {
        return Array.prototype.slice.call(
          sisus.querySelectorAll('.viivat__nappi'));
      };
      var vLuku = function (n) {
        return vNapit().filter(function (b) {
          return b.textContent.trim() === String(n);
        })[0];
      };
      var vPalaute = function () {
        var el = sisus.querySelector('.viivat__kupla');
        return el ? (el.textContent || '').trim() : '';
      };
      var vVaihe = nyky.viivatVaihe || 0;
      /* ⚠️ NELJA KIERROSTA, EI KOLMEA (P118, Marko 14.12. klo 7.14):
         «Eiko tuo kolmaskin rivi pitaisi ensin merkita numeromerkilla,
         ennen kuin lasketaan rivien summaa?» Alin rivi (23) sai oman
         kierroksensa, ja koko seina (50) siirtyi neljanneksi.
         📐 Ilman tata paivitysta kavely kaatui: `vLuku(50)` ei loytynyt
         kolmannelta kierrokselta, jolla kysytaan 23:a — «Cannot read
         properties of undefined (reading 'click')», eika itsetesti
         kirjoittanut tulosta lainkaan. */
      var OIKEA = [10, 17, 23, 50];
      var VAARA = [8, 15, 20, 40];
      /* P118 (Codelle): luku tulee rivin viivojen peraan samalle lankulle.
         Mitta on LAUDAN reuna: luku ei saa valua laudan yli puhelimen
         levyisella ruudulla. ⛔ Viivojen peittoa ei voi mitata — ne ovat
         maalattuna seinakuvaan — joten mitataan se, mika on mitattavissa. */
      /* ⚠️ LUOKKA JAA PIILOTETTUUN KERROKSEEN. 📐 Mitattu P120:n jalkeen:
         koko seinan kerros on `display: none` kolmella ensimmaisella
         kierroksella, mutta se SAILYTTAA `--valittu`-luokkansa — joten
         luokkien laskenta antoi kaksi korostettua, vaikka lapsi nakee
         yhden. Nakyvyys on osa mittaa, ei luokka. */
      var vNakyvat = function (luokka) {
        return Array.prototype.slice.call(sisus.querySelectorAll(luokka))
          .filter(function (el) {
            return getComputedStyle(el).display !== 'none';
          }).length;
      };
      var vHimmeatNakyvat = function () {
        return vNakyvat('.viivat__rivi--himmea');
      };
      var vLuvutSisalla = function () {
        var lauta = sisus.querySelector('.viivat__lauta');
        if (!lauta) return true;
        var lr = lauta.getBoundingClientRect();
        return Array.prototype.slice
          .call(sisus.querySelectorAll('.viivat__luku--nakyy'))
          .every(function (el) {
            var r = el.getBoundingClientRect();
            return r.left >= lr.left - 1 && r.right <= lr.right + 1
              && r.top >= lr.top - 1 && r.bottom <= lr.bottom + 1;
          });
      };

      if (vVaihe === 0) {
        vaite(vNapit().length === 3,
              'luukku ' + paiva + ': numeronappeja on ' + vNapit().length
              + ' eika kolme');
        vaite(!!sisus.querySelector('.viivat__seina'),
              'luukku ' + paiva + ': seinakuva puuttuu');
        /* ⚠️ KERROKSIA ON NELJA, MUTTA LAPSI NAKEE KOLME (P118): koko
           seinan kerros on `display: none`, jotta se ei himmenna alinta
           rivia. Siksi mitataan NAKYVAT himmennetyt, ei kaikkia. */
        vaite(vHimmeatNakyvat() === 2,
              'luukku ' + paiva + ': kysytyn rivin lisaksi ei himmenneta '
              + 'kahta muuta (' + vHimmeatNakyvat() + ')');
        vaite(vNakyvat('.viivat__rivi--valittu') === 1,
              'luukku ' + paiva + ': kysyttya rivia ei korosteta ('
              + vNakyvat('.viivat__rivi--valittu') + ')');
        vaite(!vPalaute(),
              'luukku ' + paiva + ': palautetta ennen ensimmaista vastausta');
        nyky.viivatVaihe = 1;
        nyky.viivatVaaria = 0;
        vLuku(VAARA[0]).click();
        tehty = true;
      }
      else if (vVaihe === 1) {
        var vaaraNappi = vLuku(VAARA[0]);
        vaite(!!vaaraNappi && vaaraNappi.disabled,
              'luukku ' + paiva + ': vaara vastaus jai painettavaksi');
        vaite(vPalaute().indexOf('10') < 0,
              'luukku ' + paiva + ': palaute kertoo oikean luvun');
        vaite(!!vPalaute(),
              'luukku ' + paiva + ': vaarasta vastauksesta ei tullut '
              + 'palautetta');
        vaite(!sisus.querySelector('.viivat__luku--nakyy'),
              'luukku ' + paiva + ': luku jai nakyviin vaarasta vastauksesta');
        nyky.viivatVaaria = 1;
        nyky.viivatVaihe = 2;
        vLuku(12).click();
        tehty = true;
      }
      else if (vVaihe === 2) {
        nyky.viivatVaihe = 3;
        /* Kolmas vaara samalla kierroksella: Poksin apu (P111 kohta 4). */
        var jaljella = vNapit().filter(function (b) { return !b.disabled; });
        vaite(jaljella.length === 1,
              'luukku ' + paiva + ': kahden vaaran jalkeen avoimia nappeja '
              + 'on ' + jaljella.length + ' eika yksi');
        nyky.viivatApuEnnen = vPalaute();
        vLuku(OIKEA[0]).click();
        tehty = true;
      }
      else if (vVaihe === 3) {
        vaite(sisus.querySelectorAll('.viivat__luku--nakyy').length === 1,
              'luukku ' + paiva + ': oikea luku ei jaanyt lankun viereen');
        vaite(vNapit().length === 3 && vNapit().every(function (b) {
          return !b.disabled;
        }), 'luukku ' + paiva + ': toinen kierros alkoi lukituilla napeilla');
        nyky.viivatVaihe = 4;
        vLuku(OIKEA[1]).click();
        tehty = true;
      }
      else if (vVaihe === 4) {
        vaite(sisus.querySelectorAll('.viivat__luku--nakyy').length === 2,
              'luukku ' + paiva + ': toisen kierroksen luku ei jaanyt nakyviin');
        /* ⚠️ KOLMAS KIERROS ON YHA RIVI (P118): alin rivi kysytaan ennen
           koko seinaa, joten himmennyksen ON oltava voimassa. */
        vaite(vHimmeatNakyvat() === 2,
              'luukku ' + paiva + ': kolmannella kierroksella (alin rivi) ei '
              + 'himmenneta kahta muuta (' + vHimmeatNakyvat() + ')');
        vaite(vLuvutSisalla(),
              'luukku ' + paiva + ': luku valuu laudan ulkopuolelle');
        nyky.viivatVaihe = 5;
        vLuku(OIKEA[2]).click();
        tehty = true;
      }
      else if (vVaihe === 5) {
        vaite(sisus.querySelectorAll('.viivat__luku--nakyy').length === 3,
              'luukku ' + paiva + ': kolmannen rivin luku ei jaanyt nakyviin');
        /* Nelja: koko seina. Nyt mitaan ei himmenneta. */
        vaite(!sisus.querySelector('.viivat__rivi--himmea'),
              'luukku ' + paiva + ': neljannella kierroksella himmennetaan '
              + 'yha, vaikka kysymys koskee koko seinaa');
        vaite(vNapit().length === 3 && vNapit().every(function (b) {
          return !b.disabled;
        }), 'luukku ' + paiva + ': neljas kierros alkoi lukituilla napeilla');
        /* P120 (koordinaattori 14.12., Marko 7.26): koko seinan kierroksella
           kultainen keha on KAIKKIEN lankkujen ymparilla — se mita lasketaan,
           on kehystetty. */
        vaite(vNakyvat('.viivat__rivi--valittu') === 1,
              'luukku ' + paiva + ': koko seinan kierroksella ei ole kehysta');
        nyky.viivatVaihe = 6;
        vLuku(OIKEA[3]).click();
        tehty = true;
      }
      else if (vVaihe === 6) {
        vaite(sisus.querySelectorAll('.viivat__luku--nakyy').length === 4,
              'luukku ' + paiva + ': koko seinan luku ei jaanyt nakyviin ('
              + sisus.querySelectorAll('.viivat__luku--nakyy').length + '/4)');
        vaite(vLuvutSisalla(),
              'luukku ' + paiva + ': luku valuu laudan ulkopuolelle');
        vaite(!sisus.querySelector('.viivat__nappi'),
              'luukku ' + paiva + ': numeronapit jaivat tehtavan jalkeen');
        nyky.viivatVaihe = 7;
        tehty = false;
      }
    }
    else if (sisus.querySelector('.vuoro:not(.vuoro--tehty) .parit__tornit')) {
      /* Luukku 20: kaksi täytettä, monta pizzaa — pinoissa (Marko 20.12.2026).

         ⚠️ OMA HAARA ENNEN TÄYTEHAAROJA. Täällä on `.tayte`-nappeja
         muttei pohjaa, jolle niitä napautetaan — yleinen toivepizzahaara
         napauttaisi oliivia eikä mikään kaatuisi.
         ⚠️ `:not(.vuoro--tehty)`: pinot jäävät kuittaukseen (P77), joten
         pelkkä `.parit` osuisi vielä kuittauksessakin.
         ⚠️ KAKSI MAALIA: oikea vastaus kysymykseen TAI kaikki 45 pizzaa.
         Kävely vie vuoron vastauksella; kaikkien pizzojen tie ajetaan
         heti alussa omaan, näkymättömään paikkaansa, jotta molemmat tulevat
         mitatuiksi jokaisella kävelyllä. */
      var v20 = sisus.querySelector('.vuoro:not(.vuoro--tehty)');
      var paritLaatikko = v20.querySelector('.parit');
      var pareja = function () { return paritLaatikko.querySelectorAll('.parit__torni .pohja').length; };
      var t20 = Array.prototype.slice.call(v20.querySelectorAll('.taytteet .tayte'));
      var jatka20 = function () {
        return Array.prototype.slice.call(v20.querySelectorAll('.vuoro__apu button')).filter(function (b) {
          return b.textContent.indexOf('Jatka tarinaa') >= 0 && b.offsetParent !== null;
        })[0];
      };
      var pal20 = function () { return v20.querySelector('.palaute'); };
      var syote20 = v20.querySelector('.parit__syote');
      var vastaa20 = v20.querySelector('.parit__vastaa');
      var luvut20 = function (x) {
        return Array.prototype.slice.call((x || v20).querySelectorAll('.parit__luku'))
          .map(function (l) { return l.textContent; }).join(' ');
      };
      var vaihe20 = nyky.paritVaihe || 0;

      if (vaihe20 === 0) {
        paritMitattu = true;
        /* ⚠️ ARVO EI SAA NÄKYÄ (P2): täytteet ovat täällä erilaisia eivätkä
           eriarvoisia. */
        vaite(v20.querySelectorAll('.tayte .tayte__arvo').length === 0,
              'luukku ' + paiva + ': täytteissä näkyy arvo, vaikka tämä ei ole laskuluukku');
        vaite(!jatka20(),
              'luukku ' + paiva + ': «Jatka tarinaa» näkyy ennen yhtäkään paria');
        vaite(pareja() === 0,
              'luukku ' + paiva + ': pareja on ruudulla ennen kuin lapsi teki yhtäkään');
        /* ⛔ Ei pinoa viimeiselle täytteelle (Marko 20.12.: «Pitäiskö tuo
           kala ottaa kokonaan pois hämäämästä…»): se jäisi aina tyhjäksi. */
        vaite(v20.querySelectorAll('.parit__ryhma').length === 5
              && v20.querySelectorAll('.parit__torni').length === t20.length - 1,
              'luukku ' + paiva + ': pinoja ei ole yhtä vähemmän kuin täytteitä viidessä ryhmässä ('
              + v20.querySelectorAll('.parit__torni').length + ' pinoa, '
              + v20.querySelectorAll('.parit__ryhma').length + ' paria)');
        /* ⛔ Marko 20.12.: ei täytteen nimiä pinojen alle eikä parin summaa
           («sen lapsi saa itse oivaltaa»). Pinojen tekstissä on vain lukuja. */
        var tornit20 = v20.querySelector('.parit__tornit').innerText || '';
        vaite(!/[a-zåäö=+]/i.test(tornit20),
              'luukku ' + paiva + ': pinojen alla on muuta kuin lukuja: «'
              + tornit20.replace(/\s+/g, ' ') + '» (Marko 20.12.)');
        vaite(/\b0\b/.test((v20.querySelector('.parit__laskuri') || {}).textContent || ''),
              'luukku ' + paiva + ': kokonaismäärä ei näy alussa nollana');
        vaite(!!syote20 && !!vastaa20 && !!v20.querySelector('.parit__lause'),
              'luukku ' + paiva + ': kysymys «Montako erilaista…» vastauskenttineen puuttuu');
        var viim20 = window.TARINA.taytteet[window.TARINA.taytteet.length - 1].kuva;
        vaite(!Array.prototype.some.call(v20.querySelectorAll('.parit__merkki'), function (x) {
                return (x.getAttribute('src') || '').indexOf(viim20) >= 0;
              }),
              'luukku ' + paiva + ': viimeisellä täytteellä on yhä oma, aina tyhjä pino (Marko 20.12.)');
        /* Yksinäinen pino ei vie parin leveyttä: tila menee pizzoille. */
        var ryh20 = v20.querySelectorAll('.parit__ryhma');
        var lev20 = [ryh20[0].getBoundingClientRect().width,
                     ryh20[ryh20.length - 1].getBoundingClientRect().width];
        vaite(lev20[1] < 0.7 * lev20[0],
              'luukku ' + paiva + ': yksinäinen pino vie parin leveyden ('
              + Math.round(lev20[1]) + ' px vs. ' + Math.round(lev20[0]) + ' px)');
        /* Pinon korkeus on varattu alusta asti: kysymys ei hypi alaspäin. */
        var pr20 = v20.querySelector('.parit__torni').getBoundingClientRect();
        vaite(pr20.height >= 3.5 * pr20.width,
              'luukku ' + paiva + ': pinolle ei ole varattu korkeutta ('
              + Math.round(pr20.width) + ' × ' + Math.round(pr20.height) + ' px)');

        /* KAIKKIEN PIZZOJEN TIE, omassa paikassaan. */
        var o20 = null;
        ((window.TARINA && window.TARINA.luukut) || []).forEach(function (l) {
          ((l && l.osat) || []).forEach(function (x) {
            if (x && (x.tehtava === 'parit' || x.laji === 'parit')) o20 = x;
          });
        });
        vaite(!!o20, 'luukku ' + paiva + ': pari-tehtävän dataa ei löydy tarinasta');
        if (o20) {
          var koe20 = document.createElement('div');
          /* ⚠️ KIINTEÄ JA PIILOSSA: tehtävä vierittää valmiin Jatkan
             näkyviin, ja tavallisessa virrassa se vierittäisi koko sivun. */
          koe20.style.cssText = 'position:fixed;left:0;top:0;width:320px;height:10px;'
            + 'overflow:hidden;opacity:0;pointer-events:none';
          sisus.ownerDocument.body.appendChild(koe20);
          var valmis20 = null;
          window.TEHTAVAT.parit(koe20, o20, { paiva: 'koe' },
                                function (t) { valmis20 = t; },
                                { taytteet: window.TARINA.taytteet });
          var k20 = Array.prototype.slice.call(koe20.querySelectorAll('.taytteet .tayte'));
          for (var i20 = 0; i20 < k20.length; i20++) {
            for (var j20 = i20 + 1; j20 < k20.length; j20++) {
              k20[j20].click();
              k20[i20].click();
            }
          }
          vaite(luvut20(koe20) === '9 1 8 2 7 3 6 4 5',
                'luukku ' + paiva + ': kaikkien 45 pizzan pinot ovat väärin pareittain: ' + luvut20(koe20));
          vaite(((koe20.querySelector('.parit__laskuri') || {}).textContent || '').indexOf('45') >= 0,
                'luukku ' + paiva + ': kokonaismäärä ei näytä 45:tä kaikkien pizzojen jälkeen');
          var kp20 = koe20.querySelector('.palaute');
          vaite(!!kp20 && kp20.classList.contains('palaute--iloinen') && kp20.textContent.indexOf('45') >= 0,
                'luukku ' + paiva + ': kaikkien pizzojen jälkeen ei sanota, että niitä on 45: «'
                + (kp20 || {}).textContent + '»');
          vaite(!koe20.querySelector('.parit__kysymys'),
                'luukku ' + paiva + ': kysymys jäi, vaikka kaikki 45 pizzaa on tehty');
          vaite(k20.every(function (n) { return n.disabled; }),
                'luukku ' + paiva + ': täytteitä voi yhä valita, kun kaikki pizzat on tehty');
          /* 🔴 KEVEYS (Marko 20.12.: «kaatui, kun niitä pizzoja tein tosi
             paljon»): 📐 ennen 32 täytepalaa pizzaa kohden, 1 440 kaikkiaan. */
          var palat20 = koe20.querySelectorAll('.parit__torni .pohja__tayte').length;
          vaite(palat20 <= 45 * 2,
                'luukku ' + paiva + ': pinojen pizzoissa on ' + palat20
                + ' täytekuvaa (enintään 90)');
          /* 🔴 PARIN KUVA EROTTUU PINOSSA (Marko 20.12.: «Sen näkee kyllä,
             että niissä on eri täytteitä, mutta mitä, niin sitä ei erota.»)
             Oliivipinon jokaisesta pizzasta näkyy vain alaosa, ja siinä on
             oltava juuri sen parin kuva — riittävän isona. */
          var oliivit20 = Array.prototype.slice.call(
            koe20.querySelector('.parit__torni').querySelectorAll('.pohja'));
          oliivit20.forEach(function (pz, n) {
            var kuva = pz.querySelectorAll('.pohja__tayte')[1];
            var odotus = window.TARINA.taytteet[n + 1].kuva;
            vaite(!!kuva && (kuva.getAttribute('src') || '').indexOf(odotus) >= 0,
                  'luukku ' + paiva + ': oliivipinon ' + (n + 1) + '. pizzan alaosassa ei ole sen paria ('
                  + odotus + ')');
            if (!kuva) return;
            var kr = kuva.getBoundingClientRect(), pr = pz.getBoundingClientRect();
            vaite(kr.height >= 0.45 * pr.width,
                  'luukku ' + paiva + ': parin kuva on liian pieni erottuakseen ('
                  + kr.height.toFixed(1) + ' px, pizza ' + pr.width.toFixed(1) + ' px)');
            var seur = oliivit20[n + 1];
            if (seur) {
              vaite(kr.top + kr.height / 2 >= seur.getBoundingClientRect().bottom - 0.5,
                    'luukku ' + paiva + ': parin kuva jää pinossa seuraavan pizzan alle ('
                    + (n + 1) + '. pizza)');
            }
          });
          var kj20 = Array.prototype.slice.call(koe20.querySelectorAll('.vuoro__apu button'))
            .filter(function (b) { return b.style.display !== 'none'; })[0];
          if (kj20) kj20.click();
          /* Jatka kesken lentojen: kuittaukseen ei jää piilossa odottavaa
             pizzaa eikä lentävää kopiota. */
          vaite(!koe20.querySelector('.parit__odottaa, .parit__lento'),
                'luukku ' + paiva + ': Jatka kesken lennon jätti pizzan piiloon tai ilmaan');
          vaite(!!kj20 && valmis20 === (o20.vastaukset || {}).tekoKaikki,
                'luukku ' + paiva + ': kaikkien pizzojen jälkeen Jatka ei vie maaliin oikealla kuittauksella ('
                + valmis20 + ')');
          koe20.remove();
        }

        nyky.paritVaihe = 1;
        t20[0].click();
        t20[1].click();
        tehty = true;
      }
      else if (vaihe20 === 1) {
        vaite(pareja() === 1,
              'luukku ' + paiva + ': ensimmäinen pari ei ilmestynyt (' + pareja() + ')');
        vaite(luvut20() === '1 0 0 0 0 0 0 0 0',
              'luukku ' + paiva + ': oliivi–tomaatti ei mennyt oliivipinoon: ' + luvut20());
        vaite(!!jatka20(),
              'luukku ' + paiva + ': «Jatka tarinaa» ei ilmesty ensimmäisen parin jälkeen');
        vaite(/\b1\b/.test(v20.querySelector('.parit__laskuri').textContent),
              'luukku ' + paiva + ': kokonaismäärä ei kasvanut ensimmäisestä pizzasta');
        /* 🔴 ISO PIZZA LENTÄÄ PINOON (Marko 20.12.: «Pizza voisi vaikka
           suurentua ja mennä animaatiolla pinoon ja sitten pienentyä sinne
           kokoon.») Tarkistetaan lennon aikana: iso kopio on ilmassa,
           pysähtyy isona, laskeutuu pinon pizzan kohdalle sen kokoisena,
           ja pinon pizza odottaa piilossa. */
        var rauha20 = !!(window.matchMedia
          && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
        var uusi20 = paritLaatikko.querySelector('.parit__torni .pohja');
        var lento20 = paritLaatikko.querySelector('.parit__lento');
        if (!rauha20) {
          vaite(!!lento20, 'luukku ' + paiva + ': uusi pizza ei lennä pinoon (Marko 20.12.)');
          vaite(!!uusi20 && getComputedStyle(uusi20).visibility === 'hidden',
                'luukku ' + paiva + ': pinon pizza näkyy jo ennen kuin lento laskeutuu');
        }
        if (lento20 && uusi20 && lento20.getAnimations) {
          var an20 = lento20.getAnimations()[0];
          var kf20 = an20 ? an20.effect.getKeyframes() : [];
          var aika20 = an20 ? an20.effect.getComputedTiming().duration : 0;
          vaite(aika20 >= 1200,
                'luukku ' + paiva + ': lento on liian nopea nähdä (' + aika20 + ' ms)');
          vaite(lento20.offsetWidth >= 3 * uusi20.offsetWidth,
                'luukku ' + paiva + ': lentävä pizza ei ole iso (' + lento20.offsetWidth
                + ' px, pinossa ' + uusi20.offsetWidth + ' px)');
          /* Pysähdys isona: sama asento vähintään 0,4 s. */
          var isot20 = kf20.filter(function (k) { return /scale\(1\)/.test(k.transform); });
          var pito20 = isot20.length >= 2
            ? (isot20[isot20.length - 1].computedOffset - isot20[0].computedOffset) * aika20 : 0;
          vaite(pito20 >= 400,
                'luukku ' + paiva + ': iso pizza ei pysähdy näkyviin (' + Math.round(pito20) + ' ms)');
          var m20 = /translate\(([-\d.e]+)px,\s*([-\d.e]+)px\)\s*scale\(([-\d.e]+)\)/
            .exec((kf20[kf20.length - 1] || {}).transform || '');
          var a20 = paritLaatikko.getBoundingClientRect(), p20 = uusi20.getBoundingClientRect();
          vaite(!!m20 && Math.abs(+m20[1] - (p20.left - a20.left)) <= 2
                && Math.abs(+m20[2] - (p20.top - a20.top)) <= 2
                && Math.abs(+m20[3] * lento20.offsetWidth - p20.width) <= 2,
                'luukku ' + paiva + ': lento ei laskeudu pinon pizzan kohdalle ('
                + ((kf20[kf20.length - 1] || {}).transform) + ' vs. '
                + Math.round(p20.left - a20.left) + ',' + Math.round(p20.top - a20.top) + ')');
        }
        nyky.paritVaihe = 15;
        /* 🔴 OMA AJASTIN: lento kestää 1,5 s. */
        setTimeout(function () { toimi(paiva, askel + 1, valmis); }, 1800);
        return;
      }
      else if (vaihe20 === 15) {
        var perilla20 = paritLaatikko.querySelector('.parit__torni .pohja');
        vaite(!paritLaatikko.querySelector('.parit__lento'),
              'luukku ' + paiva + ': lentävä pizza jäi ilmaan');
        vaite(!!perilla20 && getComputedStyle(perilla20).visibility !== 'hidden',
              'luukku ' + paiva + ': pinon pizza ei tullut näkyviin lennon jälkeen');
        nyky.paritVaihe = 2;
        /* Sama pari toisin päin: toisto on havainto, ei virhe. */
        t20[1].click();
        t20[0].click();
        tehty = true;
      }
      else if (vaihe20 === 2) {
        var palP = pal20();
        vaite(pareja() === 1,
              'luukku ' + paiva + ': sama pari kelpasi toiseen kertaan (' + pareja() + ')');
        vaite(palP && palP.textContent.length > 3,
              'luukku ' + paiva + ': jo tehdystä parista ei sanota mitään');
        vaite(!palP || palP.textContent.toLowerCase().indexOf('väärin') < 0,
              'luukku ' + paiva + ': jo tehdystä parista sanotaan «väärin»: '
              + (palP || {}).textContent);
        vaite(!!paritLaatikko.querySelector('.parit__torni .pohja--loytyi'),
              'luukku ' + paiva + ': jo tehty pizza ei näytä, missä se on');
        vaite(!!palP && !!palP.previousElementSibling
              && palP.previousElementSibling.classList.contains('taytteet'),
              'luukku ' + paiva + ': palaute ei ole täytteiden alla, kun lapsi tekee pizzoja');
        nyky.paritVaihe = 3;
        /* Kala ensin: pizza menee silti kinkkupinoon, koska kinkku on
           rivissä ennen kalaa. */
        t20[9].click();
        t20[8].click();
        tehty = true;
      }
      else if (vaihe20 === 3) {
        vaite(pareja() === 2,
              'luukku ' + paiva + ': toinen pari ei ilmestynyt (' + pareja() + ')');
        vaite(luvut20() === '1 1 0 0 0 0 0 0 0',
              'luukku ' + paiva + ': kala–kinkku ei mennyt kinkkupinoon oliivin viereen: ' + luvut20());
        /* Parit vierekkäin: oliivin pinon vieressä on kinkun pino. */
        var r20 = v20.querySelector('.parit__ryhma');
        var kuvat20 = Array.prototype.slice.call(r20.querySelectorAll('.parit__merkki'))
          .map(function (x) { return x.getAttribute('src') || ''; });
        vaite(kuvat20.length === 2
              && kuvat20[0].indexOf(window.TARINA.taytteet[0].kuva) >= 0
              && kuvat20[1].indexOf(window.TARINA.taytteet[8].kuva) >= 0,
              'luukku ' + paiva + ': ensimmäisessä parissa eivät ole oliivi ja kinkku: ' + kuvat20.join(', '));
        /* ⚠️ Vastausta ei näy ennen kuin lapsi selvittää sen. */
        var teksti20 = (v20.innerText || '').toLowerCase();
        vaite(teksti20.indexOf('45') < 0 && teksti20.indexOf('neljäkymmentäviisi') < 0,
              'luukku ' + paiva + ': vuoro kertoo vastauksen ennen kuin lapsi selvitti sen');

        /* Vastaukset, joista yksikään ei sano «väärin». */
        syote20.value = '';
        vastaa20.click();
        var tyhja20 = pal20().textContent;
        syote20.value = '1';
        vastaa20.click();
        var vahan20 = pal20().textContent;
        syote20.value = '40';
        vastaa20.click();
        var toisin20 = pal20().textContent;
        [tyhja20, vahan20, toisin20].forEach(function (x) {
          vaite(x.length > 3 && x.toLowerCase().indexOf('väärin') < 0 && x.indexOf('45') < 0,
                'luukku ' + paiva + ': vastaukseen ei sanota mitään, sanotaan «väärin» tai kerrotaan 45: «' + x + '»');
        });
        vaite(vahan20.indexOf('2') >= 0,
              'luukku ' + paiva + ': liian pieneen lukuun ei kerrota, montako pizzaa lapsi on jo tehnyt: «'
              + vahan20 + '»');
        vaite(tyhja20 !== vahan20 && vahan20 !== toisin20,
              'luukku ' + paiva + ': eri vastauksiin sanotaan sama lause');
        vaite(pal20().previousElementSibling
              && pal20().previousElementSibling.classList.contains('parit__kysymys'),
              'luukku ' + paiva + ': Poksin vastaus ei ole kysymyksen alla');
        vaite(!syote20.disabled && t20.every(function (n) { return !n.disabled; }),
              'luukku ' + paiva + ': väärä luku lukitsi tehtävän');

        /* Oikea vastaus Enterillä. */
        syote20.value = '45';
        syote20.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
        var ok20 = pal20();
        vaite(ok20.classList.contains('palaute--iloinen') && ok20.textContent.indexOf('45') >= 0,
              'luukku ' + paiva + ': oikeaan vastaukseen ei sanota, että pizzoja on 45: «'
              + ok20.textContent + '»');
        vaite(syote20.disabled && vastaa20.disabled && t20.every(function (n) { return n.disabled; }),
              'luukku ' + paiva + ': oikean vastauksen jälkeen tehtävää voi yhä muuttaa');
        vaite(!!jatka20(),
              'luukku ' + paiva + ': oikean vastauksen jälkeen ei ole Jatkaa');
        var ala20 = sisus.ownerDocument.querySelector('.arkki--ruudut .kehysala');
        if (ruudut && ala20 && ala20.getBoundingClientRect().height) {
          var at20 = ala20.getBoundingClientRect().top;
          [['Poksin vastaus', ok20], ['Jatka', jatka20()]].forEach(function (x) {
            var b20 = x[1].getBoundingClientRect();
            vaite(b20.bottom <= at20 + 1 && b20.top >= 0,
                  'luukku ' + paiva + ': ' + x[0] + ' jäi piiloon oikean vastauksen jälkeen ('
                  + Math.round(b20.top) + '–' + Math.round(b20.bottom) + ' px, palkki alkaa '
                  + Math.round(at20) + ' px)');
          });
        }
        /* P134: luukun oma ohjeääni (nauha 101). Ruututilassa soitettu ohje
           jää osion `ohjeNimi`-kenttään, kuten luukussa 15 (P124). */
        if (ruudut && ruudut.osiot && ruudut.osiot.tehtava) {
          vaite(ruudut.osiot.tehtava.ohjeNimi === 'tehtava-' + nro(paiva) + '-1',
                'luukku ' + paiva + ': parien ohjeääni ei soinut ('
                + ruudut.osiot.tehtava.ohjeNimi + ', P134)');
        }
        nyky.paritVaihe = 4;
        tehty = true;
      }
      else {
        var j20 = jatka20();
        vaite(!!j20, 'luukku ' + paiva + ': Jatka katosi ennen kuin sitä painettiin');
        if (j20) j20.click();
        tehty = true;
      }
    }
    else if (sisus.querySelector('.lautanen')) {
      /* ⚠️ LUUKKU 15 ON SEITSEMAN PALAN JAKO (P117 kohta 1), EI ENAA KUUDEN
         YSTAVAN JAKO. Kavelija kay lapi senkin, mita lapsi tekee vaarin —
         epatasaisen jaon — koska se on taman luukun ainoa kieltaytyminen,
         ja siksi ainoa paikka, jossa «vaarin» voisi livahtaa tekstiin.
         Ja se mittaa OIVALLUKSEN: Pahvin lautanen hehkuu vasta kun jako on
         tasan ja yksi pala on YHA poydalla. */
      var lautaset15 = Array.prototype.slice.call(sisus.querySelectorAll('.lautanen'));
      var poydalla15 = function () { return sisus.querySelectorAll('.poyta .kiila').length; };
      var lautasella15 = function (i) {
        return lautaset15[i].querySelectorAll('.kiila').length;
      };
      var polyinen15 = sisus.querySelector('.lautanen--polyinen');
      var pal15 = sisus.querySelector('.palaute');
      var vaihe15 = nyky.lautasVaihe || 0;
      /* Palat pois lautaselta: VALITSE pala, sitten poyta (Marko 15.12.).
         ⛔ Palan napautus ei enaa poista — se valitsee. */
      var poyta15 = sisus.querySelector('.poyta');
      /* 📐 15.12.: 375 px:lla kolme palaa pinoutui allekkain ja venytti
         lautasen soikeaksi (100 x 145). Lautanen on pyorea kaikilla maarilla. */
      var pyorea15 = function (i, hetki) {
        var r = lautaset15[i].getBoundingClientRect();
        vaite(Math.abs(r.height - r.width) <= 2,
              'luukku ' + paiva + ': lautanen venyi soikeaksi ' + hetki + ' ('
              + Math.round(r.width) + ' x ' + Math.round(r.height) + ' px, '
              + lautasella15(i) + ' palaa)');
      };
      var klikkaa15 = function (el) {
        el.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      };
      /* Anna pala poydalta lautaselle: valitse pala, sitten lautanen.
         ⛔ Ei `lautaset15[i].click()` yksin: tyhja lautanen ilman valintaa
         ei tee mitaan (Marko 15.12. — jokainen napautus on yksikasitteinen). */
      var anna15 = function (i) {
        var pk = poyta15.querySelector('.kiila-nappi');
        if (!pk) return;
        klikkaa15(pk);
        klikkaa15(lautaset15[i]);
      };
      var tyhjenna15 = function (i) {
        for (var k = 0; k < 12; k++) {
          var kiila = lautaset15[i].querySelector('.kiila');
          if (!kiila) break;
          klikkaa15(kiila);
          klikkaa15(poyta15);
        }
      };
      var keski15 = function (el) {
        var r = el.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      };
      var osoitin15 = function (el, tyyppi, piste) {
        el.dispatchEvent(new PointerEvent(tyyppi, { bubbles: true, cancelable: true,
          pointerId: 15, pointerType: 'touch', isPrimary: true, button: 0,
          clientX: piste.x, clientY: piste.y }));
      };

      if (vaihe15 === 0) {
        lautasMitattu = true;
        vaite(lautaset15.length === 3,
              'luukku ' + paiva + ': lautasia ei ole kolme (' + lautaset15.length + ')');
        vaite(poydalla15() === 7,
              'luukku ' + paiva + ': p\u00f6yd\u00e4ll\u00e4 ei ole seitsem\u00e4\u00e4 palaa (' + poydalla15() + ')');
        vaite(!!polyinen15,
              'luukku ' + paiva + ': Pahvin p\u00f6lyinen lautanen puuttuu');
        /* ⚠️ Nimet ovat se, mika tekee lautasista ihmisia — nimeton lautanen
           ei voi herattaa kysymysta «kuka muu taalla on». */
        var nimet15 = Array.prototype.slice
          .call(sisus.querySelectorAll('.lautaspaikka__nimi'))
          .map(function (x) { return (x.textContent || '').trim(); });
        vaite(nimet15.length === 3 && nimet15.every(function (x) { return x.length > 1; }),
              'luukku ' + paiva + ': lautasilla ei ole nimi\u00e4 (' + nimet15.join(',') + ')');
        vaite(!polyinen15.classList.contains('lautanen--hehkuu'),
              'luukku ' + paiva + ': Pahvin lautanen hehkuu jo ennen lapsen jakoa');
        /* ⚠️ EI LUKUA: «kuinka monta palaa kummallekin» on lapsen vastaus. */
        var t15 = ((sisus.querySelector('.vuoro:not(.vuoro--tehty)') || {}).innerText || '');
        vaite(!/\d/.test(t15),
              'luukku ' + paiva + ': vuorossa n\u00e4kyy luku, jonka lapsi laskee itse: ' + t15);
        /* Tyhja lautanen ilman valittua palaa ei tee mitaan — se pyytaa
           valitsemaan palan. ⛔ Ei pikatieta: yksi napautus, yksi merkitys. */
        klikkaa15(lautaset15[0]);
        vaite(lautasella15(0) === 0 && poydalla15() === 7,
              'luukku ' + paiva + ': tyhj\u00e4 lautanen otti palan ilman valintaa ('
              + lautasella15(0) + ' / ' + poydalla15() + ')');
        nyky.lautasVaihe = 1;
        anna15(0);
        tehty = true;
      }
      else if (vaihe15 === 1) {
        vaite(lautasella15(0) === 1 && poydalla15() === 6,
              'luukku ' + paiva + ': pala ei siirtynyt lautaselle ('
              + lautasella15(0) + ' / ' + poydalla15() + ')');
        /* ⚠️ T\u00c4M\u00c4 V\u00c4ITE L\u00d6YSI OIKEAN VIAN: kun poisto oli lautasen
           napautus, lautanen ei voinut koskaan saada KAHTA palaa, eli
           teht\u00e4v\u00e4\u00e4 ei voinut ratkaista. */
        anna15(0);
        vaite(lautasella15(0) === 2,
              'luukku ' + paiva + ': lautanen ei voi saada kahta palaa ('
              + lautasella15(0) + ')');
        nyky.lautasVaihe = 2;
        for (var i15 = 0; i15 < 10; i15++) anna15(0);   // tahallaan ep\u00e4tasan
        tehty = true;
      }
      else if (vaihe15 === 2) {
        vaite(poydalla15() === 0 && lautasella15(0) === 7,
              'luukku ' + paiva + ': kaikki palat eiv\u00e4t menneet yhdelle lautaselle ('
              + lautasella15(0) + ' / p\u00f6yd\u00e4ll\u00e4 ' + poydalla15() + ')');
        vaite(!sisus.querySelector('.vuoro--tehty'),
              'luukku ' + paiva + ': vuoro valmistui, vaikka Basso ja Poksi saivat eri m\u00e4\u00e4r\u00e4n');
        vaite(pal15 && pal15.textContent.length > 3,
              'luukku ' + paiva + ': ep\u00e4tasaisesta jaosta ei sanota mit\u00e4\u00e4n');
        vaite(!pal15 || pal15.textContent.toLowerCase().indexOf('v\u00e4\u00e4rin') < 0,
              'luukku ' + paiva + ': ep\u00e4tasaisesta jaosta sanotaan \u00abv\u00e4\u00e4rin\u00bb: '
              + (pal15 || {}).textContent);
        /* 🔴 P76 kohta 1: LAUTANEN EI SAA VENYA SISALLON MUKAAN. Tama on se
           hetki, jolloin yhdella lautasella on KAIKKI palat — eli ainoa
           hetki, jolloin `1fr` (= `minmax(auto, 1fr)`) venyttaisi ruudukon
           kortin yli. 📐 Vanha vaite mittasi kuutta lautasta ja kahtatoista
           palaa; luukun 15 muututtua (P117) se ei enaa laukennut, ja
           mutaatio «lautanen venyy sisallon mukaan» meni koko sarjassa
           lapi. Saanto ei muuttunut — mittauskohta muuttui. */
        pyorea15(0, 'kun kaikki palat ovat yhdell\u00e4 lautasella');
        var rivi15 = sisus.querySelector('.lautaset');
        var kortti15 = sisus.querySelector('.vuoro');
        if (rivi15 && kortti15) {
          var rr15 = rivi15.getBoundingClientRect();
          var kr15 = kortti15.getBoundingClientRect();
          vaite(rr15.right <= kr15.right + 1 && rr15.left >= kr15.left - 1,
                'luukku ' + paiva + ': lautasrivi venyy kortin yli, kun yhdella '
                + 'lautasella on kaikki palat (' + Math.round(rr15.left) + '-'
                + Math.round(rr15.right) + ' vs. kortti ' + Math.round(kr15.left)
                + '-' + Math.round(kr15.right) + ')');
        }
        nyky.lautasVaihe = 3;
        tyhjenna15(0);
        tehty = true;
      }
      else if (vaihe15 === 3) {
        vaite(poydalla15() === 7,
              'luukku ' + paiva + ': palat eiv\u00e4t palanneet p\u00f6yd\u00e4lle (' + poydalla15() + ')');
        /* ---- VALITSE, SITTEN KOHDE (Marko 15.12.2026) ----
           📐 Vanhassa saannossa palan napautus poisti sen, ja 2–3 palaa
           peitti lautasen: kolmatta palaa ei saanut juuri millaan. */
        var poytanappi15 = poyta15.querySelector('.kiila-nappi');
        vaite(!!poytanappi15,
              'luukku ' + paiva + ': p\u00f6yd\u00e4n pala ei ole nappi, jota voi napauttaa (Marko 15.12.)');
        if (poytanappi15) {
          var poytaK15 = poyta15.getBoundingClientRect().height;
          klikkaa15(poytanappi15);
          vaite(sisus.querySelectorAll('.kiila--valittu').length === 1
                && poydalla15() === 7,
                'luukku ' + paiva + ': p\u00f6yd\u00e4n palan napautus ei valinnut palaa '
                + '(valittuja ' + sisus.querySelectorAll('.kiila--valittu').length
                + ', p\u00f6yd\u00e4ll\u00e4 ' + poydalla15() + ')');
          klikkaa15(lautaset15[1]);
          vaite(lautasella15(1) === 1 && poydalla15() === 6
                && !sisus.querySelector('.kiila--valittu'),
                'luukku ' + paiva + ': valittu pala ei siirtynyt napautettuun lautaseen ('
                + lautasella15(1) + ' / ' + poydalla15() + ')');
          /* 📐 15.12.: kun palojen maara putosi rivirajan alle, poyta madaltui
             46 px ja koko nakyma hyppasi kesken jakamisen. Mitataan vasta
             KOLMELLA jaljella, jotta jokainen riviraja on ylitetty (7 ja 6
             palaa mahtuvat kokeen leveyksilla samaan maaraan riveja). */
          for (var m15 = 0; m15 < 3; m15++) anna15(2);
          vaite(poydalla15() === 3
                && Math.abs(poyta15.getBoundingClientRect().height - poytaK15) < 1,
                'luukku ' + paiva + ': p\u00f6yt\u00e4 muutti korkeuttaan palojen l\u00e4hdetty\u00e4 ('
                + Math.round(poytaK15) + ' \u2192 '
                + Math.round(poyta15.getBoundingClientRect().height) + ' px, p\u00f6yd\u00e4ll\u00e4 '
                + poydalla15() + ') \u2014 n\u00e4kym\u00e4 hypp\u00e4\u00e4');
          tyhjenna15(2);
          /* Pala lautasella: napautus VALITSEE, ei poista. */
          klikkaa15(lautaset15[1].querySelector('.kiila'));
          vaite(lautasella15(1) === 1 && !!lautaset15[1].querySelector('.kiila--valittu'),
                'luukku ' + paiva + ': palan napautus lautasella poisti palan tai ei valinnut '
                + 'sit\u00e4 (' + lautasella15(1) + ')');
          klikkaa15(lautaset15[0]);
          vaite(lautasella15(0) === 1 && lautasella15(1) === 0,
                'luukku ' + paiva + ': pala ei siirtynyt lautaselta toiselle ('
                + lautasella15(0) + '/' + lautasella15(1) + ')');
          tyhjenna15(0);
          vaite(poydalla15() === 7,
                'luukku ' + paiva + ': valittu pala ei palannut p\u00f6yd\u00e4lle ('
                + poydalla15() + ')');
          /* ---- VETO: pala p\u00f6yd\u00e4lt\u00e4 Poksin lautaselle ----
             Seuraava vaihe tarkistaa: vedon jalkeinen klikkauksen esto
             vapautuu vasta ajastimella, joten jatko on omassa vaiheessaan. */
          sisus.querySelector('.lautaset').scrollIntoView({ block: 'center' });
          var veto15 = poyta15.querySelector('.kiila-nappi');
          var a15 = keski15(veto15), b15 = keski15(lautaset15[1]);
          osoitin15(veto15, 'pointerdown', a15);
          osoitin15(document, 'pointermove', { x: (a15.x + b15.x) / 2, y: (a15.y + b15.y) / 2 });
          osoitin15(document, 'pointermove', b15);
          osoitin15(document, 'pointerup', b15);
          nyky.lautasVaihe = 31;
          tehty = true;
        }
        else { nyky.lautasVaihe = 31; tehty = true; }
      }
      else if (vaihe15 === 31) {
        vaite(lautasella15(1) === 1 && poydalla15() === 6,
              'luukku ' + paiva + ': vet\u00e4m\u00e4ll\u00e4 pala ei siirtynyt lautaselle ('
              + lautasella15(1) + ' / p\u00f6yd\u00e4ll\u00e4 ' + poydalla15() + ')');
        vaite(!document.querySelector('.kiila--haamu'),
              'luukku ' + paiva + ': vedon haamukuva j\u00e4i ruudulle');
        tyhjenna15(1);
        /* Tasan kummallekin, yksi jaa poydalle — tama on se hetki. */
        nyky.lautasVaihe = 4;
        for (var j15 = 0; j15 < 3; j15++) { anna15(0); anna15(1); }
        tehty = true;
      }
      else if (vaihe15 === 4) {
        pyorea15(0, 'kolmella palalla');
        vaite(lautasella15(0) === 3 && lautasella15(1) === 3 && poydalla15() === 1,
              'luukku ' + paiva + ': tasainen jako ei j\u00e4tt\u00e4nyt yht\u00e4 palaa p\u00f6yd\u00e4lle ('
              + lautasella15(0) + '/' + lautasella15(1) + ', p\u00f6yd\u00e4ll\u00e4 '
              + poydalla15() + ')');
        vaite(!sisus.querySelector('.vuoro--tehty'),
              'luukku ' + paiva + ': vuoro valmistui, vaikka yksi pala on viel\u00e4 p\u00f6yd\u00e4ll\u00e4');
        /* 🔴 OIVALLUKSEN MITTA: kolmas lautanen kutsuu vasta nyt. */
        vaite(polyinen15.classList.contains('lautanen--hehkuu'),
              'luukku ' + paiva + ': Pahvin lautanen ei hehku, vaikka jako on tasan '
              + 'ja yksi pala j\u00e4i p\u00f6yd\u00e4lle');
        nyky.lautasVaihe = 5;
        klikkaa15(poyta15.querySelector(".kiila-nappi") || poyta15);
        klikkaa15(polyinen15);
        tehty = true;
      }
      else {
        vaite(poydalla15() === 0 && lautasella15(2) === 1,
              'luukku ' + paiva + ': viimeinen pala ei menn\u00e4 Pahvin lautaselle ('
              + lautasella15(2) + ' / p\u00f6yd\u00e4ll\u00e4 ' + poydalla15() + ')');
        /* ⛔ EI `.vuoro--tehty`: `lopeta` tuo «Jatka»-napin, ja vuoro
           merkitaan tehdyksi vasta kun lapsi painaa sita. Ensimmainen
           versio vaati `--tehty`a tassa ja huusi oikeasta koodista. */
        vaite(lautaset15.every(function (n) { return n.disabled; }),
              'luukku ' + paiva + ': lautaset jaivat painettaviksi, vaikka '
              + 'jako 3 + 3 + 1 kelpasi');
        vaite(!!sisus.querySelector('.nappi--lopeta'),
              'luukku ' + paiva + ': jako 3 + 3 + 1 ei tuonut lopetusnappia');
        /* P124: luukun oma ohjeaani. Ruututilassa soitettu ohje jaa osion
           `ohjeNimi`-kenttaan (kuten luukussa 10), joten se on mitattavissa.
           ⚠️ VAIN JOS TIEDOSTO ON: `soitaLuukunOhje` kysyy `onkoAani`lta. */
        if (ruudut && ruudut.osiot && ruudut.osiot.tehtava) {
          vaite(ruudut.osiot.tehtava.ohjeNimi === 'tehtava-' + nro(paiva) + '-1',
                'luukku ' + paiva + ': tehtavan ohjeaani ei soinut ('
                + ruudut.osiot.tehtava.ohjeNimi + ', P124)');
        }
        tehty = true;
      }
    }
    else if (sisus.querySelector('.vuoro:not(.vuoro--tehty) .arvopizza')) {
      /* ⚠️ LUUKKU 19 (P132): YHTÄ ARVOKKAAT PIZZAT. Kävelijä tekee sen, mitä
         lapsi tekee matkalla: yrittää ottaa kokkiapinan täytteen pois, menee
         yli viidentoista, ottaa oman täytteensä pois ja tekee pizzat eri
         reittejä (9 + 1 + 5, 2 + 3 + 10, 8 + 1 + 2 + 4). Jokainen summa 15
         kelpaa, joten nämä reitit eivät ole datassa.
         ⚠️ ODOTUKSET ON KIRJOITETTU TÄHÄN (9 | 2 + 3 | 8 + 1), EIKÄ LUETTU
         datasta: sama oppi kuin luukun 18 apinaporukoissa.
         ⚠️ Nimet alkavat `a19`: sydänpizzan haara alla käyttää samassa
         funktiossa nimiä `pal19` ja `vaihe19`. */
      var a19Data = null;
      nyky.luukku.osat.forEach(function (x) { if (x.tehtava === 'arvopizzat') a19Data = x; });
      var a19Pizzat = (a19Data && a19Data.pizzat) || [];
      var a19Kortti = sisus.querySelector('.vuoro:not(.vuoro--tehty)');
      var a19Pizza = a19Kortti.querySelector('.arvopizza');
      var a19Vaihe = nyky.arvoVaihe || 0;
      var a19Nappi = function (arvo) {
        var loyty = null;
        Array.prototype.forEach.call(a19Kortti.querySelectorAll('.tayte10'), function (b) {
          var a = b.querySelector('.tayte10__arvo');
          if (a && a.textContent === String(arvo)) loyty = b;
        });
        return loyty;
      };
      var a19Klik = function (arvo) {
        var n = a19Nappi(arvo);
        vaite(!!n, 'luukku ' + paiva + ': täytettä, jonka arvo on ' + arvo + ', ei ole napeissa');
        if (n) n.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      };
      var a19ArvoTeksti = function () {
        return (a19Kortti.querySelector('.arvopizza__arvo') || {}).textContent || '';
      };
      var a19Luku = function () {
        var m = a19ArvoTeksti().match(/(\d+)\s*$/);
        return m ? parseInt(m[1], 10) : null;
      };
      var a19Palat = function () { return a19Pizza.querySelectorAll('.pohja__tayte').length; };
      var a19Painettu = function (arvo) {
        var n = a19Nappi(arvo);
        return !!n && n.getAttribute('aria-pressed') === 'true';
      };
      var a19Paikat = function () {
        return Array.prototype.slice.call(a19Kortti.querySelectorAll('.arvopaikka'));
      };
      var a19Laskut = function () {
        return Array.prototype.slice.call(a19Kortti.querySelectorAll('.arvopaikka .valmispizza__lasku'))
          .map(function (l) { return l.textContent; }).join(' | ');
      };
      var a19Palaute = function () { return a19Kortti.querySelector('.palaute'); };
      var a19PalTeksti = function () { return (a19Palaute() || {}).textContent || ''; };
      var a19Nimi = function (n) { return 'tehtava-' + nro(paiva) + '-' + n; };
      /* Kierrosääni ilmoitetaan vain, jos tiedosto on (P93 A.2). Siksi
         kävelijä sieppaa teon ajaksi nimet, joita tehtävä kysyy
         `NorsuAani.onko`lta: väärä tai puuttuva kierrosääni näkyy silloinkin,
         kun luukun 19 ääniä ei vielä ole (P132: äänite tulee myöhemmin). */
      var a19Kysytyt = function (teko) {
        var nimet = [], oli = NorsuAani.onko;
        NorsuAani.onko = function (n) { nimet.push(n); return oli.apply(NorsuAani, arguments); };
        try { teko(); }
        finally { NorsuAani.onko = oli; }
        return nimet;
      };
      /* KAKSIPUOLINEN ÄÄNIVÄITE: äänitetty ohje jää «Kuuntele uudelleen»
         -napin ohjeeksi, ja äänittämätöntä nimeä ei ilmoiteta koskaan.
         `nyky.aani19` täytettiin vaiheessa 0 samasta `NorsuAani.onko`sta,
         jota tehtävä kysyy. Ruututilassa, kuten luukuissa 17 ja 18. */
      var a19Aani = function (nimi, hetki) {
        vaite(nimi in (nyky.aani19 || {}),
              'luukku ' + paiva + ': äänen ' + nimi + ' olemassaoloa ei saatu selville');
        if (!(ruudut && ruudut.osiot && ruudut.osiot.tehtava)) return;
        var on = !!(nyky.aani19 || {})[nimi];
        var ilm = ruudut.osiot.tehtava.ohjeNimi;
        vaite(on ? ilm === nimi : ilm !== nimi,
              'luukku ' + paiva + ': ' + hetki + (on ? ' ei soinut (' + ilm + ', odotettiin ' + nimi + ')'
              : ' ilmoitettiin ohjeeksi, vaikka sitä ei ole äänitetty (' + ilm + ', P93 A.2)'));
      };
      var a19Odota = function (seuraava) {
        nyky.arvoVaihe = seuraava;
        /* 🔴 OMA AJASTIN kuten luukuissa 17 ja 18: pito on 1,5 s. */
        setTimeout(function () { toimi(paiva, askel + 1, valmis); }, 1800);
      };

      if (a19Vaihe === 0) {
        arvopizzatMitattu = true;
        var a19Valmiina = a19Pizzat.map(function (p) { return (p.valmiina || []).join(' + '); }).join(' | ');
        vaite(a19Valmiina === '9 | 2 + 3 | 8 + 1' && a19Data.tavoite === 15,
              'luukku ' + paiva + ': kokkiapinan pizzat eivät ole 9, 2 + 3 ja 8 + 1 tai tavoite ei ole 15 ('
              + a19Valmiina + ', ' + (a19Data || {}).tavoite + ', P132)');
        var a19P0 = a19Paikat();
        vaite(a19P0.length === 3 && a19P0.every(function (p) {
                return p.classList.contains('arvopaikka--tyhja'); }),
              'luukku ' + paiva + ': rivissä ei ole kolmea tyhjää paikkaa (' + a19P0.length + ', P132)');
        vaite(a19Kortti.querySelectorAll('.tayte10 .tayte10__arvo').length === 10,
              'luukku ' + paiva + ': täytenappeja arvoineen ei ole kymmentä (P132)');
        vaite(a19Luku() === 9 && a19Palat() === 9 && a19Painettu(9),
              'luukku ' + paiva + ': ensimmäisellä pizzalla ei ole kokkiapinan kinkkua ('
              + a19ArvoTeksti() + ', ' + a19Palat() + ' palaa, P132)');
        vaite(a19Kortti.querySelectorAll('.arvopizza.pohja').length === 1
              && !a19Kortti.querySelector('.arvopizza path, .arvopizza circle, .arvopizzat path, .arvopizzat circle'),
              'luukku ' + paiva + ': pizzassa on koodilla piirrettyä grafiikkaa (P47)');
        var a19Alku = a19PalTeksti();
        /* Kokkiapinan täyte ei lähde: mitään ei tapahdu (P93 C.2:n tapa). */
        a19Klik(9);
        vaite(a19Luku() === 9 && a19Painettu(9) && a19Palat() === 9,
              'luukku ' + paiva + ': kokkiapinan kinkku lähti pizzalta (' + a19ArvoTeksti() + ', P132)');
        /* YLI VIIDENTOISTA: kala (10) veisi 19:ään. Täyte käy pizzalla, arvo
           näyttää ylityksen, pizza heilahtaa — eikä teksti muutu (P132). */
        a19Klik(10);
        vaite(a19Luku() === 19 && a19Palat() === 19,
              'luukku ' + paiva + ': yli vievä täyte ei käynyt pizzalla ('
              + a19ArvoTeksti() + ', ' + a19Palat() + ' palaa, P132)');
        vaite(a19Pizza.classList.contains('arvopizza--yli')
              && a19Nappi(10).classList.contains('tayte10--palaa'),
              'luukku ' + paiva + ': yli vievä täyte ei välähtänyt (P132)');
        vaite(!a19Painettu(10) && !a19Kortti.querySelector('.arvopaikka:not(.arvopaikka--tyhja)'),
              'luukku ' + paiva + ': yli vievä täyte jäi pizzalle tai pizza valmistui (P132)');
        vaite(a19PalTeksti() === a19Alku && !/väärin/i.test(a19PalTeksti()),
              'luukku ' + paiva + ': ylitys muutti palautetta («' + a19PalTeksti()
              + '»): maailma reagoi, teksti ei (P132)');
        /* Äänten olemassaolo samasta lähteestä, josta tehtävä sen kysyy. */
        nyky.aani19 = {};
        ['1', 'kierros-1', 'kierros-2'].forEach(function (n) {
          NorsuAani.onko(a19Nimi(n)).then(function (on) { nyky.aani19[a19Nimi(n)] = !!on; });
        });
        nyky.arvoVaihe = 1;
        /* 🔴 OMA AJASTIN: välähdys kestää 0,7 s, ja täytteen on palattava
           itsestään ennen seuraavaa askelta. */
        setTimeout(function () { toimi(paiva, askel + 1, valmis); }, 1000);
        return;
      }
      else if (a19Vaihe === 1) {
        a19Aani(a19Nimi('1'), 'tehtävän ohjeääni');
        vaite(a19Luku() === 9 && a19Palat() === 9 && !a19Pizza.classList.contains('arvopizza--yli')
              && !a19Nappi(10).classList.contains('tayte10--palaa'),
              'luukku ' + paiva + ': yli vievä täyte ei palannut nappiinsa ('
              + a19ArvoTeksti() + ', ' + a19Palat() + ' palaa, P132)');
        /* Lisäys ja poisto samalla napautuksella. */
        a19Klik(1);
        vaite(a19Luku() === 10 && a19Painettu(1)
              && !a19Kortti.querySelector('.arvopaikka:not(.arvopaikka--tyhja)'),
              'luukku ' + paiva + ': oliivi ei lisännyt arvoa, tai pizza valmistui kesken ('
              + a19ArvoTeksti() + ')');
        vaite(a19PalTeksti().length > 3 && !/väärin/i.test(a19PalTeksti()),
              'luukku ' + paiva + ': kesken jäänyt pizza ei sano mitään tai sanoo «väärin» ('
              + a19PalTeksti() + ')');
        a19Klik(1);
        vaite(a19Luku() === 9 && !a19Painettu(1),
              'luukku ' + paiva + ': uusi napautus ei ottanut oliivia pois (' + a19ArvoTeksti() + ')');
        a19Klik(1);
        var a19K1 = a19Kysytyt(function () { a19Klik(5); });
        vaite(a19Laskut() === '9 + 1 + 5 = 15',
              'luukku ' + paiva + ': ensimmäinen pizza ei asettunut riviin laskuineen ('
              + a19Laskut() + ', P132)');
        vaite(a19Paikat()[0].querySelectorAll('.pohja__tayte').length === 15,
              'luukku ' + paiva + ': valmiissa pizzassa ei ole viittätoista palaa ('
              + a19Paikat()[0].querySelectorAll('.pohja__tayte').length + ')');
        vaite(a19Pizzat[1] && a19PalTeksti() === a19Pizzat[1].teksti
              && a19Palaute().classList.contains('palaute--ohje'),
              'luukku ' + paiva + ': seuraavaa pizzaa ei kerrottu ohjeena (' + a19PalTeksti() + ', P132)');
        vaite(a19K1.indexOf(a19Nimi('kierros-1')) >= 0,
              'luukku ' + paiva + ': ensimmäisen pizzan jälkeen ei kysytty kierrosääntä ('
              + a19K1.join(',') + ', P132)');
        vaite(!!a19Kortti.querySelector('.arvopizzat.sailyta'),
              'luukku ' + paiva + ': valmiiden pizzojen rivi ei jää kuittaukseen (P77)');
        /* Pidon aikana kosketus odottaa. */
        a19Klik(2);
        vaite(a19Luku() === 15 && !a19Painettu(2),
              'luukku ' + paiva + ': täyte meni pizzalle pizzan vaihdon aikana (' + a19ArvoTeksti() + ')');
        a19Odota(2);
        return;
      }
      else if (a19Vaihe === 2) {
        a19Aani(a19Nimi('kierros-1'), 'ensimmäisen pizzan kierrosääni');
        vaite(a19Luku() === 5 && a19Painettu(2) && a19Painettu(3) && !a19Painettu(1)
              && !a19Painettu(5) && !a19Painettu(9) && a19Palat() === 5,
              'luukku ' + paiva + ': toisella pizzalla ei ole tomaattia ja ananasta, tai edellisen '
              + 'täytteitä jäi valituiksi (' + a19ArvoTeksti() + ', ' + a19Palat() + ' palaa, P132)');
        vaite(a19Laskut() === '9 + 1 + 5 = 15',
              'luukku ' + paiva + ': ensimmäinen pizza katosi rivistä (' + a19Laskut() + ', P77)');
        a19Klik(2);
        vaite(a19Luku() === 5 && a19Painettu(2),
              'luukku ' + paiva + ': kokkiapinan tomaatti lähti pizzalta (' + a19ArvoTeksti() + ')');
        var a19K2 = a19Kysytyt(function () { a19Klik(10); });
        vaite(a19Laskut() === '9 + 1 + 5 = 15 | 2 + 3 + 10 = 15',
              'luukku ' + paiva + ': toinen pizza ei asettunut riviin (' + a19Laskut() + ', P132)');
        vaite(a19Pizzat[2] && a19PalTeksti() === a19Pizzat[2].teksti
              && a19Palaute().classList.contains('palaute--ohje'),
              'luukku ' + paiva + ': viimeistä pizzaa ei kerrottu ohjeena (' + a19PalTeksti() + ', P132)');
        vaite(a19K2.indexOf(a19Nimi('kierros-2')) >= 0,
              'luukku ' + paiva + ': toisen pizzan jälkeen ei kysytty kierrosääntä ('
              + a19K2.join(',') + ', P132)');
        a19Odota(3);
        return;
      }
      else if (a19Vaihe === 3) {
        a19Aani(a19Nimi('kierros-2'), 'toisen pizzan kierrosääni');
        vaite(a19Luku() === 9 && a19Painettu(8) && a19Painettu(1) && !a19Painettu(10),
              'luukku ' + paiva + ': kolmannella pizzalla ei ole herkkusientä ja oliivia ('
              + a19ArvoTeksti() + ', P132)');
        a19Klik(2);
        a19Klik(4);
        vaite(a19Laskut() === '9 + 1 + 5 = 15 | 2 + 3 + 10 = 15 | 8 + 1 + 2 + 4 = 15',
              'luukku ' + paiva + ': kolmas pizza ei asettunut riviin (' + a19Laskut() + ', P132)');
        /* RINNAKKAIN: kolme pizzaa samalla rivillä ja kortin sisällä myös
           puhelimella (P76, sama kuin luukun 18 lautaset). */
        /* ⚠️ SAAPUMISANIMAATIO POIS MITTAUKSEN AJAKSI (sama kuin luukun 17
           häivytyksessä). 📐 Mitattu 18.12.: kokeen selaimessa animaatio ei
           etene, ja juuri tullut kolmas pizza mitattiin `scale(.4)`:nä 28 px
           muita alempana. Mitataan asettelua, ei animaation hetkeä. */
        var a19Kr = a19Kortti.getBoundingClientRect();
        var a19Rivi = a19Paikat().map(function (p) {
          var s = p.style.animation;
          p.style.animation = 'none';
          var r = p.getBoundingClientRect();
          p.style.animation = s;
          return r;
        });
        vaite(a19Rivi.length === 3 && Math.round(a19Rivi[0].top) === Math.round(a19Rivi[1].top)
              && Math.round(a19Rivi[1].top) === Math.round(a19Rivi[2].top),
              'luukku ' + paiva + ': valmiit pizzat eivät ole samalla rivillä ('
              + a19Rivi.map(function (r) { return Math.round(r.top); }).join(', ') + ', P132)');
        vaite(a19Rivi.every(function (r) { return r.left >= a19Kr.left - 1 && r.right <= a19Kr.right + 1; }),
              'luukku ' + paiva + ': valmiiden pizzojen rivi ei mahdu korttiin (P76)');
        vaite(!a19Kortti.querySelector('.tayte10'),
              'luukku ' + paiva + ': täytenapit jäivät näkyviin valmiin työn jälkeen');
        vaite(!!a19Kortti.querySelector('.nappi--lopeta'),
              'luukku ' + paiva + ': kolmas pizza ei tuonut lopetusnappia');
        nyky.arvoVaihe = 4;
        tehty = true;
      }
      else { tehty = true; }
    }
    else if (sisus.querySelector('.vuoro:not(.vuoro--tehty) .lampo__mittari')) {
      /* P135: luukun 21 lämpömittari. Kävelijä tekee sen, minkä lapsi tekee
         matkalla: siirtää ensin väärään suuntaan (kolme ylös, kun pakkanen
         lisääntyy), kokeilee asteikon päät, raahaa viivaa ja tekee kortit.
         ⚠️ ODOTUKSET ON KIRJOITETTU TÄHÄN (0 → −3 → −2 → −6 → −4 → −10)
         EIKÄ LUETTU datasta: sama oppi kuin luukkujen 18 ja 19 haaroissa.
         ⚠️ Nimet alkavat `l21`: hyllyjen haara käyttää nimiä `…21`. */
      var l21Data = null;
      nyky.luukku.osat.forEach(function (x) { if (x.tehtava === 'lampomittari') l21Data = x; });
      var l21Kortit = (l21Data && l21Data.kortit) || [];
      var l21Kortti = sisus.querySelector('.vuoro:not(.vuoro--tehty)');
      var l21Mittari = l21Kortti.querySelector('.lampo__mittari');
      var l21Vaihe = nyky.lampoVaihe || 0;
      var l21Lukema = function () {
        var v = l21Mittari.getAttribute('aria-valuenow');
        return v === null ? null : parseInt(v, 10);
      };
      var l21Ylos = function () { return l21Kortti.querySelector('.lampo__nuoli--ylos'); };
      var l21Alas = function () { return l21Kortti.querySelector('.lampo__nuoli--alas'); };
      var l21Valmis = function () { return l21Kortti.querySelector('.lampo__valmis'); };
      var l21Klik = function (n, kertaa) {
        vaite(!!n, 'luukku ' + paiva + ': mittarin ohjainta ei ole');
        for (var i = 0; n && i < (kertaa || 1); i++) {
          n.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        }
      };
      var l21Teksti = function () {
        return (l21Kortti.querySelector('.lampo__kortti') || {}).textContent || '';
      };
      var l21Pal = function () { return (l21Kortti.querySelector('.palaute') || {}).textContent || ''; };
      var l21Nimi = function (n) { return 'tehtava-' + nro(paiva) + '-' + n; };
      var l21Luku = function (v) { return v < 0 ? '\u2212' + (-v) : String(v); };
      /* Asteikon luvun keskikohta ja viivan yläpää ruudulla. ⚠️ SIIRTYMÄ
         POIS MITTAUKSEN AJAKSI (sama kuin luukun 19 saapuvat pizzat):
         mitataan viivan paikkaa, ei siirtymän hetkeä. */
      var l21LukuY = function (v) {
        var l = l21Mittari.querySelector('.lampo__luku[data-lukema="' + v + '"]');
        if (!l) return null;
        var r = l.getBoundingClientRect();
        return r.top + r.height / 2;
      };
      var l21ViivaY = function () {
        var p = l21Mittari.querySelector('.lampo__punainen');
        if (!p) return null;
        var s = p.style.transition;
        p.style.transition = 'none';
        var y = p.getBoundingClientRect().top;
        p.style.transition = s;
        return y;
      };
      /* Viiva osuu asteikkoon: kalibrointi kuvaan näkyy tästä (P135). */
      var l21Kohdalla = function (v, hetki) {
        var a = l21LukuY(v), b = l21ViivaY();
        vaite(l21Lukema() === v && a !== null && b !== null && Math.abs(a - b) <= 2,
              'luukku ' + paiva + ': ' + hetki + ': lukema ei ole ' + v + ' tai viiva ei ole luvun '
              + l21Luku(v) + ' kohdalla (lukema ' + l21Lukema() + ', luku ' + Math.round(a)
              + ' px, viiva ' + Math.round(b) + ' px, P135)');
      };
      /* LÄHTÖKOHTA JA MATKA (Marko 20.12.: «tietäisi mistä lähdettiin
         liikkeelle. Nyt se pitää muistaa tai sitten ottaa uusiksi.»)
         Merkki kortin alkulukeman kohdalla, pala jokaista siirrettyä
         astetta kohden, kärki nykyisen lukeman kohdalla, alas sininen ja
         ylös oranssi. */
      var l21Matka = function (alku, nyt, hetki) {
        var m = l21Mittari.querySelector('.lampo__lahto');
        var my = m ? m.getBoundingClientRect() : null;
        var ay = l21LukuY(alku);
        vaite(!!my && my.height > 0 && ay !== null && Math.abs(my.top + my.height / 2 - ay) <= 2,
              'luukku ' + paiva + ': ' + hetki + ': lähtömerkki ei ole lukeman ' + l21Luku(alku)
              + ' kohdalla (Marko 20.12.)');
        var palat = l21Mittari.querySelectorAll('.lampo__askel');
        vaite(palat.length === Math.abs(nyt - alku),
              'luukku ' + paiva + ': ' + hetki + ': matkassa on ' + palat.length + ' palaa, odotettiin '
              + Math.abs(nyt - alku) + ' (' + l21Luku(alku) + ' → ' + l21Luku(nyt) + ')');
        if (!palat.length || palat.length !== Math.abs(nyt - alku)) return;
        var matka = l21Mittari.querySelector('.lampo__matka');
        var alas = nyt < alku;
        var rgb = (getComputedStyle(matka).color.match(/\d+/g) || []).map(Number);
        vaite(matka.classList.contains(alas ? 'lampo__matka--alas' : 'lampo__matka--ylos')
              && rgb.length >= 3 && (alas ? rgb[2] > rgb[0] + 60 : rgb[0] > rgb[2] + 60),
              'luukku ' + paiva + ': ' + hetki + ': matka ei näytä suuntaa ' + (alas ? 'alas (sininen)' : 'ylös (oranssi)')
              + ' (' + matka.className + ', ' + getComputedStyle(matka).color + ')');
        var karki = l21Mittari.querySelectorAll('.lampo__askel--karki');
        var kr = karki.length ? karki[0].getBoundingClientRect() : null;
        var ny = l21LukuY(nyt);
        vaite(karki.length === 1 && karki[0] === palat[palat.length - 1] && kr
              && Math.abs((alas ? kr.bottom : kr.top) - ny) <= 3,
              'luukku ' + paiva + ': ' + hetki + ': matkan kärki ei ole lukeman ' + l21Luku(nyt) + ' kohdalla');
        var aste = Math.abs(l21LukuY(5) - l21LukuY(-10)) / 15;
        var huono = Array.prototype.filter.call(palat, function (p) {
          var h = p.getBoundingClientRect().height;
          return h < 0.6 * aste || h > aste;
        });
        vaite(!huono.length,
              'luukku ' + paiva + ': ' + hetki + ': matkan pala ei ole yhden asteen korkuinen');
      };
      /* Raahaus sormella: osoitin asteikon luvun kohdalle. */
      var l21Veda = function (tyyppi, v) {
        var r = l21Mittari.getBoundingClientRect();
        var ev = null;
        try {
          ev = new PointerEvent(tyyppi, { bubbles: true, cancelable: true, pointerId: 7,
            pointerType: 'touch', isPrimary: true, clientX: r.left + r.width / 2,
            clientY: l21LukuY(v) });
        } catch (x) { ev = null; }
        vaite(!!ev, 'luukku ' + paiva + ': osoitintapahtumaa ei voi luoda (' + tyyppi + ')');
        if (ev) l21Mittari.dispatchEvent(ev);
      };
      /* Poksin repliikki on `soitaSanat`in jono eikä ohje (ks. tehtavat.js),
         joten se mitataan sieppaamalla jono teon ajaksi, kuten luukussa 18. */
      var l21Jono = function (teko) {
        var nimet = [], aOli = tila.aani, jOli = NorsuAani.jono;
        tila.aani = true;
        NorsuAani.jono = function (ns) { nimet = nimet.concat(ns || []); return Promise.resolve(true); };
        try { teko(); }
        finally { NorsuAani.jono = jOli; tila.aani = aOli; }
        return nimet;
      };
      /* KAKSIPUOLINEN ÄÄNIVÄITE kuten luukussa 19: äänitetty kortti jää
         «Kuuntele uudelleen» -napin ohjeeksi, ja äänittämätöntä nimeä ei
         ilmoiteta koskaan. Ruututilassa, jossa ohje jää osioon. */
      var l21Aani = function (nimi, hetki) {
        vaite(nimi in (nyky.aani21 || {}),
              'luukku ' + paiva + ': äänen ' + nimi + ' olemassaoloa ei saatu selville');
        if (!(ruudut && ruudut.osiot && ruudut.osiot.tehtava)) return;
        var on = !!(nyky.aani21 || {})[nimi];
        var ilm = ruudut.osiot.tehtava.ohjeNimi;
        vaite(on ? ilm === nimi : ilm !== nimi,
              'luukku ' + paiva + ': ' + hetki + (on ? ' ei soinut (' + ilm + ', odotettiin ' + nimi + ')'
              : ' ilmoitettiin ohjeeksi, vaikka sitä ei ole äänitetty (' + ilm + ', P93 A.2)'));
      };
      /* Uusi kortti: teksti datasta, viiva yhä edellisessä oikeassa
         lukemassa, ohjaimet auki ja kortin ääni ohjeena. */
      var l21Uusi = function (i, edellinen) {
        l21Aani(l21Nimi('k' + (i + 1)), (i + 1) + '. kortin ääni');
        vaite(l21Kortit[i] && l21Teksti() === l21Kortit[i].teksti,
              'luukku ' + paiva + ': ' + (i + 1) + '. kortti ei tullut esiin («' + l21Teksti() + '», P135)');
        l21Lauseet(i);
        l21Matka(edellinen, edellinen, (i + 1) + '. kortin alussa');
        vaite(l21Lukema() === edellinen && !l21Mittari.classList.contains('lampo__mittari--oikein')
              && l21Ylos() && !l21Ylos().disabled && !l21Valmis().disabled,
              'luukku ' + paiva + ': ' + (i + 1) + '. kortti ei alkanut edellisestä lukemasta '
              + l21Luku(edellinen) + ' tai ohjaimet ovat kiinni (lukema ' + l21Lukema() + ')');
        vaite(!/väärin/i.test(l21Pal()),
              'luukku ' + paiva + ': uusi kortti sanoo «väärin»: ' + l21Pal());
      };
      /* MUUTOSLAUSE OMALLA RIVILLÄÄN (Marko 20.12.: «se lisää-huuto
         sekoittuu sen lämmön tai pakkasen lisäämiseen»): viimeinen lause
         lihavana tarinalauseen alla, ja vain siinä on muutos. */
      var l21Paino = function (x) { return parseInt(getComputedStyle(x).fontWeight, 10) || 400; };
      var l21Lauseet = function (i) {
        var tar = l21Kortti.querySelector('.lampo__kortti .lampo__tarina');
        var muu = l21Kortti.querySelector('.lampo__kortti .lampo__muutos');
        vaite(!!tar && !!muu && /(lisääntyy|vähenee)/.test(muu.textContent)
              && !/(lisääntyy|vähenee)/.test(tar.textContent)
              && muu.getBoundingClientRect().top >= tar.getBoundingClientRect().bottom - 1
              && l21Paino(muu) >= 700 && l21Paino(muu) > l21Paino(tar),
              'luukku ' + paiva + ': ' + (i + 1) + '. kortin muutoslause ei ole lihavana omalla rivillään'
              + ' tarinalauseen alla (Marko 20.12.)');
      };
      /* Oikea lukema: kortti ja viiva hehkuvat, ohjaimet odottavat pidon. */
      var l21Oikein = function (v) {
        l21Klik(l21Valmis());
        vaite(l21Mittari.classList.contains('lampo__mittari--oikein')
              && !!l21Kortti.querySelector('.lampo__kortti--tehty') && l21Lukema() === v,
              'luukku ' + paiva + ': oikea lukema ' + l21Luku(v) + ' ei kelvannut (lukema '
              + l21Lukema() + ', palaute «' + l21Pal() + '», P135)');
        vaite(!/väärin|oikein/i.test(l21Pal()),
              'luukku ' + paiva + ': oikea lukema arvioidaan sanoin: ' + l21Pal());
      };
      var l21Odota = function (seuraava) {
        nyky.lampoVaihe = seuraava;
        /* 🔴 OMA AJASTIN kuten luukuissa 17–19: pito on 1,5 s. */
        setTimeout(function () { toimi(paiva, askel + 1, valmis); }, 1800);
      };

      if (l21Vaihe === 0) {
        lampoMitattu = true;
        var l21Odotus = l21Kortit.map(function (k) { return k.lukema; }).join(' | ');
        vaite(l21Data && l21Odotus === '-3 | -2 | -6 | -4 | -10' && l21Data.alku === 0
              && l21Data.ylin === 5 && l21Data.alin === -10,
              'luukku ' + paiva + ': lukemat eivät ole 0 → −3 → −2 → −6 → −4 → −10 tai asteikko '
              + 'ei ole +5 … −10 (' + l21Odotus + ', P135)');
        /* SUUNTA TULEE SANOISTA (P135): kortissa ei nuolia eikä merkkejä. */
        var l21Merkit = l21Kortit.filter(function (k) {
          return /[+\u2212\u2191\u2193\u2190\u2192]|-\s*\d/.test(k.teksti || '');
        });
        vaite(!l21Merkit.length,
              'luukku ' + paiva + ': kortissa on nuoli tai merkki («'
              + l21Merkit.map(function (k) { return k.teksti; }).join(' | ') + '», P135)');
        var l21Odotetut = [];
        for (var l21v = 5; l21v >= -10; l21v--) l21Odotetut.push(l21Luku(l21v));
        var l21Luvut = Array.prototype.map.call(l21Mittari.querySelectorAll('.lampo__luku'),
          function (l) { return l.textContent; });
        vaite(l21Luvut.join(' ') === l21Odotetut.join(' '),
              'luukku ' + paiva + ': asteikon luvut eivät ole 5 … −10 (' + l21Luvut.join(' ') + ', P135)');
        var l21Kuva = l21Mittari.querySelector('img.lampo__kuva');
        vaite(!!l21Kuva && /luukku-21-mittari\.webp/.test(l21Kuva.getAttribute('src') || '')
              && !l21Mittari.querySelector('svg, canvas'),
              'luukku ' + paiva + ': mittari ei ole Markon kuva tai siinä on piirrettyä grafiikkaa (P47, P135)');
        vaite(l21Teksti() === (l21Kortit[0] || {}).teksti,
              'luukku ' + paiva + ': ensimmäinen kortti ei ole esillä («' + l21Teksti() + '»)');
        l21Lauseet(0);
        l21Kohdalla(0, 'alussa');
        l21Matka(0, 0, 'alussa');
        /* NAPPI ON «JATKA» (Marko 20.12.: «Ehkä "valmis" on väärä sana
           tarkastusnapille. Olisiko "Jatka" parempi?»). */
        vaite(l21Valmis().textContent.trim() === 'Jatka',
              'luukku ' + paiva + ': tarkistusnappi on «' + l21Valmis().textContent.trim()
              + '» eikä «Jatka» (Marko 20.12.)');
        /* RINNAKKAIN JA KORTIN SISÄLLÄ myös puhelimella (P90 A.2, P76):
           nuoli on mittarin vieressä, ei sen alla. */
        var l21Kr = l21Kortti.getBoundingClientRect();
        var l21Mr = l21Mittari.getBoundingClientRect();
        var l21Yr = l21Ylos().getBoundingClientRect();
        var l21Vr = l21Valmis().getBoundingClientRect();
        vaite(l21Mr.left >= l21Kr.left - 1 && l21Vr.right <= l21Kr.right + 1
              && l21Yr.left >= l21Mr.right && l21Yr.top < l21Mr.bottom && l21Vr.top < l21Mr.bottom,
              'luukku ' + paiva + ': mittari ja ohjaimet eivät ole rinnakkain kortin sisällä (P90 A.2, P76)');
        /* PALAUTE MITTARIN VIERESSÄ, EI SEN ALLA (📐 390 × 664: alla Poksin
           repliikki ja «Kuuntele uudelleen» jäivät näkymän alapuolelle). */
        var l21Pr = (l21Kortti.querySelector('.palaute') || l21Kortti).getBoundingClientRect();
        vaite(l21Pr.top < l21Mr.bottom && l21Pr.left >= l21Mr.right,
              'luukku ' + paiva + ': palaute on mittarin alla eikä sen vieressä ('
              + Math.round(l21Pr.top) + ' px, mittari päättyy ' + Math.round(l21Mr.bottom) + ' px)');
        [l21Ylos(), l21Alas(), l21Valmis()].forEach(function (n) {
          var r = n.getBoundingClientRect();
          vaite(r.width >= 44 && r.height >= 44,
                'luukku ' + paiva + ': mittarin nappi on ' + Math.round(r.width) + ' x '
                + Math.round(r.height) + ' px, alle 44 px');
        });
        vaite(!l21Kortti.querySelector('.nappi--lopeta'),
              'luukku ' + paiva + ': lopetusnappi näkyy ennen ensimmäistäkään korttia');
        /* VÄÄRÄ SUUNTA: «Pakkanen lisääntyy 3 astetta», ja viiva nousee. */
        l21Klik(l21Ylos(), 3);
        l21Kohdalla(3, 'kolme nuolta ylös');
        l21Matka(0, 3, 'kolme nuolta ylös');
        var l21J = l21Jono(function () { l21Klik(l21Valmis()); });
        l21Matka(0, 0, 'väärän lukeman jälkeen');
        vaite(l21Lukema() === 0 && l21Teksti() === (l21Kortit[0] || {}).teksti
              && !l21Kortti.querySelector('.lampo__kortti--tehty'),
              'luukku ' + paiva + ': väärä lukema ei palannut edelliseen oikeaan (lukema '
              + l21Lukema() + ', P135)');
        vaite(l21Pal() === ((l21Data || {}).vastaukset || {}).vaara && !/väärin/i.test(l21Pal()),
              'luukku ' + paiva + ': väärästä lukemasta ei kuulu Poksin repliikkiä («' + l21Pal() + '», P135)');
        vaite(l21Mittari.classList.contains('lampo__mittari--torju'),
              'luukku ' + paiva + ': mittari ei heilahtanut väärästä lukemasta (P91 kohta 5)');
        vaite(l21J.indexOf(l21Nimi('vaara')) >= 0,
              'luukku ' + paiva + ': Poksin repliikin ääntä ei soitettu (' + l21J.join(',') + ', P135)');
        /* ASTEIKON PÄÄT: viiva pysähtyy, ja nuoli menee kiinni. */
        l21Klik(l21Ylos(), 8);
        vaite(l21Lukema() === 5 && l21Ylos().disabled && !l21Alas().disabled,
              'luukku ' + paiva + ': viiva ei pysähtynyt +5:een (lukema ' + l21Lukema() + ')');
        l21Klik(l21Alas(), 20);
        vaite(l21Lukema() === -10 && l21Alas().disabled && !l21Ylos().disabled,
              'luukku ' + paiva + ': viiva ei pysähtynyt −10:een (lukema ' + l21Lukema() + ')');
        l21Matka(0, -10, 'asteikon alapäässä');
        /* RAAHAUS (P135): sormi luvun −5 kohdalle ja siitä −3:een. */
        l21Veda('pointerdown', -5);
        vaite(l21Lukema() === -5,
              'luukku ' + paiva + ': kosketus mittarissa ei siirtänyt viivaa (lukema ' + l21Lukema() + ')');
        l21Veda('pointermove', -3);
        l21Veda('pointerup', -3);
        l21Kohdalla(-3, 'raahauksen jälkeen');
        l21Matka(0, -3, 'raahauksen jälkeen');
        vaite(!l21Mittari.classList.contains('lampo__mittari--veto'),
              'luukku ' + paiva + ': raahaus jäi päälle sormen noustua');
        /* Äänten olemassaolo samasta lähteestä, josta tehtävä sen kysyy. */
        nyky.aani21 = {};
        ['1', 'k1', 'k2', 'k3', 'k4', 'k5', 'vaara'].forEach(function (n) {
          NorsuAani.onko(l21Nimi(n)).then(function (on) { nyky.aani21[l21Nimi(n)] = !!on; });
        });
        nyky.lampoVaihe = 1;
        /* 🔴 OMA AJASTIN: heilahdus ja viivan siirtymä ovat ohi. */
        setTimeout(function () { toimi(paiva, askel + 1, valmis); }, 700);
        return;
      }
      else if (l21Vaihe === 1) {
        /* Kortti on ohje myös ohjeäänen jälkeen (ketju), ja väärän lukeman
           repliikki ei vienyt sitä napilta. ⚠️ `tehtava-21-1`:tä ei mitata
           tässä: äänitettynä se soi ENSIN ja kortti korvaa sen, joten
           lopputila on sama äänitettynä ja äänittämättä. */
        l21Aani(l21Nimi('k1'), 'ensimmäisen kortin ääni');
        l21Oikein(-3);
        vaite(!/\S/.test(l21Pal()),
              'luukku ' + paiva + ': Poksin repliikki jäi oikean lukeman jälkeen («' + l21Pal() + '»)');
        /* Pidon aikana kosketus odottaa. */
        l21Klik(l21Ylos());
        l21Veda('pointerdown', 0);
        l21Veda('pointerup', 0);
        vaite(l21Lukema() === -3 && l21Ylos().disabled,
              'luukku ' + paiva + ': viiva liikkui kortin vaihdon aikana (lukema ' + l21Lukema() + ')');
        vaite(!l21Kortti.querySelector('.nappi--lopeta'),
              'luukku ' + paiva + ': ensimmäinen kortti toi lopetusnapin');
        l21Odota(2);
        return;
      }
      else if (l21Vaihe === 2) {
        l21Uusi(1, -3);
        l21Klik(l21Ylos());
        l21Oikein(-2);
        l21Odota(3);
        return;
      }
      else if (l21Vaihe === 3) {
        l21Uusi(2, -2);
        l21Klik(l21Alas(), 4);
        l21Oikein(-6);
        l21Odota(4);
        return;
      }
      else if (l21Vaihe === 4) {
        l21Uusi(3, -6);
        /* Toinen väärä suunta: «Pakkanen vähenee 2 astetta», ja viiva laskee. */
        l21Klik(l21Alas(), 2);
        var l21J4 = l21Jono(function () { l21Klik(l21Valmis()); });
        vaite(l21Lukema() === -6 && l21J4.indexOf(l21Nimi('vaara')) >= 0,
              'luukku ' + paiva + ': toinen väärä lukema ei palannut −6:een tai Poksi ei puhunut (lukema '
              + l21Lukema() + ', P135)');
        nyky.lampoVaihe = 45;
        /* 🔴 OMA AJASTIN: repliikki vieritetään näkyviin pehmeästi. */
        setTimeout(function () { toimi(paiva, askel + 1, valmis); }, 900);
        return;
      }
      else if (l21Vaihe === 45) {
        /* PITKÄN KORTIN (4) REPLIIKKI NÄKYY KOKONAAN myös 360 × 640:ssa.
           ⚠️ Ruututilan alapalkki on vierityslaatikon sisällä, joten
           «näkyy» on palkin yläreunaan asti eikä ruudun alareunaan. */
        var l21Ala = sisus.ownerDocument.querySelector('.arkki--ruudut .kehysala');
        if (ruudut && l21Ala && l21Ala.getBoundingClientRect().height) {
          var l21Pb = (l21Kortti.querySelector('.palaute') || l21Kortti).getBoundingClientRect().bottom;
          var l21At = l21Ala.getBoundingClientRect().top;
          vaite(l21Pb <= l21At + 1,
                'luukku ' + paiva + ': Poksin repliikki jäi alapalkin alle (' + Math.round(l21Pb)
                + ' px, palkki alkaa ' + Math.round(l21At) + ' px)');
        }
        l21Aani(l21Nimi('k4'), 'neljännen kortin ääni Poksin repliikin jälkeen');
        l21Veda('pointerdown', -4);
        l21Veda('pointerup', -4);
        l21Oikein(-4);
        l21Odota(5);
        return;
      }
      else if (l21Vaihe === 5) {
        l21Uusi(4, -4);
        l21Klik(l21Alas(), 6);
        l21Kohdalla(-10, 'viimeinen kortti');
        l21Matka(-4, -10, 'viimeinen kortti');
        var l21Tark = l21Valmis().textContent.trim();
        l21Klik(l21Valmis());
        vaite(!l21Mittari.querySelector('.lampo__askel, .lampo__lahto'),
              'luukku ' + paiva + ': viimeisen kortin matka jäi kuittauksen mittariin');
        vaite(!l21Kortti.querySelector('.lampo__ohjaimet, .lampo__nuoli, .lampo__valmis'),
              'luukku ' + paiva + ': mittarin ohjaimet jäivät näkyviin valmiin työn jälkeen');
        var l21Lop = l21Kortti.querySelector('.nappi--lopeta');
        vaite(!!l21Lop, 'luukku ' + paiva + ': viimeinen kortti ei tuonut lopetusnappia');
        /* Samaan kohtaan ei ilmesty toista samannimistä nappia. */
        vaite(!!l21Lop && l21Lop.textContent.trim() === 'Jatka tarinaa'
              && l21Lop.textContent.trim() !== l21Tark,
              'luukku ' + paiva + ': lopetusnappi on «' + (l21Lop ? l21Lop.textContent.trim() : '')
              + '» eikä «Jatka tarinaa» (Marko 20.12.)');
        /* «Jatka» ohjainten paikalle mittarin viereen (📐 alla se jäi
           näkymän alapuolelle 390 × 664 -ruudulla). */
        if (l21Lop) {
          var l21Lr = l21Lop.getBoundingClientRect(), l21Mr5 = l21Mittari.getBoundingClientRect();
          vaite(l21Lr.top < l21Mr5.bottom && l21Lr.left >= l21Mr5.right,
                'luukku ' + paiva + ': «Jatka» on mittarin alla eikä sen vieressä');
        }
        vaite(!!l21Kortti.querySelector('.lampo__kehys.sailyta') && !l21Mittari.hasAttribute('tabindex')
              && l21Mittari.getAttribute('role') === 'img',
              'luukku ' + paiva + ': valmis mittari ei jää kuittaukseen kuvana (P77)');
        nyky.lampoVaihe = 6;
        tehty = true;
      }
      else { tehty = true; }
    }
    else if (sisus.querySelector('.vuoro:not(.vuoro--tehty) .kulta__sydan')) {
      /* P141: luukun 22 kultainen sydän. Kävelijä tekee sen, minkä lapsi
         tekee matkalla: sytyttää ja sammuttaa palan, yrittää liikaa (väärä
         määrä), napauttaa lukittua palaa ja tekee kortit 1 → 2 → 4 → 8 → 16.
         ⚠️ ODOTUKSET ON KIRJOITETTU TÄHÄN EIKÄ LUETTU datasta (sama oppi
         kuin luukuissa 18–21). */
      var k22Data = null;
      nyky.luukku.osat.forEach(function (x) { if (x.tehtava === 'kultasydan') k22Data = x; });
      var k22Kortit = (k22Data && k22Data.kortit) || [];
      var k22Kortti = sisus.querySelector('.vuoro:not(.vuoro--tehty)');
      var k22Sydan = k22Kortti.querySelector('.kulta__sydan');
      var k22Vaihe = nyky.kultaVaihe || 0;
      var k22Palat = function () { return Array.prototype.slice.call(k22Sydan.querySelectorAll('.kulta__pala')); };
      var k22Kulta = function () {
        return k22Palat().filter(function (n) { return n.getAttribute('aria-pressed') === 'true'; });
      };
      var k22Pimeat = function () {
        return k22Palat().filter(function (n) { return n.getAttribute('aria-pressed') !== 'true'; });
      };
      var k22Valmis = function () { return k22Kortti.querySelector('.kulta__valmis'); };
      var k22Klik = function (n) {
        vaite(!!n, 'luukku ' + paiva + ': sydämen nappia ei ole');
        if (n) n.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      };
      var k22Sytyta = function (kpl) {
        var p = k22Pimeat();
        vaite(p.length >= kpl, 'luukku ' + paiva + ': sammuneita paloja on ' + p.length + ', tarvittiin ' + kpl);
        p.slice(0, kpl).forEach(function (n) { k22Klik(n); });
      };
      var k22Teksti = function () { return (k22Kortti.querySelector('.kulta__kortti') || {}).textContent || ''; };
      var k22Pal = function () { return (k22Kortti.querySelector('.palaute') || {}).textContent || ''; };
      var k22Nimi = function (n) { return 'tehtava-' + nro(paiva) + '-' + n; };
      var k22Jono = function (teko) {
        var nimet = [], aOli = tila.aani, jOli = NorsuAani.jono;
        tila.aani = true;
        NorsuAani.jono = function (ns) { nimet = nimet.concat(ns || []); return Promise.resolve(true); };
        try { teko(); }
        finally { NorsuAani.jono = jOli; tila.aani = aOli; }
        return nimet;
      };
      /* KAKSIPUOLINEN ÄÄNIVÄITE kuten luukussa 21: äänitetty kortti jää
         «Kuuntele uudelleen» -napin ohjeeksi, ja äänittämätöntä nimeä ei
         ilmoiteta koskaan. Ruututilassa, jossa ohje jää osioon. */
      var k22Aani = function (nimi, hetki) {
        vaite(nimi in (nyky.aani22 || {}),
              'luukku ' + paiva + ': äänen ' + nimi + ' olemassaoloa ei saatu selville');
        if (!(ruudut && ruudut.osiot && ruudut.osiot.tehtava)) return;
        var on = !!(nyky.aani22 || {})[nimi];
        var ilm = ruudut.osiot.tehtava.ohjeNimi;
        vaite(on ? ilm === nimi : ilm !== nimi,
              'luukku ' + paiva + ': ' + hetki + (on ? ' ei soinut (' + ilm + ', odotettiin ' + nimi + ')'
              : ' ilmoitettiin ohjeeksi, vaikka sitä ei ole äänitetty (' + ilm + ', P93 A.2)'));
      };
      /* LAPSI LASKEE ITSE (P141): «Kultaisten palojen määrää ei näytetä
         luvulla.» Kortin teksti saa sisältää numeron (P1-ZZ4), muu
         tehtävän teksti ei. */
      var k22EiLukua = function (hetki) {
        var muu = Array.prototype.slice.call(k22Kortti.querySelectorAll('.kulta, .kulta *'))
          .filter(function (x) { return !x.closest('.kulta__kortti') && !x.children.length; })
          .map(function (x) { return x.textContent; }).join(' ');
        vaite(!/\d/.test(muu),
              'luukku ' + paiva + ': ' + hetki + ': tehtävässä näkyy luku («' + muu.trim().slice(0, 80) + '», P141)');
      };
      var k22Maara = function (v, hetki) {
        vaite(k22Kulta().length === v,
              'luukku ' + paiva + ': ' + hetki + ': kultaisia paloja ' + k22Kulta().length + ', odotettiin ' + v + ' (P141)');
      };
      /* Oikea määrä: kortti ja sydän hehkuvat, palat odottavat pidon. */
      var k22Oikein = function (v) {
        k22Klik(k22Valmis());
        vaite(k22Sydan.classList.contains('kulta__sydan--oikein')
              && !!k22Kortti.querySelector('.kulta__kortti--tehty') && k22Kulta().length === v,
              'luukku ' + paiva + ': oikea määrä ' + v + ' ei kelvannut (kultaisia ' + k22Kulta().length
              + ', palaute «' + k22Pal() + '», P141)');
        vaite(!/väärin|oikein/i.test(k22Pal()),
              'luukku ' + paiva + ': oikea määrä arvioidaan sanoin: ' + k22Pal());
        vaite(!k22Sydan.querySelector('.kulta__pala--uusi'),
              'luukku ' + paiva + ': oikean määrän jälkeen palat näkyvät yhä juuri sytytettyinä');
      };
      /* Uusi kortti: teksti datasta, edellisen kortin kulta lukittuna. */
      var k22Uusi = function (i, edellinen) {
        k22Aani(k22Nimi('k' + (i + 1)), (i + 1) + '. kortin ääni');
        vaite(k22Kortit[i] && k22Teksti() === k22Kortit[i].teksti,
              'luukku ' + paiva + ': ' + (i + 1) + '. kortti ei tullut esiin («' + k22Teksti() + '», P141)');
        k22Maara(edellinen, (i + 1) + '. kortin alussa');
        vaite(!k22Sydan.classList.contains('kulta__sydan--oikein') && !k22Valmis().disabled
              && k22Pimeat().every(function (n) { return !n.disabled; }),
              'luukku ' + paiva + ': ' + (i + 1) + '. kortin palat tai Jatka ovat kiinni');
        /* Aiempien korttien kulta pysyy (P141): napautus ei sammuta. */
        var lukittu = k22Kulta()[k22Kulta().length - 1];
        k22Klik(lukittu);
        vaite(lukittu.getAttribute('aria-pressed') === 'true' && k22Kulta().length === edellinen,
              'luukku ' + paiva + ': ' + (i + 1) + '. kortilla edellisen kortin pala sammui napautuksesta (P141)');
        k22EiLukua((i + 1) + '. kortti');
        vaite(!/väärin/i.test(k22Pal()),
              'luukku ' + paiva + ': uusi kortti sanoo «väärin»: ' + k22Pal());
      };
      /* Väärä määrä: repliikki, heilahdus, ääni ja palautus edellisen
         kortin oikeaan tilaan. */
      var k22Vaara = function (edellinen, hetki) {
        var j = k22Jono(function () { k22Klik(k22Valmis()); });
        k22Maara(edellinen, hetki + ': väärän määrän jälkeen');
        vaite(!k22Kortti.querySelector('.kulta__kortti--tehty') && !k22Sydan.querySelector('.kulta__pala--uusi'),
              'luukku ' + paiva + ': ' + hetki + ': väärä määrä kelpasi tai juuri sytytetyt palat jäivät');
        vaite(k22Pal() === ((k22Data || {}).vastaukset || {}).vaara && !/väärin/i.test(k22Pal()),
              'luukku ' + paiva + ': ' + hetki + ': väärästä määrästä ei kuulu Poksin repliikkiä («' + k22Pal() + '», P141)');
        vaite(k22Sydan.classList.contains('kulta__sydan--torju'),
              'luukku ' + paiva + ': ' + hetki + ': sydän ei heilahtanut väärästä määrästä (P91 kohta 5)');
        vaite(j.indexOf(k22Nimi('vaara')) >= 0,
              'luukku ' + paiva + ': ' + hetki + ': väärän määrän ääntä ei soitettu (' + j.join(',') + ', P141)');
      };
      var k22Odota = function (seuraava) {
        nyky.kultaVaihe = seuraava;
        /* 🔴 OMA AJASTIN kuten luukuissa 17–21: pito on 1,5 s. */
        setTimeout(function () { toimi(paiva, askel + 1, valmis); }, 1800);
      };

      if (k22Vaihe === 0) {
        kultaMitattu = true;
        var k22Odotus = k22Kortit.map(function (k) { return k.kultaisia; }).join(' | ');
        vaite(k22Data && k22Odotus === '2 | 4 | 8 | 16'
              && JSON.stringify(k22Data.alussa) === '[1]' && (k22Data.palat || []).length === 16,
              'luukku ' + paiva + ': kultaa ei ole 1 → 2 → 4 → 8 → 16 tai paloja ei ole 16 ('
              + k22Odotus + ', P141)');
        /* EI TOISTOA (Marko 22.12.: «Tässä on aika paljon tätä
           selostusta. Onko se kaikki tarpeen?»). Ohje kertoo jo, mitä
           tehdään, joten palauterivi on alussa tyhjä; siihen tulee vain
           väärän määrän palaute. */
        var k22Rivi = k22Kortti.querySelector('.kulta .palaute');
        vaite(!!k22Rivi && !k22Rivi.textContent.trim(),
              'luukku ' + paiva + ': palauterivi toistaa ohjeen heti alussa («'
              + (k22Rivi ? k22Rivi.textContent.trim() : 'ei riviä') + '», Marko 22.12.)');
        /* Palojen rajaukset samasta tiedostosta kuin kuvat (P141). */
        nyky.k22Tiedosto = null;
        fetch('kuvat/luukku-22-sydan-palat.json').then(function (r) { return r.json(); })
          .then(function (j) { nyky.k22Tiedosto = j; }, function () { nyky.k22Tiedosto = false; });
        nyky.aani22 = {};
        ['1', 'k1', 'k2', 'k3', 'k4', 'vaara'].forEach(function (n) {
          NorsuAani.onko(k22Nimi(n)).then(function (on) { nyky.aani22[k22Nimi(n)] = !!on; });
        });
        /* MARKON KUVAT (P47, P141): pohja on sammunut sydän, ja kultainen
           pala on kultakuvan rajaus. Ei piirrettyä sydäntä. */
        var k22Pohja = k22Sydan.querySelector('img.kulta__pohja');
        vaite(!!k22Pohja && /luukku-22-sydan-sammunut\.webp/.test(k22Pohja.getAttribute('src') || '')
              && !k22Sydan.querySelector('svg, canvas'),
              'luukku ' + paiva + ': sydän ei ole Markon kuva tai siinä on piirrettyä grafiikkaa (P47, P141)');
        var k22Valot = k22Palat().map(function (n) { return n.querySelector('.kulta__valo'); });
        vaite(k22Valot.length === 16 && k22Valot.every(function (v) {
                return v && /luukku-22-sydan-kulta\.webp/.test(getComputedStyle(v).backgroundImage);
              }),
              'luukku ' + paiva + ': kultainen pala ei ole kultakuvan rajaus (P141)');
        /* RAJAUS PALAN KOHDALLA: valon reunat = palan suorakulmio.
           ⚠️ MITATAAN ILMAN SYTTYMISEN SKAALAUSTA. Sammunut valo on
           `scale(.86)`, ja syttyvä on kesken siirtymää — 📐 mitattu
           21.12.2026: kaikki 16 rajausta olivat «pielessä», koska
           `getBoundingClientRect` laskee mukaan muunnoksen. Muunnos ja
           siirtymä pois mittauksen ajaksi, sitten takaisin. */
        var k22Tyyli = k22Valot.map(function (v) {
          if (!v) return null;
          var t = [v.style.transition, v.style.transform];
          v.style.transition = 'none';
          v.style.transform = 'none';
          return t;
        });
        var k22Sr = k22Sydan.getBoundingClientRect();
        var k22Ohi = (k22Data && k22Data.palat || []).filter(function (p, i) {
          var v = k22Valot[i];
          if (!v) return true;
          var r = v.getBoundingClientRect();
          return Math.abs(r.left - (k22Sr.left + p.x * k22Sr.width)) > 1.5
            || Math.abs(r.top - (k22Sr.top + p.y * k22Sr.height)) > 1.5
            || Math.abs(r.width - p.w * k22Sr.width) > 1.5
            || Math.abs(r.height - p.h * k22Sr.height) > 1.5;
        });
        vaite(!k22Ohi.length,
              'luukku ' + paiva + ': ' + k22Ohi.length + ' kultaista rajausta ei ole palansa kohdalla (P141)');
        /* KULTAKUVA SYDÄMEN KOKOISENA JA SEN KULMASTA: muuten rajaus
           näyttää kultakuvasta väärän kohdan, vaikka laatikko on oikealla
           paikalla. Lasketaan taustan koko ja paikka pikseleinä
           (`background-position`in prosentti = osuus välistä laatikko −
           kuva) ja verrataan sydämen suorakulmioon. */
        var k22Px = function (arvo, perus) {
          return /%$/.test(arvo) ? parseFloat(arvo) / 100 * perus : parseFloat(arvo);
        };
        var k22Kuva = k22Valot.filter(function (v) {
          if (!v) return true;
          var r = v.getBoundingClientRect(), t = getComputedStyle(v);
          var koko = (t.backgroundSize || '').split(' '), paikka = (t.backgroundPosition || '').split(' ');
          var kw = k22Px(koko[0], r.width), kh = k22Px(koko[1] || koko[0], r.height);
          var kx = r.left + k22Px(paikka[0], r.width - kw), ky = r.top + k22Px(paikka[1] || '0', r.height - kh);
          return !(Math.abs(kw - k22Sr.width) <= 1.5 && Math.abs(kh - k22Sr.height) <= 1.5
                   && Math.abs(kx - k22Sr.left) <= 1.5 && Math.abs(ky - k22Sr.top) <= 1.5);
        });
        vaite(!k22Kuva.length,
              'luukku ' + paiva + ': ' + k22Kuva.length + ' kultaisessa palassa näkyy kultakuvasta väärä kohta (P141)');
        /* RIVIT YLHÄÄLTÄ 4, 6, 4, 2 (P141). */
        var k22Rivit = [];
        k22Valot.forEach(function (v) {
          var y = Math.round(v.getBoundingClientRect().top / 4);
          var r = k22Rivit.filter(function (x) { return Math.abs(x.y - y) <= 1; })[0];
          if (r) r.n += 1; else k22Rivit.push({ y: y, n: 1 });
        });
        k22Rivit.sort(function (a, b) { return a.y - b.y; });
        vaite(k22Rivit.map(function (r) { return r.n; }).join(',') === '4,6,4,2',
              'luukku ' + paiva + ': sydämen rivit ovat ' + k22Rivit.map(function (r) { return r.n; }).join(',')
              + ' eikä 4,6,4,2 (P141)');
        /* Muunnos takaisin ennen siirtymää, jottei palautus animoidu. */
        k22Valot.forEach(function (v, i) {
          if (!v) return;
          v.style.transform = k22Tyyli[i][1];
          void v.offsetWidth;
          v.style.transition = k22Tyyli[i][0];
        });
        /* KOSKETUSALA ≥ 36 px myös puhelimella (P62 kohta 9, sama raja
           kuin luukkujen 17 ja 18 lokeroilla). ⚠️ EI 44 px: se on nappien
           raja. 📐 Mitattu 21.12.2026: kapein pala on 0,1229 kuvan
           leveydestä ja palojen väli 0,0298, joten kuuden palan rivi
           tarvitsisi 44 px:iin 288 px leveän sydämen — 360 px:n ruudulla
           kortin sisällä on 258 px (palat 39 × 43 px). ⛔ Älä levennä
           sydäntä kortin reunojen yli: P76 kohta 1 kieltää sen, ja
           `vuoro-reunasta` on luukun 12 oma linjaus (P96). */
        var k22Pieni = k22Palat().filter(function (n) {
          var r = n.getBoundingClientRect();
          return r.width < 36 || r.height < 36;
        });
        vaite(!k22Pieni.length,
              'luukku ' + paiva + ': ' + k22Pieni.length + ' palan kosketusala on alle 36 px (esim. '
              + (k22Pieni[0] ? Math.round(k22Pieni[0].getBoundingClientRect().width) + ' px' : '') + ')');
        var k22Vr = k22Valmis().getBoundingClientRect();
        vaite(k22Vr.width >= 44 && k22Vr.height >= 44,
              'luukku ' + paiva + ': Jatka-nappi on alle 44 px');
        /* Kortti, sydän ja Jatka allekkain kortin sisällä (P76). */
        var k22Kr = k22Kortti.getBoundingClientRect();
        var k22Tr = k22Kortti.querySelector('.kulta__kortti').getBoundingClientRect();
        vaite(k22Sr.left >= k22Kr.left - 1 && k22Sr.right <= k22Kr.right + 1
              && k22Tr.bottom <= k22Sr.top + 1 && k22Sr.bottom <= k22Vr.top + 1,
              'luukku ' + paiva + ': kortti, sydän ja Jatka eivät ole allekkain kortin sisällä (P76)');
        /* Alussa vain pala 1 on kultainen (P141). */
        vaite(k22Kulta().length === 1 && k22Kulta()[0] === k22Palat()[0] && k22Palat()[0].disabled,
              'luukku ' + paiva + ': alussa kultaisia on ' + k22Kulta().length
              + ' tai pala 1 ei ole kultainen ja pysyvä (P141)');
        vaite(k22Teksti() === (k22Kortit[0] || {}).teksti,
              'luukku ' + paiva + ': ensimmäinen kortti ei ole esillä («' + k22Teksti() + '»)');
        vaite(k22Valmis().textContent.trim() === 'Jatka',
              'luukku ' + paiva + ': tarkistusnappi on «' + k22Valmis().textContent.trim()
              + '» eikä «Jatka» (Marko 20.12.)');
        vaite(!k22Kortti.querySelector('.nappi--lopeta'),
              'luukku ' + paiva + ': lopetusnappi näkyy ennen ensimmäistäkään korttia');
        k22EiLukua('alussa');
        /* SYTYTYS JA PERUUTUS: juuri sytytetty pala sammuu napautuksesta,
           ja sillä on näkyvä reuna. */
        var k22Eka = k22Pimeat()[0];
        k22Klik(k22Eka);
        var k22Varjo = getComputedStyle(k22Eka.querySelector('.kulta__valo')).boxShadow;
        vaite(k22Eka.getAttribute('aria-pressed') === 'true' && k22Eka.classList.contains('kulta__pala--uusi')
              && k22Varjo && k22Varjo !== 'none',
              'luukku ' + paiva + ': napautettu pala ei syttynyt tai sillä ei ole juuri sytytetyn reunaa (P141)');
        k22Klik(k22Eka);
        vaite(k22Eka.getAttribute('aria-pressed') === 'false' && k22Kulta().length === 1,
              'luukku ' + paiva + ': juuri sytytetty pala ei sammunut uudesta napautuksesta (P141)');
        /* Alun pala pysyy. */
        k22Klik(k22Palat()[0]);
        k22Maara(1, 'alun palan napautus');
        /* VÄÄRÄ MÄÄRÄ: kaksi lisää (kultaa 3, kun pitäisi 2). */
        k22Sytyta(2);
        k22Maara(3, 'kaksi lisää');
        k22Vaara(1, '1. kortti');
        nyky.kultaVaihe = 1;
        /* 🔴 OMA AJASTIN: heilahdus ja tiedoston haku ovat ohi. */
        setTimeout(function () { toimi(paiva, askel + 1, valmis); }, 700);
        return;
      }
      else if (k22Vaihe === 1) {
        var k22T = nyky.k22Tiedosto;
        vaite(!!k22T && JSON.stringify(k22T.palat) === JSON.stringify((k22Data || {}).palat)
              && JSON.stringify(k22T.kuvat) === JSON.stringify((k22Data || {}).kuvat),
              'luukku ' + paiva + ': tehtävän palat tai kuvat eroavat tiedostosta luukku-22-sydan-palat.json (P141)');
        k22Aani(k22Nimi('k1'), 'ensimmäisen kortin ääni');
        k22Sytyta(1);
        k22Oikein(2);
        vaite(!/\S/.test(k22Pal()),
              'luukku ' + paiva + ': Poksin repliikki jäi oikean määrän jälkeen («' + k22Pal() + '»)');
        /* Pidon aikana palat odottavat. */
        var k22Pito = k22Pimeat()[0];
        k22Klik(k22Pito);
        vaite(k22Kulta().length === 2 && k22Valmis().disabled,
              'luukku ' + paiva + ': pala syttyi kortin vaihdon aikana (kultaisia ' + k22Kulta().length + ')');
        vaite(!k22Kortti.querySelector('.nappi--lopeta'),
              'luukku ' + paiva + ': ensimmäinen kortti toi lopetusnapin');
        k22Odota(2);
        return;
      }
      else if (k22Vaihe === 2) {
        k22Uusi(1, 2);
        k22Sytyta(2);
        k22Oikein(4);
        k22Odota(3);
        return;
      }
      else if (k22Vaihe === 3) {
        k22Uusi(2, 4);
        /* Toinen väärä määrä: kolme lisää (7, kun pitäisi 8). Palat
           palaavat edellisen KORTIN tilaan (4), eivät alkuun. */
        k22Sytyta(3);
        k22Vaara(4, '3. kortti');
        nyky.kultaVaihe = 35;
        /* 🔴 OMA AJASTIN: repliikki vieritetään näkyviin. */
        setTimeout(function () { toimi(paiva, askel + 1, valmis); }, 900);
        return;
      }
      else if (k22Vaihe === 35) {
        /* REPLIIKKI NÄKYY KOKONAAN myös 360 × 640:ssa. ⚠️ Ruututilan
           alapalkki on vierityslaatikon sisällä (ks. luukku 21). */
        var k22Ala = sisus.ownerDocument.querySelector('.arkki--ruudut .kehysala');
        if (ruudut && k22Ala && k22Ala.getBoundingClientRect().height) {
          var k22Pb = (k22Kortti.querySelector('.palaute') || k22Kortti).getBoundingClientRect().bottom;
          var k22At = k22Ala.getBoundingClientRect().top;
          vaite(k22Pb <= k22At + 1,
                'luukku ' + paiva + ': Poksin repliikki jäi alapalkin alle (' + Math.round(k22Pb)
                + ' px, palkki alkaa ' + Math.round(k22At) + ' px)');
        }
        k22Aani(k22Nimi('k3'), 'kolmannen kortin ääni Poksin repliikin jälkeen');
        k22Sytyta(4);
        k22Oikein(8);
        k22Odota(4);
        return;
      }
      else if (k22Vaihe === 4) {
        k22Uusi(3, 8);
        k22Sytyta(8);
        k22Maara(16, 'viimeinen kortti');
        k22EiLukua('viimeisellä kortilla');
        k22Klik(k22Valmis());
        /* SUORAAN TARINAAN (Marko 21.12.: «nyt tulee vain kaksi painallusta
           eikä mikään muutu välissä»). Viimeinen oikea Jatka kuittaa
           vuoron samalla painalluksella: ei «Jatka tarinaa» -nappia. */
        vaite(k22Kortti.classList.contains('vuoro--tehty') && !k22Kortti.querySelector('.nappi--lopeta'),
              'luukku ' + paiva + ': viimeinen Jatka ei vienyt suoraan tarinaan '
              + '(kuittaus ' + k22Kortti.classList.contains('vuoro--tehty') + ', lopetusnappi '
              + !!k22Kortti.querySelector('.nappi--lopeta') + ', Marko 21.12.)');
        vaite(!k22Kortti.querySelector('.kulta__ohjaimet, .kulta__valmis'),
              'luukku ' + paiva + ': Jatka jäi näkyviin valmiin työn jälkeen');
        /* Kuittauksessa koko sydän kultaisena kuvana (P77). */
        var k22Tuotos = k22Kortti.querySelector('.vuoro__tuotos .kulta__kehys .kulta__sydan')
          || k22Kortti.querySelector('.kulta__kehys .kulta__sydan');
        var k22Valmiit = k22Tuotos ? Array.prototype.slice.call(k22Tuotos.querySelectorAll('.kulta__pala')) : [];
        vaite(!!k22Tuotos && k22Tuotos.getAttribute('role') === 'img',
              'luukku ' + paiva + ': kultainen sydän ei jää kuittaukseen kuvana (P77)');
        vaite(k22Valmiit.length === 16 && k22Valmiit.every(function (n) {
                /* Kehys kopioi napit kuittaukseen `span`-elementteinä
                   (`vuoro__inertti`), joten `disabled` ei kerro mitään:
                   kiinni = ei painettavaa nappia. */
                var painettava = n.tagName === 'BUTTON' && !n.disabled;
                return !painettava && n.classList.contains('kulta__pala--kulta')
                  && !n.classList.contains('kulta__pala--uusi');
              }),
              'luukku ' + paiva + ': kuittauksen sydämen palat eivät ole kaikki kultaisia ja kiinni');
        nyky.kultaVaihe = 5;
        tehty = true;
      }
      else { tehty = true; }
    }
    else if (sisus.querySelector('.vuoro:not(.vuoro--tehty) .kannut')) {
      /* P146: luukun 23 kaksi kannua. Kävelijä täyttää, kaataa ja tyhjentää,
         yrittää liian suurta määrää, täyttää kulhon osissa (2 + 2 dl, Marko
         23.12.2026) ja ottaa sitten haasteen: neljä desiä kerralla (5 → 3,
         3 pois, 2 → 3, 5 täyteen, 5 → 3 jättää neljä).
         ⚠️ ODOTUKSET ON KIRJOITETTU TÄHÄN EIKÄ LUETTU datasta. */
      var k23Kortti = sisus.querySelector('.vuoro:not(.vuoro--tehty)');
      var k23Vaihe = nyky.kannuVaihe || 0;
      var k23Hae = function (v) { return k23Kortti.querySelector(v); };
      var k23Kannu = function (n) { return k23Hae('.kannut__kannu[data-kannu="' + n + '"]'); };
      var k23Tyhj = function (n) { return k23Kannu(n).parentNode.querySelector('.kannut__tyhjenna'); };
      var k23Klik = function (n) {
        vaite(!!n, 'luukku ' + paiva + ': kannutehtävän nappia ei ole');
        if (n) n.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      };
      var k23Pal = function () { return (k23Hae('.palaute') || {}).textContent || ''; };
      var k23Hana = function () { return k23Hae('.kannut__hana'); };
      var k23Kulho = function () { return k23Hae('.kannut__kulho'); };
      /* Määrä luetaan veden korkeudesta, koska lapsikin lukee sen siitä. */
      var k23Dl = function (n) {
        return parseFloat(k23Kannu(n).querySelector('.kannut__vesi').style.height) / 100 * n;
      };
      var k23On = function (kolme, viisi, hetki) {
        vaite(Math.abs(k23Dl(3) - kolme) < .02 && Math.abs(k23Dl(5) - viisi) < .02,
              'luukku ' + paiva + ': ' + hetki + ': kannuissa on ' + k23Dl(3).toFixed(2) + ' ja '
              + k23Dl(5).toFixed(2) + ' dl, odotettiin ' + kolme + ' ja ' + viisi + ' (P146)');
        vaite(!k23Kortti.querySelector('.kannut__esine--valittu'),
              'luukku ' + paiva + ': ' + hetki + ': valinta jäi päälle teon jälkeen');
      };
      /* Kannuissa tilavuus, kulhossa vesimäärä, muualla ei numeroita (Marko
         23.12.2026: «Mitta-astioiden kokoja ei muista tehtävää tehdessä»). */
      var k23Luku = function (n) {
        var l = n && n.querySelector('.kannut__luku');
        return l ? l.textContent.replace(/\s/g, ' ') : '';
      };
      var k23Luvut = function (hetki) {
        vaite(k23Luku(k23Kannu(3)) === '3 dl' && k23Luku(k23Kannu(5)) === '5 dl',
              'luukku ' + paiva + ': ' + hetki + ': kannujen tilavuudet ovat «' + k23Luku(k23Kannu(3))
              + '» ja «' + k23Luku(k23Kannu(5)) + '»');
        var kopio = k23Hae('.kannut').cloneNode(true);
        Array.prototype.forEach.call(kopio.querySelectorAll('.kannut__luku'), function (l) { l.textContent = ''; });
        vaite(!/\d/.test(kopio.textContent),
              'luukku ' + paiva + ': ' + hetki + ': tehtävässä näkyy muu numero kuin tilavuus ja kulhon vesi (P146)');
      };
      var k23LukuNakyy = function (n, nimi) {
        var l = n.querySelector('.kannut__luku'), r = n.getBoundingClientRect();
        if (!l) return;
        var v = l.getBoundingClientRect(), t = getComputedStyle(l);
        vaite(v.height >= 14 && v.left >= r.left && v.right <= r.right && v.top >= r.top && v.bottom <= r.bottom
              && l.scrollWidth <= l.clientWidth + 1 && parseFloat(t.fontSize) >= 14 && t.position === 'absolute',
              'luukku ' + paiva + ': ' + nimi + ' luku ei näy astian kyljessä');
        /* Marko 23.12.2026: «Laske sitä dl-merkintää alemmas ja ota pois tuo täyttöraja.» */
        vaite(v.top >= r.top + r.height / 2 && parseFloat(t.borderTopWidth) === 0,
              'luukku ' + paiva + ': ' + nimi + ' luku on ylhäällä tai siinä on täyttöraja');
      };
      var k23Jono = function (teko) {
        var nimet = [], aOli = tila.aani, jOli = NorsuAani.jono;
        tila.aani = true;
        NorsuAani.jono = function (ns) { nimet = nimet.concat(ns || []); return Promise.resolve(true); };
        try { teko(); }
        finally { NorsuAani.jono = jOli; tila.aani = aOli; }
        return nimet;
      };
      /* Kulhon vesi luetaan pinnan korkeudesta: 4 dl = 42 %, 11 % / dl. */
      var k23KulhossaOn = function (dl, hetki) {
        var v = k23Hae('.kannut__kulhovesi');
        v.style.transition = 'none';
        vaite((parseFloat(getComputedStyle(v).opacity) > .9) === (dl > 0),
              'luukku ' + paiva + ': ' + hetki + ': kulhon vesi ' + (dl ? 'ei näy' : 'näkyy tyhjässä kulhossa'));
        vaite(Math.abs(parseFloat(k23Hae('.kannut__pinta').style.top) - (42 + (4 - dl) * 11)) < .02,
              'luukku ' + paiva + ': ' + hetki + ': kulhon pinta ei vastaa ' + dl + ' desiä');
        vaite(k23Luku(k23Kulho()) === dl + ' dl',
              'luukku ' + paiva + ': ' + hetki + ': kulhossa lukee «' + k23Luku(k23Kulho()) + '», vettä on ' + dl + ' dl');
        vaite(k23Kulho().classList.contains('kannut__kulho--valmis') === (dl === 4),
              'luukku ' + paiva + ': ' + hetki + ': kulhon valmis-tila on väärä (' + dl + ' dl)');
      };
      var k23KulhoTyhj = function () { return k23Hae('.kannut__kulhopaikka .kannut__tyhjenna'); };
      var k23Vaara = function (kolme, viisi, kannu, hetki, kulhossa) {
        k23Klik(k23Kannu(kannu));
        var j = k23Jono(function () { k23Klik(k23Kulho()); });
        k23On(kolme, viisi, hetki + ': väärän määrän jälkeen');
        vaite(k23Pal() === 'Ei ihan vielä. Taikinaan tarvitaan täsmälleen neljä desiä vettä.',
              'luukku ' + paiva + ': ' + hetki + ': väärästä määrästä sanotaan «' + k23Pal() + '» (P146)');
        vaite(j.join(',') === 'tehtava-23-vaara1',
              'luukku ' + paiva + ': ' + hetki + ': väärän määrän ääni on «' + j.join(',') + '» (P146)');
        vaite(k23Kulho().classList.contains('kannut__esine--torju'),
              'luukku ' + paiva + ': ' + hetki + ': kulho ei heilahtanut (P91 kohta 5)');
        k23KulhossaOn(kulhossa || 0, hetki + ': liian suuren määrän jälkeen');
      };

      if (k23Vaihe === 0) {
        kannutMitattu = true;
        vaite(!!k23Kannu(3) && !!k23Kannu(5) && k23Kortti.querySelectorAll('.kannut__kannu').length === 2,
              'luukku ' + paiva + ': kannut eivät ole 3 ja 5 desiä (P146)');
        [[k23Kannu(3), 'luukku-23-kannu-3'], [k23Kannu(5), 'luukku-23-kannu-5'],
         [k23Hana(), 'luukku-23-hana'], [k23Kulho(), 'luukku-23-kulho']].forEach(function (x) {
          var kuva = x[0] && x[0].querySelector('img');
          vaite(!!kuva && kuva.getAttribute('src') === 'kuvat/' + x[1] + '.webp',
                'luukku ' + paiva + ': kuva ' + x[1] + ' puuttuu (P47, P146)');
          var r = x[0].getBoundingClientRect();
          vaite(r.width >= 44 && r.height >= 44, 'luukku ' + paiva + ': ' + x[1] + ' on alle 44 px');
        });
        /* SAMA MITTAKAAVA (P146): kuvat 449 ja 600 px leveitä. */
        var k23r3 = k23Kannu(3).getBoundingClientRect(), k23r5 = k23Kannu(5).getBoundingClientRect();
        vaite(Math.abs(k23r3.width / k23r5.width - 449 / 600) < .02
              && Math.abs(k23r3.height / k23r5.height - 348 / 456) < .02,
              'luukku ' + paiva + ': kannut eivät ole samassa mittakaavassa ('
              + (k23r3.width / k23r5.width).toFixed(3) + ', P146)');
        /* VESIALUE koordinaattorin mitoista, ja vesi kannukuvan ALLA. */
        [[3, .21, .86], [5, .20, .87]].forEach(function (m) {
          var n = k23Kannu(m[0]), t = n.querySelector('.kannut__tila');
          var r = n.getBoundingClientRect(), v = t.getBoundingClientRect();
          vaite(Math.abs((v.left - r.left) / r.width - .16) < .01 && Math.abs((v.right - r.left) / r.width - .72) < .01
                && Math.abs((v.top - r.top) / r.height - m[1]) < .01 && Math.abs((v.bottom - r.top) / r.height - m[2]) < .01,
                'luukku ' + paiva + ': ' + m[0] + ' desin kannun vesialue on väärässä kohdassa (P146)');
          vaite(!!(t.compareDocumentPosition(n.querySelector('img')) & 4)
                && getComputedStyle(n.querySelector('img')).position === 'relative',
                'luukku ' + paiva + ': vesi on kannun lasin päällä eikä alla (P146)');
        });
        var k23Kr = k23Kortti.getBoundingClientRect();
        vaite(k23r3.left >= k23Kr.left && k23r5.right <= k23Kr.right,
              'luukku ' + paiva + ': kannut menevät kortin reunan yli (P76)');
        [3, 5].forEach(function (n) {
          vaite(k23Tyhj(n).getBoundingClientRect().height >= 44 && k23Tyhj(n).disabled,
                'luukku ' + paiva + ': «Kaada tyhjäksi» on alle 44 px tai auki tyhjällä kannulla');
        });
        k23On(0, 0, 'alussa');
        k23Luvut('alussa');
        k23KulhossaOn(0, 'alussa');
        k23LukuNakyy(k23Kannu(3), 'kolmen desin kannun');
        k23LukuNakyy(k23Kannu(5), 'viiden desin kannun');
        k23LukuNakyy(k23Kulho(), 'kulhon');
        if (ruudut && ruudut.osiot && ruudut.osiot.tehtava) {
          vaite(ruudut.osiot.tehtava.ohjeNimi === 'tehtava-23-1',
                'luukku ' + paiva + ': ohjeääni on ' + ruudut.osiot.tehtava.ohjeNimi + ' (P146)');
        }
        /* Kulho ennen kannua, ja tyhjän kannun kaato. */
        k23Klik(k23Kulho());
        vaite(k23Pal() === 'Napauta ensin kannua.', 'luukku ' + paiva + ': kulho ilman kannua: «' + k23Pal() + '»');
        k23Klik(k23Kannu(3));
        vaite(k23Kannu(3).getAttribute('aria-pressed') === 'true'
              && k23Kannu(3).classList.contains('kannut__esine--valittu'),
              'luukku ' + paiva + ': napautettu kannu ei näy valittuna');
        k23Klik(k23Kulho());
        vaite(k23Pal() === 'Kannu on tyhjä.', 'luukku ' + paiva + ': tyhjä kannu kulhoon: «' + k23Pal() + '»');
        /* Täyttö kumpaankin järjestykseen: kannu → hana ja hana → kannu. */
        k23Klik(k23Kannu(3)); k23Klik(k23Hana());
        k23On(3, 0, 'kolmen desin täyttö');
        k23Klik(k23Hana()); k23Klik(k23Kannu(5));
        k23On(3, 5, 'viiden desin täyttö');
        vaite(/viisi desiä/.test(k23Kannu(5).getAttribute('aria-label')),
              'luukku ' + paiva + ': ruudunlukija ei saa veden määrää («' + k23Kannu(5).getAttribute('aria-label') + '»)');
        /* Täyteen kannuun ei mahdu. */
        k23Klik(k23Kannu(3)); k23Klik(k23Kannu(5));
        k23On(3, 5, 'kaato täyteen kannuun');
        vaite(k23Pal() === 'Kannu on jo täynnä.', 'luukku ' + paiva + ': täysi kannu: «' + k23Pal() + '»');
        k23Vaara(3, 5, 5, 'viisi desiä');
        vaite(!k23Hae('.nappi--lopeta'), 'luukku ' + paiva + ': tarina jatkuu ilman vettä (P146)');
        vaite(k23KulhoTyhj().getBoundingClientRect().height >= 44 && k23KulhoTyhj().disabled,
              'luukku ' + paiva + ': kulhon «Kaada tyhjäksi» on alle 44 px tai auki tyhjällä kulholla');
        k23Luvut('väärän määrän jälkeen');
        nyky.kannuVaihe = 1;
        /* 🔴 OMA AJASTIN: veden nousu ja vieritys ovat ohi. */
        setTimeout(function () { toimi(paiva, askel + 1, valmis); }, 900);
        return;
      }
      else if (k23Vaihe === 1) {
        Array.prototype.slice.call(k23Kortti.querySelectorAll('.kannut__kuva')).forEach(function (k) {
          vaite(k.naturalWidth > 0, 'luukku ' + paiva + ': kuva ' + k.getAttribute('src') + ' ei lataudu');
        });
        /* Vesi NÄKYY: piirretty korkeus vastaa määrää. ⚠️ Ilman siirtymää:
           päätön Chrome jättää sen kesken (sama oppi kuin luukussa 22). */
        k23Kannu(5).querySelector('.kannut__vesi').style.transition = 'none';
        var k23Vr = k23Kannu(5).querySelector('.kannut__vesi').getBoundingClientRect();
        var k23Tr = k23Kannu(5).querySelector('.kannut__tila').getBoundingClientRect();
        vaite(k23Vr.width > 20 && Math.abs(k23Vr.height - k23Tr.height) < 2
              && getComputedStyle(k23Kannu(5).querySelector('.kannut__vesi')).backgroundImage !== 'none',
              'luukku ' + paiva + ': täyden kannun vesi ei näy reunaan asti (P146)');
        var k23Ala = sisus.ownerDocument.querySelector('.arkki--ruudut .kehysala');
        if (ruudut && k23Ala && k23Ala.getBoundingClientRect().height) {
          vaite(k23Hae('.palaute').getBoundingClientRect().bottom <= k23Ala.getBoundingClientRect().top + 1,
                'luukku ' + paiva + ': väärän määrän repliikki jäi alapalkin alle');
        }
        k23Klik(k23Tyhj(3));
        k23On(0, 5, 'kolmen desin tyhjennys');
        k23Klik(k23Kannu(5)); k23Klik(k23Kannu(3));
        k23On(3, 2, 'viidestä kolmeen');
        /* MARKON RATKAISU (23.12.2026): 2 dl kulhoon, ja sama uudelleen. */
        k23Klik(k23Kannu(5)); k23Klik(k23Kulho());
        k23On(3, 0, 'kaksi desiä kulhoon');
        k23KulhossaOn(2, 'kaksi desiä kulhossa');
        vaite(/kaksi desiä/.test(k23Kulho().getAttribute('aria-label')),
              'luukku ' + paiva + ': ruudunlukija ei saa kulhon määrää');
        vaite(!k23Hae('.nappi--lopeta'), 'luukku ' + paiva + ': kaksi desiä riitti valmiiksi');
        k23Vaara(3, 0, 3, 'kaksi ja kolme desiä', 2);
        k23Klik(k23KulhoTyhj());
        k23KulhossaOn(0, 'kulhon tyhjennys');
        for (var k23i = 0; k23i < 2; k23i++) {
          k23Klik(k23Tyhj(3));
          k23Klik(k23Kannu(5)); k23Klik(k23Hana());
          k23Klik(k23Kannu(5)); k23Klik(k23Kannu(3));
          k23Klik(k23Kannu(5)); k23Klik(k23Kulho());
        }
        k23On(3, 0, 'kaksi kertaa kaksi desiä');
        k23KulhossaOn(4, 'kaksi kertaa kaksi desiä');
        vaite(!!k23Hae('.nappi--lopeta')
              && (k23Hae('.kannut__haasteteksti') || {}).textContent
                 === 'Taikinassa on neljä desiä vettä. Onnistutko kaatamaan kerralla neljä desiä?',
              'luukku ' + paiva + ': osissa mitattu vesi ei kelpaa tai haastetta ei tarjota (Marko 23.12.2026)');
        vaite(k23Hae('.kannut__kokeile') && k23Hae('.kannut__kokeile').getBoundingClientRect().height >= 44,
              'luukku ' + paiva + ': «Kokeile» puuttuu tai on alle 44 px');
        k23Luvut('haasteessa');
        if (ruudut && k23Ala && k23Ala.getBoundingClientRect().height && k23Hae('.nappi--lopeta')) {
          vaite(k23Hae('.nappi--lopeta').getBoundingClientRect().bottom <= k23Ala.getBoundingClientRect().top + 1,
                'luukku ' + paiva + ': «Jatka tarinaa» jäi haasteen alla alapalkin taakse');
        }
        k23Klik(k23Hae('.kannut__kokeile'));
        vaite((k23Hae('.kannut__haasteteksti') || {}).textContent === 'Onnistutko kaatamaan kerralla neljä desiä?',
              'luukku ' + paiva + ': haaste väittää tyhjässä kulhossa olevan vettä');
        k23KulhossaOn(0, 'haasteen alussa');
        vaite(!k23Hae('.kannut__kokeile') && !!k23Hae('.nappi--lopeta') && !k23Hae('.nappi--lopeta').disabled,
              'luukku ' + paiva + ': haasteesta ei pääse tarinaan');
        k23Vaara(3, 0, 3, 'haasteessa kolme desiä');
        k23Klik(k23Kannu(5)); k23Klik(k23Hana());
        k23Klik(k23Tyhj(3));
        k23Klik(k23Kannu(5)); k23Klik(k23Kannu(3));
        k23Klik(k23Tyhj(3));
        k23Klik(k23Kannu(5)); k23Klik(k23Kannu(3));
        k23On(2, 0, 'kaadettava tyhjenee');
        k23Klik(k23Kannu(5)); k23Klik(k23Hana());
        k23Klik(k23Kannu(5)); k23Klik(k23Kannu(3));
        k23On(3, 4, 'neljä desiä');
        /* Kolme desiä ei kelpaa, vaikka toisessa kannussa on neljä. */
        k23Vaara(3, 4, 3, 'kolme desiä');
        k23Klik(k23Kannu(5)); k23Klik(k23Kulho());
        vaite(k23Kulho().classList.contains('kannut__kulho--valmis') && !!k23Hae('.nappi--lopeta')
              && Math.abs(k23Dl(5)) < .02,
              'luukku ' + paiva + ': neljä desiä ei kelvannut (palaute «' + k23Pal() + '», P146)');
        vaite(k23Pal() === 'Onnistuit! Kaadoit neljä desiä kerralla.' && !k23Hae('.kannut__haaste'),
              'luukku ' + paiva + ': haasteen onnistuminen ei näy («' + k23Pal() + '»)');
        /* KAKSI MUUTA REITTIÄ omassa kappaleessa: neljä desiä heti kerralla
           (ei haastetta), ja haaste joka jää kesken (vesi palaa kulhoon). */
        var k23o = nyky.luukku.osat.filter(function (x) { return x.kannut; })[0];
        vaite(!!k23o, 'luukku ' + paiva + ': kannutehtävän dataa ei löydy');
        [true, false].forEach(function (kerralla) {
          if (!k23o) return;
          var p = document.createElement('div'), jatkui = 0;
          document.body.appendChild(p);
          window.TEHTAVAT.kannut(p, k23o, nyky.luukku, function () { jatkui++; }, {});
          var q = function (v) { return p.querySelector(v); };
          var nk = function (n) { return q('.kannut__kannu[data-kannu="' + n + '"]'); };
          var kaada = function (a, b) { a.click(); b.click(); };
          var h = q('.kannut__hana'), ku = q('.kannut__kulho');
          var ty = nk(3).parentNode.querySelector('.kannut__tyhjenna');
          kaada(nk(5), h); kaada(nk(5), nk(3)); ty.click();
          if (kerralla) { kaada(nk(5), nk(3)); kaada(nk(5), h); kaada(nk(5), nk(3)); kaada(nk(5), ku); }
          else { kaada(nk(5), ku); kaada(nk(5), h); kaada(nk(5), nk(3)); kaada(nk(5), ku); }
          vaite(!!q('.nappi--lopeta') && !!q('.kannut__haaste') === !kerralla,
                'luukku ' + paiva + ': haaste tarjotaan väärään aikaan (' + (kerralla ? 'kerralla' : 'osissa') + ')');
          if (!kerralla && q('.kannut__kokeile')) q('.kannut__kokeile').click();
          if (q('.nappi--lopeta')) q('.nappi--lopeta').click();
          vaite(jatkui === 1 && ku.classList.contains('kannut__kulho--valmis'),
                'luukku ' + paiva + ': kesken jäänyt haaste vei veden kulhosta');
          p.parentNode.removeChild(p);
        });
        vaite(k23Hae('.nappi--lopeta') && k23Hae('.nappi--lopeta').textContent === 'Jatka tarinaa'
              && !k23Kortti.classList.contains('vuoro--tehty'),
              'luukku ' + paiva + ': lapsi ei saa itse jatkaa tarinaan (P57)');
        k23Klik(k23Tyhj(3));
        vaite(Math.abs(k23Dl(3) - 3) < .02, 'luukku ' + paiva + ': kannut toimivat yhä valmiin työn jälkeen');
        k23Luvut('valmiina');
        nyky.kannuVaihe = 2;
        setTimeout(function () { toimi(paiva, askel + 1, valmis); }, 900);
        return;
      }
      else if (k23Vaihe === 2) {
        k23Hae('.kannut__kulhovesi').style.transition = 'none';
        vaite(parseFloat(getComputedStyle(k23Hae('.kannut__kulhovesi')).opacity) > .9,
              'luukku ' + paiva + ': mitattu vesi ei näy kulhossa (P146)');
        nyky.kannuVaihe = 3;
        k23Klik(k23Hae('.nappi--lopeta'));
        tehty = true;
      }
      else { tehty = true; }
    }
    else if (sisus.querySelector('.pohja--sydan')) {
      /* Pahvin toive (sydänpizza). Arvot NÄKYVÄT, koska oivallus on arvon
         pienuus — ja ylimääräinen täyte ei ole virhe vaan toiveen vastainen.
         ⚠️ ODOTTAA LUUKKUA (P132): luukku 19 on nyt yhtä arvokkaat pizzat.
         Haara jää, jotta tehtävä mitataan heti kun jokin luukku ottaa sen. */
      var pal19 = sisus.querySelector('.palaute');
      var summa19 = sisus.querySelector('.summa');
      var vaihe19 = nyky.sydanVaihe || 0;

      if (vaihe19 === 0) {
        sydanMitattu = true;
        vaite(sisus.querySelectorAll('.tayte__arvo').length > 0,
              'luukku ' + paiva + ': täytteiden arvot eivät näy, vaikka tämä on laskuluukku');
        vaite(sisus.querySelectorAll('.pohja--sydan .pohja__tayte').length === 0,
              'luukku ' + paiva + ': sydämellä on täytteitä ennen lapsen valintaa');
        nyky.sydanVaihe = 1;
        arvonTayte(10).click();
        tehty = true;
      }
      else if (vaihe19 === 1) {
        vaite(!sisus.querySelector('.vuoro--tehty'),
              'luukku ' + paiva + ': vuoro valmistui väärällä täytteellä');
        vaite(pal19 && pal19.textContent.length > 3,
              'luukku ' + paiva + ': toiveen vastaisesta täytteestä ei sanota mitään');
        vaite(!pal19 || pal19.textContent.toLowerCase().indexOf('väärin') < 0,
              'luukku ' + paiva + ': toiveen vastaisesta sanotaan «väärin»: '
              + (pal19 || {}).textContent);
        nyky.sydanVaihe = 2;
        arvonTayte(10).click();        // pois
        arvonTayte(1).click();
        arvonTayte(2).click();
        tehty = true;
      }
      else {
        vaite(summa19 && /\b3\b/.test(summa19.textContent),
              'luukku ' + paiva + ': toivotun pizzan summa ei ole kolme: '
              + (summa19 || {}).textContent);
        tehty = true;
      }
    }
    else if (sisus.querySelector('.hyllyt__paikka')) {
      /* Luukku 21: sama sopimus kuin luukussa 17 — vastaus on luukussa 22. */
      var paikat21 = Array.prototype.slice.call(sisus.querySelectorAll('.hyllyt__paikka'));
      var hyllyt21 = sisus.querySelectorAll('.hyllyt__hylly');
      var jatka21 = uudet('.vuoro button').filter(function (b) {
        return b.textContent.indexOf('Jatka tarinaa') >= 0;
      })[0];
      var vaihe21 = nyky.hyllyVaihe || 0;

      if (vaihe21 === 0) {
        hyllyMitattu = true;
        vaite(hyllyt21.length === 8,
              'luukku ' + paiva + ': hyllyjä ei ole kahdeksan (' + hyllyt21.length + ')');
        vaite(paikat21.length === 24,
              'luukku ' + paiva + ': paikkoja ei ole 24 (' + paikat21.length + ')');
        vaite(sisus.querySelectorAll('.hyllyt__paikka--taynna').length === 0,
              'luukku ' + paiva + ': hyllyillä on pizzoja ennen lapsen napautusta');
        vaite(!jatka21,
              'luukku ' + paiva + ': «Jatka tarinaa» näkyy ennen yhtäkään täyttä hyllyä');
        nyky.hyllyVaihe = 1;
        paikat21[0].click(); paikat21[1].click(); paikat21[2].click();
        tehty = true;
      }
      else if (vaihe21 === 1) {
        vaite(!!jatka21,
              'luukku ' + paiva + ': \u00abJatka tarinaa\u00bb ei ilmesty t\u00e4ydest\u00e4 hyllyst\u00e4'
              + ' (t\u00e4ysi\u00e4 paikkoja '
              + sisus.querySelectorAll('.hyllyt__paikka--taynna').length + ')');
        /* \u26a0\ufe0f Vastaus on luukussa 22, ei t\u00e4\u00e4ll\u00e4. */
        var t21 = ((sisus.querySelector('.vuoro:not(.vuoro--tehty)') || {}).innerText || '')
          .toLowerCase();
        vaite(t21.indexOf('24') < 0 && t21.indexOf('kaksikymment\u00e4nelj\u00e4') < 0,
              'luukku ' + paiva + ': vuoro kertoo vastauksen, joka kuuluu luukkuun 22');
        /* \u26a0\ufe0f OMA VAIHE NAPAUTUKSEN J\u00c4LKEEN. Ilman sit\u00e4 t\u00e4m\u00e4 haara ajautuisi
           uudelleen ennen kuin vuoro valmistuu (700 ms vs. askeleen 420 ms),
           ja oma napautus n\u00e4ytt\u00e4isi vialta: nappi on silloin jo poissa
           k\u00e4yt\u00f6st\u00e4, joten \u00abei ilmesty\u00bb laukeaisi juuri siksi, ett\u00e4 se
           ilmestyi ja sit\u00e4 painettiin. */
        nyky.hyllyVaihe = 2;
        if (jatka21) jatka21.click();
        tehty = true;
      }
      else { tehty = true; }           // odotetaan vuoron valmistumista
    }
    else if (sisus.querySelector('.vuoro:not(.vuoro--tehty) .todiste')) {
      /* P146: luukun 24 todistekortit. ⚠️ ODOTUKSET ON KIRJOITETTU TÄHÄN
         eikä luettu datasta. Rajaus tekemättömään vuoroon: ratkaisu jää
         kuittaukseen, ja lahja tulee vasta sen jälkeen. */
      var k24 = sisus.querySelector('.vuoro:not(.vuoro--tehty)');
      var k24Vaihe = nyky.todisteVaihe || 0;
      /* P147: kortit ovat pakassa järjestyksessä 3, 6, 1, 5, 2, 4. Tästä
         eteenpäin `k24Kortit[n - 1]` on kortti n. */
      var k24Pakka = Array.prototype.slice.call(k24.querySelectorAll('.todisteet__pakka .todiste'));
      var k24Kortit = [1, 2, 3, 4, 5, 6].map(function (n) { return k24Pakka[[3, 6, 1, 5, 2, 4].indexOf(n)]; })
        .filter(Boolean);
      var k24Kuuntele = Array.prototype.slice.call(k24.querySelectorAll('.todisteet__kuuntele'));
      var k24Lokerot = Array.prototype.slice.call(k24.querySelectorAll('.todisteet__lokero'));
      var k24Kysym = Array.prototype.slice.call(k24.querySelectorAll('.todisteet__teksti'));
      var k24Nimet = Array.prototype.slice.call(k24.querySelectorAll('.todisteet__valinnat .valinta'));
      var k24Rivi = k24.querySelector('.todisteet__valinnat');
      var k24Pal = function () { return (k24.querySelector('.palaute') || {}).textContent || ''; };
      var k24Jono = koeJono;
      var k24Odotus = [
        ['Basso kysyi sinulta, millaisen pizzan toivot.', 'luukku-02', 0],
        ['Pahvi seurasi kaukoputkella koko tehdasta ja tiesi, mistä jokainen riiteli.', 'luukku-14', 0],
        ['Kokkiapina teki pizzoja liukuhihnalla.', 'luukku-18', 1],
        ['Pahvi toi joulupizzan reseptin.', 'luukku-23', 1],
        ['Poksi halasi P1-ZZ4:n lämpimäksi.', 'luukku-22', 2],
        ['Pahvi antoi P1-ZZ4:lle rakkaimman muistonsa.', 'luukku-22', 2]];
      if (k24Vaihe === 0) {
        todisteMitattu = true;
        nyky.todisteVaihe = 1;
        vaite(!nyky.jalkeenNaytetty, 'luukku 24: jälkeen-kuva näkyi ennen todisteita (P146)');
        vaite(k24Kortit.length === 6 && k24Lokerot.length === 3,
              'luukku ' + paiva + ': kortteja ' + k24Kortit.length + ' ja kysymyksiä ' + k24Lokerot.length);
        vaite(k24Kysym.map(function (x) { return x.textContent; }).join('|')
              === 'Kuka tietää, mitä muut toivovat?|Kuka osaa tehdä joulupizzaa?|Kuka haluaa jakaa?',
              'luukku ' + paiva + ': kysymykset eivät ole Kannen sanoilla (P146)');
        vaite(getComputedStyle(k24Rivi).display === 'none',
              'luukku ' + paiva + ': nimet näkyvät ennen kuin kortit on sijoitettu');
        if (ruudut && ruudut.osiot && ruudut.osiot.tehtava) {
          vaite(ruudut.osiot.tehtava.ohjeNimi === 'tehtava-24-1',
                'luukku ' + paiva + ': ohjeääni on ' + ruudut.osiot.tehtava.ohjeNimi + ' (P146)');
        }
        var k24r = k24.getBoundingClientRect();
        k24Kortit.concat(k24Lokerot, k24Kysym, k24Kuuntele).forEach(function (n) {
          var r = n.getBoundingClientRect();
          vaite(r.width >= 44 && r.height >= 44 && r.left >= k24r.left && r.right <= k24r.right,
                'luukku ' + paiva + ': «' + n.textContent.slice(0, 24) + '» on alle 44 px tai yli reunan');
        });
        /* Kysymyksen teksti puhuu. */
        k24Kysym.forEach(function (n, i) {
          var j = k24Jono(function () { n.click(); });
          vaite(j.join(',') === 'kysymys-24-' + (i + 1),
                'luukku ' + paiva + ': kysymyksen ' + (i + 1) + ' ääni on «' + j.join(',') + '» (P146)');
        });
        /* P147: kaiutin joka kysymyksessä, ja se soi myös kertojan ollessa pois. */
        vaite(k24Kuuntele.length === 3, 'luukku ' + paiva + ': kysymysten kaiuttimia on ' + k24Kuuntele.length + ' (P147)');
        k24Kuuntele.forEach(function (n, i) {
          var soi = [], aOli = tila.aani, sOli = NorsuAani.soita, kOli = NorsuAani.katkaise, katkesi = 0;
          tila.aani = false;
          NorsuAani.soita = function (x) { soi.push(x); return Promise.resolve(true); };
          NorsuAani.katkaise = function () { katkesi++; };
          try { n.click(); }
          finally { NorsuAani.soita = sOli; NorsuAani.katkaise = kOli; tila.aani = aOli; }
          vaite(soi.join(',') === 'kysymys-24-' + (i + 1) && katkesi > 0,
                'luukku ' + paiva + ': kaiutin ' + (i + 1) + ' soittaa «' + soi.join(',') + '» (P147)');
          vaite(!!n.querySelector('svg path') && n.getAttribute('aria-label') === 'Kuuntele kysymys ' + (i + 1),
                'luukku ' + paiva + ': kaiuttimella ' + (i + 1) + ' ei ole kuvaketta tai nimeä (P147)');
        });
        k24Lokerot[0].click();
        vaite(k24Pal() === 'Napauta ensin korttia.' && !k24Lokerot[0].querySelector('.todiste'),
              'luukku ' + paiva + ': lokero ilman korttia: «' + k24Pal() + '»');
        /* Kortti puhuu joka napautuksella ja pysyy valittuna. */
        k24Kortit.forEach(function (n, i) {
          vaite(n.textContent === k24Odotus[i][0]
                && n.querySelector('img').getAttribute('src') === 'kuvat/' + k24Odotus[i][1] + '.webp',
                'luukku ' + paiva + ': kortti ' + (i + 1) + ' on «' + n.textContent + '» (P146)');
          var im = n.querySelector('img').getBoundingClientRect(), ke = n.querySelector('.todiste__kehys').getBoundingClientRect();
          vaite(!im.height || (im.left <= ke.left + 1 && im.right >= ke.right - 1
                && im.top <= ke.top + 1 && im.bottom >= ke.bottom - 1),
                'luukku ' + paiva + ': kortin ' + (i + 1) + ' kuvarajaus jättää tyhjän reunan');
          var j = k24Jono(function () { n.click(); n.click(); });
          vaite(j.join(',') === 'todiste-24-' + (i + 1) + ',todiste-24-' + (i + 1),
                'luukku ' + paiva + ': kortin ' + (i + 1) + ' ääni on «' + j.join(',') + '» (P146)');
          vaite(k24.querySelectorAll('.todiste--valittu').length === 1
                && n.classList.contains('todiste--valittu'),
                'luukku ' + paiva + ': napautettu kortti ei ole ainoa valittu');
        });
        /* Väärä lokero ei ota korttia, mutta kortti pysyy valittuna. */
        k24Kortit.forEach(function (n, i) {
          n.click();
          [0, 1, 2].forEach(function (l) {
            if (l === k24Odotus[i][2]) return;
            k24Lokerot[l].click();
            vaite(!n.disabled && n.classList.contains('todiste--valittu'),
                  'luukku ' + paiva + ': kortti ' + (i + 1) + ' kelpasi väärän kysymyksen alle (P146)');
            vaite(k24Lokerot[l].classList.contains('todisteet--torju')
                  && !/väärin/i.test(k24Pal()) && k24Pal().length > 3,
                  'luukku ' + paiva + ': väärä lokero ei vastaa pehmeästi (P91): «' + k24Pal() + '»');
          });
        });
        k24Kortit.forEach(function (n, i) {
          vaite(getComputedStyle(k24Rivi).display === 'none',
                'luukku ' + paiva + ': nimet näkyvät, vaikka kortteja on sijoittamatta');
          n.click();
          k24Lokerot[k24Odotus[i][2]].click();
        });
        vaite(k24Lokerot.every(function (l) { return l.querySelectorAll('.todiste').length === 2; }),
              'luukku ' + paiva + ': joka kysymyksen alla ei ole kahta korttia (P146)');
        tehty = true;
      }
      else if (k24Vaihe === 1) {
        nyky.todisteVaihe = 2;
        vaite(getComputedStyle(k24Rivi).display !== 'none',
              'luukku ' + paiva + ': nimet eivät tule, kun kaikki kortit on sijoitettu');
        vaite(k24Nimet.map(function (n) { return n.textContent; }).join(',')
              === 'Basso,Poksi,kokkiapina,Pahvi,sinä',
              'luukku ' + paiva + ': vaihtoehdot ovat ' + k24Nimet.length + ' (P146)');
        k24Nimet.forEach(function (n) {
          if (n.textContent === 'Pahvi') return;
          var j = k24Jono(function () { n.click(); });
          vaite(j.join(',') === 'tehtava-24-vaara'
                && k24Pal() === 'Hän sopii yhteen kysymykseen. Kuka sopii kaikkiin kolmeen?',
                'luukku ' + paiva + ': «' + n.textContent + '»: ääni «' + j.join(',') + '», teksti «' + k24Pal() + '» (P146)');
          vaite(!n.disabled && !k24.querySelector('.nappi--lopeta'),
                'luukku ' + paiva + ': «' + n.textContent + '» kelpasi joulupukiksi (P146)');
        });
        k24Nimet[3].click();
        var k24Lopeta = k24.querySelector('.nappi--lopeta');
        vaite(!!k24Lopeta && k24Nimet[3].classList.contains('valinta--valittu'),
              'luukku ' + paiva + ': Pahvi ei kelpaa joulupukiksi (P146)');
        vaite(k24Kuuntele.every(function (n) { return getComputedStyle(n).display === 'none'; }),
              'luukku ' + paiva + ': kaiutin jää ratkaisuun (P147)');
        vaite(!k24.querySelector('.sailyta button:not([disabled])'),
              'luukku ' + paiva + ': ratkaisuun jäi toimivia nappeja');
        vaite(!k24.classList.contains('vuoro--tehty'), 'luukku ' + paiva + ': tarina jatkui ilman lasta (P57)');
        if (k24Lopeta) k24Lopeta.click();
        tehty = true;
      }
      else { tehty = true; }
    }
    else if (sisus.querySelector('.vuoro:not(.vuoro--tehty) .lahja')
             && !sisus.querySelector('.lahja__valitsin')) {
      /* P146: joulupukin lahja. Toiveen kanssa paketti avautuu valmiina;
         ilman sitä täytteet valitsee `toivepizza`n oma haara. */
      var g24 = sisus.querySelector('.vuoro:not(.vuoro--tehty)');
      var g24Paketti = g24.querySelector('.lahja__paketti');
      var g24Kuva = function () { return g24Paketti.querySelector('img').getAttribute('src'); };
      if (!nyky.lahjaVaihe) {
        nyky.lahjaVaihe = 1;
        lahjaMitattu = true;
        vaite(nyky.jalkeenNaytetty, 'luukku 24: jälkeen-kuva ei näkynyt ennen lahjaa (P146)');
        var g24Oli = tila.toive, g24Jono = koeJono(function () {
          [1, 2, 3, 4].forEach(function (n) {
            vaite(g24Kuva() === 'kuvat/luukku-24-lahja-' + n + '.webp',
                  'luukku ' + paiva + ': ' + (n - 1) + ' napautuksen jälkeen paketti on ' + g24Kuva() + ' (P146)');
            vaite(!!g24.querySelector('.lahja__pizza') === (n === 4),
                  'luukku ' + paiva + ': pizza näkyy väärällä napautuksella (' + (n - 1) + ', P146)');
            if (n < 4) g24Paketti.click();
          });
        });
        var g24Pizza = g24.querySelector('.lahja__pizza').getBoundingClientRect();
        var g24r = g24Paketti.getBoundingClientRect();
        vaite(g24Pizza.width > 100 && g24Pizza.left >= g24r.left && g24Pizza.right <= g24r.right
              && g24Pizza.top >= g24r.top && g24Pizza.bottom <= g24r.bottom,
              'luukku ' + paiva + ': pizza ei ole paketin päällä (P146)');
        if (g24Oli) {
          vaite(!g24.querySelector('.lahja__valitsin'),
                'luukku ' + paiva + ': täytteitä kysytään, vaikka toive on muistissa (P146)');
          vaite(g24Jono.join(',') === ['lahja-24-1'].concat(JOULUJAETTU.taytteidenAanet(g24Oli),
                                                          ['lahja-24-2']).join(','),
                'luukku ' + paiva + ': lahjan ääni on «' + g24Jono.join(',') + '» (P146)');
          vaite(g24.querySelectorAll('.lahja__pizza .pohja__tayte').length === g24Oli.length * 8,
                'luukku ' + paiva + ': pizzassa ei ole kahdeksaa palaa täytettä kohti (P147)');
          vaite((g24.querySelector('.palaute').textContent || '') === 'Pizza, jossa on ' + luettelo(g24Oli)
                + '. Juuri sitä sinä toivoit jo joulukuun toisena päivänä.',
                'luukku ' + paiva + ': lahjan teksti on «' + g24.querySelector('.palaute').textContent + '»');
          vaite(!!g24.querySelector('.nappi--lopeta') && !g24.classList.contains('vuoro--tehty'),
                'luukku ' + paiva + ': lahjan jälkeen lapsi ei jatka itse (P57)');
        } else {
          lahjaValitsinMitattu = !!g24.querySelector('.lahja__valitsin')
            && !g24.querySelector('.pohja__tayte') && !g24Jono.length;
        }
        /* PELKKÄ POHJA ON TOIVE: tyhjä lista ei saa avata valitsinta. */
        var g24Koe = document.createElement('div'), g24Nimet = [];
        TEHTAVAT.lahja(g24Koe, { kuvat: ['luukku-24-lahja-1.webp'], sanat: {}, vastaukset: { avattu: '{TOIVE}' } },
          nyky.luukku, function () {}, { taytteet: T.taytteet, toive: function () { return []; },
            toiveLuukusta2: function () { return true; }, soitaSanat: function (n) { g24Nimet = n; } });
        [1, 2, 3].forEach(function () { g24Koe.querySelector('.lahja__paketti').click(); });
        vaite(!g24Koe.querySelector('.lahja__valitsin')
              && g24Nimet.join(',') === 'lahja-24-1,taytteet/pelkka-pohja,lahja-24-2',
              'luukku ' + paiva + ': pelkkä pohja ei kelpaa toiveeksi (' + g24Nimet.join(',') + ')');
        /* P147: lahja omassa kappaleessa. ⚠️ ODOTUKSET KIRJOITETTU TÄHÄN. */
        var g24Data = nyky.luukku.osat.filter(function (x) { return x.laji === 'lahja' || x.tehtava === 'lahja'; })[0];
        var g24Tee = function (toive, luukusta2) {
          var p = document.createElement('div'), u = { p: p, nimet: [], toive: toive };
          TEHTAVAT.lahja(p, g24Data, nyky.luukku, function () {}, { taytteet: T.taytteet,
            toive: function () { return u.toive; }, tallennaToive: function (a) { u.toive = a.slice(); },
            toiveLuukusta2: function () { return luukusta2; }, soitaSanat: function (n) { u.nimet = n; } });
          [1, 2, 3].forEach(function () { p.querySelector('.lahja__paketti').click(); });
          u.palat = function () { return Array.prototype.slice.call(p.querySelectorAll('.lahja__pizza .pohja__tayte')); };
          u.teksti = function () { return p.querySelector('.palaute').textContent; };
          return u;
        };
        var g24Kaksi = g24Tee([2, 8], true), g24P = g24Kaksi.palat();
        var g24Laji = g24P.map(function (x) { return x.getAttribute('src') || x.style.background; });
        var g24Eka = g24Laji.filter(function (x) { return x === g24Laji[0]; }).length;
        vaite(g24P.length === 16 && g24Eka === 8, 'luukku ' + paiva + ': kahdella täytteellä paloja on '
              + g24P.length + ', ensimmäistä ' + g24Eka + ' (P147)');
        vaite(g24Laji.slice(0, 8).some(function (x) { return x !== g24Laji[0]; }),
              'luukku ' + paiva + ': täytteet ovat lahjapizzassa omissa renkaissaan (P147)');
        [g24P, g24Tee([3], true).palat(), g24Tee([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], true).palat()].forEach(function (l) {
          var koot = l.map(function (x) { return parseFloat(x.style.width); });
          vaite(l.every(function (x, i) {
            var dx = parseFloat(x.style.left) - 50, dy = parseFloat(x.style.top) - 50;
            return Math.sqrt(dx * dx + dy * dy) + koot[i] / 2 <= 37.5;
          }), 'luukku ' + paiva + ': lahjapizzan pala on yli 75 %:n säteestä (' + l.length + ' palaa, P147)');
          var isoin = Math.max.apply(null, koot), pienin = Math.min.apply(null, koot);
          vaite(isoin / pienin > 1.05 && isoin / pienin < 1.23,
                'luukku ' + paiva + ': palojen koko ei vaihtele ±10 % (' + (isoin / pienin).toFixed(2) + ', P147)');
        });
        vaite(g24Tee([2, 8], true).p.querySelector('.lahja__pizza').innerHTML
              === g24Kaksi.p.querySelector('.lahja__pizza').innerHTML,
              'luukku ' + paiva + ': lahjapizza ei ole joka kerta sama (P147)');
        /* Pizza vasta luukussa 24: ei «toivoit jo joulukuun toisena päivänä». */
        var g24Uusi = g24Tee(null, true);
        g24Uusi.p.querySelector('.tayte').click();
        g24Uusi.p.querySelector('.pohja--toive').dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
        Array.prototype.filter.call(g24Uusi.p.querySelectorAll('button'), function (x) {
          return x.textContent === 'Valmis'; })[0].click();
        vaite(g24Uusi.toive && g24Uusi.toive.length === 1 && g24Uusi.palat().length === 8,
              'luukku ' + paiva + ': paketissa tehdyssä pizzassa on ' + g24Uusi.palat().length + ' palaa (P147)');
        [g24Uusi, g24Tee([3], false)].forEach(function (u) {
          vaite(u.nimet[0] === 'lahja-24-1' && u.nimet.length === 2 && u.nimet.indexOf('lahja-24-2') < 0
                && u.teksti() === 'Pizza, jossa on ' + luettelo(u.toive) + '.',
                'luukku ' + paiva + ': luukussa 24 tehdystä pizzasta sanotaan «' + u.teksti() + '» ('
                + u.nimet.join(',') + ', P147)');
        });
        vaite(apuvalineet().toiveLuukusta2() === koettu(2), 'luukku 24: toiveen alkuperä on väärä (P147)');
        tehty = true;
      }
      else {
        var g24Lopeta = g24.querySelector('.nappi--lopeta');
        vaite(!!g24Lopeta, 'luukku ' + paiva + ': avatun lahjan jälkeen ei ole «Jatka tarinaa» -nappia');
        if (g24Lopeta) g24Lopeta.click();
        tehty = true;
      }
    }
    else if (sisus.querySelector('.aikajana__paikka')) {
      /* Luukku 16: jarjesta nelja kuvaa — ja se on koko tehtava.
         ⛔ Toinen vaihe («etsi sama vino kulma») poistettiin 16.12.2026
         (Marko: joka kuvassa on ilmeisesti sama laatikko). */
      var kuvat14 = uudet('.valokuvat__pakka .valokuva');
      var paikat14 = Array.prototype.slice.call(sisus.querySelectorAll('.aikajana__paikka'));
      var vaihe14 = nyky.valokuvaVaihe || 0;
      var ika = function (n) { return parseInt(n.getAttribute('data-ika'), 10); };

      if (vaihe14 === 0) {
        valokuvaMitattu = true;
        vaite(kuvat14.length === 4,
              'luukku ' + paiva + ': valokuvia ei ole nelja (' + kuvat14.length + ')');
        vaite(paikat14.length === 4,
              'luukku ' + paiva + ': aikajanalla ei ole nelja paikkaa (' + paikat14.length + ')');
        vaite(sisus.querySelectorAll('.aikajana__paikka--taynna').length === 0,
              'luukku ' + paiva + ': aikajanalla on kuvia ennen lapsen napautusta');
        /* ⛔ PAKKA SEKOITETTU (Marko 16.12.2026): yksikaan kuva ei saa olla
           valmiiksi kohdallaan, muuten lapsi napauttaa vain vasemmalta
           oikealle. Jarjestys luetaan DOMista, koska lapsi nakee sen. */
        var kohdallaan14 = kuvat14.filter(function (n, j) { return ika(n) === j + 1; });
        vaite(kohdallaan14.length === 0,
              'luukku ' + paiva + ': pakassa on kuvia valmiiksi kohdallaan ('
              + kuvat14.map(ika).join(',') + ')');
        /* ⚠️ TAHALLAAN VAARA KUVA ENSIN: ainoa kohta, jossa maailma
           kieltaytyy — ja siksi ainoa paikka, jossa «vaarin» voisi livahtaa. */
        var vaara14 = kuvat14.filter(function (n) { return ika(n) !== 1; })[0];
        vaara14.click();
        var pal14 = sisus.querySelector('.palaute');
        vaite(pal14 && pal14.textContent.length > 3,
              'luukku ' + paiva + ': vaara kuva ei sano mitaan');
        vaite(pal14 && pal14.textContent.toLowerCase().indexOf('vaarin') < 0
              && pal14.textContent.toLowerCase().indexOf('v\u00e4\u00e4rin') < 0,
              'luukku ' + paiva + ': vaarasta kuvasta sanotaan «vaarin»: '
              + (pal14 || {}).textContent);
        vaite(sisus.querySelectorAll('.aikajana__paikka--taynna').length === 0,
              'luukku ' + paiva + ': vaara kuva jai aikajanalle');
        nyky.valokuvaVaihe = 1;
        tehty = true;
      }
      else if (vaihe14 === 1) {
        for (var i14 = 1; i14 <= 4; i14++) {
          var oikea14 = uudet('.valokuvat__pakka .valokuva').filter(function (n) {
            return ika(n) === i14;
          })[0];
          if (oikea14) oikea14.click();
        }
        vaite(sisus.querySelectorAll('.aikajana__paikka--taynna').length === 4,
              'luukku ' + paiva + ': oikea jarjestys ei tayttanyt aikajanaa ('
              + sisus.querySelectorAll('.aikajana__paikka--taynna').length + ')');
        /* Jarjestys luetaan DOMista: paikka 1 on vanhin. */
        var jarjestys14 = Array.prototype.slice
          .call(sisus.querySelectorAll('.aikajana__paikka'))
          .map(function (x) { return x.classList.contains('aikajana__paikka--taynna'); });
        vaite(jarjestys14.every(function (x) { return x; }),
              'luukku ' + paiva + ': aikajanalle jai tyhja paikka');
        /* ⛔ EI TOISTA VAIHETTA (Marko 16.12.2026): jarjestys paattaa
           tehtavan. Ohjerivi ei vaihdu, kulmia ei tule, lopetusnappi tulee. */
        vaite(sisus.querySelectorAll('.kulmapiste').length === 0,
              'luukku ' + paiva + ': j\u00e4rjest\u00e4misen j\u00e4lkeen tuli taas '
              + 'kulmien etsint\u00e4 (' + sisus.querySelectorAll('.kulmapiste').length + ')');
        var ohje14 = sisus.querySelector('.vuoro:not(.vuoro--tehty) .vuoro__ohje, .vuoro__ohje');
        vaite(!ohje14 || /J\u00e4rjest\u00e4/.test(ohje14.textContent),
              'luukku ' + paiva + ': ohjerivi vaihtui j\u00e4rjest\u00e4misen j\u00e4lkeen: '
              + (ohje14 || {}).textContent);
        vaite(!!sisus.querySelector('.nappi--lopeta'),
              'luukku ' + paiva + ': j\u00e4rjest\u00e4minen ei p\u00e4\u00e4tt\u00e4nyt teht\u00e4v\u00e4\u00e4 '
              + '(lopetusnappia ei tullut)');
        /* P124: luukun oma ohjeaani. Ruututilassa soitettu ohje jaa osion
           `ohjeNimi`-kenttaan (kuten luukussa 10), joten se on mitattavissa.
           ⚠️ VAIN JOS TIEDOSTO ON: `soitaLuukunOhje` kysyy `onkoAani`lta. */
        if (ruudut && ruudut.osiot && ruudut.osiot.tehtava) {
          vaite(ruudut.osiot.tehtava.ohjeNimi === 'tehtava-' + nro(paiva) + '-1',
                'luukku ' + paiva + ': tehtavan ohjeaani ei soinut ('
                + ruudut.osiot.tehtava.ohjeNimi + ', P124)');
        }
        nyky.valokuvaVaihe = 3;
        tehty = true;
      }
      else { tehty = true; }
    }
    else if (sisus.querySelector('.vuoro:not(.vuoro--tehty) .paneeli17')) {
      /* ⚠️ LUUKKU 17 (P126): PARISTOT ROBOTIN RINTALUUKKUUN. Kavelija tekee
         sen, mita lapsi tekee vaarin — vajaa lokero, liikaa virtaa, taysi
         lokero — koska juuri niissa saanto «taynna tai tyhja» joko pitaa
         tai ei. Ja se mittaa KIERROKSEN VAIHDON: paristot jaavat lokeroihin,
         ja naytto vaihtuu vasta pidon jalkeen.
         ⚠️ Vain AKTIIVINEN vuoro: valmis paneeli jaa kuittaukseen
         (`sailyta`), eika haara saa osua siihen. */
      var data17 = null;
      nyky.luukku.osat.forEach(function (x) { if (x.tehtava === 'paristot') data17 = x; });
      var K17 = (data17 && data17.kierrokset) || [];
      var kortti17 = sisus.querySelector('.vuoro:not(.vuoro--tehty)');
      var lok17 = Array.prototype.slice.call(kortti17.querySelectorAll('.paneeli17__lokero'));
      var laat17 = kortti17.querySelector('.paristot17');
      var vaihe17p = nyky.paristoVaihe || 0;
      var klik17 = function (el) {
        if (el) el.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      };
      var lokerossa17 = function (i) { return parseInt(lok17[i].getAttribute('data-n'), 10); };
      var tila17 = function () { return lok17.map(function (n, i) { return lokerossa17(i); }).join(','); };
      var laatikossa17 = function () {
        return laat17 ? laat17.querySelectorAll('.paristot17__nappi').length : 0;
      };
      var valot17 = function () {
        return Array.prototype.slice.call(kortti17.querySelectorAll('.paneeli17__lamppu'))
          .map(function (l) { return l.classList.contains('paneeli17__lamppu--palaa') ? 1 : 0; })
          .join('');
      };
      var rivit17 = function () {
        return Array.prototype.slice.call(kortti17.querySelectorAll('.paristonaytto__rivi'));
      };
      var pal17 = function () { return kortti17.querySelector('.palaute'); };
      /* Vilkkuvat (ylimääräiset) paristot lokeroittain, esim. '0010'. */
      var ylimaara17 = function () {
        return lok17.map(function (n, i) {
          var omat = kortti17.querySelectorAll('.paneeli17__paristo--nakyy.paneeli17__paristo--ylimaara');
          var nro17 = 0;
          Array.prototype.forEach.call(omat, function (p) {
            var r = p.getBoundingClientRect(), b = n.getBoundingClientRect();
            if (r.left + r.width / 2 >= b.left && r.left + r.width / 2 <= b.right) nro17 += 1;
          });
          return nro17;
        }).join('');
      };
      var eiVaarin17 = function (hetki) {
        var p = pal17();
        vaite(p && p.textContent.length > 3,
              'luukku ' + paiva + ': ' + hetki + ' ei sano mitään');
        vaite(!p || !/väärin/i.test(p.textContent),
              'luukku ' + paiva + ': ' + hetki + ' sanoo «väärin»: ' + (p || {}).textContent);
      };
      /* Paristo laatikosta lokeroon napauttamalla: valinta PYSYY, joten
         ensimmainen napautus valitsee vain, jos mitaan ei ole valittuna. */
      var valitseLaatikko17 = function () {
        if (!laat17.querySelector('.paristo17--valittu')) klik17(laat17.querySelector('.paristot17__nappi'));
      };
      /* ⚠️ HAIVYTYS POIS MITTAUKSEN AJAKSI (sama kuin lyhdyssa yllä).
         📐 Mitattu 16.12.: kokeen selaimessa siirtyma ei etene, ja 17
         kuvaa 19:sta kertoi lapinakyvyydeksi alle 0,9 viela askelia
         myohemmin. Mitataan saantoa, ei animaation hetkea. */
      var nakyvyys17 = function (x) {
        var s = x.style.transition;
        x.style.transition = 'none';
        var o = parseFloat(getComputedStyle(x).opacity);
        x.style.transition = s;
        return o;
      };
      /* Ohje- ja kierrosaanet (P126, nauha 97). Ruututilassa soitettu ohje
         jaa osion `ohjeNimi`-kenttaan (kuten luukuissa 15 ja 16, P124).
         ⚠️ VAIN JOS TIEDOSTO ON: `onkoAani` kysyy sen ennen soittoa. */
      var aani17 = function (odotettu, hetki) {
        if (!(ruudut && ruudut.osiot && ruudut.osiot.tehtava)) return;
        vaite(ruudut.osiot.tehtava.ohjeNimi === odotettu,
              'luukku ' + paiva + ': ' + hetki + ' ei soinut ('
              + ruudut.osiot.tehtava.ohjeNimi + ', odotettiin ' + odotettu + ')');
      };
      var odotaKierros17 = function (seuraava) {
        nyky.paristoVaihe = seuraava;
        /* 🔴 OMA AJASTIN, EI `tehty = true`: pito on 1,5 s, ja ketjun 260 ms
           askeleet sotisivat 60 askeleen rajan luukun muilta osilta. */
        setTimeout(function () { toimi(paiva, askel + 1, valmis); }, 1800);
      };

      if (vaihe17p === 0) {
        paristotMitattu = true;
        vaite(lok17.length === 4
              && lok17.map(function (n) { return n.getAttribute('data-koko'); }).join(',') === '8,4,2,1',
              'luukku ' + paiva + ': lokerot eivät ole 8, 4, 2 ja 1 ('
              + lok17.map(function (n) { return n.getAttribute('data-koko'); }).join(',') + ', P126)');
        vaite(laatikossa17() === 15,
              'luukku ' + paiva + ': laatikossa ei ole viittätoista paristoa (' + laatikossa17() + ')');
        vaite(K17.length === 4,
              'luukku ' + paiva + ': kierroksia ei ole neljä (' + K17.length + ', P126)');
        var r0 = rivit17();
        vaite(r0.length === 1 && K17[0]
              && r0[0].textContent.indexOf(K17[0].nimi) >= 0
              && r0[0].textContent.indexOf(String(K17[0].maara)) >= 0,
              'luukku ' + paiva + ': näyttö ei kerro ensimmäistä osaa ja määrää ('
              + r0.map(function (r) { return r.textContent; }).join(' | ') + ')');
        vaite(valot17() === '0000',
              'luukku ' + paiva + ': valoja palaa ennen yhtään paristoa (' + valot17() + ')');
        /* Sammunut valo ja tyhja reika: kuvat ovat paneelissa valmiina,
           joten piilossa olon on oltava tyylin, ei puuttuvan kuvan, ansiota. */
        var naky0 = Array.prototype.slice.call(kortti17.querySelectorAll(
          '.paneeli17__lamppu, .paneeli17__paristo')).filter(function (x) {
            return nakyvyys17(x) > 0.1;
          });
        vaite(naky0.length === 0,
              'luukku ' + paiva + ': ' + naky0.length + ' sammunutta valoa tai tyhjän '
              + 'reiän paristoa näkyy ennen yhtään paristoa');
        /* ⛔ P126: «ykkösiä ja nollia ei näytetä lapselle». */
        var teksti17p = (kortti17.innerText || '');
        vaite(!/[01]{4}/.test(teksti17p.replace(/\s+/g, '')),
              'luukku ' + paiva + ': ruudulla näkyy binääriluku: ' + teksti17p);
        vaite(lok17.every(function (n) { return !(n.textContent || '').trim(); }),
              'luukku ' + paiva + ': lokeroon on kirjoitettu jotain');
        /* P76: paneeli kortin sisällä, valot ja paristot paneelin sisällä. */
        var pan17 = kortti17.querySelector('.paneeli17').getBoundingClientRect();
        var kr17 = kortti17.getBoundingClientRect();
        vaite(pan17.left >= kr17.left - 1 && pan17.right <= kr17.right + 1 && pan17.width > 200,
              'luukku ' + paiva + ': paneeli ei mahdu korttiin (' + Math.round(pan17.left) + '–'
              + Math.round(pan17.right) + ' vs. ' + Math.round(kr17.left) + '–' + Math.round(kr17.right) + ')');
        var ulos17 = Array.prototype.slice
          .call(kortti17.querySelectorAll('.paneeli17__lamppu, .paneeli17__paristo'))
          .filter(function (x) {
            var r = x.getBoundingClientRect();
            return r.left < pan17.left - 1 || r.right > pan17.right + 1
                || r.top < pan17.top - 1 || r.bottom > pan17.bottom + 1;
          });
        vaite(ulos17.length === 0,
              'luukku ' + paiva + ': ' + ulos17.length + ' valoa tai paristoa paneelin ulkopuolella');
        /* Lokeron kosketusala (P62 kohta 9). */
        var kapein17 = Math.min.apply(null, lok17.map(function (n) { return n.getBoundingClientRect().width; }));
        vaite(kapein17 >= 36,
              'luukku ' + paiva + ': kapein lokero on vain ' + Math.round(kapein17) + ' px leveä');
        /* Tyhjä lokero ilman valintaa ei tee mitään — se pyytää paristoa. */
        klik17(lok17[0]);
        vaite(tila17() === '0,0,0,0' && laatikossa17() === 15,
              'luukku ' + paiva + ': tyhjä lokero otti pariston ilman valintaa (' + tila17() + ')');
        eiVaarin17('tyhjän lokeron napautus');
        /* VAJAA LOKERO: valo välkähtää eikä jää palamaan. */
        valitseLaatikko17();
        klik17(lok17[2]);
        vaite(lokerossa17(2) === 1 && laatikossa17() === 14,
              'luukku ' + paiva + ': paristo ei siirtynyt lokeroon (' + tila17() + ')');
        vaite(valot17() === '0000',
              'luukku ' + paiva + ': vajaan lokeron valo palaa (' + valot17() + ', P126)');
        vaite(!!kortti17.querySelector('.paneeli17__lamppu--valkahtaa'),
              'luukku ' + paiva + ': vajaan lokeron valo ei välkähdä (P126)');
        /* Tavallinen täyttäminen ei vilku: valot eivät vielä riitä, joten
           vajaan lokeron paristo ei ole ylimääräinen (Marko 18.12.). */
        vaite(ylimaara17() === '0000',
              'luukku ' + paiva + ': paristo vilkkuu, vaikka valot eivät vielä riitä ('
              + ylimaara17() + ')');
        /* Valinta pysyy: seuraava napautus lokeroon tuo seuraavan pariston. */
        vaite(!!laat17.querySelector('.paristo17--valittu'),
              'luukku ' + paiva + ': valinta ei pysynyt laatikossa — kahdeksikko vaatisi '
              + 'kuusitoista napautusta');
        nyky.paristoVaihe = 1;
        tehty = true;
      }
      else if (vaihe17p === 1) {
        aani17('tehtava-' + nro(paiva) + '-1', 'tehtävän ohjeääni');
        /* Nelonen ja ykkönen täyteen, mutta kakkonen jää vajaaksi: 4 + 1 = 5
           palaa, eikä kierros silti saa valmistua. */
        valitseLaatikko17();
        for (var a17 = 0; a17 < 4; a17++) klik17(lok17[1]);
        /* Kakkosen välkähdys vaihe 0:sta pois, jotta seuraava väite mittaa
           juuri ykkösen siirron jälkeistä välkähdystä. */
        var lamput17 = kortti17.querySelectorAll('.paneeli17__lamppu');
        lamput17[2].classList.remove('paneeli17__lamppu--valkahtaa');
        klik17(lok17[3]);
        vaite(tila17() === '0,4,1,1' && valot17() === '0101',
              'luukku ' + paiva + ': nelonen ja ykkönen eivät täyttyneet (' + tila17()
              + ', valot ' + valot17() + ')');
        vaite(rivit17().length === 1
              && !kortti17.querySelector('.paristonaytto--valmis'),
              'luukku ' + paiva + ': kierros valmistui, vaikka yksi lokero on vajaa (P126)');
        /* 🔴 VALOT RIITTÄVÄT, MUTTA VAJAA LOKERO ESTÄÄ (palaute 17.12.2026,
           ks. `arvioi` tehtavat.js:ssä). Lapsi luulee olevansa valmis:
           vajaa valo välkähtää, palaute sanoo esteen, ja laatikon valinta
           purkautuu, jotta vajaan lokeron napautus ottaa eikä lisää. */
        vaite(lamput17[2].classList.contains('paneeli17__lamppu--valkahtaa'),
              'luukku ' + paiva + ': valot riittävät, mutta vajaan lokeron valo ei välkähtänyt');
        vaite(pal17() && data17 && data17.vastaukset
              && pal17().textContent === data17.vastaukset.vajaaEste,
              'luukku ' + paiva + ': valot riittävät, mutta palaute ei kerro vajaasta lokerosta ('
              + (pal17() || {}).textContent + ')');
        vaite(!laat17.querySelector('.paristo17--valittu'),
              'luukku ' + paiva + ': laatikon paristo jäi valituksi, vaikka vain vajaa lokero estää');
        /* YLIMÄÄRÄINEN PARISTO VILKKUU (Marko 18.12.: «vilkkua tai hehkua»):
           vain vajaan kakkosen paristo, ei täysien lokeroiden. Luokka yksin
           ei todista mitään, joten myös hehku mitataan tyylistä. */
        vaite(ylimaara17() === '0010',
              'luukku ' + paiva + ': ylimääräinen paristo ei vilku tai väärä vilkkuu ('
              + ylimaara17() + ', odotettiin 0010)');
        var ylip17 = kortti17.querySelector('.paneeli17__paristo--nakyy.paneeli17__paristo--ylimaara');
        vaite(!!ylip17 && /drop-shadow/.test(getComputedStyle(ylip17).filter || ''),
              'luukku ' + paiva + ': ylimääräisen pariston hehku ei näy (luokka on, tyyli ei)');
        klik17(lok17[2]);
        vaite(tila17() === '0,4,1,1'
              && !!kortti17.querySelector('.paneeli17__paristo.paristo17--valittu'),
              'luukku ' + paiva + ': vajaan lokeron napautus ei nostanut sen paristoa ('
              + tila17() + ')');
        klik17(lok17[2]);                 // sama lokero uudelleen: valinta pois
        /* Liikaa: kakkonen täyteen → 4 + 2 + 1 = 7. */
        valitseLaatikko17();
        klik17(lok17[2]);
        vaite(ylimaara17() === '0000',
              'luukku ' + paiva + ': vilkunta jäi, vaikka vajaata lokeroa ei enää ole ('
              + ylimaara17() + ')');
        vaite(valot17() === '0111' && rivit17().length === 1
              && !kortti17.querySelector('.paristonaytto--valmis'),
              'luukku ' + paiva + ': liika virta kelpasi (' + valot17() + ')');
        eiVaarin17('liika virta');
        /* Täyden lokeron napautus valinnan aikana VALITSEE sen pariston. */
        klik17(lok17[2]);
        vaite(lokerossa17(2) === 2
              && !!kortti17.querySelector('.paneeli17__paristo.paristo17--valittu'),
              'luukku ' + paiva + ': täyden lokeron napautus ei valinnut sen paristoa ('
              + tila17() + ')');
        klik17(laat17);
        klik17(laat17);
        vaite(tila17() === '0,4,0,1',
              'luukku ' + paiva + ': kakkonen ei tyhjentynyt laatikkoon (' + tila17() + ')');
        vaite(!!kortti17.querySelector('.paristonaytto--valmis')
              && !!kortti17.querySelector('.palaute--iloinen'),
              'luukku ' + paiva + ': 4 + 1 ei valmistanut ensimmäistä kierrosta');
        /* Pidon aikana kosketus odottaa. */
        valitseLaatikko17();
        klik17(lok17[0]);
        vaite(tila17() === '0,4,0,1',
              'luukku ' + paiva + ': lokero otti pariston kierroksen vaihdon aikana');
        odotaKierros17(2);
        return;
      }
      else if (vaihe17p === 2) {
        aani17('tehtava-' + nro(paiva) + '-kierros-1', 'ensimmäisen kierroksen ääni');
        var r2 = rivit17();
        vaite(r2.length === 2 && r2[0].classList.contains('paristonaytto__rivi--valmis')
              && K17[1] && r2[1].textContent.indexOf(K17[1].nimi) >= 0
              && r2[1].textContent.indexOf(String(K17[1].maara)) >= 0,
              'luukku ' + paiva + ': näyttö ei siirtynyt toiseen kierrokseen ('
              + r2.map(function (r) { return r.textContent; }).join(' | ') + ')');
        vaite(tila17() === '0,4,0,1',
              'luukku ' + paiva + ': paristot eivät jääneet lokeroihin kierroksen vaihtuessa ('
              + tila17() + ')');
        /* ---- VETO kosketuksella: laatikosta kakkoseen (P75) ---- */
        kortti17.querySelector('.paneeli17').scrollIntoView({ block: 'center' });
        var veto17 = laat17.querySelector('.paristot17__nappi');
        var keski17 = function (el) {
          var r = el.getBoundingClientRect();
          return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
        };
        var os17 = function (el, tyyppi, piste) {
          el.dispatchEvent(new PointerEvent(tyyppi, { bubbles: true, cancelable: true,
            pointerId: 17, pointerType: 'touch', isPrimary: true, button: 0,
            clientX: piste.x, clientY: piste.y }));
        };
        var va17 = keski17(veto17), vb17 = keski17(lok17[2]);
        os17(veto17, 'pointerdown', va17);
        os17(document, 'pointermove', { x: (va17.x + vb17.x) / 2, y: (va17.y + vb17.y) / 2 });
        os17(document, 'pointermove', vb17);
        os17(document, 'pointerup', vb17);
        nyky.paristoVaihe = 21;
        tehty = true;
      }
      else if (vaihe17p === 21) {
        vaite(lokerossa17(2) === 1,
              'luukku ' + paiva + ': vetämällä paristo ei siirtynyt lokeroon (' + tila17() + ')');
        vaite(!document.querySelector('.paristo17--haamu'),
              'luukku ' + paiva + ': vedon haamukuva jäi ruudulle');
        valitseLaatikko17();
        klik17(lok17[2]);                 // 4 + 2 + 1 = 7
        klik17(lok17[3]);                 // täysi: valitsee
        klik17(laat17);                   // 4 + 2 = 6
        vaite(tila17() === '0,4,2,0' && !!kortti17.querySelector('.paristonaytto--valmis'),
              'luukku ' + paiva + ': 4 + 2 ei valmistanut toista kierrosta (' + tila17() + ')');
        odotaKierros17(3);
        return;
      }
      else if (vaihe17p === 3) {
        aani17('tehtava-' + nro(paiva) + '-kierros-2', 'toisen kierroksen ääni');
        valitseLaatikko17();
        for (var b17 = 0; b17 < 8; b17++) klik17(lok17[0]);   // 8 + 4 + 2 = 14
        vaite(valot17() === '1110' && !kortti17.querySelector('.paristonaytto--valmis'),
              'luukku ' + paiva + ': kahdeksikko ei täyttynyt tai 14 kelpasi (' + valot17() + ')');
        klik17(lok17[1]);                 // täysi nelonen: valitsee
        for (var c17 = 0; c17 < 4; c17++) klik17(laat17);
        vaite(tila17() === '8,0,2,0',
              'luukku ' + paiva + ': valinta ei pysynyt nelosessa tyhjennettäessä (' + tila17() + ')');
        eiVaarin17('vajaa virta');
        valitseLaatikko17();
        klik17(lok17[3]);                 // 8 + 2 + 1 = 11
        vaite(!!kortti17.querySelector('.paristonaytto--valmis'),
              'luukku ' + paiva + ': 8 + 2 + 1 ei valmistanut kolmatta kierrosta (' + tila17() + ')');
        odotaKierros17(4);
        return;
      }
      else if (vaihe17p === 4) {
        aani17('tehtava-' + nro(paiva) + '-kierros-3', 'kolmannen kierroksen ääni');
        valitseLaatikko17();
        for (var d17 = 0; d17 < 4; d17++) klik17(lok17[1]);   // 15
        vaite(valot17() === '1111',
              'luukku ' + paiva + ': kaikki valot eivät pala lopussa (' + valot17() + ')');
        /* Luokka yksin ei todista mitaan, jos tyyli ei nayta sita. */
        var nakyvat17 = Array.prototype.slice.call(kortti17.querySelectorAll(
          '.paneeli17__lamppu--palaa, .paneeli17__paristo--nakyy'));
        var himmeat17 = nakyvat17.filter(function (x) { return !(nakyvyys17(x) > 0.9); });
        vaite(nakyvat17.length === 4 + 15 && himmeat17.length === 0,
              'luukku ' + paiva + ': palava valo tai lokeron paristo ei näy ('
              + himmeat17.length + ' himmeää, ' + nakyvat17.length + ' näkyväksi merkittyä)');
        var r4 = rivit17();
        vaite(r4.length === 4 && r4.every(function (r) {
                return r.classList.contains('paristonaytto__rivi--valmis'); }),
              'luukku ' + paiva + ': näytöllä ei ole neljää valmista riviä (P77)');
        vaite(lok17.every(function (n) { return n.disabled; }),
              'luukku ' + paiva + ': lokerot jäivät painettaviksi valmiin työn jälkeen');
        vaite(!kortti17.querySelector('.paristot17'),
              'luukku ' + paiva + ': tyhjä paristolaatikko jäi ruudulle');
        vaite(!!kortti17.querySelector('.nappi--lopeta'),
              'luukku ' + paiva + ': täysi virta ei tuonut lopetusnappia');
        nyky.paristoVaihe = 5;
        tehty = true;
      }
      else { tehty = true; }
    }
    else if (sisus.querySelector('.vuoro:not(.vuoro--tehty) .leikkuulauta')) {
      /* ⚠️ LUUKKU 18 (P131): PIZZANLEIKKUU NASTOJEN KOHDALTA. Kävelijä tekee
         sen, mitä lapsi tekee väärin: epätasaisen jaon, liikaa leikkauksia,
         ja kolmella apinalla puolittamisen (12 ja 6 ja kolmas). Juuri niissä
         sääntö «tasan = tasavälein» joko pitää tai ei.
         ⚠️ ODOTUKSET ON KIRJOITETTU TÄHÄN (2, 4 ja 3 apinaa), EIKÄ LUETTU
         datasta: sama oppi kuin avaustehtävän ODOTUS-taulukossa. */
      var data18 = null;
      nyky.luukku.osat.forEach(function (x) { if (x.tehtava === 'leikkaa') data18 = x; });
      var K18 = (data18 && data18.kierrokset) || [];
      var V18 = (data18 && data18.vastaukset) || {};
      var kortti18 = sisus.querySelector('.vuoro:not(.vuoro--tehty)');
      var lauta18 = kortti18.querySelector('.leikkuulauta');
      var nastat18 = Array.prototype.slice.call(lauta18.querySelectorAll('.leikkuulauta__nasta'));
      var vaihe18 = nyky.leikkaaVaihe || 0;
      var klik18 = function (i) {
        nastat18[i].dispatchEvent(new MouseEvent('click', { bubbles: true }));
      };
      var viivat18 = function () {
        return Array.prototype.slice.call(lauta18.querySelectorAll('.leikkuulauta__viiva'))
          .map(function (v) { return v.getAttribute('data-nasta'); }).sort().join(',');
      };
      var lautaset18 = function () {
        return Array.prototype.slice.call(kortti18.querySelectorAll('.leikkuutehdyt__lautanen'));
      };
      var rivit18 = function () {
        return Array.prototype.slice.call(kortti18.querySelectorAll('.leikkuunaytto__rivi'));
      };
      var pal18 = function () { return (kortti18.querySelector('.palaute') || {}).textContent || ''; };
      var eiVaarin18 = function (hetki) {
        vaite(pal18().length > 3, 'luukku ' + paiva + ': ' + hetki + ' ei sano mitään');
        vaite(!/väärin/i.test(pal18()),
              'luukku ' + paiva + ': ' + hetki + ' sanoo «väärin»: ' + pal18());
      };
      /* Riitaääni on `soitaSanat`in jono eikä ohje (ks. tehtavat.js), joten se
         mitataan sieppaamalla jono teon ajaksi, kuten luukun 9 kertoja. */
      var riitaAanet18 = function (teko) {
        var nimet = [], aOli = tila.aani, jOli = NorsuAani.jono;
        tila.aani = true;
        NorsuAani.jono = function (ns) { nimet = nimet.concat(ns || []); return Promise.resolve(true); };
        try { teko(); }
        finally { NorsuAani.jono = jOli; tila.aani = aOli; }
        return nimet;
      };
      var aani18 = function (odotettu, hetki) {
        if (!(ruudut && ruudut.osiot && ruudut.osiot.tehtava)) return;
        vaite(ruudut.osiot.tehtava.ohjeNimi === odotettu,
              'luukku ' + paiva + ': ' + hetki + ' ei soinut ('
              + ruudut.osiot.tehtava.ohjeNimi + ', odotettiin ' + odotettu + ')');
      };
      /* VETO SORMELLA (Marko 18.12.2026). Pisteet ovat [kulma, osuus pizzan
         säteestä] kuvan keskipisteestä, ja jokaisen välissä on kuusi
         `pointermove`a kuten sormen liikkeessä. `pointerType: 'touch'`
         kuten P75:n kohdassa 4: hiirellä veto alkoi aina. */
      var G18 = (data18 && data18.geometria) || {};
      var veda18 = function (pisteet) {
        var r = lauta18.getBoundingClientRect();
        var R = Math.max.apply(null, G18.reuna || [380]);
        var xy = pisteet.map(function (p) {
          var a = p[0] * Math.PI / 180;
          return [r.left + (G18.keski[0] + p[1] * R * Math.sin(a)) / G18.leveys * r.width,
                  r.top + (G18.keski[1] - p[1] * R * Math.cos(a)) / G18.korkeus * r.height];
        });
        var tee = function (tyyppi, p, kohde) {
          (kohde || lauta18).dispatchEvent(new PointerEvent(tyyppi, { bubbles: true, cancelable: true,
            pointerId: 18, pointerType: 'touch', isPrimary: true, clientX: p[0], clientY: p[1] }));
        };
        var alku = document.elementFromPoint(xy[0][0], xy[0][1]);
        tee('pointerdown', xy[0], alku && lauta18.contains(alku) ? alku : lauta18);
        for (var k = 1; k < xy.length; k++) {
          for (var t = 1; t <= 6; t++) {
            tee('pointermove', [xy[k - 1][0] + (xy[k][0] - xy[k - 1][0]) * t / 6,
                                xy[k - 1][1] + (xy[k][1] - xy[k - 1][1]) * t / 6]);
          }
        }
        tee('pointerup', xy[xy.length - 1]);
      };
      /* Nastan vihjevalo: liikkeessä animaatio, liikkeettä (reduced
         motion) paikallaan palava valo. */
      var valo18 = function (i) {
        var t = getComputedStyle(nastat18[i], '::before');
        return t.content !== 'none' && (t.animationName !== 'none' || parseFloat(t.opacity) > 0.5);
      };
      var odotaKierros18 = function (seuraava) {
        nyky.leikkaaVaihe = seuraava;
        /* 🔴 OMA AJASTIN kuten luukussa 17: pito on 1,5 s. */
        setTimeout(function () { toimi(paiva, askel + 1, valmis); }, 1800);
      };

      if (vaihe18 === 0) {
        leikkaaMitattu = true;
        vaite(nastat18.length === 12,
              'luukku ' + paiva + ': nastoja ei ole kaksitoista (' + nastat18.length + ', P131)');
        vaite(K18.map(function (k) { return k.apinoita; }).join(',') === '2,4,3',
              'luukku ' + paiva + ': apinaporukat eivät ole 2, 4 ja 3 ('
              + K18.map(function (k) { return k.apinoita; }).join(',') + ', P131)');
        var r0_18 = rivit18();
        vaite(r0_18.length === 1 && K18[0] && r0_18[0].textContent === K18[0].rivi,
              'luukku ' + paiva + ': näyttö ei kerro ensimmäistä porukkaa ('
              + r0_18.map(function (r) { return r.textContent; }).join(' | ') + ')');
        vaite(viivat18() === '' && lautaset18().length === 0,
              'luukku ' + paiva + ': pizza on leikattu ennen yhtään napautusta');
        /* P76: lauta kortin sisällä. P62 kohta 9: nastan kosketusala. */
        var lr18 = lauta18.getBoundingClientRect(), kr18 = kortti18.getBoundingClientRect();
        vaite(lr18.left >= kr18.left - 1 && lr18.right <= kr18.right + 1 && lr18.width > 200,
              'luukku ' + paiva + ': lauta ei mahdu korttiin (' + Math.round(lr18.left) + '–'
              + Math.round(lr18.right) + ' vs. ' + Math.round(kr18.left) + '–' + Math.round(kr18.right) + ')');
        var kapein18 = Math.min.apply(null, nastat18.map(function (n) {
          var r = n.getBoundingClientRect(); return Math.min(r.width, r.height); }));
        vaite(kapein18 >= 36,
              'luukku ' + paiva + ': nastan kosketusala on vain ' + Math.round(kapein18) + ' px');
        /* Nasta kello 12 on ylhäällä ja kello 6 alhaalla: napit ovat kuvan
           nastojen kohdalla eivätkä esimerkiksi peilikuvana. */
        var n0 = nastat18[0].getBoundingClientRect(), n6 = nastat18[6].getBoundingClientRect();
        var n3 = nastat18[3].getBoundingClientRect();
        vaite(n0.bottom < lr18.top + lr18.height * 0.25 && n6.top > lr18.top + lr18.height * 0.75
              && n3.left > lr18.left + lr18.width * 0.75,
              'luukku ' + paiva + ': nastat eivät ole kellotaulun paikoilla');
        /* NASTAT VILKKUVAT ennen ensimmäistä leikkausta (Marko 18.12.2026:
           «mikään ei kuvassa viittaa siihen, että niitä voisi painaa»), ja
           valo on kuvan nastan kohdalla myös reunanastassa, jonka nappi ei
           ole nastan kohdalla keskitetty. */
        vaite(nastat18.every(function (n, i) { return valo18(i); }),
              'luukku ' + paiva + ': nastat eivät vilku ennen ensimmäistä leikkausta (Marko 18.12.)');
        if (G18.nastat) {
          var t3_18 = getComputedStyle(nastat18[3], '::before');
          var valoX18 = nastat18[3].getBoundingClientRect().left + parseFloat(t3_18.left);
          var nastaX18 = lr18.left + G18.nastat[3][0] / G18.leveys * lr18.width;
          vaite(Math.abs(valoX18 - nastaX18) < 2.5,
                'luukku ' + paiva + ': kello 3:n vihjevalo ei ole nastan kohdalla ('
                + Math.round(valoX18) + ' vs. ' + Math.round(nastaX18) + ' px)');
        }
        vaite(getComputedStyle(lauta18).touchAction === 'none',
              'luukku ' + paiva + ': lauta vierittää sivua eikä ota vetoa vastaan (touch-action '
              + getComputedStyle(lauta18).touchAction + ')');
        /* Napautus leikkaa, uusi napautus samaan nastaan poistaa (P131). */
        klik18(0);
        vaite(viivat18() === '0' && nastat18[0].getAttribute('aria-pressed') === 'true',
              'luukku ' + paiva + ': napautus ei leikannut (' + viivat18() + ')');
        klik18(0);
        vaite(viivat18() === '',
              'luukku ' + paiva + ': uusi napautus ei poistanut leikkausta (' + viivat18() + ')');
        /* EPÄTASAINEN JAKO: kello 12 ja 5. Apinat riitelevät, eikä kierros
           valmistu. */
        klik18(0);
        var riita18 = riitaAanet18(function () { klik18(5); });
        vaite(lautaset18().length === 0 && rivit18().length === 1,
              'luukku ' + paiva + ': epätasainen jako (12 ja 5) kelpasi (P131)');
        vaite(lauta18.classList.contains('leikkuulauta--riita'),
              'luukku ' + paiva + ': epätasainen jako ei sakeuta savua (P131)');
        vaite(V18.riita && pal18() === V18.riita,
              'luukku ' + paiva + ': apinat eivät riitele epätasaisesta jaosta (' + pal18() + ')');
        vaite(riita18.indexOf('tehtava-' + nro(paiva) + '-riita') >= 0,
              'luukku ' + paiva + ': riitaääni ei soinut (' + riita18.join(',') + ', P131)');
        eiVaarin18('epätasainen jako');
        /* LIIKAA: kolmas leikkaus kahdelle apinalle. */
        klik18(7);
        vaite(lautaset18().length === 0 && V18.liikaa && pal18() === V18.liikaa,
              'luukku ' + paiva + ': kolme leikkausta kahdelle apinalle ei kertonut, '
              + 'että paloja on liikaa (' + pal18() + ')');
        klik18(7);
        klik18(5);
        vaite(viivat18() === '0',
              'luukku ' + paiva + ': leikkaukset eivät lähteneet pois (' + viivat18() + ')');
        vaite(!valo18(0) && !valo18(6),
              'luukku ' + paiva + ': nastat vilkkuvat yhä ensimmäisen leikkauksen jälkeen');
        /* REUNAN SIIVU: veto ei käy keskellä, joten se ei leikkaa (robotin
           leikkuri lähtee keskipisteestä), ja nastat vilkkuvat muistutukseksi. */
        veda18([[300, 0.8], [60, 0.8]]);
        vaite(viivat18() === '0',
              'luukku ' + paiva + ': ohi keskustan mennyt veto leikkasi (' + viivat18() + ')');
        vaite(lauta18.classList.contains('leikkuulauta--muistuta') && valo18(0),
              'luukku ' + paiva + ': ohi keskustan mennyt veto ei sytyttänyt nastoja');
        klik18(0);
        /* KESKELTÄ REUNALLE: yksi leikkaus lähimpään nastaan (118° → kello 4). */
        veda18([[0, 0.05], [118, 0.95]]);
        vaite(viivat18() === '4',
              'luukku ' + paiva + ': veto keskeltä kohti kello 4:ää ei leikannut nastaan 4 ('
              + viivat18() + ')');
        klik18(4);
        vaite(viivat18() === '',
              'luukku ' + paiva + ': vedon leikkaus ei lähtenyt napautuksella (' + viivat18() + ')');
        nyky.leikkaaVaihe = 1;
        tehty = true;
      }
      else if (vaihe18 === 1) {
        aani18('tehtava-' + nro(paiva) + '-1', 'tehtävän ohjeääni');
        /* PUOLITUS VETÄMÄLLÄ (Marko 18.12.2026: «Koitin sormella sitä ensin
           puolittaa mutta se ei hyväksynyt sitä»). Veto 5°:sta 200°:een
           käy keskipisteen ohi 12 %:n päästä: päät osuisivat nastoihin 12
           ja 7, mutta lähes suora veto suoristuu vastakkaisiksi 12:ksi ja
           6:ksi. ⚠️ Ei 195°: se on nastojen 6 ja 7 puolivälissä, ja
           pyöristys osui 6:een ilman suoristustakin (mutaatio jäi
           huomaamatta 18.12.). */
        veda18([[5, 0.9], [200, 0.9]]);
        var l1_18 = lautaset18();
        vaite(l1_18.length === 1 && l1_18[0].getAttribute('data-paloja') === '2',
              'luukku ' + paiva + ': 12 ja 6 ei jakanut pizzaa kahdelle (P131)');
        vaite(!!kortti18.querySelector('.leikkuunaytto--valmis')
              && K18[1] && pal18() === K18[1].teksti,
              'luukku ' + paiva + ': ensimmäinen kierros ei valmistunut tai seuraavaa '
              + 'porukkaa ei kerrottu (' + pal18() + ')');
        /* Pidon aikana kosketus odottaa. */
        klik18(1);
        vaite(viivat18() === '0,6',
              'luukku ' + paiva + ': nasta leikkasi kierroksen vaihdon aikana (' + viivat18() + ')');
        veda18([[90, 0.9], [270, 0.9]]);
        vaite(viivat18() === '0,6',
              'luukku ' + paiva + ': veto leikkasi kierroksen vaihdon aikana (' + viivat18() + ')');
        odotaKierros18(2);
        return;
      }
      else if (vaihe18 === 2) {
        aani18('tehtava-' + nro(paiva) + '-kierros-1', 'ensimmäisen kierroksen ääni');
        var r2_18 = rivit18();
        vaite(r2_18.length === 2 && r2_18[0].classList.contains('leikkuunaytto__rivi--valmis')
              && K18[1] && r2_18[1].textContent === K18[1].rivi,
              'luukku ' + paiva + ': näyttö ei siirtynyt toiseen porukkaan ('
              + r2_18.map(function (r) { return r.textContent; }).join(' | ') + ')');
        vaite(viivat18() === '',
              'luukku ' + paiva + ': uuteen pizzaan jäi edellisen leikkauksia (' + viivat18() + ')');
        vaite(lautaset18().length === 1,
              'luukku ' + paiva + ': ensimmäinen pizza katosi lautaselta (P77, P131)');
        /* Neljä apinaa: kolme leikkausta ei vielä arvioi mitään (sääntö 2). */
        klik18(0); klik18(3); klik18(6);
        vaite(lautaset18().length === 1 && !lauta18.classList.contains('leikkuulauta--riita'),
              'luukku ' + paiva + ': kolme leikkausta neljälle apinalle arvioitiin');
        klik18(9);
        var l2_18 = lautaset18();
        vaite(l2_18.length === 2 && l2_18[1].getAttribute('data-paloja') === '4',
              'luukku ' + paiva + ': 12, 3, 6 ja 9 ei jakanut pizzaa neljälle (P131)');
        odotaKierros18(3);
        return;
      }
      else if (vaihe18 === 3) {
        aani18('tehtava-' + nro(paiva) + '-kierros-2', 'toisen kierroksen ääni');
        /* KOLME APINAA: puolittaminen ei auta (P131). */
        klik18(0); klik18(6); klik18(3);
        vaite(lautaset18().length === 2 && pal18() === V18.riita,
              'luukku ' + paiva + ': kolmelle apinalle kelpasi 12, 3 ja 6 (P131)');
        klik18(3); klik18(6);
        klik18(4); klik18(8);
        var l3_18 = lautaset18();
        vaite(l3_18.length === 3 && l3_18.map(function (l) {
                return l.getAttribute('data-paloja'); }).join(',') === '2,4,3',
              'luukku ' + paiva + ': valmiit pizzat eivät ole rinnakkain (2, 4 ja 3 palaa, P131)');
        /* RINNAKKAIN = SAMALLA RIVILLÄ: puolikas, neljännes ja kolmannes
           vierekkäin. 📐 375 px:n ruudulla kolmas putosi omalle rivilleen. */
        var ylat18 = l3_18.map(function (l) { return Math.round(l.getBoundingClientRect().top); });
        vaite(ylat18.length === 3 && ylat18[0] === ylat18[1] && ylat18[1] === ylat18[2],
              'luukku ' + paiva + ': valmiit pizzat eivät ole samalla rivillä (' + ylat18.join(', ') + ', P131)');
        /* ⚠️ PALAT OVAT KUVAN RAJAUKSIA (P47, P131): lautasella on vain
           pizzakuvia, jokainen rajattuna omalla polullaan. */
        var palat18 = Array.prototype.slice.call(kortti18.querySelectorAll('.leikkuutehdyt__pala'));
        var kuvina18 = palat18.filter(function (g) {
          var im = g.querySelector('image');
          return im && /luukku-18-pizza\.webp$/.test(im.getAttribute('href') || '')
            && /^url\(#/.test(im.getAttribute('clip-path') || '');
        });
        vaite(palat18.length === 9 && kuvina18.length === 9,
              'luukku ' + paiva + ': lautasten palat eivät ole pizzakuvan rajauksia ('
              + kuvina18.length + '/' + palat18.length + ')');
        vaite(!kortti18.querySelector('.leikkuutehdyt path:not(clipPath path), .leikkuutehdyt circle'),
              'luukku ' + paiva + ': lautasella on koodilla piirrettyä grafiikkaa (P47)');
        var r3_18 = rivit18();
        vaite(r3_18.length === 3 && r3_18.every(function (r) {
                return r.classList.contains('leikkuunaytto__rivi--valmis'); }),
              'luukku ' + paiva + ': näytöllä ei ole kolmea valmista riviä (P77)');
        vaite(nastat18.every(function (n) { return n.disabled; }),
              'luukku ' + paiva + ': nastat jäivät painettaviksi valmiin työn jälkeen');
        vaite(!!kortti18.querySelector('.nappi--lopeta'),
              'luukku ' + paiva + ': kolmas pizza ei tuonut lopetusnappia');
        nyky.leikkaaVaihe = 4;
        tehty = true;
      }
      else { tehty = true; }
    }
    else if (sisus.querySelector('.resepti__pala')) {
      /* Luukku 16: valitse pala, napauta paikkaa. Sama koneisto kuin 23,
         mutta tassa on oikea paikka — joten tassa on myos kieltaytyminen. */
      var palat16 = uudet('.resepti__palat .resepti__pala');
      var aukot16 = Array.prototype.slice.call(sisus.querySelectorAll('.resepti__aukko'));
      var vaihe16 = nyky.reseptiVaihe || 0;
      var nro16 = function (n) { return parseInt(n.getAttribute('data-pala'), 10); };

      if (vaihe16 === 0) {
        reseptiMitattu = true;
        vaite(palat16.length >= 3,
              'luukku ' + paiva + ': reseptin paloja on alle kolme (' + palat16.length + ')');
        vaite(aukot16.length === palat16.length,
              'luukku ' + paiva + ': paikkoja ja paloja ei ole yhta monta ('
              + aukot16.length + ' vs. ' + palat16.length + ')');
        vaite(sisus.querySelectorAll('.resepti__aukko--taytetty').length === 0,
              'luukku ' + paiva + ': kaarossa on paloja ennen lapsen napautusta');
        /* Jokaisella palalla on oma muoto: ilman sita kokoaminen olisi arvausta. */
        var muodot16 = aukot16.map(function (x) { return x.style.clipPath; });
        vaite(muodot16.every(function (m) { return m && m.indexOf('polygon') === 0; }),
              'luukku ' + paiva + ': paikalla ei ole omaa muotoa');
        vaite(muodot16.filter(function (m, j) { return muodot16.indexOf(m) === j; }).length
              === muodot16.length,
              'luukku ' + paiva + ': kahdella paikalla on sama muoto');
        /* ⚠️ P54: KAARO EI SAA OLLA KOODILLA PIIRRETTY LAATIKKO. Pohjana
           on reseptikuva himmeana ja harmaana; `.resepti`lla itsellaan ei
           saa olla omaa taustavaria. Nama kolme pitavat kiinni siita,
           mika mitattiin ruudulta 3.12.2026 ja mika korjattiin. */
        var kaaro16 = sisus.querySelector('.resepti');
        var tausta16 = getComputedStyle(kaaro16).backgroundColor;
        vaite(tausta16 === 'rgba(0, 0, 0, 0)' || tausta16 === 'transparent',
              'luukku ' + paiva + ': kaarolla on oma taustavari (' + tausta16 + ')');
        var himmea16 = kaaro16.querySelector('.resepti__himmea');
        vaite(!!himmea16, 'luukku ' + paiva + ': himmeaa reseptipohjaa ei ole');
        var hcs16 = himmea16 ? getComputedStyle(himmea16) : null;
        vaite(!hcs16 || hcs16.display === 'none'
              || (parseFloat(hcs16.opacity) >= .15 && parseFloat(hcs16.opacity) <= .3),
              'luukku ' + paiva + ': himmea pohja ei ole himmea ('
              + (hcs16 || {}).opacity + ')');
        vaite(!hcs16 || hcs16.display === 'none'
              || hcs16.filter.indexOf('grayscale') >= 0,
              'luukku ' + paiva + ': himmea pohja ei ole harmaa');
        /* ⚠️ SISATYYLI VOITTAA TYYLITIEDOSTON: jos osoite kirjoitetaan
           aukkoon sisatyylina, kuvaton tila ei paase korjaamaan sita. */
        vaite(aukot16.every(function (x) { return !x.style.backgroundImage; }),
              'luukku ' + paiva + ': paikalla on sisatyylina kirjoitettu kuva');
        /* ⚠️ Paikka ilman valintaa: kertooko se mita tehda? */
        aukot16[0].querySelector('button').click();
        var pa16 = sisus.querySelector('.palaute');
        vaite(pa16 && pa16.textContent.length > 3,
              'luukku ' + paiva + ': paikan napautus ilman palaa ei sano mitaan');
        /* ⚠️ TAHALLAAN VAARA PAIKKA. */
        palat16[0].click();
        var vaaraAukko = aukot16.filter(function (x) { return nro16(x) !== nro16(palat16[0]); })[0];
        vaaraAukko.querySelector('button').click();
        var pb16 = sisus.querySelector('.palaute');
        vaite(pb16 && pb16.textContent.toLowerCase().indexOf('v\u00e4\u00e4rin') < 0,
              'luukku ' + paiva + ': vaarasta palasta sanotaan «vaarin»: '
              + (pb16 || {}).textContent);
        vaite(sisus.querySelectorAll('.resepti__aukko--taytetty').length === 0,
              'luukku ' + paiva + ': vaara pala jai kaaroon');
        /* ⚠️ Valinta ei nollaudu kieltaytymisesta: lapsi saa kokeilla
           seuraavaa paikkaa napauttamatta palaa uudelleen. */
        vaite(!!sisus.querySelector('.resepti__pala--valittu'),
              'luukku ' + paiva + ': valinta nollautui vaarasta paikasta');
        nyky.reseptiVaihe = 1;
        tehty = true;
      }
      else if (vaihe16 === 1) {
        palat16.forEach(function (n) {
          n.click();
          var oma = aukot16.filter(function (x) { return nro16(x) === nro16(n); })[0];
          if (oma) oma.querySelector('button').click();
        });
        vaite(sisus.querySelectorAll('.resepti__aukko--taytetty').length === palat16.length,
              'luukku ' + paiva + ': kaaro ei tayttynyt oikeista paloista ('
              + sisus.querySelectorAll('.resepti__aukko--taytetty').length + ')');
        /* ⛔ Resepti ei saa kertoa luukun 17 kaannetta. */
        var t16 = ((sisus.querySelector('.vuoro:not(.vuoro--tehty)') || {}).innerText || '')
          .toLowerCase();
        vaite(t16.indexOf('t\u00e4ytett\u00e4') < 0 && t16.indexOf('ananas') < 0,
              'luukku ' + paiva + ': vuoro kertoo sen, minka luukku 17 paljastaa');
        nyky.reseptiVaihe = 2;
        tehty = true;
      }
      else { tehty = true; }
    }
    else if (sisus.querySelector('.vaaka')) {
      /* Luukku 11 (P91): toivevaaka, kolme kierrosta.

         ⚠️ VAA'AN ASENTO ON PÄÄTTELYPALAUTE, joten koe mittaa sitä — ei
         tekstejä. ⛔ Eikä se mittaa oikeaa vastausta listaa vasten:
         kierroksella (c) on kaksi oikeaa ratkaisua, ja ratkaisu etsitään
         samoista kolmesta ehdosta jotka tehtävä itse tuntee.

         ⚠️ RATKAISUN TÄYTTEET NAPAUTETAAN LAATIKON OMA ENSIN. Se ei ole
         kosmetiikkaa: tehtävä HYLKÄÄ viimeisen paikan täytteen, jos
         laatikon omaa täytettä ei ole vielä kupissa, ja nouseva järjestys
         osuisi siihen sääntöön kierroksesta riippuen. Kävelijä ei saa
         kaatua sääntöön, jota se itse mittaa pari riviä aiemmin. */
      var kehys11 = sisus.querySelector('.vaaka');
      var vipu11 = sisus.querySelector('.vaaka__vipu');
      var kulma11 = function () {
        var m = /rotate\(([-\d.]+)deg\)/.exec(vipu11.style.transform || '');
        return m ? parseFloat(m[1]) : null;
      };
      var kupla11 = sisus.querySelector('.kupla10');
      var naytto11 = sisus.querySelector('.vaakanaytto');
      var valmiit11 = function () {
        return sisus.querySelectorAll('.vaakanaytto__rivi--valmis').length;
      };
      /* ⚠️ `.tayte10` EIKÄ `.tayte` (P90 A.2): luukuilla 10 ja 11 on omat
         tiiviit napit, joten kävelijän yleinen `arvonTayte` on tässä
         tyhjä. ⛔ Ei `uudet()`: se suodattaa `disabled`-napit pois, ja
         juuri lukitut napit ovat osa kierroksen vaihtumisen mittausta. */
      var nappi11 = function (a) {
        return Array.prototype.slice.call(sisus.querySelectorAll('.tayte10'))
          .filter(function (x) {
            var m = x.querySelector('.tayte10__arvo');
            return m && m.textContent.trim() === String(a);
          })[0];
      };
      var kupissa11 = function () {
        return sisus.querySelectorAll('.vaaka__kuppi--oikea img').length;
      };
      var pal11 = function () {
        var p = sisus.querySelector('.palaute');
        return p ? p.textContent : '';
      };
      var eiTuomitse11 = function (mista) {
        var s = pal11().toLowerCase();
        vaite(s.indexOf('väärin') < 0,
              'luukku ' + paiva + ': ' + mista + ' sanotaan «väärin»: ' + pal11());
        vaite(s.indexOf('puuttuu') < 0,
              'luukku ' + paiva + ': ' + mista + ' kerrotaan mitä puuttuu: '
              + pal11());
      };
      var kierrokset11 = [];
      nyky.luukku.osat.forEach(function (x) {
        if (x.kierrokset) kierrokset11 = x.kierrokset;
      });
      /* ⛔ KOLME KIERROSTA ON OSA VÄITETTÄ (P91 kohta 4): yksi kierros oli
         se, josta Marko sanoi «ihan pöllö», eikä määrän katoamista näkisi
         mistään muusta. */
      vaite(kierrokset11.length === 3,
            'luukku ' + paiva + ': datassa ei ole kolmea kierrosta ('
            + kierrokset11.length + ')');
      var nro11 = valmiit11();
      var k11 = kierrokset11[nro11];
      /* Ratkaisu etsitään samoista ehdoista kuin tehtävässä: paikat
         täynnä, summa = arvo, laatikon oma täyte mukana — eri täytteet. */
      var ratkaisu11 = function (k) {
        var tarjolla = [], i;
        for (i = 1; i <= 10; i += 1) if (nappi11(i)) tarjolla.push(i);
        var tulos = null;
        var etsi = function (alkaen, otetut, s) {
          if (tulos) return;
          if (otetut.length === k.paikkoja) {
            if (s === k.arvo && otetut.indexOf(k.kupla) >= 0) {
              tulos = otetut.slice();
            }
            return;
          }
          for (var j = alkaen; j < tarjolla.length; j += 1) {
            if (s + tarjolla[j] > k.arvo) continue;
            otetut.push(tarjolla[j]);
            etsi(j + 1, otetut, s + tarjolla[j]);
            otetut.pop();
          }
        };
        etsi(0, [], 0);
        if (!tulos) return null;
        // Laatikon oma täyte ensin, ks. kommentti haaran alussa.
        return [k.kupla].concat(tulos.filter(function (a) {
          return a !== k.kupla;
        }));
      };

      if (!kupla11) {
        /* Kolmas kierros on valmis: lopputulos. */
        if (!nyky.v11loppu) {
          nyky.v11loppu = true;
          vaite(valmiit11() === 3,
                'luukku ' + paiva + ': lopussa ei ole kolmea valmista yhtälöä ('
                + valmiit11() + ')');
          /* 🔴 YHTÄLÖ JÄÄ RUUDULLE (P91 kohta 6). Tyhjä aukko lopussa
             tarkoittaisi, että jokin kierros «valmistui» vajaana. */
          vaite(!!naytto11 && naytto11.querySelectorAll(
                  '.vaakanaytto__aukko:not(.vaakanaytto__aukko--tayttyi)'
                ).length === 0,
                'luukku ' + paiva + ': valmiissa yhtälössä on yhä tyhjä paikka');
          vaite(!sisus.querySelector('.tayte10'),
                'luukku ' + paiva + ': täytenapit jäivät ruudulle, vaikka '
                + 'kaikki kolme laatikkoa saivat pizzansa');
          /* ⚠️ VIIMEINEN TOIVE EI JÄÄ PYYTÄMÄÄN (P93 A.2): se on kuplan
             teksti, ja kupla on poissa. */
          vaite(!sisus.querySelector('.vaaka__toive'),
                'luukku ' + paiva + ': viimeisen kierroksen toive jäi '
                + 'ruudulle, vaikka kaikki laatikot saivat pizzansa');
          /* 🔴 P93 D.1: pizza näkyi vaa'an keskellä vähintään kerran, ja
             vähintään kolmasosan vaa'an leveydestä. ⛔ Ei «näkyi joka
             kierroksella»: kävely ei pysähdy katsomaan, joten vaatimus
             olisi ajoituksen mittaus eikä pizzan. */
          vaite(nyky.v11iso === true,
                'luukku ' + paiva + ': valmista pizzaa ei nähty kertaakaan '
                + 'vaa’an keskellä kolmasosan levyisenä (P93 D.1)');
        }
        tehty = true;
      }
      else if (kehys11.classList.contains('vaaka--tasapainossa')) {
        /* Tasapaino saavutettu: pizza paistuu ja laatikko saa sen. Kierros
           vaihtuu itsestään, joten tässä vain odotetaan — ja mitataan se,
           minkä vain tämä hetki näyttää. */
        /* 🔴 P93 D.1: PIZZA TEHDÄÄN NÄKYVÄSTI VAA'AN KESKELLÄ. Marko
           11.12.2026: «Se on nyt niin huomaamaton, että sitä ei edes
           oikein näe.» ⚠️ Mitataan SILLOIN KUN SE NÄKYY: työpizza elää
           noin 1,8 s kierrosta kohti, ja kävely käy tätä haaraa 700 ms:n
           välein. Yksikin osuma kolmella kierroksella riittää, ja
           osumattomuus on oma väitteensä haaran lopussa. */
        var tyo11 = sisus.querySelector('.vaaka__pizza');
        if (tyo11 && !tyo11.classList.contains('vaaka__pizza--piilossa')
            && !nyky.v11iso) {
          var tr11 = tyo11.getBoundingClientRect();
          var vr11 = kehys11.getBoundingClientRect();
          /* Mitataan vasta kun nousu on ohi: kesken animaation leveys on
             skaalattu, ja mitta kertoisi animaatiosta eikä pizzasta. */
          if (vr11.width && tr11.width >= vr11.width / 3) {
            nyky.v11iso = true;
            vaite(tyo11.querySelectorAll('.pohja__tayte').length > 0,
                  'luukku ' + paiva + ': vaa’an pizzassa ei ole yhtään '
                  + 'täytettä');
          }
        }
        var pizza11 = sisus.querySelector('.laatikko10__pizza');
        if (pizza11 && !pizza11.classList.contains('laatikko10__pizza--piilossa')
            && nyky.v11pizza !== nro11) {
          nyky.v11pizza = nro11;
          /* ⚠️ `valmiit11()` ON VIELA EDELLINEN LUKU: rivi merkitaan
             valmiiksi vasta kun `kohta` kasvaa, eli kierroksen vaihtuessa.
             Siksi juuri paistunut pizza kuuluu kierrokselle `nro11` — ⛔ ei
             `nro11 - 1`, joka lukisi edellisen laatikon arvoa ja olisi
             kierroksella 2 vihrea vaarasta syysta. */
          var paistunut11 = kierrokset11[nro11];
          /* ⚠️ PALOJEN MÄÄRÄ ON VÄITE, EI KORISTE: pizzan voi laskea, ja
             sen on sanottava sama kuin yhtälön. */
          vaite(pizza11.querySelectorAll('.pohja__tayte').length
                  === paistunut11.arvo,
                'luukku ' + paiva + ': laatikon pizzassa on '
                + pizza11.querySelectorAll('.pohja__tayte').length
                + ' palaa, toiveen arvo ' + paistunut11.arvo);
          /* ⚠️ TÄYTENAPIT OVAT LUKOSSA KIERROSTEN VÄLISSÄ: ilman sitä
             lapsi ehtisi lisätä täytteen pizzaan, joka on jo paistettu. */
          vaite(!!nappi11(1) && nappi11(1).disabled,
                'luukku ' + paiva + ': täytenapit ovat käytössä, vaikka pizza '
                + 'on jo paistumassa');
        }
        tehty = false;
      }
      else {
        vaakaMitattu = true;
        var liuos11 = k11 ? ratkaisu11(k11) : null;
        vaite(!!k11 && !!liuos11,
              'luukku ' + paiva + ': kierroksella ' + (nro11 + 1)
              + ' ei ole yhtään ratkaisua — arvo ja paikkojen määrä eivät '
              + 'sovi yhteen');
        if (!k11 || !liuos11) { tehty = true; }
        else {
          if (nyky.v11 !== nro11) {
            nyky.v11 = nro11;
            /* ---- alkutila: vaaka kallellaan, näyttö kysyy ---- */
            vaite(kulma11() !== null && kulma11() < -3,
                  'luukku ' + paiva + ': vaaka ei ole kallellaan, vaikka '
                  + 'toinen puoli on tyhjä (' + kulma11() + ')');
            /* ⛔ KUPLASSA EI NÄY NUMEROITA (P91 kohta 3): toive on kuvana,
               koska lapsi ei välttämättä osaa lukea. */
            vaite(kupla11.querySelectorAll('img').length === 1,
                  'luukku ' + paiva + ': kuplassa ei ole tasan yhtä '
                  + 'täytekuvaa (' + kupla11.querySelectorAll('img').length + ')');
            vaite(!/\d/.test(kupla11.textContent || ''),
                  'luukku ' + paiva + ': kuplassa näkyy numero: '
                  + kupla11.textContent);
            /* 🔴 KUPLA KERTOO KOKO TOIVEEN (P93 A.1): tunnettu täyte ja
               yhtä monta kysymysmerkkipaikkaa kuin tuntemattomia. Ilman
               tätä lapsi ei tiedä, montako täytettä laatikko haluaa —
               ja juuri sen Marko huomasi puuttuvan puhelimella. */
            vaite(kupla11.querySelectorAll('.kupla10__tuntematon').length
                    === k11.paikkoja - 1,
                  'luukku ' + paiva + ': kuplassa on '
                  + kupla11.querySelectorAll('.kupla10__tuntematon').length
                  + ' tuntematonta paikkaa, täytteitä ' + k11.paikkoja);
            /* ⛔ TUNNETTU TÄYTE EI OLE HIMMEÄ (P93 A.1): se on kupissa
               alusta asti, joten «saatu»-himmennys olisi päällä aina. */
            vaite(!kupla11.querySelector('.kupla10__tayte--sai'),
                  'luukku ' + paiva + ': kuplan tunnettu täyte on himmennetty');
            /* ⚠️ SAMA LAUSE TEKSTINÄ (P93 A.2): ääni ei ole ainoa reitti. */
            var toive11 = sisus.querySelector('.vaaka__toive');
            vaite(!!toive11 && (toive11.textContent || '').trim().length > 10,
                  'luukku ' + paiva + ': toivetta ei sanota tekstinä kuplan alla');
            /* ⚠️ NÄYTTÖ KERTOO ARVON JA MÄÄRÄN, EI RATKAISUA (P91 kohta 2). */
            var rivi11 = sisus.querySelector(
              '.vaakanaytto__rivi:not(.vaakanaytto__rivi--valmis)');
            vaite(!!rivi11 && (rivi11.textContent || '').indexOf(String(k11.arvo)) === 0,
                  'luukku ' + paiva + ': näyttö ei kerro toiveen arvoa '
                  + k11.arvo + ' («' + ((rivi11 || {}).textContent || '—') + '»)');
            vaite(!!rivi11 && rivi11.querySelectorAll('.vaakanaytto__aukko').length
                    === k11.paikkoja,
                  'luukku ' + paiva + ': näytössä ei ole ' + k11.paikkoja
                  + ' paikkaa');
            /* ⚠️ YKSI PAIKKA ON TÄYNNÄ HETI (P93 C.2): laatikon oma toive
               on kupissa alusta asti, joten yhtälö alkaa `10 = 3 + ___`.
               ⛔ Ei nollaa — se oli väite ennen C.2:ta. */
            vaite(!!rivi11 && rivi11.querySelectorAll(
                    '.vaakanaytto__aukko--tayttyi').length === 1,
                  'luukku ' + paiva + ': näytössä ei ole tasan yhtä täyttynyttä '
                  + 'paikkaa, vaikka laatikon oma toive on kupissa');
            vaite(kupissa11() === 1,
                  'luukku ' + paiva + ': laatikon oma täyte ei ole kupissa '
                  + 'kierroksen alussa (' + kupissa11() + ')');
            /* 🔴 NAPPI NÄYTTÄÄ VALINNAN (P93 C.1). Marko 11.12.2026: «Kun
               täytettä napauttaa, niin se ei näytä valitulta.» */
            vaite(!!nappi11(k11.kupla)
                    && nappi11(k11.kupla).classList.contains('tayte10--valittu'),
                  'luukku ' + paiva + ': laatikon oman täytteen nappi ei näytä '
                  + 'valitulta, vaikka täyte on kupissa');
            /* ⚠️ ARVOT NÄKYVÄT TÄYTENAPEISSA (P2): 11 on laskuluukku. */
            vaite(sisus.querySelectorAll('.tayte10__arvo').length === 10,
                  'luukku ' + paiva + ': täytteiden arvot eivät näy '
                  + 'täytenapeissa, vaikka tämä on laskuluukku ('
                  + sisus.querySelectorAll('.tayte10__arvo').length + ')');
            /* ⛔ LAATIKKO ON TILATTU KUVA, EI KOODILLA PIIRRETTY (P47) —
               eikä kalaa vastapainona (Marko 10.12. klo 20.51). */
            var lkuva11 = sisus.querySelector('.vaaka__kuppi--vasen .laatikko10__kuva');
            vaite(!!lkuva11 && lkuva11.getAttribute('src')
                    === 'kuvat/' + k11.laatikkokuva,
                  'luukku ' + paiva + ': vaa’an kupissa on väärä laatikko ('
                  + (lkuva11 ? lkuva11.getAttribute('src') : 'ei kuvaa') + ')');
            if (lkuva11) {
              var lr11 = lkuva11.getBoundingClientRect();
              vaite(lr11.width > 24 && lr11.height > 24,
                    'luukku ' + paiva + ': kupin laatikko on '
                    + Math.round(lr11.width) + ' x ' + Math.round(lr11.height)
                    + ' px');
            }
            /* 🔴 KUPLA JA NÄYTTÖ MAHTUVAT YHTEEN NÄKYMÄÄN (P91 kohta 8).
               Mitataan korkeus kuplan yläreunasta näytön alareunaan, eli
               koko se mitä lapsi katsoo — ⛔ ei vierityskohtaa, joka
               riippuisi siitä mihin kävelijä satunnaisesti jäi. */
            if (kupla11 && naytto11) {
              var korkeus11 = naytto11.getBoundingClientRect().bottom
                            - kupla11.getBoundingClientRect().top;
              vaite(korkeus11 <= window.innerHeight,
                    'luukku ' + paiva + ': kuplasta vaa’an näyttöön on '
                    + Math.round(korkeus11) + ' px, ruutu '
                    + window.innerHeight + ' px — lapsi ei näe toivetta ja '
                    + 'näyttöä yhtä aikaa (P91 kohta 8)');
            }
          }
          if (nyky.v11kielto !== nro11 && nro11 === 0) {
            /* ---- kolme hylkäystä, kaikki ensimmäisellä kierroksella ----
               ⚠️ YHDESSÄ ASKELEESSA: napautukset ovat synkronisia, ja
               kävelyn askelraja (60) on jaettu 24 luukun kesken. */
            nyky.v11kielto = nro11;
            vaaraTayteMitattu = true;
            /* ---- 1 · laatikon oma toive ei lähde kupista (P93 C.2) ----
               Se ei ole virhe vaan päätös, joten vaaka ei saa liikkua
               eikä palaute tuomita. */
            var ennenKulma11 = kulma11();
            nappi11(k11.kupla).click();
            vaite(kupissa11() === 1,
                  'luukku ' + paiva + ': laatikon oma täyte lähti kupista '
                  + 'napauttamalla (' + kupissa11() + ')');
            vaite(kulma11() === ennenKulma11,
                  'luukku ' + paiva + ': vaaka liikkui laatikon oman täytteen '
                  + 'napautuksesta');
            /* ---- 2 · muu täyte menee ja tulee pois, ja nappi näyttää sen ---- */
            var vapaa11 = null, vi;
            for (vi = 1; vi <= 10 && vapaa11 === null; vi += 1) {
              /* ⛔ TIUKASTI PIENEMPI: yhtä suuri täyttäisi toiveen, ja
                 kahden paikan kierros valmistuisi kesken kieltokokeen. */
              if (nappi11(vi) && vi !== k11.kupla
                  && vi + k11.kupla < k11.arvo) vapaa11 = vi;
            }
            vaite(vapaa11 !== null,
                  'luukku ' + paiva + ': yksikään täyte ei mahtuisi laatikon '
                  + 'oman täytteen rinnalle — valintaa ei voi mitata');
            if (vapaa11 !== null) {
              nappi11(vapaa11).click();
              vaite(kupissa11() === 2,
                    'luukku ' + paiva + ': täyte ' + vapaa11
                    + ' ei mennyt kuppiin');
              vaite(nappi11(vapaa11).classList.contains('tayte10--valittu'),
                    'luukku ' + paiva + ': napautettu täyte ei näytä valitulta');
              vaite(kulma11() > ennenKulma11 + 0.5,
                    'luukku ' + paiva + ': vaaka ei liikkunut täytteen '
                    + 'lisäämisestä (' + ennenKulma11 + ' → ' + kulma11() + ')');
              nappi11(vapaa11).click();
              vaite(kupissa11() === 1,
                    'luukku ' + paiva + ': sama täyte kahdesti jäi kuppiin '
                    + 'kahdesti (' + kupissa11() + ') — tuplatäyte ei kelpaa, '
                    + 'ja toinen napautus on lapsen ainoa peruutus');
              vaite(!nappi11(vapaa11).classList.contains('tayte10--valittu'),
                    'luukku ' + paiva + ': pois otettu täyte näyttää yhä '
                    + 'valitulta');
            }
            /* ---- 3 · liian painava täyte palaa ---- */
            var liian11 = null, li;
            for (li = 10; li >= 1 && !liian11; li -= 1) {
              if (nappi11(li) && li !== k11.kupla
                  && k11.kupla + li > k11.arvo) liian11 = li;
            }
            vaite(!!liian11,
                  'luukku ' + paiva + ': yksikään täyte ei ylittäisi toiveen '
                  + 'arvoa — hylkäystä ei voi mitata');
            if (liian11) {
              var kulmaEnnen11 = kulma11();
              nappi11(liian11).click();
              vaite(kupissa11() === 1,
                    'luukku ' + paiva + ': liian painava täyte (' + liian11
                    + ') jäi kuppiin, vaikka summa ylittäisi toiveen arvon '
                    + k11.arvo);
              vaite(kulma11() === kulmaEnnen11,
                    'luukku ' + paiva + ': vaaka liikkui hylätystä täytteestä');
              eiTuomitse11('liian painavasta täytteestä');
            }
            /* ---- 4 · liikaa täytteitä: paikat täynnä ---- */
            var pieni11 = null, pi;
            for (pi = 1; pi <= 10 && pieni11 === null; pi += 1) {
              if (nappi11(pi) && pi !== k11.kupla
                  && pi + k11.kupla < k11.arvo) pieni11 = pi;
            }
            if (pieni11 !== null && k11.paikkoja === 2) {
              nappi11(pieni11).click();
              vaite(kupissa11() === 2,
                    'luukku ' + paiva + ': kuppiin ei mahtunut kahta täytettä');
              var kolmas11 = null, ki;
              for (ki = 1; ki <= 10 && !kolmas11; ki += 1) {
                if (nappi11(ki) && ki !== k11.kupla && ki !== pieni11
                    && pieni11 + k11.kupla + ki <= k11.arvo) {
                  kolmas11 = ki;
                }
              }
              if (kolmas11) {
                nappi11(kolmas11).click();
                vaite(kupissa11() === 2,
                      'luukku ' + paiva + ': kuppiin mahtui ' + kupissa11()
                      + ' täytettä, vaikka paikkoja on ' + k11.paikkoja);
                eiTuomitse11('liiasta täytteestä');
              }
              nappi11(pieni11).click();
            }
            tehty = true;
          }
          else {
            /* ---- ratkaisu ----
               ⛔ Laatikon oma täyte EI ole napautettava: se on kupissa
               alusta asti (P93 C.2), ja napautus olisi tyhjä teko. */
            liuos11.filter(function (a) { return a !== k11.kupla; })
              .forEach(function (a) {
                var n = nappi11(a);
                if (n && !n.disabled) n.click();
              });
            vaite(kulma11() === 0,
                  'luukku ' + paiva + ': vaaka ei asettunut suoraan, vaikka '
                  + 'summa on ' + k11.arvo + ' (' + kulma11() + ')');
            vaite(kehys11.classList.contains('vaaka--tasapainossa'),
                  'luukku ' + paiva + ': tasapainoa ei merkitä mitenkään');
            /* ⚠️ ROBOTTI LUKEE YHTÄLÖN ROBOTTISANOISTA (P91 kohta 6).
               ⛔ Ei pelkkä «palaute ei ole tyhjä»: juuri sanat ovat se,
               mikä tekee robotista robotin, ja ne tulevat datasta. */
            var sana11 = ['YKSI', 'KAKSI', 'KOLME', 'NELJÄ', 'VIISI', 'KUUSI',
                          'SEITSEMÄN', 'KAHDEKSAN', 'YHDEKSÄN',
                          'KYMMENEN'][k11.arvo - 1];
            vaite(pal11().indexOf(sana11 + ' YHTÄ SUURI') >= 0,
                  'luukku ' + paiva + ': robotti ei lukenut yhtälöä '
                  + 'robottisanoin («' + pal11().slice(0, 60) + '»)');
            vaite(!!sisus.querySelector('.palaute--iloinen'),
                  'luukku ' + paiva + ': robotin repliikki ei ole hahmon '
                  + 'vastaus (`palaute--iloinen`), joten se katoaisi '
                  + 'tiivistyksessä');
            tehty = true;
          }
        }
      }
    }
    /* ⚠️ LUUKKU 13 · ROBOTIN OHJELMOINTI (P100). Oma haara, ja se on ENNEN
       muita: tehtävässä on nappeja, jotka näyttävät valintanapeilta.

       ⚠️ KÄSKY SYNTYY KAHDESSA VAIHEESSA, ja juuri se on mitattava:
       Marko hyväksyi mekaniikan sillä ehdolla, että kerrallaan näkyy vain
       toinen kysymys ja että nuoli SIIRTYY näkyvästi käskyriville (lapsi
       yritti raahata sitä). Molemmat ovat tässä omina väitteinään.

       ⚠️ RATKAISU ON KIRJOITETTU TÄHÄN (↑4 →4 ↑3), ei luettu datasta.
       Jos kartta muuttuu, tämän KUULUU mennä punaiseksi — muuten
       kävelijä hyväksyisi kartan, jota ei voi ratkaista. */
    else if (sisus.querySelector('.ohjelmointi')) {
      nyky.lopetusOma = true;
      var O13 = { ruutuja: 48, enintaan: 6 };
      var o13 = function (v) { return sisus.querySelectorAll(v); };
      var o13Lista = function () {
        return o13('.ohjelmointi__kasky:not(.ohjelmointi__kasky--kesken)');
      };
      var o13Kesken = function () {
        return sisus.querySelector('.ohjelmointi__kasky--kesken');
      };
      var o13Suunta = function (nuoli) {
        return Array.prototype.slice.call(
          o13('.ohjelmointi__rivi--suunnat .ohjelmointi__nappi'))
          .filter(function (b) { return b.textContent === nuoli; })[0];
      };
      var o13Luku = function (n) {
        return Array.prototype.slice.call(
          o13('.ohjelmointi__rivi--luvut .ohjelmointi__nappi'))
          .filter(function (b) { return b.textContent === String(n); })[0];
      };
      var o13Aja = sisus.querySelector('.ohjelmointi__aja');
      var vaihe13 = nyky.ohjVaihe || 0;
      ohjelmointiMitattu = true;

      if (vaihe13 === 0) {
        vaite(o13('.ohjelmointi__ruutu').length === O13.ruutuja,
              'luukku ' + paiva + ': laudalla on '
              + o13('.ohjelmointi__ruutu').length + ' ruutua eikä '
              + O13.ruutuja);
        vaite(!!sisus.querySelector('.ohjelmointi__robo'),
              'luukku ' + paiva + ': robottia ei ole laudalla');
        /* 📐 KUVITUKSEN MITAT OVAT HILJAISIA: vaara prosenttiluku ei kaada
           mitaan, se vain irrottaa laatat kuvan saumoista — ja sen nakee
           vain silmalla. Nama kaksi vaitetta lukevat kaksi eri suuntaa
           samasta kaavasta (P100 kohta 4). */
        var o13L = sisus.querySelector('.ohjelmointi__lauta')
                        .getBoundingClientRect();
        var o13Syd = sisus.querySelector('.ohjelmointi__sydan')
                          .getBoundingClientRect();
        var o13M = sisus.querySelector('.ohjelmointi__ruutu--maali')
                        .getBoundingClientRect();
        /* 📐 SYDÄN ON MAALIRUUDUSSA (Marko 12.12. klo 21.30, kumoaa
           P100 kohdan 4). Mitataan keskipisteiden etäisyys MOLEMMISSA
           suunnissa: pelkkä sarakevertailu oli tosi myös silloin, kun
           sydän leijui ruudukon yläpuolella. */
        var o13Ero = Math.hypot(
          (o13Syd.left + o13Syd.width / 2) - (o13M.left + o13M.width / 2),
          (o13Syd.top + o13Syd.height / 2) - (o13M.top + o13M.height / 2));
        vaite(o13Ero <= 3,
              'luukku ' + paiva + ': sydän ei ole maaliruudussa (ero '
              + Math.round(o13Ero) + ' px)');
        /* 📐 P101: LAUTA ON OLTAVA PELATTAVAN KOKOINEN. Marko mittasi
           puhelimella, etta 160 px:n lauta (puolet kortin leveydesta) ei
           riita. Vaite lukee SUHTEEN kortin sisaleveyteen, ei pikseleita:
           pikseliraja olisi vaara jokaisella muulla laitteella. */
        var o13Kortti = sisus.querySelector('.vuoro--ohjelmointi');
        vaite(!!o13Kortti,
              'luukku ' + paiva + ': tehtäväkortti ei saanut omaa luokkaansa');
        var o13Oh0 = sisus.querySelector('.ohjelmointi__ohjaimet');
        var o13Arkki0 = sisus.closest('dialog') || sisus.closest('.arkki');
        var o13Raja0 = o13Arkki0 ? o13Arkki0.getBoundingClientRect().bottom
                                 : window.innerHeight;
        if (o13Kortti && o13Oh0) {
          /* ⚠️ EHTO ON «ÄLÄ JÄTÄ TILAA KÄYTTÄMÄTTÄ», EI «OLE LEVEÄ».
             Lauta kutistuu tarkoituksella, kun korkeus loppuu ensin —
             ensimmäinen versio tästä väitteestä vaati 80 % leveyttä ja
             oli siksi punainen matalalla ruudulla, vaikka mikään ei ollut
             rikki. Vika, jota vastaan P101 kirjoitettiin, oli lauta joka
             jätti tilaa KÄYTTÄMÄTTÄ (puolet leveydestä, ruutua jäljellä). */
          /* ⚠️ VARA MITATAAN «OHITA TEHTÄVÄ» -NAPIN ALTA, EI OHJAINTEN
             (P110 kohta 2). Ohjainten alla oleva tila ei ole vapaata:
             siinä on nappi, jonka on mahduttava kokonaan. Vanha mitta
             teki tästä väitteestä punaisen heti, kun lauta väistyi
             napin tieltä — eli se olisi vaatinut rikkomaan P110:n. */
          var o13Apu0 = o13Kortti.querySelector('.vuoro__apu');
          var o13Alin = (o13Apu0 && o13Apu0.getBoundingClientRect().height
                         ? o13Apu0 : o13Oh0).getBoundingClientRect().bottom;
          var o13Osuus = o13L.width / o13Kortti.clientWidth;
          var o13Vara = o13Raja0 - o13Alin;
          vaite(o13Osuus > 0.9 || o13Vara < 28,
                'luukku ' + paiva + ': lauta on vain '
                + Math.round(o13Osuus * 100) + ' % kortin leveydestä, vaikka '
                + 'ruutua on jäljellä ' + Math.round(o13Vara) + ' px');
        }
        /* Ohjaimet JA «Ohita tehtava» mahtuvat ruudulle ilman vieritysta.
           ⚠️ Tassa luki «Ohita tehtava saa jaada alle», ja Marko naki
           napin leikkautuvan kortin alareunaan (P110 kohta 2). Nappi on
           tehtavan ainoa ulospaasy, jos lapsi juuttuu — leikkautuneena se
           on yhta hyvin poissa. */
        var o13Oh = sisus.querySelector('.ohjelmointi__ohjaimet');
        var o13Arkki = sisus.closest('dialog') || sisus.closest('.arkki');
        var o13Raja = o13Arkki ? o13Arkki.getBoundingClientRect().bottom
                               : window.innerHeight;
        /* ⚠️ VAIN RUUTUTILASSA. Vieritettavassa nakymassa kortti saa olla
           ruutua pidempi — se on kehitysnakyma, ei lapsen nakyma, ja siella
           vaite olisi pysyvasti punainen ilman etta mikaan on rikki. */
        vaite(!ruututila() || (!!o13Oh
              && o13Oh.getBoundingClientRect().bottom <= o13Raja + 1),
              'luukku ' + paiva + ': ohjaimet jäävät ruudun alle');
        var o13Apu = o13Kortti && o13Kortti.querySelector('.vuoro__apu');
        var o13Ohita = o13Apu && o13Apu.querySelector('.nappi');
        vaite(!ruututila() || (!!o13Ohita
              && o13Ohita.getBoundingClientRect().bottom <= o13Raja + 1),
              'luukku ' + paiva + ': «Ohita tehtävä» leikkautuu kortin '
              + 'alareunaan');
        /* ⛔ EI YLIMAARAISIA OHJERIVEJA (Marko 12.12. klo 21.17).
           Kysymysrivi nimesi sen, minka lapsi nakee napeista, ja
           aloitusrepliikki peitti seinan sydamen. Molemmat palaisivat
           huomaamatta: lisattaessa ne nayttavat avuliailta. */
        vaite(!sisus.querySelector('.ohjelmointi__kysymys'),
              'luukku ' + paiva + ': kysymysrivi palasi ohjainten ylle');
        /* Käynnistysnapilla on oltava nimi: kuvake yksin ei kerro mitään
           ruudunlukijalle (Marko 12.12. klo 22.12). */
        var o13AjaN = sisus.querySelector('.ohjelmointi__aja');
        vaite(!!o13AjaN
              && !!(o13AjaN.getAttribute('aria-label') || '').trim(),
              'luukku ' + paiva + ': käynnistysnapilla ei ole nimeä');
        /* ⛔ EI EMOJEITA EIKA EMOJINA PIIRTYVIA MERKKEJA (P110, Marko
           12.12. klo 22.45). iPhone piirtaa ▶:n harmaana laatikkona, eika
           sita nae koneen selaimesta — siksi vaite on merkista, ei
           ulkoasusta: nappi on SVG-kuvake ja sen teksti on tyhja. */
        vaite(!!o13AjaN && !!o13AjaN.querySelector('svg')
              && !(o13AjaN.textContent || '').trim(),
              'luukku ' + paiva + ': käynnistysnappi on merkki eikä kuvake');
        /* 📐 NUOLET JA NUMEROT OVAT SAMAN KORKUISIA (Marko 12.12. klo
           21.35). Vaiheet jakavat saman ruudun, joten korkeampi rivi
           venyttaa matalamman — ja venyminen nakyy VAIN mittaamalla,
           koska nappi nayttaa silloinkin napilta. */
        var o13Nuoli = sisus.querySelector(
          '.ohjelmointi__rivi--suunnat .ohjelmointi__nappi');
        var o13Luku = sisus.querySelector(
          '.ohjelmointi__rivi--luvut .ohjelmointi__nappi');
        if (o13Nuoli && o13Luku) {
          var o13Kork = Math.abs(o13Nuoli.getBoundingClientRect().height
                                 - o13Luku.getBoundingClientRect().height);
          vaite(o13Kork <= 2,
                'luukku ' + paiva + ': nuolinapit venyivät numeroita '
                + Math.round(o13Kork) + ' px korkeammiksi');
        }
        /* Puhekupla on laudan PAALLA, ei sen alla (P101 kohta 3). */
        var o13Kupla = sisus.querySelector('.ohjelmointi__kupla');
        vaite(!!o13Kupla && !o13Kupla.textContent.trim(),
              'luukku ' + paiva + ': kuplassa on ohjetekstiä jo alussa');
        vaite(!!o13Kupla
              && o13Kupla.getBoundingClientRect().top >= o13L.top - 1
              && o13Kupla.getBoundingClientRect().bottom <= o13L.bottom + 1,
              'luukku ' + paiva + ': robotin repliikki ei ole laudan päällä');
        var o13R = sisus.querySelector('.ohjelmointi__robo')
                        .getBoundingClientRect();
        var o13Y = (o13R.top + o13R.height / 2 - o13L.top) / o13L.height;
        /* Lähtöruudun keskikohta on 14,5 % + 10,625 % x 7,5 = 94,2 %. */
        vaite(o13Y > 0.88 && o13Y < 1,
              'luukku ' + paiva + ': robotti ei ole lähtöruudussa (pystysuunta '
              + Math.round(o13Y * 100) + ' %, odotus 94 %)');
        vaite(!o13Lista().length,
              'luukku ' + paiva + ': käskylista ei ole tyhjä alussa');
        vaite(!!o13Aja && o13Aja.disabled,
              'luukku ' + paiva + ': tyhjän ohjelman voi käynnistää');
        /* ⚠️ VAIN TOINEN KYSYMYS KERRALLAAN (P100 kohta 2) — JA TÄMÄ ON
           MITATTAVA NÄKYVYYTENÄ. `querySelector` löytää myös `hidden`
           elementin, joten «nappi on olemassa» olisi tosi kummassakin
           tilassa: ensimmäinen versio tästä väitteestä oli siksi
           pysyvästi punainen eikä mitannut mitään. */
        vaite(sisus.querySelector('.ohjelmointi__rivi--luvut').hidden,
              'luukku ' + paiva + ': askelmäärät näkyvät jo ennen suuntaa');
        nyky.ohjVaihe = 1;
        o13Suunta('↑').click();
        tehty = true;
      }
      else if (vaihe13 === 1) {
        /* ⚠️ TÄMÄ ON SE VÄITE, JOTA VARTEN LAPSI TESTASI: nuolen on
           SIIRRYTTÄVÄ käskyriville, ei jäätävä nappiriviin. */
        var k13 = o13Kesken();
        vaite(!!k13 && k13.textContent === '↑?',
              'luukku ' + paiva + ': nuoli ei siirtynyt käskyriville '
              + 'keskeneräiseksi käskyksi (' + (k13 ? k13.textContent : '–')
              + ')');
        vaite(!sisus.querySelector('.ohjelmointi__rivi--luvut').hidden,
              'luukku ' + paiva + ': askelmääriä ei kysytä suunnan jälkeen');
        vaite(sisus.querySelector('.ohjelmointi__rivi--suunnat').hidden,
              'luukku ' + paiva + ': suunta ja askelmäärä näkyvät yhtä aikaa');
        nyky.ohjVaihe = 2;
        /* ⚠️ ENSIN TAHALLAAN PÄIN JÄÄTÄ. «↑6» vie robotin jääpaakkuun
           viidennellä askeleella, ja juuri se mittaa kaksi sääntöä, joita
           onnistunut ajo ei mittaa: este pysäyttää, EIKÄ epäonnistuminen
           pyyhi käskylistaa. Ilman tätä kierrosta molemmat läpäisivät
           mutaation (mitattu 12.12.2026). */
        o13Luku(6).click();
        tehty = true;
      }
      else if (vaihe13 === 2) {
        vaite(o13Lista().length === 1
              && o13Lista()[0].textContent === '↑6',
              'luukku ' + paiva + ': valmis käsky ei ole listassa muodossa ↑6');
        vaite(!o13Kesken(),
              'luukku ' + paiva + ': keskeneräinen käsky jäi listaan');
        nyky.ohjVaihe = 3;
        nyky.ohjOdotus = 0;
        o13Aja.click();
        tehty = true;
      }
      else if (vaihe13 === 3) {
        /* Odotetaan, kunnes robotti on palannut alkuun (napit auki).
           ⚠️ TÖRMÄYSKUVA ON NÄKYVISSÄ VAIN 1,6 s, joten se on poimittava
           odotuksen aikana lipuksi — jälkikäteen luettuna robotti on jo
           tavallinen, ja väite mittaisi tyhjää. */
        if (o13Aja.disabled && nyky.ohjOdotus < 30) {
          nyky.ohjOdotus += 1;
          var o13Rob = sisus.querySelector('.ohjelmointi__robo');
          if (o13Rob && /liukas/.test(o13Rob.getAttribute('src') || '')) {
            nyky.ohjKuvaNahty = true;
            /* 📐 Suurennus mitataan TÖRMÄYSHETKELLÄ: 1,6 s:n kuluttua
               robotti on taas tavallinen ja luku olisi 1,0. */
            var o13Laatta = sisus.querySelector('.ohjelmointi__ruutu');
            if (o13Laatta) {
              nyky.ohjIskuKoko = o13Rob.getBoundingClientRect().width
                / (o13Laatta.getBoundingClientRect().width || 1);
            }
          }
          tehty = true;
        } else {
          /* 🎤 RUUTUTEKSTI = NAUHA (P113 kohta 4). «LIUKASTUIN. PALAAN
             ALKUUN.» on `tehtava-13-liukas`in sanat; jos teksti ajautuu
             siitä, lapsi kuulee yhden lauseen ja lukee toisen. */
          vaite((sisus.innerText || '').indexOf('PALAAN ALKUUN') >= 0,
                'luukku ' + paiva + ': robotti ei pysähtynyt esteeseen');
          vaite((sisus.innerText || '').indexOf('LIUKASTUIN') >= 0,
                'luukku ' + paiva + ': repliikki ei vastaa äänitettä');
          vaite((nyky.ohjIskuKoko || 0) >= 1.4,
                'luukku ' + paiva + ': törmäyskuva ei suurentunut (laatan '
                + Math.round((nyky.ohjIskuKoko || 0) * 100) + ' %)');
          /* «↑6» vie jääpaakkuun, joten odotettu kuva on `-liukas`
             (P100 kohta 4). */
          vaite(!!nyky.ohjKuvaNahty,
                'luukku ' + paiva + ': robotti ei vaihtanut törmäyskuvaan');
          /* 📐 SYDAN EI SAA JAADA TEKSTIN ALLE (Marko 12.12. klo 21.17).
             Nyt kuplassa LUKEE jotain, joten tama on se hetki, jolloin
             peitto on mahdollinen — tyhjalla kuplalla vaite olisi tosi
             mittaamatta mitaan. */
          var o13K2 = sisus.querySelector('.ohjelmointi__kupla');
          var o13S2 = sisus.querySelector('.ohjelmointi__sydan');
          if (o13K2 && o13S2 && o13K2.textContent.trim()) {
            var kr = o13K2.getBoundingClientRect();
            var sr = o13S2.getBoundingClientRect();
            vaite(kr.top > sr.bottom || kr.bottom < sr.top,
                  'luukku ' + paiva + ': robotin repliikki peittää '
                  + 'seinän sydämen');
          }
          var o13Rob2 = sisus.querySelector('.ohjelmointi__robo');
          vaite(!!o13Rob2 && !/liukas|jaassa/.test(o13Rob2.getAttribute('src')
                                                   || ''),
                'luukku ' + paiva + ': törmäyskuva jäi päälle paluun jälkeen');
          vaite(o13Lista().length === 1,
                'luukku ' + paiva + ': epäonnistuminen pyyhki käskylistan ('
                + o13Lista().length + ' käskyä jäljellä) — korjattavaa ei ole');
          vaite(!sisus.querySelector('.ohjelmointi--valmis'),
                'luukku ' + paiva + ': tehtävä meni läpi törmäyksestä');
          /* Valmiin käskyn napautus poistaa sen (P100 kohta 2).
             ⚠️ VARTIJA EI SAA KAATUA SIIHEN, MITÄ SE MITTAA. Jos lista on
             pyyhitty, yllä oleva väite on jo punainen — mutta kaatuva
             `.click()` korvaisi sen viestin sanoilla «sivu kaatui», eli
             mittaus kertoisi vähemmän kuin se tietää. */
          if (o13Lista()[0]) o13Lista()[0].click();
          nyky.ohjVaihe = 35;
          tehty = true;
        }
      }
      else if (vaihe13 === 35) {
        vaite(!o13Lista().length,
              'luukku ' + paiva + ': käskyä ei voi poistaa napauttamalla');
        /* ⏱️ KUPLA VAIKENEE NAPAUTUKSESTA (Marko 12.12. klo 22.09).
           Edellinen vaihe napautti käskyä silloin, kun törmäysrepliikki oli
           näkyvissä — eli tämä mittaa juuri sen hetken, jossa teksti jäi
           ennen laudan päälle. ⚠️ 5 s:n itsestään vaikeneminen käyttää
           samaa `vaikene`a, joten mekanismi on vartioitu; VIIVE ITSE EI
           OLE — kävelijän askelbudjetti (60/päivä) ei riitä odottamaan. */
        var o13Ku3 = sisus.querySelector('.ohjelmointi__kupla');
        vaite(!!o13Ku3 && !o13Ku3.textContent.trim(),
              'luukku ' + paiva + ': repliikki jäi laudalle napautuksen '
              + 'jälkeen');
        nyky.ohjVaihe = 4;
        o13Suunta('↑').click();
        tehty = true;
      }
      else if (vaihe13 >= 4 && vaihe13 <= 8) {
        /* ↑4 →4 ↑3: suunta ja luku vuorotellen. */
        var jono13 = [['luku', 4], ['suunta', '→'], ['luku', 4],
                      ['suunta', '↑'], ['luku', 3]];
        var teko13 = jono13[vaihe13 - 4];
        var nappi13 = teko13[0] === 'luku' ? o13Luku(teko13[1])
                                           : o13Suunta(teko13[1]);
        vaite(!!nappi13, 'luukku ' + paiva + ': nappi ' + teko13[1]
              + ' puuttuu vaiheessa ' + vaihe13);
        if (nappi13) nappi13.click();
        nyky.ohjVaihe = vaihe13 + 1;
        tehty = true;
      }
      else if (vaihe13 === 9) {
        vaite(o13Lista().length === 3,
              'luukku ' + paiva + ': listassa on ' + o13Lista().length
              + ' käskyä eikä 3');
        vaite(!!o13Aja && !o13Aja.disabled,
              'luukku ' + paiva + ': valmista ohjelmaa ei voi käynnistää');
        nyky.ohjVaihe = 10;
        nyky.ohjOdotus = 0;
        o13Aja.click();
        tehty = true;
      }
      else {
        /* Yksitoista askelta á 380 ms. Odotetaan, ei kiirehditä. */
        if (!sisus.querySelector('.ohjelmointi--valmis')
            && nyky.ohjOdotus < 30) {
          nyky.ohjOdotus += 1;
          tehty = true;
        } else {
          vaite(!!sisus.querySelector('.ohjelmointi--valmis'),
                'luukku ' + paiva + ': robotti ei päässyt sydämelle '
                + 'ohjelmalla ↑4 →4 ↑3');
          vaite(o13Lista().length === 3,
                'luukku ' + paiva + ': käskylista katosi ajon aikana');
          var jatka13 = Array.prototype.slice.call(
            sisus.querySelectorAll('.vuoro button'))
            .filter(function (b) {
              return b.textContent === 'Jatka' && !b.disabled;
            })[0];
          vaite(!!jatka13, 'luukku ' + paiva + ': perille päästyä ei ole '
                + '«Jatka»-nappia (P57)');
          if (jatka13) jatka13.click();
          tehty = true;
        }
      }
    }
    /* ⚠️ LUUKKU 12 · VENTTIILIT JA UUNI (P95). Oma haara, ja se on ENNEN
       avaushaaraa: luukku 12 käyttää venttiilin ILMETTÄ (`.avaus__osa`)
       mutta omaa koneistoaan, joten ilman tätä järjestystä avaushaara
       kaappaisi sen ja mittaisi sitä luukun 18 säännöillä.

       ⚠️ ODOTUKSET ON KIRJOITETTU TÄHÄN, EI LUETTU `tehtavat.json`ista —
       sama syy kuin avaushaarassa. Jos luvut muuttuvat tarkoituksella,
       tämän on tarkoitus mennä punaiseksi.

       ⚠️ KOLMAS EPÄONNISTUMINEN (Poksin apu) EI MAHDU TÄHÄN. Yksi yritys
       kestää noin 3 s, ja kävelijän katto on 60 askelta päivää kohden —
       kolme epäonnistumista söisi sen yksin. Tässä mitataan yksi
       epäonnistuminen ja yksi onnistuminen, ja lisäksi se, ETTEI apu
       tule liian aikaisin. ⛔ Älä lisää tänne kahta ylimääräistä
       yritystä: katto tulee vastaan ja oire olisi «tarina ei päässyt
       loppuun», joka ei kerro mitään tästä. */
    else if (sisus.querySelector('.uuni12')) {
      nyky.lopetusOma = true;
      var U12 = { kaikki: 12, alussa: 4, tarve: 9, jaatyy: 2 };
      var u12 = function (v) { return sisus.querySelectorAll(v).length; };
      var u12Auki = function () { return u12('.avaus__osa--auki'); };
      var u12Kiinni = function () {
        return uudet('.avaus__osa').filter(function (n) {
          return !n.classList.contains('avaus__osa--auki')
            && !n.classList.contains('avaus__osa--jaassa') && !n.disabled;
        });
      };
      var u12Uuni = sisus.querySelector('.uuni12__uuni');
      /* P96: venttiilin tila luetaan KUVASTA. ⚠️ Marko klo 21.26:
         «Ainakin äsken ne oli kaikki saman näköisiä eikä siitä tiedä
         milloin venttiili on auki ja milloin kiinni.» Luokka yksin ei
         enää riitä väitteeksi: se oli tosi myös silloin kun kaikki
         näyttivät samalta. */
      var u12Kuva = function (n) {
        var k = n && n.querySelector('img');
        return (k && k.getAttribute('src')) || '';
      };
      var u12Tausta = function () {
        return u12Kuva({ querySelector: function () {
          return sisus.querySelector('.uuni12__tausta'); } });
      };
      var u12Kesken = function () { return !!sisus.querySelector('.uuni12--kaynnissa'); };
      var vaihe12 = nyky.uuniVaihe || 0;
      uuniMitattu = true;

      if (vaihe12 === 0) {
        vaite(u12('.avaus__osa') === U12.kaikki,
              'luukku ' + paiva + ': venttiilejä ei ole ' + U12.kaikki
              + ' vaan ' + u12('.avaus__osa'));
        vaite(u12Auki() === U12.alussa,
              'luukku ' + paiva + ': alussa auki on ' + u12Auki()
              + ' eikä ' + U12.alussa);
        /* Alussa auki olevat eivät ole lapsen tekoja: niitä ei saa sulkea,
           tai tehtävästä voisi tehdä ratkeamattoman. */
        /* 🔴 `uudet()` EI KELPAA TÄHÄN: se suodattaa pois juuri ne
           elementit jotka ovat `disabled`, joten `every` saisi tyhjän
           listan ja olisi aina tosi — väite olisi pysyvästi vihreä juuri
           siitä viasta jota vastaan se on. */
        vaite(Array.prototype.slice.call(sisus.querySelectorAll('.avaus__osa--auki'))
              .every(function (n) { return n.disabled; }),
              'luukku ' + paiva + ': alussa auki olevan venttiilin voi sulkea');
        vaite(!!u12Uuni && u12Uuni.disabled,
              'luukku ' + paiva + ': uunin voi käynnistää ennen kuin lapsi on '
              + 'avannut yhtään venttiiliä');
        vaite(!!sisus.querySelector('.uuni12__neula'),
              'luukku ' + paiva + ': mittarin neulaa ei ole — uunin vastaus jää '
              + 'pelkäksi tekstiksi');
        /* ⚠️ KOKO NÄKYMÄ ON KUVA (P96 kohta 1), ei kooste paloista. */
        vaite(/luukku-12-tausta-kylma\.webp$/.test(u12Tausta()),
              'luukku ' + paiva + ': taustakuva ei ole kylmä uuni ('
              + u12Tausta() + ')');
        var kiinniKuva12 = u12Kuva(u12Kiinni()[0]);
        var aukiKuva12 = u12Kuva(sisus.querySelector('.avaus__osa--auki'));
        vaite(/venttiili-kiinni\.webp$/.test(kiinniKuva12)
              && /venttiili-auki\.webp$/.test(aukiKuva12),
              'luukku ' + paiva + ': venttiilin tila ei näy kuvasta (kiinni='
              + kiinniKuva12 + ', auki=' + aukiKuva12 + ')');
        vaite(kiinniKuva12 !== aukiKuva12,
              'luukku ' + paiva + ': auki ja kiinni näyttävät samalta');
        /* ⚠️ EI LASKURIA: määrä on tarinan kysymys ja lapsen vastaus. */
        var teksti12 = ((sisus.querySelector('.vuoro:not(.vuoro--tehty)') || {}).innerText || '');
        vaite(!/\d/.test(teksti12),
              'luukku ' + paiva + ': vuorossa näkyy luku, jonka lapsi laskee itse: '
              + teksti12.slice(0, 80));
        nyky.uuniVaihe = 1;
        u12Kiinni()[0].click();
        tehty = true;
      }
      else if (vaihe12 === 1) {
        vaite(u12Auki() === U12.alussa + 1,
              'luukku ' + paiva + ': napautettu venttiili ei avautunut');
        vaite(!!u12Uuni && !u12Uuni.disabled,
              'luukku ' + paiva + ': uuni ei käynnisty vaikka lapsi on avannut '
              + 'venttiilin');
        /* «Avaa ja sulje samaa venttiiliä»: lapsen oma avaus on peruttavissa. */
        sisus.querySelector('.avaus__osa--auki:not([disabled])').click();
        nyky.uuniVaihe = 2;
        tehty = true;
      }
      else if (vaihe12 === 2) {
        vaite(u12Auki() === U12.alussa,
              'luukku ' + paiva + ': lapsen avaamaa venttiiliä ei voi sulkea ('
              + u12Auki() + ' auki)');
        vaite(!!u12Uuni && u12Uuni.disabled,
              'luukku ' + paiva + ': uuni jäi käynnistettäväksi, vaikka lapsen '
              + 'avaamia venttiilejä ei ole');
        /* Viisi auki → savu vie kaksi → seitsemän. Uuni jää kylmäksi. */
        u12Kiinni().slice(0, 5).forEach(function (n) { n.click(); });
        nyky.uuniVaihe = 3;
        nyky.uuniOdotus = 0;
        u12Uuni.click();
        tehty = true;
      }
      else if (vaihe12 === 3) {
        /* Savu jäädyttää kaksi viimeksi avattua. Mitataan se ikkunassa,
           jossa jää on näkyvissä — ei tuloksesta, jota ei ole enää. */
        if (!u12('.avaus__osa--jaassa') && nyky.uuniOdotus < 14) {
          nyky.uuniOdotus += 1;
          tehty = true;
        } else {
          vaite(u12('.avaus__osa--jaassa') === U12.jaatyy,
                'luukku ' + paiva + ': savu jäädytti ' + u12('.avaus__osa--jaassa')
                + ' venttiiliä eikä ' + U12.jaatyy);
          vaite(u12Auki() === U12.alussa + 5 - U12.jaatyy,
                'luukku ' + paiva + ': savun jälkeen auki on ' + u12Auki()
                + ' eikä ' + (U12.alussa + 5 - U12.jaatyy));
          vaite(!sisus.querySelector('.uuni12--valmis'),
                'luukku ' + paiva + ': uuni käynnistyi väärällä määrällä');
          vaite(/venttiili-jaassa\.webp$/.test(
                  u12Kuva(sisus.querySelector('.avaus__osa--jaassa'))),
                'luukku ' + paiva + ': jäätynyt venttiili ei näytä jäiseltä ('
                + u12Kuva(sisus.querySelector('.avaus__osa--jaassa')) + ')');
          /* P97: savu on kuva, ja kertoja kertoo mitä se teki. */
          var savu12 = sisus.querySelector('.uuni12__savu');
          vaite(!!savu12 && /luukku-12-savu\.webp$/.test(
                  savu12.getAttribute('src') || ''),
                'luukku ' + paiva + ': ahneuden savu ei näy kuvana');
          vaite(((sisus.querySelector('.uuni12__savuteksti') || {}).textContent
                 || '').indexOf('savu') > 0,
                'luukku ' + paiva + ': kertoja ei kerro mitä savu teki');
          nyky.uuniVaihe = 4;
          nyky.uuniOdotus = 0;
          tehty = true;
        }
      }
      else if (vaihe12 === 4) {
        /* Jää sulaa ja venttiilit palaavat alkutilaan: jokainen yritys
           alkaa samasta kohdasta. */
        if (u12Kesken() && nyky.uuniOdotus < 16) {
          nyky.uuniOdotus += 1;
          tehty = true;
        } else {
          vaite(u12Auki() === U12.alussa && !u12('.avaus__osa--jaassa'),
                'luukku ' + paiva + ': epäonnistumisen jälkeen ei palattu '
                + 'alkutilaan (' + u12Auki() + ' auki, '
                + u12('.avaus__osa--jaassa') + ' jäässä)');
          vaite(!sisus.querySelector('.uuni12__vihje'),
                'luukku ' + paiva + ': Poksin apu tuli jo ensimmäisestä '
                + 'epäonnistumisesta — lapsi ei ehtinyt hoksata itse');
          u12Kiinni().slice(0, U12.tarve + U12.jaatyy - U12.alussa)
            .forEach(function (n) { n.click(); });
          nyky.uuniVaihe = 5;
          nyky.uuniOdotus = 0;
          u12Uuni.click();
          tehty = true;
        }
      }
      else {
        if (u12Kesken() && nyky.uuniOdotus < 16) {
          nyky.uuniOdotus += 1;
          tehty = true;
        } else {
          vaite(u12Auki() === U12.tarve,
                'luukku ' + paiva + ': savun jälkeen auki on ' + u12Auki()
                + ' eikä ' + U12.tarve);
          vaite(!!sisus.querySelector('.uuni12--valmis'),
                'luukku ' + paiva + ': uuni ei käynnistynyt oikealla määrällä');
          /* P96 kohta 1: lämmin uuni on OMA taustakuvansa, ei suodatin. */
          vaite(/luukku-12-tausta-lammin\.webp$/.test(u12Tausta()),
                'luukku ' + paiva + ': uunin liekit eivät muuttuneet lämpimiksi ('
                + u12Tausta() + ')');
          var jatka12 = Array.prototype.slice.call(sisus.querySelectorAll('.vuoro button'))
            .filter(function (b) { return b.textContent === 'Jatka' && !b.disabled; })[0];
          vaite(!!jatka12, 'luukku ' + paiva + ': uunin käynnistyttyä ei ole '
                + '«Jatka»-nappia — lopputulos katoaisi ajastimella (P57)');
          if (jatka12) { jatkoMitattu = true; jatka12.click(); }
          tehty = true;
        }
      }
    }
    else if (sisus.querySelector('.avaus__osa')) {
      /* Säkit (18) lukevat avatun ruudukon ennen napautusta. */
      nyky.lopetusOma = true;
      /* Luukku 18: avaaminen yksi kerrallaan. ⚠️ Luukku 12 käytti tätä
         samaa koneistoa 11.12.2026 asti; sillä on nyt oma (P95).

         ⚠️ ODOTUKSET ON KIRJOITETTU TÄHÄN, EIKÄ LUETTU `tehtavat.json`ista.
         Koe, joka lukee odotuksensa samasta taulukosta jota se tarkistaa,
         on sokea juuri sille muutokselle jota vastaan se on (sama oppi kuin
         `kiintiokoe`ssa). Jos luvut muuttuvat tarkoituksella, tämän on
         tarkoitus mennä punaiseksi. */
      var ODOTUS = { 18: { kaikki: 10, alussa: 3, itse: 2, tarve: 10 } };
      var odotus = ODOTUS[paiva];
      var kaikkiA = sisus.querySelectorAll('.avaus__osa');
      var aukiA = function () { return sisus.querySelectorAll('.avaus__osa--auki').length; };
      var kiinniA = uudet('.avaus__osa').filter(function (n) {
        return !n.classList.contains('avaus__osa--auki');
      });
      var vaiheA = nyky.avausVaihe || 0;

      if (vaiheA === 0) {
        avausMitattu = true;
        vaite(!!odotus,
              'luukku ' + paiva + ': avaustehtava ilman odotusta kokeessa — lisää se ODOTUS-taulukkoon');
        if (odotus) {
          vaite(kaikkiA.length === odotus.kaikki,
                'luukku ' + paiva + ': avattavia ei ole ' + odotus.kaikki
                + ' vaan ' + kaikkiA.length);
          vaite(aukiA() >= odotus.alussa,
                'luukku ' + paiva + ': alussa auki on ' + aukiA()
                + ', pitäisi olla vähintään ' + odotus.alussa);
        }
        /* ⚠️ EI LASKURIA: määrä on tarinan kysymys ja lapsen vastaus. */
        var tekstiA = ((sisus.querySelector('.vuoro:not(.vuoro--tehty)') || {}).innerText || '')
          .toLowerCase();
        vaite(!/\d/.test(tekstiA),
              'luukku ' + paiva + ': vuorossa näkyy luku, jonka lapsi laskee itse: ' + tekstiA);
        nyky.avausVaihe = 1;
        nyky.avausOdotuksia = 0;
        tehty = true;                 // ei napautusta: tarinan omat saavat avautua
      }
      else if (vaiheA === 1) {
        /* Tarinan omat avautumiset tulevat ajastimella, joten odotetaan niitä
           — mutta rajallisesti, jotta puuttuminen näkyy eikä jumita. */
        if (odotus && odotus.itse && aukiA() < odotus.alussa + odotus.itse
            && nyky.avausOdotuksia < 7) {
          nyky.avausOdotuksia = (nyky.avausOdotuksia || 0) + 1;
          tehty = true;
        } else {
          if (odotus && odotus.itse) {
            vaite(aukiA() >= odotus.alussa + odotus.itse,
                  'luukku ' + paiva + ': tarinan omat avautumiset eivät tapahtuneet itsestään ('
                  + aukiA() + ' auki, odotettiin ' + (odotus.alussa + odotus.itse) + ')');
          }
          nyky.avausEnnen = aukiA();
          nyky.avausSuljettuSrc = (kiinniA[0].querySelector('.avaus__runko') || {}).src || '';
          nyky.avausVaihe = 2;
          kiinniA[0].click();
          tehty = true;
        }
      }
      else if (vaiheA === 2) {
        vaite(aukiA() === nyky.avausEnnen + 1,
              'luukku ' + paiva + ': napautettu ei avautunut (' + nyky.avausEnnen
              + ' → ' + aukiA() + ')');
        var vipuA = sisus.querySelector('.avaus__osa--auki .avaus__vipu');
        if (vipuA) {
          vaite(getComputedStyle(vipuA).transform !== 'none',
                'luukku ' + paiva + ': avatun vipu ei käänny');
        } else {
          /* Runko vaihtuu toiseen kuvaan: avatun ja suljetun on erotettava. */
          var aukiSrc = (sisus.querySelector('.avaus__osa--auki .avaus__runko') || {}).src || '';
          vaite(aukiSrc && aukiSrc !== nyky.avausSuljettuSrc,
                'luukku ' + paiva + ': avatun kuva on sama kuin suljetun — tilaa ei näe');
        }
        nyky.avausVaihe = 3;
        kiinniA.forEach(function (n) { n.click(); });
        tehty = true;
      }
      else {
        if (odotus) {
          vaite(aukiA() === odotus.tarve,
                'luukku ' + paiva + ': auki on ' + aukiA() + ' eikä ' + odotus.tarve
                + ' — maailma vastasi väärällä määrällä tai liian moni avautui');
        }
        /* ⚠️ P57 · AVATTU SÄKKI JÄÄ, KUNNES LAPSI JATKAA. Tässä oli
           `setTimeout(valmis, 1600)`: viimeinen napautus vaihtoi säkin
           kuvan, ja 1,6 s myöhemmin `tiivistaVuoro` purki koko ruudukon.
           ⚠️ KÄVELIJÄN ON NAPAUTETTAVA SE. Ilman napautusta luukku ei
           etene lainkaan, eikä vika näkyisi tässä vaan neljän mutkan
           päässä («tarina ei päässyt loppuun»). */
        var jatkaA = Array.prototype.slice.call(sisus.querySelectorAll('.vuoro button'))
          .filter(function (b) { return b.textContent === 'Jatka' && !b.disabled; })[0];
        vaite(!!jatkaA, 'luukku ' + paiva + ': avaamisen jälkeen ei ole '
              + '«Jatka»-nappia — lopputulos katoaisi ajastimella (P57)');
        vaite(aukiA() === odotus.tarve && !!sisus.querySelector('.avaus--valmis'),
              'luukku ' + paiva + ': avatut eivät jääneet näkyviin (P57)');
        if (jatkaA) { jatkoMitattu = true; jatkaA.click(); }
        tehty = true;
      }
    }
    /* ⚠️ LUUKKU 9: KYSYMYS ENNEN JAKAMISTA (P78 kohta 3). Haara on ENNEN
       hyllyhaaraa ja tunnistaa valintarivin omasta luokastaan — ei
       päivänumerosta. ⚠️ Ja hyllyä EI ole DOMissa ennen vastausta
       (`kaynnista()` kiinnittää sen), joten tässä mitataan juuri se: ettei
       lapsi voi napauttaa sientä ennen kuin on vastannut. Yleinen
       `.valinta`-haara on ketjun lopussa, joten se ei osu tähän. */
    /* 🔴 HAARA EI SAA OSUA KAHDESTI (mitattu 7.12.2026). Vastattu
       valintarivi jaa DOMiin (`display: none`), joten selain loytaa sen
       yha — ja toisella kierroksella hylly oli jo ruudulla, eli vaite
       «hylly ennen kysymysta» hälytti omasta kavelystaan. */
    else if (sisus.querySelector('.valinnat--sienet .valinta')
             && !nyky.sienetVastaus) {
      var kysRivi9 = sisus.querySelector('.valinnat--sienet');
      /* 🔴 PALAUTE SAMASTA KORTISTA, EI OSIOSTA. Sama oppi kuin P76:n
         toistonapissa: `sisus`ista haettu `.palaute` voi olla toisen
         vuoron oma, ja silloin vaite mittaa vaaraa tekstia. */
      var kortti9 = kysRivi9.closest('.vuoro') || sisus;
      var kysPal9 = kortti9.querySelector('.palaute');
      /* ⛔ EI `sienetMitattu = true` TASSA (mitattu 7.12.2026). Lippu
         vastaa sienivaiheesta, ja kun se nostettiin jo kysymyksesta,
         koko `.hylly`-haara jai saavuttamatta ilman etta yksikaan
         vaite punertui: sarja oli vihrea koska se ei mitannut mitaan. */
      vaite(!sisus.querySelector('.hylly'),
            'luukku ' + paiva + ': sienihylly on ruudulla jo ennen kuin '
            + 'lapsi on vastannut kysymykseen (P78 kohta 3)');
      vaite(!!kysPal9 && /riittäv/i.test(kysPal9.textContent),
            'luukku ' + paiva + ': kysymystä «Riittävätkö sienet?» ei näytetä '
            + '— «' + ((kysPal9 || {}).textContent || '') + '»');
      var napit9 = Array.prototype.slice.call(kysRivi9.querySelectorAll('.valinta'));
      vaite(napit9.length === 2
            && /kyllä/i.test(napit9[0].textContent)
            && /^ei$/i.test(napit9[1].textContent.trim()),
            'luukku ' + paiva + ': kysymyksen valinnat eivät ole Kyllä / Ei ('
            + napit9.map(function (n) { return n.textContent; }).join(' · ') + ')');
      napit9[0].click();
      /* Kuittaus heti: ⛔ ei oikein/väärin, ja lapsen oma vastaus mukana. */
      var jalkeen9 = kortti9.querySelector('.palaute');
      vaite(!!jalkeen9 && /vastasit kyllä/i.test(jalkeen9.textContent),
            'luukku ' + paiva + ': vastauksen kuittaus ei toista lapsen '
            + 'vastausta — «' + ((jalkeen9 || {}).textContent || '') + '»');
      vaite(!jalkeen9 || !/(väärin|oikein)/i.test(jalkeen9.textContent),
            'luukku ' + paiva + ': vastauksesta annetaan arvosana');
      nyky.sienetVastaus = true;
      /* 🔴 OMA AJASTIN, EI `tehty = true` (mitattu 7.12.2026). Ketjun
         loppu ottaa seuraavan askeleen 260 ms:n paasta, mutta hylly
         rakennetaan vasta `setTimeout(kaynnista, 900)`:n jalkeen —
         joten kavelija katsoi tyhjaa korttia, hyppasi avustettuun
         etenemiseen ja luukun 9 omat vaitteet jaivat ajamatta. */
      setTimeout(function () { toimi(paiva, askel + 1, valmis); }, 1200);
      return;
    }
    /* ⚠️ VALITSIN ON `.hylly--vaiheet` EIKA `.hylly`, vaikka hylly on nyt
       vain yksi. Tassa oli 9.12.2026 asti KAKSI haaraa — vanha julkinen ja
       esikatselu — ja esikatselun oli pakko olla ensin, koska uudessa
       DOMissa on myos `.hylly`. Vanha haara poistui kun lippu poistui
       («Ota esikatselulippu pois»), mutta valitsin jaa tarkaksi: jos
       `.hylly` joskus syntyy jostain muusta, tama haara ei osu siihen
       vaieten. */
    else if (sisus.querySelector('.hylly--vaiheet')) {
      /* Luukku 9 napauttaa lopetusnapin itse, ks. vaihe 7. */
      nyky.lopetusOma = true;
      /* Luukku 9 (P86): kaksi vaihetta ja kaksi laskurivia, jotka syntyvat
         lapsen teoista.

         ⚠️ TAMA HAARA MITTAA VIISI ASIAA, JOITA VANHA TEHTAVA EI VOINUT
         MITATA (P86 kohta 7): kuivuneen poisto kasvattaa laskua · tuore ei
         poistu vaiheessa 1 · neljas sieni samalle pizzalle ei mene ·
         `15 : 3 = 5` syntyy vasta viidennen pizzan tayttyessa · ja veto
         sormella alkaa heti ilman pitoa (P75 kohta 1). */
      var hyllyV = sisus.querySelector('.hylly--vaiheet');
      var korttiV = hyllyV.closest('.vuoro') || sisus;
      var rivitV = function () {
        return Array.prototype.slice
          .call(korttiV.querySelectorAll('.sienilasku__rivi'))
          .map(function (x) { return x.textContent.trim(); });
      };
      var tuoreetV = function () {
        return Array.prototype.slice
          .call(hyllyV.querySelectorAll('.sieni:not(.sieni--kuivunut)'))
          .filter(function (n) { return !n.disabled; });
      };
      var kuivatV = Array.prototype.slice
        .call(hyllyV.querySelectorAll('.sieni--kuivunut'));
      var odottajatV = function () {
        return Array.prototype.slice.call(korttiV.querySelectorAll('.odottaja'));
      };
      var palojaV = function (nappi) {
        return nappi.querySelectorAll('.pohja__tayte').length;
      };
      var taydetV = function () {
        return odottajatV().filter(function (x) { return palojaV(x) === 3; }).length;
      };
      var palV = function () {
        var p = korttiV.querySelector('.palaute');
        return p ? p.textContent.trim() : '';
      };
      /* Yksi sieni pizzalle: valitse hyllylta ja napauta pizzaa.
         ⚠️ NAPAUTUS ON KAKSISUUNTAINEN (valitse / peru valinta), joten
         valinta VARMISTETAAN ennen pizzan napautusta. Ilman tata jo valitun
         sienen napautus purkaisi valinnan, pizza jaisi tyhjaksi — ja kavely
         jatkuisi niin kuin sieni olisi menny perille. */
      var anV = function (sieni, nappi) {
        if (!sieni.classList.contains('sieni--valittu')) sieni.click();
        if (!sieni.classList.contains('sieni--valittu')) sieni.click();
        nappi.click();
      };
      var vaiheV = nyky.sienetVaihetta || 0;

      if (vaiheV === 0) {
        sienetMitattu = true;
        sienetVaiheetMitattu = true;
        vaite(!!nyky.sienetVastaus,
              'luukku ' + paiva + ': hylly ilmestyi ilman kysymystä (P78 kohta 3)');
        vaite(kuivatV.length === 5,
              'luukku ' + paiva + ': kuivuneita sieniä ei ole viisi ('
              + kuivatV.length + ')');
        vaite(tuoreetV().length === 15,
              'luukku ' + paiva + ': käyttökelpoisia sieniä ei ole viisitoista ('
              + tuoreetV().length + ')');
        /* ⚠️ NAMA KAKSI VAITETTA SIIRRETTIIN TANNE 9.12.2026 poistetusta
           julkisesta haarasta. Ne eivat ole uuden tehtavan omia, mutta ne
           ovat AINOAT jotka mittaavat hyllyn asettelun ja «luukku 9 ei ole
           laskuluukku» — ilman siirtoa mutaatio «sienihylly kuuteen
           sarakkeeseen» olisi jaanyt vihreaksi. */
        /* P2: luukku 9 ei ole laskuluukku — täällä lasketaan SIENIÄ, ei arvoa. */
        vaite(sisus.querySelectorAll('.tayte__arvo').length === 0,
              'luukku ' + paiva + ': täytteen arvo näkyy, vaikka tämä ei ole laskuluukku');
        /* P78 kohta 3 · hylly on viidessä sarakkeessa kuten pankin hyllyt.
           ⚠️ Luetaan `gridTemplateColumns`ista eikä napeista: `flex-wrap`
           antaisi oikean näköisen rivityksen vain tällä leveydellä. */
        var sarV = getComputedStyle(hyllyV).gridTemplateColumns.trim().split(/\s+/);
        vaite(sarV.length === 5,
              'luukku ' + paiva + ': sienihyllyssä ei ole viittä saraketta ('
              + sarV.length + ': ' + sarV.join(' ') + ')');
        /* ⚠️ ENSIMMAINEN RIVI ON PELKKA «20», EI «20 − 0»: lasku kasvaa
           lapsen poistoista, eika ruudulla ole laskua ennen tekoa. */
        vaite(rivitV()[0] === '20',
              'luukku ' + paiva + ': laskun ensimmäinen rivi ei ole «20» — «'
              + rivitV()[0] + '»');
        vaite(rivitV()[1] === '',
              'luukku ' + paiva + ': jakolasku näkyy ennen kuin yksikään pizza '
              + 'on täynnä — «' + rivitV()[1] + '»');
        /* ⛔ EI PIZZOJA VIELA: vaihe 1 on sienten tarkistus, ja pizzat
           ruudulla kutsuisivat napauttamaan niita ennen ohjetta. */
        vaite(odottajatV().length === 0,
              'luukku ' + paiva + ': pizzat ovat ruudulla jo vaiheessa 1 ('
              + odottajatV().length + ')');
        vaite(/kuivuneet sienet pois/i.test(palV()),
              'luukku ' + paiva + ': vaiheen 1 ohjetta ei näytetä — «' + palV() + '»');
        /* ⚠️ TUORE SIENI ENSIN, TAHALLAAN: se on vaiheen 1 ainoa
           kieltäytyminen, ja ilman tätä askelta sitä ei mittaisi mikään. */
        nyky.sienetVaihetta = 1;
        tuoreetV()[0].click();
        tehty = true;
      }
      else if (vaiheV === 1) {
        vaite(tuoreetV().length === 15,
              'luukku ' + paiva + ': tuore sieni lähti hyllyltä vaiheessa 1 ('
              + tuoreetV().length + ' jäi)');
        vaite(rivitV()[0] === '20',
              'luukku ' + paiva + ': tuore sieni kasvatti laskua vaiheessa 1 — «'
              + rivitV()[0] + '»');
        vaite(/vielä hyvä/i.test(palV()),
              'luukku ' + paiva + ': tuoreesta sienestä ei sanota mitään — «'
              + palV() + '»');
        vaite(!/(väärin|oikein)/i.test(palV()),
              'luukku ' + paiva + ': tuoreesta sienestä annetaan arvosana — «'
              + palV() + '»');
        nyky.sienetVaihetta = 2;
        if (kuivatV[0]) kuivatV[0].click();
        tehty = true;
      }
      else if (vaiheV === 2) {
        /* 🔴 TAMA ON P86:n YDIN: poisto NAKYY laskussa. */
        vaite(rivitV()[0] === '20 − 1',
              'luukku ' + paiva + ': kuivuneen poisto ei kasvattanut laskua — «'
              + rivitV()[0] + '»');
        vaite(getComputedStyle(kuivatV[0]).visibility === 'hidden',
              'luukku ' + paiva + ': poistettu kuivunut sieni näkyy yhä hyllyllä');
        vaite(odottajatV().length === 0,
              'luukku ' + paiva + ': pizzat ilmestyivät ennen viidettä poistoa');
        nyky.sienetVaihetta = 3;
        for (var kk = 1; kk < kuivatV.length; kk++) kuivatV[kk].click();
        tehty = true;
      }
      else if (vaiheV === 3) {
        vaite(rivitV()[0] === '20 − 5 = 15',
              'luukku ' + paiva + ': viides poisto ei täydentänyt laskua muotoon '
              + '«20 − 5 = 15» — «' + rivitV()[0] + '»');
        vaite(odottajatV().length === 5,
              'luukku ' + paiva + ': viisi pizzaa ei ilmestynyt vaiheeseen 2 ('
              + odottajatV().length + ')');
        vaite(/jokaiseen pizzaan kolme/i.test(palV()),
              'luukku ' + paiva + ': vaiheen 2 ohjetta ei näytetä — «' + palV() + '»');
        /* ⚠️ LASKU JAA KUITTAUKSEEN (P86 kohta 5). `sailyta` tulee vasta kun
           ensimmainen rivi on valmis lause — ilman tata vaitetta se voisi
           jaada kokonaan pois, ja kuittaus mittaa vain tekstia. */
        vaite(!!korttiV.querySelector('.sienilasku.sailyta'),
              'luukku ' + paiva + ': laskurivit eivät jää kuittaukseen (sailyta puuttuu)');
        vaite(rivitV()[1] === '',
              'luukku ' + paiva + ': jakolasku näkyy ennen kuin yksikään sieni '
              + 'on pizzalla — «' + rivitV()[1] + '»');
        /* ⚠️ VARTIO ENNEN NAPAUTUSTA, EI SEN SIJAAN (mitattu 9.12.2026):
           ilman tata puuttuva pizza kaataa kavelyn, #koetulos jaa
           kirjoittamatta ja mutaatiosarja lukee «sivu kaatui» — jolloin
           ylla oleva vaite on oikeassa mutta kukaan ei nae sita. */
        var pizza0 = odottajatV()[0];
        if (pizza0) {
          /* ⚠️ PIZZA EI OTA SIENTA ILMAN VALINTAA: ilman tata vaitetta
             napautuspari voisi kadota ja veto jaada ainoaksi reitiksi. */
          pizza0.click();
          vaite(palojaV(pizza0) === 0,
                'luukku ' + paiva + ': pizza otti sienen, vaikka yhtäkään ei ollut '
                + 'valittu');
          /* Kolme sientä ENSIMMAISELLE pizzalle — ⛔ ei vuorossa olevalle,
             koska vuoroa ei ole: lapsi valitsee kohteen itse. */
          for (var s3 = 0; s3 < 3; s3++) {
            if (tuoreetV()[0]) anV(tuoreetV()[0], pizza0);
          }
          nyky.sienetVaihetta = 4;
        }
        tehty = true;
      }
      else if (vaiheV === 4) {
        var pizza0b = odottajatV()[0] || hyllyV;   // vartio: ks. vaihe 3
        vaite(palojaV(pizza0b) === 3,
              'luukku ' + paiva + ': kolme sientä ei näy pizzassa kolmena '
              + 'täytteenä (' + palojaV(pizza0b) + ')');
        /* 🔴 NELJAS SIENI SAMALLE PIZZALLE EI MENE (P86 kohta 3). */
        var neljas = tuoreetV()[0] || pizza0b;
        anV(neljas, pizza0b);
        vaite(palojaV(pizza0b) === 3,
              'luukku ' + paiva + ': neljäs sieni meni samalle pizzalle ('
              + palojaV(pizza0b) + ' täytettä)');
        vaite(tuoreetV().indexOf(neljas) >= 0,
              'luukku ' + paiva + ': neljäs sieni lähti hyllyltä, vaikka pizza '
              + 'oli täynnä');
        vaite(palV() === 'Ohjeen mukaan!',
              'luukku ' + paiva + ': kokki ei tiuskaise «Ohjeen mukaan!» neljännestä '
              + 'sienestä — «' + palV() + '»');
        vaite(rivitV()[1] === '',
              'luukku ' + paiva + ': jakolasku syntyi yhdestä täydestä pizzasta — «'
              + rivitV()[1] + '»');
        /* Pizzat 2-4 täyteen, viides jää tyhjäksi: seuraava askel mittaa,
           ettei jakolasku synny ennen viidettä. */
        var jono = odottajatV();
        for (var pp = 1; pp < 4; pp++) {
          for (var s4 = 0; s4 < 3; s4++) {
            if (jono[pp] && tuoreetV()[0]) anV(tuoreetV()[0], jono[pp]);
          }
        }
        if (jono.length === 5) nyky.sienetVaihetta = 5;
        tehty = true;
      }
      else if (vaiheV === 5) {
        vaite(taydetV() === 4,
              'luukku ' + paiva + ': neljä pizzaa ei saanut kolmea sientä ('
              + taydetV() + ')');
        /* 🔴 JAKOLASKU SYNTYY VASTA VIIDENNEN PIZZAN TAYTTYESSA. */
        vaite(rivitV()[1] === '',
              'luukku ' + paiva + ': «15 : 3 = 5» syntyi jo neljästä pizzasta — «'
              + rivitV()[1] + '»');
        /* Viidennelle pizzalle YKSI sieni napauttamalla — jakolaskua ei
           saa syntya viela taman jalkeenkaan. */
        var kohde5 = odottajatV()[4] || hyllyV;    // vartio: ks. vaihe 3
        if (tuoreetV()[0]) anV(tuoreetV()[0], kohde5);
        vaite(rivitV()[1] === '',
              'luukku ' + paiva + ': «15 : 3 = 5» syntyi ennen viidennen pizzan '
              + 'kolmatta sientä — «' + rivitV()[1] + '»');
        /* ⚠️ KAKSI VIIMEISTA SIENTA VEDETAAN, EI NAPAUTETA (P86 kohta 3,
           P75 kohta 1): veto on oma reittinsa, ja ilman tata se jaisi
           mittaamatta.
           ⚠️ JA KAKSI ERI VETOA, EI YHTA: ensimmainen vedetaan sienesta
           jota EI ole valittu, toinen sienesta joka ON jo valittu. Jalkimmainen
           oli rikki 9.12.2026 (veto kutsui `valitse`a, joka perui valinnan ja
           jatti pizzan tyhjaksi), eika ensimmainen veto olisi nahnyt sita.
           ⚠️ Mitataan SORMELLA (`pointerType: 'touch'`): hiiri ei ole koskaan
           odottanut pitoa, joten hiirella mitattu veto ei kerro siita mitaan. */
        /* 🔴 RUUTUTILASSA TEHTAVA VOI OLLA RADALLA SIVUSSA (mitattu 9.12.2026:
           pizza oli kohdassa x = 491 kun ruutu on 390 px levea, joten
           `elementFromPoint` palautti `null` ja veto ei osunut mihinkaan —
           ja ilman tata se olisi nayttanyt vedon vialta eika mittauksen).
           Siirretaan siis se ruutu nakyviin, jossa hylly on. */
        if (ruudut) {
          var omaR = hyllyV.closest('.ruutu');
          var iR = -1;
          ruudut.lista.forEach(function (r, j) { if (r.el === omaR) iR = j; });
          if (iR >= 0) ruutuSiirry(iR, true);
        }
        var haamuV = function () { return !!document.querySelector('.sieni-haamu'); };
        /* ⚠️ MOLEMMAT AKSELIT, EI VAIN PYSTY: vaakasuunnassa ruudun ulkopuolella
           oleva pizza on sormelle yhta tavoittamaton kuin pystysuunnassa, ja
           juuri se vika jai 9.12.2026 huomaamatta pystysuoralta vaitteelta.
           Keskipiste, ei reuna: `elementFromPoint` kysytaan keskipisteesta. */
        var keskiV = function (r) {
          return r.left + r.width / 2 > 0 && r.left + r.width / 2 < window.innerWidth
            && r.top + r.height / 2 > 0 && r.top + r.height / 2 < window.innerHeight;
        };
        /* Yksi veto sormella: palauttaa `true`, jos sieni paatyi pizzaan. */
        var vetoV = function (sieni, kohde, tarkka) {
          sieni.scrollIntoView({ block: 'center' });
          var sr = sieni.getBoundingClientRect();
          var kr = kohde.getBoundingClientRect();
          vaite(keskiV(sr) && keskiV(kr),
                'luukku ' + paiva + ': hylly ja pizzat eivät ole ruudulla yhtä aikaa '
                + '— sientä ei voi vetää pizzalle (sieni ' + Math.round(sr.left) + ','
                + Math.round(sr.top) + ' · pizza ' + Math.round(kr.left) + ','
                + Math.round(kr.top) + ' · ruutu ' + window.innerWidth + '×'
                + window.innerHeight + ')');
          var osoitinV = function (tyyppi, x, y) {
            sieni.dispatchEvent(new PointerEvent(tyyppi, {
              clientX: x, clientY: y, bubbles: true, cancelable: true,
              pointerId: 7, pointerType: 'touch'
            }));
          };
          var sx = sr.left + sr.width / 2, sy = sr.top + sr.height / 2;
          var dx5 = kr.left + kr.width / 2, dy5 = kr.top + kr.height / 2;
          osoitinV('pointerdown', sx, sy);
          if (tarkka) {
            /* ⚠️ MITTAA LIIKE, EI PAINALLUSTA: painalluksesta alkava veto
               tekisi jokaisesta napautuksesta vedon. */
            vaite(!haamuV(), 'luukku ' + paiva + ': pelkkä painallus aloitti vedon');
          }
          osoitinV('pointermove', sx + 12, sy + 12);
          if (tarkka) {
            vaite(haamuV(),
                  'luukku ' + paiva + ': sormen liike ei aloittanut vetoa heti — '
                  + 'onko pitoviive palannut? (P75 kohta 1)');
            vaite(getComputedStyle(sieni).touchAction === 'none',
                  'luukku ' + paiva + ': sienen touch-action on «'
                  + getComputedStyle(sieni).touchAction + '», ei «none» — sormen veto '
                  + 'vierittäisi sivua');
            /* ⚠️ PUDOTUS MITATAAN OSUMANA, EI PELKKANA TAPAHTUMANA (luukun 6
               oppi 8.12.2026: pudotus osui tyhjaan, eika vaite voinut
               epaonnistua). */
            var alla5 = document.elementFromPoint(dx5, dy5);
            vaite(!!(alla5 && alla5.closest('.odottaja')),
                  'luukku ' + paiva + ': pudotuspiste ei osu pizzaan — «'
                  + (alla5 ? alla5.tagName + '.' + alla5.className : 'null') + '»');
          }
          osoitinV('pointerup', dx5, dy5);
          vaite(!haamuV(), 'luukku ' + paiva + ': vedon haamu jäi ruudulle');
        };
        var ennen5 = palojaV(kohde5);
        /* 1) veto sienesta joka ON jo valittu — veto ei saa perua valintaa.
           ⚠️ TAMA ENSIN, EI TOISENA: veto asettaa `vedettiin`-leiman, ja
           napautus on leiman jalkeen 400 ms kuuroa (se suoja estaa vedon
           jalkeisen haamunapautuksen). Toisin pain kavelija ei saisi sienta
           valituksi, ja vaite kertoisi vaarasta viasta. */
        var sieniB = tuoreetV()[0];
        if (sieniB) {
          sieniB.click();                       // napautus valitsee
          vaite(sieniB.classList.contains('sieni--valittu'),
                'luukku ' + paiva + ': sienen napautus ei valinnut sitä');
          vetoV(sieniB, kohde5, true);
        }
        vaite(palojaV(kohde5) === ennen5 + 1,
              'luukku ' + paiva + ': jo valitun sienen veto ei vienyt sitä pizzalle '
              + '(' + palojaV(kohde5) + ' täytettä) — peruiko veto valinnan?');
        /* 2) veto sienesta jota EI ole valittu */
        var sieniA = tuoreetV()[0];
        if (sieniA) vetoV(sieniA, kohde5, false);
        vaite(palojaV(kohde5) === ennen5 + 2,
              'luukku ' + paiva + ': valitsemattoman sienen veto ei päätynyt pizzaan ('
              + palojaV(kohde5) + ' täytettä, oli ' + ennen5 + ')');
        nyky.sienetVaihetta = 6;
        tehty = true;
      }
      else if (vaiheV === 6) {
        vaite(taydetV() === 5,
              'luukku ' + paiva + ': viisi pizzaa ei saanut kolmea sientä ('
              + taydetV() + ') — menikö vedetty sieni perille?');
        /* 🔴 TOINEN LASKURIVI SYNTYY NYT, JA VASTA NYT. */
        vaite(rivitV()[1] === '15 : 3 = 5',
              'luukku ' + paiva + ': viidennen pizzan täyttyminen ei synnyttänyt '
              + 'riviä «15 : 3 = 5» — «' + rivitV()[1] + '»');
        vaite(rivitV()[0] === '20 − 5 = 15',
              'luukku ' + paiva + ': ensimmäinen laskurivi ei jäänyt näkyviin — «'
              + rivitV()[0] + '»');
        /* ⛔ EI SULKULAUSEKETTA (P86 kohta 4). */
        var kokoV = (korttiV.innerText || '');
        vaite(kokoV.indexOf('(20') < 0 && kokoV.indexOf(') :') < 0,
              'luukku ' + paiva + ': ruudulla on sulkulauseke (P86 kohta 4)');
        /* ⛔ EI LASKURIA EIKA «jaljella N». */
        vaite(!/j[äa]ljell[äa]/i.test(kokoV),
              'luukku ' + paiva + ': ruudulla lukee «jäljellä» (P86 kohta 4)');
        vaite(/kolme sientä/i.test(palV()) && /vastasit kyllä/i.test(palV()),
              'luukku ' + paiva + ': loppukuittaus ei kerro kolmea sientä ja lapsen '
              + 'vastausta — «' + palV() + '»');
        vaite(!/(väärin|oikein)/i.test(palV()),
              'luukku ' + paiva + ': loppukuittaus antaa arvosanan — «' + palV() + '»');
        /* ⚠️ P57 · LOPPUTULOS JÄÄ RUUDULLE, KUNNES LAPSI ITSE JATKAA.
           Tässä oli `setTimeout(valmis, 1600)`, ja Marko mittasi sen puhelimella
           9.12.2026: «Tulosruutu meni liian nopeasti sen jälkeen kun oli sienet
           laitettu pizzojen päälle.» Väite on kolmiosainen, koska ajastin voi
           palata kolmella tavalla: nappi katoaa, nappi jää mutta hautautuu
           keskelle, tai nappi jää mutta lapsen oma lasku on sillä hetkellä
           ruudun ulkopuolella. */
        var jatka9v = Array.prototype.slice.call(korttiV.querySelectorAll('button'))
          .filter(function (b) { return b.textContent === 'Jatka' && !b.disabled; })[0];
        vaite(!!jatka9v, 'luukku ' + paiva + ': viidennen pizzan jälkeen ei ole '
              + '«Jatka»-nappia — katoaako lopputulos ajastimella? (P57 kohta 2)');
        vaite(!jatka9v || jatka9v.parentNode.lastElementChild === jatka9v,
              'luukku ' + paiva + ': «Jatka» ei ole lopputuloksen jälkeen '
              + 'viimeisenä (P57)');
        /* 🔴 LOPPUTULOS MAHTUU YHTEEN NÄKYMÄÄN. Nappi ei auta, jos lapsen oma
           lasku on sillä hetkellä ruudun yläpuolella. Mitataan laskun yläreunasta
           napin alareunaan, eli koko se mitä lapsi katsoo. */
        var laskuV = korttiV.querySelector('.sienilasku');
        if (jatka9v && laskuV) {
          var tulosKorkeus = jatka9v.getBoundingClientRect().bottom
                             - laskuV.getBoundingClientRect().top;
          vaite(tulosKorkeus <= window.innerHeight,
                'luukku ' + paiva + ': lopputulos on ' + Math.round(tulosKorkeus)
                + ' px korkea, ruutu ' + window.innerHeight + ' px — lapsi ei näe '
                + 'omaa laskuaan ja pizzojaan yhtä aikaa (P57 kohta 2)');
        }
        /* ⚠️ ODOTUS ON PAKKO, EI KOHTELIAISUUTTA. Jos napauttaisin napin
           tässä ja nyt, palannut `setTimeout(valmis, 1600)` ei näkyisi
           mitenkään: nappi on olemassa juuri tällä sekunnilla ja katoaisi
           vasta sen jälkeen — väite menisi läpi ja mittaisi tyhjää.
           Kavelijan askelvali on 260 ms, joten odotus kuluu seuraavissa
           askelissa. (Sama oppi kuin luukussa 4, P57.) */
        nyky.sienet9Odota = Date.now() + 2200;
        nyky.sienetVaihetta = 7;
        tehty = true;
      }
      else if (vaiheV === 7) {
        if (Date.now() < (nyky.sienet9Odota || 0)) { tehty = true; }
        else {
          /* 🔴 YHÄ PAIKALLAAN YLI KAHDEN SEKUNNIN JÄLKEEN. */
          var jatka9b = Array.prototype.slice.call(korttiV.querySelectorAll('button'))
            .filter(function (b) { return b.textContent === 'Jatka' && !b.disabled; })[0];
          vaite(!!jatka9b, 'luukku ' + paiva + ': lopputulos ja «Jatka» katosivat '
                + 'kahdessa sekunnissa — onko ajastin palannut? (P57 kohta 2)');
          vaite(rivitV()[1] === '15 : 3 = 5',
                'luukku ' + paiva + ': lapsen oma lasku ei ole enää ruudulla kahden '
                + 'sekunnin jälkeen — «' + rivitV()[1] + '» (P57 kohta 2)');
          nyky.sienetVaihetta = 8;
          if (jatka9b) {
            jatkoMitattu = true;
            sienet9JatkaMitattu = true;
            jatka9b.click();
          }
          tehty = true;
        }
      }
      /* Nappia on painettu; vuoro tiivistyy kuittaukseksi omassa tahdissaan. */
      else { tehty = true; }
    }
    else if (sisus.querySelector('.tilaus__kuka')) {
      /* Luukku 20: kolme erilaista pizzaa, kaikkien arvo sama.

         ⚠️ OMA HAARA ENNEN LUUKKUA 10. Tässä luukussa on myös
         `.toive__arvo`, joten ilman tätä kävely putoaisi luukun 10
         haaraan, joka etsii `toivotut`-kenttää — sitä ei täällä ole.
         ⚠️ KAKSI KIELTÄYTYMISTÄ MITATAAN ERIKSEEN: oikea arvo väärällä
         täytteellä ja oikea täyte väärällä arvolla. Kumpikaan ei saa
         kelvata, ja kumpikaan ei saa sanoa «väärin». */
      var arvoRivi20 = function () {
        var r = sisus.querySelector('.toive__arvo');
        return parseInt(((r && r.textContent.match(/\d+/)) || [0])[0], 10);
      };
      var tayteArvolla20 = function (a) {
        return taytteet.filter(function (t) {
          return (t.getAttribute('aria-label') || '').indexOf('arvo ' + a) > 0;
        })[0];
      };
      var tData = null;
      nyky.luukku.osat.forEach(function (x) { if (x.tehtava === 'tilaukset') tData = x; });
      vaite(!!tData && !!tData.tilaukset && tData.tilaukset.length > 0,
            'luukku ' + paiva + ': tilauksia ei ole datassa — tehtävää ei voi ratkaista');
      var tavoite20 = (tData && tData.tavoite) || 10;
      var tehdyt20 = sisus.querySelectorAll('.vertailu .valmispizza').length;
      var nytTilaus = tData && tData.tilaukset ? tData.tilaukset[tehdyt20] : null;

      if (!nytTilaus) {
        /* Kaikki tilaukset tehty — odotetaan kuittausta. */
        tehty = true;
      }
      else if (!nyky.tilausVaara) {
        nyky.tilausVaara = true;
        tilausMitattu = true;
        var kymppi20 = tayteArvolla20(tavoite20);
        vaite(!!kymppi20, 'luukku ' + paiva + ': täytettä arvolla ' + tavoite20
              + ' ei ole — oikeaa arvoa väärällä täytteellä ei voi kokeilla');
        if (kymppi20) {
          kymppi20.click();
          var palT = sisus.querySelector('.palaute');
          vaite(arvoRivi20() === tavoite20,
                'luukku ' + paiva + ': arvorivillä lukee ' + arvoRivi20()
                + ', pitäisi olla ' + tavoite20);
          vaite(palT && palT.textContent.length > 3,
                'luukku ' + paiva + ': oikea arvo väärällä täytteellä ei sano mitään');
          vaite(!palT || palT.textContent.toLowerCase().indexOf('väärin') < 0,
                'luukku ' + paiva + ': väärästä täytteestä sanotaan «väärin»: '
                + (palT || {}).textContent);
          /* ⚠️ TÄMÄN HAARAN TÄRKEIN VÄITE: jos mikä tahansa oikean arvoinen
             pizza kelpaisi, luukun koko oivallus katoaisi — ja kävely menisi
             silti läpi, koska tehtävä valmistuisi. */
          vaite(sisus.querySelectorAll('.vertailu .valmispizza').length === tehdyt20,
                'luukku ' + paiva + ': mikä tahansa oikean arvoinen pizza kelpasi');
          kymppi20.click();
          vaite(arvoRivi20() === 0,
                'luukku ' + paiva + ': täytteen poisto ei pienentänyt arvoa ('
                + arvoRivi20() + ')');
        }
        tehty = true;
      }
      else {
        var tarve = nytTilaus.tayte;
        var pari = tavoite20 - tarve;
        var nTarve = tayteArvolla20(tarve);
        var nPari = pari === tarve ? null : tayteArvolla20(pari);
        vaite(!!nTarve && !!nPari,
              'luukku ' + paiva + ': tilausta «' + nytTilaus.nimi
              + '» ei voi ratkaista kahdella täytteellä (' + tarve + ' + ' + pari + ')');
        if (nTarve && nTarve.getAttribute('aria-pressed') !== 'true') nTarve.click();
        else if (nPari && nPari.getAttribute('aria-pressed') !== 'true') {
          /* ⚠️ Oikea täyte yksin ei riitä: arvon on oltava oikea. */
          vaite(sisus.querySelectorAll('.vertailu .valmispizza').length === tehdyt20,
                'luukku ' + paiva + ': pelkkä oikea täyte kelpasi — arvoa ei tarvittu');
          var palT2 = sisus.querySelector('.palaute');
          vaite(!palT2 || palT2.textContent.toLowerCase().indexOf('väärin') < 0,
                'luukku ' + paiva + ': väärästä arvosta sanotaan «väärin»: '
                + (palT2 || {}).textContent);
          nPari.click();
        }
        tehty = true;
      }
    }
    else if (sisus.querySelector('.kupla10')
             || sisus.querySelector('.vertailu__valmis')) {
      /* Luukku 10 (P87 B, 22.45): lapsi kuuntelee toiveen ja laskee arvon.

         ⚠️ OMA HAARA ENNEN LUUKKUA 5. Ilman tätä kävely putoaisi
         toivepizzan haaraan (`taytteet.length`), joka etsii
         `.pohja--toive`a — sitä ei tässä luukussa ole, joten kävelijä
         napauttaisi oliivia ikuisesti eikä mikään kaatuisi.

         ⚠️ EHDOSSA ON MYÖS `.vertailu__valmis`: kupla poistetaan kun
         kolmas laatikko on valmis, ja ilman tätä lopun väite jäisi
         kokonaan mittaamatta — kävely vain jatkaisi muualta. */
      var kupla10 = sisus.querySelector('.kupla10');
      var saadut10 = function () {
        return kupla10
          ? kupla10.querySelectorAll('.kupla10__tayte--sai').length : 0;
      };
      var palat10 = function () {
        var p = sisus.querySelector('.pohja--pieni');
        return p ? p.querySelectorAll('.pohja__tayte').length : -1;
      };
      var parit10 = function () {
        return sisus.querySelectorAll('.vertailu__valmis').length;
      };
      /* ⚠️ `.tayte10` EIKÄ `.tayte` (P90 A.2): luukulla 10 on omat tiiviit
         napit, jotta yhteisen `tayte`-luokan muuttaminen ei muuttaisi
         seitsemää muuta tehtävää. Kävelijän yleinen `taytteet`-lista on
         siis tässä luukussa tyhjä, ja nappi haetaan omalla valitsimella. */
      var nappi10 = function (a) {
        return Array.prototype.slice.call(
          sisus.querySelectorAll('.tayte10')
        ).filter(function (x) {
          var m = x.querySelector('.tayte10__arvo');
          return m && m.textContent.trim() === String(a);
        })[0];
      };
      var luvut10 = function () {
        return Array.prototype.slice.call(sisus.querySelectorAll('.luku10'))
          .filter(function (x) { return x.offsetParent !== null; });
      };
      var summa10 = function (arvot) {
        return arvot.reduce(function (x, y) { return x + y; }, 0);
      };
      var summaTeksti10 = function () {
        var s = sisus.querySelector('.lasku10__summa');
        return s ? s.textContent.trim() : '';
      };
      var pal10 = function () {
        var p = sisus.querySelector('.palaute');
        return p ? p.textContent : '';
      };
      var eiTuomitse10 = function (mista) {
        var s = pal10().toLowerCase();
        vaite(s.indexOf('väärin') < 0,
              'luukku 10: ' + mista + ' sanotaan «väärin»: ' + pal10());
        vaite(s.indexOf('puuttuu') < 0,
              'luukku 10: ' + mista + ' kerrotaan mitä puuttuu: ' + pal10());
      };

      var laatikot10 = [];
      nyky.luukku.osat.forEach(function (x) {
        if (x.laatikot) laatikot10 = x.laatikot;
      });
      vaite(laatikot10.length === 3,
            'luukku 10: datassa ei ole kolmea laatikkoa ('
            + laatikot10.length + ')');
      if (nyky.v10 === undefined) { nyky.v10 = -1; nyky.l10 = -1; }
      var nro10 = parit10();
      var nytL10 = laatikot10[nro10];
      /* P90 A2: oikean vastauksen jälkeen laatikon kuva vaihtuu
         höyryävään pizzakuvaan. ⚠️ Se on OHIKIITÄVÄ (noin 820 ms ja 1100
         ms:n kohdalla laatikko vaihtuu), joten sitä ei voi vaatia
         yhdeltä askeleelta — lippu kerää havainnon miltä tahansa
         askeleelta, ja vaatimus luetaan lopussa. Sama kuvio kuin
         `tuotosMitattu`. */
      /* 🔴 RAJAUS `--mini` ULOS, TAI LIPPU ON AINA TOSI. Mutaatiokoe
         huomasi tämän heti: tehtävän lopussa työlaatikko on poistettu
         (`laatikko.remove()`), jolloin ensimmäinen `.laatikko10__kuva`
         on loppunäkymän pizzakuva — ja lippu nousi, vaikka kesken
         tehtävän ei olisi vaihtunut mitään. */
      var kuvaNyt10 = sisus.querySelector(
        '.laatikko10:not(.laatikko10--mini) .laatikko10__kuva');
      if (kuvaNyt10 && /-pizza\.webp$/.test(kuvaNyt10.getAttribute('src') || '')) {
        pizzakuva10Nahty = true;
      }

      if (!kupla10) {
        /* Kolmas laatikko on valmis: loppuvertailu. */
        if (!kolmeParia10) {
          kolmeParia10 = true;
          /* ⚠️ KOLME LAATIKON PIZZAA, EI ENEMPÄÄ EIKÄ VÄHEMPÄÄ (P87 B.5,
             muutettu 9.12. klo 23.37). Arvot 10, 6 ja 8 — juuri eri, ja
             juuri siksi mitattu: jos kaikki olisivat kymmenen, luukun
             koko havainto olisi kadonnut. ⛔ KALAPIZZOJA EI SAA OLLA:
             MÄÄRÄ on osa väitettä eivätkä vain arvot, sillä robotin
             pizzan palaaminen viereen näyttäisi arvojen puolesta
             oikealta. */
          vaite(parit10() === 3,
                'luukku 10: lopussa ei ole kolmea pizzaa ('
                + parit10() + ')');
          var arvot10 = [];
          Array.prototype.forEach.call(
            sisus.querySelectorAll('.vertailu .valmispizza__lasku'),
            function (k) { arvot10.push(k.textContent.trim()); });
          vaite(arvot10.join('|') === 'arvo 10|arvo 6|arvo 8',
                'luukku 10: lopun arvot eivät ole 10, 6 ja 8: '
                + arvot10.join(' · '));
          vaite(pal10().trim() === '',
                'luukku 10: valmiin työn päälle jäi tekstiä: ' + pal10());
          /* ---- P90 A2: LAATIKKO PIZZOINEEN ON TILATTU KUVA ----
             Marko 10.12.2026 klo 7.26 halusi höyryävän pizzan ja
             rakastuneen laatikon. ⛔ Koodin kokoamaa pizzaa ei saa jäädä
             kuvan päälle: se oli varareitti ennen kuvia, ja kaksi pizzaa
             päällekkäin näyttäisi arvojen puolesta oikealta.
             ⚠️ Vaatimus luetaan DATASTA: ilman `pizzakuva`-avainta
             varareitti on yhä oikea, eikä koe saa vaatia kuvaa jota ei
             ole tilattu (P90 A2: «Jos kuvaa ei ole, nykyinen toteutus
             jää varareitiksi»). */
          var odotetut10 = laatikot10.map(function (l) {
            return 'kuvat/' + (l.pizzakuva || l.laatikkokuva);
          }).join('|');
          var saadut10kuvat = Array.prototype.map.call(
            sisus.querySelectorAll('.vertailu .valmispizza .laatikko10__kuva'),
            function (k) { return k.getAttribute('src'); }).join('|');
          vaite(saadut10kuvat === odotetut10,
                'luukku 10: lopun laatikkokuvat eivät ole tilatut pizzakuvat: '
                + saadut10kuvat);
          var kooditut10 = laatikot10.filter(function (l) {
            return l.pizzakuva;
          }).length;
          vaite(sisus.querySelectorAll(
                  '.vertailu .valmispizza .laatikko10__pizza').length
                  === laatikot10.length - kooditut10,
                'luukku 10: lopussa on koodin kokoama pizza tilatun kuvan '
                + 'päällä');
          vaite(!kooditut10 || pizzakuva10Nahty,
                'luukku 10: laatikon kuva ei vaihtunut kertaakaan '
                + 'höyryävään pizzakuvaan (P90 A2)');
        }
        var lop10 = sisus.querySelector('.nappi--lopeta');
        if (lop10) { lop10.click(); tehty = true; }
      }
      else if (!nytL10) {
        /* Laatikko on juuri sulkeutumassa (1100 ms). Odotetaan. */
        tehty = false;
      }
      else if (!luvut10().length) {
        /* ---- vaihe 1: kuuntele toive ---- */
        var toivotut10 = nytL10.toivotut || [];
        vaite(toivotut10.length > 0,
              'luukku 10: laatikolla ' + (nro10 + 1) + ' ei ole toivetta');
        if (nyky.v10 < nro10) {
          /* P87 B.3: väärä täyte EI mene pizzalle. ⛔ Ei «väärin»:
             laatikko heilahtaa ja kupla sykähtää, eikä kukaan arvostele. */
          nyky.v10 = nro10;
          vaaraTayteMitattu = true;
          /* ⛔ KUPLASSA EI NÄY ARVOJA EIKÄ TAVOITETTA (P87 B.2). Toive on
             kuvina, koska lapsi ei välttämättä osaa lukea (Marko 22.42).
             Yksikin numero kuplassa tekisi siitä taas tekstivihjeen. */
          vaite(!/\d/.test(kupla10.textContent || ''),
                'luukku 10: kuplassa näkyy numero: ' + kupla10.textContent);
          vaite(kupla10.querySelectorAll('img').length
                  === toivotut10.length,
                'luukku 10: kuplassa ei ole ' + toivotut10.length
                + ' täytekuvaa (' + kupla10.querySelectorAll('img').length + ')');
          /* ⚠️ LAATIKKO ON TILATTU KUVA, EI KOODILLA PIIRRETTY (P47). */
          var lkuva10 = sisus.querySelector('.laatikko10__kuva');
          vaite(!!lkuva10 && !lkuva10.hidden, 'luukku 10: laatikon kuva ei näy');
          if (lkuva10) {
            var lr10 = lkuva10.getBoundingClientRect();
            vaite(lr10.width > 60 && lr10.height > 60,
                  'luukku 10: laatikon kuva on ' + Math.round(lr10.width)
                  + ' x ' + Math.round(lr10.height) + ' px');
            vaite(lkuva10.getAttribute('src')
                    === 'kuvat/' + nytL10.laatikkokuva,
                  'luukku 10: laatikolla ' + (nro10 + 1) + ' on väärä kuva ('
                  + lkuva10.getAttribute('src') + ')');
          }
          var vaara10 = null;
          var vi;
          for (vi = 1; vi <= 10 && !vaara10; vi += 1) {
            if (toivotut10.indexOf(vi) < 0 && nappi10(vi)) vaara10 = vi;
          }
          vaite(!!vaara10,
                'luukku 10: laatikko toivoo kaikkia täytteitä — väärää ei ole');
          if (vaara10) {
            var palatEnnen10 = palat10();
            var saadutEnnen10 = saadut10();
            nappi10(vaara10).click();
            vaite(palat10() === palatEnnen10,
                  'luukku 10: väärä täyte meni pizzalle (' + palatEnnen10
                  + ' → ' + palat10() + ' palaa)');
            vaite(saadut10() === saadutEnnen10,
                  'luukku 10: väärä täyte himmensi kuplan kuvan');
            eiTuomitse10('väärästä täytteestä');
          }
          tehty = true;
        } else if (saadut10() < toivotut10.length) {
          /* ⚠️ `toivotut[saadut]` EIKÄ «ensimmäinen puuttuva»: järjestys
             on osa toivetta, ja juuri tämä kohta teki edellisen
             toteutuksen kolmannesta laatikosta mahdottoman. */
          var seur10 = toivotut10[saadut10()];
          var n10 = nappi10(seur10);
          vaite(!!n10, 'luukku 10: täytettä arvolla ' + seur10
                + ' ei löytynyt');
          if (n10) {
            var oliSaatu10 = saadut10();
            n10.click();
            vaite(saadut10() === oliSaatu10 + 1,
                  'luukku 10: toivottu täyte ei himmentänyt kuplan kuvaa ('
                  + oliSaatu10 + ' → ' + saadut10() + ')');
            /* ⚠️ PALOJEN MÄÄRÄ = ARVO, myös tässä luukussa. */
            vaite(palat10() === summa10(toivotut10.slice(0, saadut10())),
                  'luukku 10: pizzassa ' + palat10() + ' palaa, täytteiden '
                  + 'arvo ' + summa10(toivotut10.slice(0, saadut10())));
          }
          tehty = true;
        } else {
          /* Kaikki toivotut annettu: vaihe 2 alkaa 700 ms:n päästä. */
          tehty = false;
        }
      }
      else {
        /* ---- vaihe 2: lapsi vastaa robotille laatikon puolesta ---- */
        var oikea10 = summa10(nytL10.toivotut || []);
        if (nyky.l10 < nro10) {
          nyky.l10 = nro10;
          lukuMitattu = true;
          var napit10 = luvut10();
          var tekstit10 = napit10.map(function (b) {
            return b.textContent.trim();
          });
          /* 🔴 ARVONTA EI SAA HUKATA EIKÄ KAHDENTAA OIKEAA. Vaihtoehdot
             ovat oikea, oikea − 1 ja oikea + 1 (P87 B.4), ja järjestys
             arvotaan joka laatikossa. Sekoitus, joka pudottaa yhden tai
             toistaa toisen, näyttäisi ruudulla täysin normaalilta —
             ja tekisi laatikosta joko mahdottoman tai ilmaisen. */
          vaite(tekstit10.length === 3,
                'luukku 10: numeronappeja ei ole kolmea ('
                + tekstit10.length + ')');
          /* 🔴 NUMERONAPPI ON SORMELLE. Lyhyt nappi on helppo tehdä liian
             pieneksi, eikä sivun oma kosketuskoe ehdi nähdä näitä: ne
             syntyvät ja kuluvat saman kävelyaskeleen sisällä. */
          if (napit10.length) {
            var nr10 = napit10[0].getBoundingClientRect();
            vaite(nr10.width >= 44 && nr10.height >= 44,
                  'luukku 10: numeronappi on ' + Math.round(nr10.width)
                  + ' x ' + Math.round(nr10.height) + ' px, alle 44 px');
          }
          vaite(tekstit10.filter(function (x) {
                  return x === String(oikea10);
                }).length === 1,
                'luukku 10: oikea luku ' + oikea10 + ' ei esiinny tasan '
                + 'kerran napeissa: ' + tekstit10.join(' · '));
          vaite(tekstit10.slice().sort(function (a, b) { return a - b; })
                  .join('|')
                  === [oikea10 - 1, oikea10, oikea10 + 1].join('|'),
                'luukku 10: numeronapit eivät ole ' + (oikea10 - 1) + ', '
                + oikea10 + ' ja ' + (oikea10 + 1) + ': '
                + tekstit10.join(' · '));
          /* ⚠️ ROBOTIN KYSYMYS KUULUU VAIHEESEEN 2, EI LUUKUN ALKUUN.
             Ruututilassa soitettu ohje jää osion `ohjeNimi`-kenttään,
             joten se on mitattavissa — ilman tätä «molemmat äänet soivat»
             olisi väite, jota mikään ei voi kaataa. */
          if (ruudut && ruudut.osiot && ruudut.osiot.tehtava) {
            kysymysAaniMitattu = true;
            vaite(ruudut.osiot.tehtava.ohjeNimi === 'tehtava-10-2',
                  'luukku 10: vaiheessa 2 ei soitettu robotin kysymystä ('
                  + ruudut.osiot.tehtava.ohjeNimi + ')');
          }
          /* P87 B.4: väärä luku EI vie eteenpäin, ja lapsen oma luku näkyy
             hetken laskussa. ⛔ Ei «väärin». */
          var vaaraLuku10 = null;
          napit10.forEach(function (b) {
            if (!vaaraLuku10 && b.textContent.trim() !== String(oikea10)) {
              vaaraLuku10 = b;
            }
          });
          if (vaaraLuku10) {
            var pariEnnen10 = parit10();
            var teksti10 = vaaraLuku10.textContent.trim();
            vaaraLuku10.click();
            vaite(summaTeksti10() === teksti10,
                  'luukku 10: lapsen oma luku ei näy laskussa ('
                  + summaTeksti10() + ', odotettiin ' + teksti10 + ')');
            vaite(parit10() === pariEnnen10,
                  'luukku 10: väärä luku vei eteenpäin');
            eiTuomitse10('väärästä luvusta');
          }
          tehty = true;
        } else if (summaTeksti10() !== '?') {
          /* Väärä luku näkyy vielä (900 ms) tai oikea on juuri annettu. */
          tehty = false;
        } else {
          var oikeaN10 = null;
          luvut10().forEach(function (b) {
            if (b.textContent.trim() === String(oikea10)) oikeaN10 = b;
          });
          vaite(!!oikeaN10, 'luukku 10: oikeaa lukua ' + oikea10
                + ' ei ole napeissa');
          if (oikeaN10) {
            var pariOli10 = parit10();
            oikeaN10.click();
            vaite(summaTeksti10() === String(oikea10),
                  'luukku 10: oikea luku ei täydentänyt laskua ('
                  + summaTeksti10() + ')');
            vaite(parit10() === pariOli10,
                  'luukku 10: pari ilmestyi ennen kannen sulkeutumista');
            /* ⚠️ «PIZZA LIUKUU LAATIKON POHJALLE» (P90 A.4). Liike, jota
               mikään ei mittaa, katoaa huomaamatta — ja tässä myös
               siirron LASKENTA voi hajota ilman että mikään näyttää
               rikkinäiseltä, joten mitataan myös että transform on
               asetettu eikä vain luokka. */
            var las10 = sisus.querySelector('.pohja--laskeutuu');
            vaite(!!las10, 'luukku 10: pizza ei liu\'u laatikon pohjalle');
            if (las10) {
              vaite(/translate/.test(las10.style.transform || ''),
                    'luukku 10: pizzan siirtoa ei laskettu ('
                    + (las10.style.transform || 'tyhjä') + ')');
            }
          }
          tehty = true;
        }
      }
    }
    else if (sisus.querySelector('.summa')) {
      // Luukku 5: täytteitä kunnes summa on kymmenen, sitten Valmis.
      /* ⚠️ LUKITTU TEHTAVA EI OLE JUMI. Poksin vastauksen jalkeen kaikki
         napit ovat disabloituja 1,5 s ajan, ja `uudet` suodattaa ne pois —
         silloin ei napauteta mitaan vaan odotetaan. Ilman tata haara kutsui
         `.click()` tyhjalle listalle ja koko kavely kuoli kesken. */
      if (kymppeja >= 1 && nappi('Valmis')) { nappi('Valmis').click(); tehty = true; }
      else if (taytteet.length) {
        var summa = parseInt((sisus.querySelector('.summa').textContent.match(/\d+/) || [0])[0], 10);
        var osuva = taytteet.filter(function (t) {
          return t.getAttribute('aria-label').indexOf('arvo ' + (10 - summa)) > 0;
        })[0] || taytteet[0];
        osuva.click();
        tehty = true;
      }
    }
    else if (taytteet.length) {
      /* Toivepizza (P41.5): valitse täyte → napauta pizzaa → Valmis.
         ⚠️ PELKKÄ NAPIN PAINALLUS EI ENÄÄ RIITÄ. Täytenappi valitsee
         työkalun; pizzalle se tulee vasta napautuksesta. Koe kaatui tähän
         heti muutoksen jälkeen («luukku 24: varapolun toive ei
         tallentunut»), ja se oli oikea tulos: kävelijä teki sen minkä
         lapsikin tekisi vanhalla ohjeella, eikä pizzaan tullut mitään. */
      var pohjaNyt = sisus.querySelector('.pohja--toive');
      var palojaNyt = pohjaNyt
        ? pohjaNyt.querySelectorAll('.pohja__tayte').length : 0;
      if (valittuja === 0) taytteet[0].click();
      else if (pohjaNyt && palojaNyt === 0) {
        var pr = pohjaNyt.getBoundingClientRect();
        pohjaNyt.dispatchEvent(new MouseEvent('click', { bubbles: true,
          clientX: pr.left + pr.width * 0.42, clientY: pr.top + pr.height * 0.46 }));
        var tuli = pohjaNyt.querySelectorAll('.pohja__tayte');
        vaite(tuli.length === 1,
              'luukku ' + paiva + ': napautus ei tuonut täytettä pizzalle ('
              + tuli.length + ' palaa)');
        if (tuli.length === 1 && !topsyMitattu) {
          topsyMitattu = true;
          // Pala tuli napautettuun kohtaan eikä koneen valitsemaan paikkaan.
          var osuus = parseFloat(tuli[0].style.left);
          vaite(Math.abs(osuus - 42) < 6,
                'luukku ' + paiva + ': täyte ei tullut napautettuun kohtaan ('
                + Math.round(osuus) + ' %, odotettiin 42 %)');
          // Napautus palan päälle poistaa sen.
          tuli[0].click();
          vaite(pohjaNyt.querySelectorAll('.pohja__tayte').length === 0,
                'luukku ' + paiva + ': palan napautus ei poistanut sitä');
          /* ⚠️ KUORELLE EI JÄÄDÄ, VAIKKA LAPSI NAPAUTTAISI SINNE.
             📐 Mitattu 1.12.2026: `levitaPohjalle`n oma kuoriväite laukesi
             539 → 355 kertaa, kun toivepizza lakkasi piirtämästä palansa
             itse — eli töpsytellyt palat jäivät KOKONAAN ilman vartijaa.
             Vihreä koe ja pienempi luku näyttivät samalta. */
          pohjaNyt.dispatchEvent(new MouseEvent('click', { bubbles: true,
            clientX: pr.left + pr.width * 0.98, clientY: pr.top + pr.height * 0.5 }));
          var reunalla = pohjaNyt.querySelectorAll('.pohja__tayte');
          if (reunalla.length === 1) {
            var lx = parseFloat(reunalla[0].style.left) - 50;
            var ly = parseFloat(reunalla[0].style.top) - 50;
            var sadeNyt = Math.sqrt(lx * lx + ly * ly);
            vaite(sadeNyt <= 34,
                  'luukku ' + paiva + ': kuoren päälle napautettu täyte jäi '
                  + 'kuorelle (' + Math.round(sadeNyt) + ' % säteestä, juusto '
                  + 'loppuu 36 %:iin)');
            reunalla[0].click();
          }
          pohjaNyt.dispatchEvent(new MouseEvent('click', { bubbles: true,
            clientX: pr.left + pr.width * 0.42, clientY: pr.top + pr.height * 0.46 }));
        }
      }
      else if (nappi('Valmis')) nappi('Valmis').click();
      tehty = true;
    }
    /* ⚠️ LUUKKU 24: ENNUSTE MENEE TAHALLAAN PIELEEN. Kävelijä ennustaa
       yhdeksän ja laskee kymmenen — juuri se on tämän vuoron koko idea.
       ⚠️ HAARA ON KETJUSSA (`else if`) JA ENNEN `valinnat`-HAARAA.
       Ennustenapit ovat samaa `.valinta`-luokkaa, joten yleinen haara
       napauttaisi ensimmäistä lukua ja jäisi pizzojen eteen jumiin.
       ⚠️ Ensimmäinen versio aloitti tästä oman `if`-lauseen, ja se
       KATKAISI ketjun: edellinen haara ja tämä ajoivat samassa askeleessa,
       väitteiden määrä nousi 1 724 → 5 978, ja luukku 24 näytti siis
       rikkinaiselta aivan muusta syystä kuin miksi se oli.
       ⚠️ `sailyta` JÄTTÄÄ REEN DOMIIN KUITTAUKSEN JÄLKEEN, joten ehto
       tarvitsee myös merkin ja tehdyn vuoron rajauksen — muuten haara
       napsahtaa joka askeleella luukun loppuun asti.
       ⚠️ MERKKI ON ELEMENTISSÄ, EI GLOBAALISSA LIPUSSA. Varapolkukoe
       kävelee luukun 24 TOISEEN KERTAAN, ja globaali lippu jätti sen
       kierroksen tämän haaran ulkopuolelle: yleinen `valinnat`-haara
       napautti ennustenappeja askelrajaan asti, eikä varapolku ehtinyt
       koskaan näkyviin. */
    else if (rekiOsa && !rekiOsa.getAttribute('data-koe-laskettu')
             && !rekiOsa.closest('.vuoro--tehty')) {
      if (rekiOsa.style.display === 'none') {
        var yhdeksan = valinnat.filter(function (v) { return v.textContent === '9'; })[0];
        vaite(!!yhdeksan, 'luukku ' + paiva + ': ennustenapeissa ei ole yhdeksää');
        (yhdeksan || valinnat[0]).click();
      } else {
        var rekiData = null;
        nyky.luukku.osat.forEach(function (x) { if (x.tehtava === 'reki') rekiData = x; });
        var odotus = (rekiData && rekiData.maara) || 10;
        var pizzat = uudet('.reki__pizza');
        /* ⚠️ KAKSI ERI VIKAA, JOTKA NÄYTTÄVÄT SAMALTA: pizzoja ei ole, tai
           ne ovat olemassa mutta piilossa. Viesti kertoo kummasta on kyse. */
        var kaikkiPizzat = sisus.querySelectorAll('.reki__pizza').length;
        vaite(pizzat.length === odotus,
              'luukku ' + paiva + ': reessä on ' + pizzat.length
              + ' napautettavaa pizzaa, datassa ' + odotus
              + ' (DOMissa ' + kaikkiPizzat + ', .reki näkyvyys '
              + getComputedStyle(rekiOsa).display + '/' + rekiOsa.style.display
              + ', estettyja '
              + Array.prototype.slice.call(sisus.querySelectorAll('.reki__pizza'))
                  .filter(function (x) { return x.disabled; }).length + ')');
        /* ⚠️ LUKUA EI SAA OLLA RUUDULLA ENNEN KUIN LAPSI ON LASKENUT.
           Jos laskuohje sanoo luvun, tehtävää ei tarvitse tehdä — ja se
           on tämän luukun ainoa tapa saada vastaus. */
        var ohjeEnnen = ((sisus.querySelector('.vuoro:not(.vuoro--tehty)') || {}).innerText || '')
          .toLowerCase();
        vaite(ohjeEnnen.indexOf('kymmen') < 0,
              'luukku ' + paiva + ': vuoro kertoo luvun ennen kuin lapsi on laskenut');
        pizzat.forEach(function (x) { x.click(); });
        rekiOsa.setAttribute('data-koe-laskettu', '1');
        rekiMitattu = true;
        var palR = sisus.querySelector('.palaute');
        vaite(palR && palR.textContent.length > 3,
              'luukku ' + paiva + ': laskemisesta ei sanota mitään');
        vaite(!palR || palR.textContent.toLowerCase().indexOf('väärin') < 0,
              'luukku ' + paiva + ': väärästä ennusteesta sanotaan «väärin»: '
              + (palR || {}).textContent);
      }
      setTimeout(function () { toimi(paiva, askel + 1, valmis); }, 420);
      return;
    }
    /* ⚠️ LUUKKU 7 (P64): LAUTANEN SIVUUN, PALAT YHTEEN, PÄIVÄT LASKUUN.
       Kävely tekee nämä itse, koska mikään niistä ei ole `.valinta`. Ennen
       tätä haaraa kävelijä olisi napauttanut «Jatka tarinaa» löytämättä
       tehtävää — sama kuvio kuin luukussa 6. */
    /* ⚠️ HAARA OTTAA KOKO TEHTÄVÄN, ARVAUKSESTA LASKEMISEEN. Kaksi
       aiempaa versiota epäonnistuivat eri tavoin, ja molemmat olivat
       vihreitä:
         1. «onko laatikko olemassa» — laatikko on DOMissa heti
            `display:none`-tilassa, joten haara ohitti arvausvaiheen ja
            mittasi 0 × 0 -kokoista lautasta (sama virhe kuin luukussa 6).
         2. «onko laatikko näkyvissä» — laatikko tulee näkyviin vasta
            900 ms arvauksen jälkeen, ja kävelijän seuraava askel tulee
            300 ms:n päästä. Ehto oli epätosi, ketju valui loppuun ja
            kävelijä painoi «Jatka tarinaa»: 📐 **luukun 7 tehtävä jäi
            kokonaan tekemättä, ja koe oli vihreä** — se nimittäin oli
            päässyt tarinan loppuun.
       Siksi haara ottaa luukun heti kun laatikko on DOMissa, antaa
       vastauksen itse ja ODOTTAA laatikkoa. Hiljaisen ohituksen vartija
       (`luukku7Mitattu`) on tämän rivin pari: se huusi juuri tämän. */
    /* ⚠️ HAARA PITÄÄ LUUKUN, KUNNES VUORO ON OIKEASTI TEHTY. Kuittaus
       tulee 1,2 s palojen liittymisen jälkeen, ja laatikko katoaa jo
       0,5 s:ssa. Siinä välissä ketju valui loppuun ja kävelijä painoi
       **«Ohita tehtävä»** — tehtävä oli tehty, mutta tarinaan kirjattiin
       `kuittausApu` («Poksi löysi paperin toisen puolikkaan»), eli lapsi
       ei muka tehnyt sitä itse. ⚠️ Kävelijä ohittaa minkä tahansa
       tehtävän, joka pysähtyy hetkeksi: tämä on luukkukohtainen korjaus,
       ei yleinen. */
    else if (sisus.querySelector('.laatikko') || luukku7Kesken) {
      var kaappi = sisus.querySelector('.laatikko');
      /* Vaihe 1: lapsen vastaus. Valinnat katoavat näkyvistä heti, joten
         tämä haara ajautuu tasan kerran. */
      if (kaappi && kaappi.offsetParent === null) {
        var vastaukset = uudet('.valinta');
        if (vastaukset.length) {
          vastaukset[3].click();          // «4» — lapsen oma vastaus
          /* ⚠️ «Vastasit», EI «Arvasit» (P74 kohta 1). Lapsen luku on
             hypoteesi, jonka paperi testaa. */
          vaite((sisus.querySelector('.palaute') || {}).textContent
                  .indexOf('Vastasit') >= 0,
                'luukku ' + paiva + ': vastaus ei saanut kuittausta «Vastasit N.»');
        }
        setTimeout(function () { toimi(paiva, askel + 1, valmis); }, 400);
        return;                          // odota laatikkoa
      }
      /* 🔴 EHTO EI SAA OLLA «LAATIKKO KATOSI» (mitattu 8.12.2026). Tassa
         luki `!kaappi && luukku7Kesken`, ja P77 kohta 1 antoi paperille
         `sailyta`-luokan — eli laatikko EI enaa katoa, ja koko luukun 7
         lopputarkistus lakkasi ajamasta samana paivana kun se
         kirjoitettiin. Vihreana se pysyi vain siksi, etta vanhentunut
         `luukku7Kesken` kaappasi luukun 13 ja nosti kattavuuslipun
         siella. Oikea ehto on muuttuja itse: se asetetaan vain luukussa
         7 ja nollataan jokaisen luukun alussa. */
      if (luukku7Kesken) {
        /* ⚠️ TEHTÄVÄ PÄÄTTYY KUITTAUKSEEN, EI TOISEEN KYSYMYKSEEN (P74
           kohta 3). Tässä luki «VAIHE 4 ON KYSYMYS (Marko 14.16.)» ja
           kävelijä vastasi saman kysymyksen uudelleen — se oli juuri se
           kahdennus jonka Marko 7.12. huomasi: «Kysytäänkö luukun aikana
           siis samaa asiaa kaksi kertaa?»
           ⚠️ HAARA PITÄÄ LUUKUN, KUNNES VUORO ON TEHTY: kuittaus tulee
           1,2 s palojen liittymisen jälkeen, ja ilman tätä ketju valuisi
           loppuun ja kävelijä painaisi «Ohita tehtävä». */
        luukku7Lopetus(paiva);
        setTimeout(function () { toimi(paiva, askel + 1, valmis); }, 300);
        return;                          // odota kuittausta, älä ohita
      }
      var lautanen = sisus.querySelector('.laatikko__lautanen');
      var apala = sisus.querySelector('.laatikko__paperi');
      var palL = function () {
        var x = sisus.querySelector('.palaute');
        return x ? x.textContent : '';
      };
      if (lautanen && !luukku7Mitattu) {
        luukku7Mitattu = true;
        /* ⛔ EI VIERITETTÄVÄÄ VALOKUVAHAKUA EIKÄ APULINKKIÄ (P64 kohta 6).
           Etsiminen on nyt yksi esine kannella, ei neulan haku. */
        vaite(!sisus.querySelector('.etsinta'),
              'luukku ' + paiva + ': vieritettävä etsintäkuva on palannut');
        /* ⚠️ ALKU, EI KOKO TEKSTI. Tama vertasi 21.12.2026 asti vanhaan
           muotoon «En löydä — …», joten P46:n korjaus olisi tehnyt
           vaitteesta aina toden: palannut nappi uudella tekstilla ei
           olisi kaatanut mitaan. */
        vaite(!nappi('En löydä'),
              'luukku ' + paiva + ': «En löydä» -apulinkki on palannut');
        /* ⚠️ REVITTY YLÄREUNA PILKISTÄÄ LAUTASEN ALTA (kohta 3). Jos
           lautanen peittää paperin kokonaan, etsittävää ei näy — ja jos se
           ei peitä mitään, mitään ei tarvitse etsiä. Molemmat mitataan. */
        var rP = apala.getBoundingClientRect();
        var rL = lautanen.getBoundingClientRect();
        vaite(rL.top > rP.top + 1,
              'luukku ' + paiva + ': lautanen ei jätä paperin revittyä reunaa näkyviin');
        vaite(rL.bottom > rP.top && rL.left < rP.right && rL.right > rP.left,
              'luukku ' + paiva + ': lautanen ei ole paperin päällä');
        /* ⚠️ VETO ALKAA ENSIMMÄISESTÄ LIIKKEESTÄ, ILMAN PITOA (P75 kohdat
           1 ja 4). Tässä luki «SORMI SAA VIERITTÄÄ (P60 kohta 4): painallus
           ei aloita vetoa», ja se väite oli vihreä juuri siitä viasta jonka
           lapsi kohtasi: liu'utus vieritti sivua eikä vetänyt mitään.
           ⚠️ MITTAA SORMELLA, EI HIIRELLÄ: hiirellä veto alkoi liikkeestä
           myös ennen korjausta, joten `pointerType: 'mouse'` olisi vihreä
           rikotullakin koodilla.
           ⚠️ JA `touch-action` ON OSA VÄITETTÄ: ilman sitä selain ottaa
           eleen panorointina, eikä `pointermove` tule lainkaan — JS näyttäisi
           oikealta ja puhelin käyttäytyisi väärin. */
        vaite(getComputedStyle(lautanen).touchAction === 'none',
              'luukku ' + paiva + ': lautasen touch-action on «'
              + getComputedStyle(lautanen).touchAction
              + '», ei «none» — selain saa eleen eikä veto ala');
        lautanen.dispatchEvent(new PointerEvent('pointerdown',
          { bubbles: true, clientX: rL.left + 4, clientY: rL.top + 4,
            pointerType: 'touch', pointerId: 9 }));
        vaite(!lautanen.classList.contains('vedossa'),
              'luukku ' + paiva + ': pelkkä painallus merkittiin vedoksi — '
              + 'napautuksen kynnys on kadonnut');
        lautanen.dispatchEvent(new PointerEvent('pointermove',
          { bubbles: true, clientX: rL.left + 18, clientY: rL.top + 6,
            pointerType: 'touch', pointerId: 9 }));
        vaite(lautanen.classList.contains('vedossa'),
              'luukku ' + paiva + ': sormen liike ei aloittanut vetoa heti — '
              + 'pitoviive on palannut');
        lautanen.dispatchEvent(new PointerEvent('pointercancel',
          { bubbles: true, pointerType: 'touch', pointerId: 9 }));
        /* ⛔ Ei heilahdusta heti: vihje tulee vasta 10 s:n kuluttua. */
        vaite(!lautanen.classList.contains('laatikko__lautanen--heilahdus'),
              'luukku ' + paiva + ': lautanen heilahtaa heti, ei 10 s:n jälkeen');
      }
      /* ⚠️ PIENI VETO ON OMA TAPAUKSENSA, EIKA `.click()` NAE SITA.
         📐 Mitattu 6.12.2026: `vedettiin`-salpa asetettiin aina kun veto oli
         alkanut, myos silloin kun sormi ei paassyt 24 px:n paahan — jolloin
         ele oli liian pitka napautukseksi (`click` torjuttiin 400 ms:n
         salvalla) ja liian lyhyt vedoksi, eika mitaan tapahtunut. Juuri se
         oire josta Marko on kirjoittanut moneen kertaan: «nappi ei tee
         mitaan».
         ⚠️ LIIKE ON 12 px, EI 3 px (P75, 7.12.2026). Kun pitoviive
         poistettiin, veto alkaa 6 px:n kynnyksesta — ja 3 px:n ele ei enaa
         aloita vetoa lainkaan, joten `pointerup` palaa ennen salpariviä.
         📐 Mitattu: mutaatio «pitkahko painallus jaa kahden tuolin valiin»
         SELVISI taman jalkeen, eli vaite oli vihrea mutta ei enaa koskenut
         sita koodia jota se vartioi. 12 px on vedon ja teon kynnysten
         valissa (6 < 12 < 24): veto ALKAA mutta ei tee mitaan, joten
         napautuksen on toimittava.
         ⚠️ Selain lahettaa `click`in itse `pointerup`in jalkeen, kun liike
         on pieni; synteettinen `pointerup` ei tee sita, joten koe lahettaa
         sen kasin — muuten mitattaisiin eri tapahtumasarjaa kuin lapsella. */
      if (lautanen && !lautanen.disabled && !luukku7PitoMitattu) {
        luukku7PitoMitattu = true;
        var rp = lautanen.getBoundingClientRect();
        var px = rp.left + 6, py = rp.top + 6;
        lautanen.dispatchEvent(new PointerEvent('pointerdown',
          { bubbles: true, clientX: px, clientY: py,
            pointerType: 'touch', pointerId: 11 }));
        setTimeout(function () {
          lautanen.dispatchEvent(new PointerEvent('pointermove',
            { bubbles: true, clientX: px + 8, clientY: py + 4,
              pointerType: 'touch', pointerId: 11 }));
          vaite(lautanen.classList.contains('vedossa'),
                'luukku ' + paiva + ': 12 px:n liike ei aloittanut vetoa — '
                + 'kynnys on kasvanut tai pitoviive on palannut');
          lautanen.dispatchEvent(new PointerEvent('pointerup',
            { bubbles: true, clientX: px + 8, clientY: py + 4,
              pointerType: 'touch', pointerId: 11 }));
          lautanen.dispatchEvent(new MouseEvent('click', { bubbles: true }));
          vaite(lautanen.disabled,
                'luukku ' + paiva + ': pieni veto ei nostanut lautasta — '
                + 'liian pitkä napautukseksi ja liian lyhyt vedoksi');
          if (!lautanen.disabled) lautanen.click();
          setTimeout(function () { toimi(paiva, askel + 1, valmis); }, 300);
        }, 260);
        return;
      }
      if (lautanen && !lautanen.disabled) { lautanen.click(); }
      else if (apala && !apala.disabled) {
        /* ⚠️ TOINEN ESINE VEDETÄÄN SORMELLA (P75 kohta 4). Lautanen
           nostettiin napautuksella (pitkähkö painallus yllä), joten tämä on
           se kohta jossa oikea liu'utus mitataan päästä päähän: painallus,
           liike yli 24 px, ylösnosto — ja teko tapahtuu VEDOSTA.
           ⛔ Ei `.click()`: se mittaisi napautuksen kahdesti eikä vetoa
           kertaakaan, ja juuri siksi vika pääsi lapselle asti. */
        var ra7 = apala.getBoundingClientRect();
        var ax7 = ra7.left + ra7.width / 2, ay7 = ra7.top + ra7.height / 2;
        vaite(getComputedStyle(apala).touchAction === 'none',
              'luukku ' + paiva + ': alapalan touch-action on «'
              + getComputedStyle(apala).touchAction + '», ei «none»');
        apala.dispatchEvent(new PointerEvent('pointerdown',
          { bubbles: true, clientX: ax7, clientY: ay7,
            pointerType: 'touch', pointerId: 13 }));
        apala.dispatchEvent(new PointerEvent('pointermove',
          { bubbles: true, clientX: ax7 - 10, clientY: ay7 - 8,
            pointerType: 'touch', pointerId: 13 }));
        vaite(apala.classList.contains('vedossa'),
              'luukku ' + paiva + ': alapalan veto ei alkanut ensimmäisestä '
              + 'liikkeestä — pitoviive on palannut');
        apala.dispatchEvent(new PointerEvent('pointermove',
          { bubbles: true, clientX: ax7 - 30, clientY: ay7 - 26,
            pointerType: 'touch', pointerId: 13 }));
        apala.dispatchEvent(new PointerEvent('pointerup',
          { bubbles: true, clientX: ax7 - 30, clientY: ay7 - 26,
            pointerType: 'touch', pointerId: 13 }));
        vaite(apala.disabled,
              'luukku ' + paiva + ': sormella vetäminen ei liittänyt paloja');
        if (!apala.disabled) apala.click();   // ei jumiuteta kävelyä
        /* ⚠️ PÄIVÄT TULEVAT PALOJEN MUKANA, EI OMASSA LASKUVAIHEESSA
           (Marko 14.11.2026). Rakensin ensin erillisen laskuvaiheen P64:n
           vanhan sanamuodon mukaan; tämä väite vartioi uutta. */
        luukku7LaskuMitattu = true;
        var ala7 = sisus.querySelector('.paperi__arkki--ala');
        vaite(ala7 && ala7.querySelectorAll('.paperi__rivi').length === 4,
              'luukku ' + paiva + ': palojen liittyessä näkyi '
              + (ala7 ? ala7.querySelectorAll('.paperi__rivi').length : 0)
              + ' päivää, ei neljää');
        vaite(!sisus.querySelector('.laskin'),
              'luukku ' + paiva + ': erillinen laskuvaihe on palannut');
        var vuoro7 = apala.closest('.vuoro');
        luukku7Kesken = vuoro7;
      }
      setTimeout(function () { toimi(paiva, askel + 1, valmis); }, 300);
      return;
    }
    /* ⚠️ LUUKKU 6 (P62): TOMAATIT ON SIIRRETTÄVÄ ITSE, TAI KÄVELY JUMITTUU.
       Valinnat ovat piilossa siihen asti, joten yleinen `valinnat`-haara ei
       näe mitään — ja ennen tätä haaraa kävelijä olisi vain napautellut
       «Jatka tarinaa» löytämättä tehtävää. Tämä on samalla se väite, joka
       mittaa P62:n ytimen: kiintiö pitää, lopputulos on laskettavissa
       ruudulta, eikä mikään sulje säiliötä. */
    /* ⚠️ EHTO ON «ONKO SIIRRETTAVAA», EI «ONKO VALINTOJA». Valinnat ovat
       DOMissa alusta asti (vain `display:none`), joten niiden olemassaolo
       ei kerro vaiheesta mitaan — ensimmainen versioni kysyi juuri sita ja
       haara ei ajautunut kertaakaan. Siirtovaiheen tunnistaa siita, etta
       punaisessa on yha nappi jota EI ole poistettu kaytosta. */
    else if (sisus.querySelector(
               '.imurit__lasi[data-sailio="punainen"] .tomaatti:not([disabled])')) {
      var lasiPun = sisus.querySelector('.imurit__lasi[data-sailio="punainen"]');
      var lasiKel = sisus.querySelector('.imurit__lasi[data-sailio="keltainen"]');
      var lasiSin = sisus.querySelector('.imurit__lasi[data-sailio="sininen"]');
      var kplP = function (l) { return l.querySelectorAll('.tomaatti').length; };
      var palI = function () {
        var e2 = sisus.querySelector('.palaute');
        return e2 ? e2.textContent : '';
      };
      /* ⚠️ RAAHAUS ON VIERITETTÄVÄ NÄKYVIIN ENSIN. `elementFromPoint` lukee
         IKKUNAN koordinaatteja, ja luukun sisus on taitteen alla: ilman
         vieritystä osumatesti palauttaa `null`, tehtävä jättää tomaatin
         paikalleen vaieten — ja torjuntaväite menee läpi myös rikotulla
         koodilla. 📐 Juuri näin kolme mutaatiota jäi huomaamatta. */
      /* 🔴 VETO ON TAHALLAAN YKSI YRITYS, EIKA SITA SAA UUSIA.
         📐 Mitattu 7.12.2026: lisasin tahan «tarkista ja yrita uudelleen»
         -logiikan, ja koko mutanttisivu lakkasi tuottamasta tulosta
         8 ajossa 8:sta. Syy: pudotus on ANIMOITU, joten tomaattien maara
         ei muutu samalla kierroksella — uusinta luki muuttumattoman
         luvun «ei osunut» -merkiksi ja siirsi kaksi tomaattia yhden
         sijaan. ⛔ Ala lisaa uusintaa tanne. Tiedossa oleva haily
         (`mutaatiot()`in 🟡 «hailyva vartija») on sen oikea paikka. */
      var raahaa = function (sNappi, sLasi) {
        sLasi.scrollIntoView({ block: 'center' });
        var r = sLasi.getBoundingClientRect();
        var kx = r.left + r.width / 2, ky = r.top + r.height / 2;
        var rN = sNappi.getBoundingClientRect();
        var pk = function (nimi, x, y) {
          sNappi.dispatchEvent(new PointerEvent(nimi,
            { bubbles: true, clientX: x, clientY: y,
              pointerType: 'mouse', pointerId: 1 }));
        };
        pk('pointerdown', rN.left + rN.width / 2, rN.top + rN.height / 2);
        pk('pointermove', kx, ky);
        pk('pointerup', kx, ky);
        /* Pudotus ratkeaa `elementFromPoint`illa, joten osuma on
           mitattavissa samalla tavalla kuin tehtava sen lukee. */
        var alla6 = document.elementFromPoint(kx, ky);
        return !!(alla6 && alla6.closest('.imurit__lasi') === sLasi);
      };
      /* ⚠️ KAVELY LUKEE LASKURIVIA, EI SISAISTA VAIHETTA (P66 kohta 1).
         Rivi on se, jonka LAPSI nakee, ja se on samalla ainoa ulospain
         nakyva merkki siita, onko apina hyvaksynyt saalinsa. */
      var lasku = function () {
        var el = sisus.querySelector('.imurit__lasku');
        return el ? el.textContent.replace(/\s+/g, ' ').trim() : '';
      };
      var valmisN = nappi('Valmis');
      if (!imuritMitattu) {
        imuritMitattu = true;
        /* ⛔ KULTAINEN KEHYS POIS (P66 kohta 5): koodilla piirretty
           korostus, ja ohje sanoo varin itse. */
        vaite(!sisus.querySelector('.imurit__lasi--kohde, .imurit__lasi--tayteen'),
              'luukku ' + paiva + ': kultainen kehys on palannut säiliön ympärille');
        vaite(!!valmisN, 'luukku ' + paiva + ': «Valmis»-nappia ei ole (P66 kohta 3)');
        /* ⚠️ P66 KOHTA 6: kuva, laskurivi, «Valmis» ja «Ohita tehtava»
           mahtuvat ruutuun. Mitataan VAIN ruututilassa: vieritettavassa
           nakymassa koko luukku on yksi pitka palsta, jossa alareunan
           ohi jaaminen on normaalia eika vika. ⛔ Ala mittaa korkeutta
           `scrollHeight`illa: ruutu ei vierity (`overflow:hidden`), joten
           ylivuoto EI nay vierityksena vaan leikkautumisena. */
        /* 🔴 P72 KUMOSI TAMAN VAITTEEN PERUSTAN (kohta 3: «ei yhden ruudun
           pakkoa»), JA SE ON ERI ASIA KUIN ETTA VAITE OLISI VAARA.
           Alkuperainen muoto oli «tehtava mahtuu ruutuun»; nyt tehtava
           SAA olla korkeampi kuin ruutu, kun se on vierittamalla
           saavutettavissa. Siksi kontrolli vieritetaan ensin nakyviin ja
           vasta sitten mitataan — ja mitattava asia on
           SAAVUTETTAVUUS, ei mahtuminen. ⛔ Ala palauta vanhaa muotoa:
           se hylkaisi oikean koodin heti kun luukku on puhelimen
           ruutua korkeampi. */
        var ruutu6 = ruudut ? null : kehysRuutu(lasiPun);
        if (ruudut) {
          [valmisN, sisus.querySelector('.imurit__lasku')].forEach(function (el) {
            if (!el) return;
            if (el.scrollIntoView) el.scrollIntoView({ block: 'center' });
            var r6 = el.getBoundingClientRect();
            vaite(r6.top >= 0 && r6.bottom <= window.innerHeight + 1,
                  'luukku ' + paiva + ': '
                  + ((el.className || '').split(' ')[0] || 'kontrolli')
                  + ' ei ole saavutettavissa vierittamalla ('
                  + Math.round(r6.top) + '..' + Math.round(r6.bottom)
                  + ', ruutu ' + window.innerHeight + ', P72 kohta 3)');
          });
          arkki.scrollTop = 0;
        }
        if (ruutu6) {
          /* ⚠️ VERTAILUKOHTA ON IKKUNA, EI RUUDUN OMA LAATIKKO. 📐 Mitattu
             4.12.2026: `.ruutu` kasvaa sisaltonsa mukana, joten ruudun
             omaan alareunaan verrattuna mittari venyy mitattavan mukana —
             mutaatio, joka kasvatti laskurivin kymmenkertaiseksi, MENI
             LAPI. Lapsi nakee ikkunan, ei laatikkoa. */
          var pohja6 = Math.min(ruutu6.getBoundingClientRect().bottom,
                                window.innerHeight);
          var ohita6 = uudet('.vuoro button, .vuoro + * button').filter(function (b) {
            return b.textContent.indexOf('Ohita') >= 0;
          })[0] || valmisN;
          var alin6 = Math.max(valmisN ? valmisN.getBoundingClientRect().bottom : 0,
                               ohita6 ? ohita6.getBoundingClientRect().bottom : 0,
                               (sisus.querySelector('.imurit__lasku') || valmisN)
                                 .getBoundingClientRect().bottom);
          vaite(alin6 <= pohja6 + 1,
                'luukku ' + paiva + ': tehtävä ei mahdu ruutuun (alin reuna '
                + Math.round(alin6) + ' > ' + Math.round(pohja6) + ', P66 kohta 6)');
        }
        vaite(lasku() === '8',
              'luukku ' + paiva + ': laskurivi ei ala kahdeksasta («' + lasku() + '»)');
        vaite(kplP(lasiPun) === 8,
              'luukku ' + paiva + ': punaisessa ei ole 8 tomaattia vaan ' + kplP(lasiPun));
        vaite(kplP(lasiKel) === 0 && kplP(lasiSin) === 0,
              'luukku ' + paiva + ': keltainen tai sininen ei ole tyhjä alussa');
        /* ⛔ EI KANTTA. Vanha tehtävä sulki säiliön ja kysyi mitä sinne
           jäi; P62 poisti sen, koska vastauksen piti olla laskettavissa. */
        vaite(!sisus.querySelector('.sailio__kansi, .sailio--kiinni'),
              'luukku ' + paiva + ': säiliön kansi on palannut');
        vaite(!nappi('Katso uudelleen'),
              'luukku ' + paiva + ': «Katso uudelleen» on palannut');
        /* ⚠️ VALINNAT OVAT PIILOSSA, KUNNES SIIRROT ON TEHTY (P62 kohta 6).
           Ne ovat DOMissa alusta asti, joten näkyvyys on mitattava —
           olemassaolo ei kerro siitä mitään. */
        var valImu = (lasiPun.closest('.vuoro') || sisus).querySelector('.valinnat');
        vaite(valImu && valImu.style.display === 'none',
              'luukku ' + paiva + ': vastausvalinnat näkyvät jo ennen siirtoja');
        /* ⚠️ VETO ALKAA ENSIMMÄISESTÄ LIIKKEESTÄ, ILMAN PITOA (P75 kohdat
           1 ja 4). Tässä luki «SORMI SAA VIERITTÄÄ: PAINALLUS EI ALOITA
           VETOA (P60 kohta 4)» ja väite oli vihreä — samalla kun lapsen
           liu'utus vieritti sivua eikä siirtänyt tomaattia.
           ⚠️ Kävely siirtää tomaatit hiirellä (`raahaa`), joten tämä on se
           ainoa kohta jossa SORMEN veto mitataan luukussa 6. */
        var sormi = lasiPun.querySelector('.tomaatti');
        var rSo = sormi.getBoundingClientRect();
        vaite(getComputedStyle(sormi).touchAction === 'none',
              'luukku ' + paiva + ': tomaatin touch-action on «'
              + getComputedStyle(sormi).touchAction
              + '», ei «none» — selain saa eleen eikä veto ala');
        sormi.dispatchEvent(new PointerEvent('pointerdown',
          { bubbles: true, clientX: rSo.left + 4, clientY: rSo.top + 4,
            pointerType: 'touch', pointerId: 7 }));
        vaite(!document.querySelector('.tomaatti-haamu')
              && !sormi.classList.contains('tomaatti--vedossa'),
              'luukku ' + paiva + ': pelkkä painallus aloitti vedon — '
              + 'napautuksen kynnys on kadonnut');
        sormi.dispatchEvent(new PointerEvent('pointermove',
          { bubbles: true, clientX: rSo.left + 22, clientY: rSo.top + 10,
            pointerType: 'touch', pointerId: 7 }));
        vaite(!!document.querySelector('.tomaatti-haamu')
              && sormi.classList.contains('tomaatti--vedossa'),
              'luukku ' + paiva + ': sormen liike ei aloittanut vetoa heti — '
              + 'pitoviive on palannut');
        sormi.dispatchEvent(new PointerEvent('pointercancel',
          { bubbles: true, pointerType: 'touch', pointerId: 7 }));
        vaite(!document.querySelector('.tomaatti-haamu'),
              'luukku ' + paiva + ': peruttu veto jätti haamun ruudulle');
      }
      /* ⚠️ OIKEA SÄILIÖ, VÄÄRÄ VUORO (P62 kohta 3). Raahaus siniseen
         keltaisen vuorolla ei siirrä mitään, ja palaute toistaa sen
         ohjeen joka on juuri nyt voimassa — ⛔ ei moitetta: lapsi ei
         tehnyt virhettä vaan ehti edelle.
         🔴 OMA LOHKONSA JA OMA EHTONSA (mitattu 8.12.2026). Tämä oli
         `!imuritMitattu`-lohkon sisällä, eli ensimmäisellä askeleella —
         ja silloin säiliöt ovat vielä **0 px korkeita**, joten pudotus
         osui tyhjään, `yrita()`a ei kutsuttu lainkaan ja väite
         «tomaatti meni siniseen» oli tosi ilman että mitään mitattiin.
         📐 Mitattu: kävelyssä `sin=110x0`, oikealla sivulla `146x110`.
         Vika oli siis MITTAUSHETKESSÄ, ei tuotteessa. */
      if (!imuritVuoroMitattu && lasiSin.getBoundingClientRect().height >= 1
          && lasiPun.querySelector('.tomaatti')) {
        imuritVuoroMitattu = true;
        var osui6 = raahaa(lasiPun.querySelector('.tomaatti'), lasiSin);
        /* ⛔ TYHJÄ VETO EI KELPAA MITTAUSTULOKSEKSI. Ilman tätä väitettä
           «tomaatti ei mennyt siniseen» on tosi myös silloin kun veto ei
           osunut mihinkään — ja juuri niin oli käynyt. */
        vaite(osui6,
              'luukku ' + paiva + ': veto ei osunut siniseen säiliöön, joten '
              + 'väärää vuoroa ei mitattu');
        vaite(kplP(lasiSin) === 0,
              'luukku ' + paiva + ': tomaatti meni siniseen keltaisen vuorolla');
        vaite(palI().indexOf('keltaiseen') >= 0,
              'luukku ' + paiva + ': väärä vuoro ei toistanut voimassa olevaa ohjetta ('
              + palI() + ')');
      }
      /* ⚠️ P66:N YDIN MITATAAN TASSA, JA SE ON NELJA ERI ASIAA (Marko
         4.12.2026 klo 22.53). Hetki on tasmalleen se, jossa keltaisessa
         on kolme eika «Valmis» ole viela painettu — vain silloin raja,
         takaisinsiirto ja hyvaksynta ovat kaikki viela mitattavissa.
         📐 Tama lohko korvasi kiintiomittauksen: automaattista kolmen
         rajaa EI ENAA OLE, ja vanha vaite «keltaiseen mahtui neljas»
         vartioi nyt vaarinpain — neljannen PITAA mahtua. */
      if (kplP(lasiKel) === 3 && lasku() === '8' && !imuritKiintioMitattu) {
        imuritKiintioMitattu = true;
        /* ⚠️ NAPAUTUSKOE ON ENNEN VETOKOETTA, JA SE ON PAKKO. 📐 Mitattu
           4.12.2026: `raahaa` paattyy `pointerup`iin, joka leimaa
           `vedettiin`, ja tehtava ohittaa napautuksen 400 ms:n ajan — jotta
           veto ei tuottaisi myos napautusta. Toisessa jarjestyksessa koe
           luki oman leimansa tehtavan viaksi ja huusi «tomaattia ei saanut
           takaisin punaiseen». ⛔ Ala siirra tata vedon jalkeen. */
        // 1. takaisin punaiseen NAPAUTUKSELLA (P66 kohta 2)
        lasiKel.querySelector('.tomaatti').click();
        vaite(kplP(lasiKel) === 2 && kplP(lasiPun) === 6,
              'luukku ' + paiva + ': napautus ei palauttanut tomaattia punaiseen (pun '
              + kplP(lasiPun) + ', kel ' + kplP(lasiKel) + ')');
        lasiPun.querySelector('.tomaatti:not([disabled])').click();   // takaisin kolmeen
        // 2. ei automaattista rajaa: neljas mahtuu
        raahaa(lasiPun.querySelector('.tomaatti'), lasiKel);
        vaite(kplP(lasiKel) === 4,
              'luukku ' + paiva + ': keltainen ei ottanut neljättä (P66: ei rajaa), kel '
              + kplP(lasiKel));
        // 3. «Valmis» vaaralla maaralla ei etene eika moiti
        if (valmisN) valmisN.click();
        vaite(lasku() === '8',
              'luukku ' + paiva + ': «Valmis» hyväksyi neljä tomaattia («' + lasku() + '»)');
        vaite(palI().indexOf('Laske vielä') >= 0,
              'luukku ' + paiva + ': väärä määrä ei pyytänyt laskemaan uudelleen (' + palI() + ')');
        vaite(palI().indexOf('väärin') < 0 && palI().indexOf('Väärin') < 0,
              'luukku ' + paiva + ': «Valmis» moitti lasta (' + palI() + ')');
        // 4. takaisin punaiseen VEDOLLA (P66 kohta 2: «napautus tai veto»)
        raahaa(lasiKel.querySelector('.tomaatti'), lasiPun);
        vaite(kplP(lasiKel) === 3 && kplP(lasiPun) === 5,
              'luukku ' + paiva + ': veto ei palauttanut tomaattia punaiseen (pun '
              + kplP(lasiPun) + ', kel ' + kplP(lasiKel) + ')');
        // 5. oikea maara: lasku kasvaa ja sailio jaatyy
        if (valmisN) valmisN.click();
        vaite(lasku() === '8 − 3',
              'luukku ' + paiva + ': lasku ei kasvanut hyväksynnästä («' + lasku() + '»)');
        vaite(!lasiKel.querySelector('.tomaatti:not([disabled])'),
              'luukku ' + paiva + ': hyväksytyn säiliön tomaatti on yhä siirrettävissä');
      }
      if (kplP(lasiKel) === 3 && kplP(lasiSin) === 2 && lasku() === '8 − 3') {
        if (valmisN) valmisN.click();
      }
      if (kplP(lasiKel) === 3 && kplP(lasiSin) === 2 && !imuritLoppuMitattu
          && lasku().indexOf('8 − 3 − 2') === 0) {
        imuritLoppuMitattu = true;
        vaite(kplP(lasiPun) === 3,
              'luukku ' + paiva + ': punaiseen jäi ' + kplP(lasiPun) + ', ei 3');
        vaite(lasku().indexOf('=') > 0,
              'luukku ' + paiva + ': vastausvaiheen lasku ei odota lukua («' + lasku() + '»)');
        /* ⚠️ VALITTU LUKU LASKURIVIIN (P66 kohta 4). Marko: «lopun luvun
           painaminen jaa irralliseksi». Tama on ainoa hetki, jossa sen voi
           mitata — valinnat katoavat napautuksesta, ja 2 s:n kuluttua koko
           vuoro vaihtuu. Siksi kavely odottaa tassa pidempaan. */
        var val6 = sisus.querySelector('.valinnat .valinta');
        if (val6) {
          val6.click();
          vaite(lasku().indexOf('= ' + val6.textContent.trim()) > 0
                || lasku().indexOf('=' + val6.textContent.trim()) > 0,
                'luukku ' + paiva + ': valittu luku ei päätynyt laskuriviin («'
                + lasku() + '»)');
          setTimeout(function () { toimi(paiva, askel + 1, valmis); }, 2400);
          return;
        }
      }
      var seuraava = lasiPun.querySelector('.tomaatti:not([disabled])');
      if (seuraava) { seuraava.click(); }
      setTimeout(function () { toimi(paiva, askel + 1, valmis); }, 260);
      return;
    }
    else if (valinnat.length) {
      /* ⚠️ VASTAUS ENSIN, SITTEN «Jatka tarinaa» — TÄSSÄ JÄRJESTYKSESSÄ.
         Valinnat jäävät näkyviin vastauksen jälkeen (lapsi saa jatkaa
         myös omalla luvullaan), joten ilman jatkonapin etusijaa kävelijä
         napauttaisi samaa valintaa askelrajaan asti. Luukku 3 ei
         paljastanut tätä, koska sen «Ei voi tietää» päättää vuoron itse;
         luukku 13 jäi tasan tähän.
         ⚠️ Ensimmäinen valinta on tahallaan se, joka EI päätä vuoroa:
         se on valinnan ainoa kieltäytyminen, ja siksi ainoa paikka, jossa
         «väärin» voisi livahtaa tekstiin. Päättävän vastauksen koneisto
         mitataan luukussa 3. */
      /* ⚠️ `nappi()` EI SUODATA NÄKYVYYTTÄ, ja jatkonappi on olemassa
         `display: none` -tilassa heti alusta. Ensimmäinen versio löysi
         sen ennen yhtäkään vastausta ja luki tyhjän palautteen. */
      var jatkaValinta = uudet('.vuoro button').filter(function (b) {
        return b.textContent.indexOf('Jatka tarinaa') >= 0;
      })[0];
      if (jatkaValinta) {
        valintaMitattu = true;
        var palV = sisus.querySelector('.palaute');
        vaite(palV && palV.textContent.length > 3,
              'luukku ' + paiva + ': valinta ei sano vastauksesta mitään');
        vaite(!palV || palV.textContent.toLowerCase().indexOf('väärin') < 0,
              'luukku ' + paiva + ': valinnan vastauksessa lukee «väärin»: '
              + (palV || {}).textContent);
        jatkaValinta.click();
      } else {
        var ei = valinnat.filter(function (v) { return v.textContent.indexOf('Ei voi') >= 0; })[0];
        (ei || valinnat[0]).click();
      }
      tehty = true;
    }
    else if (nappi('Valmis')) { nappi('Valmis').click(); tehty = true; }
    else if (uudet('.vuoro button').length === 1 && nappi('Ohita tehtävä')) {
      // Vuoro, jossa ei ole muuta kuin avustettu eteneminen (luukut 8–24,
      // joiden oma tehtävä rakennetaan vasta myöhemmin). ⚠️ Ehto on
      // «yksi ainoa nappi» eikä «ei mitään klikattavaa», jotta luukun 6
      // animaation odottaminen ei hyppää avustettuun etenemiseen.
      nappi('Ohita tehtävä').click();
      /* ⚠️ NAPPI AVAA VARMISTUKSEN, EI OHITA (P52). Ilman tata askelta
         kavelija jaisi kortin eteen eika luukku etenisi lainkaan. */
      var vk = document.querySelector('.ohitus');
      var vohi = vk && Array.prototype.slice.call(vk.querySelectorAll('button'))
        .filter(function (b) { return b.textContent.indexOf('Ohita') >= 0; })[0];
      if (vohi) vohi.click();
      tehty = true;
    }
    // Jos mikään ei ollut napautettavissa, tehtävä odottaa omaa
    // animaatiotaan (luukku 6) — annetaan sen edetä ja kysytään uudelleen.
    setTimeout(function () { toimi(paiva, askel + 1, valmis); }, tehty ? 260 : 700);
  }
}

/* ------------------------------ vartija: kehittäjätila ei kirjoita (A2) */
/* ⚠️ TÄTÄ EI VOI MITATA `?koe=1`:SSÄ, koska KOE estää kirjoitukset jo
   itsessään — vartija mittaisi väärää lippua ja olisi pysyvästi vihreä.
   Siksi oma parametri, jossa KOE on epätosi ja KEHITYS tosi:
   `?kaikki=1&kirjoituskoe=1`. Ajetaan `tyokalut/joulukoe.py`:n osassa 3.

   Mitattu vika 30.11.2026 (testipalaute 3, A2): kalenteri siirtyi samaan
   originiin osoitteeseen /joulu/, ja jokaisella testatulla puhelimella
   olisi ollut 24 luukkua auki 1. joulukuuta. */
function kirjoitusKoe() {
  var vaitteita = 0, virheet = [];
  function vaite(ehto, teksti) { vaitteita++; if (!ehto) virheet.push(teksti); }

  vaite(JOULUPAIVA.par === par,
        'päiväsääntö lukee eri osoiteriviä kuin kalenteri: kävelijän '
        + 'korvaama par.get ei näy sille');
  vaite(KOE === false, 'itsetestitila on päällä: vartija mittaisi väärää lippua');
  vaite(KEHITYS === true, 'kehittäjätila ei ole päällä — anna ?kaikki=1');

  /* ⚠️ Kolme tilaa, ei kahta: kunnossa · rikki · EI MITATTAVISSA.
     Yksityisessä selauksessa localStorage heittää, eikä silloin voi
     todistaa kirjoittamattomuutta — hiljaisuus ei ole läpimeno. */
  if (varastoKuva() === 'EI MITATTAVISSA') {
    virheet.push('EI MITATTAVISSA: localStorage ei ole käytettävissä');
  } else {
    var ennen = varastoKuva();

    // 1 · oikea reitti: luukun avaaminen kehittäjätilassa
    avaaLuukku(1);
    if (arkki.open) arkki.close();
    vaite(tila.avatut.indexOf(1) >= 0,
          'luukku ei avautunut lainkaan — vartija ei mittaa mitään');
    vaite(varastoKuva() === ennen,
          'kehittäjätilassa avattu luukku jäi muistiin: ' + varastoKuva());

    /* 2 · POSITIIVINEN KONTROLLI. Ilman tätä vartija olisi vihreä myös
       silloin, kun tallennus on rikki kaikilta — eli juuri silloin kun
       lapsen oma joulu katoaisi joka latauksella. */
    KEHITYS = false;
    talleta('-vartija', [1, 2, 3]);
    var kirjoitti = varastoKuva() !== ennen;
    KEHITYS = true;
    try { localStorage.removeItem(AVAIN + '-vartija'); } catch (e) {}
    vaite(kirjoitti, 'tallennus ei toimi lainkaan — vartija ei voi todistaa mitään');
    vaite(varastoKuva() === ennen, 'vartija jätti itse jälkeensä avaimen');

    /* 3 · LASKURI EI SAA LAUETA KEHITTÄJÄTILASSA. Joulukoe kävelee
       kaikki 24 luukkua läpi joka ajolla; ilman porttia se kirjoittaisi
       lukuihin satoja olemattomia lapsia, ja luku näyttäisi sitä
       paremmalta mitä enemmän me itse testaamme.
       ⚠️ `Image` korvataan tynkällä, joka EI lähetä mitään — muuten
       vartija itse kirjaisi kokeensa laskuriin. */
    var AlkuImage = window.Image, yrityksia = 0, osoite = '';
    window.Image = function () {
      yrityksia++;
      var o = {};
      Object.defineProperty(o, 'src', { set: function (v) { osoite = v; } });
      return o;
    };
    try {
      laske('avaus');
      vaite(yrityksia === 0,
            'kehittäjätila lähetti laskurille ' + yrityksia + ' pyyntöä');
      /* ⚠️ P12: LAITTEELLE EI TALLENNETA MUUTA KUIN LAPSEN OMA
         EDISTYMINEN. Mittausta varten tallennettu tieto voidaan katsoa
         «evästeen kaltaiseksi tekniikaksi» (SVPL 205 §), ja aiempi
         versio tallensi päivämäärän laskuria varten.

         ⚠️ VALKOLISTA EIKÄ ENNEN/JÄLKEEN-VERTAILU. Ensimmäinen yritys
         vertasi varastoa `laske()`-kutsun ympäriltä, ja se oli sokea:
         sivun lataus kutsuu laskuria jo ennen koetta, joten avain oli
         «ennen»-kuvassa valmiina eikä mikään muuttunut. Lista ei
         riipu ajoituksesta — ja se löytää myös seuraavan avaimen,
         jota kukaan ei ole vielä keksinyt. */
      /* ⚠️ Lisää tähän VAIN toiminnallista tietoa (edistyminen, lapsen
         oma tuotos, onko opastus nähty). Mittausta varten laitteelle ei
         tallenneta mitään — se on P12, ja tämä lista on sen vartija. */
      var SALLITUT = ['-avatut', '-koetut', '-toivepizza', '-lauseke',
                      '-kympit', '-opastus', '-lisat', '-aani', '-teksti'];
      var ylimaaraiset = [];
      /* ⚠️ JOKAINEN AVAIN, EI VAIN `AVAIN`-ALKUISET (mitattu 3.12.2026).
         Yla oleva lupaus «loytaa myos seuraavan avaimen, jota kukaan ei
         ole viela keksinyt» ei pitanyt: silmukka hyppasi `continue`lla
         yli kaiken, mika ei alkanut tunnisteella `pl-joulu-2026-v3`.
         Mutaatio joka tallensi avaimen `pl-joulu-laskuPvm` meni lapi
         huomaamatta — ja juuri sen nimen laskuri itse olisi valinnut.
         Hiekkalaatikon selainprofiili on tyhja, joten vieras avain on
         aina taman sivun kirjoittama. */
      try {
        for (var i = 0; i < localStorage.length; i++) {
          var avain = localStorage.key(i);
          if (!avain) continue;
          if (avain.indexOf(AVAIN) !== 0) { ylimaaraiset.push(avain); continue; }
          var loppu = avain.slice(AVAIN.length);
          if (SALLITUT.indexOf(loppu) < 0) ylimaaraiset.push(loppu);
        }
      } catch (e) { ylimaaraiset = ['EI MITATTAVISSA']; }
      vaite(ylimaaraiset.length === 0,
            'laitteelle tallennettiin muuta kuin lapsen edistyminen: '
            + ylimaaraiset.join(', '));
      KEHITYS = false;
      laske('avaus');
      KEHITYS = true;
      /* POSITIIVINEN KONTROLLI: ilman kehittäjätilaa pyyntö ON lähdettävä,
         tai vartija olisi vihreä myös silloin kun laskuri on kokonaan
         rikki — eikä kukaan huomaisi sitä ennen tammikuuta. */
      var ennenYritykset = yrityksia;
      KEHITYS = false;
      laske('luukku-07');
      KEHITYS = true;
      vaite(yrityksia === ennenYritykset + 1,
            'laskuri ei lähetä mitään edes oikeassa tilassa');
      vaite(osoite.indexOf('laskuri.php?t=luukku-07') > 0,
            'laskurin osoite on odottamaton: ' + osoite);
      /* ⚠️ JA OSOITTEESSA EI SAA OLLA MUUTA. Lupaus valikossa sanoo, ettei
         mukana ole nimeä, tunnistetta eikä kellonaikaa. */
      var kentat = osoite.split('?')[1].split('&')
        .map(function (x) { return x.split('=')[0]; }).sort().join(',');
      vaite(kentat === 'c,t', 'laskuri lähettää muutakin kuin t ja c: ' + kentat);
    } finally {
      window.Image = AlkuImage;
    }

    // 4 · vanha testijäänne siivotaan: v2:n alle jäänyt «kaikki auki»
    //     ei saa avata oikeaa kalenteria.
    try {
      var vanha = VANHAT_AVAIMET[0] + '-avatut';
      localStorage.setItem(vanha, '[1,2,3]');
      siivoaVanhat();
      vaite(localStorage.getItem(vanha) === null,
            'vanhaa avainta ' + VANHAT_AVAIMET[0] + ' ei siivottu');
    } catch (e) {
      virheet.push('EI MITATTAVISSA: vanhan avaimen koetta ei voi ajaa');
    }
  }

  var pre = document.createElement('pre');
  pre.id = 'koetulos';
  pre.textContent = (virheet.length ? '🔴 ' + virheet.length + ' virhettä\n' + virheet.join('\n')
                                    : '✅ kaikki kunnossa')
    + '\nAjettuja väitteitä: ' + vaitteita;
  document.body.appendChild(pre);
}

/* P17.4 · JOULUN VIIMEINEN TILAUSPÄIVÄ. Omana funktionaan, jotta sen
   voi mitata eri päivillä — ehto on sama `nyt()` kuin luukuilla. */
function kytkeTilausrivi() {
  var rivi = document.getElementById('tilausRivi');
  if (!rivi) return;
  var n = nyt();
  rivi.hidden = !((n.getMonth() === 10) || (n.getMonth() === 11 && n.getDate() <= 14));
}

/* ------------------------------------------------- ensikäynnin opastus */
/* ⚠️ KERRAN, EI JOKA KÄYNNILLÄ. Kalenterinäkymään ei tule selitystekstiä
   (P16 kohta 1); opastus on hetki, joka katoaa itsestään eikä palaa.
   «Aloita alusta» nollaa sen, koska silloin kalenteri alkaa alusta myös
   sisarukselle. */
function merkitseOpastus(nimi) {
  if (tila.opastus[nimi]) return;
  tila.opastus[nimi] = true;
  talleta('-opastus', tila.opastus);
}

/* Basson tervehdyksen kuuntelunappi (P38 + P41.1).

   ⚠️ NAPPI VAIN JOS ÄÄNI ON OLEMASSA. Sama sääntö kuin luukkujen
   äänikytkimellä: nappi, jonka painaminen ei tee mitään, on rikkinäinen
   nappi. Ilman tiedostoa jää pelkkä teksti.

   ⛔ EI AUTOMAATTITOISTOA. P38 päätti automaattisoiton ensikäynnillä;
   P41.1 (Marko 1.12.2026) korvaa sen napilla. Selaimet estävät
   automaattitoiston muutenkin ilman napautusta, joten luvattu ääni olisi
   usein jäänyt tulematta. */
function lisaaTervehdysNappi() {
  var kaari = document.getElementById('opastusTervehdys');
  if (!kaari || kaari.querySelector('.saadin')) return;
  NorsuAani.onko('tervehdys').then(function (on) {
    if (!on) return;
    /* ⚠️ POIKKEUS NAPPISÄÄNTÖÖN, JA SE ON KIRJATTU (tyylisäännöt kohta 2):
       aloitusruudun kuuntelunappi on kultareunainen pilleri kuvakkeineen ja
       teksteineen — ei pyöreä kuvakenappi. Syy: tämä on ainoa ruutu, jossa
       lapsi ei vielä tiedä, mitä kuvake tarkoittaa. */
    var n = document.createElement('button');
    n.type = 'button';
    n.className = 'kuuntele';
    n.innerHTML = kuvakeAani() + '<span>Kuuntele Bassoa</span>';
    n.setAttribute('aria-label', 'Kuuntele Basson tervehdys');
    n.addEventListener('click', function () {
      if (NorsuAani.soiko()) {
        kertojaKatkaise(true);
        n.classList.remove('kuuntele--soi');
        return;
      }
      n.classList.add('kuuntele--soi');
      /* P71: lapsen napautus, ja se kulkee jonon kautta — ei `soita`a
         suoraan. Aiemmin tama kutsui `NorsuAani.katkaise()`a itse, mikä
         jätti varauksen voimaan. */
      lapsiSoitto(function () {
        return NorsuAani.soita('tervehdys');
      }).then(function () {
        n.classList.remove('kuuntele--soi');
      });
    });
    kaari.appendChild(n);
  });
}

/* ⚠️ UUSI ALOITUSRUUTU NAYTETAAN KERRAN MYOS NIILLE, JOTKA OVAT JO
   KAYNEET (Marko 1.12.2026). Ruutu muistetaan laitekohtaisesti, joten
   1.12. pelanneet eivat olisi nahneet Basson tervehdysta eivatka
   kuulleet sita koskaan — uusi sisalto olisi jaanyt vain uusille
   laitteille.

   Ehto on paivamaara eika pelkka uusi lippu, jotta ruutu ei hyppaa
   kesken illan niiden eteen, jotka avasivat luukun 1 juuri aamulla.

   ⛔ Alä poista `tervetuloa`-lipun kirjausta: muu koodi lukee sita, ja
   pelkka `tervetuloa2` tekisi vanhasta lipusta hiljaa merkityksettoman. */
var TERVEHDYS_LIPPU = 'tervetuloa2';

function opastusNahty() {
  if (tila.opastus[TERVEHDYS_LIPPU]) return true;
  if (!tila.opastus.tervetuloa) return false;
  // Vanha ruutu nahty: uusi tulee kerran 2. joulukuuta tai sen jalkeen.
  return joulukuunPaiva() < 2;
}

function naytaOpastus() {
  var ikkuna = document.getElementById('opastus');
  if (!ikkuna || opastusNahty()) return;
  /* Marraskuussa toinen rivi kertoo milloin aloitetaan — sama ehto kuin
     kuvan alla olevalla rivillä (A5), luettuna samasta funktiosta. */
  var rivi = document.getElementById('opastusRivi');
  if (rivi && mikaanEiAuennut()) {
    rivi.textContent = 'Ensimmäinen valo syttyy 1. joulukuuta.';
  }
  lisaaTervehdysNappi();
  merkitseOpastus('tervetuloa');
  merkitseOpastus(TERVEHDYS_LIPPU);
  if (ikkuna.showModal) ikkuna.showModal();
  else ikkuna.setAttribute('open', '');
  // Taustan napautus sulkee, kuten valikossa.
  ikkuna.addEventListener('click', function (e) {
    if (e.target === ikkuna) ikkuna.close();
  });
}

/* ---------------------------------------------------------- käynnistys */
/* ⚠️ MARRASKUUSSA MIKÄÄN EI AUKEA, JA SE ON SANOTTAVA (testipalaute 3, A5).
   Linkki voi levitä jo ennen 1. joulukuuta, ja silloin vanhempi napautti
   «Missä tämän päivän luukku on?» eikä mitään tapahtunut. Ehto luetaan
   SAMASTA funktiosta kuin luukkujen aukeaminen, joten se ei voi ajautua
   erilleen — ja kehittäjätilassa luukut ovat auki, joten rivi ei näy. */
function mikaanEiAuennut() {
  for (var p = 1; p <= 24; p++) if (avautunut(p)) return false;
  return true;
}
var vihjerivi = document.getElementById('vihjerivi');
if (vihjerivi && mikaanEiAuennut()) {
  var odotus = document.createElement('span');
  odotus.className = 'vihjeodotus';
  odotus.textContent = 'Ensimmäinen luukku aukeaa 1. joulukuuta.';
  vihjerivi.appendChild(odotus);
}
kytkeValikko();
piirraLauta();
laske('avaus');
// ⚠️ EI ITSETESTISSÄ: modaali-ikkuna peittäisi läpikävelyn. Opastus
//    mitataan omalla väitteellään (`koeAjo`, kohta 5c).
if (!KOE) naytaOpastus();
/* ⚠️ P68: ESTETTY TOISTO SIMULOIDAAN, KOSKA IPHONEA EI OLE.
   Vika nakyy vain iOS Safarissa, eika kavelija voi soittaa mitaan —
   mutta ESTO voidaan tuottaa: sijaistetaan `play()` torjumaan
   `NotAllowedError`illa, kuten iOS tekee ilman kayttajan eletta.
   ⚠️ KAYTETAAN OIKEITA TIEDOSTONIMIA (`luukku-01-a`), ei keksittyja:
   puuttuva tiedosto antaisi `error`-tapahtuman, ja silloin mitattaisiin
   P36:n hiljaisuutta eika P68:n estoa. iPhonella tiedosto ON olemassa,
   ja juuri se tekee viasta nakymattoman.
   ⛔ Tama EI korvaa kohdan 3 laitetestia: se todistaa varaverkon, ei
   sita etta yksi pysyva Audio-olio avautuu oikealla iPhonella. */
/* ⚠️ LAPIKAVELYN AJAKSI TOISTO ON «PUUTTUVA TIEDOSTO», EI «ESTETTY».
   📐 Mitattu 6.12.2026: paaton Chrome heittaa `play()`sta SYNKRONISESTI
   `NotAllowedError`in (ei kayttajan eletta), ja kun `soita()` oppi
   tunnistamaan sen (P68), koko lapikavely ajoi estetyssa tilassa: teksti
   tuli nakyviin, ja luukun 2 tehtava nousi 402 px alemmas. Vaite oli
   oikea ja varaverkko oli oikea — ne vain mittasivat eri tilannetta.
   Lapikavely mittaa aanitilan asettelun SILLOIN KUN AANI TOIMII, ja
   paattomassa selaimessa aani ei soi koskaan. Siksi toisto sijaistetaan
   torjumaan `NotSupportedError`illa: se on P36:n hiljaisuus, eli tasan se
   kaytos joka lapikavelylla oli ennen P68:aa.
   ⛔ Ala sijaista tata ratkeavaksi lupaukseksi: silloin raita ei paaty
   koskaan, eika tarina etene lainkaan. */
function koeAaniHiljaiseksi() {
  if (!window.HTMLMediaElement) return function () {};
  var alkup = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () {
    var e = new Error('koe: aanta ei ole');
    e.name = 'NotSupportedError';
    return Promise.reject(e);
  };
  return function () { HTMLMediaElement.prototype.play = alkup; };
}

var koeP68 = { ajettu: false, estetty: null };

/* ⚠️ LAPIKAVELY ODOTTAA, KUNNES NAMA OVAT OHI JA TILA ON SIIVOTTU.
   📐 Mitattu 6.12.2026 kahdesti: estetty tila tuo tekstin nakyviin, ja jos
   se osuu kavelyyn, luukun 2 tehtava nousee 402 px alemmas ja vaite kaatuu
   aivan muusta kuin siita mita mitattiin. Ensin tama ajettiin kavelya
   ennen synkronisesti; kun kestomittaus teki siita asynkronisen, sama vika
   palasi. Siksi kavely kaynnistyy VASTA takaisinkutsusta. */
function koeP68Aja(jatka) {
  if (!window.NorsuAani || !window.HTMLMediaElement) { jatka(); return; }
  koeP70(function () { koeP68Esto(function () { koeP142(jatka); }); });
}

/* ---------------------------------------------------------------- P70
   ⚠️ KILPAILU AJETAAN MOLEMPIIN SUUNTIIN OIKEALLA LUUKULLA. Marko 7.12.:
   «luukun alkutarinaa ei kuule». Vika oli siina, kumpi HEAD-tarkistus
   valmistui ensin, joten vartija ei voi luottaa yhteen jarjestykseen:
   `onko` sijaistetaan niin, etta kummallakin ajolla voittaja on eri —
   ja tulos on silti sama.
   ⚠️ `play` sijaistetaan lupaukseksi joka EI ratkea: silloin «kaynnissa
   oleva raita» pysyy paikallaan ja `nimi()` kertoo kumpi voitti.
   ⛔ Ei omaa jaljitelmaa kutsujarjestyksesta: tama avaa OIKEAN luukun ja
   antaa tehtavan kutsua `soitaOhje`a itse. */
var koeP70tulos = [];
function koeP70(jatka) {
  if (!window.NorsuAani || typeof apuvalineet !== 'function') { jatka(); return; }
  var apu = apuvalineet();
  var alkupOnko = NorsuAani.onko;
  var alkupPlay = HTMLMediaElement.prototype.play;
  var aaniOli = tila.aani;

  /* ⚠️ MITA TAMA MITTAA, JA MITA EI.
     Mittaa: kun kertojalla on varaus, ohjeaani jaa jonoon eika aloita
     omaa raitaansa — kumpi tahansa olemassaolotarkistus valmistuu ensin.
     Ei mittaa: luukun avaamista napauttamalla. Yritin sita ensin, ja
     mittaus oli punainen vaarasta syysta: suoraan kutsuttu
     `avaaLuukku(6)` jattaa tarinapalan `virta()`n ulkopuolelle
     (`NYK:osat=0`), joten kertoja ei lahde liikkeelle lainkaan — ja
     kavelyn oma aanitilan mittaus tehdaan kesken luukun aanikytkimella,
     ei luukun avautuessa. P70:n oma testi (tyhja localStorage, luukut 6
     ja 7, hidas verkko) on siksi yha LAITTEELLA tehtava.
     ⚠️ Jarjestys luetaan `play`ista: `jono()` kutsuu moduulin SISAISTA
     soittoa, joten vietyyn nimeen pantu kaare ei nae kertojan raitaa. */
  function aja(paiva, ohjeEnsin, valmis) {
    var nro2 = paiva < 10 ? '0' + paiva : '' + paiva;
    var jarjestys = [];
    HTMLMediaElement.prototype.play = function () {
      var osat = String(this.src || '').split('/');
      jarjestys.push(osat[osat.length - 1].replace(/\.[a-z0-9]+$/i, ''));
      return new Promise(function () {});
    };
    NorsuAani.onko = function (n) {
      var ohje = n.indexOf('tehtava-') === 0;
      return new Promise(function (r) {
        setTimeout(function () { r(true); }, (ohje === ohjeEnsin) ? 0 : 60);
      });
    };
    kertojaKatkaise(true);
    tila.aani = true;
    /* Luukun avautuminen OIKEILLA funktioilla: `kysyAani` ottaa varauksen
       ja `kertojaVaraus` pitaa sen kertojan soiton ajan. ⚠️ Kertojan
       soitto kirjataan ENNEN `kysyAani`ta, jotta se ehtii ottaa oman
       varauksensa samalla kierroksella kuin `kysyAani` paastaa omansa —
       tuotannossa saman tekee `soitaNykyinen` `kysyAani`n sisalla, mutta
       se tarvitsee tarinapalan `virta()`ssa. */
    NorsuAani.onko('luukku-' + nro2 + '-a').then(function () {
      kertojaVaraus(NorsuAani.soita('luukku-' + nro2 + '-a'));
    });
    kysyAani(paiva);
    apu.soitaOhje('tehtava-' + nro2 + '-1');
    setTimeout(function () {
      koeP70tulos.push({ nro: nro2, ohjeEnsin: ohjeEnsin,
                         kertoja: jarjestys.indexOf('luukku-' + nro2 + '-a'),
                         ohjeKohta: jarjestys.indexOf('tehtava-' + nro2 + '-1'),
                         jarjestys: jarjestys });
      kertojaKatkaise(true);
      valmis();
    }, 260);
  }
  /* ⚠️ KOLMAS AJO ON ERI VAITE. Kahdessa ensimmaisessa varauksen pitaa
     `kysyAani`, joten ne eivat nae sita jos `kertojaVaraus` lakkaa
     laskemasta. Tassa kertoja on AINOA varaaja — niin kuin silloin kun
     lapsi napauttaa kesken kertojan — ja ohjeen pitaa jaada jonoon
     kokonaan, ei soida perassa. */
  function ajaKesken(valmis) {
    var jarjestys = [];
    HTMLMediaElement.prototype.play = function () {
      var osat = String(this.src || '').split('/');
      jarjestys.push(osat[osat.length - 1].replace(/\.[a-z0-9]+$/i, ''));
      return new Promise(function () {});
    };
    NorsuAani.onko = function () { return Promise.resolve(true); };
    kertojaKatkaise(true);
    tila.aani = true;
    kertojaVaraus(NorsuAani.soita('luukku-06-b'));
    setTimeout(function () {
      apu.soitaOhje('tehtava-06-2');
      setTimeout(function () {
        koeP70tulos.push({ nro: 'kesken', ohjeEnsin: false,
                           kertoja: jarjestys.indexOf('luukku-06-b'),
                           ohjeKohta: jarjestys.indexOf('tehtava-06-2'),
                           jarjestys: jarjestys });
        kertojaKatkaise(true);
        valmis();
      }, 160);
    }, 40);
  }
  /* ⚠️ NELJAS AJO: lapsen napautus nollaa kirjanpidon (P71). Ilman sita
     `lapsiSoitto`n `kertojaVapaa(true)` olisi vaite ilman vartijaa —
     varaus jaisi voimaan ja JOKAINEN myohempi ohje jaisi jonoon ikuisesti.
     Oire olisi tasan P70:n oire, mutta vasta tervehdyksen jalkeen. */
  function ajaLapsi(valmis) {
    var jarjestys = [];
    HTMLMediaElement.prototype.play = function () {
      var osat = String(this.src || '').split('/');
      jarjestys.push(osat[osat.length - 1].replace(/\.[a-z0-9]+$/i, ''));
      return new Promise(function () {});
    };
    NorsuAani.onko = function () { return Promise.resolve(true); };
    kertojaKatkaise(true);
    tila.aani = true;
    kertojaVaraus(NorsuAani.soita('luukku-06-a'));
    /* ⚠️ TOINEN VARAUS LUPAUKSELLA JOKA EI RATKEA. Ilman tata kertojan
       pito riippuu mediasta: paattomassa Chromessa raita paattyy heti
       virheeseen, varaus vapautuu ja ohje soi — eli mittaus mittasi
       median ajoitusta eika jonoa. Lupaus on `kertojaVaraus`in oma
       rajapinta, joten tama on kertojan pito eika jaljitelma siita. */
    kertojaVaraus(new Promise(function () {}));
    apu.soitaOhje('tehtava-06-1');
    setTimeout(function () {
      lapsiSoitto(function () { return NorsuAani.soita('tervehdys'); });
      apu.soitaOhje('tehtava-06-2');
      setTimeout(function () {
        koeP70tulos.push({ nro: 'lapsi', ohjeEnsin: false,
                           kertoja: jarjestys.indexOf('luukku-06-a'),
                           ohjeKohta: jarjestys.indexOf('tehtava-06-1'),
                           tervehdys: jarjestys.indexOf('tervehdys'),
                           uusiOhje: jarjestys.indexOf('tehtava-06-2'),
                           jarjestys: jarjestys });
        kertojaKatkaise(true);
        valmis();
      }, 160);
    }, 60);
  }
  aja(6, true, function () {
    aja(7, false, function () {
      ajaKesken(function () {
      ajaLapsi(function () {
      NorsuAani.onko = alkupOnko;
      HTMLMediaElement.prototype.play = alkupPlay;
      tila.aani = aaniOli;
      kertojaKatkaise(true);
      jatka();
      });
      });
    });
  });
}

function koeP68Esto(jatka) {
  var alkupPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () {
    var e = new Error('simuloitu esto');
    e.name = 'NotAllowedError';
    return Promise.reject(e);
  };
  NorsuAani.jono(['luukku-01-a', 'luukku-01-b'], 0).then(function () {
    koeP68.estetty = NorsuAani.estetty();
    HTMLMediaElement.prototype.play = alkupPlay;
    /* Yksi pysyva olio: kaksi perakkaista soittoa kayttavat samaa
       elementtia. Mitataan DOMin ulkopuolisten Audio-olioiden sijaan
       siita, etta `kohta()` viittaa samaan olioon kuin edellinen. */
    NorsuAani.katkaise();
    koeP68.ajettu = true;
    jatka();
  });
}

/* ---------------------------------------------------------------- P142
   ⚠️ KUVANVAIHTO AJETAAN OIKEALLA REITILLÄ: `lisaaTarina` → `soitaPala` →
   `jono` → `soita` → soittimen ilmoitus → `kuvanvaihtoVahti`. Päätön
   selain ei pura m4a:ta, joten `play` sijaistetaan lupaukseksi joka ei
   ratkea (raita pysyy «soimassa»), ja soittimen kohta luetaan sijaistetusta
   `currentTime`sta. `timeupdate` lähetetään soittimelle itselleen, joten
   ilmoitus kulkee saman kuuntelijan kautta kuin oikealla äänellä.
   Kuusi tilannetta: kuuntelu vaihtohetken läpi (myös tauko ja kelaus
   taaksepäin) · raita katkeaa ennen vaihtohetkeä · rikkinäinen tiedosto ·
   ääni pois kesken · kelaus vaihtohetken ohi · lukija ilman ääntä.
   ⛔ Ei omaa jäljitelmää vahdista: jos rekisteröinti (`NorsuAani.katso`)
   tai `lisaaTarina`n kytkentä puuttuu, tämän on kaaduttava. */
var koeP142tulos = { ajettu: false };
function koeP142(jatka) {
  var t = koeP142tulos;
  var lv = null;
  ((window.TARINA && window.TARINA.luukut) || []).forEach(function (l) {
    if (!lv && l.kuvanvaihto) lv = l;
  });
  if (!lv || !window.NorsuAani || !window.HTMLMediaElement) { jatka(); return; }
  var v = lv.kuvanvaihto;
  var ensin = 'kuvat/' + lv.kuvaJalkeen, toinen = 'kuvat/' + v.kuva;
  t.ensin = ensin; t.toinen = toinen;
  var vaihtoHtml = null;
  lv.osat.filter(function (o) { return o.laji === 'tarina'; }).forEach(function (o, i) {
    if (NorsuAani.palanAanet(lv.paiva, i, null).indexOf(v.aani) >= 0) vaihtoHtml = o.html;
  });
  t.osa = !!vaihtoHtml;
  if (!vaihtoHtml) { jatka(); return; }

  var alkupPlay = HTMLMediaElement.prototype.play;
  var alkupOnko = NorsuAani.onko;
  var aaniOli = tila.aani;
  var haku = par.get;
  var soitin = null, aika = 0;
  HTMLMediaElement.prototype.play = function () {
    if (!soitin) {
      soitin = this;
      Object.defineProperty(soitin, 'currentTime', { configurable: true,
        get: function () { return aika; }, set: function (x) { aika = x; } });
      Object.defineProperty(soitin, 'duration', { configurable: true,
        get: function () { return v.sekunti * 3; } });
    }
    return new Promise(function () {});
  };
  NorsuAani.onko = function () { return Promise.resolve(true); };

  function src() {
    var k = document.getElementById('paivakuva');
    return k ? k.getAttribute('src') : null;
  }
  /* Ruututilassa lapsi katsoo jatko-osion kuvaa, ei alku-osion
     päiväkuvaa: häivytys mitataan siitä kuvasta, joka on näkyvissä. */
  function nakyva() {
    return (ruudut && sisus.querySelector('.jatkokuva'))
      || document.getElementById('paivakuva');
  }
  function jatkoSrc() {
    var k = sisus.querySelector('.jatkokuva');
    return k ? k.getAttribute('src') : null;
  }
  function kohdassa(s) {
    aika = s;
    if (soitin) soitin.dispatchEvent(new Event('timeupdate'));
  }
  /* Luukku auki tehtävän jälkeiseen tilaan: päiväkuvana ensimmäinen
     jälkeen-kuva (kuten `naytaJalkeen` jättää sen), ja sitten vaihdon osa
     ruudulle oikealla funktiolla. */
  function avaa(kuuntele, valmis) {
    kertojaKatkaise(true);
    tila.aani = false;      // `kysyAani` ei saa aloittaa omaa raitaansa
    par.get = function (k) { return k === 'kaikki' ? '1' : haku.call(par, k); };
    avaaLuukku(lv.paiva);
    par.get = haku;
    var kuva = document.getElementById('paivakuva');
    var kaynyt = false;
    function osa() {
      if (kaynyt) return;
      kaynyt = true;
      if (kuuntele) { tila.aani = true; aaniKaytossa = true; }
      /* Ruututilassa lapsi painoi tehtävän «Jatka»: jatko-osio tulee
         näkyviin, ja sen ääni alkaa heti (P72 kohta 4). */
      if (ruudut) ruudut.lapsiPainoi = true;
      lisaaTarina(vaihtoHtml);
      setTimeout(valmis, 40);   // `jono` → `soita` ovat mikrotaskeja
    }
    if (!kuva) { osa(); return; }
    kuva.addEventListener('load', osa, { once: true });
    kuva.addEventListener('error', osa, { once: true });
    kuva.src = ensin;
    setTimeout(osa, 1500);
  }

  // 1 · kuuntelu vaihtohetken läpi
  function kuuntelu(seuraava) {
    avaa(true, function () {
      t.nimi = NorsuAani.nimi();
      t.soitin = !!soitin;
      t.ruudut = !!ruudut;
      kohdassa(1);
      t.alussa = src();
      t.jatkoAlussa = jatkoSrc();
      NorsuAani.tauko();
      t.tauolla = src();
      NorsuAani.jatka();
      kohdassa(v.sekunti - 0.3);
      t.ennen = src();
      var kuva = nakyva();
      var alla = kuva && kuva.nextElementSibling;
      var allaEnnen = alla ? alla.getBoundingClientRect().top : NaN;
      kohdassa(v.sekunti + 0.05);
      t.jalkeen = src();
      t.jatkoJalkeen = jatkoSrc();
      var paalle = kuva && kuva.nextElementSibling;
      if (paalle && paalle.classList.contains('kuvanvaihto')) {
        t.paalle = paalle.getAttribute('src');
        t.kesto = getComputedStyle(paalle).transitionDuration;
        var a = kuva.getBoundingClientRect(), b = paalle.getBoundingClientRect();
        t.ero = Math.max(Math.abs(a.left - b.left), Math.abs(a.top - b.top),
                         Math.abs(a.width - b.width), Math.abs(a.height - b.height));
        t.siirtyma = alla ? Math.abs(alla.getBoundingClientRect().top - allaEnnen) : NaN;
      }
      kohdassa(3);
      t.takaisin = src();
      setTimeout(function () {
        /* Kesken häivytyksen: kopio on yhä paikallaan ja häipymässä. */
        t.haipyy = !!paalle && paalle.isConnected
          && paalle.classList.contains('kuvanvaihto--pois');
      }, 300);
      setTimeout(function () {
        t.lopussa = src();
        t.paalleJai = !!sisus.querySelector('.kuvanvaihto');
        t.ladattu = !!kuva && kuva.complete && kuva.naturalWidth > 0;
        seuraava();
      }, KUVANVAIHTO_HAIVYTYS + 700);
    });
  }
  // 2 · raita katkeaa ennen vaihtohetkeä, ääni yhä päällä
  function katkeaa(seuraava) {
    avaa(true, function () {
      kohdassa(5);
      t.katkeaaEnnen = src();
      kertojaKatkaise(false);
      t.katkeaa = src();
      seuraava();
    });
  }
  /* 2b · rikkinäinen tiedosto: soitin päättää raidan ilmoittamatta
     (`error` → `paata`), joten vaihdon on tultava osan lupauksesta. */
  function rikki(seuraava) {
    avaa(true, function () {
      kohdassa(5);
      t.rikkiEnnen = src();
      if (soitin) soitin.dispatchEvent(new Event('error'));
      setTimeout(function () {
        t.rikki = src();
        seuraava();
      }, 30);
    });
  }
  // 3 · lapsi sammuttaa äänen kesken (sama järjestys kuin Ääni-napissa)
  function aaniPois(seuraava) {
    avaa(true, function () {
      kohdassa(5);
      tila.aani = false;
      kertojaKatkaise(true);
      t.aaniPois = src();
      seuraava();
    });
  }
  // 4 · kelaus vaihtohetken ohi
  function kelaus(seuraava) {
    avaa(true, function () {
      kohdassa(2);
      if (soitin) soitin.dispatchEvent(new Event('loadedmetadata'));
      t.kelausEnnen = src();
      NorsuAani.kelaa((v.sekunti + 1) / (v.sekunti * 3));
      t.kelaus = src();
      seuraava();
    });
  }
  // 5 · lukija: ääni pois, osa tulee ruudulle
  function lukija(seuraava) {
    avaa(false, function () {
      t.lukija = src();
      t.jatkoLukija = jatkoSrc();
      seuraava();
    });
  }
  kuuntelu(function () {
    katkeaa(function () {
      rikki(function () {
      aaniPois(function () {
        kelaus(function () {
          lukija(function () {
            HTMLMediaElement.prototype.play = alkupPlay;
            NorsuAani.onko = alkupOnko;
            if (soitin) { delete soitin.currentTime; delete soitin.duration; }
            tila.aani = aaniOli;
            kertojaKatkaise(true);
            NorsuAani.nollaaKelaus();
            t.ajettu = true;
            jatka();
          });
        });
      });
      });
    });
  });
}

if (par.get('koe') === '1') {
  /* ⚠️ SIMULAATIO ENSIN, LAPIKAVELY VASTA 60 ms:N PAASTA. P68:n
     simulaatio mutatoi aanimoduulin tilan (jono kay, soitinrivi
     nakyy), ja lapikavely MITTAA samaa tilaa: koeAjon sisalta
     ajettuna se nosti luukun 2 tehtavan 402 px alemmas ja kaatoi
     oman vaitteensa. `katkaise()` siivoaa, ja torjunta ratkeaa
     mikrotaskina — eli kauan ennen kuin lapikavely alkaa. */
  // Kuvien lataus ei saa estää itsetestiä.
  koeP68Aja(function () { setTimeout(koeAjo, 60); });
}
if (par.get('kirjoituskoe') === '1') {
  setTimeout(kirjoitusKoe, 60);
}
if (par.get('avaa')) {
  var p = parseInt(par.get('avaa'), 10);
  setTimeout(function () { avaaLuukku(p); }, 30);
}

/* Soitin piirtyy aina kun ääni etenee tai tila muuttuu. Yksi
   rekisteröinti koko sivun ajaksi — soitinrivi luodaan jokaiselle
   luukulle uudestaan, mutta `paivitaSoitin` etsii sen joka kerta. */
NorsuAani.katso(paivitaSoitin);
/* P142: kuvanvaihto seuraa samaa ilmoitusta (kohta, tauko, kelaus, loppu). */
NorsuAani.katso(kuvanvaihtoVahti);
/* ⚠️ SOITIN AVATAAN ENSIMMAISESTA NAPAUTUKSESTA (P68 kohta 1). iOS Safari
   sallii `play()`:n vain oliolle, joka on kerran avattu kayttajan eleesta,
   ja ensimmainen napautus on varmin hetki: se tapahtuu ennen «Aloita»a,
   luukun avausta ja Aani-kytkinta — siis ennen jokaista reittia, jonka
   P68 nimeaa. ⛔ Ala siirra tata nappikohtaiseksi: yksi unohtunut nappi
   on yksi reitti, jolla tarina hyppaa taas loppuun.
   `once` ja `capture`: yksi kerta, ja ennen kuin mikaan muu kasittelija
   ehtii estaa tapahtuman leviamisen. */
document.addEventListener('pointerdown', function () { NorsuAani.avaa(); },
                          { once: true, capture: true });
document.addEventListener('click', function () { NorsuAani.avaa(); },
                          { once: true, capture: true });

window.JOULU = {               // testiajuria varten, ei sivun omaa käyttöä
  avaa: avaaLuukku, tila: tila, vaihe: vaihe,
  korvaa: korvaaPaikkamerkit, avautunut: avautunut,
  osuus: soitinOsuus, kello: kello, osionToisto: osionToisto
};

})();
