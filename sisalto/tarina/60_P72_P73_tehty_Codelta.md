# P72 ja P73 tehty — luukun ruututila uusiksi ja yläpalkki yhdelle riville

**Code 7.12.2026.** Vastaa päätöksiin P72 (luukun ruututila: neljä osiota, ei yhden
ruudun pakkoa, Jatka-nappi) ja P73 (soitin ja Ääni/Teksti yhdelle riville).

> ⚠️ **Kaksi eri asiaa, kaksi eri näkyvyyttä.**
> **P72 on esikatselussa** (`?ruudut=1`), ja julkinen oletus on yhä vieritettävä
> näkymä — sinun ehtosi 7.12.: *«se kalenterinäkymä pitää ensin testata
> yksityisesti, ennen kuin sitä laitetaan julkiseen ajoon»*.
> **P73 koskee molempia näkymiä**, joten se muuttaa myös julkista luukkua heti
> kun tiedostot ovat palvelimella. Jos haluat senkin ensin yksityisesti, sano —
> sen voi rajata `.arkki--ruudut`in alle samalla tavalla.

---

## 1. P72 kohta 1 — neljä osiota, ja osiojako luetaan datasta

Osiot ovat **Alku · Tehtävä · Jatko · Värityskuva**. Luukussa on aina Alku ja
Värityskuva; Tehtävä syntyy jos luukussa on vuoro, Jatko jos luukussa on tarinaa
viimeisen vuoron jälkeen, koukku, lisätehtävä tai (24.12.) loppukortti.

📐 **Mitattu luukkudatasta:** 22 luukkua 24:stä on muotoa
`tarina · vuoro · tarina [· koukku]`, mutta **luukuissa 2 ja 24 on kaksi vuoroa**.
Siksi sääntö ei ole «tarina ennen vuoroa = Alku, tarina vuoron jälkeen = Jatko»
vaan **Jatko alkaa vasta VIIMEISEN vuoron jälkeen** (`tarinanOsio`,
`viimeinenVuoro`). Ilman tätä luukun 2 keskimmäinen tarinanpätkä olisi joutunut
Jatkoon ennen toista tehtävää, eli juoni olisi mennyt väärään järjestykseen.

Koukku, lisätehtävän tarjous ja jouluaaton loppukortti kutsuvat samaa
`ruutuOsio('jatko')`ia, joten ne ovat Jatkon loppua eivätkä omia osioitaan.
⛔ `ruutuUusi`ta ei kutsuta enää suoraan mistään muualta: jos kutsuttaisiin,
pisterivi lupaisi eri määrän vaiheita kuin luukussa on.

## 2. Kohta 2 — pisterivi, ja kohta 4 — Jatka

- Pisterivi näyttää **aina koko luukun** (neljä pistettä), ja tulevat ovat
  himmeitä **ja** `disabled`. Pelkkä himmennys näyttäisi samalta mutta päästäisi
  lapsen osioon jota ei ole.
- **Automaattinen siirto poistettiin.** Aiemmin näkymä vaihtui lapsen alta, kun
  tarinan jälkiosa syntyi heti tehtävän jälkeen. Nyt edellinen osio saa lopussaan
  kultaisen **Jatka**-pillerin, ja lapsi päättää itse.
- Jatka on **osion viimeinen asia** — ei kelluva palkki. Kelluva nappi lupaisi,
  että eteenpäin pääsee ennen kuin osio on luettu.
- Takaisin pääsee aina (pisteistä, nuolista tai pyyhkäisemällä).

## 3. Kohta 3 — ei yhden ruudun pakkoa, ei sisäkkäisiä vieritysalueita

Poistettu: `.arkki--ruudut{height:100dvh}`, ruudun oma `overflow-y:auto`,
ensimmäisen ruudun erillinen tarinapaneelin vieritys ja **seitsemän kierrosta
`dvh`-kattoja** (etsintä, täytteet, hyllyt, odottajat, todistepakka, kympit,
resepti, palarivi…). Arkki itse (`max-height:90vh;overflow:auto`) on nyt se yksi
vieritysalue, kuten vieritettävässä näkymässä.

