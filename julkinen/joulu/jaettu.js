/* Kalenterin ja kuvakirjan yhteiset tekstisaannot — YKSI lahde kahdelle sivulle.
   ============================================================================
   Kuvakirja (`kirja.html`, P10) nayttaa saman tarinan kuin kalenteri, ja
   lapsen oma toivepizza ja luukun 11 lauseke kuuluvat siihen kuten
   luukkuunkin. Ilman tata tiedostoa korvaussaanto olisi kirjoitettuna
   kahteen paikkaan, ja kun toinen joskus muuttuu (esim. ison alkukirjaimen
   ehto), kirja kertoisi lapsen toiveen eri tavalla kuin luukku — eika
   kumpikaan sivu huomaisi sita itse.
   Sama malli kuin `paivat.js` ja `tulostus.js`.

   ⚠️ TAMA TIEDOSTO EI LUE EIKA KIRJOITA LAITTEELLE MITAAN. Se saa toiveen
   ja lausekkeen kutsujalta; kumpikin sivu lukee ne itse omilla
   saannoillaan (kalenterin `?koe=1` ei lue mitaan, kirjan PDF-ajo ei
   myoskaan). Avain on tassa vain, jotta molemmat lukevat SAMAA avainta. */
var JOULUJAETTU = (function () {
  'use strict';

  /* ⚠️ AVAIMEN HISTORIA ON `kalenteri.js`:ssa (v2 → v3, 30.11.2026), ja
     sama kielto patee: ⛔ ala nosta tata 1.12. jalkeen, se pyyhkisi
     lapsen joulun. */
  var AVAIN = 'pl-joulu-2026-v3';

  function data() { return window.TARINA; }

  function luettelo(arvot) {
    var nimet = data().taytteet
      .filter(function (t) { return arvot.indexOf(t.arvo) >= 0; })
      .map(function (t) { return t.osittain; });
    if (nimet.length === 0) return '';
    if (nimet.length === 1) return nimet[0];
    return nimet.slice(0, -1).join(', ') + ' ja ' + nimet[nimet.length - 1];
  }

  function isoAlku(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  function toive(arvot, iso) {
    if (!arvot || !arvot.length) {
      return iso ? data().paikkamerkit.TOIVEPIZZA_tyhja_iso
                 : data().paikkamerkit.TOIVEPIZZA_tyhja_pieni;
    }
    var s = luettelo(arvot);
    return iso ? isoAlku(s) : s;
  }

  /* ⚠️ PAIKKAMERKKI EI SAA NAKYA LAPSELLE. {TOIVEPIZZA} ja {LAPSEN_LAUSEKE}
     korvataan AINA, myos silloin kun lapsi ei ole tehnyt sita tehtavaa,
     josta arvo syntyisi — oletukset ovat tarina.js:n `paikkamerkit`issa. */
  function korvaa(html, toiveArvot, lauseke) {
    html = html.replace(/\{TOIVEPIZZA\}/g, function (osuma, kohta) {
      // Isolla vain virkkeen alussa: «– Kalaa ja ananasta!» mutta
      // «Siinä oli kalaa ja ananasta.»
      var edella = html.slice(0, kohta).replace(/<[^>]*>/g, '');
      return toive(toiveArvot, !edella.trim() || /[–—\-.!?:]\s*$/.test(edella));
    });
    html = html.replace(/\{LAPSEN_LAUSEKE\}/g, function () {
      return lauseke || data().paikkamerkit.LAPSEN_LAUSEKE_oletus;
    });
    return html;
  }

  /* Onko luukku auki: kello TAI laitteen oma muisti avatuista. Sama
     saanto kuin kalenterissa, jotta kirja ei nayta lapselle eri luukkuja
     kuin kalenteri (esim. tammikuussa, kun kello ei enaa avaa mitaan). */
  function avautunut(paiva, avatut) {
    if ((avatut || []).indexOf(paiva) >= 0) return true;
    return JOULUPAIVA.paivaAuki(paiva);
  }

  /* ⚠️ «TARINA JATKUU.» ON TYHJAN KUITTAUKSEN MERKKI, EI KUITTAUS.
     Kalenteri nayttaa sen, kun vuorolla ei ole omaa kuittausta (luukut
     16 ja 22). Kuvakirja jattaa sen pois: kirjassa tarina jatkuu joka
     tapauksessa, ja rivi olisi pelkkaa kayttoliittymaa. */
  var TYHJA_KUITTAUS = 'Tarina jatkuu.';

  /* Kuittauksen merkki: lyhty, ei rastia (P4). Kalenteri ja kirja
     kayttavat samaa, jotta lapsi tunnistaa kirjassa oman kuittauksensa. */
  var LYHTY_MERKKI = '<svg viewBox="0 0 40 56" width="15" height="21"'
    + ' aria-hidden="true" focusable="false">'
    + '<path d="M14 4h12M20 4v4" stroke="#caa64a" stroke-width="2.6"'
    + ' stroke-linecap="round" fill="none"/>'
    + '<rect x="8" y="8" width="24" height="6" rx="2" fill="#caa64a"/>'
    + '<path d="M11 14h18l3 30H8z" fill="rgba(255,197,61,.30)" stroke="#caa64a"'
    + ' stroke-width="2.4" stroke-linejoin="round"/>'
    + '<ellipse cx="20" cy="30" rx="5.5" ry="8" fill="#ffd45e"/>'
    + '<rect x="6" y="44" width="28" height="6" rx="2" fill="#caa64a"/></svg>';

  /* Luukun 2 kirjeen taytteiden aanet arvojarjestyksessa (P36, P42). */
  function taytteidenAanet(arvot) {
    return (arvot || []).slice().sort(function (x, y) {
      return x - y;
    }).map(function (arvo) {
      return 'taytteet/tayte-' + (arvo < 10 ? '0' : '') + arvo;
    });
  }

  /* Tehty vuoro tiivistyy kuittaukseksi: lapsen tuotos, kuittaus ja hahmon
     repliikki. Kalenterin luukku ja kuvakirjan aukeama. */
  function tiivistaVuoro(kaari, kuittaus, teko) {

    // ⚠️ PANEELI TIIVISTYY. Kaikki napit katoavat — «En löydä», «Näytä,
    // miten tarina jatkuu» ja valintanapit — ja tilalle jää yksi rivi siitä
    // mitä tapahtui. Muuten lapsi jää katsomaan paneelia eikä huomaa, että
    // tarina jatkui.
    /* ⚠️ HAHMON VASTAUS EI SAA KADOTA TIIVISTYKSEEN. Paneeli pyyhittiin
       29.11.2026 asti tyhjäksi, ja tilalle jäi yleinen tilateksti — jolloin
       Poksin repliikki lapsen omaan ennusteeseen («Seitsemänkin on järkevä!»)
       ei näkynyt kertaakaan. Se on luukun pedagoginen ydin: lapsen erilainen
       sääntö tunnustetaan. Vastaus tunnistetaan `palaute--iloinen`-luokasta,
       jolla tehtävät jo merkitsevät hahmon repliikin — ohjeet jäävät pois. */
    var repliikki = kaari.querySelector('.palaute--iloinen');
    repliikki = repliikki && repliikki.textContent.trim();
    // Sama lause kahdesti näyttää virheeltä: «Lyhty syttyi.» / «Lyhty syttyi!»
    var sama = function (a, b) {
      var p = function (x) { return (x || '').toLowerCase().replace(/[.!?\s]/g, ''); };
      return p(a) === p(b);
    };
    if (sama(repliikki, teko) || sama(repliikki, kuittaus)) repliikki = null;
    /* ⚠️ JA LAPSEN OMA TUOTOS JÄÄ NÄKYVIIN. Toivepizza ja kympit katosivat
       samalla tavalla; lapsi haluaa nähdä tekemänsä. Tehtävä merkitsee
       säilytettävän `sailyta`-luokalla. */
    var tuotos = Array.prototype.slice.call(kaari.querySelectorAll('.sailyta'))
      .map(function (x) { return x.cloneNode(true); });

    kaari.innerHTML = '';
    kaari.classList.add('vuoro--tehty');
    var merkki = document.createElement('span');
    merkki.className = 'vuoro__merkki';
    /* ⚠️ LYHTY, EI RASTIA (koordinaattorin päätös P4, 30.11.2026). Rasti
       luetaan «oikein»-merkiksi, ja se näkyi MYÖS silloin kun Poksi teki
       tehtävän lapsen puolesta — kalenteri ei arvioi lasta. Lyhty on tarinan
       oma merkki: sama kuvio kuin yläpalkissa, pienenä ja omin värein (ei
       `currentColor`, joka olisi kuittauksen vihreä). */
    // Sama merkki kuvakirjassa (P10): yksi lahde, `jaettu.js`.
    merkki.innerHTML = LYHTY_MERKKI;
    merkki.setAttribute('aria-hidden', 'true');
    var teksti = document.createElement('span');
    teksti.className = 'vuoro__kuittaus';
    teksti.textContent = teko || kuittaus || TYHJA_KUITTAUS;
    kaari.appendChild(merkki);
    kaari.appendChild(teksti);
    if (repliikki) {
      var r = document.createElement('p');
      r.className = 'vuoro__repliikki';
      r.textContent = repliikki;
      kaari.appendChild(r);
    }
    if (tuotos.length) {
      var laatikko = document.createElement('div');
      laatikko.className = 'vuoro__tuotos';
      tuotos.forEach(function (x) {
        x.classList.remove('sailyta');
        /* ⚠️ NAPPI EI JÄÄ KUITTAUKSEEN NAPIKSI — EIKÄ RIITÄ, ETTÄ SE ON
           POISSA KÄYTÖSTÄ. Tässä luki aiemmin `b.disabled = true`, ja
           kävelijän oma väite sanoo silti «tehdyssä vuorossa on vielä
           nappeja»: pois käytöstä oleva nappi näyttää yhä napilta ja
           kutsuu napauttamaan. Ristiriita ei näkynyt ennen, koska yksikään
           säilytetty tuotos ei sisältänyt nappeja; luukut 15, 21 ja 23
           paljastivat sen.

           Nappi vaihdetaan `span`iksi, joka kantaa samat luokat — ilme
           tulee luokista, joten kuva ei muutu — ja `:where(.vuoro__inertti)`
           antaa sille `display`in NOLLATARKKUUDELLA, jotta komponentin oma
           sääntö voittaa aina. */
        /* ⚠️ SISÄKKÄINEN NAPPI VAATII KIERROKSEN KERRALLAAN. Jos nappi on
           toisen napin sisällä, ulommaisen `innerHTML`-kopio tuo sisältä
           UUDET nappielementit, eivätkä etukäteen kerätyt viittaukset osu
           niihin. Siksi vaihdetaan yksi kerrallaan, kunnes nappeja ei ole. */
        for (var kierros = 0; kierros < 200 && x.querySelector('button'); kierros++) {
          (function (b) {
            var tilalle = document.createElement('span');
            tilalle.className = b.className + ' vuoro__inertti';
            tilalle.innerHTML = b.innerHTML;
            var nimi = b.getAttribute('aria-label');
            if (nimi) { tilalle.setAttribute('role', 'img'); tilalle.setAttribute('aria-label', nimi); }
            else tilalle.setAttribute('aria-hidden', 'true');
            b.parentNode.replaceChild(tilalle, b);
          })(x.querySelector('button'));
        }
        laatikko.appendChild(x);
      });
      /* ⚠️ TUOTOS ENSIN, KUITTAUSLAUSE SEN ALLE (P77 kohta 1). Tassa luki
         `kaari.appendChild(laatikko)`, ja silloin lause tuli lapsen oman
         tyon PAALLE ylariville: «Vastasit 3. Paperista puuttui nelja
         paivaa.» kertoi tuloksen valmiiksi ennen kuin lapsi oli ehtinyt
         katsoa paperia. Jarjestys on osa vaitetta: lapsen tekema ylin,
         kuittaus sen alla, Jatka niiden alla. ⛔ Ala palauta `appendChild`ia
         — ruudukon `grid-column` yksin ei paata jarjestysta, vaan
         lahdejarjestys paattaa. */
      kaari.insertBefore(laatikko, merkki);
    }

  }

  /* Nappien viivakuvakkeet (P42), yhteiset kalenterille ja kuvakirjalle.
     Nuolet, rasti ja kaiutin ovat samat kuin luukussa. */
  var VIIVA = 'fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"';
  var KUVAKKEET = {
    kaiutin: '<path d="M4 9.5h3.2L12 5.6v12.8L7.2 14.5H4z" fill="currentColor"'
      + ' fill-opacity=".22" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>'
      + '<g ' + VIIVA + ' stroke-width="1.6"><path d="M15.4 9.2a4 4 0 0 1 0 5.6"/>'
      + '<path d="M18 6.8a7.5 7.5 0 0 1 0 10.4"/></g>',
    tauko: '<rect x="7.5" y="5.5" width="3.4" height="13" rx="1.1" fill="currentColor"/>'
      + '<rect x="13.1" y="5.5" width="3.4" height="13" rx="1.1" fill="currentColor"/>',
    jatka: '<path d="M8.4 5.6 18 12l-9.6 6.4z" fill="currentColor"'
      + ' stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
    vasen: '<path d="M15 5l-7 7 7 7" ' + VIIVA + ' stroke-width="2.4"/>',
    oikea: '<path d="M9 5l7 7-7 7" ' + VIIVA + ' stroke-width="2.4"/>',
    sulje: '<path d="M8 8l8 8M16 8l-8 8" ' + VIIVA + ' stroke-width="2.1"/>',
    uudelleen: '<path d="M18.5 12a6.5 6.5 0 1 1-2.1-4.8M18.6 4.4v3.9h-3.9" ' + VIIVA + ' stroke-width="2"/>'
  };
  function kuvake(nimi) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">'
      + KUVAKKEET[nimi] + '</svg>';
  }

  /* Soittimen laskut: kelauskohta osuutena ja aika tekstinä. */
  function soitinOsuus(leveys, x) {
    if (!leveys || leveys <= 0) return 0;
    var o = x / leveys;
    return o < 0 ? 0 : (o > 1 ? 1 : o);
  }
  function kello(sek) {
    if (!isFinite(sek) || sek < 0) sek = 0;
    var m = Math.floor(sek / 60), s2 = Math.floor(sek % 60);
    return m + ':' + (s2 < 10 ? '0' : '') + s2;
  }

  return { AVAIN: AVAIN, kuvake: kuvake, soitinOsuus: soitinOsuus, kello: kello, tiivistaVuoro: tiivistaVuoro, luettelo: luettelo, isoAlku: isoAlku, toive: toive,
           korvaa: korvaa, avautunut: avautunut, TYHJA_KUITTAUS: TYHJA_KUITTAUS,
           LYHTY_MERKKI: LYHTY_MERKKI, taytteidenAanet: taytteidenAanet };
})();
