# P76 ja P77 tehty — Code 7.12.2026

Lyhyesti: **P76 kohdat 1–4 tehty, kohta 5 ei** (ks. §7). **P77 kohdat 1–4 tehty** — kohdan 3
kuusi luukkua tehtiin Markon kysymyksen jälkeen, ja perusteluni kumoutui mittauksessa (§6).

Leimat: `kalenteri.css?v=2026120715` (kolme sivua) · `tehtavat.js?v=2026120722` ·
`kalenteri.js?v=2026120723`.

---

## 1 · P77 kohta 1 · luukun 7 yhdistetty paperi jää näkyviin

Kaksi muutosta, ja järjestys on osa niistä.

| mitä | missä |
|---|---|
| `paperi` sai `sailyta`-luokan | `tehtavat.js` |
| kuittauslause tulee tuotoksen **alle**, ei ylle | `kalenteri.js` `tiivistaVuoro` |

Toinen oli se jota P77 nimenomaan pyysi («Kuittauslause tulee paperin ALLE, ei sen
tilalle»). `tiivistaVuoro` lisäsi tuotoksen **viimeisenä** (`kaari.appendChild`), ja
ruudukon `grid-column` ei päätä järjestystä — lähdejärjestys päättää. Nyt tuotos on
ensimmäisellä rivillä, koko leveydeltä (`grid-column:1 / -1`), ja lyhty + lause tulevat
sen alle.

📐 Samalla paperi pysyy **koko kokoisena**: `.vuoro__tuotos`in pienennyssäännöt koskevat
`.pohja`a ja `.kympit`iä, eivät paperia. Vartija mittaa sen (`paperi kutistui
kuittauksessa … px:iin`), koska «muisto» ja «tehtävän tulos» ovat eri asia.

## 2 · P77 kohta 2 · ei kiirettä, ei uutta ajastinta

Mitattu: ruututilassa ei ole automaattista siirtymää. `liitaPalat`in 1 200 ms ei siirrä
eteenpäin — se kutsuu `valmis`in, joka tekee kuittauksen ja Jatka-napin. Nyt kun paperi
jää kortin sisälle lauseen yläpuolelle, mikään ei tule sen päälle, ja lapsi päättää
jatkamisen itse. **Uutta ajastinta ei lisätty eikä vanhaa poistettu.**

## 3 · P76 kohta 1 · mikään ei ylitä kortin sisäreunaa

Neljä korjausta, ja **kolme niistä löytyi mittaamalla eikä lukemalla**.

| luukku | mikä | syy |
|---|---|---|
| 7 | `.laatikko{margin:12px -32px 0}` → `0` | peritty periaatteesta «kuva reunasta reunaan», oikea ennen P72:ta |
| 15 | `repeat(3, 1fr)` → `repeat(3, minmax(0, 1fr))` | `1fr` = `minmax(auto, 1fr)`, joten lautanen venyi sisällön mukaan 105 → **238 px** |
| 5 | `.kympit__rivi` sai `flex-wrap: wrap` | neljä paikkaa = 293 px, kortin sisälle mahtuu 288 (390 px) tai 258 (360 px) |
| 8 | `.jako__pala{min(260px,74vw)}` → `min(260px,100%)` | näkymäyksikkö ei tiedä kortista mitään; 360 px:llä 260 > 258 |

⚠️ **Luukun 15 vika syntyy vasta kun palat kertyvät**, eli kerran mitattu asettelu näytti
vihreältä. Luotain kertoi sen: tyhjä rivi mahtui (561…891), ja ylivuoto alkoi kun lapsi
oli jakanut palat.

⚠️ **Luukun 6 tomaattiin ei tarvinnut koskea.** Sen kuva oli jo tuotu kortin sisään
(P66 kohta 6), ja mitattu hinta on kirjattu CSS:ään: näkyvä tomaatti 23 → 18 px,
kosketusala ennallaan 36 px (`::after`). **Mitään uutta pienennystä ei tehty, joten
P76:n ⚠️-ehto ei lauennut eikä Markolta tarvitse kysyä.**

