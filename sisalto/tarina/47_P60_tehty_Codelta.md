# P60 tehty — luukku ruuduiksi (Code 4.12.2026)

Luukku on nyt vaakasuuntainen ruutusarja, jossa yksi vaihe täyttää koko
näkymän ja jonka välillä pyyhkäistään kuin karusellijulkaisussa.
**Esikatselu**: vieritettävä näkymä on yhä oletus (kohta 9), ja ruututila
avataan osoitteesta

```
https://pizzalove.fi/joulu/?ruudut=1
```

Valinta jää laitteen muistiin, joten koko kalenterin voi käydä läpi ilman
parametria joka linkissä. `?ruudut=0` palauttaa vanhan näkymän.

**Mitä muuttui:** `julkinen/joulu/kalenteri.js` (ruutumoottori ~250 riviä +
kuusi kytkentää tarinamoottoriin) · `julkinen/joulu/kalenteri.css`
(kaikki `.arkki--ruudut`-luokan alla) · `tyokalut/joulukoe.py` (osa 2 ajaa
kävelyn myös ruututilassa).

---

## Kohta kohdalta

| # | ohje | tila |
|---|---|---|
| 1 | ruudut järjestyksessä alku · tehtävä · jälkeen · lisätehtävä · koukku · värityskuva | ✅ Ruutujako lasketaan luukun osista: peräkkäiset tarinaosat jäävät samaan ruutuun, vuoron jälkeinen saa oman. 📐 Mitattu: tavallinen luukku saa **5 ruutua**, luukku 2 seitsemän (kaksi tehtävää, kolme tarinaa) ja luukku 24 kuusi. Luukkujen 1 ja 4 lisätehtävä syntyy tarjouksesta, joten se ei ole suunnitelmassa |
| 2 | pyyhkäisy, pisterivi, nuolet, näppäimistö, taaksepäin aina | ✅ Pisteet ovat 30 px:n nappeja (piirretty piste 8 px). Nuolet vain `pointer: fine` ja ≥ 560 px. Nuolinäppäimet eivät vie ruutua kentässä tai sisältömuokattavassa |
| 2b | eteenpäin vasta kun tehtävä on tehty tai ohitettu | ✅ Ruutu **syntyy** vasta kun se on ansaittu, joten syntyminen on avaaminen. Tulevat pisteet ovat himmeitä (`opacity .16`) ja `disabled` |
| 3 | kaikki mahtuu 360 × 640 -ruutuun | ✅ **mitattu, ks. alla** |
| 4 | pyyhkäisy ei sekoitu tehtävän vetoihin | ✅ Tehtäväruudussa pyyhkäisy alkaa vain 34 px:n reunasta; muualla ruutu vaihtuu pisteistä tai nuolista. Muissa ruuduissa pyyhkäisy toimii mistä tahansa. Pystyliike voittaa aina |
| 5 | ääni alkaa ruudun tullessa, pysähtyy siirryttäessä, ei ala takaisin palatessa | ✅ Ruudun vaihto kutsuu `NorsuAani.katkaise()`. Kertojan ruuduissa on **«Kuuntele uudelleen»** -nappi, joka piiloutuu jos luukulla ei ole ääntä |
| 6 | kesken jäänyt luukku avautuu siihen ruutuun johon lapsi jäi | ✅ `localStorage` try/catchilla; koettu luukku avautuu ruudusta 1 |
| 7 | `prefers-reduced-motion`, `aria-roledescription`, pisteiden `aria-label` | ✅ Ruuduilla `aria-roledescription="vaihe"`, pisteillä «Vaihe 3/6» ja nykyisellä `aria-current="step"` |
| 8 | ei uutta kuvitusta | ✅ Pisteet ja nuolet ovat kalenterin omia värejä (kulta, kerma), ei piirroksia |
| 9 | rakennetaan esikatseluun | ✅ Kaikki tyylit `.arkki--ruudut`in alla; vieritettävä näkymä on bitti bitiltä entinen |

---

## 📐 Kohta 3 mitattuna: 11 luukkua → 0

Tehtäväruudun ylivuoto 360 × 640 -puhelimella, ennen ja jälkeen:

| luukku | ennen | jälkeen | | luukku | ennen | jälkeen |
|---|---|---|---|---|---|---|
| 1 | 346 px | **0** | | 16 | 115 px | **0** |
| 2 | 218 px | **0** | | 19 | 203 px | **0** |
| 4 | 102 px | **0** | | 20 | 205 px | **0** |
| 5 | **507 px** | **0** | | 21 | 359 px | **0** |
| 10 | 261 px | **0** | | 23 | 115 px | **0** |
| 11 | 206 px | **0** | | muut 13 | 0 | 0 |

**Seitsemän mittauskierrosta**, ja jokainen luku luettiin selaimesta.
Kaksi keinoa:

1. **Kuvat ja pinnat mitoitetaan ruudun korkeuden mukaan** (`dvh`), ei
   leveyden: etsintäkuva, lyhty, pizzapohja, resepti.
2. **Pitkä valikoima vierittyy sisältään**: täytepaletti, reen hyllyt,
   jono, todistepakka, kympit. Sama kuvio on jo luukun 4 palarivissä
   (P50), joten tämä on sen laajennus eikä uusi ratkaisu.

⛔ **Kosketuskohteet eivät pienene.** Tila otetaan kuvista ja väleistä;
täytenapit, zoomnapit ja palat ovat entisellään. Tämä oli se raja, jota
vasten valittiin vieritys eikä kutistaminen — luukun 5 täytepaletissa on
rivejä niin monta kuin dataa, eikä niitä saa mahtumaan ilman että nappi
menee alle 36 px:n.

