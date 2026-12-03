/* Varityskuvan tulostus — YKSI lahde kahdelle sivulle.
   ==================================================
   📐 Marko 3.12.2026 WPA:sta: «en paase tasta kuvasta pois. Pitaisi olla
   ruksi ylhaalla tai sulje nappi. Pitaisiko olla myos erikseen
   tulosta-nappi, joka avaisi tulostuksen vai miten se tulostus
   kaytannossa nyt menee.»

   ⚠️ SYY: ensimmainen versio avasi PDF:n linkkina. Kotivalikosta
   avatussa sovelluksessa ei ole selaimen palkkia, joten tiedostosta EI
   PAASE TAKAISIN — eika siella ole myoskaan jakovalikkoa, josta iOS:n
   tulostus kaytannossa tehdaan. Nappi siis vei umpikujaan eika
   tulostanut mitaan.

   ⛔ EI SIIS TIEDOSTOLINKKIA. Tama kerros tulostaa KUVAN selaimen
   omalla tulostuksella: sivu pysyy auki, ja lapsi jaa sinne missa oli.

   ⚠️ Kuva on 2000 px leveä = A4:lla noin 267 dpi. Se on mitattu valinta:
   1 100 px olisi 147 dpi eli nakyvasti pehmea, ja 2 480 px (332 dpi)
   maksaisi 306 kt 250 kt:n sijaan ilman etta viiva paranee silmalle. */
var JOULUTULOSTUS = (function () {

  /* Puhdas osa, jotta vartija voi mitata sen ilman tulostusikkunaa. */
  function kuvaPolku(n) { return 'varityskuvat/iso-' + n + '.webp'; }

  function tulosta(n, otsikko) {
    /* Vanha kerros pois: kaksi perakkaista painallusta ei saa tulostaa
       kahta arkkia. */
    var vanha = document.getElementById('tulostusarkki');
    if (vanha) vanha.remove();

    var kerros = document.createElement('div');
    kerros.id = 'tulostusarkki';
    var kuva = document.createElement('img');
    kuva.src = kuvaPolku(n);
    kuva.alt = 'Värityskuva: ' + (otsikko || '');
    kerros.appendChild(kuva);
    document.body.appendChild(kerros);

    /* ⚠️ ODOTA KUVA. Lataamaton kuva tulostuisi tyhjana arkkina, ja
       se nayttaisi tulostimen vialta. */
    function aja() {
      try { window.print(); } catch (e) {}
      /* Siivous vasta tulostusikkunan jalkeen; `afterprint` ei tule
       kaikissa selaimissa, joten ajastin on varmistus eika korvaaja. */
      var siivottu = false;
      function siivoa() {
        if (siivottu) return;
        siivottu = true;
        if (kerros.parentNode) kerros.remove();
      }
      window.addEventListener('afterprint', siivoa, { once: true });
      setTimeout(siivoa, 60000);
    }
    if (kuva.complete) { aja(); return; }
    kuva.addEventListener('load', aja, { once: true });
    /* Rikkinainen kuva ei saa jattaa nappia tuntumaan kuolleelta. */
    kuva.addEventListener('error', function () {
      kerros.remove();
      alert('Värityskuvan lataus ei onnistunut. Yritä hetken kuluttua uudelleen.');
    }, { once: true });
  }

  /* Onko sovellus kotivalikosta avattu (ei selaimen palkkia)? Siella
     tiedostolinkki olisi umpikuja, joten PDF:aa ei tarjota. */
  function omanaSovelluksena() {
    try {
      return window.navigator.standalone === true
        || (window.matchMedia
            && window.matchMedia('(display-mode: standalone)').matches);
    } catch (e) { return false; }
  }

  return { kuvaPolku: kuvaPolku, tulosta: tulosta,
           omanaSovelluksena: omanaSovelluksena };
})();