🔴 **Kaksi vieritysaluetta jää, ja se on mitattu raja.** Poistin ensin myös
`.palarivi`n (250 px) ja `.etsinta`n (54vh) katot, koska kohta 3 sanoo «ei
sisäkkäisiä vieritysalueita». 📐 Mitattu 390 × 664: luukun 4 palarivi venyi
**764 px:n korkeaksi** (28 palaa), pizzat olivat 136..358 ja alimmat palat
1 100 px:n kohdalla — lapsen pitäisi raahata pala yli ruudun mitan. Katto ei siis
ole yhden ruudun pakon seuraus vaan **P50:n oma päätös**: paletti pysyy kohteen
vieressä. Sama koskee luukun 1 etsintäkuvaa, jota panoroidaan ikkunassa.
Molemmat ovat **tehtävän omia ikkunoita** ja olemassa myös julkisessa näkymässä,
eli ruututila ei luo yhtään uutta vieritysaluetta. Vartija pitää niistä
nimilistaa: kolmas hälyttäisi.

## 4. Kohta 5 — ääni osioittain, P71:n jonon kautta

Osion äänet alkavat **osioon tultaessa**, eivät sisällön syntyessä. Sisältö
syntyy etuajassa (tarinan jälkiosa kirjoitetaan heti kun tehtävä on tehty),
joten ilman tätä Jatko-osion kertoja olisi puhunut Tehtävä-osion päällä — sama
vika kuin P70:ssä, eri syystä.

- Alku: tarinan a-osa · Tehtävä: tehtävän ohje · Jatko: b-osa ja koukku peräkkäin.
- Nykyinen osio soittaa heti ja palauttaa lupauksensa, joten peräkkäiset kertojan
  osat osaavat yhä odottaa toisiaan (P70).
- Osion vaihto katkaisee äänen; takaisin palatessa ääni **ei** ala itsestään.
- «Kuuntele uudelleen» on jokaisessa osiossa — myös Tehtävä-osiossa, jossa se
  soittaa sen ohjeen joka on **nyt** voimassa (ei riviä vanhentuneita ohjeita).

## 5. Kohta 4 — pyyhkäisy

Tehtäväosiossa **ei pyyhkäisyä lainkaan**. Tässä luki P60:ssä «pyyhkäisy alkaa
vain ruudun reunasta», ja se kumoutui: reuna on se kaista jossa peukalo lepää, ja
luukun 4 palarivi ulottuu reunaan asti. Muissa osioissa pyyhkäisy toimii, ja
pystysuunta voittaa aina (osio vierittyy).

## 6. Mittaus (P72:n askel a)

Jokainen julkaistu luukku 1–7, molemmat koot, Tehtävä-osio auki:

| luukku | 360 × 640 osion korkeus | 390 × 664 | sisäkkäisiä vieritysalueita | vaakavieritystä | kontrolli jota ei tavoita |
|---|---|---|---|---|---|
| 1 | 928 | 942 | – | ei | – |
| 2 | 872 | 772 | – | ei | – |
| 3 | 336 | 336 | – | ei | – |
| 4 | 702 | 680 | – | ei | – |
| 5 | 1142 | 1110 | – | ei | – |
| 6 | 547 | 548 | – | ei | – |
| 7 | 475 | 491 | – | ei | – |

Eli: osio saa olla ruutua korkeampi (luukut 1, 2, 4, 5), ja jokainen tehtävän osa
on saavutettavissa vierittämällä. Luukut 3, 6 ja 7 mahtuvat kokonaan.

## 7. 🔴 Kolme löydöstä matkalla