📐 Muut negatiiviset vaakamarginaalit käytiin läpi: `.opastus__kuva` (tervetulokortti,
`overflow:hidden` leikkaa sen tarkoituksella) ja `.ohitus__kuva` (negatiivinen
**ylä**marginaali, Poksi kurkistaa kortin yli) — kumpikaan ei ole tehtävän osa, eikä
niihin koskettu.

## 4 · P76 kohta 2 · «Kuuntele uudelleen» sen tekstin viereen

- **Tehtäväosiossa:** pelkkä kaiutinnappi ohjerivillä `.palaute`n vieressä, samassa
  kortissa. Kuvake 20 px, **kosketusala 44 × 44 px**, `aria-label` «Kuuntele uudelleen».
- **Tarinaosioissa:** nappi tekstin **alkuun**, ei loppuun.
- Tekstitilassa piilossa kuten ennen (`arkki--ei-aania`).

Kolme asiaa jotka menivät ensin väärin — ja joista jokainen kertoo säännön:

1. **Nappi `.koukku`-elementin sisään teki kokeesta punaisen 14 luukussa.** Vanha väite
   sanoo «koukussa ei ole nappia tai vastauskenttää» (P18: lapsi ei vastaa koukkuun).
   Nappi on nyt tekstielementin **edellä**, ei sen sisällä.
2. **Nappi jäi syntymättä kaikkiin luukkuihin**, koska `.palaute` rakennetaan vasta
   ohjekutsun jälkeen. Kiinnitys yrittää rajatusti uudelleen (25 × 60 ms).
3. **Nappi riippui siitä onko ääni päällä juuri sillä hetkellä.** `soitaOhje` palasi
   heti `if (!tila.aani)`, ja `ohjeToisto` oli sen alapuolella — lapsi joka laittaa äänen
   päälle kesken tehtävän ei saanut nappia lainkaan. Nyt DOM syntyy aina ja näkyvyys on
   CSS:n asia.

⚠️ **Ja nappia vaaditaan vain luukuista joilla on ohjeääni.** 📐 Mitattu: **22 luukkua
24:stä ei kutsu `soitaOhje`a lainkaan** (ohjetta ei ole äänitetty), eikä niissä kuulukaan
olla nappia — se lupaisi äänen jota ei ole. Ensimmäinen versioni huusi oikeasta koodista
22 kertaa.

## 5 · P76 kohdat 3 ja 4 · vartija, ja oikea puhelinleveys

**Kohta 4:n vastaus oli EI.** Asettelukokeita ei ajettu puhelimen leveydellä: P73 kiersi
Chromen 500 px:n vähimmäisleveyden **kaventamalla arkkia**, mikä riittää yhden rivin
mittaan muttei media-ehtoihin. `.laatikko`n negatiivinen marginaali oli
`@media (min-width:560px)` -ehdon takana — eli juuri se ehto joka päättää onko vika
olemassa, luettiin väärällä leveydellä. **Marko näki vian puhelimesta; koe ei voinut
nähdä sitä.**

Korjaus on **joulukokeen osa 5**: koko läpikävely ajetaan **kehyksessä** (`iframe`), jonka
leveys on 390 × 664 ja 360 × 640 px. Kehys on selaimen oma asettelunäkymä, joten
media-ehdot, `vw` ja `dvh` ratkeavat puhelimen leveyteen eikä mitään kavenneta käsin.
Leveys **luetaan kehyksestä eikä oleteta** (`innerWidth` 390 ja 360; 500 olisi tarkoittanut
tyhjää mittausta). Kehyssivu kirjoitetaan hiekkalaatikkoon ajon ajaksi — ei repoon.

⚠️ Mitä se **ei** emuloi: kosketusta. Se on `kosketuskoe.py`:n työ (P75 kohta 4).

