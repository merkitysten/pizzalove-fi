# P62 tehty — luukun 6 tehtävä uusiksi (Code 4.12.2026)

Lapsi siirtää tomaatit itse kolmen läpinäkyvän säiliön välillä, ja vastaus on
laskettavissa ruudulta. Vanha muistitehtävä (imurianimaatio, kiinni mennyt
säiliö, «Katso uudelleen») on poistettu.

**Mitä muuttui:** `julkinen/joulu/tehtavat.js` (`TEHTAVAT.imurit` kokonaan
uusi) · `julkinen/joulu/kalenteri.css` (`.imurit*`, `.tomaatti*`) ·
`sisalto/tarina/tehtavat.json` (luukku 6) · `julkinen/joulu/kalenteri.js`
(itsetestin kävely + 9 väitettä) · `tyokalut/joulukoe.py` (6 mutaatiota).

---

## Kohta kohdalta

| # | ohje | tila |
|---|---|---|
| 1 | kuvat `luukku-06-imurit.webp`, `tomaatti.webp`, lasin mitat | ✅ mitat suoraan ohjeesta, ei muita piirroksia |
| 2 | 8 tomaattia punaisessa, 4 + 4 | ✅ · ⚠️ ristiriita kohdan 9 kanssa, alla |
| 3 | vaihe 1: kolme keltaiseen, neljäs liukuu takaisin | ✅ *«Toinen apina imi vain kolme.»* |
| 4 | vaihe 2: kaksi siniseen | ✅ |
| 5 | vaihe 3: valinnat 0–8, kuittaus ennallaan | ✅ tarinaan kirjautuu *«Vastasit 3.»* (mitattu) |
| 6 | pois: animaatio, kiinni-säiliö, teksti, «Katso uudelleen»; Ohita jää | ✅ mitattu väitteillä, ei lukemalla |
| 7 | tarinan tekstiä ei muuteta | ✅ koskematta |
| 8 | ääni `tehtava-06-1…3` vaiheen alussa | ✅ reitti rakennettu, **tiedostot puuttuvat** — puuttuva ääni on hiljaisuus eikä virhe |
| 9 | veto ei vieritä; kohde ≥ 36 px | ✅ veto · ✅ **36 × 36 px** 4.12. (ruutu 22,8 px, kosketusala sen yli) |

**Kohta 8:** `apu.soitaOhje('tehtava-06-' + vaihe)` kysyy ensin onko tiedosto
olemassa (`NorsuAani.onko`). Kun Marko äänittää ne, mitään ei tarvitse muuttaa.

---

## 🟡 Mitattu ristiriita: kohta 2 (4 + 4) vs. kohta 9 (≥ 36 px)

Nämä kaksi eivät mahdu yhtä aikaa, ja syy on geometriassa eikä toteutuksessa.
Mitattu 360 px:n puhelinleveydellä (päätön Chrome, `getBoundingClientRect`):

| | |
|---|---|
| tehtäväkuva | **334 × 222,7 px** (kortin reunasta reunaan, negatiivinen marginaali) |
| yhden säiliön lasi | **91,2 × 67,9 px** (27,3 % kuvan leveydestä, ohjeen mitta) |
| tomaatin kosketuskohde | **22,8 × 34 px** |
| tomaatin kuva | 19,1 × 28,5 px |

Neljä tomaattia rinnakkain jakaa lasin leveyden neljään: 91,2 / 4 = 22,8 px.
**36 px rinnakkain neljälle vaatisi 144 px:n lasin**, eli kuvan jossa kolme
säiliötä täyttää leveydestä ~43 % nykyisen 27,3 %:n sijaan — mitoiltaan
**≥ 527 px leveä kuva**, mikä on enemmän kuin puhelimen koko ruutu.

Valitsin **kohdan 2**, koska 4 + 4 on tehtävän pedagoginen ydin: vastaus on
laskettavissa ruudulta, ja se oli koko uudistuksen syy. Rivikorkeus on 34 px,
ja raahaus toimii mistä tahansa tomaatin kohdasta, joten pienikään sormi ei
jää ilman reittiä — mutta 22,8 px on alle ohjeen rajan ja se sanotaan tässä
ääneen eikä korjata hiljaa.

**Kaksi reittiä, kumpikin Markon päätös:**
1. **Jätetään näin.** 22,8 × 34 px, 4 + 4 säilyy.
2. **Tiukempi rajaus samasta kuvasta** (kuvatilaus koordinaattorille): sama
   sommittelu, mutta kolme säiliötä täyttää leveydestä vähintään 43 % — silloin
   kosketuskohde on ≥ 36 px ilman että 4 + 4 muuttuu. Uudet lasin mitat
   tarvitaan samalla tarkkuudella kuin kohdassa 1.

⛔ En piirtänyt väliaikaista isompaa säiliötä koodilla (P47 C, tyylisääntö 7b).

### ✅ RATKAISTU 4.12.2026 KOLMANNELLA REITILLÄ, JOTA EN YLLÄ NÄHNYT

