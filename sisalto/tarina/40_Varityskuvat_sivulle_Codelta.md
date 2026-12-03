# Värityskuvat kalenteriin (P46, osa 2) — Code 3.12.2026

Koordinaattorin P46 teki 24 tulostettavaa arkkia
(`_tyotiedostot/varityskuvat/`). Tämä on niiden **jakelu sivustolla**:
mitä rakennettiin, mitä jätettiin tekemättä ja miksi.

---

## 1. Mitä rakennettiin

| osa | tiedosto |
|---|---|
| 24 arkkia + esikatselukuvat | `julkinen/joulu/varityskuvat/` (48 tiedostoa, 22 Mt) |
| oma sivu | `julkinen/joulu/varityskuvat.html` |
| päiväsääntö yhtenä lähteenä | `julkinen/joulu/paivat.js` (uusi) |
| linkki kalenterin valikosta | `julkinen/joulu/index.html` |
| linkki pizzalove.fi:n etusivulta | `rakenna.py` + `sisalto/fi.json` |
| vartija | `tyokalut/joulukoe.py` osa 1 |

Sivu näyttää **vain avautuneiden luukkujen** kuvat, uusin ensin, ja
kertoo montako on vielä tulossa. Kuvat ovat 560 px leveitä webp-
esikatseluja (55–67 kt), ja «Tulosta» avaa A4-PDF:n omaan välilehteensä.

## 2. ⚠️ KOOTTUA 01–24 -PDF:ÄÄ EI VIEDÄ SIVUSTOLLE

Työkansiossa on `varityskuvat_luukut_01-24.pdf`, jossa on kaikki 24 arkkia.
Sivustolla se **näyttäisi joulukuun kaikki luukut etukäteen** — saman asian,
jonka koko kalenterin rakenne estää, ja jonka koordinaattori kielsi
somessa (*«päivän värityskuva vasta luukun avauduttua»*). Se jää
työtiedostoksi.

## 3. Luukun loppuun tuli nappi — Marko ratkaisi ristiriidan

Ensimmäinen versioni oli **linkki** PDF:ään luukun lopussa, ja kävelijä
kaatoi sen 24 kertaa:

> *«⚠️ LUUKUN SISÄLLÄ EI OLE LINKKEJÄ EIKÄ MAINOKSIA (Marko 29.11.2026).»*

Marko 3.12.: *«Laita se myös siihen luukun loppuun. Tämähän on lasta
osallistava asia, eikä mainos. Voisiko se olla avaa värityskuva, joka
sitten avautuu ruudulle ja josta sen voisi sitten tulostaa?»*

Niin se tehtiin, ja se ratkaisee myös vanhan säännön hengen: **nappi ei
vie lasta pois luukusta.** «Avaa värityskuva» avaa arkin tarinan perään
samaan näkymään, ja vasta sen alla on «Tulosta».

⚠️ **Ruudulle kuva, tulostukseen PDF.** Näyttökokoinen webp (1100 px) on
A4:lla noin 130 dpi eli rakeinen; arkki itse on 300 dpi. Siksi «Tulosta»
avaa PDF:n eikä kutsu `window.print()`ia ruudun kuvasta.

⚠️ **Poikkeus on NIMETTY, ei aukko.** Kävelijä sallii linkin vain
`.varitys`-laatikon sisällä (kuten `.loppukortti`issa) — muuten mikä
tahansa uusi linkki pääsisi luukkuun tämän varjolla.

Laskurin `varitys-NN` mittaa, montako kertaa päivän kuva avattiin.
⛔ Se ei kerro, tulostettiinko se: avaaminen on ainoa teko, jonka
kalenteri näkee.

## 4. 📐 Mitattu vika: testin sauma katkesi tiedostoa siirtäessä

Päiväsääntö (`avautunut`, `nyt`, `kaikkiAuki`) siirtyi `paivat.js`:ään,
jotta värityskuvasivu ei kirjoittaisi siitä toista kopiota. Siirto rikkoi
kävelijän: se avaa jokaisen luukun **korvaamalla `par.get`-metodin**, ja
`paivat.js` oli luonut oman `URLSearchParams`-olion. Kaksi oliota näyttävät
täysin samalta, mutta korvaus osui vain toiseen.

