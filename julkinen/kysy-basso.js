/* Kysy Bassolta – valmiit kysymykset ja vastaukset pizzalove.fi:n alalaidassa.
 *
 * 🔵 Marko 7.12.2026: «Eikö me pystytä aika moneen kysymykseen jo nyt
 * varautumaan ilman sitä oikeaa tekoälyäkin?» + «Kaikki sivut», «Selkeä +
 * pieni vitsi», «Suomi ensin». Syy: Vuoden peli -raadit 2025–2026 –
 * lautapelin heikoin kohta oli säännöt ja niiden etsiminen kesken pelin.
 *
 * ⚠️ EI TEKOÄLYÄ, EI VERKKOPYYNTÖJÄ KYSYMYKSISTÄ, EI TALLENNUSTA. Kysymykset
 * ja vastaukset ovat tiedostossa kysy-basso-<kieli>.json (lähde:
 * sisalto/basso-<kieli>.json), ja haku tehdään tässä selaimessa. Sama
 * periaate kuin käännöspyynnössä (Marko 16.11.2026: «ei tietokantaa, ei
 * lokia, ei IP:tä, ei evästettä»).
 * ⚠️ VASTAUKSET VAIN SÄÄNNÖISTÄ. Jos sääntö muuttuu, muuta myös JSON.
 * ⚠️ Kieli tulee <html lang>:sta. Kielet ilman tiedostoa eivät saa nappia.
 */
