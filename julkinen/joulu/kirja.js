/* «Lue tarina» -kuvakirja (P10). Sivu: kirja.html.
   ===================================================
   Koordinaattori 30.11.2026 (P10): «Kuvakirja on selattava sivu kerrallaan:
   päiväkuva ja teksti, eteen ja taakse. Mukana ovat vain jo avautuneet
   päivät.» Lapsen vuorojen kohdalla näkyy hänen oma kuittauksensa, jos hän
   on kokenut luukun, muuten tarinan oma jatko kuten «Ohita tehtävä»
   -polulla. Ääni (P11) toimii myös täällä, ja koukut ovat luukun lopussa (P18).
   Marko 21.12.2026: kirja on oma selattava sivu, jonka voi tulostaa, ja
   lisäksi on tulostettava PDF, jossa ovat myös värityskuvat.

   ⚠️ KIRJA EI KIRJOITA LAITTEELLE MITÄÄN. Se lukee kalenterin tallentaman
   toivepizzan, lausekkeen ja koetut luukut, mutta ei muuta niitä: kirjan
   lukeminen ei saa muuttaa lapsen kalenteria. Itsetesti laskee kirjoitukset.

   ⚠️ LAPSEN TUOTOS EI OLE KIRJASSA KOKONAAN. P10 pyytää «hänen oman
   tuotoksensa». Kalenteri säilyttää laitteella vain toivepizzan ja luukun
   11 lausekkeen; muut tuotokset (pizzat, kympit, ennusteet) elävät vain
   luukun auki ollessa. Kirjassa lapsen oma on siis se, mikä on tallessa:
   toive ja lauseke tekstissä sekä kuittaus. */