Oire oli kaukana syystä: `Cannot read properties of null (reading 'luukku')`
aivan toisessa funktiossa, 800 riviä alempana — koska luukku ei auennut,
`nyky` jäi nulliksi. Korjaus: **yksi olio** (`JOULUPAIVA.par`), ja väite
joka nimeää tämän vian jos sauma joskus katkeaa uudelleen:

> *«päiväsääntö lukee eri osoiteriviä kuin kalenteri»*

## 5. Vartija

`joulukoe.py` osa 1 tarkistaa, että jokaisella luukulla on sekä PDF että
esikatselukuva ja että kumpikaan ei ole typistynyt. Ilman sitä puuttuva
tiedosto olisi **täysin hiljainen**: linkki näyttäisi oikealta ja antaisi
404:n, ja sivulle jäisi rikkinäinen kuva.

## 6. Mitä EI ole mitattu

- **Tulostusjälki.** Arkit on katsottu ruudulta, ei paperilta.
- **Nimien ajantasaisuus.** Sivu lukee otsikot generoidusta `tarina.js`:stä,
  mutta **PDF:ään leimattu nimi on tehty erikseen** (`nimet.py`). Jos
  käsikirjoituksen otsikko muuttuu, sivu päivittyy ja arkki ei.
- **Käyttö.** Sivulla ei ole laskuria (ks. luku 3), joten emme tiedä
  käykö siellä kukaan.

---

# Jatko 3.12.2026 — tulostus tehtiin oikeasti, ja laskuri sille

📐 **Markon havainto WPA:sta:** *«en pääse tästä kuvasta pois. Pitäisi olla
ruksi ylhäällä tai sulje nappi. Pitäisikö olla myös erikseen tulosta-nappi,
joka avaisi tulostuksen vai miten se tulostus käytännössä nyt menee.»*

Hän oli oikeassa kahdesti. **«Tulosta» ei tulostanut mitään** — se avasi
PDF-tiedoston, ja kotivalikosta avatussa sovelluksessa ei ole selaimen
palkkia eikä jakovalikkoa. Siitä ei päässyt takaisin eikä siitä voinut
tulostaa. Umpikuja.

## 7. Selain tulostaa kuvan, ei tiedostoa

| ennen | nyt |
|---|---|
| `<a href="…pdf" target="_blank">` | `<button>` → `window.print()` |
| sivu vaihtui tiedostoon | sivu pysyy auki, luukku jää auki |
| iOS: tulostus jakovalikon takana | selaimen oma tulostusikkuna |

Ja koska linkki poistui, **luukun linkittömyys ei enää tarvitse poikkeusta
lainkaan** — 29.11.:n sääntö pätee sellaisenaan. Kävelijä vaatii nyt, että
värityskuvalaatikossa on **nolla linkkiä**.

⚠️ **Ruudulle kuva, tulostukseen sama kuva — 2 000 px.** Mitattu: 1 100 px
olisi A4:lla 147 dpi eli näkyvästi pehmeä, 2 480 px (332 dpi) maksaisi
306 kt eikä viiva parane silmälle. **2 000 px = 267 dpi, 250 kt.**

⚠️ **PDF jäi, mutta vain selaimeen.** Arkki on 300 dpi ja siksi paras
tuloste, joten värityskuvasivulla on «Lataa PDF» — **piilotettuna
kotivalikon sovelluksessa** (`JOULUTULOSTUS.omanaSovelluksena`), jossa se
olisi sama umpikuja.

## 8. Mitä paperille oikeasti tulee — mitattu, ei luettu

Tulostustyyliä **ei näe ruudulta**: jos sääntö katoaa, nappi tulostaa
kalenterin näkymän eikä mikään kaadu. Siksi `joulukoe.py` osa 4 ajaa
selaimen oman tulostuksen PDF:ksi ja vaatii: **yksi sivu, kuva upotettuna**.

📐 Ensimmäinen ajo löysi aidon vian: **sivun tumma tausta tulostui kaistana
arkin alle.** Korjaus on `@media print`in `html,body{background:#fff}`.

Koesivu on `_tulostuskoe.html` (`noindex`, ei sivukartassa). ⛔ Älä poista —
ilman sitä osa 4 on punainen.

## 9. Laskuri (Marko: *«kuinka moni sitä käyttää»*)

Kolme riviä, kolme eri tekoa:

