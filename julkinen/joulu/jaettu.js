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

  return { AVAIN: AVAIN, luettelo: luettelo, isoAlku: isoAlku, toive: toive,
           korvaa: korvaa, avautunut: avautunut, TYHJA_KUITTAUS: TYHJA_KUITTAUS,
           LYHTY_MERKKI: LYHTY_MERKKI, taytteidenAanet: taytteidenAanet };
})();