var KIRJA = (function () {
  'use strict';

  var T = window.TARINA;
  var J = JOULUJAETTU;
  var par = JOULUPAIVA.par;
  var KOE = par.get('koe') === '1';
  /* `?pdf=1`: tyokalut/kirjapdf.py tulostaa tästä PDF-kirjan osa kerrallaan
     (`&osa=kansi|N|tekijat`) ja liittää värityskuvat väliin valmiina
     PDF-arkkeina. Ei lapsen tietoja, ei nappeja.
     `&jpg=1`: kuvat työkalun tekemistä JPEG-kopioista (`pdfkuvat/`).
     📐 Mitattu 21.12.2026: webp-kuvista Chrome teki häviöttömät kuvat, ja
     PDF oli 166 Mt (yksi päiväkuva 3,25 Mt). JPEG kulkee PDF:ään sellaisenaan. */
  var PDF = par.get('pdf') === '1';
  var JPG = PDF && par.get('jpg') === '1';
  function kuvaOsoite(nimi) {
    return JPG ? 'pdfkuvat/' + nimi.replace(/\.webp$/, '.jpg') : 'kuvat/' + nimi;
  }

  function el(tag, luokka) {
    var e = document.createElement(tag);
    if (luokka) e.className = luokka;
    return e;
  }

  /* ------------------------------------------------ lapsen tiedot, vain luku
     ⚠️ Kokeessa ja PDF:ssä EI lueta laitetta: koe ei saa riippua siitä,
     mitä koneella on, eikä PDF-kirja saa sisältää kenenkään lapsen toivetta. */
  function lue(nimi, oletus) {
    if (KOE || PDF) return oletus;
    try {
      var s = localStorage.getItem(J.AVAIN + nimi);
      return s === null ? oletus : JSON.parse(s);
    } catch (e) { return oletus; }
  }
  function lista(x) { return Array.isArray(x) ? x : []; }
  var lapsi = {
    avatut:  lista(lue('-avatut', [])),
    koetut:  lista(lue('-koetut', [])),
    toive:   lue('-toivepizza', null),
    lauseke: lue('-lauseke', null)
  };

  /* Mukana ovat vain jo avautuneet päivät (P10). Sääntö on sama kuin
     kalenterissa (`jaettu.js`): kello tai laitteen oma muisti. */
  function aukiLuukut() {
    return T.luukut.filter(function (l) {
      return J.avautunut(l.paiva, lapsi.avatut);
    });
  }

  /* Vuoron kohdalla näkyvä rivi. Koettu luukku: lapsen oma kuittaus.
     Kokematon: tarinan oma jatko, sama kuin kalenterin «Ohita tehtävä»
     -polulla (`kuittausApu || kuittaus`). */
  function kuittaus(l, o) {
    var oma = lapsi.koetut.indexOf(l.paiva) >= 0;
    var t = oma ? o.kuittaus : (o.kuittausApu || o.kuittaus);
    if (!t || t === J.TYHJA_KUITTAUS) return null;
    return t;
  }

  /* ------------------------------------------------------------- äänet */
  /* Luukun äänet kirjan järjestyksessä: tarinapalat ja lopuksi koukku.
     `rajat` = osan viimeisen raidan paikka; osien väliin pidempi tauko. */
  function luukunAanet(l) {
    var taytteet = J.taytteidenAanet(lapsi.toive);
    var nimet = [], rajat = [], pala = 0;
    l.osat.forEach(function (o) {
      if (o.laji === 'tarina') {
        nimet = nimet.concat(NorsuAani.palanAanet(l.paiva, pala++,
                                                  taytteet.length ? taytteet : null));
      } else if (o.laji === 'koukku') {
        nimet.push(NorsuAani.koukunAani(l.paiva));
      } else {
        return;
      }
      rajat.push(nimet.length - 1);
    });
    return { nimet: nimet, rajat: rajat };
  }

  var soitossa = null;          // sen luukun päivä, jonka jono soi
  var soittoKerta = null;       // vanhentunut jono ei saa nollata uutta
  function soitaLuukku(l) {
    var a = luukunAanet(l);
    var oma = {};
    soittoKerta = oma;
    soitossa = l.paiva;
    NorsuAani.jono(a.nimet, function (nimi, i) {
      return a.rajat.indexOf(i) >= 0 ? 900 : 300;
    }).then(function () {
      if (soittoKerta !== oma) return;
      soitossa = null;
      paivitaKuuntele();
    });
    paivitaKuuntele();
  }
  function lopetaAani() {
    soittoKerta = null;
    soitossa = null;
    NorsuAani.katkaise();
  }
  function paivitaKuuntele() {
    Array.prototype.forEach.call(document.querySelectorAll('.kirjasivu__kuuntele'),
      function (n) {
        var paiva = parseInt(n.getAttribute('data-paiva'), 10);
        n.textContent = soitossa !== paiva ? 'Kuuntele'
          : (NorsuAani.tauolla() ? 'Jatka' : 'Tauko');
      });
  }
  function kuunteleNappi(l) {
    var n = el('button', 'nappi nappi--toinen kirjasivu__kuuntele');
    n.type = 'button';
    n.hidden = true;            // näkyviin vasta kun ääni on olemassa
    n.textContent = 'Kuuntele';
    n.setAttribute('data-paiva', l.paiva);
    n.addEventListener('click', function () {
      if (soitossa === l.paiva) {
        if (NorsuAani.tauolla()) NorsuAani.jatka(); else NorsuAani.tauko();
        paivitaKuuntele();
        return;
      }
      /* ⚠️ AVAUS NAPAUTUKSEN SISÄLLÄ (P68 kohta 1): iOS sallii toiston
         vain oliolle, joka on avattu käyttäjän eleestä. */
      NorsuAani.avaa();
      soitaLuukku(l);
    });
    return n;
  }
  /* Nappi näkyy vain, jos luukun ensimmäinen ääni on olemassa.
     Kysytään vasta kun sivu näytetään: 24 HEAD-pyyntöä heti alussa
     olisi turhaa. */
  function tarkistaAani(s) {
    var n = s.querySelector('.kirjasivu__kuuntele');
    if (!n || n.getAttribute('data-tarkistettu')) return;
    n.setAttribute('data-tarkistettu', '1');
    var l = luukku(parseInt(s.getAttribute('data-paiva'), 10));
    NorsuAani.onko(luukunAanet(l).nimet[0]).then(function (on) { n.hidden = !on; });
  }
  if (NorsuAani.katso) NorsuAani.katso(paivitaKuuntele);

  /* -------------------------------------------------------------- sivut */
  function luukku(paiva) {
    for (var i = 0; i < T.luukut.length; i++) {
      if (T.luukut[i].paiva === paiva) return T.luukut[i];
    }
    return null;
  }

  /* Kyltti kuvan päällä (E6, luukku 2). Sama data ja tyyli kuin
     kalenterissa, mutta kirjan kuva ei rajaudu, joten paikka on suoraan
     prosentteja kuvan laatikosta ja kirjasinkoko `cqw`:ta (kuvan leveys). */
  function lisaaKyltti(kaari, k) {
    var v = k.ala;
    var laatikko = el('div', 'kyltti');
    laatikko.setAttribute('aria-hidden', 'true');
    k.rivit.forEach(function (rivi) {
      var r = el('span', 'kyltti__rivi kyltti__rivi--' + (rivi.tyyli || 'painettu'));
      r.textContent = rivi.teksti;
      laatikko.appendChild(r);
    });
    laatikko.style.left = (v[0] * 100) + '%';
    laatikko.style.top = (v[1] * 100) + '%';
    laatikko.style.width = ((v[2] - v[0]) * 100) + '%';
    laatikko.style.height = ((v[3] - v[1]) * 100) + '%';
    // Kalenteri: max(7 px, kyltin leveys / 10).
    laatikko.style.fontSize = 'max(7px, ' + ((v[2] - v[0]) * 10).toFixed(3) + 'cqw)';
    if (k.kallistus) laatikko.style.transform = 'rotate(' + k.kallistus + 'deg)';
    kaari.appendChild(laatikko);
  }

  function kuvaKaari(src, alt, kyltti) {
    var kaari = el('div', 'kirjasivu__kuvakaari');
    var kuva = el('img', 'kirjasivu__kuva');
    kuva.width = 900;
    kuva.height = 1350;
    kuva.alt = alt;
    /* Ruudulla vain näytettävä sivu latautuu; PDF tarvitsee kaikki. */
    kuva.loading = PDF ? 'eager' : 'lazy';
    kuva.src = src;
    kaari.appendChild(kuva);
    if (kyltti) lisaaKyltti(kaari, kyltti);
    return kaari;
  }

  function kuittausRivi(teksti) {
    var r = el('div', 'vuoro vuoro--tehty');
    var merkki = el('span', 'vuoro__merkki');
    merkki.setAttribute('aria-hidden', 'true');
    merkki.innerHTML = J.LYHTY_MERKKI;
    var t = el('span', 'vuoro__kuittaus');
    t.textContent = teksti;
    r.appendChild(merkki);
    r.appendChild(t);
    return r;
  }

  function luukkuSivu(l, pdf) {
    var s = el('section', 'kirjasivu kirjasivu--luukku');
    s.id = 'luukku-' + l.paiva;
    s.setAttribute('data-paiva', l.paiva);
    s.setAttribute('aria-labelledby', 'otsikko-' + l.paiva);
    if (l.kuva) s.appendChild(kuvaKaari(kuvaOsoite(l.kuva), l.otsikko, l.kyltti));

    /* P55: tunniste «Luukku N: Nimi» joka paikassa, myös tässä. */
    var h = el('h2', 'otsikko kirjasivu__otsikko');
    h.id = 'otsikko-' + l.paiva;
    var tunnus = el('span', 'luukkutunnus');
    tunnus.textContent = 'Luukku ' + l.paiva + ':';
    h.appendChild(tunnus);
    h.appendChild(document.createTextNode(' ' + l.otsikko));
    s.appendChild(h);
    if (!pdf) s.appendChild(kuunteleNappi(l));

    /* Jälkeen-kuva tulee viimeisen vuoron jälkeen: se näyttää, mitä
       lapsen teko (tai tarinan oma jatko) sai aikaan. */
    var viimeinen = -1;
    l.osat.forEach(function (o, i) { if (o.laji === 'vuoro') viimeinen = i; });
    /* P146: luukussa 24 kuva on todisteiden jälkeen, ennen lahjaa. */
    l.osat.forEach(function (o, i) { if (o.jalkeenKuva) viimeinen = i; });
    var pala = 0;
    l.osat.forEach(function (o, i) {
      if (o.laji === 'tarina') {
        var d = el('div', 'tarina');
        d.setAttribute('data-pala', pala++);
        d.innerHTML = J.korvaa(o.html, lapsi.toive, lapsi.lauseke);
        s.appendChild(d);
      } else if (o.laji === 'vuoro') {
        var t = kuittaus(l, o);
        if (t) s.appendChild(kuittausRivi(t));
        if (i === viimeinen && l.kuvaJalkeen) {
          var j = kuvaKaari(kuvaOsoite(l.kuvaJalkeen), l.otsikko, null);
          j.classList.add('kirjasivu__jalkeen');
          s.appendChild(j);
          /* P142: kalenterissa kuva vaihtuu kesken tarinaosan (luukku 22,
             hologrammin kaksi muistoa). Kirjassa ja tulosteessa molemmat
             kuvat ovat peräkkäin, ensimmäinen ensin. */
          if (l.kuvanvaihto) {
            var j2 = kuvaKaari(kuvaOsoite(l.kuvanvaihto.kuva), l.otsikko, null);
            j2.classList.add('kirjasivu__jalkeen');
            s.appendChild(j2);
          }
        }
      } else if (o.laji === 'koukku') {
        // P18: koukku luukun lopussa myös kirjassa.
        var k = el('div', 'koukku');
        k.innerHTML = J.korvaa(o.html, lapsi.toive, lapsi.lauseke);
        s.appendChild(k);
      }
    });
    return s;
  }

  /* Rakentaa luukkusivut ennen `ennen`-elementtiä (Tekijät). */
  function rakennaSivut(sailio, ennen, luukut, pdf) {
    var uudet = [];
    luukut.forEach(function (l) {
      var s = luukkuSivu(l, pdf);
      sailio.insertBefore(s, ennen);
      uudet.push(s);
    });
    return uudet;
  }

  /* PDF-ajon osa: `kansi`, luukun numero tai `tekijat`; tyhjä = kaikki. */
  function pdfOsa(sivut, osa) {
    if (!osa) return sivut.slice();
    var tunnus = /^\d+$/.test(osa) ? 'luukku-' + parseInt(osa, 10) : osa;
    return sivut.filter(function (s) { return s.id === tunnus; });
  }

  function mukanaTeksti(n) {
    if (n === 0) return 'Kirjan ensimmäinen luukku aukeaa 1. joulukuuta.';
    if (n >= T.luukut.length) {
      return 'Kirjassa on koko tarina, kaikki ' + n + ' luukkua.';
    }
    return 'Kirjassa on ' + n + (n === 1 ? ' luukku' : ' luukkua')
      + '. Uusi luukku tulee mukaan, kun se aukeaa kalenterissa.';
  }

  /* PDF-linkki vain kun koko tarina on auki, PDF on tehty ja sivu on
     selaimessa: kotivalikon sovelluksessa tiedostosta ei pääse takaisin
     (Marko 3.12.2026, sama sääntö kuin värityskuvilla).
     `leima` on kirja.html:n `data-leima`, jonka tyokalut/kirjapdf.py
     kirjoittaa. ⚠️ Ei palvelinkyselyä: puuttuva PDF näkyisi jokaisen
     lukijan konsolissa 404-virheenä (mitattu 21.12.2026). */
  function pdfNakyy(kaikkiAuki, sovelluksena, leima) {
    return !!(kaikkiAuki && !sovelluksena && leima);
  }

  /* ------------------------------------------------------------- selaus */
  var sivutEl = document.getElementById('sivut');
  var kansi = document.getElementById('kansi');
  var tekijat = document.getElementById('tekijat');
  var edellinen = document.getElementById('edellinen');
  var seuraava = document.getElementById('seuraava');
  var sivunro = document.getElementById('sivunro');
  var aloita = document.getElementById('aloita');
  var toiminnot = document.getElementById('toiminnot');
  var tulosta = document.getElementById('tulosta');
  var pdfLinkki = document.getElementById('pdf');

  var auki = aukiLuukut();
  var luukkuSivut = rakennaSivut(sivutEl, tekijat, auki, PDF);
  var sivut = [kansi].concat(luukkuSivut, [tekijat]);
  var nyt = 0;

  function nayta(i, vierita) {
    i = Math.max(0, Math.min(sivut.length - 1, i));
    // ⚠️ Ääni kuuluu sivulleen: kertoja ei saa jatkaa toisen luukun päällä.
    if (i !== nyt) lopetaAani();
    sivut[nyt].classList.remove('kirjasivu--nyt');
    nyt = i;
    var s = sivut[i];
    s.classList.add('kirjasivu--nyt');
    edellinen.disabled = i === 0;
    seuraava.disabled = i === sivut.length - 1;
    /* Lapsi etsii luukkua, ei sivunumeroa: «2 / 26» luukun 1 kohdalla
       (kansi on sivu 1) olisi hämmentävä. */
    var paiva = s.getAttribute('data-paiva');
    sivunro.textContent = paiva ? 'Luukku ' + paiva : '';
    /* ⚠️ KANNELLA EI OLE TUNNISTETTA OSOITTEESSA. 📐 Mitattu 21.12.2026:
       kun osoitteeksi kirjoitettiin latauksen aikana «#kansi», selain
       vieritti latauksen lopuksi kanteen, ja «Takaisin joulukalenteriin»
       jäi ruudun yläpuolelle (scrollY 53,5). Luukun tunniste saa jäädä:
       se on linkki suoraan luukkuun. */
    if (window.history && history.replaceState) {
      try {
        history.replaceState(null, '', i === 0
          ? location.pathname + location.search : '#' + s.id);
      } catch (e) {}
    }
    if (s.getAttribute('data-paiva')) tarkistaAani(s);
    // Seuraavan sivun kuva valmiiksi, ettei lapsi odota tyhjää.
    var seur = sivut[i + 1];
    var kuva = seur && seur.querySelector('img');
    if (kuva && kuva.loading === 'lazy') { var esi = new Image(); esi.src = kuva.src; }
    if (vierita) window.scrollTo(0, 0);
    paivitaKuuntele();
  }
  function siirryTunnukseen(tunnus) {
    for (var i = 0; i < sivut.length; i++) {
      if (sivut[i].id === tunnus) { nayta(i, true); return true; }
    }
    return false;
  }

  edellinen.addEventListener('click', function () { nayta(nyt - 1, true); });
  seuraava.addEventListener('click', function () { nayta(nyt + 1, true); });
  aloita.addEventListener('click', function () { nayta(1, true); });
  document.addEventListener('keydown', function (ev) {
    if (ev.altKey || ev.ctrlKey || ev.metaKey) return;
    var t = ev.target && ev.target.tagName;
    if (t === 'INPUT' || t === 'TEXTAREA' || t === 'SELECT') return;
    if (ev.key === 'ArrowRight') { nayta(nyt + 1, true); ev.preventDefault(); }
    if (ev.key === 'ArrowLeft') { nayta(nyt - 1, true); ev.preventDefault(); }
  });
  window.addEventListener('hashchange', function () {
    siirryTunnukseen(location.hash.slice(1));
  });

  /* ----------------------------------------------------------- tulostus */
  /* ⚠️ KUVAT ENSIN, SITTEN TULOSTUS. Ruudulla vain näytetyt sivut ovat
     ladanneet kuvansa (`loading=lazy`); paperille tulevat kaikki, ja
     lataamaton kuva tulostuisi tyhjänä laatikkona. */
  function odotaKuva(k) {
    return new Promise(function (valmis) {
      if (k.complete && k.naturalWidth) { valmis(); return; }
      k.addEventListener('load', valmis, { once: true });
      k.addEventListener('error', valmis, { once: true });
      if (k.loading === 'lazy') {
        k.loading = 'eager';
        k.src = k.src;            // osoitteen asetus käynnistää latauksen
      }
    });
  }

  /* ⚠️ JPEG PAPERILLE. Chrome upottaa webp-kuvan tulosteeseen häviöttömänä
     (noin 3,3 Mt kuvaa kohden), mutta JPEGin sellaisenaan. 📐 21.12.2026:
     22 luukkua tulostui 145 Mt:ksi 17,5 sekunnissa, ja kaikkien 24 luukun
     tuloste ei valmistunut 300 sekunnissa. Siksi kuvakehysten kuvat
     muunnetaan ennen tulostusta JPEGeiksi tässä selaimessa, eikä sivustolle
     tarvita uusia tiedostoja. Vain kuvakehysten kuvat: ne ovat
     läpinäkymättömiä, mutta otsikkokuvassa on läpinäkyvyyttä, ja JPEG
     tekisi siitä mustan.
     ⚠️ `toDataURL` eikä `toBlob`: tahdistettu muunnos ei jää kesken, kun
     koe kelaa aikaa eteenpäin (`--virtual-time-budget`). */
  var JPEG_LAATU = 0.85;
  function jpegiksi(k) {
    if (!k.naturalWidth || /^blob:/.test(k.src)) return Promise.resolve();
    var osoite;
    try {
      var c = document.createElement('canvas');
      c.width = k.naturalWidth;
      c.height = k.naturalHeight;
      c.getContext('2d').drawImage(k, 0, 0);
      var d = c.toDataURL('image/jpeg', JPEG_LAATU);
      if (d.indexOf('data:image/jpeg') !== 0) return Promise.resolve();
      var b = atob(d.slice(d.indexOf(',') + 1));
      var tavut = new Uint8Array(b.length);
      for (var i = 0; i < b.length; i++) tavut[i] = b.charCodeAt(i);
      osoite = URL.createObjectURL(new Blob([tavut], { type: 'image/jpeg' }));
    } catch (e) { return Promise.resolve(); }
    return new Promise(function (valmis) {
      k.addEventListener('load', valmis, { once: true });
      k.addEventListener('error', valmis, { once: true });
      k.src = osoite;
    });
  }
  function valmisteleTuloste() {
    var kuvat = Array.prototype.slice.call(sivutEl.querySelectorAll('img'));
    var jono = Promise.resolve();     // yksi muunnos kerrallaan: muisti
    var valmis = Promise.all(kuvat.map(function (k) {
      return odotaKuva(k).then(function () {
        if (!k.closest('.kirjasivu__kuvakaari')) return null;
        jono = jono.then(function () { return jpegiksi(k); });
        return jono;
      });
    }));
    var aikaraja = new Promise(function (r) { setTimeout(r, 30000); });
    return Promise.race([valmis, aikaraja]);
  }
  tulosta.addEventListener('click', function () {
    var teksti = tulosta.textContent;
    tulosta.disabled = true;
    tulosta.textContent = 'Valmistellaan…';
    valmisteleTuloste().then(function () {
      tulosta.disabled = false;
      tulosta.textContent = teksti;
      try { window.print(); } catch (e) {}
    });
  });

  /* ------------------------------------------------------------ aloitus */
  var mukana = document.getElementById('mukana');
  mukana.textContent = mukanaTeksti(auki.length);
  aloita.hidden = auki.length === 0;
  var sovelluksena = JOULUTULOSTUS.omanaSovelluksena();
  /* ⚠️ Kotivalikon sovelluksessa `print()` ei tee mitään (iOS), joten
     tulostusnappia ei tarjota siellä. */
  toiminnot.hidden = sovelluksena || auki.length === 0;
  var pdfLeima = pdfLinkki.getAttribute('data-leima');
  if (pdfNakyy(J.avautunut(24, lapsi.avatut), sovelluksena, pdfLeima)) {
    // Leima osoitteeseen kuten värityskuvilla (P123): uusi PDF ei jää välimuistiin.
    pdfLinkki.href = pdfLinkki.getAttribute('href') + '?v=' + pdfLeima;
    pdfLinkki.hidden = false;
  }

  if (PDF) {
    document.getElementById('kirja').classList.add('kirja--pdf');
    var mukaan = pdfOsa(sivut, par.get('osa'));
    sivut.forEach(function (s) { if (mukaan.indexOf(s) < 0) s.remove(); });
    if (JPG) {
      Array.prototype.forEach.call(sivutEl.querySelectorAll('img'), function (k) {
        var m = /^kuvat\/(vaihe-\d\.webp)$/.exec(k.getAttribute('src'));
        if (m) k.src = kuvaOsoite(m[1]);
      });
    }
  } else if (!siirryTunnukseen(location.hash.slice(1))) {
    nayta(0, false);
  }

  /* ----------------------------------------------------------- itsetesti */
  var api = {
    lapsi: lapsi, aukiLuukut: aukiLuukut, kuittaus: kuittaus,
    luukunAanet: luukunAanet, luukkuSivu: luukkuSivu, rakennaSivut: rakennaSivut,
    mukanaTeksti: mukanaTeksti, pdfNakyy: pdfNakyy, pdfOsa: pdfOsa, nayta: nayta,
    siirryTunnukseen: siirryTunnukseen, soitaLuukku: soitaLuukku,
    valmisteleTuloste: valmisteleTuloste,
    lue: lue, sivut: sivut,
    nyt: function () { return nyt; },
    soitossa: function () { return soitossa; }
  };
  if (KOE) window.addEventListener('load', function () { kirjanItsetesti(api); });
  return api;
})();

