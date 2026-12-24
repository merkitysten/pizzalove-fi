/* «Lue tarina» -kuvakirja (P10). Sivu: kirja.html.
   ===================================================
   Koordinaattori 30.11.2026 (P10): «Kuvakirja on selattava sivu kerrallaan:
   päiväkuva ja teksti, eteen ja taakse. Mukana ovat vain jo avautuneet
   päivät.» Lapsen vuorojen kohdalla näkyy hänen oma kuittauksensa, jos hän
   on kokenut luukun, muuten tarinan oma jatko kuten «Ohita tehtävä»
   -polulla. Ääni (P11) toimii myös täällä, ja koukut ovat luukun lopussa (P18).
   Marko 21.12.2026: kirja on oma selattava sivu, jonka voi tulostaa.
   Marko 23.12.2026: «kuva toisella sivulla ja sitten teksti vieressä, että
   aukeamanäkymä olisi se luukku», ja «silloin se matikkatehtäväkin voisi
   olla osa kirjaa ja myös kuunneltavuus». Luukku on aukeama, ja sen
   tehtävän voi tehdä kirjassa. PDF-kirja värityskuvineen poistui samalla.

   ⚠️ TEHTÄVÄT OVAT SAMAT KUIN KALENTERISSA (`tehtavat.js`), eivät kopioita.
   Kirja antaa niille omat apuvälineensä (`apuvalineet`).

   ⚠️ KIRJA EI KIRJOITA LAITTEELLE MITÄÄN. Se lukee kalenterin tallentaman
   toivepizzan, lausekkeen ja koetut luukut, mutta ei muuta niitä: kirjan
   lukeminen ei saa muuttaa lapsen kalenteria. Kirjassa tehty tehtävä elää
   muistissa vain sen ajan, kun sivu on auki. Itsetesti laskee kirjoitukset.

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
  function kuvaOsoite(nimi) { return 'kuvat/' + nimi; }

  function el(tag, luokka) {
    var e = document.createElement(tag);
    if (luokka) e.className = luokka;
    return e;
  }

  /* ------------------------------------------------ lapsen tiedot, vain luku
     ⚠️ Kokeessa EI lueta laitetta: koe ei saa riippua siitä, mitä koneella on. */
  function lue(nimi, oletus) {
    if (KOE) return oletus;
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
    lauseke: lue('-lauseke', null),
    kympit:  lista(lue('-kympit', []))
  };
  lapsi.toiveLuukusta2 = lapsi.koetut.indexOf(2) >= 0;   // P147, ks. `TEHTAVAT.lahja`
  /* Tehtävän ääni kuuluu, jos ääni on päällä kalenterissa tai lapsi on
     painanut kirjassa jotain kuuntelunappia. */
  var aaniPaalla = lue('-aani', false) === true;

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
    var nimet = [], rajat = [], alut = [], pala = 0;
    l.osat.forEach(function (o) {
      alut.push(nimet.length);        // mistä raidasta tämä osa alkaa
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
    return { nimet: nimet, rajat: rajat, alut: alut };
  }

  var soitossa = null;          // sen luukun päivä, jonka jono soi
  var soittoKerta = null;       // vanhentunut jono ei saa nollata uutta
  var soitto = null;            // { l, nimet, raita, hae }: mitä juuri nyt soi
  /* `osa`: jatka luukun tästä osasta (tehtävän jälkeen), muuten alusta. */
  function soitaLuukku(l, osa) {
    soitaRaidasta(l, osa ? luukunAanet(l).alut[osa] : 0, 0);
  }
  /* `kohta`: sekunnit raidan alusta. Kelaus tehdään, kun raidan kesto on
     luettu (`paivitaSoitin`), sillä sitä ennen selain ei osaa hypätä. */
  function soitaRaidasta(l, alku, kohta) {
    var a = luukunAanet(l);
    var nimet = a.nimet.slice(alku);
    if (!nimet.length) return;
    var oma = {};
    soittoKerta = oma;
    soitossa = l.paiva;
    soitto = { l: l, nimet: a.nimet, raita: alku, hae: kohta };
    lueKestot(a.nimet);
    NorsuAani.jono(nimet, function (nimi, i) {
      if (soittoKerta === oma) { soitto.raita = i + alku + 1; soitto.hae = 0; }
      return a.rajat.indexOf(i + alku) >= 0 ? 900 : 300;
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
    soitto = null;
    NorsuAani.katkaise();
    paivitaSoitin();
  }
  /* ------------------------------------------------------------ soitin */
  /* Marko 23.12.2026: «Se soitin voisi olla hyvin tässä kirjassa myös,
     että pystyisi kelaamaan halutun kohdan audiosta.»
     Kirjassa kertoja lukee koko luukun yhteen menoon, joten ura kattaa
     KOKO LUUKUN eikä yhtä äänitiedostoa kuten kalenterissa. Siihen
     tarvitaan jokaisen raidan kesto. Jos jokin kesto ei ole tiedossa,
     ura kattaa vain soivan raidan. */
  var kestot = {};                // raidan nimi -> sekunnit (puuttuva tiedosto 0)
  var kysytyt = {};
  function lueKestot(nimet) {
    if (KOE) return;              // päätön selain ei pura ääntä
    nimet.forEach(function (nimi) {
      if (kysytyt[nimi]) return;
      var a;
      try { a = new Audio(); } catch (e) { return; }
      kysytyt[nimi] = a;
      a.preload = 'metadata';
      a.addEventListener('loadedmetadata', function () {
        if (isFinite(a.duration)) kestot[nimi] = a.duration;
        paivitaSoitin();
      });
      a.addEventListener('error', function () { kestot[nimi] = 0; paivitaSoitin(); });
      a.src = NorsuAani.osoite(nimi);
    });
  }
  /* Uran sisältö juuri nyt: { kesto, sijainti, koko }. */
  function soittoTila() {
    var k = NorsuAani.kohta();
    var omassa = k && !k.valmis ? (soitto.hae || k.sijainti) : 0;
    var alkuun = 0, yht = 0, kaikki = true;
    soitto.nimet.forEach(function (nimi, i) {
      if (!(nimi in kestot)) { kaikki = false; return; }
      if (i < soitto.raita) alkuun += kestot[nimi];
      yht += kestot[nimi];
    });
    if (kaikki && yht > 0) return { kesto: yht, sijainti: Math.min(yht, alkuun + omassa), koko: true };
    return { kesto: k && isFinite(k.kesto) ? k.kesto : 0, sijainti: omassa, koko: false };
  }
  /* Luukun kohta sekunteina -> raita ja kohta sen sisällä. */
  function raitaKohdassa(nimet, sek) {
    for (var i = 0; i < nimet.length; i++) {
      var d = kestot[nimet[i]] || 0;
      if (d > 0 && (sek < d || i === nimet.length - 1)) return { raita: i, kohta: Math.min(sek, d) };
      sek -= d;
    }
    return { raita: 0, kohta: 0 };
  }
  function kelaaKohtaan(sek) {
    if (!soitto) return;
    var t = soittoTila();
    if (!t.kesto) return;
    /* Aivan loppuun ei hypätä: raita päättyisi heti ja soitin katoaisi. */
    sek = Math.max(0, Math.min(t.kesto - 1, sek));
    var p = t.koko ? raitaKohdassa(soitto.nimet, sek) : { raita: soitto.raita, kohta: sek };
    var k = NorsuAani.kohta();
    if (p.raita === soitto.raita && k && isFinite(k.kesto) && k.kesto > 0) {
      soitto.hae = 0;
      NorsuAani.kelaa(p.kohta / k.kesto);
      NorsuAani.jatka();
    } else {
      soitaRaidasta(soitto.l, p.raita, p.kohta);
    }
    paivitaSoitin();
  }

  var soitinEl = document.getElementById('soitin');
  var ura = soitinEl.querySelector('.soitin__ura');
  var veto = null;                // osuus 0–1, kun sormi on uralla
  /* ⚠️ KELAUS VASTA KUN SORMI NOUSEE. Vedon aikana liikkuu vain nuppi:
     raidan vaihto kesken vedon lataisi tiedostoja turhaan ja pätkisi. */
  function vetoKohta(ev) {
    var r = ura.getBoundingClientRect();
    veto = J.soitinOsuus(r.width, ev.clientX - r.left);
    paivitaSoitin();
  }
  ura.addEventListener('pointerdown', function (ev) {
    if (ura.setPointerCapture) { try { ura.setPointerCapture(ev.pointerId); } catch (e) {} }
    vetoKohta(ev);
    ev.preventDefault();
  });
  ura.addEventListener('pointermove', function (ev) { if (veto !== null) vetoKohta(ev); });
  ura.addEventListener('pointerup', function () {
    if (veto === null) return;
    var o = veto;
    veto = null;
    if (soitto) kelaaKohtaan(o * soittoTila().kesto);
  });
  ura.addEventListener('pointercancel', function () { veto = null; paivitaSoitin(); });
  ura.addEventListener('keydown', function (ev) {
    var askel = ev.key === 'ArrowRight' ? 5 : (ev.key === 'ArrowLeft' ? -5 : 0);
    if (!askel || !soitto) return;
    ev.preventDefault();          // muuten nuoli kääntäisi sivun
    kelaaKohtaan(soittoTila().sijainti + askel);
  });
  function taukoTaiJatko() {
    if (NorsuAani.tauolla()) NorsuAani.jatka(); else NorsuAani.tauko();
    paivitaKuuntele();
  }
  soitinEl.querySelector('.soitin__kytkin').addEventListener('click', taukoTaiJatko);

  function paivitaSoitin() {
    var soi = soitossa !== null && !!soitto;
    soitinEl.hidden = !soi;
    document.getElementById('selaus').classList.toggle('kirja__selaus--soi', soi);
    if (!soi) { veto = null; return; }
    /* Raita ladattu: hyppää kohtaan, johon lapsi kelasi. */
    var k = NorsuAani.kohta();
    if (soitto.hae && k && !k.valmis && NorsuAani.nimi() === soitto.nimet[soitto.raita]
        && isFinite(k.kesto) && k.kesto > 0) {
      var hae = soitto.hae;
      soitto.hae = 0;
      NorsuAani.kelaa(hae / k.kesto);
    }
    var tauolla = NorsuAani.tauolla();
    asetaKuvake(soitinEl.querySelector('.soitin__kytkin'), tauolla ? 'jatka' : 'tauko',
                tauolla ? 'Jatka' : 'Tauko');
    var t = soittoTila();
    var sij = veto !== null ? veto * t.kesto : t.sijainti;
    soitinEl.querySelector('.soitin__tay').style.width = (t.kesto ? 100 * sij / t.kesto : 0) + '%';
    var aika = t.kesto ? J.kello(sij) + ' / ' + J.kello(t.kesto) : '';
    soitinEl.querySelector('.soitin__aika').textContent = aika;
    ura.setAttribute('aria-valuemin', '0');
    ura.setAttribute('aria-valuemax', String(Math.round(t.kesto)));
    ura.setAttribute('aria-valuenow', String(Math.round(sij)));
    ura.setAttribute('aria-valuetext', aika);
  }

  /* Marko 23.12.2026: «Siinä saisi olla ne kuvakkeet esim. kuuntelulle.
     Eli mahd vähän tekstiä napeissa.» Nimi jää ruudunlukijalle ja
     hiiren vihjeeksi. */
  function asetaKuvake(n, nimi, selite) {
    if (n.getAttribute('data-kuvake') === nimi) return;
    n.setAttribute('data-kuvake', nimi);
    n.innerHTML = J.kuvake(nimi);
    n.setAttribute('aria-label', selite);
    n.title = selite;
  }
  function kuvakeNappi(luokka, nimi, selite, teko) {
    var n = el('button', 'nappi nappi--toinen kuvakenappi ' + luokka);
    n.type = 'button';
    asetaKuvake(n, nimi, selite);
    n.addEventListener('click', teko);
    return n;
  }
  function paivitaKuuntele() {
    Array.prototype.forEach.call(document.querySelectorAll('.kirjasivu__kuuntele'),
      function (n) {
        var paiva = parseInt(n.getAttribute('data-paiva'), 10);
        var tila = soitossa !== paiva ? 'kaiutin'
          : (NorsuAani.tauolla() ? 'jatka' : 'tauko');
        asetaKuvake(n, tila, { kaiutin: 'Kuuntele', jatka: 'Jatka', tauko: 'Tauko' }[tila]);
      });
    Array.prototype.forEach.call(document.querySelectorAll('.kirjavuoro__jatka'), function (n) {
      var paiva = parseInt(n.getAttribute('data-paiva'), 10);
      n.hidden = soitossa === paiva
        || n.closest('.kirjasivu').querySelector('.kirjasivu__kuuntele').hidden;
    });
    paivitaSoitin();
  }
  function kuunteleNappi(l) {
    var n = kuvakeNappi('kirjasivu__kuuntele', 'kaiutin', 'Kuuntele', function () {
      if (soitossa === l.paiva) {
        taukoTaiJatko();
        return;
      }
      /* ⚠️ AVAUS NAPAUTUKSEN SISÄLLÄ (P68 kohta 1): iOS sallii toiston
         vain oliolle, joka on avattu käyttäjän eleestä. */
      NorsuAani.avaa();
      aaniPaalla = true;
      soitaLuukku(l);
    });
    n.hidden = true;            // näkyviin vasta kun ääni on olemassa
    n.setAttribute('data-paiva', l.paiva);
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
    NorsuAani.onko(luukunAanet(l).nimet[0]).then(function (on) { n.hidden = !on; paivitaKuuntele(); });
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
    kuva.loading = 'lazy';            // vain näytettävä sivu latautuu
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

  /* ----------------------------------------------------------- tehtävä */
  /* Vuoron kohdalla on tarinan oma jatko ja nappi, joka avaa saman tehtävän
     kuin luukussa. Tarinan voi siis lukea tekemättä tehtävää (P10). */
  var avoin = null;               // auki oleva tehtävä, vain yksi kerrallaan

  /* Tehtävän kutsukuva (Marko 23.12.2026: «Tehtävistä saisi olla
     jonkinlaiset kuvat myös, että ne houkuttelisi tekemään ne tehtävät»).
     ⚠️ VAIN KALENTERIN OMIA KUVIA (P47), eikä kuva saa näyttää vastausta.
     Merkkijonot: esineet rivissä. Olio: rajaus päiväkuvasta osuuksina
     (vasen reuna, yläreuna, leveys), näkyvä alue on 5:3. */
  var KUTSUKUVAT = {
    kivet: ['lyhty-tehtava/lyhty-tehtava'],
    toivepizza: ['tayte-03', 'pizzapohja-tyhja', 'tayte-02'],
    ennuste: { kuva: 'luukku-02', x: .05, y: .6, w: .85 },
    valinta: { kuva: 'luukku-03', x: .1, y: .23, w: .88 },
    palat: { kuva: 'luukku-04', x: 0, y: .48, w: 1 },
    kymppi: { kuva: 'luukku-05', x: .15, y: .3, w: .8 },
    imurit: ['luukku-06-imurit'],
    paivat: ['luukku-07-paperi-yla'],
    jako: ['luukku-08-pala'],
    sienet: ['tayte-08', 'pizzapohja-tyhja', 'tayte-08'],
    laatikot: ['luukku-10-laatikko-1', 'luukku-10-laatikko-2', 'luukku-10-laatikko-3'],
    vaaka: { kuva: 'luukku-11', x: .12, y: .09, w: .88 },
    uuni: { kuva: 'luukku-12', x: .38, y: .2, w: .62 },
    ohjelmointi: ['luukku-13-robotti', 'luukku-13-jaa', 'luukku-13-sydan'],
    viivat: { kuva: 'luukku-14', x: .17, y: .04, w: .7 },
    lautaset: { kuva: 'luukku-15', x: .02, y: .7, w: .72 },
    valokuvat: ['luukku-16-aika3', 'luukku-16-aika1', 'luukku-16-aika4'],
    paristot: ['luukku-17-paneeli'],
    leikkaa: ['luukku-18-pizza'],
    arvopizzat: ['tayte-09', 'pizzapohja', 'tayte-05'],
    parit: { kuva: 'luukku-20', x: .15, y: .36, w: .85 },
    lampomittari: { kuva: 'luukku-21', x: 0, y: .02, w: .6 },
    kultasydan: ['luukku-22-sydan-sammunut'],
    kannut: ['luukku-23-kannu-3', 'luukku-23-kulho', 'luukku-23-kannu-5'],
    todisteet: { kuva: 'luukku-24', x: .3, y: .65, w: .7 },
    lahja: ['luukku-24-lahja-1']
  };
  function kutsukuva(o) {
    var k = KUTSUKUVAT[o.tehtava || o.laji];
    if (!k) return null;
    var d = el('span', 'kutsu__kuva' + (k.kuva ? ' kutsu__kuva--rajaus' : ''));
    (k.kuva ? [k.kuva] : k).forEach(function (nimi) {
      var kuva = document.createElement('img');
      kuva.alt = '';                 // nappi kertoo itse, mitä se tekee
      kuva.loading = 'lazy';
      kuva.src = kuvaOsoite(nimi + '.webp');
      // Kolmen desin kannu on pienempi kuin viiden (Marko 23.12.2026).
      if (nimi === 'luukku-23-kannu-3') kuva.className = 'kutsu__pieni';
      if (k.kuva) {
        kuva.style.width = 100 / k.w + '%';
        kuva.style.left = -100 * k.x / k.w + '%';
        kuva.style.top = -250 * k.y / k.w + '%';   // kuva 2:3, alue 5:3
      }
      d.appendChild(kuva);
    });
    return d;
  }

  function vuoroKohta(l, o, i) {
    var kohta = el('div', 'kirjavuoro');
    var lepo = el('div', 'kirjavuoro__lepo');
    /* Ainoa tekstinappi tarinan keskellä: tehtävälle ei ole kuvaketta,
       jonka lapsi tuntisi. */
    var tee = el('button', 'kutsu kirjavuoro__nappi');
    tee.type = 'button';
    var kuva = kutsukuva(o);
    if (kuva) tee.appendChild(kuva);
    var sana = el('span', 'nappi kutsu__sana');
    sana.textContent = 'Tee tehtävä';
    tee.appendChild(sana);
    tee.addEventListener('click', function () { avaaTehtava(kohta, l, o, i); });
    lepo.appendChild(tee);
    // Kutsu ensin, tarinan oma jatko vasta sen jälkeen.
    var t = kuittaus(l, o);
    if (t) lepo.appendChild(kuittausRivi(t));
    kohta.appendChild(lepo);
    return kohta;
  }

  /* Tehtävä vaientaa kertojan, joten sen jälkeen on kaiutin, joka jatkaa
     tarinaa tästä kohdasta (Marko 23.12.2026: «tehtävän jälkeen ei ole
     nappia, jolla äänen saisi taas päälle»). Piilossa, kun kertoja puhuu. */
  function jatkoNappi(l, i) {
    var n = kuvakeNappi('kirjavuoro__jatka', 'kaiutin', 'Jatka tarinan kuuntelua', function () {
      NorsuAani.avaa();
      aaniPaalla = true;
      soitaLuukku(l, i + 1);
    });
    n.setAttribute('data-paiva', l.paiva);
    return n;
  }

  function avaaTehtava(kohta, l, o, i) {
    suljeTehtava();
    var oma = { kohta: kohta, l: l, i: i, ohje: null, kuunteli: soitossa === l.paiva };
    lopetaAani();
    NorsuAani.avaa();             // napautuksen sisällä (P68 kohta 1)
    Array.prototype.slice.call(kohta.children, 1).forEach(function (x) { x.remove(); });
    avoin = oma;
    kohta.firstChild.hidden = true;

    var kaari = el('section', 'vuoro');
    kaari.setAttribute('aria-label', 'Sinun vuorosi');
    /* Ohje, sen kaiutin ja rasti samalla rivillä kuten luukussa. */
    var rivi = el('div', 'kirjavuoro__ylarivi');
    var ohje = el('p', 'vuoro__ohje');
    ohje.textContent = o.ohje || '';
    rivi.appendChild(ohje);
    oma.nappi = kuvakeNappi('kirjavuoro__ohjeaani', 'kaiutin', 'Kuuntele ohje', function () {
      aaniPaalla = true;
      lopetaAani();
      NorsuAani.avaa();
      NorsuAani.soita(oma.ohje);
    });
    oma.nappi.hidden = true;      // näkyviin, kun ohjeen ääni on olemassa
    rivi.appendChild(oma.nappi);
    rivi.appendChild(kuvakeNappi('kirjavuoro__sulje', 'sulje', 'Palaa tarinaan', suljeTehtava));
    kaari.appendChild(rivi);
    var paikka = el('div');
    kaari.appendChild(paikka);
    kohta.appendChild(kaari);

    window.TEHTAVAT[o.tehtava || o.laji](paikka, o, l, function (teko) {
      if (avoin !== oma) return;  // tehtävä suljettiin sillä välin
      /* Sama sopimus kuin kalenterissa (`lisaaVuoro`): merkkijono tai
         `{ teko, kuittaus }`, ja Event-olio (`type`) ohitetaan. */
      var kuittausTeksti = o.kuittaus, kuvaus = null;
      if (typeof teko === 'string') kuvaus = teko;
      else if (teko && typeof teko === 'object' && teko.type === undefined) {
        if (teko.kuittaus) kuittausTeksti = teko.kuittaus;
        if (typeof teko.teko === 'string') kuvaus = teko.teko;
      }
      avoin = null;
      lopetaAani();
      J.tiivistaVuoro(kaari, kuittausTeksti, kuvaus);
      var jalki = el('div', 'kirjavuoro__jalki');
      jalki.appendChild(jatkoNappi(l, i));
      jalki.appendChild(kuvakeNappi('kirjavuoro__uudelleen', 'uudelleen', 'Tee uudelleen',
        function () { avaaTehtava(kohta, l, o, i); }));
      kohta.appendChild(jalki);
      paivitaKuuntele();
      try { kaari.scrollIntoView({ block: 'nearest' }); } catch (e) {}
      /* Lapsi kuunteli, kun hän aloitti tehtävän: kertoja jatkaa siitä. */
      if (oma.kuunteli) soitaLuukku(l, i + 1);
    }, apuvalineet(oma));
    try { kaari.scrollIntoView({ block: 'start' }); } catch (e) {}
  }
  function suljeTehtava() {
    var a = avoin;
    if (!a) return;
    avoin = null;
    lopetaAani();
    a.kohta.lastChild.remove();
    var lepo = a.kohta.firstChild;
    lepo.hidden = false;
    if (!lepo.querySelector('.kirjavuoro__jatka')) lepo.appendChild(jatkoNappi(a.l, a.i));
    paivitaKuuntele();
  }

  /* Sama rajapinta kuin `kalenteri.js`:n `apuvalineet`. ⚠️ `tallenna*`
     muuttaa vain kirjan omaa muistia, ei laitetta (ks. alku). */
  function apuvalineet(oma) {
    function aaneen() { return aaniPaalla && avoin === oma; }
    return {
      taytteet: T.taytteet,
      toive: function () { return lapsi.toive; },
      tallennaToive: function (arvot) {
        lapsi.toive = arvot.slice();
        lapsi.toiveLuukusta2 = !!(oma.l && oma.l.paiva === 2);
        paivitaTekstit();
      },
      toiveLuukusta2: function () { return lapsi.toiveLuukusta2; },
      soitaNappi: function (nimi) {
        aaniPaalla = true;
        lopetaAani();
        NorsuAani.avaa();
        return NorsuAani.soita(nimi);
      },
      tallennaLauseke: function (x) { lapsi.lauseke = x; paivitaTekstit(); },
      lueKympit: function () { return lapsi.kympit.slice(); },
      tallennaKympit: function (x) { lapsi.kympit = x.slice(); },
      luettelo: J.luettelo,
      isoAlku: J.isoAlku,
      // Jälkeen-kuva on kirjassa omalla aukeamallaan heti tehtävän perässä.
      naytaJalkeen: function (sitten) { sitten(); },
      rauhallinen: function () {
        return !!(window.matchMedia
          && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      },
      soitaSanat: function (nimet) {
        if (!aaneen() || !nimet || !nimet.length) return false;
        return NorsuAani.jono(nimet, function (nimi, i) {
          return i === nimet.length - 2 ? 300 : 100;
        }, 400);
      },
      onkoAani: function (nimi) {
        return nimi ? NorsuAani.onko(nimi) : Promise.resolve(false);
      },
      soitaOhje: function (nimi) {
        if (!nimi || avoin !== oma) return Promise.resolve(false);
        oma.ohje = nimi;
        return NorsuAani.onko(nimi).then(function (on) {
          if (!on || avoin !== oma || oma.ohje !== nimi) return false;
          oma.nappi.hidden = false;
          return aaneen() ? NorsuAani.soita(nimi) : false;
        });
      }
    };
  }

  /* Tarinan tekstit, joissa on lapsen toive tai lauseke, seuraavat
     kirjassa tehtyä tehtävää. */
  var paikkamerkilliset = [];
  function kirjoita(d, html) {
    if (html.indexOf('{') >= 0) paikkamerkilliset.push({ el: d, html: html });
    d.innerHTML = J.korvaa(html, lapsi.toive, lapsi.lauseke);
  }
  function paivitaTekstit() {
    paikkamerkilliset.forEach(function (x) {
      x.el.innerHTML = J.korvaa(x.html, lapsi.toive, lapsi.lauseke);
    });
  }

  /* Aukeama: kuva vasemmalla sivulla, teksti oikealla. Puhelimella
     päällekkäin samassa järjestyksessä (kirja.html). */
  function aukeama(s) {
    var a = el('div', 'aukeama');
    var kuvat = el('div', 'aukeama__kuvat');
    var teksti = el('div', 'aukeama__teksti');
    a.appendChild(kuvat);
    a.appendChild(teksti);
    s.appendChild(a);
    return { kuvat: kuvat, teksti: teksti };
  }

  function luukkuSivu(l) {
    var s = el('section', 'kirjasivu kirjasivu--luukku');
    s.id = 'luukku-' + l.paiva;
    s.setAttribute('data-paiva', l.paiva);
    s.setAttribute('aria-labelledby', 'otsikko-' + l.paiva);
    var a = aukeama(s);
    if (l.kuva) a.kuvat.appendChild(kuvaKaari(kuvaOsoite(l.kuva), l.otsikko, l.kyltti));

    /* P55: tunniste «Luukku N: Nimi» joka paikassa, myös tässä. */
    var h = el('h2', 'otsikko kirjasivu__otsikko');
    h.id = 'otsikko-' + l.paiva;
    var tunnus = el('span', 'luukkutunnus');
    tunnus.textContent = 'Luukku ' + l.paiva + ':';
    h.appendChild(tunnus);
    h.appendChild(document.createTextNode(' ' + l.otsikko));
    var otsikkorivi = el('div', 'kirjasivu__otsikkorivi');
    otsikkorivi.appendChild(h);
    otsikkorivi.appendChild(kuunteleNappi(l));
    a.teksti.appendChild(otsikkorivi);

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
        kirjoita(d, o.html);
        a.teksti.appendChild(d);
      } else if (o.laji === 'vuoro') {
        a.teksti.appendChild(vuoroKohta(l, o, i));
        if (i === viimeinen && l.kuvaJalkeen) {
          var j = kuvaKaari(kuvaOsoite(l.kuvaJalkeen), l.otsikko, null);
          j.classList.add('kirjasivu__jalkeen');
          a = aukeama(s);               // muutos kääntää uuden aukeaman
          a.kuvat.appendChild(j);
          /* P142: kalenterissa kuva vaihtuu kesken tarinaosan (luukku 22,
             hologrammin kaksi muistoa). Kirjassa ja tulosteessa molemmat
             kuvat ovat peräkkäin, ensimmäinen ensin. */
          if (l.kuvanvaihto) {
            var j2 = kuvaKaari(kuvaOsoite(l.kuvanvaihto.kuva), l.otsikko, null);
            j2.classList.add('kirjasivu__jalkeen');
            a.kuvat.appendChild(j2);
            a.kuvat.classList.add('aukeama__kuvat--kaksi');
          }
        }
      } else if (o.laji === 'koukku') {
        // P18: koukku luukun lopussa myös kirjassa.
        var k = el('div', 'koukku');
        kirjoita(k, o.html);
        a.teksti.appendChild(k);
      }
    });
    return s;
  }

  /* Rakentaa luukkusivut ennen `ennen`-elementtiä (Tekijät). */
  function rakennaSivut(sailio, ennen, luukut) {
    var uudet = [];
    luukut.forEach(function (l) {
      var s = luukkuSivu(l);
      sailio.insertBefore(s, ennen);
      uudet.push(s);
    });
    return uudet;
  }

  function mukanaTeksti(n) {
    if (n === 0) return 'Kirjan ensimmäinen luukku aukeaa 1. joulukuuta.';
    if (n >= T.luukut.length) {
      return 'Kirjassa on koko tarina, kaikki ' + n + ' luukkua.';
    }
    return 'Kirjassa on ' + n + (n === 1 ? ' luukku' : ' luukkua')
      + '. Uusi luukku tulee mukaan, kun se aukeaa kalenterissa.';
  }

  /* ------------------------------------------------------------- selaus */
  asetaKuvake(document.getElementById('edellinen'), 'vasen', 'Edellinen');
  asetaKuvake(document.getElementById('seuraava'), 'oikea', 'Seuraava');
  var sivutEl = document.getElementById('sivut');
  var kansi = document.getElementById('kansi');
  var tekijat = document.getElementById('tekijat');
  var edellinen = document.getElementById('edellinen');
  var seuraava = document.getElementById('seuraava');
  var sivunro = document.getElementById('sivunro');
  var aloita = document.getElementById('aloita');
  var toiminnot = document.getElementById('toiminnot');
  var tulosta = document.getElementById('tulosta');

  var auki = aukiLuukut();
  var luukkuSivut = rakennaSivut(sivutEl, tekijat, auki);
  var sivut = [kansi].concat(luukkuSivut, [tekijat]);
  var nyt = 0;

  function nayta(i, vierita) {
    i = Math.max(0, Math.min(sivut.length - 1, i));
    // ⚠️ Ääni kuuluu sivulleen: kertoja ei saa jatkaa toisen luukun päällä.
    if (i !== nyt) { suljeTehtava(); lopetaAani(); }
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
    // Näkyvän aukeaman kuvat heti, myös alempi: `lazy` jätti ne hetkeksi tyhjiksi.
    Array.prototype.forEach.call(s.querySelectorAll('.kirjasivu__kuva'), function (k) {
      k.loading = 'eager';
    });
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
    // Nuolet ovat tehtävässä tehtävän (esim. luukun 21 mittari).
    if (ev.defaultPrevented || (ev.target.closest && ev.target.closest('.kirjavuoro .vuoro'))) return;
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
    suljeTehtava();               // paperille tulee tarinan oma jatko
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

  if (!siirryTunnukseen(location.hash.slice(1))) nayta(0, false);

  /* ----------------------------------------------------------- itsetesti */
  var api = {
    lapsi: lapsi, aukiLuukut: aukiLuukut, kuittaus: kuittaus,
    luukunAanet: luukunAanet, luukkuSivu: luukkuSivu, rakennaSivut: rakennaSivut,
    mukanaTeksti: mukanaTeksti, nayta: nayta, apuvalineet: apuvalineet,
    siirryTunnukseen: siirryTunnukseen, soitaLuukku: soitaLuukku,
    kestot: kestot, raitaKohdassa: raitaKohdassa, kelaaKohtaan: kelaaKohtaan,
    valmisteleTuloste: valmisteleTuloste,
    lue: lue, sivut: sivut,
    nyt: function () { return nyt; },
    paivitaSoitin: paivitaSoitin, paivitaKuuntele: paivitaKuuntele, lopetaAani: lopetaAani,
    soitossa: function () { return soitossa; },
    avoin: function () { return avoin; }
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
      var eka = s.querySelector('.aukeama:first-child > .aukeama__kuvat:first-child > :first-child');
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
      vaite(s.querySelectorAll('.aukeama').length === (l.kuvaJalkeen ? 2 : 1),
            'luukku ' + l.paiva + ': aukeamia ' + s.querySelectorAll('.aukeama').length);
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
        var vikaTeksti = s.lastElementChild && s.lastElementChild.querySelector('.aukeama__teksti');
        vaite(vikaTeksti && vikaTeksti.lastElementChild.classList.contains('koukku'),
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

    /* 11 · jokainen tehtävä avautuu kirjassa, ja siitä pääsee takaisin
       tarinaan (Marko 23.12.2026). Kiinni jäänyt heitto on vika. */
    var heitot = [];
    var heittoKorva = function (ev) { heitot.push(ev.message); };
    window.addEventListener('error', heittoKorva);
    var tehtavia = 0;
    luukut.forEach(function (l) {
      K.siirryTunnukseen('luukku-' + l.paiva);
      var s = document.getElementById('luukku-' + l.paiva);
      var kohdat = s.querySelectorAll('.kirjavuoro');
      vaite(kohdat.length === l.osat.filter(function (o) { return o.laji === 'vuoro'; }).length,
            'luukku ' + l.paiva + ': tehtäväkohtia ' + kohdat.length);
      Array.prototype.forEach.call(kohdat, function (kohta) {
        tehtavia++;
        var nappi = kohta.querySelector('.kirjavuoro__nappi');
        vaite(!!nappi.querySelector('.kutsu__kuva img'), 'luukku ' + l.paiva + ': tehtävällä ei ole kuvaa');
        try { nappi.click(); } catch (e) { heitot.push(e.message); }
        var kortti = kohta.querySelector('.vuoro:not(.vuoro--tehty)');
        vaite(!!kortti && kortti.children[1] && kortti.children[1].children.length > 0
              && !nakyy(kohta.firstChild),
              'luukku ' + l.paiva + ': tehtävä ei avaudu kirjassa');
        var takaisin = kortti && kortti.querySelector('.kirjavuoro__sulje');
        if (takaisin) takaisin.click();
        vaite(kohta.children.length === 1 && nakyy(kohta.firstChild) && !K.avoin(),
              'luukku ' + l.paiva + ': «Palaa tarinaan» ei sulje tehtävää');
      });
    });
    /* Paperille tulee tarinan oma jatko, vaikka tehtävä olisi auki tai tehty. */
    var tulostus = Array.prototype.some.call(document.styleSheets, function (a) {
      try {
        return Array.prototype.some.call(a.cssRules, function (r) {
          return r.media && r.media.mediaText === 'print' && r.cssText.indexOf('.kirjavuoro > .vuoro') >= 0;
        });
      } catch (e) { return false; }
    });
    vaite(tulostus, 'tehtäväpaneeli tulostuu paperille');
    K.siirryTunnukseen('luukku-23');
    var kannu3 = document.querySelector('.kutsu img[src*="kannu-3"]');
    vaite(!!kannu3 && getComputedStyle(kannu3).transform.indexOf('matrix(0.8,') === 0,
          'kolmen desin kannu ei ole kortissa pienempi');
    vaite(tehtavia >= 25, 'kirjassa avattiin vain ' + tehtavia + ' tehtävää');

    /* 12 · tehtävä loppuun asti: kuittaus, tuotos, uudelleen, ja kertoja
       jatkaa seuraavasta osasta, jos lapsi kuunteli. */
    var l23 = luukut[22], s23 = document.getElementById('luukku-23');
    var q = function (x) { return s23.querySelector(x); };
    K.siirryTunnukseen('luukku-23');
    var jonoOli = NorsuAani.jono, jonossa = [];
    NorsuAani.jono = function (nimet) { jonossa.push(nimet.slice()); return new Promise(function () {}); };
    try {
      K.soitaLuukku(l23);
      vaite(q('.kirjasivu__kuuntele').getAttribute('data-kuvake') === 'tauko',
            'kuuntelunappi ei vaihdu taukoon, kun kertoja puhuu');
      q('.kirjavuoro__nappi').click();
      vaite(K.soitossa() === null, 'kertoja puhuu tehtävän päällä');
      vaite(q('.kirjasivu__kuuntele').getAttribute('data-kuvake') === 'kaiutin',
            'kaiutin ei palaa, kun kertoja vaikenee');
      var kannu = function (n) { return q('.kannut__kannu[data-kannu="' + n + '"]'); };
      var kaada = function (a, b) { a.click(); b.click(); };
      var tyhjaa = function () { kannu(3).parentNode.querySelector('.kannut__tyhjenna').click(); };
      kaada(kannu(5), q('.kannut__hana')); kaada(kannu(5), kannu(3)); tyhjaa();
      kaada(kannu(5), kannu(3)); kaada(kannu(5), q('.kannut__hana')); kaada(kannu(5), kannu(3));
      kaada(kannu(5), q('.kannut__kulho'));
      q('.nappi--lopeta').click();
      var tehty = q('.kirjavuoro > .vuoro--tehty');
      vaite(!!tehty && teksti(tehty.querySelector('.vuoro__kuittaus')) === l23.osat[1].kuittaus
            && !!tehty.querySelector('.vuoro__tuotos .kannut__kulho') && !tehty.querySelector('button'),
            'luukku 23: tehty tehtävä ei tiivisty kuittaukseksi kirjassa');
      vaite(jonossa.length === 2 && jonossa[1][0] === 'luukku-23-b',
            'kertoja ei jatka tehtävän jälkeen b-osasta (' + (jonossa[1] || []).join(',') + ')');
      // Kaiutin tehtävän jälkeen: piilossa kertojan puhuessa, muuten jatkaa b-osasta.
      q('.kirjasivu__kuuntele').hidden = false;
      K.paivitaKuuntele();
      var jatko = q('.kirjavuoro__jalki .kirjavuoro__jatka');
      vaite(!!jatko && !nakyy(jatko), 'jatkokaiutin näkyy, vaikka kertoja puhuu');
      K.lopetaAani();
      K.paivitaKuuntele();
      vaite(!!jatko && nakyy(jatko), 'tehdyn tehtävän jälkeen ei ole kaiutinta');
      if (jatko) jatko.click();
      vaite(jonossa.length === 3 && jonossa[2][0] === 'luukku-23-b',
            'jatkokaiutin ei jatka tehtävän jälkeisestä osasta');
      q('.kirjavuoro__uudelleen').click();
      vaite(!!K.avoin() && !!q('.kirjavuoro .vuoro:not(.vuoro--tehty) .kannut')
            && !q('.kirjavuoro > .vuoro--tehty'), '«Tee uudelleen» ei avaa tehtävää alusta');
      var ennenNuolta = K.nyt();
      kannu(3).dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
      vaite(K.nyt() === ennenNuolta, 'nuolinäppäin kääntää sivun kesken tehtävän');
      q('.kirjavuoro__sulje').click();
      vaite(nakyy(q('.kirjavuoro__lepo .kirjavuoro__jatka')), 'rastin jälkeen ei ole kaiutinta');
      q('.kirjavuoro__nappi').click();
      K.nayta(K.nyt() - 1, false);
      vaite(!K.avoin() && !q('.kirjavuoro .kannut'), 'tehtävä jää auki, kun sivu vaihtuu');
    } finally { NorsuAani.jono = jonoOli; }

    /* Soitin: ura kattaa koko luukun, ja kelaus osuu oikeaan raitaan ja
       kohtaan. Päätön selain ei soita, joten soitto on korvattu. */
    var N = { jono: NorsuAani.jono, kohta: NorsuAani.kohta, kelaa: NorsuAani.kelaa,
              nimi: NorsuAani.nimi, jatka: NorsuAani.jatka };
    var jonot = [], kelaukset = [], jatkoja = 0, nytSoi = null;
    var sEl = document.getElementById('soitin'), uraEl = sEl.querySelector('.soitin__ura');
    var tayte = function () { return parseFloat(sEl.querySelector('.soitin__tay').style.width); };
    try {
      NorsuAani.jono = function (nimet) { jonot.push(nimet.slice()); return new Promise(function () {}); };
      NorsuAani.kohta = function () { return nytSoi; };
      NorsuAani.nimi = function () { return nytSoi && nytSoi.nimi; };
      NorsuAani.kelaa = function (o) { kelaukset.push(o); return true; };
      NorsuAani.jatka = function () { jatkoja++; };
      K.siirryTunnukseen('luukku-23');
      vaite(!nakyy(sEl), 'soitin näkyy, vaikka mitään ei soi');
      K.kestot['luukku-23-a'] = 100; K.kestot['luukku-23-b'] = 200; K.kestot['luukku-23-koukku'] = 20;
      nytSoi = { nimi: 'luukku-23-a', sijainti: 32, kesto: 100 };
      K.soitaLuukku(l23);
      vaite(nakyy(sEl), 'soitin ei näy, kun kertoja puhuu');
      vaite(Math.abs(tayte() - 10) < .01
            && sEl.querySelector('.soitin__aika').textContent === '0:32 / 5:20',
            'soittimen ura ei kata koko luukkua (' + tayte() + ' %)');
      // saman raidan sisällä
      K.kelaaKohtaan(50);
      vaite(jonot.length === 1 && kelaukset[0] === .5 && jatkoja === 1,
            'kelaus saman raidan sisällä ei osu (' + kelaukset.join() + ')');
      // sormella toiseen raitaan: 200 s = b-raidan 100 s
      var ur = uraEl.getBoundingClientRect();
      var sormi = function (tyyppi, osuus) {
        uraEl.dispatchEvent(new PointerEvent(tyyppi, { bubbles: true, cancelable: true, pointerId: 1,
          clientX: ur.left + ur.width * osuus, clientY: ur.top + 5 }));
      };
      sormi('pointerdown', .3); sormi('pointermove', .625);
      vaite(Math.abs(tayte() - 62.5) < .5 && jonot.length === 1, 'nuppi ei seuraa sormea tai kelaa jo vedon aikana');
      nytSoi = { nimi: 'luukku-23-b', sijainti: 0, kesto: NaN };
      sormi('pointerup', .625);
      vaite(jonot.length === 2 && jonot[1][0] === 'luukku-23-b' && jonot[1].length === 2,
            'kelaus toiseen raitaan ei vaihda raitaa');
      vaite(kelaukset.length === 1, 'kelaus yritetään ennen kuin raidan kesto on tiedossa');
      nytSoi = { nimi: 'luukku-23-b', sijainti: 0, kesto: 200 };
      uraEl.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }));
      vaite(K.nyt() === 23 && Math.abs(kelaukset[kelaukset.length - 1] - 105 / 200) < .01,
            'nuoli uralla ei kelaa viittä sekuntia (' + kelaukset.join() + ')');
      K.soitaLuukku(l23);
      nytSoi = { nimi: 'luukku-23-b', sijainti: 0, kesto: NaN };
      K.kelaaKohtaan(200);
      kelaukset = [];
      nytSoi = { nimi: 'luukku-23-b', sijainti: 0, kesto: 200 };
      K.paivitaSoitin();
      vaite(kelaukset.length === 1 && kelaukset[0] === .5, 'raidan vaihto ei hyppää valittuun kohtaan');
      var viime = K.raitaKohdassa(['luukku-23-a', 'luukku-23-b', 'luukku-23-koukku'], 319);
      vaite(viime.raita === 2 && viime.kohta === 19, 'luukun loppu ei osu koukkuun');
      // yksi kesto puuttuu: ura kattaa vain soivan raidan
      delete K.kestot['luukku-23-koukku'];
      nytSoi = { nimi: 'luukku-23-b', sijainti: 50, kesto: 200 };
      K.paivitaSoitin();
      vaite(Math.abs(tayte() - 25) < .01, 'ura on väärin, kun kaikkia kestoja ei tiedetä');
      K.nayta(K.nyt() - 1, false);
      vaite(!nakyy(sEl), 'soitin jää näkyviin, kun sivu vaihtuu');
    } finally {
      for (var nn in N) NorsuAani[nn] = N[nn];
      Object.keys(K.kestot).forEach(function (x) { delete K.kestot[x]; });
    }

    /* Napit ovat kuvakkeita, ja jokaisella on silti nimi (Marko 23.12.2026). */
    var kuvakkeet = document.querySelectorAll('.kuvakenappi');
    vaite(kuvakkeet.length >= luukut.length + 2, 'kuvakenappeja vain ' + kuvakkeet.length);
    Array.prototype.forEach.call(kuvakkeet, function (n) {
      vaite(!!n.querySelector('svg path, svg rect') && teksti(n) === '',
            'napissa on tekstiä eikä kuvaketta: ' + n.className);
      vaite(!!n.getAttribute('aria-label'), 'kuvakenapilla ei ole nimeä: ' + n.className);
    });

    /* Kirjassa valittu toivepizza näkyy heti tarinassa, muttei laitteella. */
    var apu = K.apuvalineet({});
    /* P147: kirja tietää, tehtiinkö toive luukussa 2 vai vasta luukussa 24. */
    [2, 24].forEach(function (p) {
      var a = K.apuvalineet({ l: { paiva: p } });
      a.tallennaToive([3]);
      vaite(a.toiveLuukusta2() === (p === 2), 'kirja: luukussa ' + p + ' tehdyn toiveen alkuperä on väärä');
    });
    var sOli = NorsuAani.soita, soiNappi = [];
    NorsuAani.soita = function (n) { soiNappi.push(n); return Promise.resolve(true); };
    apu.soitaNappi('kysymys-24-1');
    NorsuAani.soita = sOli;
    vaite(soiNappi.join(',') === 'kysymys-24-1', 'kirja: kysymyksen kaiutin ei soi');
    apu.tallennaToive([T.taytteet[2].arvo, T.taytteet[0].arvo]);
    vaite(teksti(document.getElementById('luukku-2')).indexOf(J.luettelo(K.lapsi.toive)) >= 0,
          'kirjassa valittu toive ei näy luukun 2 tarinassa');
    K.lapsi.toive = null;
    apu.tallennaToive([]);
    K.lapsi.toive = null;
    window.removeEventListener('error', heittoKorva);
    vaite(heitot.length === 0, 'tehtävä kaatui kirjassa: ' + heitot.slice(0, 3).join(' | '));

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
      && !k.classList.contains('kirja__logo')
      && !k.closest('.kutsu');       // kutsukuvat eivät tulostu
  });
  vaite(irrallaan.length === 0, 'kuva kuvakehyksen ulkopuolella jää tulosteeseen webp:nä: '
        + irrallaan.map(function (k) { return k.getAttribute('src'); }).join(', '));
  /* 15 · aukeama oikeassa leveydessä: kuva tekstin vieressä leveällä
     ruudulla, päällä puhelimella (Marko 23.12.2026). */
  function mittaaAukeama(lev, kork, paiva) {
    return new Promise(function (valmis) {
      var f = document.createElement('iframe');
      f.style.cssText = 'position:absolute;left:0;top:0;border:0;width:' + lev + 'px;height:' + kork + 'px';
      f.addEventListener('load', function () {
        var d = f.contentDocument, w = f.contentWindow;
        // Ei osoitteen #:lla: selaimen oma vieritys osuisi välillä mittaukseen.
        w.KIRJA.siirryTunnukseen('luukku-' + paiva);
        var a = d.querySelectorAll('.kirjasivu--nyt .aukeama');
        var nimi = 'aukeama ' + lev + ' px, luukku ' + paiva + ': ';
        w.scrollTo(0, 0);
        Array.prototype.forEach.call(a, function (x) {
          var k = x.firstChild, t = x.lastChild;
          var kr = k.getBoundingClientRect(), tr = t.getBoundingClientRect();
          if (lev >= 760) {
            vaite(kr.right <= tr.left + 1 && Math.abs(kr.top - tr.top) < 2 && tr.width >= 320,
                  nimi + 'kuva ei ole tekstin vieressä (' + [kr.right, tr.left, kr.top, tr.top, tr.width, w.scrollY].map(Math.round).join(' ') + ')');
            vaite(w.getComputedStyle(k).position === 'sticky', nimi + 'kuva ei pysy näkyvissä');
            vaite(kr.height + 16 <= kork - d.getElementById('selaus').offsetHeight,
                  nimi + 'kuva ei mahdu ruutuun (' + Math.round(kr.height) + ' px)');
          } else {
            vaite(kr.bottom <= tr.top + 1, nimi + 'kuva ei ole tekstin yläpuolella');
          }
        });
        vaite(a.length > 0, nimi + 'aukeamaa ei löydy');
        if (lev >= 760) {
          vaite(d.getElementById('selaus').getBoundingClientRect().bottom <= kork + 1,
                nimi + 'selausnapit eivät ole näkyvissä');
        }
        vaite(d.documentElement.scrollWidth <= lev, nimi + 'sivu vuotaa vaakaan');
        f.remove();
        valmis();
      });
      f.src = 'kirja.html?kaikki=1';
      document.body.appendChild(f);
    });
  }
  mittaaAukeama(1200, 800, 22).then(function () { return mittaaAukeama(820, 1180, 23); })
    .then(function () { return mittaaAukeama(390, 800, 24); })
    .then(function () {
      // Jokainen kutsukuva on olemassa: väärä nimi jättäisi kortin tyhjäksi.
      return Promise.all(Array.prototype.map.call(document.querySelectorAll('.kutsu img'), function (k) {
        return new Promise(function (valmis) {
          var i = new Image();
          i.onload = valmis;
          i.onerror = function () { vaite(false, 'kutsukuva puuttuu: ' + k.getAttribute('src')); valmis(); };
          i.src = k.src;
        });
      }));
    })
    .then(function () { return K.valmisteleTuloste(); }).then(function () {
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
