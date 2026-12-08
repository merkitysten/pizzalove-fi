# P78 kohta 3 ja P76 kohta 5 tehty — Code 7.12.2026 (ilta)

Lyhyesti: **luukun 9 tehtävä kysyy ensin** (P78 kohta 3), ja **kuvakaappausgalleria on
olemassa** (P76 kohta 5). Matkalla mitattiin oma vika, joka on tämän tiedoston tärkein
kohta: kävelijän vihreä oli tyhjä (§3).

Leimat: `kalenteri.css?v=2026120743` · `tarina.js?v=2026120744` ·
`tehtavat.js?v=2026120745` · `kalenteri.js?v=2026120747`. `docs/joulu/` on mukana.

---

## 1 · P78 kohta 3 · kysymys ennen jakamista

Rakenne on sama kuin luukussa 7 (P74): lapsi vastaa **kerran**, ja tehtävä testaa
vastauksen.

| vaihe | ruudulla | ohjeääni |
|---|---|---|
| 0 | «Riittävätkö sienet?» · **Kyllä** / **Ei** | `tehtava-09-1` |
| 1 | hylly, pizzat, jakaminen | `tehtava-09-2` |

⚠️ **Hylly ja pizzat kiinnitetään DOMiin vasta vastauksen jälkeen.** Se ei ole
siistimistä: niin kauan kuin `.hylly` ei ole olemassa, sientä ei voi napauttaa ennen
vastaamista — ei lapsi eikä kävelijä. Pelkkä `display:none` olisi jättänyt napit
napautettaviksi.

⛔ **Ei oikein/väärin.** Kuittaukset toistavat lapsen oman vastauksen:
«Vastasit kyllä. Jaetaan ja katsotaan.» ja lopuksi «Ne riittivät! Jokainen pizza sai
kolme sientä. Vastasit kyllä.»

Ohjeäänen nimi **johdetaan vaiheesta** (`'tehtava-09-' + (vaihe + 1)`), kuten luukuissa
6 ja 7 — kahteen paikkaan kirjoitettu nimi ajautuisi erilleen. Tiedostoa ei tarvitse
olla olemassa: P36 tekee puuttuvasta äänestä hiljaisuuden, joten tehtävä toimii ennen
äänityksiä.

Hylly on **viisi saraketta** kuten pankin hyllyillä. Mitta on laskettu eikä arvattu:
36 px × 5 + 4 × 6 px = **204 px**, ja kortissa on 343 px:n leveydellä tilaa.

## 2 · P76 kohta 5 · kuvakaappausgalleria

```
python3 tyokalut/joulukoe.py --galleria          # tämä päivä ja kaksi seuraavaa
python3 tyokalut/joulukoe.py --galleria=9        # yksi luukku
python3 tyokalut/joulukoe.py --galleria=1-9      # väli
python3 tyokalut/joulukoe.py --galleria=kaikki   # luukut 1–24
```

Tulos: `_tyotiedostot/galleria/galleria.html` + yksi PNG per askel. Kansio on
`.gitignore`ssa — galleria on **katsottava, ei julkaistava**.

📐 Mitattu 7.12.: luukut 1–9 = **113 kuvaa, 2 min 48 s**. Yksi luukku ~20 s.

**Kaksi sääntöä, molemmat mitattuja oppeja:**

1. **Ei omaa kävelijää.** Galleria pysäyttää saman `?koe=1&ruudut=1` -kävelyn jota
   vartija ajaa. Uusi lippu `?pysayta=9-3` = luukku 9, askel 3: kävely etenee
   normaalisti ja jää seisomaan siihen, eikä `valmis()`ia kutsuta. Oma kävelijä
   ajautuisi erilleen, ja galleria alkaisi näyttää ruutua jota kukaan ei mittaa.
2. **Askelmäärää ei arvata.** Askeleita otetaan kunnes kävely päättyy *ennen*
   pyydettyä askelta. Käsin kirjoitettu luku vanhenisi heti kun luukkuun lisätään
   vaihe — eli juuri silloin kun galleriaa katsottaisiin.

Leveys on oikea samasta syystä kuin joulukokeen osassa 5: kuva otetaan kehyssivulta,
jonka `iframe` on 390 × 664 px. Pelkkä `--window-size=390` antaa `innerWidth` 500,
eli media-ehtojen takana oleva vika olisi gallerialle näkymätön.

🔴 **Ja galleria on itse vartioitava, koska se ajetaan käsin.** `galleria_tuomio`
ajetaan joka ajolla ja **myös mutantille** (P71:n oppi), ja kaksi mutaatiota —
`pysayta`-lippu pois, pysähdys ilman kuittausta — menevät punaisiksi. Syy on yksi
lause: **tyhjä galleria näyttää samalta kuin «ei vikoja»**.

## 3 · Oma vika, ja se on tämän päivän tärkein löydös

