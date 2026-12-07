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
  var KIELET = ['fi'];
  var lang = (document.documentElement.getAttribute('lang') || '').slice(0, 2);
  if (KIELET.indexOf(lang) < 0) return;
  var skripti = document.currentScript;
  var pohja = skripti ? skripti.src.replace(/[^\/?#]*([?#].*)?$/, '') : '../';
  var data = null, auki = false, kysytyt = {};
  var nappi, paneeli, loki, hakukentta;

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
  function pisteet(kys, haku, sanat) {
    var p = 0;
    kys.sanat.forEach(function (s) {
      s = normaali(s);
      if (s.indexOf(' ') >= 0) { if (haku.indexOf(s) >= 0) p += 3; return; }
      sanat.forEach(function (w) {
        if (w === s) p += 3;
        else if (w.length >= 3 && yhteinen(w, s) >= Math.min(4, s.length)) p += 2;
      });
    });
    normaali(kys.k).split(' ').forEach(function (kw) {
      if (kw.length < 4) return;
      sanat.forEach(function (w) { if (w.length >= 4 && kw.indexOf(w.slice(0, 5)) === 0) p += 1; });
    });
    if (kys.ryhma === sivunRyhma()) p += 0.5;
    return p;
  }
  function hae(teksti) {
    var h = normaali(teksti), sanat = h.split(' ');
    return data.kysymykset
      .map(function (k) { return { k: k, p: pisteet(k, h, sanat) }; })
      .filter(function (x) { return x.p >= 2; })
      .sort(function (a, b) { return b.p - a.p; })
      .filter(function (x, i, l) { return i === 0 || x.p * 2 > l[0].p; })   // selvä voittaja vastaa suoraan
      .slice(0, 3).map(function (x) { return x.k; });
  }

  function sivunRyhma() {
    var s = location.pathname;
    if (/lautapeli|apinakortit|board/.test(s)) return 'lauta';
    if (/korttipeli|card|kort/.test(s)) return 'kortti';
    return 'yleinen';
  }

  /* ---- keskustelu ---- */
  function vieritaLoppuun() { loki.scrollTop = loki.scrollHeight; }
  /* ⚠️ VASTAUS ENSIN, VITSI PERÄSSÄ JA TARKEMMAT TIEDOT NAPIN TAKANA.
     🔵 Marko 7.12.2026: «Ei sitä jaksa lukea, jos on jo valmiiksi vähän
     vihaisena hankalasta pelistä.» */
  function bassoSanoo(html, vitsi, lisa) {
    var k = el('div', 'kb-kupla kb-basso');
    var v = el('span', 'kb-vastaus');
    v.innerHTML = html;            // ⚠️ vain omasta JSONista, ei käyttäjän tekstiä
    k.appendChild(v);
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
    var kupla = bassoSanoo(html, kys.vitsi, kys.lisa);
    var lisa = data.kysymykset.filter(function (k) { return k.ryhma === kys.ryhma && !kysytyt[k.id]; }).slice(0, 3);
    if (lisa.length) sirut(data.kysy_myos, lisa, true);
    kupla.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }

  function rakenna() {
    var tyyli = el('style'); tyyli.textContent = css; document.head.appendChild(tyyli);
    var kuva = pohja + 'kuvat/basso-avatar.webp';

    nappi = el('button', 'kb-nappi');
    nappi.type = 'button';
    nappi.setAttribute('aria-haspopup', 'dialog');
    var ni = el('img'); ni.src = kuva; ni.alt = ''; ni.width = 42; ni.height = 42;
    nappi.appendChild(ni);
    nappi.appendChild(el('span', '', 'Kysy Bassolta'));
    nappi.addEventListener('click', avaa);
    document.body.appendChild(nappi);
    /* Tila sivun loppuun, ettei kelluva nappi peitä alatunnisteen viimeistä riviä. */
    var tila = el('div'); tila.style.height = '76px'; tila.setAttribute('aria-hidden', 'true');
    document.body.appendChild(tila);
  }

  function avaa() {
    if (auki) return;
    if (!data) {
      nappi.disabled = true;
      fetch(pohja + 'kysy-basso-' + lang + '.json', { cache: 'no-cache' })
        .then(function (r) { return r.json(); })
        .then(function (d) { data = d; nappi.disabled = false; teePaneeli(); avaa(); })
        .catch(function () { nappi.disabled = false; });
      return;
    }
    auki = true;
    document.documentElement.classList.add('kb-auki');
    /* ⚠️ Ei hakukenttään puhelimella: näppäimistö peittäisi valmiit kysymykset. */
    if (matchMedia('(pointer: fine)').matches) hakukentta.focus({ preventScroll: true });
    else paneeli.focus({ preventScroll: true });
  }
  function sulje() {
    auki = false;
    document.documentElement.classList.remove('kb-auki');
    nappi.focus();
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
      var osumat = hae(t);
      if (osumat.length === 1) { loki.lastChild.remove(); vastaa(osumat[0]); return; }
      if (osumat.length) { sirut(data.osumat, osumat); }
      else {
        bassoSanoo(data.ei_osumaa + '<br><a href="' + (sivunRyhma() === 'kortti' ? 'korttipeli.html' : 'lautapeli.html') + '">' + data.lue_lisaa + '</a>');
        sirut(null, data.kysymykset.filter(function (k) { return k.ryhma === sivunRyhma(); }).slice(0, 3), true);
      }
      vieritaLoppuun();
    });
    paneeli.appendChild(lomake);
    document.body.appendChild(paneeli);

    document.addEventListener('keydown', function (e) { if (auki && e.key === 'Escape') sulje(); });

    bassoSanoo(data.tervehdys.replace(/</g, '&lt;'));
    var oma = sivunRyhma();
    sirut(null, data.kysymykset.filter(function (k) { return k.ryhma === oma; }).slice(0, 4), true);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', rakenna);
  else rakenna();
})();
