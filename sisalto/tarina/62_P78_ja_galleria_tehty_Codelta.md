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