| rivi | mitä |
|---|---|
| `varitys-NN` | kuva avattiin luukussa |
| `tulostus-NN` | tulostus avattiin (luukusta tai sivulta) |
| `varityssivu` | värityskuvien oma sivu avattiin |

⛔ Yksikään ei kerro, **tuliko paperia** — sitä selain ei kerro.

Portti ja lähetys siirtyivät `laskuri.js`:ään, koska molemmat sivut
laskevat samoilla säännöillä (P12 ja `?oma=1` mukaan lukien).

⚠️ **Ja siirto katkaisi saman sauman kuin päiväsääntö aamulla**, nyt
toisesta päästä: vartija asettaa `KEHITYS = false` ja vaatii, että laskuri
**lähettää** — vaikka osoiterivillä on `?kaikki=1`. Jaettu oletusehto olisi
vaientanut sen ikuisesti. Siksi **sivun oma ehto korvaa oletuksen eikä
täydennä sitä**, ja se on kirjoitettu tiedostoon perusteluineen.

> Kaksi kertaa samana päivänä: **yhteiseen tiedostoon siirretty sääntö vie
> mukanaan sen sauman, josta koe pääsi sisään.** Se ei näy koodia lukemalla,
> koska mikään ei katoa — vain testin kahva jää toiselle puolelle seinää.

## 10. Korjattu samalla

**Värityskuvasivun napit eivät olleet tasassa:** yksi- ja kaksirivinen nimi
venyttivät korttia eri tavoin. `margin-top:auto` sitoo napin pohjaan.
Mitattu 375 px:llä: rivin molemmat napit samalla `y`:llä (564 ja 950).
Ruudukko tihennettiin 130 px:iin, jotta 320 px:n puhelimella on kaksi
saraketta eikä yksi jättiläinen.

---

## 11. Kuva on oletuksena luukun lopussa — nappi poistui (Marko 3.12.2026 illalla)

> *«Tämä nappien kokonaisuus ei ole nyt hyvä. Lisäksi tuntuu, että tuo
> värityskuvan nappi ei minusta ole nyt brändin tai tekemämme ohjeen
> mukainen. Onko siinä järkeä, että Kalenteri tarjoaisi värityskuvaa
> oletuksena tarinan jälkeen?»*

### 11.1 Miksi nappi näytti väärältä — kahden säännön törmäys

📐 Mitattu: nappi sai luokat `.lisatehtava .nappi` **ja** `.nappi--kevyt`,
ja selain poimi niistä eri ominaisuudet tarkkuuden mukaan:

| ominaisuus | mistä tuli |
|---|---|
| tausta `#fff3d2`, kehys, `font-weight:800` | `.lisatehtava .nappi` (0,2,0) |
| **`text-decoration:underline`** | `.nappi--kevyt` (0,1,0) — ei asetettu toisessa |
| **`font-size:13.5px`, `border-radius:8px`** | sama |

Lopputulos oli **neljäs nappityyli**, jota kukaan ei suunnitellut: linkiltä
näyttävä alleviivattu laatikko. Se ei ollut tyylivalinta vaan cascade —
tasan se vikaluokka, jonka CLAUDE.md nimeää *«CSS-järjestys: milloin sääntö
häviää ilman että sitä näkee»*.

✅ **Sama törmäys oli lisätehtävän napissa** (`lisatehtavanTarjous`, luukut 1, 4,
9, 11, 12) — **korjattu samana päivänä** Markon pyynnöstä («korjaa se
lisätehtävän nappi»). Ks. §11.5.

### 11.2 Mitä tilalle

**Kuva on siinä, ei napin takana.** Luukun lopussa on nyt kuva ja sen alla
**yksi rivi, kaksi samanmuotoista nappia**: `Tulosta` (vaalea) ja
`Sulje luukku` (kultainen). Mitattu 375 px:llä: 110 × 51 @28 ja 144 × 50 @147,
molemmat `border-radius: 999px`, `font-size: 16px`, **alleviivaus `none`**.

Kolme seurausta, joista kaksi on parannuksia ja yksi on hinta:

