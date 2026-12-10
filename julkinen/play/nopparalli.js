/* ============================================================
 * BASSON NOPPARALLI — selainlogiikka (isäntä + pelaaja samassa tiedostossa)
 *
 * ⚠️ YKSI LÄHDE MOLEMMILLE ROOLEILLE. Isäntä ja pelaaja tarvitsevat saman
 * kellon, saman kyselyn ja saman nopan; kahtena tiedostona korjaus osuisi
 * toiseen. Rooli valitaan osoitteesta (`?isanta=1`).
 *
 * ⚠️ AIKA LUETAAN PALVELIMELTA, EI LAITTEELTA. `palvelinAika()` (yhteys.js)
 * on Cristianin synkka, mitattu ±7,7–12,5 ms. Laitteen oma kello voi olla
 * väärässä tai väärennetty, ja pisteet tulevat nopeudesta.
 *
 * ⚠️ NOPPA LASKEUTUU T0:SSA. `noppa3d.heita` kestää 1 300 ms, ja palvelin
 * antaa silmäluvun 1 500 ms ennen T0:aa — heitto käynnistetään siis
 * hetkellä `t0 − 1300`, jolloin se pysähtyy samalla sekunnilla kun
 * vastaaminen aukeaa. Kierroksen kello ei ole heiton kello.
 *
 * ⚠️ ISÄNTÄ ON TUOMARI. Palvelin ei tiedä mikä vastaus on oikein (se on
 * postilaatikko). Isännän laite arpoo silmäluvun, laskee oikean vastauksen
 * ja pisteyttää. Siksi `oikea` lasketaan VAIN täällä yhdessä paikassa.
 * ============================================================ */

'use strict';

var NR_TAHKOJA = 10;
var NR_HEITTO_MS = 1300;      /* noppa3d.js:n heiton kesto */
var NR_KYSELY_MS = 800;
var NR_MUISTI = 'nr-isanta';  /* isännän koodi + avain selaimen muistiin, jotta
                                 sivun lataus kesken pelin ei hukkaa huonetta */

var NR = {
  rooli: null, koodi: null, avain: null, id: null, tila: null,
  asetukset: { laji: 'plus', luku: 9, kierroksia: 10, aikaMs: 12000 },
  noppa: null, heitetty: 0, syote: '', lahetetty: 0, pisteytetty: 0,
  kysely: null, virheita: 0, nakyma: null, palkki: null
};

function nrE(id) { return document.getElementById(id); }

/* ---------------------------------------------------------------- näkymät */
var NR_NAKYMAT = ['nrLiity', 'nrAula', 'nrKierros', 'nrTulos', 'nrLoppu'];

function nrNayta(id) {
  if (NR.nakyma === id) return;
  NR.nakyma = id;
  for (var i = 0; i < NR_NAKYMAT.length; i++) {
    nrE(NR_NAKYMAT[i]).hidden = NR_NAKYMAT[i] !== id;
  }
}

function nrVirhe(el, teksti) {
  var p = nrE(el);
  p.textContent = teksti || '';
  p.hidden = !teksti;
}

/* ---------------------------------------------------------------- laskut */
/* ⚠️ YKSI PAIKKA. Sama funktio tuottaa sekä näytettävän tehtävän että
 * oikean vastauksen, joten ne eivät voi ajautua erilleen. */
function nrLasku(silmaluku, asetukset) {
  var luku = asetukset.luku;
  if (asetukset.laji === 'kerto') {
    return { teksti: silmaluku + ' × ' + luku, oikea: silmaluku * luku };
  }
  if (luku === 0) return { teksti: String(silmaluku), oikea: silmaluku };
  return { teksti: silmaluku + ' + ' + luku, oikea: silmaluku + luku };
}

function nrEsimerkkiTeksti(asetukset) {
  var a = nrLasku(3, asetukset), b = nrLasku(10, asetukset);
  return 'Esimerkki: ' + a.teksti + ' = ' + a.oikea + '  ·  ' + b.teksti + ' = ' + b.oikea;
}

/* ---------------------------------------------------------------- pisteet */
/* Oikein = 500 pistettä, ja nopeudesta enintään 500 lisää. ⚠️ Väärästä ei
 * vähennetä: tarkkuus näkyy siinä ettei pisteitä tule, eikä lapsi jää
 * miinukselle yhdestä hätiköinnistä. */
