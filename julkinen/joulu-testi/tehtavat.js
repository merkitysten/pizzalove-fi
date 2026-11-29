/* Lapsen vuorot. Yksi tehtävä = yksi funktio.

   tehtava(paikka, o, luukku, valmis, apu)
     paikka  elementti johon tehtävä piirretään
     o       tehtavat.json-rivi (laji + omat asetukset)
     luukku  koko luukun data (kuvat, päivä)
     valmis  kutsutaan kun lapsen vuoro on ohi
     apu     { taytteet, toive(), tallennaToive(), tallennaLauseke(), luettelo() }

   ⚠️ TEHTÄVÄ EI SANO «VÄÄRIN» EIKÄ PISTEYTÄ. Jos teko ei ratkaise
   tilannetta, maailma reagoi ja lapsi voi kokeilla uudelleen. «Näytä,
   miten tarina jatkuu» on aina tarjolla — sen piirtää kalenteri.js, ja
   se vie tarinaa eteenpäin täsmälleen samalla tavalla kuin ratkaisu.

   ⚠️ TEHTÄVÄ EI SAA PALJASTAA VASTAUSTA ENNEN LAPSEN TEKOA. Tarinan oma
   jälkiosa tekee sen vasta kun `valmis()` on kutsuttu. */
(function () {
'use strict';

function e(tagi, luokka, teksti) {
  var x = document.createElement(tagi);
  if (luokka) x.className = luokka;
  if (teksti !== undefined) x.textContent = teksti;
  return x;
}
function svg(tagi, attrit) {
  var x = document.createElementNS('http://www.w3.org/2000/svg', tagi);
  for (var k in attrit) x.setAttribute(k, attrit[k]);
  return x;
}
function palauteKentta(paikka) {
  var p = e('p', 'palaute palaute--ohje');
  p.setAttribute('role', 'status');
  paikka.appendChild(p);
  return p;
}
function kerro(kentta, teksti, iloinen) {
  kentta.textContent = teksti;
  kentta.className = 'palaute ' + (iloinen ? 'palaute--iloinen' : 'palaute--ohje');
}
function tayteNappi(t, naytaArvo) {
  var n = e('button', 'tayte');
  n.type = 'button';
  var pallo = e('span', 'tayte__pallo');
  pallo.style.background = t.vari;
  n.appendChild(pallo);
  n.appendChild(e('span', null, t.nimi));
  if (naytaArvo) n.appendChild(e('span', 'tayte__arvo', String(t.arvo)));
  n.setAttribute('aria-label', t.nimi + (naytaArvo ? ', arvo ' + t.arvo : ''));
  return n;
}
/* Vieritettävä etsintäkuva. Palauttaa { kehys, sisus }: osumapisteet
   lisätään `sisus`een, jonka leveys on kaksi kertaa laatikon leveys. */
function etsintaKuva(luukku, alt) {
  var kehys = e('div', 'etsinta');
  var sisus = e('div', 'etsinta__sisus');
  var kuva = e('img');
  kuva.src = 'kuvat/' + (luukku.kuva || '');
  kuva.alt = alt;
  sisus.appendChild(kuva);
  kehys.appendChild(sisus);
  // Kuva avautuu keskelle, jotta vieritettävyys on heti näkyvissä.
  // ⚠️ Vasta latauksen jälkeen: ennen sitä scrollWidth on kuvan korkeus 0.
  function keskita() {
    kehys.scrollLeft = (kehys.scrollWidth - kehys.clientWidth) / 2;
    kehys.scrollTop = (kehys.scrollHeight - kehys.clientHeight) / 2;
  }
  if (kuva.complete) setTimeout(keskita, 30);
  else kuva.addEventListener('load', keskita);
  return { kehys: kehys, sisus: sisus };
}

/* Pizzan pala: kaikilla SAMA säde, vain kärjen kulma muuttuu. Muuten
   koottu pizza olisi eri kokoinen ja luukun 4 koko ajatus kumoutuisi. */
function palanPolku(keskiX, keskiY, sade, alku, kulma) {
  var a1 = (alku - 90) * Math.PI / 180, a2 = (alku + kulma - 90) * Math.PI / 180;
  var iso = kulma > 180 ? 1 : 0;
  return 'M' + keskiX + ' ' + keskiY
    + ' L' + (keskiX + sade * Math.cos(a1)) + ' ' + (keskiY + sade * Math.sin(a1))
    + ' A' + sade + ' ' + sade + ' 0 ' + iso + ' 1 '
    + (keskiX + sade * Math.cos(a2)) + ' ' + (keskiY + sade * Math.sin(a2)) + ' Z';
}

var TEHTAVAT = {};

/* ---------------------------------------------- kertomus (ei vielä omaa tekoa) */
TEHTAVAT.kertomus = function (paikka, o, luukku, valmis) {
  var p = e('p', 'palaute palaute--ohje',
    'Tämän luukun oma tehtävä valmistuu ennen sen päivää.');
  paikka.appendChild(p);
};

/* ---------------------------------------------- 1 · lyhdyn valokivet */
TEHTAVAT.kivet = function (paikka, o, luukku, valmis, apu) {
  var loydetyt = [];
  var kehys = e('div', 'kivikehys');
  var ruudukko = e('div', 'kivet');
  ruudukko.setAttribute('role', 'list');
  ruudukko.setAttribute('aria-label', 'Lyhdyn kymmenen paikkaa');

  var kivet = {};
  apu.taytteet.forEach(function (t) {
    var k = e('div', 'kivi');
    k.setAttribute('role', 'listitem');
    if (o.paikalla.indexOf(t.arvo) >= 0) {
      k.classList.add('kivi--taynna');
      k.style.background = t.vari;
      k.setAttribute('aria-label', t.nimi + ' paikallaan');
    } else {
      k.setAttribute('aria-label', t.nimi + ' puuttuu');
    }
    kivet[t.arvo] = k;
    ruudukko.appendChild(k);
  });
  kehys.appendChild(ruudukko);
  paikka.appendChild(kehys);

  var palaute = palauteKentta(paikka);
  kerro(palaute, 'Lyhdystä puuttuu kolme kiveä. Etsi ne kuvasta.');

  var haku = etsintaKuva(luukku, 'Pizzatehdas — etsi kolme kiveä');
  var etsinta = haku.kehys;

  o.piilossa.forEach(function (k) {
    var tayte = apu.taytteet.filter(function (t) { return t.arvo === k.arvo; })[0];
    var n = e('button', 'loytopiste');
    n.type = 'button';
    n.style.left = (k.x * 100) + '%';
    n.style.top = (k.y * 100) + '%';
    n.setAttribute('aria-label', 'Kiiltävä kohta: ' + tayte.nimi + 'n värinen kivi');
    n.addEventListener('click', function () {
      if (loydetyt.indexOf(k.arvo) >= 0) return;
      loydetyt.push(k.arvo);
      n.classList.add('loytopiste--loydetty');
      n.disabled = true;
      var kivi = kivet[k.arvo];
      kivi.classList.add('kivi--taynna', 'kivi--uusi');
      kivi.style.background = tayte.vari;
      kivi.setAttribute('aria-label', tayte.nimi + ' paikallaan');
      if (loydetyt.length === 3) {
        kerro(palaute, 'Lyhty syttyi.', true);
        setTimeout(valmis, 650);
      } else {
        kerro(palaute, 'Löysit ' + tayte.nimi + 'n värisen kiven. Puuttuu vielä '
          + (3 - loydetyt.length) + '.', true);
      }
    });
    haku.sisus.appendChild(n);
  });
  paikka.appendChild(etsinta);
  paikka.appendChild(e('p', 'etsinta__ohje', 'Liikuta kuvaa sormella ja katso tarkkaan.'));

  var apunappi = e('button', 'nappi nappi--kevyt', 'En löydä — näytä mistä etsiä');
  apunappi.type = 'button';
  apunappi.addEventListener('click', function () {
    Array.prototype.slice.call(etsinta.querySelectorAll('.loytopiste'))
      .forEach(function (x) { x.classList.add('loytopiste--vihje'); });
    var jaljella = o.piilossa.filter(function (k) { return loydetyt.indexOf(k.arvo) < 0; });
    kerro(palaute, jaljella.map(function (k) { return k.vihje; }).join(' '));
  });
  var rivi = e('div', 'vuoro__apu');
  rivi.appendChild(apunappi);
  paikka.appendChild(rivi);
};

/* ---------------------------------------------- 2a · toivepizza (ja 24 varapolku) */
TEHTAVAT.toivepizza = function (paikka, o, luukku, valmis, apu) {
  var valitut = (apu.toive() || []).slice();

  var pohja = e('div', 'pohja');
  pohja.setAttribute('role', 'img');
  var tyhja = e('span', 'pohja__tyhja', 'Tyhjä pohja');
  function piirraPohja() {
    pohja.innerHTML = '';
    if (!valitut.length) { pohja.appendChild(tyhja); pohja.setAttribute('aria-label', 'Tyhjä pizzapohja'); return; }
    apu.taytteet.forEach(function (t) {
      if (valitut.indexOf(t.arvo) < 0) return;
      // Sama täyte näkyy muutamana palana, jotta pizza näyttää pizzalta.
      for (var i = 0; i < 3; i++) {
        var p = e('span', 'pohja__tayte');
        p.style.background = t.vari;
        pohja.appendChild(p);
      }
    });
    pohja.setAttribute('aria-label', 'Pizzassa on ' + apu.luettelo(valitut));
  }

  var taytteet = e('div', 'taytteet');
  apu.taytteet.forEach(function (t) {
    // ⚠️ EI ARVOJA NÄKYVISSÄ. Toive ei ole laskutehtävä.
    var n = tayteNappi(t, false);
    if (valitut.indexOf(t.arvo) >= 0) n.classList.add('tayte--valittu');
    n.addEventListener('click', function () {
      var i = valitut.indexOf(t.arvo);
      if (i >= 0) { valitut.splice(i, 1); n.classList.remove('tayte--valittu'); }
      else { valitut.push(t.arvo); n.classList.add('tayte--valittu'); }
      n.setAttribute('aria-pressed', valitut.indexOf(t.arvo) >= 0 ? 'true' : 'false');
      piirraPohja();
    });
    n.setAttribute('aria-pressed', valitut.indexOf(t.arvo) >= 0 ? 'true' : 'false');
    taytteet.appendChild(n);
  });

  paikka.appendChild(taytteet);
  paikka.appendChild(pohja);
  piirraPohja();

  var rivi = e('div', 'vuoro__apu');
  var nappi = e('button', 'nappi', 'Valmis');
  nappi.type = 'button';
  nappi.addEventListener('click', function () {
    apu.tallennaToive(valitut);
    valmis();
  });
  rivi.appendChild(nappi);
  paikka.appendChild(rivi);
};

/* ---------------------------------------------- 2b · jauhojälkien ennuste */
TEHTAVAT.ennuste = function (paikka, o, luukku, valmis, apu) {
  var jaljet = e('div', 'jaljet');
  o.ryhmat.forEach(function (maara, i) {
    var r = e('div', 'jalkiryhma');
    for (var k = 0; k < maara; k++) r.appendChild(e('span', 'jalki'));
    r.appendChild(e('span', 'jalkiryhma__nimi', (i + 1) + '. ryhmä: ' + maara));
    r.setAttribute('aria-label', (i + 1) + '. ryhmässä ' + maara + ' jälkeä');
    jaljet.appendChild(r);
  });
  var piilo = e('div', 'jalkiryhma');
  piilo.appendChild(e('span', 'jalkiryhma__nimi', 'kaapin takana: ?'));
  jaljet.appendChild(piilo);
  paikka.appendChild(jaljet);

  var valinnat = e('div', 'valinnat');
  var valittu = null;
  var palaute = palauteKentta(paikka);
  var tyonna = e('button', 'nappi', o.napautus.teksti);
  tyonna.type = 'button';
  tyonna.disabled = true;

  o.valinnat.forEach(function (luku) {
    var n = e('button', 'valinta', String(luku));
    n.type = 'button';
    n.addEventListener('click', function () {
      Array.prototype.slice.call(valinnat.children).forEach(function (x) {
        x.classList.remove('valinta--valittu');
        x.setAttribute('aria-pressed', 'false');
      });
      n.classList.add('valinta--valittu');
      n.setAttribute('aria-pressed', 'true');
      valittu = luku;
      tyonna.disabled = false;
      kerro(palaute, 'Ennustit ' + luku + '. Työnnä kaappia ja katso.');
    });
    valinnat.appendChild(n);
  });
  paikka.appendChild(valinnat);

  tyonna.addEventListener('click', function () {
    tyonna.disabled = true;
    // Kuva vaihtuu pehmeästi jälkeen-kuvaan.
    var kuva = document.getElementById('paivakuva');
    if (kuva && luukku.kuvaJalkeen) {
      kuva.style.transition = 'opacity .45s ease';
      kuva.style.opacity = '0.15';
      setTimeout(function () {
        kuva.src = 'kuvat/' + luukku.kuvaJalkeen;
        kuva.style.opacity = '1';
      }, 450);
    }
    piilo.innerHTML = '';
    for (var k = 0; k < o.paljastus; k++) piilo.appendChild(e('span', 'jalki'));
    piilo.appendChild(e('span', 'jalkiryhma__nimi', 'kaapin takana: ' + o.paljastus));
    piilo.setAttribute('aria-label', 'Kaapin takana oli ' + o.paljastus + ' jälkeä');
    var teksti = o.vastaukset[String(valittu)] || o.vastaukset.muu;
    kerro(palaute, teksti, true);
    setTimeout(valmis, 900);
  });
  var rivi = e('div', 'vuoro__apu');
  rivi.appendChild(tyonna);
  paikka.appendChild(rivi);
};

/* ---------------------------------------------- 3 · kummitushuhut */
TEHTAVAT.valinta = function (paikka, o, luukku, valmis, apu) {
  var valinnat = e('div', 'valinnat');
  var palaute = palauteKentta(paikka);
  var jatka = e('button', 'nappi', 'Jatka tarinaa');
  jatka.type = 'button';
  jatka.style.display = 'none';
  jatka.addEventListener('click', valmis);

  o.valinnat.forEach(function (v) {
    var n = e('button', 'valinta', v.teksti);
    n.type = 'button';
    n.addEventListener('click', function () {
      Array.prototype.slice.call(valinnat.children).forEach(function (x) {
        x.classList.remove('valinta--valittu');
      });
      n.classList.add('valinta--valittu');
      var paattaa = (o.paattaa || []).indexOf(v.tunnus) >= 0;
      kerro(palaute, o.vastaukset[v.tunnus] || o.vastaukset.muu, paattaa);
      if (paattaa) { setTimeout(valmis, 800); }
      else { jatka.style.display = ''; }   // lapsi saa myös jatkaa luvullaan
    });
    valinnat.appendChild(n);
  });
  paikka.appendChild(valinnat);
  var rivi = e('div', 'vuoro__apu');
  rivi.appendChild(jatka);
  paikka.appendChild(rivi);
};

/* ---------------------------------------------- 4 · palat takaisin pizzoiksi */
TEHTAVAT.palat = function (paikka, o, luukku, valmis, apu) {
  var palaute = palauteKentta(paikka);
  kerro(palaute, 'Napauta ensin palaa ja sitten pizzaa, johon se kuuluu.');

  var tila = o.pizzat.map(function (maara) { return { maara: maara, koossa: 0 }; });
  var valittuPala = null;

  var rivi = e('div', 'palarivi');
  var pizzat = e('div', 'pizzat');

  function piirraPizza(i) {
    var p = tila[i];
    var nappi = e('button', 'pizza');
    nappi.type = 'button';
    var s = svg('svg', { viewBox: '0 0 100 100', width: '96', height: '96' });
    s.appendChild(svg('circle', { cx: 50, cy: 50, r: 46, fill: '#efe6d6', stroke: '#d6c6a8', 'stroke-width': 2 }));
    var kulma = 360 / p.maara;
    for (var k = 0; k < p.koossa; k++) {
      s.appendChild(svg('path', {
        d: palanPolku(50, 50, 46, k * kulma, kulma),
        fill: '#f3c76f', stroke: '#c67f31', 'stroke-width': 1.5
      }));
    }
    nappi.appendChild(s);
    var nimi = e('span', 'pizza__nimi', p.maara + ' palaa — ' + p.koossa + '/' + p.maara);
    nappi.appendChild(nimi);
    if (p.koossa === p.maara) nappi.classList.add('pizza--valmis');
    nappi.setAttribute('aria-label', 'Pizza, joka on leikattu ' + p.maara
      + ' palaan. Koossa ' + p.koossa + ' palaa ' + p.maara + ':sta.');
    nappi.addEventListener('click', function () { aseta(i); });
    return nappi;
  }

  function piirra() {
    rivi.innerHTML = ''; pizzat.innerHTML = '';
    palat.forEach(function (pala, j) {
      if (pala.asetettu) return;
      var nappi = e('button', 'pala');
      nappi.type = 'button';
      var koko = 54;
      var s = svg('svg', { viewBox: '0 0 100 100', width: koko, height: koko });
      s.appendChild(svg('path', {
        d: palanPolku(50, 50, 46, 0, 360 / pala.maara),
        fill: valittuPala === j ? '#ffd79a' : '#f3c76f',
        stroke: '#c67f31', 'stroke-width': 2
      }));
      nappi.appendChild(s);
      if (valittuPala === j) nappi.classList.add('pala--valittu');
      nappi.setAttribute('aria-label', 'Pala, jollaisia pizzassa on ' + pala.maara);
      nappi.addEventListener('click', function () {
        valittuPala = (valittuPala === j ? null : j);
        piirra();
      });
      rivi.appendChild(nappi);
    });
    tila.forEach(function (p, i) { pizzat.appendChild(piirraPizza(i)); });
  }

  function aseta(i) {
    if (valittuPala === null) {
      kerro(palaute, 'Valitse ensin pala.');
      return;
    }
    var pala = palat[valittuPala];
    if (pala.maara !== tila[i].maara) {
      // Ei «väärin»: pala ei yksinkertaisesti ole tästä pizzasta.
      kerro(palaute, 'Tämä pala ei ole tämän pizzan kokoinen. Kokeile toista pizzaa.');
      return;
    }
    pala.asetettu = true;
    tila[i].koossa++;
    valittuPala = null;
    piirra();
    var valmiita = tila.filter(function (p) { return p.koossa === p.maara; }).length;
    if (valmiita === tila.length) {
      kerro(palaute, 'Kolme pizzaa koossa.', true);
      setTimeout(valmis, 700);
    } else {
      kerro(palaute, 'Hyvä. Palasia on vielä jäljellä.', true);
    }
  }

  var palat = [];
  o.pizzat.forEach(function (maara) {
    for (var k = 0; k < maara; k++) palat.push({ maara: maara, asetettu: false });
  });
  // Sekoitus kiinteällä kierrolla: sama näkymä joka kerta, ei sattumaa.
  palat.sort(function (a, b) { return (a.maara * 7 % 11) - (b.maara * 7 % 11); });

  paikka.appendChild(rivi);
  paikka.appendChild(pizzat);
  piirra();
};

/* ---------------------------------------------- 5 · arvo kymmenen */
TEHTAVAT.kymppi = function (paikka, o, luukku, valmis, apu) {
  var valitut = [], tehdyt = [];
  var palaute = palauteKentta(paikka);

  var taytteet = e('div', 'taytteet');
  var napit = {};
  apu.taytteet.forEach(function (t) {
    var n = tayteNappi(t, true);
    n.addEventListener('click', function () {
      var i = valitut.indexOf(t.arvo);
      if (i >= 0) valitut.splice(i, 1); else valitut.push(t.arvo);
      paivita();
    });
    napit[t.arvo] = n;
    taytteet.appendChild(n);
  });
  paikka.appendChild(taytteet);

  var summa = e('p', 'summa');
  paikka.appendChild(summa);
  var kympit = e('div', 'kympit');
  paikka.appendChild(kympit);

  var rivi = e('div', 'vuoro__apu');
  var nappi = e('button', 'nappi', 'Valmis');
  nappi.type = 'button';
  nappi.disabled = true;
  rivi.appendChild(nappi);
  paikka.appendChild(rivi);

  function laske() {
    return valitut.reduce(function (a, b) { return a + b; }, 0);
  }
  function paivita() {
    apu.taytteet.forEach(function (t) {
      napit[t.arvo].classList.toggle('tayte--valittu', valitut.indexOf(t.arvo) >= 0);
      napit[t.arvo].setAttribute('aria-pressed', valitut.indexOf(t.arvo) >= 0 ? 'true' : 'false');
    });
    var s = laske();
    summa.textContent = 'Summa: ' + s;
    if (s === o.tavoite) {
      tehdyt.push(valitut.slice().sort(function (a, b) { return a - b; }));
      var merkki = e('span', 'kymppi', valitut.slice().sort(function (a, b) { return a - b; }).join(' + ') + ' = 10');
      kympit.appendChild(merkki);
      valitut = [];
      nappi.disabled = false;
      kerro(palaute, 'Kymmenen! Kokeile toistakin tapaa, jos keksit.', true);
      paivita();
    } else if (s > o.tavoite) {
      kerro(palaute, 'Summa meni yli kymmenen. Ota jotain pois.');
    } else if (s > 0) {
      kerro(palaute, 'Puuttuu vielä ' + (o.tavoite - s) + '.');
    } else {
      kerro(palaute, 'Napauta täytteitä, kunnes summa on kymmenen.');
    }
  }
  paivita();

  var EHDOTUKSET = [[1, 9], [2, 8], [3, 7], [4, 6], [1, 2, 7], [1, 3, 6],
                    [1, 4, 5], [2, 3, 5], [1, 2, 3, 4], [10]];
  function nimi(arvo) {
    return apu.taytteet.filter(function (t) { return t.arvo === arvo; })[0].nimi;
  }
  nappi.addEventListener('click', function () {
    var kaytetyt = tehdyt.map(function (x) { return x.join(','); });
    var uusi = EHDOTUKSET.filter(function (x) { return kaytetyt.indexOf(x.join(',')) < 0; })[0];
    // Täytteen nimi mukaan: luku yksin ei kerro mistä kymmenen syntyi.
    var teksti = uusi.length === 1
      ? o.poksinTapa + ' Pelkkä ' + nimi(uusi[0]) + ', jonka arvo on ' + uusi[0] + '.'
      : o.poksinTapa + ' ' + apu.isoAlku(apu.luettelo(uusi))
        + ': ' + uusi.join(' + ') + ' = 10.';
    var oliivi = tehdyt.some(function (x) { return x.indexOf(1) >= 0; });
    if (!oliivi) teksti += ' ' + o.oliivikysymys;
    kerro(palaute, teksti, true);
    setTimeout(valmis, 1200);
  });
};

/* ---------------------------------------------- 6 · täyteimurit */
TEHTAVAT.imurit = function (paikka, o, luukku, valmis, apu) {
  var palaute = palauteKentta(paikka);
  var rivi = e('div', 'tomaatit');
  rivi.setAttribute('role', 'img');
  paikka.appendChild(rivi);

  var valinnat = e('div', 'valinnat');
  valinnat.style.display = 'none';
  var nappiRivi = e('div', 'vuoro__apu');
  var uudestaan = e('button', 'nappi nappi--kevyt', 'Katso uudelleen');
  uudestaan.type = 'button';
  uudestaan.addEventListener('click', function () { aja(); });
  nappiRivi.appendChild(uudestaan);

  function aja() {
    rivi.innerHTML = '';
    for (var k = 0; k < o.alku; k++) rivi.appendChild(e('span', 'tomaatti'));
    rivi.setAttribute('aria-label', o.alku + ' tomaattia');
    kerro(palaute, 'Ensimmäinen apina imi ' + o.alku + ' tomaattia.');
    var vietyja = 0, i = 0;
    function imu() {
      if (i >= o.imut.length) {
        kerro(palaute, 'Montako ensimmäiselle apinalle jäi?');
        valinnat.style.display = '';
        return;
      }
      var maara = o.imut[i];
      kerro(palaute, (i === 0 ? 'Toinen' : 'Kolmas') + ' apina imi niistä ' + maara + '.');
      var kaikki = rivi.querySelectorAll('.tomaatti');
      for (var k = 0; k < maara; k++) {
        (function (solmu) {
          setTimeout(function () { solmu.classList.add('tomaatti--viety'); }, k * 180);
        })(kaikki[vietyja + k]);
      }
      vietyja += maara;
      i++;
      setTimeout(imu, maara * 180 + 900);
    }
    setTimeout(imu, 1100);
  }

  o.valinnat.forEach(function (luku) {
    var n = e('button', 'valinta', String(luku));
    n.type = 'button';
    n.addEventListener('click', function () {
      Array.prototype.slice.call(valinnat.children).forEach(function (x) {
        x.classList.remove('valinta--valittu');
      });
      n.classList.add('valinta--valittu');
      // Ei arviota: tarinan oma vastaus tulee seuraavassa osassa.
      kerro(palaute, 'Katsotaan, mitä apina sanoo.', true);
      setTimeout(valmis, 700);
    });
    valinnat.appendChild(n);
  });
  paikka.appendChild(valinnat);
  paikka.appendChild(nappiRivi);
  aja();
};

/* ---------------------------------------------- 7 · puuttuvat päivät */
TEHTAVAT.paivat = function (paikka, o, luukku, valmis, apu) {
  var palaute = palauteKentta(paikka);
  kerro(palaute, 'Paperissa näkyy kolme päivää. Viikossa niitä on ' + o.kaikki.length + '.');

  var paperi = e('div', 'kympit');
  o.kaikki.forEach(function (p, i) {
    var merkki = e('span', 'kymppi', i < o.nakyvat.length ? p : '?');
    if (i >= o.nakyvat.length) { merkki.style.background = '#f4f0e7'; merkki.style.color = '#9a9186'; merkki.style.borderColor = '#e2dbcd'; }
    paperi.appendChild(merkki);
  });
  paikka.appendChild(paperi);

  var vaihe = 1;
  var valinnat = e('div', 'valinnat');
  o.valinnat.forEach(function (luku) {
    var n = e('button', 'valinta', String(luku));
    n.type = 'button';
    n.addEventListener('click', function () {
      if (vaihe !== 1) return;
      Array.prototype.slice.call(valinnat.children).forEach(function (x) {
        x.classList.remove('valinta--valittu');
      });
      n.classList.add('valinta--valittu');
      vaihe = 2;
      kerro(palaute, 'Hyvä. Etsi nyt paperin toinen puolikas kuvasta.', true);
      etsinta.style.display = '';
    });
    valinnat.appendChild(n);
  });
  paikka.appendChild(valinnat);

  var haku = etsintaKuva(luukku, 'Pizzatehdas — etsi paperin toinen puolikas');
  var etsinta = haku.kehys;
  etsinta.style.display = 'none';
  var piste = e('button', 'loytopiste');
  piste.type = 'button';
  piste.style.left = (o.puolikas.x * 100) + '%';
  piste.style.top = (o.puolikas.y * 100) + '%';
  piste.setAttribute('aria-label', o.puolikas.teksti);
  piste.addEventListener('click', function () {
    piste.disabled = true;
    kerro(palaute, 'Löysit sen.', true);
    setTimeout(valmis, 600);
  });
  haku.sisus.appendChild(piste);
  paikka.appendChild(etsinta);

  var rivi = e('div', 'vuoro__apu');
  var apunappi = e('button', 'nappi nappi--kevyt', 'En löydä — näytä mistä etsiä');
  apunappi.type = 'button';
  apunappi.addEventListener('click', function () {
    piste.classList.add('loytopiste--vihje');
    etsinta.style.display = '';
  });
  rivi.appendChild(apunappi);
  paikka.appendChild(rivi);
};

window.TEHTAVAT = TEHTAVAT;
})();