| | |
|---|---|
| ✅ | luukkuun ei jää mitään linkiltä näyttävää — 29.11. sääntö pitää ilman poikkeusta |
| ✅ | esikatselu **55–69 kt**, tulostusarkki 218–273 kt. Luukku kantaa kevyen, arkki haetaan vasta `Tulosta`sta |
| ⛔ | **`varitys-NN` lakkasi olemasta mittari.** Kun kuva näkyy aina, se mittaisi samaa kuin `avaus`. Avain on yhä palvelimen valkolistassa, mutta sitä ei lähetetä. Teon mittaa `tulostus-NN` |

### 11.3 Mitä EI tehty, ja miksi

- **Ei erillistä «Sulje kuva» -nappia.** `Sulje luukku` sulkee kuvan
  mukanaan. Kolmas nappi olisi palauttanut sen rimpsun, josta valitettiin.
- **`.nappi--vaalea` ei ole uusi tyyli** vaan nimi sille, joka oli jo
  olemassa: sama deklaraatiolohko palvelee nyt `.lisatehtava .nappi`ia ja
  tulostusnappia. Toinen kopio samoista arvoista olisi ollut CLAUDE.md:n
  kerros 1.
- **Vieritystä ei muutettu** (`vierita(loppu)`). Kuva on heti napparivin
  yläpuolella, joten se jää näkyviin — mutta sitä, miltä se tuntuu oikealla
  puhelimella, ei ole mitattu.

### 11.4 Vartijat

`kalenteri.js`:n kävelijä (`?koe=1`) väittää jokaisesta 24 luukusta:
kuva näkyy · osoite on **oman** luukun esikatselu · laatikossa ei ole
linkkiä **eikä nappia** · loppurivissä on **tasan kaksi** nappia ·
tulostusnapin `data-arkki` on oikea · `JOULUTULOSTUS.kuvaPolku` osoittaa
isoon arkkiin · **«Avaa värityskuva» ei ole palannut**.
Mitattu 3.12.2026: 5 825 väitettä, kaikki vihreitä.

### 11.5 Lisätehtävän nappi — ja miksi korjaus on valitsimessa eikä arvoissa

Nappi sai nyt nimetyn luokan `nappi--vaalea`, ja **jälanjälkivalitsin
`.lisatehtava .nappi` poistettiin kokonaan**. Se on tärkeämpi puoli korjausta:
arvojen vaihtaminen olisi siistinyt yhden napin, mutta valitsimen poisto estaa
koko vikaluokan — tyyli ei voi enää tulla ympäröivästä laatikosta nappiin, jota
kukaan ei nimennyt.

📐 Mitattu selaimessa samalla sivulla, molemmat `.lisatehtava`n sisällä:

| | vanha luokkapari | uusi nimetty |
|---|---|---|
| kulma | 8 px | **999 px** |
| alleviivaus | **underline** | none |
| fontti | 13,5 px / 600 | 16 px / 800 |
| tausta | läpinäkyvä | `#fff3d2` |
| kehys | — | 2 px `#d9a441` |

⚠️ Huomaa mitä vasen sarake kertoo: valitsimen poiston jälkeen **vanha
luokkapari on puhdas tekstilinkki**, ei enää hybridi. Törmäystä ei siis ole
enää olemassa — sitä ei vain vältetä.

**Vartija koko vikaluokalle:** kävelijä väittää **jokaisessa 24 luukussa**, ettei
yksikään näkyvä nappi ole yhtä aikaa alleviivattu **ja** laatikko (tausta,
taustakuva tai kehys). Se ei vartioi sitä yhtä nappia vaan sitä tapaa, jolla
linkki ja nappi sekoittuvat. Mitattu 3.12.2026: **5 849 väitettä** (oli 5 825;
+24 = yksi per luukku), kaikki vihreitä.

---

## 12. Kaksi vikaa asennetussa sovelluksessa, ja kuponki (Marko 3.12.2026)

> *«WPA:ssa takaisin joulukalenteriin nappia ei voi painaa, koska se menee tuonne
> iOS-sumennokseen. Tulosta-napit ei toimi.»*

### 12.1 Paluulinkki statuspalkin alla — turva-alue puuttui ylhäältä

`varityskuvat.html` julistaa `viewport-fit=cover`, eli sivu ulottuu **loven ja
statuspalkin alle**. Alareunan turva-alue oli hoidettu
(`calc(32px + env(safe-area-inset-bottom))`), **ylhäällä oli paljas `24px`**.