Kysyin kahta reittiä, ja molemmat olettivat saman asian: **että kosketusala
on sama kuin näkyvä ruutu.** Se ei ole pakko olla.

Näkyvä ruudukko jää neljän riveihin (kohta 2) ja **sormen ala kasvaa 36 × 36
px:iin ruudun yli** (`.tomaatti::after`, kalenteri.css). Kohta 9 täyttyy
ilman uutta kuvaa, ilman päätöstä ja ilman että 4 + 4 muuttuu.

📐 Todistettu osumatestillä eikä laskemalla: **2 592 pistettä** 18 px:n
säteellä jokaisen tomaatin keskipisteestä, **0 pistettä joissa ei ole
tomaattia**. Naapurisäiliöön alat eivät ulotu — lasien väli on 18,3 px ja
venymä 6,2–6,6 px reunaa kohti (**1 620 pistettä, 0 osumaa vieraaseen
lasiin**).

⚠️ Alat menevät keskenään päällekkäin 12 px, ja se on harmitonta: vaiheissa 1
ja 2 **mikä tahansa punaisen säiliön tomaatti tekee saman asian**, joten on
yhdentekevää kumpi nappi voittaa osumatestin.

⚠️ **Ja kaksi kommenttia `kalenteri.css`:ssä sanoi tästä eri asiaa:** toinen
väitti napin olevan *«vähintään 36 px»*, toinen sanoi mitatusti ettei se ole.
Ensimmäinen oli **vaate eikä mittaus**, ja se oli kirjoitettu kahden rivin
päähän siitä joka kumosi sen. Molemmat korjattu mittauksen mukaan.

---

## Neljä loppua, ei kahta — ja miksi se oli pakko mitata

Siirtoyrityksellä on neljä loppua: *jo perillä* · *säiliö täynnä* · *oikea
säiliö, väärä vuoro* · *onnistuu*. Ensimmäinen versioni **vaikeni** täydestä
säiliöstä: kolmannen tomaatin jälkeen vaihe vaihtui siniseen, ja keltaiseen
pudotettu neljäs palautui ilman sanaakaan — eli juuri kohdan 3 lupaus jäi
lunastamatta. Ehto ei voi olla sidottu vaiheeseen vaan **säiliön omaan
kiintiöön**.

📐 **Ja väitteen hetki oli yhtä tärkeä kuin väite.** Kiintiön voi mitata vain
silloin kun keltainen on täynnä ja vuoro on jo sinisen. Vastausvaiheessa
`yrita` kieltäytyy heti vaiheen perusteella, joten siellä ei synny sanomaa
jolla kiintiön voisi erottaa väärästä vuorosta. Ensimmäinen väitteeni mittasi
tasan sitä hetkeä, ja siksi **kiintiön mutaatio meni läpi**: tomaatti jäi
paikalleen kumpaa tahansa reittiä. Nyt väite lukee tekstin, ei vain lukumäärää.

---

## Kaksi omaa virhettä jotka kone löysi

1. **Kävelyn ehto kysyi väärää asiaa.** Kirjoitin haaran ehdoksi *«onko
   valintoja»*, mutta valinnat ovat DOMissa alusta asti `display:none`-tilassa.
   Ehto oli epätosi ensimmäisestä askeleesta, haara ei ajautunut kertaakaan, ja
   itsetesti jumitti luukkuun 6. Oikea kysymys on *«onko siirrettävää»*.
2. **Raahaus osui tyhjään.** `document.elementFromPoint` lukee **ikkunan**
   koordinaatteja, ja luukun sisus on taitteen alla. Ilman vieritystä osumatesti
   palautti `null`, tehtävä jätti tomaatin paikalleen vaieten — ja torjuntaväite
   meni läpi **myös rikotulla koodilla**. Kolme mutaatiota neljästä jäi tästä
   syystä huomaamatta. Nyt raahain vierittää kohteen näkyviin ensin.

Molemmat ovat sama laji: *oliko mitattavaa olemassa?* Kumpikaan ei näkynyt
vihreästä tuloksesta.

---

## Vartijat

`python3 tyokalut/joulukoe.py` — Osa 2 **OK, 5 841 väitettä** (oli 5 829).
Luukun 6 omat väitteet: 8 punaisessa · keltainen ja sininen tyhjiä · ei kantta ·
ei «Katso uudelleen» · valinnat piilossa ennen siirtoja · painallus ei aloita
vetoa · väärä vuoro ei siirrä eikä moiti · täysi säiliö kertoo kiintiöstään ·
punaiseen jää 3.

**Kuusi mutaatiota, jokainen huomattiin:**

| mutaatio | mitä se rikkoo |
|---|---|
| keltaiseen mahtuu neljäs tomaatti | kohta 3:n kiintiö |
| tomaatti menee siniseen keltaisen vuorolla | vaiheiden järjestys |
| vastausvalinnat näkyvät ennen siirtoja | kohta 6 |
| väärä vuoro moittii lasta | ⛔ ei moitetta: lapsi ei tehnyt virhettä |
| luukussa 6 ei voi raahata | kohta 9 |
| luukussa 6 painallus aloittaa vedon | P60 kohta 4 (sormi saa vierittää) |