/* Kirjan itsetesti (?koe=1). Joulukoe ajaa sen osassa 4 ja mutaatiot
   kyselyllä KIRJA. Tulos samaan muotoon kuin kalenterin: #koetulos. */
function kirjanItsetesti(K) {
  'use strict';
  var T = window.TARINA, J = JOULUJAETTU;
  var virheet = [], n = 0;
  function vaite(ehto, viesti) { n++; if (!ehto) virheet.push(viesti); }
  function teksti(x) { return (x && x.textContent || '').replace(/\s+/g, ' ').trim(); }
  function nakyy(x) { return !!x && getComputedStyle(x).display !== 'none'; }

  /* ⚠️ KIRJA EI KIRJOITA LAITTEELLE. Kirjoitukset lasketaan koko testin
     ajan, ja testi rakentaa ja selaa kirjan uudelleen. */
  var kirjoitukset = 0;
  var S = window.Storage && Storage.prototype;
  var alkup = S && { set: S.setItem, rem: S.removeItem, clr: S.clear };
  if (S) {
    S.setItem = function () { kirjoitukset++; };
    S.removeItem = function () { kirjoitukset++; };
    S.clear = function () { kirjoitukset++; };
  }

  try {
    var luukut = T.luukut;
    var sivut = K.sivut;

    /* 1 · rakenne: kansi, kaikki luukut (?kaikki=1), Tekijät viimeisenä. */
    vaite(sivut.length === luukut.length + 2,
          'kirjassa on ' + sivut.length + ' sivua, odotus ' + (luukut.length + 2));
    vaite(sivut[0].id === 'kansi', 'ensimmäinen sivu ei ole kansi');
    vaite(sivut[sivut.length - 1].id === 'tekijat', 'viimeinen sivu ei ole Tekijät');
    vaite(document.querySelectorAll('#tekijat p').length === 5,
          'Tekijät-sivulla ei ole viittä kappaletta');

    /* 2 · vain avautuneet päivät (P10). Kello teeskennellään 5.12.:ksi
       samalla saumalla kuin kalenterin kävelijä (`par.get`). */
    var par = JOULUPAIVA.par, vanhaGet = par.get;
    par.get = function (k) {
      if (k === 'kaikki') return null;
      if (k === 'paiva') return '5';
      return vanhaGet.call(par, k);
    };
    try {
      var nyt5 = K.aukiLuukut().map(function (l) { return l.paiva; });
      vaite(nyt5.join(',') === '1,2,3,4,5',
            'kirja näyttää 5.12. luukut ' + nyt5.join(',') + ', odotus 1–5 (P10)');
      K.lapsi.avatut.push(9);
      var muisti = K.aukiLuukut().map(function (l) { return l.paiva; });
      K.lapsi.avatut.pop();
      vaite(muisti.indexOf(9) >= 0,
            'laitteen muistissa avattu luukku 9 puuttuu kirjasta');
      vaite(muisti.indexOf(10) < 0, 'kirjassa on avaamaton luukku 10');
    } finally {
      par.get = vanhaGet;
    }

    /* 3 · koe ei lue laitetta: getItem palauttaisi arvon, mutta lue()
       antaa oletuksen. */
    var vanhaLue = S && S.getItem;
    if (S) S.getItem = function () { return '[1,2,3]'; };
    try {
      vaite(K.lue('-koetut', 'oletus') === 'oletus',
            'kirja lukee lapsen tiedot laitteelta kokeessa (?koe=1)');
    } finally {
      if (S) S.getItem = vanhaLue;
    }

    /* 4 · jokainen luukkusivu */
    var tyhjia = 0, jalkeenMitattu = 0, koukkuMitattu = 0, vaihtoMitattu = 0;
    luukut.forEach(function (l) {
      var s = document.getElementById('luukku-' + l.paiva);
      vaite(!!s, 'luukun ' + l.paiva + ' sivu puuttuu');
      if (!s) return;
      var h = s.querySelector('h2');
      vaite(teksti(h) === 'Luukku ' + l.paiva + ': ' + l.otsikko,
            'luukku ' + l.paiva + ': otsikko «' + teksti(h) + '» ei ole muotoa «Luukku N: Nimi» (P55)');
      vaite(!!h.querySelector('.luukkutunnus'), 'luukku ' + l.paiva + ': tunniste ei ole omassa spanissaan');
      var eka = s.firstElementChild;
      vaite(eka && eka.classList.contains('kirjasivu__kuvakaari')
            && eka.querySelector('img').getAttribute('src') === 'kuvat/' + l.kuva,
            'luukku ' + l.paiva + ': sivu ei ala päiväkuvalla');
      var tarinat = l.osat.filter(function (o) { return o.laji === 'tarina'; }).length;
      vaite(s.querySelectorAll('.tarina').length === tarinat,
            'luukku ' + l.paiva + ': tarinaosia ' + s.querySelectorAll('.tarina').length + ', odotus ' + tarinat);
      vaite(!/\{[A-Z_]+\}/.test(s.textContent),
            'luukku ' + l.paiva + ': paikkamerkki näkyy lukijalle');
      vaite(!s.querySelector('a'), 'luukku ' + l.paiva + ': kirjan sivulla on linkki');

      // Kuittaukset: kokematon luukku = tarinan oma jatko.
      var odotus = l.osat.filter(function (o) { return o.laji === 'vuoro'; })
        .map(function (o) { return o.kuittausApu || o.kuittaus; })
        .filter(function (t) { return t && t !== J.TYHJA_KUITTAUS; });
      var nyt = Array.prototype.map.call(s.querySelectorAll('.vuoro__kuittaus'), teksti);
      vaite(nyt.join('|') === odotus.join('|'),
            'luukku ' + l.paiva + ': kuittaukset «' + nyt.join('|') + '», odotus «' + odotus.join('|') + '»');
      vaite(nyt.indexOf(J.TYHJA_KUITTAUS) < 0,
            'luukku ' + l.paiva + ': «Tarina jatkuu.» näkyy kirjassa');
      l.osat.forEach(function (o) {
        if (o.laji === 'vuoro' && o.kuittaus === J.TYHJA_KUITTAUS && !o.kuittausApu) tyhjia++;
      });

      // Jälkeen-kuva: täsmälleen yksi, viimeisen vuoron jälkeen — ja P142:n
      // kuvanvaihdossa toinen heti sen perässä.
      var jalk = s.querySelectorAll('.kirjasivu__jalkeen');
      var jalkOdotus = l.kuvaJalkeen ? (l.kuvanvaihto ? 2 : 1) : 0;
      vaite(jalk.length === jalkOdotus,
            'luukku ' + l.paiva + ': jälkeen-kuvia ' + jalk.length + ', odotus ' + jalkOdotus);
      if (l.kuvaJalkeen && l.kuvanvaihto && jalk.length === 2) {
        vaihtoMitattu++;
        var src0 = jalk[0].querySelector('img').getAttribute('src');
        var src1 = jalk[1].querySelector('img').getAttribute('src');
        vaite(src0 === 'kuvat/' + l.kuvaJalkeen && src1 === 'kuvat/' + l.kuvanvaihto.kuva,
              'luukku ' + l.paiva + ': hologrammin kuvat «' + src0 + '», «' + src1
              + '», odotus ensin ' + l.kuvaJalkeen + ' ja sitten ' + l.kuvanvaihto.kuva + ' (P142)');
        vaite(jalk[0].nextElementSibling === jalk[1],
              'luukku ' + l.paiva + ': toinen hologrammikuva ei tule heti ensimmäisen perässä (P142)');
      }
      if (l.kuvaJalkeen && jalk.length >= 1) {
        jalkeenMitattu++;
        var viim = -1;
        l.osat.forEach(function (o, i) { if (o.laji === 'vuoro') viim = i; });
        if (l.paiva === 24) viim = 1;     // P146: todisteiden jälkeen, ennen b-osaa
        var ennen = l.osat.slice(0, viim).filter(function (o) { return o.laji === 'tarina'; }).length;
        var edella = 0;
        Array.prototype.forEach.call(s.querySelectorAll('.tarina'), function (t) {
          if (t.compareDocumentPosition(jalk[0]) & Node.DOCUMENT_POSITION_FOLLOWING) edella++;
        });
        vaite(edella === ennen,
              'luukku ' + l.paiva + ': jälkeen-kuva on ' + edella + ' tarinaosan jälkeen, odotus ' + ennen);
      }

      // P18: koukku on luukun viimeinen.
      if (l.osat.some(function (o) { return o.laji === 'koukku'; })) {
        koukkuMitattu++;
        vaite(s.lastElementChild && s.lastElementChild.classList.contains('koukku'),
              'luukku ' + l.paiva + ': koukku ei ole luukun lopussa (P18)');
      }

      // Ääni: tarinapalat järjestyksessä ja koukku viimeisenä.
      var a = K.luukunAanet(l).nimet;
      var pala = 'luukku-' + (l.paiva < 10 ? '0' : '') + l.paiva;
      vaite(a[0] === pala + '-a', 'luukku ' + l.paiva + ': ääni ei ala a-palasta (' + a[0] + ')');
      if (l.osat[l.osat.length - 1].laji === 'koukku') {
        vaite(a[a.length - 1] === pala + (l.paiva === 24 ? '-loppu' : '-koukku'),
              'luukku ' + l.paiva + ': koukun ääni ei ole viimeisenä');
      }
      vaite(!!s.querySelector('.kirjasivu__kuuntele[data-paiva="' + l.paiva + '"]'),
            'luukku ' + l.paiva + ': Kuuntele-nappi puuttuu');
    });
    vaite(tyhjia > 0, '«Tarina jatkuu.» -kuittausta ei mitattu kertaakaan');
    vaite(jalkeenMitattu > 0, 'jälkeen-kuvan paikkaa ei mitattu kertaakaan');
    vaite(vaihtoMitattu > 0, 'hologrammin kahta kuvaa ei mitattu kertaakaan (P142)');
    vaite(koukkuMitattu > 0, 'koukkua ei mitattu kertaakaan');

    /* 5 · koettu luukku näyttää lapsen oman kuittauksen */
    var eri = 0;
    luukut.forEach(function (l) {
      l.osat.forEach(function (o) {
        if (o.laji !== 'vuoro' || !o.kuittaus || !o.kuittausApu
            || o.kuittaus === o.kuittausApu) return;
        eri++;
        K.lapsi.koetut.push(l.paiva);
        var oma = K.kuittaus(l, o);
        K.lapsi.koetut.pop();
        vaite(oma === o.kuittaus, 'luukku ' + l.paiva + ': koetun luukun kuittaus on «' + oma + '», odotus lapsen oma «' + o.kuittaus + '»');
        vaite(K.kuittaus(l, o) === o.kuittausApu, 'luukku ' + l.paiva + ': kokemattoman kuittaus ei ole tarinan oma jatko');
      });
    });
    vaite(eri > 0, 'kuittauksen ja tarinan oman jatkon eroa ei mitattu kertaakaan');

    /* 6 · lapsen toive kirjan tekstissä ja äänessä (luukku 2, P36) */
    var l2 = luukut[1];
    var oletus = teksti(document.getElementById('luukku-2'));
    vaite(oletus.indexOf(T.paikkamerkit.TOIVEPIZZA_tyhja_pieni) >= 0
          || oletus.indexOf(T.paikkamerkit.TOIVEPIZZA_tyhja_iso) >= 0,
          'luukku 2: tyhjän toiveen oletus puuttuu kirjasta');
    var arvot = [T.taytteet[2].arvo, T.taytteet[0].arvo];
    K.lapsi.toive = arvot;
    var omaSivu = K.luukkuSivu(l2, false);
    var omaAani = K.luukunAanet(l2).nimet;
    K.lapsi.toive = null;
    vaite(teksti(omaSivu).indexOf(J.luettelo(arvot)) >= 0,
          'luukku 2: lapsen oma toive (' + J.luettelo(arvot) + ') ei näy kirjassa');
    var tayteAanet = J.taytteidenAanet(arvot);
    vaite(omaAani.indexOf(tayteAanet[0]) > omaAani.indexOf('luukku-02-b-kirje')
          && omaAani.indexOf(tayteAanet[1]) > omaAani.indexOf(tayteAanet[0])
          && omaAani.indexOf('luukku-02-b') > omaAani.indexOf(tayteAanet[1]),
          'luukku 2: kirjeen täytteet eivät soi kirjeen ja vastauksen välissä: ' + omaAani.join(','));
    vaite(K.luukunAanet(l2).nimet.indexOf('taytteet/pelkka-pohja') >= 0,
          'luukku 2: tyhjän toiveen ääni (pelkkä pohja) puuttuu');

    /* 7 · kyltti seuraa kuvan kokoa (E6). Mitataan näkyvältä sivulta. */
    K.siirryTunnukseen('luukku-2');
    var s2 = document.getElementById('luukku-2');
    var kyltti = s2.querySelector('.kyltti');
    var kuva2 = s2.querySelector('.kirjasivu__kuva');
    vaite(!!kyltti && kyltti.querySelectorAll('.kyltti__rivi').length === l2.kyltti.rivit.length,
          'luukku 2: kyltin rivit puuttuvat');
    if (kyltti && kuva2) {
      var v = l2.kyltti.ala;
      var lev = kuva2.getBoundingClientRect().width;
      vaite(lev > 50, 'luukku 2: kuva ei näy (leveys ' + lev + ')');
      vaite(Math.abs(kyltti.offsetWidth - (v[2] - v[0]) * lev) < 1.5,
            'luukku 2: kyltti on ' + kyltti.offsetWidth + ' px, odotus ' + ((v[2] - v[0]) * lev).toFixed(1));
      var koko = parseFloat(getComputedStyle(kyltti).fontSize);
      var odotusKoko = Math.max(7, (v[2] - v[0]) * lev / 10);
      vaite(Math.abs(koko - odotusKoko) < 0.6,
            'luukku 2: kyltin kirjasin ' + koko + ' px, odotus ' + odotusKoko.toFixed(1) + ' (kuvan leveydestä)');
    }

    /* 8 · selaus: yksi sivu kerrallaan, eteen ja taakse (P10) */
    var ed = document.getElementById('edellinen');
    var se = document.getElementById('seuraava');
    K.nayta(0, false);
    vaite(ed.disabled && !se.disabled, 'kannessa Edellinen ei ole pois käytöstä');
    se.click();
    vaite(K.nyt() === 1 && location.hash === '#luukku-1',
          'Seuraava ei vie luukkuun 1 (sivu ' + K.nyt() + ', ' + location.hash + ')');
    var nakyvat = Array.prototype.filter.call(document.querySelectorAll('.kirjasivu'), nakyy);
    vaite(nakyvat.length === 1 && nakyvat[0].id === 'luukku-1',
          'ruudulla näkyy ' + nakyvat.length + ' sivua, odotus vain luukku 1');
    ed.click();
    vaite(K.nyt() === 0 && nakyy(document.getElementById('kansi')),
          'Edellinen ei palaa kanteen');
    vaite(location.hash === '', 'kannen osoitteessa on tunniste ' + location.hash
          + ' — selain vierittää latauksessa paluulinkin piiloon');
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    vaite(K.nyt() === 1, 'oikea nuolinäppäin ei käännä sivua');
    K.nayta(sivut.length - 1, false);
    vaite(se.disabled && !ed.disabled, 'viimeisellä sivulla Seuraava ei ole pois käytöstä');
    vaite(K.siirryTunnukseen('luukku-7') && K.nyt() === 7, 'osoite #luukku-7 ei vie luukkuun 7');

    /* 9 · ääni katkeaa, kun sivu vaihtuu */
    K.siirryTunnukseen('luukku-3');
    K.soitaLuukku(luukut[2]);
    vaite(K.soitossa() === 3 && !!NorsuAani.jono.kaynnissa, 'luukun 3 ääni ei käynnistynyt');
    se.click();
    vaite(K.soitossa() === null && !NorsuAani.jono.kaynnissa,
          'ääni jatkuu, vaikka sivu vaihtui');

    /* 10 · kansi */
    vaite(K.mukanaTeksti(0).indexOf('1. joulukuuta') >= 0, 'kannen teksti ennen joulukuuta');
    vaite(K.mukanaTeksti(5).indexOf('5 luukkua') >= 0, 'kannen teksti 5 luukusta');
    vaite(K.mukanaTeksti(24).indexOf('koko tarina') >= 0, 'kannen teksti kokonaisesta kirjasta');

    /* 11 · PDF-linkki vain kokonaisesta kirjasta, selaimessa, kun tiedosto on */
    vaite(K.pdfNakyy(true, false, 'abc'), 'PDF-linkki ei näy jouluaattona');
    vaite(!K.pdfNakyy(false, false, 'abc'), 'PDF-linkki näkyy ennen jouluaattoa');
    vaite(!K.pdfNakyy(true, true, 'abc'), 'PDF-linkki näkyy kotivalikon sovelluksessa');
    var linkki = document.getElementById('pdf');
    var leima = linkki.getAttribute('data-leima');
    vaite(linkki.hidden === !leima,
          'PDF-linkin näkyvyys ei seuraa kirja.html:n data-leimaa (?kaikki=1)');
    if (leima) {
      vaite(linkki.getAttribute('href').indexOf('?v=' + leima) > 0,
            'PDF-linkissä ei ole leimaa (P123)');
    }
    vaite(!K.pdfNakyy(true, false, ''), 'PDF-linkki näkyy, vaikka PDF:ää ei ole tehty');

    /* 12 · PDF-kirja tehdään osa kerrallaan (tyokalut/kirjapdf.py), ja
       värityskuvat liitetään väliin valmiina PDF-arkkeina. */
    var osa5 = K.pdfOsa(sivut, '5');
    vaite(osa5.length === 1 && osa5[0].id === 'luukku-5', 'PDF-osa 5 ei ole tasan luukku 5');
    vaite(K.pdfOsa(sivut, 'kansi').length === 1 && K.pdfOsa(sivut, 'tekijat').length === 1,
          'PDF-osa kansi tai tekijat ei löydy');
    vaite(K.pdfOsa(sivut, '').length === sivut.length, 'PDF ilman osaa ei sisällä koko kirjaa');
    var irti = document.createElement('div');
    var loppu = document.createElement('div');
    irti.appendChild(loppu);
    K.rakennaSivut(irti, loppu, luukut.slice(0, 2), true);
    vaite(!irti.querySelector('.kirjasivu__kuuntele'), 'PDF-kirjassa on Kuuntele-nappi');

    /* 13 · tuloste: kaikki sivut, jokainen luukku omalta sivultaan.
       Luetaan selaimen omasta tyylipuusta. */
    var tuloste = {};
    Array.prototype.forEach.call(document.styleSheets, function (ss) {
      var saannot;
      try { saannot = ss.cssRules; } catch (e) { return; }
      Array.prototype.forEach.call(saannot, function (r) {
        if (r.media && /print/.test(r.media.mediaText)) {
          Array.prototype.forEach.call(r.cssRules, function (x) {
            if (x.selectorText) tuloste[x.selectorText] = x.style;
          });
        }
      });
    });
    var kirjaTuloste = tuloste['body > main.kirja'];
    vaite(kirjaTuloste && kirjaTuloste.getPropertyValue('display') === 'block'
          && kirjaTuloste.getPropertyPriority('display') === 'important',
          'kirja ei näy tulosteessa: kalenteri.css piilottaa paperilta kaiken (body > *)');
    var ks = tuloste['.kirjasivu'];
    vaite(ks && ks.getPropertyValue('display') === 'block'
          && ks.getPropertyPriority('display') === 'important',
          'tulosteessa ei näy kaikkia sivuja (.kirjasivu display:block !important)');
    vaite(ks && ks.getPropertyValue('break-before') === 'page',
          'tulosteessa luukku ei ala omalta sivultaan');
    var piilo = Object.keys(tuloste).filter(function (k) { return k.indexOf('.kirja__selaus') >= 0; });
    vaite(piilo.length && tuloste[piilo[0]].getPropertyValue('display') === 'none',
          'selausnapit tulostuvat paperille');
  } catch (e) {
    vaite(false, 'itsetesti kaatui: ' + (e && e.message));
  } finally {
    if (S) { S.setItem = alkup.set; S.removeItem = alkup.rem; S.clear = alkup.clr; }
  }
  vaite(kirjoitukset === 0, 'kirja kirjoitti laitteelle ' + kirjoitukset + ' kertaa');

  /* 14 · tulosteen kuvat JPEGeinä (ks. `jpegiksi`). Viimeisenä, koska se
     odottaa kuvia ja vaihtaa sivun kuvat. Tulos kirjoitetaan vasta tämän
     jälkeen: kesken jäänyt koe ei jätä vihreää riviä. */
  var sivutEl = document.getElementById('sivut');
  var irrallaan = Array.prototype.filter.call(sivutEl.querySelectorAll('img'), function (k) {
    return !k.closest('.kirjasivu__kuvakaari') && !k.classList.contains('kirjasivu__nimi')
      && !k.classList.contains('kirja__logo');
  });
  vaite(irrallaan.length === 0, 'kuva kuvakehyksen ulkopuolella jää tulosteeseen webp:nä: '
        + irrallaan.map(function (k) { return k.getAttribute('src'); }).join(', '));
  K.valmisteleTuloste().then(function () {
    var kaaret = Array.prototype.slice.call(sivutEl.querySelectorAll('.kirjasivu__kuvakaari img'));
    var odotus = 1;                   // kansi
    K.aukiLuukut().forEach(function (l) {
      odotus += (l.kuva ? 1 : 0) + (l.kuvaJalkeen ? 1 : 0)
        + (l.kuvaJalkeen && l.kuvanvaihto ? 1 : 0);   // P142: toinen jälkeen-kuva
    });
    vaite(kaaret.length === odotus, 'kuvakehyksiä ' + kaaret.length + ', odotus ' + odotus
          + ' (kansi sekä luukkujen kuvat ja jälkeen-kuvat)');
    var webp = kaaret.filter(function (k) { return !/^blob:/.test(k.src); });
    vaite(webp.length === 0, 'tulosteeseen jää ' + webp.length + ' kuvaa webp:nä (145 Mt / 22 luukkua): '
          + webp.slice(0, 3).map(function (k) { return k.getAttribute('src'); }).join(', '));
    var pienet = kaaret.filter(function (k) {
      return k.naturalWidth !== parseInt(k.getAttribute('width'), 10);
    });
    var nimi = sivutEl.querySelector('.kirjasivu__nimi');
    vaite(nimi && !/^blob:/.test(nimi.src),
          'otsikkokuva muunnettiin JPEGiksi: sen läpinäkyvä tausta tulostuu mustana');
    vaite(pienet.length === 0, 'JPEG-kuva ei ole alkuperäisen kokoinen: '
          + pienet.slice(0, 3).map(function (k) { return k.naturalWidth + ' px'; }).join(', '));
    return kaaret.length && /^blob:/.test(kaaret[0].src)
      ? fetch(kaaret[0].src).then(function (v) { return v.blob(); }) : null;
  }).then(function (b) {
    vaite(b && b.type === 'image/jpeg' && b.size > 20000 && b.size < 1500000,
          'tulosteen kuva ei ole JPEG (' + (b && b.type) + ', ' + (b && b.size) + ' t)');
  }).catch(function (e) {
    vaite(false, 'tulosteen valmistelu kaatui: ' + (e && e.message));
  }).then(function () {
    var pre = document.createElement('pre');
    pre.id = 'koetulos';
    pre.textContent = (virheet.length ? '🔴 ' + virheet.length + ' virhettä\n' + virheet.join('\n')
                                      : '✅ kaikki kunnossa')
      + '\nAjettuja väitteitä: ' + n;
    document.body.appendChild(pre);
  });
}
