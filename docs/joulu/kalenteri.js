/* Pizza Love -joulukalenteri 2026: tarina, kuva ja pieni lasku.
 *
 * 🔵 Marko 29.11.2026: «Uusi korvaa vanhan /joulu/-sivun.» Tässä osoitteessa
 * oli 3.11.–29.11. kalenteri, jonka luukut antoivat kortti- ja lautapelin
 * oikeita pulmia. Se koneisto on tallessa (`tyokalut/joulupulmat.py`,
 * `tyokalut/joulupulmat.js`) eikä tämä sivu lataa sitä.
 *
 * SISÄLTÖ TULEE DATASTA, EI TÄSTÄ TIEDOSTOSTA. `luukut.js` generoidaan
 * `sisalto/joulukalenteri-fi.json`:sta työkalulla `tyokalut/joulukalenteri.py`.
 *
 * ⚠️ AVATTU LUUKKU EI MENE ENÄÄ KIINNI. Vanha sivu kysyi vain päivämäärää,
 * jolloin koko kalenteri olisi lukkiutunut 1.1. — ja tämä on tarina, jonka
 * lapsi haluaa lukea uudelleen. Siksi `avautunut` kysyy kahta asiaa.
 *
 * ⚠️ MINIPELIN SUUNNITELMA EI NÄY LAPSELLE. Viidessä luukussa on
 * `peliajatus`, esimerkiksi «vedä sopiva määrä kinkkupaloja». Peliä ei ole
 * rakennettu, ja suunnitelman näyttäminen lupaisi jotain mitä luukun takana
 * ei ole. Se näkyy vain esikatselussa (`?kaikki=1`).
 */
