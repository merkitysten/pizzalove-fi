/* Joulukalenterin paivasaanto — YKSI lahde kahdelle sivulle.
   ===========================================================
   `kalenteri.js` ja `varityskuvat.html` kysyvat molemmat saman
   kysymyksen: onko luukku N auki tanaan. Ilman tata tiedostoa saanto
   olisi kirjoitettuna kahteen paikkaan, ja kun toinen joskus muuttuu,
   varityskuvasivu alkaisi nayttaa luukkuja joita kalenteri ei viela
   avaa — tai paivastyoisi niita. Kumpaakaan ei huomaisi kukaan, koska
   kumpikin sivu olisi omasta mielestaan oikeassa.

   ⚠️ Tama tiedosto EI lue eika kirjoita laitteelle mitaan (P12). Se
   katsoo vain kelloa ja osoiteriviä. */
var JOULUPAIVA = (function () {
  /* ⚠️ TAMA OLIO ON JAETTAVA, EI KOPIOITAVA. `kalenteri.js` ottaa sen
     tasta (`JOULUPAIVA.par`), koska kavelija testaa luukkuja
     KORVAAMALLA `par.get`-metodin: kaksi erillista URLSearchParams-oliota
     nayttaisivat taysin samalta, mutta korvaus osuisi vain toiseen — ja
     kavelija jaisi ensimmaiseen avaamattomaan luukkuun.
     📐 Mitattu 3.12.2026: nain kavi, ja oire oli `nyky`-olion
     null-kaatuminen aivan toisaalla. */
  var par = new URLSearchParams(location.search);

  /* Kehittajatila: ?kaikki=1 avaa kaikki luukut. */
  function kaikkiAuki() { return par.get('kaikki') === '1'; }

  /* ?paiva=N teeskentelee joulukuun N. paivaa — testaajan valine,
     jolla kellon siirtamista ei tarvita. */
  function nyt() {
    var teeskentele = parseInt(par.get('paiva'), 10);
    if (teeskentele >= 1 && teeskentele <= 31) {
      var d = new Date();
      d.setMonth(11); d.setDate(teeskentele);
      return d;
    }
    return new Date();
  }

  /* Monesko joulukuuta tanaan on; 0 muina kuukausina. */
  function joulukuunPaiva() {
    var n = nyt();
    return n.getMonth() === 11 ? n.getDate() : 0;
  }

  /* Onko luukku N auki KELLON mukaan. ⚠️ Kalenteri lisaa tahan viela
     oman muistinsa (`tila.avatut`), jota tama tiedosto ei tunne: se ei
     saa lukea laitetta. */
  function paivaAuki(paiva) {
    if (kaikkiAuki()) return true;
    var n = nyt();
    return n.getMonth() === 11 && n.getDate() >= paiva;
  }

  return {
    par: par,
    kaikkiAuki: kaikkiAuki,
    nyt: nyt,
    joulukuunPaiva: joulukuunPaiva,
    paivaAuki: paivaAuki
  };
})();