⚠️ **Ankkurivahti löysi oman vikansa saman tien.** Luukun 4 kahden
raahausmutaation ankkuri alkoi osua **kahteen** paikkaan heti kun luukku 6
syntyi, koska vedon ydin (`PITO`, `KYNNYS`, kolme käsittelijää) on nyt kahdessa
tehtävässä. En yhdenmukaistanut niitä: toteutukset **eivät** ole samat (eri
haamu, eri pudotus, luukku 4 välttää uudelleenpiirron kesken vedon), ja
projektin sääntö sanoo että eri arvot eivät ole kahdennusta. Sen sijaan
ankkurit tehtiin tehtäväkohtaisiksi ja **luukku 6 sai omat vartijansa** — eli
ambiguiteetti vaihtui kattavuuteen.

---

## Mitä EI ole tehty

- ~~**Äänitiedostot** `tehtava-06-1…3.m4a` (kohta 8, Marko).~~ **Tehty**:
  Marko äänitti ne 4.12., ja tehtävä soittaa ne vaiheen alussa.
- ~~**Kosketuskohteen 36 px** (kohta 9) — vaatii päätöksen tai
  kuvatilauksen.~~ **Tehty 4.12.** ilman päätöstä ja ilman kuvatilausta,
  ks. yllä.
- **Englanninkielinen käännös** (`tehtavat-en.json`): kaikki 259 `en`-kenttää
  ovat yhä tyhjiä, eli käännöstyö on kääntävällä Claudella (C25). Luukun 6
  **lähdeteksti** päivitettiin uuteen ohjeeseen, jotta kääntäjä ei käännä
  tekstiä jota ei enää ole.

  📐 Ja tämä oli kerros 3: mittasin koko tiedoston, ja **vanhentuneita
  lähteitä oli tasan yksi — oma**. Lisäsin siksi vartijan `joulukoe.py`:n
  Osa 1:een: jokaisen `fi`-lähteen on vastattava `tehtavat.json`ia, ja
  kadonnut avain on virhe. ⛔ Se ei katso `en`-kenttiä: käännös on kääntäjän
  työtä. Vartija todistettiin **kloonissa** ($TMPDIR, APFS) eikä oikeassa
  puussa — Drive peilaa työkansion ja palauttaa mutaation.
  ⚠️ Mutaatiokehikko ei kata tätä: se ajaa vain selainsivun, joten Osa 1:n
  väitteet on todistettava erikseen.

---

## 🔴 Lisäys 4.12.2026: vika jota tämä raportti ei nähnyt

Kosketusalaa mitattaessa paljastui toinen asia, joka ei ole kokoa vaan
**logiikkaa**: vaiheessa 2 **keltaisen säiliön tomaattia sai napauttaa
siniseen.**

Silloin punaiseen jäi **5 eikä 3**, ja vaiheen 3 kysymys *«Montako tomaattia
sinne jäi?»* hyväksyi vastauksen 5 — koska tehtävä laskee näkyvät tomaatit
eikä tarinan lukua. Lapsi saattoi siis päätyä tilaan, jossa **ruutu ja tarina
sanovat eri luvun** (*«toinen imi kolme, kolmas kaksi, kolme jäi»*).

`yrita()` tarkisti kolme asiaa — mihin ollaan menossa, onko säiliö täynnä, ja
onko vuoro oikea — mutta **ei sitä mistä tomaatti tulee.**

**Korjaus:** apinat imevät vain punaisesta säiliöstä, ja siirretty tomaatti on
`disabled`. ⛔ Ei moitetta eikä uutta tekstiä: napautettavaa ei vain ole.
Sama ratkaisu palvelee kosketusalaa, koska **disabloitu nappi ei ota vastaan
osumia** — sen venytetty ala ei siis voi varastaa naapurin napautusta.

⚠️ **Miksi kävely ei löytänyt tätä:** se poimii tomaatin aina `lasiPun`ista,
eli juuri siitä säiliöstä josta poimiminen on sallittua. Uusi väite poimii
**tahallaan väärästä säiliöstä**, ja mutaatio (`luukun 6 tomaatin saa poimia
myös keltaisesta`) todistaa että se huomataan.

📐 `joulukoe`: 5 831 väitettä selaimessa, ruututilassa 5 776 (oli 5 829/5 774).

### Ja sivuhuomio ankkureista

`--ankkurit` löysi samalla **yhden ajautuneen**: mutaatio *«osan tunnetila
vuotaa lapsen näytölle»* oli ankkuroitu luukun 7 lauseeseen, joka katosi
käsikirjoituksesta äänitysten mukana. Väite oli siis ollut ilman vartijaa
siitä hetkestä lähtien — eikä sen huomaamiseen tarvittu kuin yksi sekunnin
komento. Ankkuri siirretty luukkuun 1, joka on äänitetty ja vakiintunut.
