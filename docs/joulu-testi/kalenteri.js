/* Pizzatehtaan kadonnut sydän — kalenterin runko.
   Tarina tulee tarina.js:stä (generoitu), tehtävät tehtavat.js:stä.

   ⚠️ KALENTERI EI SANO «VÄÄRIN». Jos lapsen teko ei ratkaise tilannetta,
   maailma reagoi (vaaka ei tasapainotu, uuni ei vielä yski) ja lapsi voi
   kokeilla uudelleen. Avustettu eteneminen on yhtä lailla osallistumista:
   luukku merkitään koetuksi samalla tavalla, ilman eroa.

   ⚠️ PAIKKAMERKKI EI SAA NÄKYÄ LAPSELLE. {TOIVEPIZZA} ja {LAPSEN_LAUSEKE}
   korvataan AINA, myös silloin kun lapsi ei ole tehnyt sitä tehtävää,
   josta arvo syntyisi — oletukset ovat tarina.js:n `paikkamerkit`issä.

   Kehittäjätila: ?kaikki=1 avaa kaikki luukut · ?paiva=N teeskentelee
   joulukuun N. päivää · ?koe=1 ajaa itsetestin. */
(function () {
'use strict';

var T = window.TARINA;
var AVAIN = 'pl-joulu-2026-v2';
var par = new URLSearchParams(location.search);

var tila = {
  avatut:   lue('-avatut', []),
  koetut:   lue('-koetut', []),
  toive:    lue('-toivepizza', null),
  lauseke:  lue('-lauseke', null)
};

/* ---------------------------------------------------------- varasto */
/* localStorage voi heittää yksityisessä selauksessa. Sivun on toimittava
   silloinkin: muisti katoaa, tarina ei. */
function lue(nimi, oletus) {
  try {
    var s = localStorage.getItem(AVAIN + nimi);
    return s === null ? oletus : JSON.parse(s);
  } catch (e) { return oletus; }
}
function talleta(nimi, arvo) {
  try { localStorage.setItem(AVAIN + nimi, JSON.stringify(arvo)); } catch (e) {}
}

/* ---------------------------------------------------------- aika */
function kaikkiAuki() { return par.get('kaikki') === '1'; }

function nyt() {
  var teeskentele = parseInt(par.get('paiva'), 10);
  if (teeskentele >= 1 && teeskentele <= 31) {
    var d = new Date();
    d.setMonth(11); d.setDate(teeskentele);
    return d;
  }
  return new Date();
}

function avautunut(paiva) {
  if (kaikkiAuki() || tila.avatut.indexOf(paiva) >= 0) return true;
  var n = nyt();
  return n.getMonth() === 11 && n.getDate() >= paiva;
}
function koettu(paiva) { return tila.koetut.indexOf(paiva) >= 0; }

/* Tehtaan vaihe seuraa EDISTYMISTÄ, ei kelloa: kuva vaihtuu vasta
   tarinallisen käänteen jälkeen. Ja koska ehto on «onko luukku koettu»,
   vanhan luukun avaaminen uudelleen ei voi palauttaa tehdasta synkemmäksi. */
function vaihe() {
  var paras = T.vaiheet[0];
  T.vaiheet.forEach(function (v) {
    if ((v.alkaen <= 1 || koettu(v.alkaen - 1)) && v.nro > paras.nro) paras = v;
  });
  return paras;
}

/* ---------------------------------------------------------- paikkamerkit */
function luettelo(arvot) {
  var nimet = T.taytteet
    .filter(function (t) { return arvot.indexOf(t.arvo) >= 0; })
    .map(function (t) { return t.osittain; });
  if (nimet.length === 0) return '';
  if (nimet.length === 1) return nimet[0];
  return nimet.slice(0, -1).join(', ') + ' ja ' + nimet[nimet.length - 1];
}

function isoAlku(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

function toivepizzaTeksti(iso) {
  var arvot = tila.toive;
  if (!arvot || !arvot.length) {
    return iso ? T.paikkamerkit.TOIVEPIZZA_tyhja_iso
               : T.paikkamerkit.TOIVEPIZZA_tyhja_pieni;
  }
  var s = luettelo(arvot);
  return iso ? isoAlku(s) : s;
}

function korvaaPaikkamerkit(html) {
  html = html.replace(/\{TOIVEPIZZA\}/g, function (osuma, kohta) {
    // Isolla vain virkkeen alussa: «– Kalaa ja ananasta!» mutta
    // «Siinä oli kalaa ja ananasta.»
    var edella = html.slice(0, kohta).replace(/<[^>]*>/g, '');
    return toivepizzaTeksti(!edella.trim() || /[–—\-.!?:]\s*$/.test(edella));
  });
  html = html.replace(/\{LAPSEN_LAUSEKE\}/g, function () {
    return tila.lauseke || T.paikkamerkit.LAPSEN_LAUSEKE_oletus;
  });
  return html;
}

/* ---------------------------------------------------------- lauta */
var kehys  = document.getElementById('kehys');
var tausta = document.getElementById('tausta');
var lista  = document.getElementById('lista');
var tilarivi = document.getElementById('tila');
var arkki  = document.getElementById('arkki');
var sisus  = document.getElementById('arkkiSisus');
var lyhty  = document.getElementById('lyhty');

function paikka(paiva) {
  return T.paikat.filter(function (p) { return p.paiva === paiva; })[0];
}
function luukkuData(paiva) {
  return T.luukut.filter(function (l) { return l.paiva === paiva; })[0];
}

function piirraLauta() {
  var v = vaihe();
  var uusi = 'kuvat/' + v.kuva;
  if (tausta.getAttribute('src') !== uusi) {
    tausta.setAttribute('src', uusi);
    tausta.classList.add('vaihtuu');
    setTimeout(function () { tausta.classList.remove('vaihtuu'); }, 950);
  }
  tausta.alt = 'Pizzatehdas: ' + v.nimi;

  Array.prototype.slice.call(kehys.querySelectorAll('.luukku'))
    .forEach(function (e) { e.remove(); });

  var tanaan = nyt().getMonth() === 11 ? nyt().getDate() : 0;
  T.paikat.forEach(function (p) {
    var nappi = document.createElement('button');
    nappi.className = 'luukku';
    nappi.textContent = p.paiva;
    nappi.style.left = (p.x * 100) + '%';
    nappi.style.top  = (p.y * 100) + '%';
    var auki = avautunut(p.paiva);
    nappi.setAttribute('aria-label', luukunNimi(p.paiva, auki));
    if (!auki) {
      nappi.classList.add('luukku--lukossa');
      nappi.disabled = true;
    } else {
      if (koettu(p.paiva)) nappi.classList.add('luukku--koettu');
      if (p.paiva === tanaan && !koettu(p.paiva)) nappi.classList.add('luukku--tanaan');
      nappi.addEventListener('click', function () { avaaLuukku(p.paiva); });
    }
    kehys.appendChild(nappi);
  });

  piirraLista();
  paivitaLyhty();
  piirraTilarivi();
}

function luukunNimi(paiva, auki) {
  var l = luukkuData(paiva);
  if (!auki) return paiva + '. joulukuuta — aukeaa vasta omana päivänään';
  return paiva + '. joulukuuta — ' + l.otsikko + (koettu(paiva) ? ' (koettu)' : '');
}

/* Kuvasta etsiminen on leikkiä. Se ei saa olla ainoa tie sisään. */
function piirraLista() {
  lista.innerHTML = '';
  var ohje = document.createElement('p');
  ohje.className = 'lista__ohje';
  ohje.textContent = 'Luukut ovat piilossa kuvassa. Tästä pääset myös suoraan.';
  lista.appendChild(ohje);
  T.paikat.forEach(function (p) {
    var n = document.createElement('button');
    n.className = 'lista__nappi';
    n.textContent = p.paiva;
    var auki = avautunut(p.paiva);
    n.setAttribute('aria-label', luukunNimi(p.paiva, auki));
    if (!auki) { n.disabled = true; }
    else {
      if (koettu(p.paiva)) n.classList.add('lista__nappi--koettu');
      n.addEventListener('click', function () { avaaLuukku(p.paiva); });
    }
    lista.appendChild(n);
  });
}

/* 24 porrasta, ei numeroa eikä pisteitä. */
function paivitaLyhty() {
  var osuus = tila.koetut.length / 24;
  lyhty.style.setProperty('--valo', String(Math.min(1, osuus)));
}

function piirraTilarivi() {
  var n = nyt();
  if (kaikkiAuki()) { tilarivi.textContent = 'Kehittäjätila: kaikki luukut auki.'; return; }
  if (n.getMonth() !== 11) { tilarivi.textContent = 'Ensimmäinen luukku aukeaa 1. joulukuuta.'; return; }
  var auki = T.paikat.filter(function (p) { return avautunut(p.paiva); }).length;
  var kokematta = auki - tila.koetut.filter(function (p) { return avautunut(p); }).length;
  tilarivi.textContent = kokematta > 0
    ? (kokematta === 1 ? 'Yksi luukku odottaa sinua.' : kokematta + ' luukkua odottaa sinua.')
    : 'Olet käynyt kaikissa auki olevissa luukuissa.';
}

/* ---------------------------------------------------------- arkki */
var nyky = null;   // { luukku, kohta, varapolkuTehty }

function avaaLuukku(paiva) {
  var l = luukkuData(paiva);
  if (!l || !avautunut(paiva)) return;
  if (tila.avatut.indexOf(paiva) < 0) {
    tila.avatut.push(paiva);
    talleta('-avatut', tila.avatut);
  }
  nyky = { luukku: l, kohta: 0, varapolkuTehty: false };
  sisus.innerHTML = '';
  sisus.appendChild(otsikkoOsa(l));
  if (!arkki.open) arkki.showModal();
  jatka();
  sisus.focus();
}

function otsikkoOsa(l) {
  var kaari = document.createElement('div');

  var kuva = document.createElement('img');
  kuva.className = 'paivakuva';
  kuva.alt = l.otsikko;
  if (l.kuva) {
    kuva.src = 'kuvat/' + l.kuva;
  } else {
    // Oma päiväkuva puuttuu: rajaus vaihekuvasta luukun kohdalta.
    var p = paikka(l.paiva);
    kuva.src = 'kuvat/' + vaihe().kuva;
    kuva.classList.add('paivakuva--rajaus');
    kuva.style.objectPosition = (p.x * 100) + '% ' + (p.y * 100) + '%';
    kuva.alt = l.otsikko + ' (kuva tulee myöhemmin)';
  }
  kuva.id = 'paivakuva';
  kuva.setAttribute('role', 'button');
  kuva.setAttribute('tabindex', '0');
  kuva.title = 'Napauta: näytä koko kuva';
  function vaihdaKoko() {
    var koko = kuva.classList.toggle('paivakuva--koko');
    kuva.title = koko ? 'Napauta: pienennä kuva' : 'Napauta: näytä koko kuva';
  }
  kuva.addEventListener('click', vaihdaKoko);
  kuva.addEventListener('keydown', function (ev) {
    if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); vaihdaKoko(); }
  });
  kaari.appendChild(kuva);

  var s = document.createElement('div');
  s.className = 'sisus';
  var merkki = document.createElement('span');
  merkki.className = 'paivamerkki';
  merkki.textContent = l.paiva + '. joulukuuta';
  var osa = document.createElement('span');
  osa.className = 'osamerkki';
  osa.textContent = l.osa.replace(/^OSA\s+/, '');
  var h = document.createElement('h2');
  h.className = 'otsikko';
  h.id = 'arkkiOtsikko';
  h.textContent = l.otsikko;
  s.appendChild(merkki); s.appendChild(osa); s.appendChild(h);
  kaari.appendChild(s);
  return kaari;
}

/* Putki: tarina → lapsen vuoro → tarina. Yksi vaihe kerrallaan, ja
   jälkiosa näkyy vasta teon jälkeen. */
function jatka() {
  var l = nyky.luukku;
  while (nyky.kohta < l.osat.length) {
    var o = l.osat[nyky.kohta];

    // Luukku 24: jos lapsen toivetta ei ole muistissa, Basso kysyy sen
    // nyt — ennen viimeistä tarinaosaa, jossa toive mainitaan.
    if (o.laji === 'tarina' && l.varapolku && !nyky.varapolkuTehty
        && nyky.kohta === l.osat.length - 1
        && (!tila.toive || !tila.toive.length)) {
      nyky.varapolkuTehty = true;
      lisaaTarina('<p>– Hetkinen. Me emme ole vielä kysyneet sinulta!</p>');
      // ⚠️ Askel taaksepäin, koska `vuoroValmis` kasvattaa kohtaa yhdellä.
      // Ilman tätä viimeinen tarinaosa — se, jossa lapsen oma toivepizza
      // on reen pohjalla — jäisi kokonaan näyttämättä. Juuri se osa on
      // koko 24 päivän tarinan loppu.
      nyky.kohta--;
      lisaaVuoro({ laji: 'vuoro', tehtava: 'toivepizza',
                   ohje: 'Valitse toivepizzasi.' });
      return;
    }

    if (o.laji === 'tarina') { lisaaTarina(o.html); nyky.kohta++; continue; }
    lisaaVuoro(o);
    return;
  }
  paata();
}

function lisaaTarina(html) {
  var d = document.createElement('div');
  d.className = 'tarina tarina--uusi';
  d.innerHTML = korvaaPaikkamerkit(html);
  var s = sisus.querySelector('.sisus');
  (s || sisus).appendChild(d);
  vierita(d);
}

function lisaaVuoro(o) {
  var kaari = document.createElement('section');
  kaari.className = 'vuoro';
  kaari.setAttribute('aria-label', 'Sinun vuorosi');

  if (o.ohje) {
    var ohje = document.createElement('p');
    ohje.className = 'vuoro__ohje';
    ohje.textContent = o.ohje;
    kaari.appendChild(ohje);
  }
  var paikkaTeholle = document.createElement('div');
  kaari.appendChild(paikkaTeholle);

  var apu = document.createElement('div');
  apu.className = 'vuoro__apu';
  var nappi = document.createElement('button');
  nappi.className = 'nappi nappi--kevyt';
  nappi.textContent = 'Näytä, miten tarina jatkuu';
  nappi.addEventListener('click', function () { vuoroValmis(kaari); });
  apu.appendChild(nappi);
  kaari.appendChild(apu);

  sisus.appendChild(kaari);
  vierita(kaari);

  var tee = window.TEHTAVAT[o.tehtava || o.laji] || window.TEHTAVAT.kertomus;
  tee(paikkaTeholle, o, nyky.luukku, function () { vuoroValmis(kaari); }, apuvalineet());
}

function vuoroValmis(kaari) {
  // ⚠️ Tehtävä voi kutsua tämän viiveellä. Jos lapsi ehtii sulkea arkin
  // sillä välin, `nyky` on jo null — ja ilman tätä riviä sivu kaatuisi
  // juuri siinä kohdassa, jossa lapsi teki kaiken oikein.
  if (!nyky) return;
  // Lukitaan vain tämän vuoron omat kontrollit, ei koko arkkia.
  Array.prototype.slice.call(kaari.querySelectorAll('button, input'))
    .forEach(function (e) { e.disabled = true; });
  nyky.kohta++;
  jatka();
}

function paata() {
  var paiva = nyky.luukku.paiva;
  if (!koettu(paiva)) {
    tila.koetut.push(paiva);
    talleta('-koetut', tila.koetut);
  }
  var loppu = document.createElement('div');
  loppu.className = 'vuoro__apu';
  loppu.style.margin = '20px 22px 0';
  var n = document.createElement('button');
  n.className = 'nappi';
  n.textContent = 'Sulje luukku';
  n.addEventListener('click', function () { arkki.close(); });
  loppu.appendChild(n);
  sisus.appendChild(loppu);
  vierita(loppu);
  piirraLauta();
}

function vierita(e) {
  if (!e.scrollIntoView) return;
  try { e.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
  catch (x) { e.scrollIntoView(); }
}

/* Tehtävien käytettävissä oleva vähimmäisrajapinta. Tehtävä ei kosketa
   localStorageen eikä tarinaan suoraan. */
function apuvalineet() {
  return {
    taytteet: T.taytteet,
    toive: function () { return tila.toive; },
    tallennaToive: function (arvot) {
      tila.toive = arvot.slice(); talleta('-toivepizza', tila.toive);
    },
    tallennaLauseke: function (s) {
      tila.lauseke = s; talleta('-lauseke', s);
    },
    luettelo: luettelo,
    isoAlku: isoAlku
  };
}

/* ⚠️ `close` EI TULE HETI. Selain lähettää sen omana tehtävänään, siis
   vasta seuraavalla kierroksella — ja jos lapsi on siinä välissä ehtinyt
   avata uuden luukun, tämä nollaisi juuri avatun luukun tilan. Silloin
   kaikki napit näyttäisivät toimivan, mutta tarina ei etenisi.
   `arkki.open` kertoo, onko luukku jo uudelleen auki. */
arkki.addEventListener('close', function () {
  if (!arkki.open) nyky = null;
  piirraLauta();
});

/* ---------------------------------------------------------- itsetesti */
function koeAjo() {
  var vaitteita = 0, virheet = [];
  function vaite(ehto, teksti) {
    vaitteita++;
    if (!ehto) virheet.push(teksti);
  }

  // 1 · data
  vaite(T.luukut.length === 24, 'luukkuja ei ole 24');
  vaite(T.paikat.length === 24, 'luukkupaikkoja ei ole 24');
  vaite(T.vaiheet.length === 5, 'vaiheita ei ole 5');
  vaite(T.taytteet.length === 10, 'täytteitä ei ole 10');
  var vuoroja = 0;
  T.luukut.forEach(function (l) {
    vaite(!!l.otsikko, 'luukulta ' + l.paiva + ' puuttuu otsikko');
    vaite(l.osat.length > 0, 'luukku ' + l.paiva + ' on tyhjä');
    vaite(l.osat.some(function (o) { return o.laji === 'tarina'; }),
          'luukussa ' + l.paiva + ' ei ole tarinaa');
    l.osat.forEach(function (o) {
      if (o.laji === 'vuoro') {
        vuoroja++;
        vaite(!!window.TEHTAVAT[o.tehtava || o.laji],
              'luukku ' + l.paiva + ': tehtävää ' + o.tehtava + ' ei ole');
      } else {
        vaite(o.html.indexOf('LAPSEN VUORO') < 0 && o.html.indexOf('VARAPOLKU') < 0,
              'luukku ' + l.paiva + ': ohjemerkintä vuotaa näkyviin');
      }
    });
  });
  vaite(vuoroja === 25, 'lapsen vuoroja on ' + vuoroja + ', pitäisi olla 25');

  // 2 · paikkamerkit korvautuvat AINA, myös ilman tallennettua toivetta
  var vanhaToive = tila.toive;
  [null, [], [10, 3], [1, 2, 10]].forEach(function (t) {
    tila.toive = t;
    T.luukut.forEach(function (l) {
      l.osat.forEach(function (o) {
        if (o.laji !== 'tarina') return;
        var s = korvaaPaikkamerkit(o.html);
        vaite(s.indexOf('{') < 0,
              'luukku ' + l.paiva + ': paikkamerkki jäi korvaamatta (toive=' + JSON.stringify(t) + ')');
      });
    });
  });
  tila.toive = [10, 3];
  vaite(toivepizzaTeksti(false) === 'ananasta ja kalaa',
        'luettelo ei ole arvojärjestyksessä: ' + toivepizzaTeksti(false));
  vaite(toivepizzaTeksti(true) === 'Ananasta ja kalaa', 'iso alkukirjain puuttuu');
  tila.toive = [1, 2, 10];
  vaite(toivepizzaTeksti(false) === 'oliivia, tomaattia ja kalaa',
        'kolmen luettelo väärin: ' + toivepizzaTeksti(false));
  tila.toive = [];
  vaite(toivepizzaTeksti(false) === T.paikkamerkit.TOIVEPIZZA_tyhja_pieni,
        'tyhjä toive ei saa omaa tekstiään');
  // Luukku 2: «– {TOIVEPIZZA}!» on virkkeen alku → iso kirjain.
  var l2 = T.luukut[1];
  tila.toive = [10];
  var h2 = korvaaPaikkamerkit(l2.osat.filter(function (o) {
    return o.laji === 'tarina' && o.html.indexOf('huokaisi') >= 0; })[0].html);
  vaite(h2.indexOf('– Kalaa!') >= 0, 'luukku 2: toive ei ala isolla: ' + h2.slice(0, 60));
  // Luukku 24: «Siinä oli {TOIVEPIZZA}.» on keskellä virkettä → pieni.
  var h24 = korvaaPaikkamerkit(T.luukut[23].osat.filter(function (o) {
    return o.laji === 'tarina' && o.html.indexOf('Siinä oli') >= 0; })[0].html);
  vaite(h24.indexOf('Siinä oli kalaa.') >= 0, 'luukku 24: toive ei ole pienellä');
  tila.toive = vanhaToive;

  // 3 · päivämäärä: lukossa oleva luukku ei aukea
  var vanhatAvatut = tila.avatut;
  tila.avatut = [];
  var oikeaHaku = par.get;
  par.get = function (k) { return k === 'paiva' ? '5' : (k === 'kaikki' ? null : oikeaHaku.call(par, k)); };
  vaite(avautunut(5) === true, '5. päivä ei aukea 5. joulukuuta');
  vaite(avautunut(4) === true, '4. päivä ei aukea 5. joulukuuta');
  vaite(avautunut(6) === false, '6. päivä aukeaa liian aikaisin');
  vaite(avautunut(24) === false, '24. päivä aukeaa liian aikaisin');
  par.get = oikeaHaku;
  tila.avatut = vanhatAvatut;

  // 4 · vaihe seuraa edistymistä eikä palaa taaksepäin
  var vanhatKoetut = tila.koetut;
  tila.koetut = [];                vaite(vaihe().nro === 1, 'alkuvaihe ei ole 1');
  tila.koetut = [8];               vaite(vaihe().nro === 2, 'luukku 8 ei vaihda vaihetta 2:een');
  tila.koetut = [8, 17];           vaite(vaihe().nro === 3, 'luukku 17 ei vaihda vaihetta 3:een');
  tila.koetut = [8, 17, 20];       vaite(vaihe().nro === 4, 'luukku 20 ei vaihda vaihetta 4:een');
  tila.koetut = [8, 17, 20, 24];   vaite(vaihe().nro === 5, 'luukku 24 ei vaihda vaihetta 5:een');
  tila.koetut = [8, 17, 20, 24, 1];vaite(vaihe().nro === 5, 'vanhan luukun avaaminen synkensi tehtaan');
  tila.koetut = vanhatKoetut;

  // 5 · jokainen luukku piirtyy, ja jokaisessa vuorossa on avustettu
  //     eteneminen. Tama avaa luukut oikeasti — se on ainoa tapa nahda,
  //     etta tehtava ylipaataan piirtyy.
  var pKoetut = tila.koetut.slice(), pAvatut = tila.avatut.slice(), pToive = tila.toive;
  var haku = par.get;
  par.get = function (k) { return k === 'kaikki' ? '1' : haku.call(par, k); };
  T.luukut.forEach(function (l) {
    avaaLuukku(l.paiva);
    vaite(sisus.querySelectorAll('.tarina').length > 0,
          'luukku ' + l.paiva + ': tarina ei piirry');
    if (l.osat.some(function (o) { return o.laji === 'vuoro'; })) {
      var v = sisus.querySelector('.vuoro');
      vaite(!!v, 'luukku ' + l.paiva + ': lapsen vuoro ei piirry');
      if (v) {
        var napit = Array.prototype.slice.call(v.querySelectorAll('button'));
        vaite(napit.some(function (n) {
          return n.textContent.indexOf('Näytä, miten tarina jatkuu') >= 0;
        }), 'luukku ' + l.paiva + ': avustettu eteneminen puuttuu');
      }
    }
    if (arkki.open) arkki.close();
  });
  par.get = haku;
  tila.koetut = pKoetut; tila.avatut = pAvatut; tila.toive = pToive;
  talleta('-koetut', pKoetut); talleta('-avatut', pAvatut); talleta('-toivepizza', pToive);
  piirraLauta();

  // 6 · käyttöliittymän teksteissä ei saa olla sanaa «väärin»
  var teksti = document.body.innerText || '';
  vaite(teksti.toLowerCase().indexOf('väärin') < 0,
        'sivulla lukee «väärin»');

  // 7 · LÄPIKÄVELY: jokainen valmis luukku pitää voida kokea loppuun asti
  //     lapsen omin napautuksin. Tämä on ainoa väite, joka näkee tehtävän
  //     toimivan — kaikki muu tarkistaa rakennetta.
  // ⚠️ Läpikävely on aloitettava tyhjästä. Jos selaimessa on jo koettuja
  //    luukkuja edelliseltä kerralta, `toimi` lopettaa heti ensimmäisellä
  //    askeleella — ja koe näyttäisi vihreältä mittaamatta mitään.
  tila.koetut = [];
  tila.toive = null;
  kavele(1, function () { varapolkuKoe(lopeta); });

  /* ⚠️ LUUKKU 24 ILMAN TALLENNETTUA TOIVETTA. Basso kysyy toiveen vasta
     siinä, ja sen jälkeen on vielä tultava se osa, jossa toive on reen
     pohjalla. Ilman tätä väitettä lapsi voisi valita toiveensa ja saada
     vastaukseksi pelkän «Sulje luukku» — mitattu 29.11.2026. */
  function varapolkuKoe(lopuksi) {
    tila.toive = null;
    tila.koetut = tila.koetut.filter(function (p) { return p !== 24; });
    par.get = function (k) { return k === 'kaikki' ? '1' : haku.call(par, k); };
    avaaLuukku(24);
    par.get = haku;
    toimi(24, 0, function () {
      var teksti = sisus.innerText || '';
      vaite(teksti.indexOf('Hetkinen. Me emme ole vielä kysyneet') >= 0,
            'luukku 24: varapolku ei kysy toivetta, vaikka tallennusta ei ole');
      vaite(teksti.indexOf('lyhdyn kantaja') >= 0,
            'luukku 24: viimeinen tarinaosa jäi näyttämättä varapolun jälkeen');
      vaite(tila.toive && tila.toive.length > 0, 'luukku 24: varapolun toive ei tallentunut');
      if (tila.toive && tila.toive.length) {
        vaite(teksti.indexOf(luettelo(tila.toive)) >= 0,
              'luukku 24: lapsen oma toive ei näy lopussa (' + luettelo(tila.toive) + ')');
      }
      vaite(teksti.indexOf('{') < 0, 'luukku 24: paikkamerkki jäi näkyviin');
      if (arkki.open) arkki.close();
      lopuksi();
    });
  }

  function lopeta() {
    tila.koetut = pKoetut; tila.avatut = pAvatut; tila.toive = pToive;
    talleta('-koetut', pKoetut); talleta('-avatut', pAvatut); talleta('-toivepizza', pToive);
    var pre = document.createElement('pre');
    pre.id = 'koetulos';
    pre.textContent = (virheet.length ? '🔴 ' + virheet.length + ' virhettä\n' + virheet.join('\n')
                                      : '✅ kaikki kunnossa')
      + '\nAjettuja väitteitä: ' + vaitteita;
    document.body.appendChild(pre);
  }

  /* Käy luukut 1–7 läpi oikeilla napautuksilla. Askel kerrallaan, koska
     tehtävät etenevät viiveillä (kuvan häivytys, palautteen lukuaika). */
  function kavele(paiva, lopuksi) {
    if (paiva > 24) { lopuksi(); return; }
    par.get = function (k) { return k === 'kaikki' ? '1' : haku.call(par, k); };
    avaaLuukku(paiva);
    par.get = haku;
    toimi(paiva, 0, function () {
      var loppu = Array.prototype.slice.call(sisus.querySelectorAll('button'))
        .some(function (b) { return b.textContent === 'Sulje luukku'; });
      var jaljella = Array.prototype.slice.call(sisus.querySelectorAll('.vuoro button'))
        .filter(function (b) { return !b.disabled; })
        .map(function (b) { return b.textContent.slice(0, 22); }).join(' / ');
      vaite(loppu, 'luukku ' + paiva + ': tarina ei päässyt loppuun lapsen omin '
        + 'napautuksin (jäljellä: ' + (jaljella || 'ei nappeja') + '; palaute: '
        + ((sisus.querySelector('.palaute') || {}).textContent || '—').slice(0, 60) + ')');
      vaite(koettu(paiva), 'luukku ' + paiva + ': luukku ei merkitty koetuksi');
      vaite((sisus.innerText || '').toLowerCase().indexOf('väärin') < 0,
            'luukku ' + paiva + ': arkissa lukee «väärin»');
      if (arkki.open) arkki.close();
      kavele(paiva + 1, lopuksi);
    });
  }

  function nappi(teksti) {
    return Array.prototype.slice.call(sisus.querySelectorAll('.vuoro button'))
      .filter(function (b) { return b.textContent.indexOf(teksti) >= 0 && !b.disabled; })[0];
  }
  function uudet(valitsin) {
    return Array.prototype.slice.call(sisus.querySelectorAll(valitsin))
      .filter(function (x) { return !x.disabled && x.offsetParent !== null; });
  }

  /* Yksi askel = yksi napautus. Jatkaa kunnes luukku on koettu tai
     askeleita on liikaa (silloin jokin tehtävä ei etene — ja se näkyy
     ylempänä «ei päässyt loppuun» -väitteenä). */
  function toimi(paiva, askel, valmis) {
    if (koettu(paiva) || askel > 60) { setTimeout(valmis, 120); return; }
    var tehty = false;
    var pisteet = uudet('.loytopiste');
    var taytteet = uudet('.tayte');
    var valinnat = uudet('.valinta');
    var palat = uudet('.pala');
    var kymppeja = sisus.querySelectorAll('.kymppi').length;
    var valittuja = sisus.querySelectorAll('.tayte--valittu').length;

    if (pisteet.length) { pisteet[0].click(); tehty = true; }
    else if (nappi('Työnnä kaappia')) { nappi('Työnnä kaappia').click(); tehty = true; }
    else if (palat.length) {
      var maara = parseInt(palat[0].getAttribute('aria-label').replace(/\D+/g, ''), 10);
      palat[0].click();
      var sopii = function (x) {
        return x.getAttribute('aria-label').indexOf('leikattu ' + maara + ' palaan') >= 0;
      };
      if (askel === 0) {
        // ⚠️ TAHALLAAN VÄÄRÄ SIIRTO. Tämä on ainoa kohta, jossa maailma
        //    kieltäytyy — ja siksi ainoa paikka, jossa «väärin» voisi
        //    livahtaa tekstiin. Ilman tätä väitettä sanan voi kirjoittaa
        //    palautteeseen eikä mikään huomaa.
        var vaara = uudet('.pizza').filter(function (x) { return !sopii(x); })[0];
        if (vaara) {
          vaara.click();
          var p = sisus.querySelector('.palaute');
          vaite(p && p.textContent.length > 3,
                'luukku 4: väärä siirto ei sano mitään');
          vaite(p && p.textContent.toLowerCase().indexOf('väärin') < 0,
                'luukku 4: väärästä siirrosta sanotaan «väärin»: ' + (p || {}).textContent);
          tehty = true;
        }
      }
      if (!tehty) {
        var kohde = uudet('.pizza').filter(sopii)[0];
        if (kohde) { kohde.click(); tehty = true; }
      }
    }
    else if (sisus.querySelector('.summa')) {
      // Luukku 5: täytteitä kunnes summa on kymmenen, sitten Valmis.
      if (kymppeja >= 1 && nappi('Valmis')) { nappi('Valmis').click(); }
      else {
        var summa = parseInt((sisus.querySelector('.summa').textContent.match(/\d+/) || [0])[0], 10);
        var osuva = taytteet.filter(function (t) {
          return t.getAttribute('aria-label').indexOf('arvo ' + (10 - summa)) > 0;
        })[0] || taytteet[0];
        osuva.click();
      }
      tehty = true;
    }
    else if (taytteet.length) {
      // Toivepizza: yksi täyte ja sitten Valmis. Ilman tätä ehtoa sama
      // nappi naksuisi päälle ja pois loputtomiin.
      if (valittuja === 0) taytteet[0].click();
      else if (nappi('Valmis')) nappi('Valmis').click();
      tehty = true;
    }
    else if (valinnat.length) {
      // «Ei voi tietää» jos se on tarjolla, muuten ensimmäinen.
      var ei = valinnat.filter(function (v) { return v.textContent.indexOf('Ei voi') >= 0; })[0];
      (ei || valinnat[0]).click(); tehty = true;
    }
    else if (nappi('Valmis')) { nappi('Valmis').click(); tehty = true; }
    else if (uudet('.vuoro button').length === 1 && nappi('Näytä, miten')) {
      // Vuoro, jossa ei ole muuta kuin avustettu eteneminen (luukut 8–24,
      // joiden oma tehtävä rakennetaan vasta myöhemmin). ⚠️ Ehto on
      // «yksi ainoa nappi» eikä «ei mitään klikattavaa», jotta luukun 6
      // animaation odottaminen ei hyppää avustettuun etenemiseen.
      nappi('Näytä, miten').click(); tehty = true;
    }
    // Jos mikään ei ollut napautettavissa, tehtävä odottaa omaa
    // animaatiotaan (luukku 6) — annetaan sen edetä ja kysytään uudelleen.
    setTimeout(function () { toimi(paiva, askel + 1, valmis); }, tehty ? 260 : 700);
  }
}

/* ---------------------------------------------------------- käynnistys */
piirraLauta();
if (par.get('koe') === '1') {
  // Kuvien lataus ei saa estää itsetestiä.
  setTimeout(koeAjo, 60);
}
if (par.get('avaa')) {
  var p = parseInt(par.get('avaa'), 10);
  setTimeout(function () { avaaLuukku(p); }, 30);
}

window.JOULU = {               // testiajuria varten, ei sivun omaa käyttöä
  avaa: avaaLuukku, tila: tila, vaihe: vaihe,
  korvaa: korvaaPaikkamerkit, avautunut: avautunut
};

})();
