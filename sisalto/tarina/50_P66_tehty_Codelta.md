# P66 tehty — luukun 6 lasku rakentuu lapsen siirroista (Code 4.12.2026)

Marko testasi puhelimella ja nimesi kolme asiaa: *«siirtäminen on
putkimaista (säiliö ottaa automaattisesti vain kolme), tomaatteja ei saa
takaisin, ja lopun luvun painaminen jää irralliseksi: mitä numeroa pitää
painaa ja miksi»*.

Kaikki kolme ovat sama asia eri kohdissa: **kone teki laskun, ja lapsi
painoi nappia sen perään.** Nyt lasku tapahtuu lapsen kädessä ja näkyy
ruudulla sitä mukaa kuin hän sen tekee.

**Mitä muuttui:** `julkinen/joulu/tehtavat.js` (`TEHTAVAT.imurit`
kirjoitettu uudelleen) · `julkinen/joulu/kalenteri.css` (laskurivi,
sisennys, kehys pois) · `julkinen/joulu/kalenteri.js` (kahdeksan väitettä)
· `tyokalut/joulukoe.py` (seitsemän mutaatiota).

---

## Kohta kohdalta

| # | ohje | tila |
|---|---|---|
| 1 | lasku rakentuu ruudulle toiminnasta | ✅ `8` → `8 − 3` → `8 − 3 − 2` → `8 − 3 − 2 = ▢` → `8 − 3 − 2 = 3`. Aito miinus U+2212, välit molemmin puolin |
| 2 | ei automaattista rajaa, takaisin voi siirtää | ✅ Keltaiseen saa siirtää niin monta kuin haluaa; napautus **tai veto** palauttaa punaiseen |
| 3 | Valmis-nappi, lempeä «Laske vielä» | ✅ Kultainen pilleri (50 px) säiliöiden alla. Väärä määrä: tomaatit jäävät, ei punaista, ei «väärin». Hyväksytty säiliö jäätyy |
| 4 | vaihe 3: valinnat 0–8, luku laatikkoon | ✅ Valittu luku ilmestyy laskuriviin. Ei arviota |
| 5 | pois: kultainen kehys ja kolmen raja | ✅ Molemmat poistettu |
| 6 | kuva tekstin sisennykseen, kaikki mahtuu 360 × 640 | ✅ **mitattu, ks. alla** |
| 7 | aja `tarina.py` ja `rakenna.py` | ✅ Oli jo kunnossa: `tarina.js` on uudempi kuin `ed03119`, ja `--vertaa` sanoo OK |
| 8 | äänet `tehtava-06-1…-3`, «Laske vielä» tekstinä | ✅ Ohjeet soivat vaiheen alussa; «Laske vielä» näkyy vain tekstinä |

---

## 📐 Kohta 6 mitattuna — ja se kumoaa aiemman mitatun päätöksen

CSS:ssä luki `margin: 12px -32px 0` ja sen yllä **P62:n oma kielto**:

> ⛔ *«Älä palauta pehmustetta: se maksetaan suoraan lapsen sormesta.»*

📐 **Mitattu 360 px:n puhelimella:** negatiivinen marginaali teki kuvasta
**64 px leveämmän kuin tekstipalsta** — kortti 12–348, kuva 13–347, teksti
45–315. Juuri sen Marko näkee, ja P66 on myöhempi päätös.

| | ennen | jälkeen |
|---|---|---|
| kuvan reunat | 13–347 | **45–315** (= tekstipalsta tasan) |
| sisennysero tekstiin | 32 px | **0** |
| näkyvä tomaatti | 23 px | **18 px** |
| **kosketusala** | 36 px | **36 px** |

⚠️ **Hinta on mitattu ja se on ulkoasukysymys, ei käytettävyysvirhe:**
kosketusala ei ole kuvan koko vaan `.tomaatti::after`, joka on 36 px
riippumatta siitä kuinka isona tomaatti piirtyy. Jos tomaatti tuntuu
puhelimella liian pieneltä, se on Markon arvio — ja silloin keskustelu on
kuvan koosta, ei sormesta.

Ja ruututilassa kaikki mahtuu: kuva, laskurivi, «Valmis» ja «Ohita
tehtävä» ovat ruudun sisällä. Se ei ole enää kertamittaus vaan **väite**,
joka ajetaan joka kerta.

---

## Eilinen sääntöni oli väärä, ja P66 sanoo sen

Eilen lisäsin luukkuun 6 säännön *«tomaatin saa poimia vain
punaisesta»* — mitatusta syystä: keltaisen tomaattia sai siirtää
siniseen, jolloin punaiseen jäi 5 eikä 3 ja tehtävä hyväksyi sen.

