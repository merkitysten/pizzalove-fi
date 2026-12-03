/* Kayttolaskurin portti ja lahetys — YKSI lahde kahdelle sivulle.
   ===============================================================
   Kalenteri ja varityskuvasivu laskevat molemmat kayttoa, ja saannot
   ovat samat. Ilman tata tiedostoa portti olisi kirjoitettuna kahteen
   paikkaan — ja se on tasan se kohta, jossa toinen jaa jalkeen
   aanettomasti.

   ⚠️ LASKURI EI LUE EIKA KIRJOITA LAITTEELLE MITAAN (P12, Marko
   30.11.2026). Mittausta varten laitteelle talletettu tieto voidaan
   katsoa «evasteen kaltaiseksi tekniikaksi» (SVPL 205 §), ja kalenterin
   oma edistyminen on valttamatonta — mittaus ei ole.

   ⚠️ KUVAMAJAKKA EIKA `fetch`: ei CORSia, ei esilentoa, ei evasteita, ja
   epaonnistuminen on hiljainen — mittaus ei saa koskaan rikkoa sivua. */
var JOULULASKURI = (function () {
  var OSOITE = 'https://norsu.merkitysten.fi/laskuri.php';
  var lisaportti = null;

  function par() { return JOULUPAIVA.par; }

  /* ⚠️ FUNKTIOITA EIKA VAKIOITA. Ne luetaan osoiterivilta joka
     kutsulla, jotta itsetesti voi vaihtaa `par.get`in ja MITATA etta
     laskuri todella vaikenee. Vakiona vaite voisi vain lukea
     lahdekoodia, eika se ole mittaus. */
  function kehitys() {
    return par().get('kaikki') === '1' || par().get('paiva') !== null;
  }

  /* `?oma=1` vaientaa VAIN laskurin; sivu toimii muuten normaalisti.
     ⛔ Ei laitteelle tallennettua lippua: se olisi yha mittausta varten
     talletettu tieto. Kaytto: tee osoitteesta kirjanmerkki. */
  function omaLiikenne() { return par().get('oma') === '1'; }

  /* Sivu antaa oman vaikenemisehtonsa; ilman sita kaytetaan
     osoiteriviin perustuvaa oletusta.

     ⚠️ SIVUN EHTO KORVAA OLETUKSEN, EI TAYDENNA SITA — ja se on
     mitattu syy, ei makuasia. 📐 3.12.2026: kalenterin vartija asettaa
     `KEHITYS = false` ja vaatii, etta laskuri LAHETTAA — vaikka
     osoiterivilla on `?kaikki=1`. Jos oletusehto jaisi voimaan sivun
     ehdon rinnalle, vartija ei voisi koskaan mitata lahetysta, ja se
     kaatui tahan. Sama sauma kuin `par.get`illa: testin on paastava
     lipun sisapuolelle. */
  function portti(fn) { lisaportti = fn; }

  function vaiti() {
    if (omaLiikenne()) return true;
    try {
      return lisaportti ? !!lisaportti() : kehitys();
    } catch (e) { return false; }
  }

  function laske(tapahtuma) {
    if (vaiti()) return;
    try {
      var kuva = new Image();
      // Satunnaisluku vain valimuistin ohittamiseen — ei tunniste, ei kello.
      kuva.src = OSOITE + '?t=' + encodeURIComponent(tapahtuma)
        + '&c=' + Math.floor(Math.random() * 1e9);
    } catch (e) {}
  }

  return { OSOITE: OSOITE, laske: laske, portti: portti,
           vaiti: vaiti, omaLiikenne: omaLiikenne, kehitys: kehitys };
})();