**Kohta 3:n vartija** mittaa jokaisessa tehtävävaiheessa:
- jokaisen näkyvän elementin laatikko on **oman korttinsa sisäreunan** sisällä
  (⚠️ eri väite kuin «ei vaakavieritystä»: kortti on arkin sisällä, joten 32 px kortin
  yli ei vieritä arkkia lainkaan — vanha väite oli vihreä koko ajan);
- toistonappi on **samassa kortissa** kuin ohje ja **enintään 16 px** siitä.

Kolme asiaa jotka vartija itse vaati:
- **Klipattu ei ole ylivuoto:** jos välissä on esi-isä jolla on `overflow` muu kuin
  `visible`, lapsi ei näe mitään kortin yli. Ilman tätä ehtoa väite huusi oikeasta
  koodista.
- **Yksi väite per kortti, ei per elementti:** kortissa on satoja elementtejä ja
  läpikävelyssä 60 askelta.
- **Nappi otetaan esiin mittauksen ajaksi.** Päätön selain ei pura m4a:ta, joten arkki saa
  `arkki--ei-aania`n ja nappi olisi 0 × 0 px — tyhjä mittaus joka näyttää vihreältä.

**Mutaatiot (7 uutta, kaikki punaisia):** `.laatikko` takaisin −32 px:ään · luukun 15
`1fr` · nappi takaisin osion loppuun · luukun 7 `sailyta` pois · kuittauslause tuotoksen
ylle · **luukun 5 rivitys pois** ja **luukun 8 `74vw` takaisin**. Kaksi viimeistä ajetaan
kehyssivulla (`PUHELIN`), koska ne ovat **näkymättömiä 500 px:n ajossa** — ne ovat samalla
se positiivinen kontrolli, joka todistaa ettei osa 5 ole koriste.

📐 **Ja osa 5 löysi heti kaksi oikeaa vikaa julkaistuista luukuista** (5 ja 8), jotka osa 2
oli vihreänä koko ajan.

## 6 · P77 kohta 3 · mitä kuittauksessa jää, mitä katoaa — ja kuusi kysymystä

`tiivistaVuoro` pitää tasan sen mikä on merkitty `sailyta`-luokalla ja pyyhkii loput
(`kaari.innerHTML = ''`). Alla koko luettelo, luettu koodista ja varmistettu kävelijällä
seitsemästä luukusta.

**Jää näkyviin (13 tehtävää):**

| luukku | mikä jää | miksi |
|---|---|---|
| 2 | toivepizza | lapsen oma pizza |
| 5 | kympit | tämän luukun koko sisältö |
| **7** | **yhdistetty paperi** | **uutta, P77 kohta 1** |
| 9 | viisi täyttä pizzaa (hylly ei) | 20 nappia olisi melua |
| 10 | molemmat pizzat | vertailu on luukun sisältö |
| 14 | aikajana + löydetyt kulmat | tarina jatkaa siitä |
| 15 | lautaset | lapsen jako |
| 16 | koottu resepti | tarina jatkaa siitä |
| 17 | parit | lapsen yhdistelyt |
| 20 | kolme valmista pizzaa | luukun todiste |
| 21 | hyllyt | lapsen järjestys |
| 23 | kysymykset + valinnat | lapsen valinta |
| 24 (reki) | reki | lapsen kuormaus |

**Ei jää mitään — ja syy on kolmea eri lajia:**

| luukku | tehtävä | arvio |
|---|---|---|
| 2 (ennuste), 3, 13, 24 (valinta), 22 | vastausvalinta / ei tehtävää | ✅ **oikein näin:** tulos on vastaus, ja kuittaus kertoo sen |
| 12, 18 | säkkien avaus | ✅ **päätetty jo (P57):** ajastin poistettiin, joten lopputulos jää kunnes lapsi jatkaa |
| **1, 4, 6, 8, 11, 19** | kivet · palat · imurit · jako · vaaka · sydän | ❔ **katoaa, ja se on lapsen tekemä** |