**P66 kohta 2 vaatii nimenomaan sitä, minkä se esti:** tomaatin on
päästävä takaisin. Kielto on nyt sidottu **hyväksyntään** eikä
alkuperään: kun apina on kerran vahvistanut saaliinsa, se ei enää muutu.

📐 Ja alkuperäinen vika on yhä estetty — sen vartija on jäädytys, jonka
mutaatio *«luukun 6 hyväksytty säiliö sulaa taas»* todistaa.

⚠️ **Alkuperäehto poistettiin kuolleena koodina, ja mutaatio todisti
sen:** rivin rikkominen ei muuttanut yhtäkään väitettä, koska tilaa jossa
se laukeaisi ei ole olemassa. Jätin sen ensin paikalleen «varmuuden
vuoksi» — mutta se olisi ollut **toinen lukko samalle ovelle**, eli tasan
sama virhe kuin luukun 8 `clearTimeout` eilen.

> Vartija jota ei voi todistaa ei ole vartija.

---

## 🔴 Neljä omaa virhettä, ja kaikki neljä näyttivät vihreältä

Tämä on se osa, joka kannattaa lukea.

| # | mitä tein | miksi se näytti oikealta |
|---|---|---|
| 1 | kävely napautti tomaattia heti `raahaa`n jälkeen | Tehtävä ohittaa napautuksen 400 ms vedon jälkeen — **jotta veto ei tuottaisi myös napautusta**. Luin oman leimani tehtävän viaksi: «tomaattia ei saanut takaisin punaiseen». Napautuskoe on nyt **ennen** vetoa |
| 2 | kohdan 6 väite ei ajanut kertaakaan | `kehysRuutu(sisus)` haki vastasuuntaan: `#arkkiSisus` on **ulompi** kehys ja `.ruutu`-elementit ovat sen sisällä. Väitemäärä ei liikahtanut (7182 → 7182) — ja tyhjä mittaus näyttää täsmälleen samalta kuin läpäisty |
| 3 | sama väite vertasi **ruudun omaan** alareunaan | `.ruutu` kasvaa sisältönsä mukana, joten mittari venyi mitattavan mukana. Kaksi eri mutaatiota meni läpi, ja aloin epäillä mutaatiota. Vertailukohta on nyt ikkuna — se, minkä lapsi näkee |
| 4 | mutaatio meni **silti** läpi | Mutaatioajon oletuskysely on `koe=1` eli **vieritettävä näkymä**, ja väite ajaa vain ruututilassa. Viides kenttä `koe=1&ruudut=1` |

⚠️ Virheet 2–4 ovat sama vika kolmessa kerroksessa: **väite oli kunnossa,
sitä ei vain ajettu.** Ja joka kerroksessa tulos oli vihreä.

---

## Vartija

| | ennen | jälkeen |
|---|---|---|
| väitteitä selaimessa | 7 181 | **7 182** |
| väitteitä ruututilassa | 7 126 | **7 128** |
| mutaatiot | OK (90) | **OK (94)** |

Uudet mutaatiot, kaikki huomataan: `Valmis hyvaksyy vaaran maaran` ·
`tomaattia ei saa siirtaa takaisin` · `hyvaksytty sailio sulaa taas` ·
`laskurivi ei kasva siirroista` · `valittu luku ei paady laskuriviin` ·
`tehtava ei mahdu ruutuun`.

Poistettu: `keltaiseen mahtuu neljas tomaatti` ja `tomaatin saa poimia
myos keltaisesta` — ne vartioivat sääntöä jota P66 poisti.
**Ankkurivahti huusi niistä heti**, eikä niitä tarvinnut muistaa.

---

## Leima 2026120408

`...07` on jo palvelimella (`origin/main` = `3c0b138`), joten sitä ei voi
käyttää uudelleen.

---

## Mitä Markon pitää testata puhelimella

1. **Siirrä tomaatteja edestakaisin.** Napautus ja veto molempiin suuntiin
   — kunnes painat «Valmis», mikään ei ole lopullista.
2. **Paina «Valmis» tahallaan väärällä määrällä.** Pitäisi lukea «Toinen
   apina imi kolme. Laske vielä.», eikä mikään saa muuttua punaiseksi.
3. **Katso laskuriviä koko ajan.** Se on tehtävän uusi ydin: kasvaako se
   siinä tahdissa kuin odotat, ja onko se tarpeeksi iso?
4. **Tomaatin koko.** Se kutistui 23 px:stä 18 px:iin, koska kuva siirtyi
   tekstin sisennykseen (kohta 6). Sormelle varattu ala on yhä 36 px.
   Jos tomaatti näyttää liian pieneltä, sano — se on kuvan koko eikä sormi.