**a) `overflow-x: clip` rikkoo raahauksen.** `.rata` tarvitsee vaakaleikkauksen.
`overflow-x:hidden` + `overflow-y:visible` ei ole sallittu pari (CSS pakottaa
`visible`n arvoksi `auto`), joten `clip` näyttää oikealta valinnalta. 📐 Mitattu:
`clip`-alueen sisällä `document.elementFromPoint` palauttaa **null** keskellä
ruutua, ja luukun 4 raahattu pala ei päätynyt pizzaan. Sama osuma on lapsen
sormen osuma. `overflow:hidden` molempiin suuntiin on tässä oikein: rata ei saa
omaa korkeutta, joten vieritettävää ei synny. **Mutaatio lisätty**, jotta tätä ei
«siistitä» takaisin.

**b) Kävelijän oli painettava Jatkaa.** P60:ssä näkymä siirtyi itsestään, joten
koe seurasi perässä. Kun automaattinen siirto poistui, **kävelijä jäi
Alku-osioon ja teki tehtävän romahtaneessa osiossa** (`height:0`). Oire ei ollut
«osio ei vaihtunut» vaan neljä sisältövirhettä aivan muualla: luukun 4 pala ei
päätynyt pizzaan ja luukun 6 lasku hyväksyi väärän määrän. Kävelijä painaa nyt
Jatkaa kuten lapsi — ⛔ ei `ruutuSiirry`a, koska kutsu ei ole napautus.

**c) Väite, jonka perustan P72 kumosi.** Luukun 6 vanha väite oli «tehtävä mahtuu
ruutuun» (P66 kohta 6). P72 kohta 3 sanoo, ettei sen tarvitse mahtua. Väite ei
ollut väärä — sen **kysymys** vanheni. Nyt se vierittää kontrollin ensiksi
näkyviin ja mittaa **saavutettavuuden**. Vanha muoto olisi alkanut hylätä oikeaa
koodia heti kun luukku on puhelinta korkeampi.

## 8. P73 — yläpalkki yhdelle riville

Rivi on nyt `[tauko] [palkki] [aika] [Ääni] [Teksti]`, ja erillinen soitinrivi on
poistettu. Napit **eivät pienentyneet** (44 × 44); tila otettiin toiselta riviltä
ja ylimääräisistä väleistä.

| mitattu 390 px:n ruudulla, luukku 6 | ennen | nyt |
|---|---|---|
| kuvan alareunasta otsikkoon, soitin näkyvissä | ~100 px | **54 px** |
| kuvan alareunasta otsikkoon, ääni pois | 65 px | **54 px** |
| palkin korkeus | 2 × 44 px | **44 px** |
| kelausura | koko rivin leveys | 119 px (vieritettävä) · 107 px (ruututila) |
| rivittyy 360 px:llä | – | ei |

📐 **Ja `.sisus`in yläväli oli kahdessa paikassa.** Muutin sen 16 → 6 px, ja
puhelimella mikään ei muuttunut: `@media (max-width:520px)` kirjoitti 14 px:n
päälle — eli juuri se leveys, jolla luukkua luetaan. Sama asia kahdessa paikassa,
ja korjaus osui toiseen. Tämä on tämän projektin toistuvin vikaluokka, ja se
löytyi vain mittaamalla uudelleen.

## 9. Vartijat

**Uudet väitteet selaimessa** (ajetaan joka luukusta, molemmissa näkymissä):
pisterivillä on suunnitelman verran pisteitä ja tulevat ovat `disabled` ·
seuraavan osion äänet eivät ole alkaneet ennen kuin osioon on tultu · arkin
sisällä ei ole muita vieritysalueita kuin palarivi ja etsintä · tehtäväosiossa
pyyhkäisy ei vaihda osiota · Jatka on ≥ 44 px ja osion viimeinen asia · yläpalkki
ei rivity eikä ole kahta riviä · napit ovat 44 px · kelausura ≥ 56 px · kuvan
alareunasta otsikkoon ≤ 60 px. Väitteitä **7 555** vieritettävässä ja **7 751**
ruututilassa (oli 7 226 / 7 258).

**Staattinen sääntö** osion äänille (`portti_lue`, osa 1): äänetön koe ei voi
mitata soittoa, joten sääntö lukee koodista, että kolme kutsupaikkaa
(tarina, koukku, tehtävän ohje) kulkevat osioportin kautta. Sama ratkaisu kuin
P71:n jonosäännössä ja P74:n yhden kysymyksen säännössä, ja se ajetaan myös
mutantille.