function nrPisteet(oikein, aikaMs, rajaMs) {
  if (!oikein) return 0;
  var osuus = Math.max(0, 1 - Math.max(0, aikaMs) / rajaMs);
  return Math.round(500 + 500 * osuus);
}

/* ---------------------------------------------------------------- noppa */
function nrNoppaValmis() {
  if (NR.noppa) return NR.noppa;
  NR.noppa = Noppa3D(nrE('nrNoppa'), 'apinavaaka/noppa/');
  return NR.noppa;
}

/* ---------------------------------------------------------------- yhteys */
async function nrApi(toiminto, data) {
  try {
    var vastaus = await api(toiminto, Object.assign({ koodi: NR.koodi, avain: NR.avain }, data || {}));
    NR.virheita = 0;
    nrE('nrYhteysVaro').hidden = true;
    return vastaus;
  } catch (e) {
    /* ⚠️ YKSI OHI MENNYT KYSELY EI OLE KATKENNUT YHTEYS. Ilmoitus vasta
     * kolmannesta peräkkäisestä, ja se poistuu heti kun yksi onnistuu. */
    if (e && e.yhteys) {
      NR.virheita++;
      if (NR.virheita >= YHTEYS_VIRHERAJA) nrE('nrYhteysVaro').hidden = false;
    }
    throw e;
  }
}

/* ---------------------------------------------------------------- liity */
async function nrLiity() {
  var koodi = nrE('nrKoodi').value.replace(/\D/g, '');
  var nimi = nrE('nrNimi').value;
  if (koodi.length !== 4) { nrVirhe('nrLiityVirhe', 'Pelikoodi on nelinumeroinen.'); return; }
  if (!nimi.trim()) { nrVirhe('nrLiityVirhe', 'Kirjoita pelaajanimi.'); return; }
  nrVirhe('nrLiityVirhe', '');
  nrE('nrLiityNappi').disabled = true;
  try {
    NR.koodi = koodi;
    NR.avain = null;
    var v = await api('liity', { koodi: koodi, nimi: nimi, vari: 1 + Math.floor(Math.random() * 10) });
    NR.rooli = 'pelaaja';
    NR.avain = v.pelaajaAvain;
    NR.id = v.pelaajaId;
    nrPaivita(v.tila);
    nrAloitaKysely();
  } catch (e) {
    NR.koodi = null;
    nrVirhe('nrLiityVirhe', (e && e.viesti) || 'Liittyminen ei onnistunut.');
  }
  nrE('nrLiityNappi').disabled = false;
}

/* ---------------------------------------------------------------- isäntä */
async function nrAvaaHuone() {
  nrE('nrIsannaksi').disabled = true;
  try {
    var v = await api('luo', { asetukset: NR.asetukset });
    NR.rooli = 'isanta';
    NR.koodi = v.koodi;
    NR.avain = v.isantaAvain;
    try { localStorage.setItem(NR_MUISTI, JSON.stringify({ koodi: v.koodi, avain: v.isantaAvain })); } catch (e) {}
    nrPaivita(v.tila);
    nrAloitaKysely();
  } catch (e) {
    nrVirhe('nrLiityVirhe', (e && e.viesti) || 'Pelin avaaminen ei onnistunut.');
    nrE('nrIsannaksi').disabled = false;
  }
}

async function nrLahetaAsetukset() {
  if (NR.rooli !== 'isanta' || !NR.koodi) return;
  try {
    var v = await nrApi('asetukset', { asetukset: NR.asetukset });
    nrPaivita(v.tila);
  } catch (e) { /* aula on voinut jo alkaa; kysely korjaa näytön */ }
}

async function nrAloitaKierros() {
  if (NR.rooli !== 'isanta' || !NR.tila) return;
  var n = (NR.tila.kierros ? NR.tila.kierros.n : 0) + 1;
  var silmaluku = 1 + Math.floor(Math.random() * NR_TAHKOJA);
  nrE('nrAloita').disabled = true;
  nrE('nrSeuraava').disabled = true;
  try {
    var v = await nrApi('aloitaKierros', { n: n, silmaluku: silmaluku });
    nrPaivita(v.tila);
  } catch (e) {
    nrE('nrAloita').disabled = false;
    nrE('nrSeuraava').disabled = false;
  }
}

/* Isäntä laskee ja lähettää kierroksen tuloksen. ⚠️ Kerran per kierros:
 * `pisteytetty` estää sen että kysely laukaisisi pisteytyksen uudelleen. */