⚠️ **Luukun 16 luku heilui 0 ja 50 px:n välillä**, koska reseptikuva
latautuu myöhemmin kuin muu tehtävä: lyhyt odotus mittasi sen
puuttuvana. Loppumittaus odottaa 1,3 s per luukku. *Mittaus, joka ei
odota mitattavan syntymistä, mittaa latausta.*

---

## 🔴 Neljä omaa virhettä, ja kaksi niistä löysi vasta vartija

### 1. Rata ja raita olivat sama elementti

Siirsin karusellia liikuttamalla sitä elementtiä, jolla oli
`overflow:hidden` — jolloin **sen oma leikkausalue liikkui mukana**.
Ruudut olivat oikeilla paikoillaan (`getBoundingClientRect` näytti
`x: 0, width: 360`), mutta leikkautuivat kokonaan pois. Ruutu oli tyhjä
valkoinen, eikä konsolissa ollut mitään.

📐 Löytyi vasta kun mittasin `elementFromPoint`illa: se palautti
`.arkki__sisus` sieltä mistä `.vuoro`n piti olla. **Mitat kertoivat että
elementti on paikallaan; osumatesti kertoi ettei se ole näkyvissä.**
Ikkuna ja nauha ovat nyt kaksi eri elementtiä.

### 2. Muisti luettiin liian myöhään

Luin «mihin ruutuun lapsi jäi» vasta `jatka()`n jälkeen — mutta ruutujen
syntyminen oli jo kirjoittanut muistiin uusimman ruudun. Tuore luukku
avautui siis **tehtävästä eikä alusta**, aina.

### 3. `vierita()` oletti vieritettävän laatikon

Vieritys osoitti kiinteään valitsimeen (`.ruutu__sisus`), ja
ensimmäisessä ruudussa vierittyvä laatikko onkin tarinapaneeli. Päiväkuva
katosi ruudun yläpuolelle heti ensimmäisellä tarinaosalla. Nyt laatikko
**etsitään** ylöspäin kävellen, eikä `scrollIntoView` saa koskea rataan:
piilotettu laatikko on silti vieritettävissä koodista, ja silloin näkyvä
ruutu ja pisterivi olisivat eri mieltä siitä mikä vaihe on menossa.

### 4. CSS-järjestysansa — ja sen löysi koe, ei silmä

`.arkki--ruudut .pohja` on **samaa tarkkuutta** kuin komponentin oma
`.hyllyt__paikka .pohja--mini{width:100%}`, ja koska se on tiedostossa
myöhemmin, se voitti hiljaa. Luukun 21 reen pizzat kutistuivat ja
täytteet valuivat kuorelle: **129 % säteestä, kun kuori alkaa 81 %:stä.**
Ruudulla se näytti vain pieneltä pizzalta.

Sääntö on nyt `.arkki--ruudut .vuoro .pohja:not(.pohja--mini)`.

> 📐 Tämä on tasan se ansa, josta CLAUDE.md varoittaa — ja minä kävelin
> siihen samana päivänä kun luin varoituksen. Tiedoston loppuun lisätty
> sääntö voittaa jokaisen samantarkkuuksisen komponenttisäännön.

---

## Vartija: sama kävely ruututilassa

`joulukoe.py` osa 2 ajaa nyt kävelyn **kahdesti**: `?koe=1` ja
`?koe=1&ruudut=1`.

```
Osa 2 · sivu: OK (5 829 väitettä selaimessa, ruututilassa 5 774)
```

Ilman tätä ruututila olisi esikatselu **ilman vartijaa**, eikä sen
rikkoutumista huomaisi kukaan ennen kuin Marko kokeilee puhelimella.
Ensimmäinen ajo antoi 33 virhettä, ja molemmat syyt olivat minun
(virheet 4 ja «järjestysväite luki vain yhtä säiliötä», joka valehteli
kaikista 24 luukusta).

⚠️ **55 väitteen ero on mittaamatta.** Osa väitteistä on säiliökohtaisia
eikä niitä ajeta ruututilassa. En tiedä mitkä ne ovat, enkä esitä sitä
selitettynä — se on jäljellä oleva työ, ei tulos.

---

## Mitä Markon pitää testata puhelimella (kohta 9)

1. **Pyyhkäisy oikealla kosketusnäytöllä.** Kone ei osaa mitata sitä,
   miltä ele tuntuu — vain sen, mihin se johtaa.
2. **Tehtävien vedot**: luukut 4 (palat), 7 (paperi), 9 ja 19. Ruutu saa
   vaihtua vain reunasta aloitetulla pyyhkäisyllä.
3. **Osoitepalkki ja `100dvh`.** Korkeus on `dvh` eikä `vh` juuri siksi,
   että palkin ilmestyminen ei leikkaisi «Sulje luukku» -nappia — mutta
   tämän näkee vain oikealla puhelimella.
4. **Tabletti**: nuolet tulevat näkyviin vasta `pointer: fine`
   -laitteella ja 560 px:stä ylöspäin. Jos iPadilla halutaan nuolet,
   ehto on muutettava.
5. **Ääni**: alkaako ruudun ääni oikeaan aikaan ja vaikeneeko se kun
   ruutu vaihtuu.

Jos nämä ovat kunnossa, julkaisu on yhden rivin muutos: ruututila
oletukseksi ja `.arkki--ruudut` pysyvästi päälle.