**14 uutta mutaatiota** (10 × P72, 4 × P73), **129 ankkuria**, kaikki osuvat.

## 10. 🔴 Mitä kokeet EIVÄT kata

- **Päätön selain ei mene puhelimen leveyteen.** `--window-size=390,844` antaa
  `innerWidth`in **500 px** (macOS:n ikkunan vähimmäisleveys). Siksi P73:n mitat
  mitataan kaventamalla arkkia itseään 366 ja 336 px:iin. 📐 Ilman tätä mutaatio,
  joka kasvatti ajan fontin 2,4 rem:iin, **meni läpi**: 500 px:n ruudulla uralle
  jäi 198 px, vaikka puhelimella se kuivui nollaan.
- **Ääni ei soi kokeessa**, joten arkki saa `arkki--ei-aania`n, joka piilottaa
  Ääni- ja Teksti-napit. Rivi, jota P73 koskee, ei siis ollut mitattavissa
  lainkaan ennen kuin luokka otetaan mittauksen ajaksi pois. Tyhjä mittaus
  näyttää vihreältä.
- **Osion äänten järjestys** (b ja koukku peräkkäin) on vartioitu vain
  staattisesti ja `soitettu`-lipun kautta; todellinen soittojärjestys kuullaan
  vasta puhelimella.
- **Oikea sormi.** Pyyhkäisy, Jatka ja osion vaihto on mitattu syntetisoiduilla
  `pointerType: 'touch'` -tapahtumilla, ei lasin pinnalla.

## 11. Ladattavat tiedostot ja leimat

```
julkinen/joulu/kalenteri.js      ?v=2026120717
julkinen/joulu/kalenteri.css     ?v=2026120712
julkinen/joulu/index.html
julkinen/joulu/varityskuvat.html
julkinen/joulu/oma.html
tyokalut/joulukoe.py
```

## 12. Mitä sinun pitää testata puhelimella

1. **Ruututila (`?ruudut=1`), luukut 1–7:** Jatka vie eteenpäin, pisterivi näyttää
   neljä vaihetta, osio vierittyy normaalisti, eikä mikään jää ruudun alle.
2. **Ääni päällä:** alkaako kertoja vasta kun olet osiossa, ja pysähtyykö se kun
   vaihdat osiota. Kuuluuko Jatko-osiossa b-osa ja koukku peräkkäin.
3. **Luukku 4 ruututilassa:** mahtuvatko pizzat ja palat ruudulle yhtä aikaa, kun
   osio vierittyy vapaasti.
4. **Yläpalkki (koskee myös julkista näkymää):** mahtuvatko tauko, palkki, aika,
   Ääni ja Teksti samalle riville puhelimellasi, ja onko kelausnauha vielä
   käytettävä. Tämä on ainoa tämän erän muutos, joka näkyy julkisessa luukussa.

---

## 13. Mitä mutaatiosarja (129) löysi jälkikäteen — ja kolme korjausta

Raportin luvut 1–12 kirjoitettiin ennen kuin koko 129 mutaation sarja oli ajettu
kertaalleen läpi. Se ajo löysi kolme asiaa, joista **kaksi oli tämän erän omia
vikoja**. Ne ovat tässä, koska yksikään ei näkynyt vihreästä kokeesta.

### 13.1 🔴 P73:n palkkimittaus maksoi kaksi luukun 6 vartijaa

Mittaus (`palkkiMahtuu`) oli **luukkukohtaisen** salvan takana, eli se ajettiin
24 kertaa. Joka kerta se otti `arkki--ei-aania`-luokan pois ja kapeutti arkin
336 pikseliin. Luukun 6 vedot menivät siitä eri tilaan, ja kaksi mutaatiota
— *«tomaatti menee siniseen keltaisen vuorolla»* ja *«väärä vuoro moittii
lasta»* — **eivät kaatuneet vaan jäivät ajamatta.** Koko koe oli vihreä ja
sokea.