📐 Ja tämä selittää, miksi vika näkyi vain sovelluksessa: **selaimessa
`safe-area-inset-top` on 0**, koska Safarin oma palkki vie sen tilan. Sama
havainto kirjattiin kalenterin puolella jo 2.12. (`kalenteri.css`, luku
turva-alueista) — mutta se jäi *siihen tiedostoon*, eikä tälle sivulle.

⚠️ **Kolmas kerta samasta kuviosta tässä projektissa:** tieto oli olemassa ja
mitattu, mutta se asui paikassa, jota uusi sivu ei lue. Korjaus on yhdessä
paikassa (`.vk`), eikä `body`lle lisätty toista pehmustetta — **kaksinkertainen
turva-alue** oli kalenterin puolella se vika, jota kolme kierrosta selitettiin
iOS:n tehosteella.

### 12.2 «Tulosta ei toimi» — koodi oli oikein, tila oli väärä

📐 Mitattu **samalta sivulta selaimessa** ennen yhtäkään korjausta: nappi
rakentaa `#tulostusarkki`in oikealla kuvalla (`iso-03.webp`) ja kutsuu
`window.print()`iä **kerran**, eikä konsoliin tule mitään. Koodi siis toimii.

**Este on iOS:n standalone-tila: siellä ei ole tulostusdialogia lainkaan.**
Tämä oli se asia, jonka kirjasin aamulla sanoilla *«en voi mitata»* — ja se
kaatui tasan siihen.

⛔ **Tiedostolinkki ei ole paluutie:** se oli edellinen yritys ja vei umpikujaan
samassa tilassa. Kaksi peräkkäistä korjausta kaatui siis samaan ympäristöön,
eikä kumpaakaan olisi huomattu koneelta.

**Ratkaisu käyttää iOS:n omaa reittiä.** Asennettuna nappi ei kutsu
`print()`iä vaan avaa arkin ruudulle (`JOULUTULOSTUS.naytaArkki`), ja ohje
kertoo lopun: *«Paina kuvaa pitkään ja valitse Tulosta tai Tallenna kuva.»*
Tarkistettu, ettei mikään estä natiivia valikkoa —
`-webkit-touch-callout:none` ei esiinny koko tyylitiedostossa, ja
`user-select:none` vain etsintäkuvassa.

📐 Mitattu molemmat haarat samalla sivulla:

| | `navigator.standalone` | `print()` kutsuttiin | näkymä |
|---|---|---|---|
| sovellus | `true` | **0 kertaa** | avautui, oikea kuva, sulkunappi toimii |
| selain | ei | **1 kerta** | ei avautunut, `#tulostusarkki` syntyi |

⚠️ **Mitä EI ole mitattu:** toimiiko pitkä painallus juuri Markon
iOS-versiossa. Sovellustilaa ei voi simuloida koneelta, joten tämä on hänen
testattavansa — ja se on sanottava ääneen, koska kaksi edellistä versiota
kaatui juuri siihen, mitä ei voitu mitata.

⚠️ Ja `tulostus-NN` tarkoittaa asennettuna nyt **«arkki avattiin»**, ei
«tulostusikkuna avattiin». Luku ei muutu vertailukelvottomaksi, mutta sen
merkitys on kaksi eri asiaa laitteesta riippuen.

### 12.3 Kuponki — ja se, mitä se mittaa

Marko 3.12.: *«Alennuskuponki voisi kannustaa menemään verkkokauppaan ja
ostoksille.»* · *«Olisiko se alennus −15 % ja koodi: joulukalenteri15?»*
Sama prosentti kuin somevaikuttajilla, eli linjassa.

⚠️ **Koodi on julkinen eikä sitä voi rajata.** 📐 Mitattu: `varityskuvat.html`
on sivukartassa eikä siinä ole `noindex`, joten koodi löytyy hakukoneesta.
Se on siis **joulukuun kampanjakoodi, ei salaisuus** — rajaus tehdään
WooCommercessa (voimassaolo ja käyttökertakatto), ei sivulla.

Ja se puoli, jota ei kysytty: **koodi on ainoa mittari, joka kalenterista voi
saada.** P12 kieltää kävijän seuraamisen, joten tänään ei tiedetä tuottaako
kalenteri myyntiä. Vain täällä jaettu koodi kertoo WooCommercen
käyttölaskurista tasan sen.