async function nrPisteyta() {
  var t = NR.tila, k = t && t.kierros;
  if (NR.rooli !== 'isanta' || !k || NR.pisteytetty === k.n) return;
  NR.pisteytetty = k.n;
  var lasku = nrLasku(k.silmaluku, t.asetukset);
  var vastaukset = t.vastaukset || {};
  var rivit = [];
  for (var i = 0; i < t.pelaajat.length; i++) {
    var p = t.pelaajat[i];
    var v = vastaukset[p.id];
    var oikein = !!v && v.vastaus === lasku.oikea;
    var aika = v ? v.saapui - k.t0 : k.aikaMs;
    rivit.push({ id: p.id, pisteet: nrPisteet(oikein, aika, k.aikaMs), oikein: oikein });
  }
  try {
    var r = await nrApi('pisteyta', { n: k.n, oikea: lasku.oikea, rivit: rivit });
    nrPaivita(r.tila);
  } catch (e) { NR.pisteytetty = 0; }
}

/* ---------------------------------------------------------------- vastaus */
function nrSyoteNayta() {
  nrE('nrSyote').textContent = NR.syote === '' ? '' : NR.syote;
  nrE('nrLaheta').disabled = NR.syote === '';
}

/* ⚠️ «VASTASIT 14» VASTA KUN PALVELIN ON OTTANUT SEN VASTAAN.
 * 📐 Mitattu 10.12.2026 selaimessa: näyttö kertoi «Vastasit 14. Odota
 * muita…» samalla kun palvelimen `vastaukset` oli tyhjä — vastaus oli
 * torjuttu (`vaaraVaihe`, kierros oli ehtinyt loppua) ja virhe niellty.
 * Lapsi saa siis tiedon että hän vastasi, ja tulosruutu sanoo «Et
 * vastannut». Se osuisi joka kierroksen loppuun, kun aika loppuu juuri
 * painalluksen kohdalla.
 * ⚠️ Ja epäonnistuminen EI lukitse näppäimistöä, jos kierros on yhä
 * käynnissä: yksi ohi mennyt pyyntö ei ole käytetty vastaus. */
async function nrLahetaVastaus() {
  var t = NR.tila, k = t && t.kierros;
  if (NR.rooli !== 'pelaaja' || !k || NR.syote === '' || NR.lahetetty === k.n) return;
  NR.lahetetty = k.n;
  var luku = parseInt(NR.syote, 10);
  nrE('nrNappaimisto').hidden = true;
  nrE('nrOdota').hidden = false;
  nrE('nrOdota').textContent = 'Lähetetään…';
  try {
    await nrApi('vastaa', { n: k.n, vastaus: luku });
    nrE('nrOdota').textContent = 'Vastasit ' + luku + '. Odota muita…';
  } catch (e) {
    var yha = NR.tila && NR.tila.vaihe === 'kierros' && NR.tila.kierros && NR.tila.kierros.n === k.n
      && palvelinAika() < k.t0 + k.aikaMs;
    if (yha && e && e.yhteys) {
      /* Verkko pätki, kierros jatkuu: anna yrittää uudelleen. */
      NR.lahetetty = 0;
      nrE('nrOdota').hidden = true;
      nrE('nrNappaimisto').hidden = false;
      nrVirhe('nrLiityVirhe', '');
      return;
    }
    nrE('nrOdota').textContent = (e && e.virhe === 'myohassa') || !yha
      ? 'Aika loppui — vastaus ei ehtinyt perille.'
      : ((e && e.viesti) || 'Vastaus ei mennyt läpi.');
  }
}