Kirjoitin luukun 9 kysymyshaaran kävelijään näin:

```js
nyky.sienetVastaus = true;
tehty = true;          // ← tämä
```

`tehty = true` tarkoittaa ketjun lopussa `setTimeout(..., 260)`. Mutta hylly syntyy
vasta `setTimeout(kaynnista, 900)`:n jälkeen. Kävelijä katsoi siis **tyhjää korttia**,
päätyi avustettuun etenemiseen — ja **koko sienivaihe jäi saavuttamatta**.

Mikään ei punertunut. Syy: olin nostanut kattavuuslipun `sienetMitattu` jo
kysymyshaarassa, eli lippu vakuutti vaiheesta jota se ei nähnyt.

📐 **Mitattu, ei päätelty:** pakotin `false`:n neljään eri väitteeseen `.hylly`-haaran
sisällä — myös **vanhaan** «viisi kuivunutta» -väitteeseen, joka oli ollut siellä ennen
minua. Tulos joka kerta: **0 punaista ja sama luku 7572.**

Korjaus on kaksiosainen, ja molemmat osat tarvitaan:

| | |
|---|---|
| kysymyshaara odottaa **itse** 1200 ms (oma `setTimeout`, ei `tehty = true`) | hylly ehtii syntyä |
| `sienetMitattu` nostetaan **vain** `.hylly`-haarassa | lippu vastaa siitä mistä se vastaa |

> **Kattavuuslippu joka täyttyy toisesta koodipolusta ei vartioi mitään.**

Tämä on sama sukua kuin CLAUDE.md:n viisi nollaa (*ei löytynyt vikoja · ei löytynyt
tarkistettavaa · suodatin söi sen · komento ei tulostanut mitään · oliko mitattavaa*).
Tässä mitattavaa **oli**, mutta kävelijä ei päässyt sen luo — ja lippu kertoi että
pääsi.

Korjauksen jälkeen luukun 9 neljä mutaatiota (kysymys pois datasta · kuusi saraketta ·
arvosana kuittauksessa · loppukuittaus ilman lapsen vastausta) menevät kaikki punaisiksi.

## 4 · Mitä EI tehty

- **P78 kohdat 1, 2 ja 4** ovat koordinaattorin (kuvat, tarina, värityskuva). Luukun 9
  päivän kuvassa pizzalaatikoilla on yhä Poksin sydämet ja hanskat — se näkyy
  gallerian kuvassa `luukku-09-askel-00.png`.
- **Ohjeäänet `tehtava-09-1` ja `tehtava-09-2`** odottavat äänitystä. Koodi osoittaa
  niihin jo, joten ne alkavat kuulua sinä päivänä kun tiedostot saapuvat.
- **Luukun 6 yksi mutaatio** («väärä vuoro moittii lasta») on yhä hailuva: väite
  luetaan synkronisesti animoidun vedon jälkeen. Luukku 6 on toisen istunnon työn alla,
  joten en koskenut siihen.

## 5 · Mitä galleria näytti ensimmäisellä katselulla

Kolme havaintoa luukuista 1–9. **En korjannut mitään näistä** — kohdat 1 ja 2 ovat
koordinaattorin työtä, ja kohta 3 on arvostelukysymys eikä vika.

1. **Luukku 9, päivän kuva:** pizzalaatikoilla on yhä Poksin sydämet, hanskat ja
   lenkkarit (P78 kohta 1). Näkyy heti `luukku-09-askel-00.png`:ssä.
2. **Luukku 8:** jälkikuva `luukku-08-jalkeen.webp` saapui, ja tehtävän tulos
   (molemmat puolikkaat lautasilla + «Jaoit palan tasan.») jää näkyviin P77 kohdan 1
   mukaisesti.
3. 🟡 **Luukku 5, 390 × 664 px:** täytelista täyttää ruudun, ja **pizza — se johon arvo
   muodostuu — jää taitteen alle.** Lapsi saa palautteen «Kymmenen! Kokeile toistakin
   tapaa, jos keksit.» asiasta jota hän ei samaan aikaan näe. Mitattu: luukku 5 ei
   kutsu `vieritaNakyviin`iä lainkaan (vain luukut 6 ja 7 kutsuvat). Tämä on juuri se
   kysymys jonka protokolla D8 esittää — *onko jokainen nappi sen asian vieressä jota
   se ohjaa* — mutta vastaus on Markon, ei minun: vieritys lapsen puolesta on oma
   päätöksensä.

## 6 · Luukun 6 kaksi vartijaa, jotka eivät vartioi — ja se ei ole minun

Täysi mutaatiosarja (150) on vihreä kahta poikkeusta lukuun ottamatta, ja molemmat ovat
luukussa 6:

| mutaatio | tila |
|---|---|
| «luukun 6 väärä vuoro moittii lasta» | 🟡 **hailyva** — läpäisee, mutta vartija laukesi vasta uusinnalla |
| «luukun 6 tomaatti menee siniseen keltaisen vuorolla» | 🔴 **ei huomata lainkaan**, kahdesti peräkkäin |

📐 **Mitattu, ei oletettu:** ajoin jälkimmäisen irrallisessa työpuussa commitissa
`c7788af` — eli **ennen yhtäkään tämän illan muutostani** — ja se oli siellä yhtä
punainen. Vika on siis vanha eikä tämän työn aiheuttama.

Syy on sama kuin 6.12. kirjatussa hailyvyydessä: väite luetaan **synkronisesti**
animoidun vedon jälkeen (`kplP(lasiSin)`), eli mittaus osuu hetkeen jolloin tomaatti on
vielä matkalla. Vihreä tarkoittaa silloin «ehdin ensin», ei «sääntö pitää».

⛔ **En korjannut sitä.** Luukku 6 on toisen istunnon työn alla (`f1e098e`), ja kaksi
kirjoittajaa samassa tiedostossa on oma vikansa. Korjaus on silti selvä: väitteen on
odotettava siirtymän loppua (`transitionend` tai sama 1200 ms:n kuvio jota luukun 9
kysymyshaara nyt käyttää) sen sijaan että se luetaan heti.

---

# 8.12.2026 · tarina.py ja rakenna.py ajettu — ja yksi vartija oli lakannut ajamasta

Luukun 8 uusi otsikko («Vähemmän on enemmän»), uudet tekstit ja äänet sekä luukun 9 uusi
tarina («Lootan talte») ovat nyt sivulla. Leimat `tarina.js?v=2026120801` ·
`kalenteri.js?v=2026120803`, `docs/joulu/` mukana.

## 7 · Luukun 7 lopputarkistus ei ollut ajanut kertaakaan

Ajon jälkeen koe oli punainen oudolla viestillä:

```
luukku 13: valintarivi palasi näkyviin — sama kysymys kysytään kahdesti
```

Luukku 13 **on** valintatehtävä, jonka napit kuuluu näkyä. Viesti oli siis väärä — mutta
syy ei ollut.

📐 **Mitattu, ei päätelty.** Ajoin saman kokeen irrallisessa työpuussa commitissa `HEAD`
(ennen `tarina.py`:tä) ja se oli siellä yhtä punainen, eli ajo ei aiheuttanut sitä.
Sitten pysäytin kävelyn luukun 7 jokaiseen askeleeseen (`?pysayta=7-N`, eilen
rakennettu galleriakytkin) ja luin tilan askel askeleelta:

```
askel 3  laatikko=1 kesken=1 tehty=0
askel 4  laatikko=0 kesken=1 tehty=0
askel 6  laatikko=0 kesken=1 tehty=1   ← tässä vaitteiden pitäisi ajaa
```

Ketju eteni askeleella 6 **«Jatka»-haaraan**, joka on ketjussa ylempänä kuin luukun 7
loppuhaara. Loppuhaara ei siis ajanut luukussa 7 kertaakaan.

**Ja se pysyi vihreänä, koska tila vuoti.** `luukku7Kesken` nollattiin vain siinä
haarassa joka luki sen, ja haaran ehto on `.laatikko` **tai** tuo muuttuja — joten
vanhentunut arvo kaappasi seuraavan luukun jolla ei ole laatikkoa (13) ja luki **sen**
ruutua luukun 7 säännöillä. Samalla se nosti kattavuuslipun `luukku7LoppuMitattu`.

> **Kattavuuslippu vakuutti luukun 7 lopusta, jota ei oltu mitattu — toisen luukun
> ruudulta.** Sama vikaluokka kuin oma `sienetMitattu`ni eilen, eri suunnasta.

Kun vuodon tukki, koe sanoi suoraan: *«luukun 7 kuittausta ei mitattu kertaakaan (P74)»*.

**Kolme korjausta, ja jokainen vastaa omaan osaansa:**

| | |
|---|---|
| `luukku7Kesken = null` jokaisen luukun alussa | tila ei vuoda seuraavaan luukkuun |
| ehto `!kaappi && luukku7Kesken` → `luukku7Kesken` | P77 kohta 1 antoi paperille `sailyta`-luokan, eli laatikko **ei enää katoa** |
| väitteet omaksi funktiokseen, kutsu **ketjun alussa** | «Jatka» ei enää voita niitä |

Uusi mutaatio `P74/7: loppukuittaus ei kerro lapsen omaa vastausta` todistaa että
tarkistus nyt ajaa — ilman sitä korjaus olisi lupaus.

⚠️ **Ja milloin tämä meni rikki:** samana päivänä kun se kirjoitettiin. P74:n
lopputarkistus syntyi 7.12. aamulla, ja P77 kohta 1 (`sailyta`) laskeutui samana
iltapäivänä. Vartija ehti olla aidosti voimassa muutaman tunnin.

