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

  function seis() {
    if (!nyt) return;
    try { nyt.pause(); } catch (e) {}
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
    if (!nyt) return null;
    return { sijainti: nyt.currentTime || 0, kesto: nyt.duration,
             tauolla: tauolla };
  }

  /* Kelaus osuutena (0–1) nykyisestä raidasta.

     ⚠️ KELAUS KIRJATAAN, KOSKA SE MUUTTAA MITTARIN MERKITYSTÄ. `kuultu-NN`
     tarkoittaa «kuunneltu loppuun», ja palkin vetäminen loppuun näyttäisi
     siltä ilman tätä laskuria. Kalenteri nollaa sen luukkua avatessa. */
  function kelaa(osuus) {
    if (!nyt) return false;
    var k = nyt.duration;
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
    return new Promise(function (valmis) {
      var a;
      try { a = new Audio(osoite(nimi)); } catch (e) { valmis(); return; }
      nyt = a;
      var ohi = false;
      /* ⚠️ LUPAUS KERTOO, LOPPUIKO RAITA VAI EI. Kaikki polut tasta
         paattyvat yha `valmis()`iin — puuttuva tiedosto on hiljaisuus,
         ei virhe — mutta kutsuja saa tietaa eron. Ilman sita
         «kuunteli loppuun» ja «tiedostoa ei ollut» nayttaisivat
         kutsujalle samalta, ja mittaus laskisi puuttuvan aanen
         loppuun kuunnelluksi. */
      function lopeta(loppuun) {
        if (ohi) return;
        ohi = true;
        if (nyt === a) nyt = null;
        valmis(loppuun === true);
      }
      a.addEventListener('ended', function () { lopeta(true); });
      a.addEventListener('error', function () { lopeta(false); });
      /* Palkki piirretään näistä. `loadedmetadata` on se hetki, jossa
         kesto on ensimmäisen kerran tiedossa. */
      a.addEventListener('timeupdate', ilmoita);
      a.addEventListener('loadedmetadata', ilmoita);
      a.addEventListener('play', ilmoita);
      a.addEventListener('pause', ilmoita);
      try {
        var p = a.play();
        if (p && p.catch) p.catch(function () { lopeta(false); });
      } catch (e) { lopeta(false); }
    });
  }

  /* Soittaa nimet peräkkäin, `tauko` millisekuntia väliin.
     Puuttuva nimi ohitetaan hiljaa (P36). Keskeytys katkaisee jonon. */
  function jono(nimet, tauko) {
    var i = 0;
    var oma = {};
    jono.kaynnissa = oma;
    function seuraava() {
      if (jono.kaynnissa !== oma || i >= nimet.length) return Promise.resolve();
      var nimi = nimet[i++];
      return soita(nimi).then(function () {
        if (jono.kaynnissa !== oma || i >= nimet.length) return;
        return new Promise(function (r) { setTimeout(r, tauko || 0); })
          .then(seuraava);
      });
    }
    return seuraava();
  }

  function katkaise() { jono.kaynnissa = null; seis(); }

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

  function koukunAani(paiva) {
    return 'luukku-' + ((paiva < 10 ? '0' : '') + paiva) + '-koukku';
  }

  return {
    osoite: osoite, onko: onko, soita: soita, jono: jono,
    seis: seis, katkaise: katkaise, soiko: soiko,
    tauko: tauko, jatka: jatka, tauolla: onkoTauolla,
    kohta: kohta, kelaa: kelaa, kelattu: kelattu,
    nollaaKelaus: nollaaKelaus, katso: katso,
    palanAanet: palanAanet, koukunAani: koukunAani
  };
})();