/* ---------------------------------------------------------------- kierros */
function nrKierrosNaytto(t) {
  var k = t.kierros;
  nrE('nrKierrosNro').textContent = 'Kierros ' + k.n + '/' + t.asetukset.kierroksia;
  var oma = t.oma;
  nrE('nrPisteetNyt').textContent = oma ? oma.pisteet + ' p' : '';
  nrNoppaValmis();

  /* Noppa heitetään kerran per kierros, ja se ajoitetaan niin että se
   * pysähtyy T0:ssa. */
  if (k.silmaluku !== null && NR.heitetty !== k.n) {
    NR.heitetty = k.n;
    NR.syote = '';
    NR.lahetetty = 0;
    nrSyoteNayta();
    nrE('nrLasku').innerHTML = '&nbsp;';
    nrE('nrNappaimisto').hidden = true;
    nrE('nrOdota').hidden = true;
    var viive = Math.max(0, (k.t0 - NR_HEITTO_MS) - palvelinAika());
    setTimeout(function () {
      if (!NR.tila || !NR.tila.kierros || NR.tila.kierros.n !== k.n) return;
      nrNoppaValmis().heita(k.silmaluku);
    }, viive);
  }

  var jaljella = k.t0 + k.aikaMs - palvelinAika();
  var alkanut = palvelinAika() >= k.t0;

  if (alkanut && k.silmaluku !== null) {
    var lasku = nrLasku(k.silmaluku, t.asetukset);
    nrE('nrLasku').textContent = lasku.teksti + ' = ?';
    if (NR.rooli === 'pelaaja' && NR.lahetetty !== k.n && jaljella > 0) {
      nrE('nrNappaimisto').hidden = false;
      nrE('nrOdota').hidden = true;
    } else if (NR.rooli === 'pelaaja' && NR.lahetetty !== k.n) {
      nrE('nrNappaimisto').hidden = true;
      nrE('nrOdota').hidden = false;
      nrE('nrOdota').textContent = 'Aika loppui.';
    }
  } else if (!alkanut) {
    nrE('nrLasku').textContent = 'Valmiina…';
  }

  /* Aikapalkki. ⚠️ Luetaan palvelimen ajasta joka kehyksessä eikä
   * CSS-siirtymänä: välilehti taustalla jäädyttää animaatiot, ja palkki
   * näyttäisi silloin aikaa jota ei ole. */
  if (!NR.palkki) {
    NR.palkki = setInterval(function () {
      var tt = NR.tila, kk = tt && tt.kierros;
      if (!kk || tt.vaihe !== 'kierros') { nrE('nrAikapalkki').firstChild.style.width = '0%'; return; }
      var j = kk.t0 + kk.aikaMs - palvelinAika();
      var osuus = Math.max(0, Math.min(1, j / kk.aikaMs));
      nrE('nrAikapalkki').firstChild.style.width = (osuus * 100).toFixed(1) + '%';
    }, 100);
  }

  if (NR.rooli === 'isanta') {
    nrE('nrVastanneita').hidden = false;
    nrE('nrVastanneita').textContent = 'Vastannut ' + t.vastanneita + '/' + t.pelaajat.length;
    /* Kierros päättyy kun aika + armo on kulunut TAI kun kaikki ovat
     * vastanneet. */
    var kaikki = t.pelaajat.length > 0 && t.vastanneita >= t.pelaajat.length;
    if (kaikki || jaljella < -k.armoMs) nrPisteyta();
  }
}

/* ---------------------------------------------------------------- tulos */
function nrTulosNaytto(t) {
  var tulos = t.tulos;
  if (tulos) {
    var lasku = nrLasku(tulos.silmaluku, t.asetukset);
    nrE('nrTulosLasku').textContent = lasku.teksti + ' = ' + tulos.oikea;
  }
  var omaEl = nrE('nrOmaTulos');
  if (NR.rooli === 'pelaaja' && t.omaTulos) {
    var o = t.omaTulos;
    omaEl.hidden = false;
    omaEl.className = 'nr-oma-tulos ' + (o.oikein ? 'nr-oma-tulos--oikein' : 'nr-oma-tulos--vaarin');
    var rivi = o.oikein ? 'Oikein! +' + o.pisteet + ' p' : (o.vastaus === null ? 'Et vastannut.' : 'Vastasit ' + o.vastaus + '.');
    if (o.oikein && o.aikaMs !== null) rivi += ' (' + (o.aikaMs / 1000).toFixed(1) + ' s)';
    omaEl.textContent = rivi;
  } else {
    omaEl.hidden = true;
  }
  nrPistetaulu('nrPistetaulu', t.pelaajat);
  nrE('nrSeuraava').hidden = NR.rooli !== 'isanta';
  nrE('nrSeuraava').disabled = false;
  nrE('nrTulosOhje').hidden = NR.rooli === 'isanta';
}

