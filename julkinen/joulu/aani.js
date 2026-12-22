/* Kertojan äänet (P11, P36, P38).

   ⚠️ PUUTTUVA TIEDOSTO ON HILJAISUUS, EI VIRHE. Äänitykset tulevat luukku
   kerrallaan, ja kalenterin on toimittava joka päivä riippumatta siitä
   onko sen päivän ääntä olemassa. Siksi jokainen polku tästä päättyy
   `valmis()`iin: estetty toisto, puuttuva tiedosto ja rikkinäinen tiedosto
   näyttävät kutsujalle samalta kuin loppuun soitettu raita.

   ⚠️ YKSI RAITA KERRALLAAN. Lapsi voi napauttaa eteenpäin kesken lauseen,
   ja kaksi päällekkäistä kertojaa on pahempi kuin ei kertojaa lainkaan.

   Marko 1.12.2026: «Pidä toteutus yksinkertaisena.» Tässä ei ole
   äänenvoimakkuutta, häivytyksiä eikä jonoa — vain soita, lopeta ja
   soita peräkkäin. */
var NorsuAani = (function () {
  'use strict';

  var KANSIO = 'aanet/';
  var PAATE = '.m4a';
  /* ⚠️ YKSI PYSYVA AUDIO-OLIO KOKO KALENTERILLE (P68 kohta 1, Marko
     6.12.2026). Tassa luotiin ennen `new Audio()` jokaiselle raidalle, ja
     se on iOS Safarissa kohtalokasta: selain sallii `play()`:n vain
     oliolle, joka on kerran avattu KAYTTAJAN NAPAUTUKSESTA. Ajastimesta
     kaynnistyva raita sai siis uuden, avaamattoman olion ja hylattiin.
     📐 Markon iPhone 6.12.: lapsi vastaa «3», ja ruutu hyppaa suoraan
     loppunakymaan — b-osa (1 min 16 s) ja koukku eivat soi lainkaan.
     ⛔ Ala palauta `new Audio()`ta `soita()`an. */
  var HILJAISUUS = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEA'
                 + 'ESsAABErAAABAAgAZGF0YQAAAAA=';
  var metaValmis = false;
  var soitin = null;   // se yksi olio
  var avattu = false;  // onko se avattu napautuksella
  var kaynnissa = null; // { nimi, valmis, ohi } tai null
  /* ⚠️ ESTETTY TOISTO EI OLE PUUTTUVA TIEDOSTO (P68 kohta 2). P36 sanoo
     etta puuttuva tiedosto on hiljaisuus — ja juuri se periaate teki
     estetysta toistosta nakymattoman. Nama kaksi on nyt eroteltu: estetty
     jattaa nimensa tahan, ja jono PYSAHTYY. */
  var estettyNimi = null;
  /* ⚠️ LOPPUUN KUUNNELTU RAITA EI KATOA SOITTIMESTA (Marko 7.12.2026:
     «Eihan sita edes tarvita. Eiko se voi menna oletuksena alkuun sitten
     kun se osa tarinasta on kuunneltu?»). `paata(true)` nollaa `nyt`in,
     joten `kohta()` palautti nullin ja soitin piiloutui heti kun osa
     loppui — eli lapselta katosi se nappi, josta osan saisi uudelleen.
     Siksi P76 kohta 2:lla oli oma «Kuuntele uudelleen» -pillerinsa.
     Nyt loppuminen jattaa nimensa tahan, ja soitin jaa nakyviin ALUSSA.
     ⛔ Ala nollaa tata `tauko()`ssa: tauko ei ole loppuminen. */
  var valmisNimi = null;
  var nyt = null;      // soiva Audio tai null
  var tiedot = {};     // nimi -> onko tiedosto olemassa (välimuisti)
  var tauolla = false; // onko `nyt` pysäytetty (eikä lopetettu)
  var kelauksia = 0;   // montako kertaa tätä luukkua on kelattu
  var katsojat = [];   // UI:t jotka haluavat tietää tilan muuttuneen

  /* ⚠️ TAUKO JA LOPETUS OVAT ERI ASIA, JA SE ON KOKO LISÄYKSEN YDIN
     (Marko 3.12.2026). Tässä luki aiemmin yksi `seis()`, joka kutsui
     `pause()`a ja heitti soittimen heti pois (`nyt = null`) — eli kohta
     katosi, ja napin painaminen uudelleen aloitti osan alusta.

     📐 Mitattu 3.12.2026 äänitiedostoista: luukun 1 ensimmäinen osa on
     2 min 59 s. Keskeytys kohdassa 2.30 maksoi siis kolme minuuttia.

     `tauko()` säilyttää soittimen, `seis()` hävittää sen. Molempia
     tarvitaan: jonon katkaisu on yhä lopetus. */

  function osoite(nimi) { return KANSIO + nimi + PAATE; }

  /* Luo sen yhden olion ja kiinnittaa kuuntelijat KERRAN. Kuuntelijat
     eivat saa olla raitakohtaisia: sama olio soittaa kaikki raidat, ja
     uusi kuuntelija joka raidalle kertyisi muistiin ja ilmoittaisi
     moninkertaisesti. */
  function luoSoitin() {
    if (soitin) return soitin;
    try { soitin = new Audio(); } catch (e) { return null; }
    soitin.preload = 'auto';
    soitin.addEventListener('ended', function () { paata(true); });
    soitin.addEventListener('error', function () { paata(false); });
    soitin.addEventListener('timeupdate', ilmoita);
    soitin.addEventListener('loadedmetadata', function () {
      metaValmis = true;
      ilmoita();
    });
    soitin.addEventListener('play', ilmoita);
    soitin.addEventListener('pause', ilmoita);
    return soitin;
  }

  /* ⚠️ KUTSU TAMA NAPAUTUKSESTA, ALA MISTAAN MUUALTA (P68 kohta 1).
     Avaus on iOS:lla sidottu kayttajan eleeseen: `play()` kutsutaan
     hiljaisella raidalla sen ELEEN SISALLA, ja sen jalkeen sama olio saa
     soittaa ilman elettä. Kalenteri kutsuu tata «Aloita»-napista, luukun
     avauksesta ja Aani-kytkimesta.
     ⛔ Ala kutsu tata ajastimesta tai lupauksen `then`ista: silloin ele on
     jo ohi, eika avaus tee mitaan. */
  function avaa() {
    if (avattu) return;
    var a = luoSoitin();
    if (!a) return;
    avattu = true;
    if (kaynnissa) return;           // oikea raita jo soimassa: se avaa itse
    try {
      a.src = HILJAISUUS;
      var p = a.play();
      if (p && p.then) {
        p.then(function () { try { a.pause(); } catch (e) {} })
         .catch(function () {});
      }
    } catch (e) {}
  }

  /* Paattaa kaynnissa olevan raidan ja tayttaa sen lupauksen.
     ⚠️ TUNNISTE (`kaynnissa`) ON PAKKO, KOSKA OLIO ON YKSI. Vanhentunut
     `ended` tai `error` ei saa tayttaa SEURAAVAN raidan lupausta — kun
     jokaisella raidalla oli oma olionsa, se ei ollut mahdollista. */
  function paata(loppuun) {
    var oma = kaynnissa;
    if (!oma || oma.ohi) return;
    oma.ohi = true;
    kaynnissa = null;
    nyt = null;
    if (loppuun === true) {
      valmisNimi = oma.nimi;
      /* Kelaus alkuun, jotta `play()` aloittaa alusta eika jaa loppuun. */
      if (soitin) { try { soitin.currentTime = 0; } catch (e) {} }
    }
    oma.valmis(loppuun === true);
  }

  function estetty() { return estettyNimi; }

  /* Mika raita on juuri nyt kaynnissa. ⚠️ Olemassa P70:n vartijaa varten:
     ilman tata «kumpi alkoi ensin» ei ole mitattavissa ulkopuolelta. */
  function nimi() { return kaynnissa ? kaynnissa.nimi : null; }

  /* Soittaa uudelleen sen raidan, jonka toisto estettiin. Kutsutaan
     «Kuuntele»-napista, siis napautuksesta — ja juuri siksi tama onnistuu
     silloinkin kun automaattinen yritys epaonnistui. */
  function uudelleen() {
    var nimi = estettyNimi;
    if (!nimi) return Promise.resolve(false);
    avattu = true;
    return soita(nimi);
  }

  /* Onko äänitiedosto olemassa? Vastaus välimuistitetaan, koska nappi
     kysyy sitä joka kerta kun luukku avataan.

     ⚠️ `HEAD` eikä `new Audio(...)`: Audio-olion virhe tulee vasta kun
     selain on yrittänyt ladata, ja osa selaimista ei kerro siitä lainkaan
     ennen `play()`ta. Silloin nappi ehtisi näkyä ja kadota. */
  function onko(nimi) {
    if (nimi in tiedot) return Promise.resolve(tiedot[nimi]);
    return fetch(osoite(nimi), { method: 'HEAD' })
      .then(function (r) { tiedot[nimi] = !!r.ok; return tiedot[nimi]; })
      .catch(function () { tiedot[nimi] = false; return false; });
  }

  /* ⚠️ `seis()` MYOS TAYTTAA KESKEN JAANEEN LUPAUKSEN. Kun jokaisella
     raidalla oli oma oliona, keskeytetty lupaus sai jaada ikuisesti
     auki — se ei haitannut, koska vanhan olion `ended` ei enaa tullut.
     Yhdella oliolla se EI KAY: seuraavan raidan `ended` tayttaisi
     edellisen lupauksen, ja jono etenisi kaksi askelta kerralla. */
  function seis() {
    paata(false);
    if (soitin) { try { soitin.pause(); } catch (e) {} }
    nyt = null;
    tauolla = false;
    ilmoita();
  }

  function soiko() { return !!nyt; }

  /* Tauko ja jatko. Kumpikin on turvallinen myös silloin kun mitään ei
     soi — nappi voi olla ruudulla ennen kuin raita on latautunut. */
  function tauko() {
    if (!nyt || tauolla) return;
    try { nyt.pause(); } catch (e) {}
    tauolla = true;
    ilmoita();
  }

  function jatka() {
    if (!nyt || !tauolla) return;
    tauolla = false;
    try {
      var p = nyt.play();
      if (p && p.catch) p.catch(function () {});
    } catch (e) {}
    ilmoita();
  }

  function onkoTauolla() { return tauolla; }

  /* Missä kohtaa nykyistä raitaa ollaan? `null` kun mitään ei ole
     ladattu. ⚠️ `kesto` voi olla NaN tai Infinity ennen kuin selain on
     lukenut metatiedot — kutsuja saa sen sellaisenaan eikä nollana,
     koska «ei vielä tiedossa» ja «nollan mittainen» eivät ole sama. */
  function kohta() {
    /* ⚠️ KOLME TILAA, EI KAHTA: soi · loppuun kuunneltu · ei mitaan.
       Ennen 7.12.2026 kaksi viimeista nayttivat kutsujalle samalta
       (`null`), ja juuri siita soittimen katoaminen seurasi. `sijainti: 0`
       on tosi: `paata` kelasi raidan alkuun. Kestoa EI vaiteta — se on
       taman raidan kesto eika osan, ja osa voi olla monta raitaa
       (luukku 2 b: kirje + taytteet + vastaus). */
    if (!nyt) {
      if (!valmisNimi) return null;
      return { sijainti: 0, kesto: NaN, tauolla: false,
               valmis: true, nimi: valmisNimi };
    }
    /* ⚠️ KESTO VASTA KUN SE ON TAMAN RAIDAN KESTO. Olio on nyt pysyva
       (P68 kohta 1), joten `src`:n vaihtumisen JALKEEN mutta ennen
       `loadedmetadata`a `duration` on yha EDELLISEN raidan kesto —
       selain aloittaa latauksen vasta omassa tehtavassaan. Yhdessa
       6.12.2026 lisatyn «ilmoita heti» -rivin kanssa se nayttaisi
       palkissa vaaran pituuden ja hyppaavan tayton.
       🔴 TATA EI OLE MITATTU, JA SE YRITETTIIN. 6.12.2026 rakensin
       vartijan: avausnayte venytettiin 0,1 s:n WAViksi (jonka paaton
       Chrome purkaa), jotta «edellinen kesto» olisi olemassa. Mutaatio
       EI LAUENNUT, eli vaite oli tyhja — kaksi syyta, eika niita voi
       erottaa paattomassa selaimessa: `avaa()` ei aseta `nyt`ia, joten
       avausnaytteen kestoa ei nae julkisesta rajapinnasta lainkaan, ja
       luukkujen m4a:ta Chrome ei pura, joten `soita()`n kautta ei saa
       yhtaan ladattua raitaa. Vartija poistettiin, koska vihrea valo
       joka ei voi muuttua punaiseksi on pahempi kuin ei vartijaa.
       Saanto on siis luettu HTML-spesifikaatiosta (median lataus on oma
       tehtavansa) eika mitattu. `kesto: NaN` on joka tapauksessa
       turvallinen: kutsuja piirtaa 0 % ja tyhjan ajan. */
    return { sijainti: nyt.currentTime || 0,
             kesto: metaValmis ? nyt.duration : NaN,
             tauolla: tauolla };
  }

  /* Kelaus osuutena (0–1) nykyisestä raidasta.

     ⚠️ KELAUS KIRJATAAN, KOSKA SE MUUTTAA MITTARIN MERKITYSTÄ. `kuultu-NN`
     tarkoittaa «kuunneltu loppuun», ja palkin vetäminen loppuun näyttäisi
     siltä ilman tätä laskuria. Kalenteri nollaa sen luukkua avatessa. */
  function kelaa(osuus) {
    if (!nyt) return false;
    var k = metaValmis ? nyt.duration : NaN;
    if (!k || !isFinite(k)) return false;
    var o = osuus < 0 ? 0 : (osuus > 1 ? 1 : osuus);
    try { nyt.currentTime = o * k; } catch (e) { return false; }
    kelauksia++;
    ilmoita();
    return true;
  }

  function kelattu() { return kelauksia > 0; }
  function nollaaKelaus() { kelauksia = 0; }

  /* Tilan muutoksista kertominen. Yksi lista, ei tapahtumaoliota —
     kuuntelijoita on käytännössä yksi (soitinpalkki). */
  function katso(fn) { if (typeof fn === 'function') katsojat.push(fn); }
  function ilmoita() {
    for (var i = 0; i < katsojat.length; i++) {
      try { katsojat[i](); } catch (e) {}
    }
  }

  /* Soittaa yhden raidan. Lupaus täyttyy kun raita loppuu — tai heti,
     jos sitä ei voitu soittaa. */
  function soita(nimi) {
    seis();
    tauolla = false;
    estettyNimi = null;
    valmisNimi = null;
    var a = luoSoitin();
    if (!a) return Promise.resolve(false);
    return new Promise(function (valmis) {
      /* ⚠️ LUPAUS KERTOO, LOPPUIKO RAITA VAI EI. Kaikki polut tasta
         paattyvat yha `valmis()`iin — puuttuva tiedosto on hiljaisuus,
         ei virhe — mutta kutsuja saa tietaa eron. Ilman sita
         «kuunteli loppuun» ja «tiedostoa ei ollut» nayttaisivat
         kutsujalle samalta, ja mittaus laskisi puuttuvan aanen
         loppuun kuunnelluksi. */
      kaynnissa = { nimi: nimi, valmis: valmis, ohi: false };
      nyt = a;
      metaValmis = false;
      try {
        a.src = osoite(nimi);
        a.currentTime = 0;
      } catch (e) {}
      /* ⚠️ ILMOITA HETI, ALA ODOTA ENSIMMAISTA TAPAHTUMAA. Marko 6.12.2026:
         «6 luukussa aluksi soitinta ei nay». Soitin nakyy kun `kohta()` on
         olemassa, ja se on olemassa heti kun `nyt` on asetettu — mutta
         kukaan ei kertonut siita ennen kuin selain lahetti `play`in,
         `loadedmetadata`n tai ensimmaisen `timeupdate`n. Hitaalla
         yhteydella se on satoja millisekunteja tyhjaa palkkia.
         📐 Tama on vanha kuvio eika P68:n regressio: myos ennen 6.12.
         `soita()` jatti ilmoituksen tapahtumien varaan. */
      ilmoita();
      try {
        var p = a.play();
        if (p && p.catch) p.catch(function (err) {
          /* ⚠️ TASSA ON KOKO P68. `NotAllowedError` tarkoittaa, etta
             SELAIN esti toiston — tiedosto on olemassa ja lapsi odottaa
             sita. Jos tama luetaan puuttuvaksi tiedostoksi, tarina etenee
             nakymattomasti loppuun asti (P36:n hiljaisuus). */
          if (err && err.name === 'NotAllowedError') estettyNimi = nimi;
          paata(false);
          ilmoita();
        });
      } catch (e) {
        /* ⚠️ SAMA KASITTELY SYNKRONISELLE HEITOLLE. Kaikki selaimet eivat
           torju `play()`a luvan kautta: osa heittaa heti. Jos tama haara
           ei tunnista `NotAllowedError`ia, varaverkko jaa pois juuri
           niilta selaimilta — ja oire on sama nakymaton eteneminen. */
        if (e && e.name === 'NotAllowedError') estettyNimi = nimi;
        paata(false);
        ilmoita();
      }
    });
  }

  /* Soittaa nimet peräkkäin, `tauko` millisekuntia väliin.
     Puuttuva nimi ohitetaan hiljaa (P36). Keskeytys katkaisee jonon.

     `tauko` saa olla myös funktio `(nimi, i) => ms`, missä `i` on juuri
     soitetun nimen paikka. ⚠️ Syy on mitattu eikä tyylikysymys: luukun 11
     robottisanoissa väli on 0,1 s mutta viimeisen edellä 0,3 s (P92 kohta
     1), ja yksi luku ei voi olla molempia. `alku` on hiljaisuus ENNEN
     ensimmäistä nimeä — robottisanoista leikattiin alkuhiljaisuus pois,
     ja P69 sanoo että iPhone ja langattomat kuulokkeet syövät silloin
     ensimmäisen tavun. ⛔ Älä poista `alku`a «koska muissa tiedostoissa
     on 0,5 s»: näissä ei ole. */
  function jono(nimet, tauko, alku) {
    var i = 0;
    var oma = {};
    jono.kaynnissa = oma;
    function odota(ms) {
      if (!ms) return Promise.resolve();
      return new Promise(function (r) { setTimeout(r, ms); });
    }
    function seuraava() {
      if (jono.kaynnissa !== oma || i >= nimet.length) return Promise.resolve();
      var nimi = nimet[i++];
      return soita(nimi).then(function () {
        /* ⛔ JONO PYSAHTYY ESTOON (P68 kohta 2). Ilman tata jokainen
           seuraava raita hylataan samoin, ja tarina «soi» loppuun
           sekunnissa ilman etta kukaan kuulee mitaan. */
        if (estettyNimi) return;
        if (jono.kaynnissa !== oma || i >= nimet.length) return;
        var ms = typeof tauko === 'function' ? tauko(nimi, i - 1) : tauko;
        return odota(ms || 0).then(seuraava);
      });
    }
    return odota(alku).then(function () {
      /* ⚠️ Lippu luetaan VASTA alkuhiljaisuuden jälkeen: luukun vaihto
         kesken odotuksen ei saa päästää jonoa alkamaan. */
      if (jono.kaynnissa !== oma) return;
      return seuraava();
    });
  }

  /* ⚠️ `katkaise()` NOLLAA MYOS ESTON. P68 kohta 2 sanoo, etta teksti
     tulee nakyviin «taman luukun ajaksi» — ja luukun vaihtuminen kulkee
     tasta (`avaaLuukku` kutsuu `katkaise()`a). Ilman nollausta estetty
     tila jaisi paalle koko istunnon ajaksi, ja teksti nakyisi myos
     silloin kun aani taas toimii. */
  function katkaise() {
    jono.kaynnissa = null; estettyNimi = null; valmisNimi = null;
    seis();
  }

  /* Luukun tarinapalan äänet.

     Oletus on suoraviivainen: luukun ENSIMMÄINEN tarinapala on `a`,
     toinen `b`, kolmas `c`. Kirjain tulee siis palan järjestysluvusta
     eikä erillisestä kentästä — niin se pysyy itsestään oikeana, kun
     koordinaattori lisää tai poistaa palan.

     ⚠️ Yksi poikkeus, ja se on tarkoituksellinen (P36): luukun 2 toinen
     pala on KOLME ääntä, koska sen keskellä luetaan lapsen omat täytteet.
     Kirje → täytteet → Basson vastaus. Täytteet eivät ole äänitiedoston
     osa, koska ne ovat joka lapsella eri. */
  function palanAanet(paiva, jarjestys, taytteet) {
    var nro = (paiva < 10 ? '0' : '') + paiva;
    var kirjain = 'abcdefgh'.charAt(jarjestys);
    if (paiva === 2 && jarjestys === 1) {
      return ['luukku-' + nro + '-b-kirje']
        .concat(taytteet || ['taytteet/pelkka-pohja'])
        .concat(['luukku-' + nro + '-b']);
    }
    return ['luukku-' + nro + '-' + kirjain];
  }

  /* Luukun 24 lopetus ei ole koukku huomiseen, joten sen tiedosto on
     `luukku-24-loppu` (P146). */
  function koukunAani(paiva) {
    if (paiva === 24) return 'luukku-24-loppu';
    return 'luukku-' + ((paiva < 10 ? '0' : '') + paiva) + '-koukku';
  }

  return {
    osoite: osoite, onko: onko, soita: soita, jono: jono,
    avaa: avaa, estetty: estetty, uudelleen: uudelleen,
    seis: seis, katkaise: katkaise, soiko: soiko,
    tauko: tauko, jatka: jatka, tauolla: onkoTauolla,
    kohta: kohta, kelaa: kelaa, kelattu: kelattu, nimi: nimi,
    valmis: function () { return valmisNimi; },
    nollaaKelaus: nollaaKelaus, katso: katso,
    palanAanet: palanAanet, koukunAani: koukunAani
  };
})();