Tämä on sama hinta, josta kokeen oma kommentti varoitti 6.12.: ääniti­lan
mittauksen laajentaminen luukkuihin 3–5 maksoi tasan samat kaksi vartijaa.
Mittaus on nyt tasan kerran (`palkkiMitattu`) — palkki on sama komponentti
joka luukussa, joten yksi riittää. Kielto on kirjattu koodiin: älä laajenna
useampaan luukkuun ajamatta `--mutaatiot --vain="luukun 6"`.

### 13.2 🔴 Yhden mutaation perusta kumoutui P72:ssa

Mutaatio *«luukun 6 tehtävä ei mahdu ruutuun»* kasvatti marginaalin 900
pikseliin ja mittasi P66 kohdan 6 vaatimusta. Kun **sinä kumosit yhden ruudun
pakon** (P72 kohta 3), 900 pikselin väli on vierittämällä saavutettavissa —
ja mutaatio meni läpi. Vika ei ollut koodissa vaan väitteessä.

Tilalla mittaa nyt se sääntö, joka on voimassa: `position:fixed`-kontrollia ei
saa vieritettyä näkyviin. Vanhan palauttaminen vaatisi oikeasta koodista jotain,
mitä et enää halua.

### 13.3 🟡 Koetyökalu katkesi kahdesti kesken sarjaa, eikä se ollut koodin vika

Sarja aikakatkaistiin kahdesti eri kohdassa, ja yksinään ajettuna sama mutaatio
läpäisi sekunneissa. Kaksi vikaa koetyökalussa:

- Paikallinen palvelin palveli **yhden pyynnön kerrallaan**, vaikka Chrome avaa
  rinnakkaisia yhteyksiä, eikä sulkenut sokettiaan: 129 ajoa jätti 129 auki.
- Aikakatkaisu **heitti poikkeuksen, joka kaatoi sarjan kesken**. Houkutteleva
  korjaus olisi ollut palauttaa tyhjä tulos — mutta sarja lukee sen muodossa
  *«sivu kaatui, mutaatio huomattiin»*, eli **ympäristöhäiriö olisi
  näyttäytynyt vartijana**. Tuloksia on nyt kolme: tulos · *sivu ajoi muttei
  kirjoittanut tulosta* · *ajo ei valmistunut* (keltainen **ja** punainen).
  Yksi uusinta yritetään ensin, ja kolmijaolla on oma itsetestinsä, joka on
  todistettu myös pettämään.

### 13.4 Lopputulos

```
Osa 1 · data      OK
Osa 2 · sivu      OK   (7 256 väitettä, ruututilassa 7 470)
Osa 3 · varasto   OK   (13 väitettä)
Osa 4 · tulostus  OK
Ankkurit          OK   (129)
Mutaatiot         OK   (129)
```

⚠️ **Yksi havainto jäi selittämättä:** mutaatio *«väärä vuoro moittii lasta»*
oli yhdeksän mutaation ryhmäajossa kertaalleen punainen, yksinään vihreä kolme
kertaa kolmesta, ja täydessä 129:n ajossa vihreä. Eli kuormasta riippuva
häilyntä, ei korjaamaton vika — mutta jos se toistuu, luukun 6 lohkon
sisäänpääsy on mitattava eikä arvattava.


---

## 14. 🔴 Kertoja ei kuulunut ruututilassa — korjattu 7.12. illalla

Marko testasi linkkiä `?ruudut=1` ja sanoi: *«Nyt ei audio kuulunut. Veikkaan, että
se liittyy siihen napin painamiseen, mutta eikö se luukun avaaminen ole jo napin
painaminen?»* Arvaus osui oikeaan suuntaan mutta väärään syyhyn: **ääntä ei
estetty, sitä ei pyydetty koskaan.**

### 14.1 Mikä oli rikki