⛔ **Sivu lupaa koodin, jota kaupassa ei vielä ole.** Koodi `joulukalenteri15`
on luotava WooCommerceen, tai teksti lupaa alennuksen jota ei saa.

### 12.4 Sivuhavainto: sama valitsin kahdesti

`.vk__kortti .nappi` oli määritelty **kahdesti samalla tarkkuudella**
(`margin-top:auto` ja erikseen `display:block …`). Ne eivät asettaneet samoja
ominaisuuksia, joten mitään ei ollut rikki — mutta se on tasan se asetelma,
jossa seuraava muutos häviää järjestykselle. Yhdistetty yhdeksi säännöksi.

---

## 13 · Koodi kärkeen, otsikot lyhyemmiksi — ja tulostuslaatu mitattuna (3.12.2026)

Marko: *«Se alennuskoodikampanja kannattaisi olla näkyvissä jo heti valikossa.»* ·
*«Ota pois otsikoista ne "kotiväelle" ja "opettajalle".»* ·
*«Onko se värityskuva nyt sen laatuinen, että sen voi tulostaa kirkkaana?»*

### 13.1 Kärkinosto

Koodi oli lahjanoston sisällä sivun alalaidassa. Se oli oikein 3. joulukuuta,
kun ruudukossa on kolme korttia — **24. joulukuuta ruudukko on 24 kortin
mittainen**, ja silloin koodi on kahden ruudun takana. Nosto on nyt johdannon
jälkeen, ennen ruudukkoa, ja se on linkki tuotelistaan
(`merkitysten.fi/shop/`, mitattu 200; `/kauppa/` on **404** eikä sitä saa
kirjoittaa muistista).

Koodi on sivulla **kahdesti**, ja se on tarkoituksellista: kärjessä
ilmoituksena, ostonapin vieressä muistutuksena.

### 13.2 Otsikot

`Kotiväelle: peli joululahjaksi` → **`Peli joululahjaksi`** ·
`Opettajalle: rahaa luokan omaan kassaan` → **`Pizza Love® -varainhankinta`**.
Yleisö luetaan leipätekstistä (*«Luokka tai joukkue myy…»*), ei otsikosta.

### 13.3 Tulostuslaatu — mitattu, ei arvioitu

Kaikki 24 arkkia purettiin (`dwebp`) ja laskettiin pikseleittäin:

| | |
|---|---|
| PDF (`luukku-NN.pdf`) | 2480 × 3508 px = **tasan 300 dpi A4**, DeviceGray |
| WebP (`iso-NN.webp`, jonka Tulosta-nappi näyttää) | 2000 × 2830 px = **242 dpi A4** |
| paperi tyhjillä alueilla | **98,5–99,2 % tasan 255** (täysvalkoinen) |
| tummin paperipikseli | 252–254 kaikissa paitsi luukussa 18 (**229**, yksi kohta) |
| viivaa (≤ 40) | 8,1–10,7 % pinta-alasta |

⚠️ **Ensimmäinen mittaukseni oli väärä, ja syy kannattaa muistaa:** `dwebp -pgm`
kirjoittaa **YUV-tasot peräkkäin**, joten tiedoston korkeus on 2830 × 2,5 = 7075.
Luin krominanssitasot harmaasävyinä ja sain tuloksen *«paperi on 235-harmaata,
ei yhtään täysvalkoista»*. Oikea luku (`-ppm`) on 255. **Purkutyökalun
tulostusmuoto on osa mittausta**, ei tekninen yksityiskohta.

`iso-NN.webp` on **häviöllinen** VP8, ja häviöllinen pakkaus sotkee viivapiirroksen
tyypillisesti juuri paperille (harmaa usva viivojen ympärillä). Siksi mitattiin
erikseen *tyhjä paperi*: 13 × 13 ikkuna, jossa ei ole yhtään alle 200:n pikseliä.
Siellä ei ollut yhtään alle 252:n. **Usvaa ei ole.**

### 13.4 Varainhankinnasta EI ole tehty päätöstä

Marko kysyi *«Mitä me siitä päätimme?»* — ja oikea vastaus on, ettemme mitään.
3.12. päätettiin vain **järjestys** (joululahja ensin). Vaihtoehdot lohkon
poistamisesta esitettiin puheessa eikä niitä kirjattu mihinkään, ja juuri siksi
kysymys piti esittää uudelleen. Sama vikaluokka kuin muistiossa, joka vastaa
viereiseen kysymykseen.

