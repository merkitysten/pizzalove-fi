# Luukut 8–24 samalla silmällä kuin luukku 6 (Code 4.12.2026)

Marko: *«käy luukut 8-24 läpi samalla silmällä kuin luukku 6»*.

Luukussa 6 silmä etsi kahta asiaa: **tilaa, jossa ruutu ja tarina ovat eri
mieltä mutta tehtävä hyväksyy sen**, ja **kosketuskohdetta alle 36 px**.
Sama silmä yli luukkujen 8–24 löysi **kolme vikaa** — ja kolmas niistä on
P47-rikkomus, jonka koordinaattori oli jo ehtinyt päättää.

Jokaisesta löydöstä tuli **väite kävelyyn** ja **mutaatio**, joka
todistaa, että väite huomaa vian. Se on tämän katselmuksen oikea tulos:
korjaus kestää yhden illan, vartija kestää joulukuun.

**Mitä muuttui:** `julkinen/joulu/tehtavat.js` (luukut 8 ja 15) ·
`julkinen/joulu/kalenteri.css` (kolme kosketuskohdetta) ·
`julkinen/joulu/kalenteri.js` (kävelyn väitteet) ·
`sisalto/tarina/tehtavat.json` (yksi rivi: `palakuva`) ·
`tyokalut/joulukoe.py` (neljä mutaatiota) · uusi kuva
`kuvat/luukku-15-pala.webp`.

---

## 1 · Luukku 15 rikkoi P47:ää — ja korjaus oli jo päätetty

Luukun 15 pizzanpala oli **koodilla piirretty**: `#f0c069`-kiila, kuoren
kaari ja tomaatti SVG:nä. Tasan sama piirros poistettiin luukusta 8
3.12. P47:n mukaisesti, ja **korjaus osui vain toiseen niistä** — vaikka
kummankin oma kommentti sanoi ne samaksi geometriaksi.

Koordinaattori oli päättänyt saman asian etukäteen
(`15_Koordinaattorin_paatokset.md`, rivi 468):

> *«luukku 15 `kiilakuva()` on SVG:tä → käytä samaa `door_08_pala.png`:tä
> (ennen 15.12.)»*

Pala on nyt kuva, ja **kuvan nimi on datassa eikä koodissa**: uusi kenttä
`palakuva: "door_08_pala"` luukun 15 tehtävässä, jonka `tarina.py`
kääntää ja kokoon-skaalaa kuten kaikki muut kuvat. Jos kuva joskus
vaihtuu, se vaihtuu käsikirjoituksen puolella.

⛔ Ja tämä on se kuvio, jonka P47 ja sääntö 7b yhdessä estävät: **koodilla
piirretty väliaikaisratkaisu ei näytä puutteelta.** Luukku 8:n paikanpitäjä
näkyi tilauslistalla, luukku 15:n piirros ei — koska se oli valmis.

---

## 2 · Luukku 8: korjattu leikkaus katosi 1,5 sekunnissa

Luukussa 8 lapsi leikkaa pizzan kuudelle ystävälle. Jos leikkaus menee
väärin, tehtävä näyttää puolikkaat ja **pyyhkii ne 1,5 s kuluttua**, jotta
voi yrittää uudelleen.

📐 **Mitattu selaimessa:** jos lapsi ehti korjata leikkauksen alle 1,5 s
kuluttua, vanha ajastin pyyhki **onnistuneen** leikkauksen puolikkaat:
`t = 1500 ms`, luokka `--nakyy` pois, lautasia **0**. Vuoron ainoa tulos
on juuri ne lautaset, eli nopea lapsi näki tyhjän ruudun oikean vastauksen
jälkeen.

⛔ **Yksi lukko eikä kaksi.** Ensimmäinen korjaukseni oli sekä
`clearTimeout` että `if (leikattu) return;` — ja silloin **mutaatio meni
läpi**: toinen lukko piti oven kiinni, kun toinen rikottiin, eikä
kumpaakaan voinut mitata erikseen. Kahdennettu suoja on mittaamaton suoja.

---

## 3 · Kosketuskohteet: kaksi alitusta 24 luukusta

📐 **Mitattu jokainen kontrolli kaikissa 24 luukussa 360 px:n ruudulla,
tehtävän ollessa kesken.** Kaksi alitusta, molemmat 30 × 30 px:

| luukku | kontrolli | ennen | jälkeen |
|---|---|---|---|
| 15 | pizzanpala lautasella (`.lautanen .kiila`) | 30 px | **36 px** |
| 14 | aikajanan kulmapiste (`.kulmapiste`) | 30 px (alaraja) | **36 px** |
| — | ruututilan vaihepisteet (`.arkki--ruudut .piste`) | 30 px | **36 px** |

Kulmapiste on lapselle **lähes näkymätön** (tausta `.08`), joten isompi
kosketusala ei paljasta kohtaa — se vain antaa sormelle tilaa siellä, missä
silmä jo tietää etsiä.

---

## Vartija: mitattava on ALA eikä elementti

Kävelyyn tuli yleinen sääntö: **jokainen vuoron kontrolli mitataan silloin
kun se syntyy**, ja mitataan `::after`-ala eikä elementin oma koko.

Jälkimmäinen ehto on se, joka ei ole itsestään selvä: luukun 6 tomaatit
**ovat** pieniä, ja ne ovat oikein — niiden kosketusala on läpinäkyvä
`::after`, joka on 36 px. Elementtiä mittaava väite huutaisi oikeasta
koodista, ja hälytys oikeasta koodista opettaa ohittamaan hälytykset.

⚠️ **Kaksi kertaa väärin ennen kuin oikein**, ja molemmat kerrat mittaus
näytti vihreältä:

| yritys | mitä mittasin | miksi se oli sokea |
|---|---|---|
| 1 | `toimi`n valmis-kutsussa | siinä kohdassa **kaikki on jo `disabled`** → 0 mittausta, väitemäärä ei liikkunut (5 831 → 5 831) |
| 2 | kerran per luukku | luukun 15 lautaset ovat **tyhjiä** sillä hetkellä → mutaatio meni läpi |

Lopullinen muoto merkitsee jokaisen mitatun elementin
(`data-koe-kosketus`), joten myöhemmin syntyvä kontrolli mitataan silloin
kun se ilmestyy.

---

## Joulukoe

| | ennen | jälkeen |
|---|---|---|
| väitteitä selaimessa | 5 831 | **7 179** |
| väitteitä ruututilassa | 5 776 | **7 124** |
| mutaatioankkurit | OK (84) | **OK (88)** |

Neljä uutta mutaatiota, kaikki huomataan:

- `luukun 15 pala piirretaan taas koodilla`
- `luukun 15 pala lautasella kutistuu alle 36 px:n`
- `luukun 14 kulmapiste kutistuu alle 36 px:n`
- `luukun 8 vanha ajastin pyyhkii korjatun leikkauksen`
- (sekä aiempi `luukun 6 tomaatin saa poimia myos keltaisesta`)

---

## 🔴 Mitä tämä EI korjannut

**Osa 1 · data on yhä punainen: kahdeksan kuvaa puuttuu.** Ne ovat P47:n
kuvatilausjono eivätkä tämän katselmuksen tulosta:

| luukku | kuvat |
|---|---|
| 14 | `door_14_kuva_1…4.png` (neljä aikajanan kuvaa) |
| 16 | `door_16_resepti.png` |
| 18 | `door_18_sakki.png`, `door_18_sakki_auki.png` |
| 19 | `door_19_sydanpohja.png` |

Luukku 19:n sydänpohja on koordinaattorin oma tilaus. Jokainen näistä
luukuista on **tehty valmiiksi ilman kuvaosaa** (P47 C), eli tehtävä
toimii ja paikanpitäjä näkyy puutteena.

---

## Leima 2026120406

`...05` on jo palvelimella (`origin/main` = `aa89595`) **näiden
tiedostojen vanhalla sisällöllä**, joten sitä ei voi käyttää uudelleen:
jokainen selain, joka on käynyt sivulla, tallentaisi vanhat tavut uuden
leiman alle pysyvästi. Uusi leima on `2026120406`, ja se on
`index.html`:ssä, `oma.html`:ssä ja `varityskuvat.html`:ssä
`kalenteri.css`:lle, `kalenteri.js`:lle, `tehtavat.js`:lle ja
`tarina.js`:lle.

---

## Mitä Markon pitää testata puhelimella

1. **Luukku 8:** leikkaa väärin ja korjaa **heti** — puolikkaat jäävät
   ruudulle eivätkä katoa sekunnin kuluttua.
2. **Luukku 15:** pala lautasella on nyt sama kuva kuin luukussa 8 (ei
   piirretty kiila), ja se on sormelle isompi.
3. **Luukku 14:** aikajanan pisteiden osuminen sormella. Pisteet ovat
   tarkoituksella himmeitä — kysymys on vain siitä, osuuko sormi.