🔴 **Nämä kuusi odottavat Markon päätöstä** (P77 kohta 3: *«Jos jonkin luukun ratkaisu ei
ole selvä, kysy Markolta äläkä päätä itse»*). Mitattu, mikä katoaa:

| luukku | mitä lapsi teki | mikä katoaa |
|---|---|---|
| 1 | heitti kivet lyhtyyn | `.kivikehys` — syttynyt lyhty ja löydetyt kivet |
| 4 | kokosi pizzan paloista | koottu pizza |
| 6 | laski imurit | kuva merkintöineen (laskettu määrä jää lauseeseen) |
| 8 | leikkasi pizzan | leikattu pizza |
| 11 | tasapainotti vaa'an | `.vaaka` — ja sen **asento on ainoa palaute** |
| 19 | koristeli sydänpizzan | valmis sydänpizza |

Neljä niistä (pizza · laskettu määrä · löydetty esine) on **P77:n omassa esimerkkilistassa**,
Marko kysyi: *«Miksei kaikkia kuutta kannattaisi? Mikä on perustelu?»*

### 🔴 Päätös: kaikki kuusi — ja perusteluni kumoutui mittauksessa

Suositin ensin neljää (**1, 4, 8, 19**) ja jättäisin **6**:n (määrä on jo lauseessa) ja
**11**:n (asento on tila eikä esine). **Perusteluni oli päättely, ei mittaus.** Mittasin
kuittauskortin korkeuden 390 px:n puhelimella:

| luukku | kuittauskortti `sailyta`lla | |
|---|---|---|
| 1 | **288 px** (tuotos 290 × 231) | |
| 6 | **287 px** (tuotos 290 × 205) | |
| 5 (jo tuotannossa) | 532 px | **lähes kaksinkertainen** |
| 7 (juuri lisätty) | 443 px | |

Ainoa kustannusargumenttini — *kortti kasvaa liikaa* — on siis väärä: luukut 1 ja 6
jäisivät **pienemmiksi kuin kaksi jo hyväksyttyä**. Ja luukun 11 kohdalla päättelyni
osoitti väärään suuntaan: tehtävän oma kommentti sanoo *«vaa'an ASENTO on ainoa
palaute»*, eli asento **on** se tulos jota P77 tarkoittaa. Kun perustelu ei kestä
mittausta, suositusta ei puolusteta.

**Kaikki kuusi tehty**, ja `P77_TULOS`-taulukko kattaa ne:

| luukku | säilytetty | valitsin |
|---|---|---|
| 1 | syttynyt lyhty ja löydetyt kivet | `.kivikehys` |
| 4 | paloista koottu pizza | `.pizzat` |
| 6 | laskettu kuva merkintöineen | `.imurit` |
| 8 | leikattu pizza | `.jako` |
| 11 | vaa'an asento | `.vaaka` |
| 19 | koristeltu sydänpizza | `.pohja--sydan` |

⚠️ **Mitä tämä EI kata:** kävelijä vie loppuun vain luukut 1, 2, 4, 5, 6, 7 ja 24, joten
**luukkujen 8, 11 ja 19 rivit ovat vartijassa odottamassa eivätkä vielä mittaa mitään.**
Ne alkavat mitata sinä hetkenä kun kävelijä oppii tekemään niiden tehtävän. Sanon tämän
ääneen, koska rivi taulukossa näyttää samalta kuin vartioitu rivi.

Yksi sivuseikka joka olisi mennyt pieleen itsestään: luukun 4 pizzarivi on tehtävässä
`position:sticky` (kohteet pysyvät näkyvissä kun lapsi vierittää palalistaa), ja
kuittauksessa se olisi leijunut tarinan päällä → `.vuoro__tuotos .pizzat{position:static}`.