### 13.5 Kuvakevartijassa oli aukko, ja se löytyi tämän muutoksen kautta

`kuvakekoe.py` luki **lähdettä**. Lähteessä `&rarr;` on pelkkää ASCII:ta,
ruudulla se on nuoli. Sama sivu sai siis hälytyksen kirjaimellisesta
`−` (U+2212) -merkistä ja **täyden hiljaisuuden** entiteettimuodosta — eli
kirjoitustapa ratkaisi hälytyksen, ei merkki.

| | |
|---|---|
| ennen korjausta, sama sisältö | 🔴 **1** (vain kirjaimellinen U+2212) |
| korjauksen jälkeen, sama sisältö | 🔴 **3** (+ `←` ja `→` entiteetteinä) |

`nakyva_html` purkaa nyt entiteetit (`html.unescape`). Itsetestiin lisättiin
kaksi väitettä, ja ne todistettiin mutaatiolla **kloonissa** (`$TMPDIR`, ei
Driven peilaamaan tiedostoon): purun palautus → rc 1.

Nuolet poistettiin näkyvästä tekstistä — sama päätös kuin `index.html`:n
asennusohjeessa, jossa *«Jaa → Lisää»* kirjoitettiin jo kerran auki (P42).
Kärkinoston kosketusvihje on siksi **sana** (*«Avaa kauppa»* alleviivattuna),
ei nuoli: `:hover` ei laukea sormella.

---

## 14 · Oikaisu: väärä valikko ja väärä muoto (3.12.2026)

Marko: *«Nyt se -15 % lukee siellä värityskuvien valikossa jopa ennen värityskuvia
isossa rumassa laatikossaan. Ei ole nyt brändin mukaista. Sen piti olla näkyvissä
siinä päävalikossa.»* · *«"Katso peli" on huono napin nimi, jos kyseessä on kuitenkin
ostaminen.»* · *«Se -15 % voisi olla vaikka siinä osta pizza love napissa jo sanottuna
ja alla teksti alennuskoodista.»*

**Luin «valikon» väärin.** Hän tarkoitti kalenterin **päävalikkoa** (lyhtyvalikko,
`index.html`), ja minä tein noston värityskuvasivulle — sivulle, jota hän kuvasi
sanalla «värityskuvien valikko» vain erotukseksi. §13.1:n perustelu (*24.12. ruudukko
on 24 kortin mittainen*) oli oikea perustelu **väärälle sivulle**: päävalikko on
kahden napautuksen päässä joka päivä, eikä se kasva.

### Mitä tehtiin

| | ennen | nyt |
|---|---|---|
| päävalikko, ostonappi | «Osta Pizza Love» | **«Osta Pizza Love -15 %»** |
| päävalikko, napin alla | — | `Koodi joulukalenteri15 kassalla, voimassa 31. joulukuuta asti.` |
| värityskuvasivu, kärki | oma laatikko (`.vk__koodi`) | **poistettu** |
| värityskuvasivu, lahjanosto | nappi «Katso peli», koodi napin YLÄpuolella | **«Osta Pizza Love -15 %»**, koodi napin ALApuolella |

⚠️ **Tarjous ei tarvinnut omaa laatikkoa — nappi oli jo olemassa.** Uusi laatikko oli
kuudes tapa korostaa asia valikossa, jossa on jo päänappi juuri tätä varten. Sama
vikaluokka kuin `valikko__osta`:n kommentissa: *«valikossa oli kuusi eri napin tyyliä»*.

**Yksi kuvio molemmissa paikoissa:** prosentti nappiin, koodi hiljaisena rivinä sen
alle (`.valikko__koodi` ja `.vk__kuponki`, molemmat 13,5 px kermanväristä, koodi
kullalla). ⛔ Ei laatikkoa, ei ALE-lätkää.

**Sivutuote:** värityskuvasivun ostolinkki sai `utm_medium=varityskuvat` (päävalikolla
oli jo `utm_medium=valikko`). Nyt WooCommerce erottaa, kumpi paikka tuo ostajan —
koodi yksin ei sitä kerro.

Leima `kalenteri.css?v=2026120307` kolmessa sivussa.