(function () {
  'use strict';

  /* Luukkujen paikat pelilaudalla, % laudan leveydestä ja korkeudesta.
     Peritty pulmakalenterista 3.11.2026 — mitattua työtä, ei arvattua.
     Pyörä (oikea yläkulma) ja varastopylpyrät (alalaita) on jätetty vapaaksi. */
  var PAIKAT = [
    [4.5, 11], [13.2, 8.5], [22.6, 12], [31.8, 9],
    [41.2, 11.5], [50.4, 8.5], [59.8, 12], [69.0, 9.5],
    [4.0, 30], [13.0, 33], [22.4, 29], [31.6, 32.5],
    [41.0, 29.5], [50.2, 33], [59.6, 30], [68.8, 32.5],
    [4.5, 50], [13.2, 47], [22.6, 50.5], [31.8, 47.5],
    [41.2, 50], [50.4, 47], [59.8, 50.5], [69.0, 47.5]
  ];

  /* ⚠️ OMA AVAIN. Vanha kalenteri tallensi avaimeen `pizzalove-joulu-2026`
     eri muotoisen tilan (löydetyt lausekkeet). Saman avaimen uusiokäyttö
     olisi lukenut vanhaa muotoa uutena — hiljainen vika. */
  var AVAIN = 'pizzalove-joulukalenteri-2026';

  var tila = { avatut: lue(AVAIN + '-avatut', []),
               ratkaistut: lue(AVAIN + '-ratkaistut', []) };

  function lue(avain, oletus) {
    try {
      var x = localStorage.getItem(avain);
      return x ? JSON.parse(x) : oletus;
    }
    catch (e) { return oletus; }      /* yksityinen selaus: ei ole vika */
  }
  function kirjoita(avain, arvo) {
    try { localStorage.setItem(avain, JSON.stringify(arvo)); } catch (e) {}
  }

  function kaikkiAuki() { return /[?&]kaikki=1/.test(location.search); }

  function avattu(paiva) { return tila.avatut.indexOf(paiva) >= 0; }
  function ratkaistu(paiva) { return tila.ratkaistut.indexOf(paiva) >= 0; }

  /* Kaksi ehtoa, ja kumpi tahansa riittää: tänään on sen luukun päivä, TAI
     luukku on jo kerran avattu. Jälkimmäinen pitää tarinan luettavana
     joulun jälkeen. */
  function avautunut(paiva) {
    if (kaikkiAuki() || avattu(paiva)) return true;
    var n = new Date();
    return n.getMonth() === 11 && n.getDate() >= paiva;
  }

  /* ---------- vastauksen luku ----------
   * ⚠️ NELJÄ TILAA, EI KAHTA. «Tyhjä kenttä» ja «kirjoitit sanan» eivät ole
   * sama asia kuin «väärä luku», eikä lapselle saa vastata kaikkiin samalla
   * tavalla. Palautetta on siksi neljä.
   *
   * Luvun poiminta on tarkoituksella salliva: «20 kinkkupalaa» ja
   * «10 - 6 = 4» ovat molemmat lapsen oikeita vastauksia. Viimeinen luku
   * voittaa, koska välivaiheet kirjoitetaan ennen tulosta. Unicode-miinus
   * (−, –) on tavallinen kopioitaessa. */
  function vastausLuku(teksti) {
    var s = String(teksti).replace(/[−‒-―]/g, '-').trim();
    if (!s) return { tila: 'tyhja' };
    if (/^-?\d+$/.test(s)) return { tila: 'luku', arvo: parseInt(s, 10) };
    var luvut = s.match(/-?\d+/g);
    if (!luvut) return { tila: 'ei-lukua' };
    return { tila: 'luku', arvo: parseInt(luvut[luvut.length - 1], 10) };
  }

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
                    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* ---------- luukun sisältö ---------- */

  function kuvaHtml(luukku) {
    if (luukku.kuva) {
      return '<img class="kuva" src="kuvat/' + esc(luukku.kuva) + '" alt="' +
             esc(luukku.otsikko) + '" loading="lazy" width="1000" height="1000">';
    }
    return '<div class="kuvapaikka"><b>' +
           (luukku.laji === 'minigame' ? '🎮' : '🎨') + '</b>' +
           '<span>' + (luukku.laji === 'minigame'
             ? 'Tämän luukun minipeli on vielä tekeillä. Tarina ja tehtävä toimivat jo.'
             : 'Tämän luukun kuva on vielä piirrättämättä.') +
           '</span></div>';
  }

  function sisaltoHtml(luukku) {
    var h = kuvaHtml(luukku);
    h += '<div class="sisus">';
    h += '<span class="paiva">' + luukku.paiva + '. joulukuuta</span>';
    h += '<h2 class="otsikko">' + esc(luukku.otsikko) + '</h2>';
    if (luukku.hahmot && luukku.hahmot.length) {
      h += '<div class="hahmot">' + luukku.hahmot.map(function (x) {
        return '<span class="hahmo">' + esc(x) + '</span>';
      }).join('') + '</div>';
    }
    h += '<p class="tarina">' + esc(luukku.tarina) + '</p>';
    h += '<p class="laji">Tehtävä</p>';
    h += '<p class="kysymys">' + esc(luukku.kysymys) + '</p>';
    h += '<div class="vastausrivi">' +
         '<input class="kentta" id="vastaus" type="text" inputmode="text" ' +
         'autocomplete="off" aria-label="Vastauksesi" placeholder="Vastaus">' +
         '<button class="nappi" id="tarkista">Tarkista</button></div>';
    h += '<p class="palaute" id="palaute" role="status" aria-live="polite"></p>';
    h += '<div id="tulos"></div>';
    if (kaikkiAuki() && luukku.peliajatus) {
      h += '<p class="peliajatus"><b>Suunnitelma (näkyy vain esikatselussa):</b><br>' +
           esc(luukku.peliajatus) + '</p>';
    }
    h += '</div>';
    return h;
  }

  function tulosHtml(luukku) {
    return '<div class="tulos">' +
           '<p class="selitys">' + esc(luukku.selitys) + '</p>' +
           '<p class="vihjeteksti">' + esc(luukku.vihje) + '</p></div>';
  }

  function merkitseRatkaistu(luukku) {
    if (!ratkaistu(luukku.paiva)) {
      tila.ratkaistut.push(luukku.paiva);
      kirjoita(AVAIN + '-ratkaistut', tila.ratkaistut);
    }
    var nappi = document.getElementById('luukku-' + luukku.paiva);
    if (nappi) nappi.classList.add('luukku--ratkaistu');
    paivitaTila();
  }

  function avaa(luukku, nappi) {
    if (!avattu(luukku.paiva)) {
      tila.avatut.push(luukku.paiva);
      kirjoita(AVAIN + '-avatut', tila.avatut);
    }
    if (nappi) nappi.classList.add('luukku--auki');

    var arkki = document.getElementById('arkki');
    var sisus = document.getElementById('arkkiSisus');
    sisus.innerHTML = sisaltoHtml(luukku);

    var kentta = document.getElementById('vastaus');
    var palaute = document.getElementById('palaute');
    var tulos = document.getElementById('tulos');

    function nayta() {
      tulos.innerHTML = tulosHtml(luukku);
      palaute.className = 'palaute palaute--oikein';
      palaute.textContent = 'Oikein!';
      kentta.value = luukku.vastaus;
      kentta.disabled = true;
      document.getElementById('tarkista').disabled = true;
    }

    if (ratkaistu(luukku.paiva)) {
      nayta();
    } else {
      document.getElementById('tarkista').addEventListener('click', function () {
        var v = vastausLuku(kentta.value);
        if (v.tila === 'tyhja') {
          palaute.className = 'palaute palaute--ohje';
          palaute.textContent = 'Kirjoita vastaus laatikkoon.';
        } else if (v.tila === 'ei-lukua') {
          palaute.className = 'palaute palaute--ohje';
          palaute.textContent = 'Vastaus on luku — kirjoita se numeroina.';
        } else if (v.arvo !== luukku.vastaus) {
          palaute.className = 'palaute palaute--vaarin';
          palaute.textContent = 'Ei vielä. Lue tehtävä uudelleen ja kokeile toisella luvulla.';
        } else {
          merkitseRatkaistu(luukku);
          nayta();
        }
      });
      kentta.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') document.getElementById('tarkista').click();
      });
    }

    arkki.showModal();
    if (!kentta.disabled) kentta.focus();
  }

  /* ---------- lauta ---------- */

  function paivitaTila() {
    var rivi = document.getElementById('tila');
    var auki = window.LUUKUT.some(function (l) { return avautunut(l.paiva); });
    if (!auki) {
      rivi.innerHTML = 'Ensimmäinen luukku avautuu 1. joulukuuta. ' +
        '<a href="?kaikki=1">Esikatsele kaikki</a>';
      return;
    }
    rivi.textContent = (kaikkiAuki() ? 'Esikatselu — kaikki luukut auki. ' : '') +
      'Avattu ' + tila.avatut.length + '/24 luukkua · ratkaistu ' +
      tila.ratkaistut.length + '/24 tehtävää.';
  }

  function piirra() {
    var lauta = document.getElementById('lauta');
    window.LUUKUT.forEach(function (luukku, i) {
      var p = PAIKAT[i];
      var nappi = document.createElement('button');
      nappi.className = 'luukku';
      nappi.id = 'luukku-' + luukku.paiva;
      nappi.style.left = p[0] + '%';
      nappi.style.top = p[1] + '%';
      nappi.textContent = luukku.paiva;
      nappi.setAttribute('aria-label', luukku.paiva + '. luukku');
      if (!avautunut(luukku.paiva)) {
        nappi.classList.add('luukku--lukossa');
        nappi.disabled = true;
        nappi.title = luukku.paiva + '. joulukuuta';
      } else {
        if (avattu(luukku.paiva)) nappi.classList.add('luukku--auki');
        if (ratkaistu(luukku.paiva)) nappi.classList.add('luukku--ratkaistu');
        nappi.addEventListener('click', function () { avaa(luukku, nappi); });
      }
      lauta.appendChild(nappi);
    });
    paivitaTila();
  }

  /* ---------- itsetesti: ?koe=1 ----------
   * ⚠️ Jokainen koe kertoo MONTAKO TAPAUSTA se ajoi. Tyhjä sarja näyttää
   * muuten täsmälleen samalta kuin läpäisty. */
  function koeAjo() {
    var virheet = [], ajoja = 0;

    /* 1. Jokaisella luukulla on se mitä sivu piirtää. */
    window.LUUKUT.forEach(function (l) {
      ajoja++;
      ['paiva', 'otsikko', 'tarina', 'kysymys', 'selitys', 'vihje'].forEach(function (k) {
        if (!l[k]) virheet.push('luukku ' + l.paiva + ': ' + k + ' puuttuu');
      });
      if (typeof l.vastaus !== 'number' || isNaN(l.vastaus)) {
        virheet.push('luukku ' + l.paiva + ': vastaus ei ole luku');
      }
    });
    if (window.LUUKUT.length !== 24) virheet.push('luukkuja ' + window.LUUKUT.length);
    if (PAIKAT.length !== 24) virheet.push('paikkoja ' + PAIKAT.length);

    /* 2. Vastauksen luku: oikea kelpaa, väärä ei, ja kolme muotoa joita
          lapsi oikeasti kirjoittaa. */
    var tapaukset = [
      ['4', 4], ['  4 ', 4], ['-12', -12], ['−12', -12], ['-12 °C', -12],
      ['20 kinkkupalaa', 20], ['10 - 6 = 4', 4]
    ];
    tapaukset.forEach(function (t) {
      ajoja++;
      var v = vastausLuku(t[0]);
      if (v.tila !== 'luku' || v.arvo !== t[1]) {
        virheet.push('vastausLuku(' + JSON.stringify(t[0]) + ') = ' +
                     JSON.stringify(v) + ', odotettiin ' + t[1]);
      }
    });
    [['', 'tyhja'], ['   ', 'tyhja'], ['en tiedä', 'ei-lukua']].forEach(function (t) {
      ajoja++;
      if (vastausLuku(t[0]).tila !== t[1]) {
        virheet.push('vastausLuku(' + JSON.stringify(t[0]) + ') ei ole ' + t[1]);
      }
    });

    /* 3. Jokaisen luukun oma oikea vastaus kelpaa omalle tarkistukselleen.
          Tämä on eri koe kuin 2: se vartioi DATAA eikä jäsennintä. */
    window.LUUKUT.forEach(function (l) {
      ajoja++;
      var v = vastausLuku(String(l.vastaus));
      if (v.tila !== 'luku' || v.arvo !== l.vastaus) {
        virheet.push('luukku ' + l.paiva + ': oma vastaus ' + l.vastaus +
                     ' ei kelpaa tarkistukselle');
      }
    });

    /* 4. Luukku lukossa ennen omaa päiväänsä — ellei sitä ole jo avattu.
          Mitataan oikealla kellolla, ei oletuksella. */
    if (!kaikkiAuki()) {
      var n = new Date();
      window.LUUKUT.forEach(function (l) {
        ajoja++;
        var pitaisi = (n.getMonth() === 11 && n.getDate() >= l.paiva) || avattu(l.paiva);
        if (avautunut(l.paiva) !== pitaisi) {
          virheet.push('luukku ' + l.paiva + ': avautunut=' + avautunut(l.paiva) +
                       ', pitäisi olla ' + pitaisi);
        }
      });
    }

    var laatikko = document.createElement('pre');
    laatikko.id = 'koetulos';
    laatikko.style.cssText = 'background:#fff;color:#111;padding:14px;margin:18px;' +
      'border-radius:10px;font:12px/1.5 ui-monospace,monospace;white-space:pre-wrap';
    laatikko.textContent = (virheet.length ? '🔴 ' + virheet.length + ' virhettä\n' +
      virheet.join('\n') : '✅ Kaikki kunnossa') + '\n\nAjettuja väitteitä: ' + ajoja;
    document.body.appendChild(laatikko);
  }

  function alusta() {
    if (!window.LUUKUT || !window.LUUKUT.length) {
      document.getElementById('tila').textContent =
        'Kalenterin sisältöä ei saatu ladattua (luukut.js).';
      return;
    }
    piirra();
    if (/[?&]koe=1/.test(location.search)) koeAjo();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', alusta);
  } else {
    alusta();
  }
})();