(function () {
  'use strict';
  /* Kieli → napin teksti (näkyy ennen kuin JSON on ladattu). Uusi kieli: tänne,
     sisalto/basso-<kieli>.json ja kokeet (bassokoe.py). en ja sv: Marko 30.12.2026. */
  var KIELET = { fi: 'Kysy Bassolta', en: 'Ask Basso', sv: 'Fråga Basso' };
  var lang = (document.documentElement.getAttribute('lang') || '').slice(0, 2);
  if (!KIELET[lang]) return;
  var skripti = document.currentScript;
  var pohja = skripti ? skripti.src.replace(/[^\/?#]*([?#].*)?$/, '') : '../';
  var data = null, auki = false, kysytyt = {};
  var nappi, paneeli, loki, hakukentta, opasEl;

  function el(tag, luokka, teksti) {
    var x = document.createElement(tag);
    if (luokka) x.className = luokka;
    if (teksti != null) x.textContent = teksti;
    return x;
  }

  /* ---- tyylit: yksi tiedosto, jotta tyyli.css ei kasva joka sivulla ---- */
  var css = [
    '.kb-nappi{position:fixed;right:14px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:95;',
    'display:flex;align-items:center;gap:8px;padding:5px 16px 5px 5px;border:2px solid var(--orange,#F47920);',
    'border-radius:999px;background:#fff;color:var(--ink,#1A1A1A);font:700 15px/1 Poppins,system-ui,sans-serif;',
    'box-shadow:0 4px 16px rgba(60,34,12,.22);cursor:pointer}',
    '.kb-nappi img{width:42px;height:42px;border-radius:50%;background:var(--warm,#FFF3E9);display:block}',
    '.kb-nappi:focus-visible{outline:3px solid var(--deep,#C2580C);outline-offset:2px}',
    '.kb-auki .kb-nappi{display:none}',
    '.kb-paneeli{position:fixed;z-index:96;right:14px;bottom:calc(14px + env(safe-area-inset-bottom,0px));',
    'width:min(390px,calc(100vw - 28px));height:min(600px,calc(100dvh - 28px));display:none;flex-direction:column;',
    'background:var(--ground,#FAF6EE);border:1px solid var(--line2,#D6C7AF);border-radius:18px;overflow:hidden;',
    'box-shadow:0 12px 40px rgba(60,34,12,.3);font-family:Poppins,system-ui,sans-serif;color:var(--ink,#1A1A1A)}',
    '.kb-auki .kb-paneeli{display:flex}',
    '@media (max-width:520px){.kb-paneeli{right:0;left:0;bottom:0;width:100%;height:85dvh;border-radius:18px 18px 0 0;',
    'padding-bottom:env(safe-area-inset-bottom,0px)}}',
    '.kb-paa{display:flex;align-items:center;gap:10px;padding:10px 12px;background:var(--bar,#000002);color:var(--barInk,#FBF6EE)}',
    '.kb-paa img{width:38px;height:38px;border-radius:50%;background:var(--warm,#FFF3E9)}',
    '.kb-paa h2{margin:0;flex:1;font-size:17px;font-weight:700;color:inherit}',
    '.kb-sulje{width:44px;height:44px;border:0;background:none;color:inherit;font-size:26px;line-height:1;cursor:pointer;border-radius:50%}',
    '.kb-paneeli:focus{outline:none}',
    '.kb-sulje:focus-visible{outline:3px solid var(--orange,#F47920)}',
    '.kb-loki{flex:1;overflow-y:auto;padding:12px 12px 4px;display:flex;flex-direction:column;gap:8px;overscroll-behavior:contain}',
    '.kb-kupla{max-width:88%;padding:9px 13px;border-radius:16px;font-size:15px;line-height:1.45}',
    '.kb-basso{align-self:flex-start;background:#fff;border:1px solid var(--line,#E7DCCA);border-bottom-left-radius:4px}',
    '.kb-basso .kb-vastaus{display:block;font-weight:600}',
    '.kb-basso .kb-lisa{display:block;margin-top:6px}',
    '.kb-basso .kb-vitsi{display:block;font-style:italic;font-size:13px;color:var(--soft,#6E6357);margin-top:6px}',
    '.kb-tarkemmin{display:block;margin-top:6px;padding:6px 0;border:0;background:none;color:var(--deep,#C2580C);',
    'font:700 14px Poppins,system-ui,sans-serif;text-decoration:underline;cursor:pointer;min-height:32px}',
    '.kb-basso a{color:var(--deep,#C2580C);font-weight:700}',
    '.kb-oma{align-self:flex-end;background:var(--orange,#F47920);color:#fff;border-bottom-right-radius:4px;font-weight:600}',
    '.kb-otsake{font-size:13px;font-weight:700;color:var(--soft,#6E6357);margin:6px 2px 0}',
    '.kb-sirut{display:flex;flex-wrap:wrap;gap:6px}',
    '.kb-siru{border:1.5px solid var(--orange,#F47920);background:#fff;color:var(--deep,#C2580C);border-radius:14px;',
    'padding:8px 12px;min-height:40px;font:600 14px/1.3 Poppins,system-ui,sans-serif;text-align:left;cursor:pointer}',
    '.kb-siru--lisaa{border-style:dashed}',
    '.kb-haku{display:flex;gap:6px;padding:10px 12px;border-top:1px solid var(--line,#E7DCCA);background:#fff}',
    '.kb-haku input{flex:1;min-width:0;border:1.5px solid var(--line2,#D6C7AF);border-radius:12px;padding:10px 12px;',
    'font:16px Poppins,system-ui,sans-serif}',
    '.kb-haku button{border:0;border-radius:12px;background:var(--orange,#F47920);color:#fff;font:700 15px Poppins,system-ui,sans-serif;',
    'padding:0 16px;min-height:44px;cursor:pointer}',
    /* ---- aloitusopas ---- */
    '.kb-opas{flex:1;display:none;flex-direction:column;min-height:0}',
    '.kb-opastila .kb-loki,.kb-opastila .kb-haku{display:none}',
    '.kb-opastila .kb-opas{display:flex}',
    '.kb-opas-sisus{flex:1;overflow-y:auto;padding:12px 14px;overscroll-behavior:contain}',
    '.kb-opas-askel{font-size:13px;font-weight:700;color:var(--soft,#6E6357);margin:0 0 2px}',
    '.kb-opas h3{margin:0 0 10px;font-size:20px;line-height:1.25}',
    '.kb-opas-kuvat{display:grid;gap:6px;margin:0 0 12px}',
    '.kb-opas-kuvat--2{grid-template-columns:1fr 1fr}',
    /* ⚠️ Kuvan korkeus rajattu: teksti ja Valmis-nappi näkyvät ilman vieritystä puhelimella. */
    /* ⚠️ CONTAIN, EI COVER (Marko 7.12.2026: «aloitus-setup-kuva rajaantuu huonosti … kalat
       leikkaantuvat ylhäältä»). Koko kuva näkyy aina; korkeus rajattu, jotta teksti mahtuu. */
    '.kb-opas-kuvat img{display:block;width:100%;height:auto;max-height:32dvh;object-fit:contain;border-radius:12px;background:#fff}',
    '.kb-opas-kuvat--2 img{height:28dvh;max-height:28dvh}',
    '.kb-opas p{margin:0 0 8px;font-size:15.5px;line-height:1.5}',
    '.kb-opas .kb-pieni{font-size:13.5px;color:var(--soft,#6E6357)}',
    '.kb-opas-basso{display:flex;gap:8px;align-items:center;margin:10px 0 4px;font-style:italic;font-size:14px;color:var(--soft,#6E6357)}',
    '.kb-opas-basso img{width:34px;height:34px;border-radius:50%;flex:none;background:var(--warm,#FFF3E9)}',
    '.kb-opas a{color:var(--deep,#C2580C);font-weight:700}',
    '.kb-opas-pisteet{display:flex;justify-content:center;gap:6px;padding:6px 0 0}',
    '.kb-opas-pisteet span{width:7px;height:7px;border-radius:50%;background:var(--line2,#D6C7AF)}',
    '.kb-opas-pisteet span.nyt{background:var(--orange,#F47920);width:18px;border-radius:4px}',
    '.kb-opas-napit{display:flex;gap:8px;padding:8px 12px 10px;border-top:1px solid var(--line,#E7DCCA);background:#fff}',
    '.kb-opas-napit button{flex:1;min-height:46px;border-radius:12px;font:700 16px Poppins,system-ui,sans-serif;cursor:pointer}',
    '.kb-opas-eteen{border:0;background:var(--orange,#F47920);color:#fff}',
    '.kb-opas-taakse{border:1.5px solid var(--line2,#D6C7AF);background:#fff;color:var(--ink,#1A1A1A);flex:0 0 auto!important;padding:0 14px}',
    '.kb-opas a[data-k]{color:inherit;font-weight:inherit;text-decoration:underline dotted var(--orange,#F47920) 2px;text-underline-offset:3px;cursor:pointer}',
    '.kb-selitys{position:relative;margin:4px 0 10px;padding:10px 40px 10px 12px;background:var(--warm,#FFF3E9);border:1.5px solid var(--orange,#F47920);border-radius:12px}',
    '.kb-selitys h4{margin:0 0 4px;font-size:15px}',
    '.kb-selitys p{margin:0;font-size:14.5px;line-height:1.45}',
    '.kb-selitys img{display:block;width:100%;max-height:22dvh;object-fit:contain;border-radius:9px;margin-top:8px;background:#fff}',
    '.kb-selitys-sulje{position:absolute;right:2px;top:2px;width:40px;height:40px;border:0;background:none;font-size:22px;line-height:1;cursor:pointer;color:var(--soft,#6E6357)}',
    '.kb-kuvarivi{display:flex;gap:6px;margin-top:8px}',
    '.kb-kuvarivi img{flex:1;min-width:0;max-width:140px;height:auto;border-radius:8px;background:#fff}',
    '.kb-selitys .kb-sbasso{display:block;margin-top:6px;font-style:italic;font-size:13.5px;color:var(--soft,#6E6357)}',
    '.kb-siru--opas{background:var(--orange,#F47920);color:#fff;border-color:var(--orange,#F47920)}',
    '@media print{.kb-nappi,.kb-paneeli{display:none!important}}'
  ].join('');

  /* ---- haku ----
     Sanan ALKU riittää (taivutus: 4 yhteistä alkukirjainta), ja usean sanan
     hakusana osuu, jos se löytyy kysymyksestä sellaisenaan. */
  function normaali(s) {
    return (s || '').toLowerCase().replace(/[’`´]/g, "'")
      .replace(/<[^>]+>/g, ' ').replace(/[^a-z0-9åäöšž' ]+/g, ' ').replace(/\s+/g, ' ').trim();
  }
  /* Suomen taivutus muuttaa sanan loppua (tarra → tarroja, vaaka → vaa'alle),
     joten vertaillaan yhteistä alkua, ei koko sanaa. */
  function yhteinen(a, b) {
    var i = 0;
    while (i < a.length && i < b.length && a[i] === b[i]) i++;
    return i;
  }
  /* Osuuko kysyjän sana w hakusanaan s? Lyhyt hakusana (enintään 3 merkkiä)
     vain sellaisenaan: «ero» ei saa osua sanaan «erotus». Pidemmissä saa
     lyhyemmän sanan viimeinen merkki erota: «varasto» ei osu sanaan «varanappula». */
  function osuu(w, s) {
    if (w === s) return 3;
    if (s.length <= 3) return 0;
    if (w.indexOf(s) === 0) return 2.5;
    return yhteinen(w, s) >= Math.max(4, Math.min(w.length, s.length) - 1) ? 2 : 0;
  }
  function onOhitettava(w) { return data.hakusanat.ohita.indexOf(w) >= 0; }
  function onYleinen(w) { return data.hakusanat.yleiset.some(function (y) { return w.indexOf(y) === 0 && w.length <= y.length + 4; }); }
  /* Jokainen kysyjän sana antaa pisteet kerran, parhaasta osumastaan. */
  function sananPisteet(kys, w) {
    var p = 0;
    kys.sanat.forEach(function (s) { s = normaali(s); if (s.indexOf(' ') < 0) p = Math.max(p, osuu(w, s)); });
    normaali(kys.k).split(' ').forEach(function (kw) {
      if (kw.length >= 4 && !onOhitettava(kw) && w.length >= 4 && osuu(w, kw)) p = Math.max(p, 1.5);
    });
    return onYleinen(w) ? Math.min(p, 0.5) : p;
  }
  function pisteet(kys, haku, sanat) {
    var p = 0;
    kys.sanat.forEach(function (s) { s = normaali(s); if (s.indexOf(' ') >= 0 && (' ' + haku).indexOf(' ' + s) >= 0) p = Math.max(p, 4); });
    sanat.forEach(function (w) { p += sananPisteet(kys, w); });
    if (!p) return 0;
    /* Kysyjän mainitsema peli ratkaisee; muuten avoinna oleva sivu. */
    var pelit = data.hakusanat.pelit;
    var peli = new RegExp(pelit.lauta).test(haku) ? 'lauta' : new RegExp(pelit.kortti).test(haku) ? 'kortti' : '';
    peli = peli || sivunRyhma();
    if (peli !== 'yleinen' && kys.ryhma !== 'yleinen' && kys.ryhma !== peli) p *= 0.6;
    return p;
  }
  /* ⚠️ VÄÄRÄ VASTAUS ON PAHEMPI KUIN «EN LÖYDÄ» (Marko 23.12.2026: «Tee kaikki»).
     Suora vastaus annetaan vain, kun voittaja on selvä EIKÄ kysymyksessä ole
     sanaa, jota mikään vastaus ei tunne. Muuten näytetään ehdotukset.
     Koe: python3 tyokalut/bassokoe.py */
  function hae(teksti) {
    var h = normaali(teksti);
    var sanat = h.split(' ').filter(function (w) { return w && !onOhitettava(w); });
    var lista = data.kysymykset
      .map(function (k) { return { k: k, p: pisteet(k, h, sanat) }; })
      .filter(function (x) { return x.p >= 2; })
      .sort(function (a, b) { return b.p - a.p; });
    var vieras = sanat.some(function (w) {
      return w.length >= (data.hakusanat.vieras || 4) && !onYleinen(w) && !data.kysymykset.some(function (k) {
        return sananPisteet(k, w) || k.sanat.some(function (s) { return s.indexOf(' ') >= 0 && h.indexOf(s) >= 0 && s.indexOf(w.slice(0, 4)) >= 0; });
      });
    });
    var osumat = lista.filter(function (x) { return x.p >= lista[0].p * 0.7; })
      .slice(0, 3).map(function (x) { return x.k; });
    return { osumat: osumat, varma: osumat.length === 1 && !vieras };
  }

  /* ---- «onko ohjeita koreaksi?» ----
     🔵 Marko 30.12.2026: asiakas kysyi koreaa, eikä Basso tuntenut kieltä.
     Palauttaa kysytyt kielet [{koodi, ksi, t}], t = sivut tai undefined, jos
     kieltä ei ole. «korean» yksin voi olla maa, joten nimi ja genetiivi
     kelpaavat vain ohjeista kysyttäessä tai ainoana sanana. */
  function kieletKysymyksessa(teksti) {
    var o = data.kielihaku;
    function siisti(s) { return normaali(s).replace(/š/g, 's').replace(/ž/g, 'z'); }
    var h = siisti(teksti);
    if (!o || new RegExp(o.ohita).test(h)) return [];
    var sanat = h.split(' ').filter(function (w) { return w && !onOhitettava(w); });
    var yhteys = sanat.length === 1 || new RegExp(o.yhteys).test(h);
    if (o.etu) yhteys = yhteys || Object.keys(o.nimet).some(function (k) { return (h + ' ').indexOf(o.etu + ' ' + siisti(o.nimet[k][0]) + ' ') >= 0; });
    return Object.keys(o.nimet).filter(function (k) {
      /* en, sv: «in Korean», «på koreanska», «Korean rules». Pelkkä kielen nimi
         voi olla kansalaisuus («Is the game Finnish?»), joten se vaatii yhteyden. */
      if (o.etu) {
        var m = siisti(o.nimet[k][0]), v = ' ' + h + ' ';
        return (yhteys && v.indexOf(' ' + m + ' ') >= 0) ||
          (lang === 'sv' && v.indexOf(' ' + m.replace(/a$/, '') + 'spr') >= 0);
      }
      var nimi = siisti(o.nimet[k][0]), ksi = siisti(o.nimet[k][1]), n = ksi.slice(0, -3) + 'n';
      return sanat.some(function (w) {
        return w === ksi || w.indexOf(n + 'k') === 0 || w.indexOf(nimi + 'kiel') === 0 ||
          (yhteys && (w === nimi || w === n));
      });
    }).map(function (k) { return { koodi: k, ksi: o.nimet[k][1], t: o.tarjolla[k] }; });
  }

  function sivunRyhma() {
    var s = location.pathname;
    /* Sivujen nimet kielen mukaan (rakenna.py LAUTAPELI_SIVU, APINAKORTIT_SIVU, KORTTIPELI_SIVU). */
    if (/lautapeli|apinakortit|board|monkey|bradspel|apakort|brettspiel|affenkarten|bordspel|apenkaarten|plateau|cartes-singe|juego-de-mesa|cartas-de-mono|stolova|opicie/.test(s)) return 'lauta';
    if (/korttipeli|card|kort|kartenspiel|kaartspel|cartes|cartas|kartova/.test(s)) return 'kortti';
    return 'yleinen';
  }

  /* ---- keskustelu ---- */
  function vieritaLoppuun() { loki.scrollTop = loki.scrollHeight; }
  /* ⚠️ VASTAUS ENSIN, VITSI PERÄSSÄ JA TARKEMMAT TIEDOT NAPIN TAKANA.
     🔵 Marko 7.12.2026: «Ei sitä jaksa lukea, jos on jo valmiiksi vähän
     vihaisena hankalasta pelistä.» */
  /* Pienet kuvat vastaukseen tai selitykseen (polku kuvat/-kansiosta).
     🔵 Marko 7.12.2026: «kuva kertoo asian selvemmin, kuin sanat». */
  function kuvarivi(lista) {
    var r = el('div', 'kb-kuvarivi');
    lista.forEach(function (k) { var i = el('img'); i.src = pohja + 'kuvat/' + k.src; i.alt = k.alt || ''; r.appendChild(i); });
    return r;
  }
  function bassoSanoo(html, vitsi, lisa, kuvat) {
    var k = el('div', 'kb-kupla kb-basso');
    var v = el('span', 'kb-vastaus');
    v.innerHTML = html;            // ⚠️ vain omasta JSONista, ei käyttäjän tekstiä
    k.appendChild(v);
    if (kuvat && kuvat.length) k.appendChild(kuvarivi(kuvat));
    if (lisa) {
      var t = el('button', 'kb-tarkemmin', data.tarkemmin || 'Kerro tarkemmin');
      t.type = 'button';
      t.addEventListener('click', function () {
        var l = el('span', 'kb-lisa'); l.innerHTML = lisa;
        k.insertBefore(l, t); t.remove();
      });
      k.appendChild(t);
    }
    if (vitsi) k.appendChild(el('span', 'kb-vitsi', vitsi));
    loki.appendChild(k);
    return k;
  }
  function omaKupla(t) { loki.appendChild(el('div', 'kb-kupla kb-oma', t)); }
  function sirut(otsake, lista, lisaa) {
    if (otsake) loki.appendChild(el('div', 'kb-otsake', otsake));
    var r = el('div', 'kb-sirut');
    lista.forEach(function (kys) {
      var b = el('button', 'kb-siru', kys.k);
      b.type = 'button';
      b.addEventListener('click', function () { vastaa(kys); });
      r.appendChild(b);
    });
    if (lisaa) {
      var m = el('button', 'kb-siru kb-siru--lisaa', data.lisaa);
      m.type = 'button';
      m.addEventListener('click', function () { r.remove(); kaikki(); });
      r.appendChild(m);
    }
    loki.appendChild(r);
  }
  function jarjestys() {
    var oma = sivunRyhma(), jarj = [oma].concat(['lauta', 'kortti', 'yleinen'].filter(function (x) { return x !== oma; }));
    return jarj;
  }
  function kaikki() {
    jarjestys().forEach(function (r) {
      sirut(data.ryhmat[r], data.kysymykset.filter(function (k) { return k.ryhma === r; }));
    });
    vieritaLoppuun();
  }
  function vastaa(kys) {
    kysytyt[kys.id] = true;
    omaKupla(kys.k);
    var html = kys.v;
    if (kys.linkki) html += '<br><a href="' + kys.linkki.url + '">' + kys.linkki.teksti + '</a>';
    var kupla = bassoSanoo(html, kys.vitsi, kys.lisa, kys.kuvat);
    var lisa = data.kysymykset.filter(function (k) { return k.ryhma === kys.ryhma && !kysytyt[k.id]; }).slice(0, 3);
    if (lisa.length) sirut(data.kysy_myos, lisa, true);
    kupla.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }

  function vastaaKielista(kielet) {
    var o = data.kielihaku, jarj = sivunRyhma() === 'kortti' ? ['kortti', 'lauta'] : ['lauta', 'kortti'];
    kielet.forEach(function (x) {
      if (!x.t) { bassoSanoo(o.ei.replace('%s', x.ksi)); return; }
      var html = o.on.replace('%s', x.ksi) + (x.t.kone ? ' ' + o.kone : '');
      jarj.forEach(function (p) { if (x.t[p]) html += '<br><a href="' + x.t[p] + '">' + o[p] + '</a>'; });
      bassoSanoo(html);
    });
  }

  function rakenna() {
    var tyyli = el('style'); tyyli.textContent = css; document.head.appendChild(tyyli);
    var kuva = pohja + 'kuvat/basso-avatar.webp';

    nappi = el('button', 'kb-nappi');
    nappi.type = 'button';
    nappi.setAttribute('aria-haspopup', 'dialog');
    var ni = el('img'); ni.src = kuva; ni.alt = ''; ni.width = 42; ni.height = 42;
    nappi.appendChild(ni);
    nappi.appendChild(el('span', '', KIELET[lang]));
    nappi.addEventListener('click', function () { avaa(); });
    /* Sivun oma «Aloitetaan yhdessä» -nappi (lautapelisivu, rakenna.py). */
    document.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('[data-basso-opas]');
      if (!t) return;
      e.preventDefault();
      avaa(function () { naytaOpas(0); });
    });
    document.body.appendChild(nappi);
    /* Tila sivun loppuun, ettei kelluva nappi peitä alatunnisteen viimeistä riviä. */
    var tila = el('div'); tila.style.height = '76px'; tila.setAttribute('aria-hidden', 'true');
    document.body.appendChild(tila);
    /* Suora linkki oppaaseen, esim. «Tilaus valmis» -viestistä: lautapeli.html#aloitusopas */
    if (location.hash === '#aloitusopas') avaa(function () { naytaOpas(0); });
  }

  function avaa(jalkeen) {
    if (!data) {
      nappi.disabled = true;
      fetch(pohja + 'kysy-basso-' + lang + '.json', { cache: 'no-cache' })
        .then(function (r) { return r.json(); })
        .then(function (d) { data = d; nappi.disabled = false; teePaneeli(); avaa(jalkeen); })
        .catch(function () { nappi.disabled = false; });
      return;
    }
    if (typeof jalkeen === 'function') jalkeen();
    if (auki) return;
    auki = true;
    document.documentElement.classList.add('kb-auki');
    /* ⚠️ Ei hakukenttään puhelimella: näppäimistö peittäisi valmiit kysymykset. */
    if (matchMedia('(pointer: fine)').matches) hakukentta.focus({ preventScroll: true });
    else paneeli.focus({ preventScroll: true });
  }
  function sulje() {
    auki = false;
    if (paneeli) paneeli.classList.remove('kb-opastila');
    document.documentElement.classList.remove('kb-auki');
    nappi.focus();
  }

  /* ---- aloitusopas: yksi vaihe kerrallaan, kuva + lyhyt teksti ----
     🔵 Marko 7.12.2026: «Voisiko Basso toimia myös sellaisena apurina, joka
     johdattaa pelin aloituksessa?» ⚠️ Teksti lyhyt (sama syy kuin
     vastauksissa): lukija on usein jo pelipöydän ääressä. */
  function naytaOpas(i) {
    var o = data.opas, v = o.vaiheet[i], n = o.vaiheet.length;
    paneeli.classList.add('kb-opastila');
    opasEl.textContent = '';
    var sis = el('div', 'kb-opas-sisus');
    if (i > 0) sis.appendChild(el('p', 'kb-opas-askel', o.vaihe + ' ' + i + '/' + (n - 1)));
    sis.appendChild(el('h3', '', v.otsikko));
    if (v.kuvat && v.kuvat.length) {
      var kk = el('div', 'kb-opas-kuvat' + (v.kuvat.length > 1 ? ' kb-opas-kuvat--2' : ''));
      v.kuvat.forEach(function (k) {
        var im = el('img'); im.src = pohja + 'kuvat/opas/' + k.src; im.alt = k.alt; im.loading = 'eager';
        kk.appendChild(im);
      });
      sis.appendChild(kk);
    }
    var tx = el('p'); tx.innerHTML = v.teksti; sis.appendChild(tx);     // ⚠️ vain omasta JSONista
    if (v.pieni) { var pp = el('p', 'kb-pieni'); pp.innerHTML = v.pieni; sis.appendChild(pp); }
    /* ⚠️ KÄSITTEET SELITETÄÄN SIINÄ VAIHEESSA, JOSSA NE MAINITAAN (Marko 7.12.2026:
       «sydänpizza sanotaan tekstissä, mutta sitä ei selitetä»). Napautus avaa
       selityksen kappaleen alle; toinen napautus tai × sulkee. Yksi kerrallaan. */
    sis.addEventListener('click', function (ev) {
      var a = ev.target.closest && ev.target.closest('a[data-k]');
      if (!a) return;
      ev.preventDefault();
      var vanha = sis.querySelector('.kb-selitys');
      var sama = vanha && vanha.getAttribute('data-selitys') === a.getAttribute('data-k');
      if (vanha) vanha.remove();
      if (sama) return;
      var kas = (o.kasitteet || {})[a.getAttribute('data-k')];
      if (!kas) return;
      var box = el('div', 'kb-selitys'); box.setAttribute('data-selitys', a.getAttribute('data-k'));
      box.appendChild(el('h4', '', kas.nimi));
      var bp = el('p'); bp.innerHTML = kas.teksti; box.appendChild(bp);
      if (kas.kuva) { var ki = el('img'); ki.src = pohja + 'kuvat/opas/' + kas.kuva; ki.alt = ''; box.appendChild(ki); }
      if (kas.kuvat) box.appendChild(kuvarivi(kas.kuvat));
      if (kas.basso) box.appendChild(el('span', 'kb-sbasso', kas.basso));
      var x = el('button', 'kb-selitys-sulje', '×'); x.type = 'button'; x.setAttribute('aria-label', o.sulje_selitys || 'Sulje');
      x.addEventListener('click', function () { box.remove(); a.focus(); });
      box.appendChild(x);
      var kpl = a.closest('p') || a;
      kpl.parentNode.insertBefore(box, kpl.nextSibling);
      box.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
    if (v.linkki) {
      var lp = el('p'), a = el('a', '', v.linkki.teksti); a.href = v.linkki.url;
      if (/^https?:/.test(v.linkki.url)) { a.target = '_blank'; a.rel = 'noopener'; }
      lp.appendChild(a); sis.appendChild(lp);
    }
    if (v.basso) {
      var b = el('div', 'kb-opas-basso'), bi = el('img');
      bi.src = pohja + 'kuvat/basso-avatar.webp'; bi.alt = '';
      b.appendChild(bi); b.appendChild(el('span', '', v.basso)); sis.appendChild(b);
    }
    var pis = el('div', 'kb-opas-pisteet');
    for (var j = 0; j < n; j++) pis.appendChild(el('span', j === i ? 'nyt' : ''));
    sis.appendChild(pis);
    opasEl.appendChild(sis);

    var napit = el('div', 'kb-opas-napit');
    if (i > 0) {
      var t = el('button', 'kb-opas-taakse', o.edellinen); t.type = 'button';
      t.addEventListener('click', function () { naytaOpas(i - 1); });
      napit.appendChild(t);
    }
    var e2 = el('button', 'kb-opas-eteen', i === 0 ? o.aloita : (i === n - 1 ? o.lopeta : o.seuraava));
    e2.type = 'button';
    e2.addEventListener('click', function () {
      if (i < n - 1) naytaOpas(i + 1);
      else { paneeli.classList.remove('kb-opastila'); sulje(); }
    });
    napit.appendChild(e2);
    opasEl.appendChild(napit);
    sis.scrollTop = 0;
  }

  function teePaneeli() {
    paneeli = el('div', 'kb-paneeli');
    paneeli.setAttribute('role', 'dialog');
    paneeli.setAttribute('aria-label', data.otsikko);
    paneeli.tabIndex = -1;
    var paa = el('div', 'kb-paa');
    var pi = el('img'); pi.src = pohja + 'kuvat/basso-avatar.webp'; pi.alt = '';
    paa.appendChild(pi);
    paa.appendChild(el('h2', '', data.otsikko));
    var x = el('button', 'kb-sulje', '×'); x.type = 'button'; x.setAttribute('aria-label', data.sulje);
    x.addEventListener('click', sulje);
    paa.appendChild(x);
    paneeli.appendChild(paa);

    loki = el('div', 'kb-loki');
    loki.setAttribute('aria-live', 'polite');
    paneeli.appendChild(loki);

    var lomake = el('form', 'kb-haku');
    hakukentta = el('input');
    hakukentta.type = 'search';
    hakukentta.placeholder = data.haku;
    hakukentta.setAttribute('aria-label', data.haku);
    hakukentta.setAttribute('enterkeyhint', 'search');
    var hb = el('button', '', data.haku_nappi); hb.type = 'submit';
    lomake.appendChild(hakukentta); lomake.appendChild(hb);
    lomake.addEventListener('submit', function (e) {
      e.preventDefault();
      var t = hakukentta.value.trim();
      if (!t) return;
      hakukentta.value = '';
      omaKupla(t);
      var kielet = kieletKysymyksessa(t);
      if (kielet.length) { vastaaKielista(kielet); vieritaLoppuun(); return; }
      var tulos = hae(t), osumat = tulos.osumat;
      if (tulos.varma) { loki.lastChild.remove(); vastaa(osumat[0]); return; }
      if (osumat.length) { sirut(data.osumat, osumat); }
      else {
        bassoSanoo(data.ei_osumaa + '<br><a href="' + data.sivut[sivunRyhma() === 'kortti' ? 'kortti' : 'lauta'] + '">' + data.lue_lisaa + '</a>');
        sirut(null, data.kysymykset.filter(function (k) { return k.ryhma === sivunRyhma(); }).slice(0, 3), true);
      }
      vieritaLoppuun();
    });
    paneeli.appendChild(lomake);
    if (data.opas) {
      opasEl = el('div', 'kb-opas');
      paneeli.appendChild(opasEl);
    }
    document.body.appendChild(paneeli);

    document.addEventListener('keydown', function (e) { if (auki && e.key === 'Escape') sulje(); });

    bassoSanoo(data.tervehdys.replace(/</g, '&lt;'));
    var oma = sivunRyhma();
    if (data.opas && oma !== 'kortti') {
      var ob = el('button', 'kb-siru kb-siru--opas', data.opas.nappi + ' (' + data.lautapeli + ')');
      ob.type = 'button';
      ob.addEventListener('click', function () { naytaOpas(0); });
      var or = el('div', 'kb-sirut'); or.appendChild(ob); loki.appendChild(or);
    }
    sirut(null, data.kysymykset.filter(function (k) { return k.ryhma === oma; }).slice(0, 4), true);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', rakenna);
  else rakenna();
})();