function nrPistetaulu(id, pelaajat) {
  var jarjestys = pelaajat.slice().sort(function (a, b) { return b.pisteet - a.pisteet; });
  var ol = nrE(id);
  ol.innerHTML = '';
  for (var i = 0; i < jarjestys.length; i++) {
    var p = jarjestys[i];
    var li = document.createElement('li');
    li.className = 'nr-sija' + (NR.id === p.id ? ' nr-sija--oma' : '');
    var nimi = document.createElement('span');
    nimi.className = 'nr-sija-nimi';
    nimi.textContent = p.nimi;
    var pisteet = document.createElement('b');
    pisteet.className = 'nr-sija-pisteet';
    pisteet.textContent = p.pisteet + ' p';
    li.appendChild(nimi);
    li.appendChild(pisteet);
    ol.appendChild(li);
  }
}

/* ---------------------------------------------------------------- aula */
function nrAulaNaytto(t) {
  nrE('nrKoodiNayta').textContent = t.koodi;
  nrE('nrPelaajiaN').textContent = t.pelaajat.length;
  var ul = nrE('nrPelaajaLista');
  ul.innerHTML = '';
  for (var i = 0; i < t.pelaajat.length; i++) {
    var li = document.createElement('li');
    li.className = 'nr-pelaaja';
    li.textContent = t.pelaajat[i].nimi;
    ul.appendChild(li);
  }
  var isanta = NR.rooli === 'isanta';
  nrE('nrAsetukset').hidden = !isanta;
  nrE('nrAloita').hidden = !isanta;
  nrE('nrAloita').disabled = t.pelaajat.length === 0;
  nrE('nrAulaOhje').hidden = isanta;
  nrE('nrOsoiteNayta').textContent = isanta ? (location.host + location.pathname.replace(/[^/]*$/, 'nopparalli.html')) : '';
  if (isanta) {
    NR.asetukset = t.asetukset;
    nrAsetuksetNaytto();
  }
}

function nrAsetuksetNaytto() {
  var napit = document.querySelectorAll('.nr-valinta');
  for (var i = 0; i < napit.length; i++) {
    napit[i].classList.toggle('nr-valinta--on', napit[i].getAttribute('data-laji') === NR.asetukset.laji);
  }
  nrE('nrLukuNayta').textContent = NR.asetukset.luku;
  nrE('nrEsimerkki').textContent = nrEsimerkkiTeksti(NR.asetukset);
  nrE('nrKierroksia').value = NR.asetukset.kierroksia;
  nrE('nrAikaa').value = Math.round(NR.asetukset.aikaMs / 1000);
}

/* ---------------------------------------------------------------- tila */
function nrPaivita(tila) {
  if (!tila) return;
  NR.tila = tila;
  if (tila.vaihe === 'aula') { nrNayta('nrAula'); nrAulaNaytto(tila); return; }
  if (tila.vaihe === 'kierros') { nrNayta('nrKierros'); nrKierrosNaytto(tila); return; }
  if (tila.vaihe === 'tulos') { nrNayta('nrTulos'); nrTulosNaytto(tila); return; }
  if (tila.vaihe === 'loppu') {
    nrNayta('nrLoppu');
    nrPistetaulu('nrLoppuTaulu', tila.pelaajat);
    nrE('nrUusi').hidden = false;
  }
}

function nrAloitaKysely() {
  if (NR.kysely) return;
  NR.kysely = setInterval(async function () {
    if (!NR.koodi || !NR.avain) return;
    try {
      var v = await nrApi('tila', {});
      nrPaivita(v.tila);
    } catch (e) {
      /* Huone kadonnut (vanhentui tai poistettiin) → takaisin alkuun. */
      if (e && e.virhe === 'eiHuonetta') {
        clearInterval(NR.kysely);
        NR.kysely = null;
        NR.koodi = null; NR.avain = null; NR.rooli = null;
        try { localStorage.removeItem(NR_MUISTI); } catch (e2) {}
        nrNayta('nrLiity');
        nrVirhe('nrLiityVirhe', 'Peli päättyi tai vanheni.');
      }
    }
  }, NR_KYSELY_MS);
}

/* ---------------------------------------------------------------- kytkentä */
/* ⚠️ KYTKE KERRAN. Kaksi kuuntelijaa samassa napissa lähettäisi vastauksen
 * kahdesti. */