📐 Mutaatiot: luukun 1 ja luukun 4 `sailyta` pois → **molemmat punaisia**. Luukuille 8, 11
ja 19 ei kirjoitettu mutaatiota, koska kävelijä ei vielä aja niitä — mutaatio joka ei voi
laueta olisi vartija ilman vikaa jota vartioida.
## 7 · Mitä EI tehty

🔴 **P76 kohta 5 · kuvakaappausgalleria.** Ei tehty. Syy: päätön Chrome ottaa `--screenshot`
-kuvan **yhdestä** hetkestä per ajo, joten jokainen osio ja tehtävävaihe vaatii oman ajon
ja oman «pysähdy tähän» -lipun sivulle (`?koe=1&ruudut=1&pysayta=7:tehtava:2`). Arvio:
noin 28 ajoa × 20 s ≈ 10 min per sarja, ja sivulle yksi uusi URL-parametri.
**Osa 5 tekee sen mitä galleria mittaisi koneellisesti** (jokainen luukku, jokainen vaihe,
390 ja 360 px) — mutta se ei korvaa ihmissilmää protokollan kohdassa D8. Tehdään heti kun
sanot, erillisenä työnä.

## 8 · Vartijoiden omat virheet — neljä, ja jokainen opetti säännön

Nämä eivät ole koodin vikoja vaan **minun vartijoideni** vikoja, ja ne löytyivät vain
ajamalla:

1. **Väärä hälytys luukussa 24.** Odotus oli luukkukohtainen ja luki
   `querySelector('.vuoro--tehty')`, joka palauttaa **ensimmäisen** tiivistetyn kortin.
   Luukussa 24 on kaksi tehtävää, ja vartija vertasi reen odotusta valinnan korttiin:
   punainen täysin oikeasta koodista. Odotus merkitään nyt korttiin.
2. **Väärä hälytys luukussa 2.** Nappia haettiin `osio.sisus`ista, ja haku osui
   tarinaosion isoon nappiin **867 px:n päässä**. Nappi etsitään nyt **ohjeen omasta
   kortista**.
3. 🔴 **Vartija oli sokea juuri sille mutaatiolle jota varten se on.** Kun `sailyta`
   poistettiin luukun 7 paperista, väite **ei mennyt punaiseksi** — se johti odotuksensa
   samasta luokasta jonka mutaatio poistaa, joten luokan katoaminen vei myös odotuksen.
   Korjaus on luukkukohtainen taulukko (`P77_TULOS = { 7: '.paperi' }`), jota `sailyta`
   ei voi vaientaa. **Tämän löysi vain mutaatio, ei lukeminen.**
4. **SVG-elementin `className` on objekti**, ei merkkijono, ja virheviestiin tulostui
   «[object SVGAnimatedString». `getAttribute('class')` toimii molemmille.

## 9 · Koetilanne

```
Osa 1 · data: OK
Osa 2 · sivu: OK (7272 väitettä selaimessa, ruututilassa 7701)
Osa 3 · varasto: OK (13)
Osa 4 · tulostus: OK
Osa 5 · puhelinleveys: OK (390 px: 7702, 360 px: 7702 väitettä)
Ankkurit: OK (137)
```

Mutaatiosarja ajettiin kokonaan; tulos §10:ssä.

## 10 · Täyden mutaatiosarjan tulos

```
Mutaatiot: OK (137)
Joulukoe: OK
```

Jokainen 137 mutaatiosta huomattiin, eikä yhtään häilyvää vartijaa laukennut tällä
ajolla. ⚠️ **Se ei tarkoita että 6.12. mitattu häily olisi poissa:** «luukun 6 tomaatti
menee siniseen keltaisen vuorolla» on ajoituksesta riippuvainen (1/5 peräkkäisessä
ajossa, 4/6 rinnakkaisessa), ja yksi vihreä ajo ei todista sen korjautuneeksi. Oikea
korjaus — luukun 6 synkroninen mittaus odottamaan animoitua siirtoa — on yhä tekemättä,
ja se on oma työnsä.
