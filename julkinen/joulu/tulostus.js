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

   ⚠️ TASSA LUKI 6.12.2026 ASTI «kuva on 2000 px leveä = A4:lla noin
   267 dpi», ja perustelu oli etta 2 480 px «maksaisi 306 kt 250 kt:n
   sijaan ilman etta viiva paranee silmalle». P55 (4.12.) kumosi sen:
   arkit kynnystettiin puhtaaksi mustavalkoiseksi ja tallennettiin
   HAVIOTTOMANA. 📐 Mitattu 6.12.2026 kaikista 24 arkista:
   2480 × 3508 px (= 331 dpi 190 mm:n tulostusalalla), 70–116 kt,
   keskiarvo 96 kt — siis PIENEMPI kuin se 250 kt jota vanha perustelu
   puolusti. Haviollinen webp maksoi enemman kuin haviotun, koska
   1-bittinen viivapiirros pakkautuu haviottomana hyvin.
   ⛔ Ala laske tasta uutta kokorajaa: luku on mittaus, ei sopimus.
   📐 Ja koodi EI oleta leveytta (P55:n kysymys Codelle): ainoa paikka
   joka tietaa kuvasta mitaan on `kuvaPolku()`, ja CSS skaalaa arkin
   leveyden mukaan. */
var JOULUTULOSTUS = (function () {

  /* Puhdas osa, jotta vartija voi mitata sen ilman tulostusikkunaa. */
  /* ⚠️ VARITYSKUVAN OSOITE SYNTYY VAIN TASSA (P123, 14.12.2026). `?v=` on
     tiedoston oman sha256:n alku, jonka `tarina.py` laskee `TARINA.varitysleimat`iin.
     📐 Ilman sita vaihdettu kuva naytti vanhalta ~10 min (GitHub Pages
     `max-age=600`, mitattu 14.12.). Puuttuva leima ei kaada mitaan: osoite
     toimii ilman sita. ⛔ Ala kirjoita `'varityskuvat/…'`-osoitetta muualle. */
  function varitysPolku(nimi) {
    var leimat = (window.TARINA && window.TARINA.varitysleimat) || {};
    return 'varityskuvat/' + nimi + (leimat[nimi] ? '?v=' + leimat[nimi] : '');
  }
  function kuvaPolku(n) { return varitysPolku('iso-' + n + '.webp'); }
  function esikatseluPolku(n) { return varitysPolku('esikatselu-' + n + '.webp'); }
  function pdfPolku(n) { return varitysPolku('luukku-' + n + '.pdf'); }

  /* ⚠️ ASENNETTUNA `window.print()` EI TEE MITAAN. 📐 Marko 3.12.2026:
     «Tulosta-napit ei toimi» kotivalikon sovelluksessa. Mitattu samalta
     sivulta selaimessa: nappi rakentaa `#tulostusarkki`in oikealla
     kuvalla ja kutsuu `print()`ia kerran, eika virheita tule — eli
     koodi on oikein ja este on iOS:n standalone-tila, jossa
     tulostusdialogia ei ole lainkaan.

     ⛔ ALA PALAUTA TAHAN LINKKIA TIEDOSTOON. Se oli edellinen yritys ja
     vei umpikujaan samassa tilassa (Marko 3.12. aamulla).

     Asennettuna naytetaan siis arkki itse ja kerrotaan iOS:n OMA reitti:
     pitka painallus kuvaan → Jaa → Tulosta tai Tallenna kuva. Tarkistettu
     ettei mikaan CSS esta sita (`-webkit-touch-callout:none` ei esiinny
     koko tyylitiedostossa, ja `user-select:none` vain etsintakuvassa).

     ⚠️ MITA EN VOI MITATA: ettei pitka painallus toimi juuri Markon
     iOS-versiossa. Tama on hanen testattavansa — sovellustilaa ei voi
     simuloida tasta paasta. */
  function naytaArkki(n, otsikko) {
    var vanha = document.getElementById('tulostusnakyma');
    if (vanha) vanha.remove();

    var kerros = document.createElement('div');
    kerros.id = 'tulostusnakyma';
    kerros.className = 'tulostusnakyma';
    kerros.setAttribute('role', 'dialog');
    kerros.setAttribute('aria-label', 'Värityskuva');

    /* ⚠️ SULKUNAPPI ENSIN JA AINA. 📐 Marko 3.12.: «en paase tasta
       kuvasta pois» — se oli edellisen version koko vika. 44 px on
       kosketusalueen alaraja, ja turva-alue pitaa sen loven alapuolella. */
    var sulje = document.createElement('button');
    sulje.type = 'button';
    sulje.className = 'tulostusnakyma__sulje';
    sulje.setAttribute('aria-label', 'Sulje');
    sulje.textContent = '×';
    sulje.addEventListener('click', function () { kerros.remove(); });

    var kuva = document.createElement('img');
    kuva.className = 'tulostusnakyma__kuva';
    kuva.src = kuvaPolku(n);
    kuva.alt = 'Värityskuva: ' + (otsikko || '');

    var ohje = document.createElement('p');
    ohje.className = 'tulostusnakyma__ohje';
    ohje.textContent = 'Paina kuvaa pitkään ja valitse Tulosta tai Tallenna kuva.';

    kerros.appendChild(sulje);
    kerros.appendChild(kuva);
    kerros.appendChild(ohje);
    document.body.appendChild(kerros);
  }

  function tulosta(n, otsikko) {
    if (omanaSovelluksena()) { naytaArkki(n, otsikko); return; }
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

  return { kuvaPolku: kuvaPolku, esikatseluPolku: esikatseluPolku, pdfPolku: pdfPolku,
           varitysPolku: varitysPolku, tulosta: tulosta, naytaArkki: naytaArkki,
           omanaSovelluksena: omanaSovelluksena };
})();