function nrKytke() {
  nrE('nrLiityNappi').addEventListener('click', nrLiity);
  nrE('nrIsannaksi').addEventListener('click', nrAvaaHuone);
  nrE('nrKoodi').addEventListener('keydown', function (e) { if (e.key === 'Enter') nrE('nrNimi').focus(); });
  nrE('nrNimi').addEventListener('keydown', function (e) { if (e.key === 'Enter') nrLiity(); });

  var napit = document.querySelectorAll('.nr-valinta');
  for (var i = 0; i < napit.length; i++) {
    napit[i].addEventListener('click', function () {
      NR.asetukset.laji = this.getAttribute('data-laji');
      /* Kertolaskussa 9 olisi kymppikertotaulun ohi: oletus on 2 kun laji
       * vaihtuu ensimmäisen kerran plussan oletuksesta. */
      if (NR.asetukset.laji === 'kerto' && NR.asetukset.luku === 9) NR.asetukset.luku = 2;
      nrAsetuksetNaytto();
      nrLahetaAsetukset();
    });
  }
  nrE('nrLukuVahemman').addEventListener('click', function () {
    NR.asetukset.luku = Math.max(0, NR.asetukset.luku - 1);
    nrAsetuksetNaytto(); nrLahetaAsetukset();
  });
  nrE('nrLukuEnemman').addEventListener('click', function () {
    NR.asetukset.luku = Math.min(20, NR.asetukset.luku + 1);
    nrAsetuksetNaytto(); nrLahetaAsetukset();
  });
  nrE('nrKierroksia').addEventListener('change', function () {
    NR.asetukset.kierroksia = Math.max(1, Math.min(30, parseInt(this.value, 10) || 10));
    nrAsetuksetNaytto(); nrLahetaAsetukset();
  });
  nrE('nrAikaa').addEventListener('change', function () {
    NR.asetukset.aikaMs = Math.max(3, Math.min(60, parseInt(this.value, 10) || 12)) * 1000;
    nrAsetuksetNaytto(); nrLahetaAsetukset();
  });

  nrE('nrAloita').addEventListener('click', nrAloitaKierros);
  nrE('nrSeuraava').addEventListener('click', nrAloitaKierros);
  nrE('nrUusi').addEventListener('click', function () { location.href = 'nopparalli.html' + (NR.rooli === 'isanta' ? '?isanta=1' : ''); });

  var numerot = document.querySelectorAll('.nr-numerot [data-nro]');
  for (var j = 0; j < numerot.length; j++) {
    numerot[j].addEventListener('click', function () {
      if (NR.syote.length >= 4) return;
      NR.syote += this.getAttribute('data-nro');
      nrSyoteNayta();
    });
  }
  nrE('nrPyyhi').addEventListener('click', function () { NR.syote = NR.syote.slice(0, -1); nrSyoteNayta(); });
  nrE('nrLaheta').addEventListener('click', nrLahetaVastaus);
  document.addEventListener('keydown', function (e) {
    if (NR.rooli !== 'pelaaja' || nrE('nrNappaimisto').hidden) return;
    if (/^[0-9]$/.test(e.key) && NR.syote.length < 4) { NR.syote += e.key; nrSyoteNayta(); }
    else if (e.key === 'Backspace') { NR.syote = NR.syote.slice(0, -1); nrSyoteNayta(); }
    else if (e.key === 'Enter') nrLahetaVastaus();
  });
}

async function nrAlusta() {
  nrKytke();
  nrSyoteNayta();
  var haku = new URLSearchParams(location.search);
  var koodi = (haku.get('koodi') || '').replace(/\D/g, '');
  if (koodi.length === 4) nrE('nrKoodi').value = koodi;

  /* Isännän sivun lataus kesken pelin: jatketaan samasta huoneesta. */
  if (haku.get('isanta')) {
    var muistettu = null;
    try { muistettu = JSON.parse(localStorage.getItem(NR_MUISTI) || 'null'); } catch (e) {}
    if (muistettu && muistettu.koodi && muistettu.avain) {
      NR.rooli = 'isanta'; NR.koodi = muistettu.koodi; NR.avain = muistettu.avain;
      try {
        var v = await api('tila', { koodi: NR.koodi, avain: NR.avain });
        nrPaivita(v.tila);
        nrAloitaKysely();
        return;
      } catch (e) {
        NR.rooli = null; NR.koodi = null; NR.avain = null;
        try { localStorage.removeItem(NR_MUISTI); } catch (e2) {}
      }
    }
    await nrAvaaHuone();
    return;
  }
  nrNayta('nrLiity');
}

document.addEventListener('DOMContentLoaded', nrAlusta);
