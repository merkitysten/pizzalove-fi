/* ============================================================
 * APINAN TAHTI — vaikeustason malli, YKSI LÄHDE
 *
 * ⚠️ IRROTETTU `peli.js`:stä 10.12.2026, koska Basson Nopparalli tarvitsee
 * saman mallin. Se oli yhden pelin sisällä, ja toinen peli olisi
 * kopioinut sen — tämän repon kallein vikaluokka. Käyttäjät:
 * `peli.js` (Pizza Party) ja `nopparalli.js`.
 * Vartija: `testit/apinatahtikoe.js` (ei ollut ennen tätä).
 *
 * ⚠️ APINAN VAIKEUSTASO ON KERROIN, EI SEKUNTIMÄÄRÄ (Marko 8.9.2026).
 *
 *      apinan aika = pelaajan miettimisaikojen MEDIAANI × kerroin
 *
 * Kiinteä sekunti on väärä kaikille: 6 s on ikuisuus aikuiselle ja hetki
 * kuusivuotiaalle. Kerroin sen sijaan tarkoittaa jokaiselle samaa —
 * «apina on yhtä nopea kuin sinä» on sama lupaus riippumatta siitä kuka
 * pelaa.
 *
 * ⚠️ Ja se on mitattu, ei arvattu. Sekuntilisä ei ole taitoneutraali, koska
 * taitoerot ovat suhteellisia: simuloituna `+2 s` antoi nopealle pelaajalle
 * 89 % ja hitaalle 69 % (hajonta 20 pistettä), kun `× 1,6` antoi 89 % ja
 * 86 % (hajonta 3). Kertoimen koko idea on poistaa juuri se ero.
 *
 * Kertoimet on valittu tavoitevoittoprosentin mukaan, 5 000 simuloitua
 * kierrosta kutakin (nopea 3 s · tavallinen 5 s · hidas 9 s mediaani).
 *
 * ⚠️ Nimi ja kuvaus EIVÄT ole täällä vaan `kielet.js`:ssä (avaimet
 * `taso.<avain>` ja `taso.<avain>.k`). Koodissa on vain se mikä ohjaa
 * peliä: kerroin. Näin uuden kielen lisääminen ei kosketa tätä tiedostoa.
 * ============================================================ */

var APINATASOT = [
  { avain: 'harjoittelu', kerroin: null },
  { avain: 'uninen',      kerroin: 1.8 },
  { avain: 'nalkainen',   kerroin: 1.3 },
  { avain: 'nopea',       kerroin: 1.0 },
  { avain: 'ahne',        kerroin: 0.8 },
];

/* ⚠️ Kun apina voittaa, EMME tiedä pelaajan aikaa — tiedämme vain että se oli
 * apinan aikaa PIDEMPI. Apinan ajan kirjaaminen sellaisenaan aliarvioisi
 * pelaajaa systemaattisesti, ja koska häviöt ovat pelaajan hitaita suorituksia,
 * tyypillinen aika painuisi kohti hänen nopeimpiaan. Simuloitu: apina karkaisi
 * ja pelaaja voittaisi 24 % siellä missä pitäisi olla ~50 %.
 *
 * Siksi häviö kirjataan arviona `apinan aika × AP_HAVIOKERROIN`. Marko hyväksyi
 * arvon 1,4 arvauksena, ja se on säädettävä luku eikä totuus.
 *
 * ⚠️ JA TÄSTÄ SEURAA VAIKEUSTASON ALARAJA, joka on johdettavissa:
 * vakaus vaatii että häviö vetää tyypillistä aikaa YLÖS, eli
 *
 *      kerroin × AP_HAVIOKERROIN > 1   →   kerroin > 1 / 1,4 = 0,714
 *
 * Sen alapuolella silmukka karkaa alaspäin eikä se ole vaikeusaste vaan
 * rikkinäinen malli: mitattuna kerroin 0,65 antoi 8 % ja 0,55 antoi 3 %.
 * Ahne apina on 0,8 — turvavälin päässä rajasta. */
var AP_HAVIOKERROIN = 1.4;

/* ⚠️ Mutta arviota on myös RAJATTAVA, ja se löytyi vasta ajamalla.
 * Helpolla tasolla apinan aika on jo valmiiksi väljä: `1,6 × 1,4 = 2,24`,
 * eli jokainen häviö väittäisi pelaajan käyttäneen yli kaksinkertaisen ajan
 * omaan tahtiinsa nähden. Mitattu: Uninen apina ajautui 16 sekuntiin
 * kolmen sekunnin pelaajalla. Vakaus säilyy (2 > 1), mutta ajautuminen
 * loppuu. */
var AP_HAVIOKATTO = 2;

/* Absoluuttinen katto on järjettömyyden esto, ei suunnittelunuppi. ⚠️ 14 s
 * oli liian matala: hitaalla pelaajalla (mediaani 9 s) se leikkasi Unisen
 * apinan 89 %:sta 81 %:iin, eli katto muutti vaikeustasoa. */
var AP_AIKAKATTO = 20000;
/* Ensimmäiselle kierrokselle ei ole vielä mitään mitattua. */
var AP_ALOITUSAIKA = 5000;
/* Ettei apina karkaa nollaan hyvin nopealla pelaajalla. */
var AP_AIKALATTIA = 800;

/* ⚠️ MEDIAANI EIKÄ KESKIARVO: yksi pitkä miettiminen ei saa siirtää apinan
 * tahtia, ja kertoimet on säädetty mediaania vasten (1,6 → 1,8 jne.), koska
 * mediaani on oikeavinossa jakaumassa keskiarvoa pienempi. */
function apTyypillinenAika(ajat) {
  var a = (ajat || []).slice().sort(function (x, y) { return x - y; });
  var n = a.length;
  if (!n) return 0;
  return n % 2 ? a[(n - 1) / 2] : (a[n / 2 - 1] + a[n / 2]) / 2;
}

/* Apinan aika millisekunteina, tai null jos apina ei kilpaile
 * (harjoittelutaso). */
function apApinanAika(ajat, kerroin) {
  if (!kerroin) return null;
  if (!ajat || !ajat.length) return AP_ALOITUSAIKA;
  return Math.min(AP_AIKAKATTO, Math.max(AP_AIKALATTIA, apTyypillinenAika(ajat) * kerroin));
}

/* Häviössä kirjattava arvio pelaajan ajasta, tai null jos ei kirjata. */
function apHavioArvio(ajat, kerroin) {
  var aika = apApinanAika(ajat, kerroin);
  if (!aika) return null;
  return (ajat && ajat.length)
    ? Math.min(aika * AP_HAVIOKERROIN, apTyypillinenAika(ajat) * AP_HAVIOKATTO)
    : aika * AP_HAVIOKERROIN;
}

function apTaso(avain) {
  for (var i = 0; i < APINATASOT.length; i++) if (APINATASOT[i].avain === avain) return APINATASOT[i];
  return APINATASOT[1];
}