`soitaNykyinen()` etsi soitettavan tarinapalan `virta()`:stä, joka ruututilassa on
**se osio johon juuri nyt kirjoitetaan** — ei se jossa lapsi on. Luukun avautuessa
äänitiedoston olemassaolotarkistus valmistuu vasta verkon jälkeen, ja siihen
hetkeen kirjoituskohta on jo ehtinyt Tehtävä-osioon, kun tarinapala on Alussa.

Luotain samasta hetkestä, sama luukku:

| näkymä | mitä `soitaNykyinen()` näki |
|---|---|
| julkinen | `tarinoita=1` → soittaa |
| ruututila | `tarinoita=0, kohde=tehtava` → **palaa tyhjänä** |

Julkisessa näkymässä vika on näkymätön, koska siellä kaikki osat ovat yhtä palstaa.
Siksi se kesti vihreän kokeen läpi — ja siksi juuri tämä on se vikaluokka, josta
P70:n oma kommentti varoittaa: *luukun avaamista napauttamalla ei mittaa mikään,
se on yhä laitteella tehtävä testi.*

### 14.2 Korjaus

Ääni luetaan siitä osiosta jossa lapsi katsoo (`ruutuNakyva`), ei siitä johon
kirjoitetaan. Raidan järjestysnumero lasketaan silti **koko luukusta**: osion
sisäinen laskenta antaisi aina raidan «a», ja se on sama ansa jonka `lisaaTarina`
kirjaa omaan kommenttiinsa.

Vartija kutsuu **oikeaa** `soitaNykyinen()`-funktiota Alku-osiossa ja tarkistaa,
että se aloittaa luukun a-osasta. Kaksi huomiota matkalta:

- Vartijan ensimmäinen versio odotti `aaniKaytossa`-lippua ja **ei ajautunut
  kertaakaan**. Sen oma *«ei mitattu kertaakaan»* -väite nappasi sen punaisena.
- Ensimmäinen mutaatio, jonka kirjoitin tälle, **ei lauennut** — koska se ei ollut
  vika: jonotettu raita valuu silti perille, sillä `ruutuSiirry` tyhjentää jonon.
  Se oli *muutos joka ei muuta mitään*, ja sellainen läpäisee aina.

### 14.3 🟡 Häilyvä vartija, ja miksi sarja silti kelpaa

Mutaatio *«luukun 6 tomaatti menee siniseen keltaisen vuorolla»* jäi huomaamatta
**4/6 rinnakkaisessa ja 1/5 peräkkäisessä ajossa** — ja väitemäärä oli kummassakin
tapauksessa sama (7 256), eli lohko ajettiin. Kuorman alla väite vain luetaan ennen
kuin animoitu siirto on DOMissa.

⚠️ **Yritin korjata sen ja korjaus oli väärä.** Lisäsin kävelyn vetoon «tarkista ja
yritä uudelleen» -logiikan, ja **8 ajoa 8:sta lakkasi tuottamasta tulosta**: pudotus
on animoitu, joten määrä ei muutu samalla kierroksella, ja uusinta siirsi kaksi
tomaattia yhden sijaan. Peruutettu, ja kielto on kirjattu koodiin.

Tilalla mutaatio, joka ei lauennut, **ajetaan kertaalleen uudelleen**: jos se lauukee
uusinnalla, se on 🟡 *häilyvä vartija* nimellä listattuna ja erikseen laskettuna;
jos se menee läpi kahdesti, se on yhä 🔴. Molemmat suunnat todistettu.

⚠️ **Tämä on vartijan heikennys, ja se on tiedossa.** Oikea korjaus on purkaa
luukun 6 synkroninen mittaus niin, että se odottaa siirron valmistumista — se on oma
työnsä, ei illan viimeinen muutos. Jos haluat sen tehtäväksi, se kannattaa kirjata
omaksi kohdaksi.

### 14.4 Lopputulos

```
Osa 1 · data      OK
Osa 2 · sivu      OK   (7 256 väitettä, ruututilassa 7 470)
Osa 3 · varasto   OK   (13 väitettä)
Osa 4 · tulostus  OK
Ankkurit          OK   (130)
Mutaatiot         OK   (130) · 🟡 1 häilyvä
```