## 8 · Toinen vartija oli löystynyt hiljaa: kuuntelutilan kattavuus

Täysi mutaatiosarja (151) nosti kolmannen punaisen, ja sekin oli vanha vartija eikä uusi
vika: *«kuuntelutila mitataan vain yhdestä luukusta»* meni läpi.

📐 **Mitattu, ei päätelty.** Nostin odotuksen hiekkalaatikossa 99:ään ja luin listan:

```
kuuntelutila mitattiin vain 4/99 luukusta (2,7,8,9)
```

Kattavuus oli siis **kasvanut** kahdesta neljään, koska luukkujen 8 ja 9 äänet saapuivat.
Odotus (`KUUNTELU_ODOTUS`) jäi kahteen — ja mutaatio, joka poistaa luukun 7 mittauksesta,
jätti yhä kolme. Vartija oli siis löystynyt täsmälleen sen verran kuin kattavuus kasvoi.

> **Vartija jonka odotus on kirjoitettu lukuna löystyy aina siihen suuntaan, johon
> todellisuus kasvaa — eikä kukaan huomaa, koska mikään ei muutu punaiseksi.**

Nostin lattian neljään ja kirjoitin viereen, että se on **lattia**: uusi äänitetty luukku
nostaa kattavuutta eikä riko tätä, mutta kadonnut mittaus huomataan. Mutaatio menee nyt
punaiseksi.

⚠️ Tämä on sama kuvio kuin luvussa 7, vain toisin päin. Siellä kattavuuslippu nousi
**väärästä paikasta**; täällä se nousi oikeasta paikasta, mutta **odotus ei seurannut
mukana**. Molemmissa lopputulos on sama: vihreä, joka ei mittaa sitä mitä se lupaa.

## 9 · Mitä jäi punaiseksi

Täyden sarjan jäljellä olevat kaksi ovat luukussa 6, ja ne on mitattu vanhoiksi (§6):
«väärä vuoro moittii lasta» (hailyva) ja «tomaatti menee siniseen keltaisen vuorolla»
(ei huomata). Luukku 6 on toisen istunnon työn alla, joten en koskenut siihen.

## 10 · Luukun 6 kaksi vartijaa korjattu — eikä tuotteessa ollut vikaa

§6 jätti luukun 6 kaksi vartijaa auki ja arveli syyksi animaation. **Arvaus oli väärä, ja
mittaus kertoi sen.**

Pysäytin kävelyn ja kysyin, kutsutaanko `yrita()`a lainkaan:

```
DIAG sin=0 kutsut=[]
```

Ei kutsuta. Veto ei siis osunut mihinkään — ja silloin väite «tomaatti ei mennyt
siniseen» on **tosi ilman että mitään mitataan.** Syy löytyi mittaamalla säiliöiden
laatikot:

| | kävelyssä | oikealla sivulla |
|---|---|---|
| punainen | 112 × **0** px | 148 × 110 px |
| keltainen | 110 × **0** px | 146 × 110 px |
| sininen | 110 × **0** px | 146 × 110 px |

Oikean sivun luvut mittasin selaimessa (`?kaikki=1&paiva=6`), ja siellä pudotus osuu
säiliöön. **Vika oli siis mittaushetkessä, ei tuotteessa:** testi raahasi ensimmäisellä
askeleella, jolloin säiliöt ovat vielä nollan korkuisia, `elementFromPoint` osui tyhjään
eikä `yrita()` koskaan saanut kutsua.

**Kolme korjausta:**

| | |
|---|---|
| `raahaa` palauttaa **osuiko pudotus** (`elementFromPoint` samalla tavalla kuin tehtävä sen lukee) | tyhjä veto ei voi enää näyttää vihreältä |
| väärän vuoron koe on **oma lohkonsa**, joka odottaa että säiliöllä on laatikko | mittaus tehdään vasta kun on mitä mitata |
| uusi kattavuuslippu `imuritVuoroMitattu` | jos koe ei kerran ajanut, se sanotaan ääneen |

Tulos: **luukun 6 yhdeksän mutaatiota, yhdeksän huomattua** — myös se joka oli hailyva.
Hailyvyys katosi samalla, koska mittaus ei enää osu puoliksi valmiiseen asetteluun.

> **Kolmas tämän vuorokauden vihreä joka ei mitannut mitään.** Luukussa 9 lippu nousi
> väärästä koodipolusta, luukussa 7 toisen luukun ruudulta, ja luukussa 6 vedosta joka ei
> osunut mihinkään. Yhteinen nimittäjä ei ole huolimattomuus vaan se, että **väite joka
> ei voi epäonnistua näyttää täsmälleen samalta kuin väite joka pitää.**
