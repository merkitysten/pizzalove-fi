# Tyylisääntö 8 mitattu, ja luukun kosketusala 36 px (Code 4.12.2026)

Marko: *«jatka seuraavaan P-kohtaan»*.

**Seuraavaa P-kohtaa ei ole.** P65 on tehty (`tarina.js` vastaa
käsikirjoitusta, «joulupizzan resepti» viidessä kohdassa), eikä
koordinaattori ole lisännyt P66:ta. Otin siis sen P-vaatimuksen, jota
mittaus sanoi rikkomattomaksi: **tyylisääntö 8**, joka on P42:n kohdan 9
tarkistuslistan osa. Luukku 8 rikkoi sitä eilen, enkä ollut mitannut
muita.

**Mitä muuttui:** `julkinen/joulu/kalenteri.css` (yksi `::after`) ·
`julkinen/joulu/kalenteri.js` (kaksi väitettä) ·
`tyokalut/joulukoe.py` (kaksi mutaatiota) ·
`sisalto/tarina/32_Kalenterin_tyylisaannot.md` (P63:n puuttunut sääntö).

---

## 1 · Sääntö 8 mitattuna: kaksi puoliskoa, kaksi tulosta

Säännöllä on kaksi osaa, ja olin eilen lukenut vain ensimmäisen.

### a) «Lapsen oman teon tulos ei katoa ajastimella» ✅

📐 **Mitattu:** `tehtavat.js`:ssä on **38 ajastinta**, joista **8** poistaa
tai piilottaa jotain. Luin ne yksitellen:

| ajastin | mitä se poistaa | tuomio |
|---|---|---|
| `lentaja.remove()` | lentävä apuelementti lennon päätyttyä | ei lapsen tulos |
| `pizza--torjuu` | torjunta-animaatio | palaute, ei tulos |
| `valokuva--palasi` | torjunta-animaatio | palaute, ei tulos |
| `resepti__aukko--ei` | torjunta-animaatio | palaute, ei tulos |
| `valinta--valittu` | valinnan korostus ennen loppukysymystä | ei tulos |
| `tayte--valittu` | valinnan korostus | ei tulos |
| `laatikko.remove()` | laatikko, **jonka alta tulos paljastuu** | oikein päin |
| `jako__lautaset--nakyy` | **luukku 8** | korjattu eilen |

**Ei uusia rikkomuksia.** Luukku 8 oli ainoa.

### b) «Kuvanvaihdon jälkeen lopputulos jää ja saa «Jatka»-napin» ✅

📐 **Mitattu datasta eikä koodista:** kuvanvaihdon tekee se tehtävä, jolla
on **kaksi kuvakenttää**, joista toinen on avattu tila. Niitä on kolme:

| luukku | laji | kuvat | «Jatka» |
|---|---|---|---|
| 4 (lisätehtävä) | `lukko` | `nuppikuva` → `aukikuva` | ✅ |
| 12 | `avaa` | `runkokuva`, `vipukuva` | ✅ |
| 18 | `avaa` | `runkokuva` → `aukikuva` | ✅ |

Luukkujen 6, 7, 11 ja 14 useat kuvat ovat tehtävän **osia** eivätkä
avattua lopputulosta. **Sääntö on täytetty kaikkialla.**

⚠️ **Ja ensimmäinen mittaukseni antoi 11 «rikkomusta».** Regexini etsi
sanoja `auki|avattu|kokonainen|--valmis`, ja jälkimmäiset kaksi ovat
CSS-luokkia (`resepti--kokonainen`, `avaus--valmis`) eivät kuvanvaihtoja.
Liian leveä suodatin ei ole mittaus — ja oikea lähde oli **data**, jossa
kuvakenttä on nimetty, eikä koodi, jossa se on pääteltävä.

---

## 2 · 🔴 Luukun kosketusala oli 30 px

Kalenterin **eniten napautettu kontrolli** — lapsi napauttaa luukkua joka
päivä — oli `30 × 30 px` ilman `::after`-alaa.

📐 **Mitattu kolmella leveydellä:** nappi on 30 px kaikilla, koska
`--luukku: clamp(30px, 4.4vmin, 46px)` on puhelimella aina **pohjassa**
(4,4 vmin on 375 px:n ruudulla 16,5 px).

⚠️ **Ja syy siihen, miksi eilinen 36 px:n väite ei nähnyt tätä:** se
mittaa vain `.vuoro`n eli tehtäväalueen kontrollit. Kalenteriruudukko on
sen ulkopuolella, joten ruudukosta ei tullut yhtään mittausta — ja
hiljaisuus luettiin kunnossa olemiseksi.

> **Liian kapea tunnistus ei tuota melua vaan hiljaisuutta.**

**Korjaus on luukun 6 tomaattien ratkaisu:** läpinäkyvä `::after` 36 px.
Näkyvä hohde (`::before`, 17 px) ei muutu — luukku on edelleen pieni valo
kuvassa (P16), ja ala on isompi kuin merkki, koska sormi tarvitsee
enemmän kuin silmä.

### 📐 Ja 36 px on katto eikä makuasia

Ala, joka limittyy naapuriin, ei ole korjaus vaan uusi vika. Mittasin siis
myös luukkujen väliset etäisyydet:

| ruudun leveys | lähimmät luukut | etäisyys | marginaali 36 px:lle |
|---|---|---|---|
| 375 px | **10 ja 15** | 48 px | 12 px |
| 360 px | 10 ja 15 | 45 px | 9 px |
| 320 px | 10 ja 15 | **40 px** | **4 px** |

`40 px`:n ala alkaisi varastaa naapurin napautuksia kapeimmalla
mitatulla ruudulla. Osumatesti (`elementFromPoint`) vahvisti alan rajat:
±17 px osuu luukkuun, ±19 px osuu taustakuvaan, eikä mikään vanhempi
leikkaa aluetta.

---

## 3 · P63:n toinen sääntö ei ollut tyylitiedostossa

P63 antoi kaksi sääntöä jatkoon. **«Aina talvi» oli kirjattu** (kohta 7,
rivi 90). **«Hahmon kasvot ja tuntomerkit näkyvät aina» ei ollut** —
vaikka luukun 6 alkukuva piirrettiin juuri sen takia **kolmesti**
(Marko 13.37 *«vartalo ja kädet oudosti kierossa»*, 14.07 *«missä on
Kannen tunnistettavat piirteet»*). Sääntö, joka maksoi kolme kuvakierrosta
ja jota ei kirjattu, maksaa ne uudelleen.

---

## Vartija

Kaksi väitettä P61-lohkoon, ja ne ovat **eri asioita**:

| väite | estää |
|---|---|
| ala ≥ 36 px | kosketuskohteen kutistumisen |
| ala < lähimpien luukkujen etäisyys | «korjauksen», joka rikkoo naapurin |

Jälkimmäistä ei olisi syntynyt ilman etäisyysmittausta — ja juuri se on
se, joka olisi puuttunut, jos joku joskus nostaa alan 48 px:iin.

⚠️ **Mitattava on ala (`::after`) eikä nappi.** Nappia mittaava väite
huutaisi oikeasta koodista: luukku *on* 30 px ja saa olla.

| | ennen | jälkeen |
|---|---|---|
| väitteitä selaimessa | 7 179 | **7 181** |
| väitteitä ruututilassa | 7 124 | **7 126** |
| ankkurit | OK (88) | **OK (90)** |

Mutaatiot, molemmat huomataan:

- `luukun kosketusala kutistuu alle 36 px:n`
- `luukun kosketusala kasvaa naapurin paalle`

⚠️ **Oma lipsahdus kirjattavaksi:** ajoin mutaatiorajauksen
ympäristömuuttujana, jota ei ole olemassa (`--vain=` on lippu). Rajaus ei
osunut, koko 90 mutaation sarja ajoi, ja `Mutaatiot: OK (90)` oli hetken
lukemassa **näiden kahden** todisteena. Se oli todiste — mutta vain koska
suodatin petti **auki eikä kiinni**. Oikealla lipulla: `rajaus osuu 2/90`.

---

## 🔴 Mitä tämä EI korjannut

Osa 1 on yhä punainen: **kahdeksan kuvaa puuttuu** (luukut 14, 16, 18,
19). Ne ovat P47:n tilausjono, ja luukun 19 sydänpohja on koordinaattorin
oma tilaus. Jokainen näistä luukuista on tehty valmiiksi ilman kuvaosaa.

---

## Leima 2026120407

Vain `kalenteri.css` ja `kalenteri.js` muuttuivat, joten vain ne nousivat.

---

## Mitä Markon pitää testata puhelimella

1. **Etusivun luukut:** osuuko sormi nyt helpommin, erityisesti
   **luukkuihin 10 ja 15**, jotka ovat lähimpänä toisiaan. Jos napautus
   avaa väärän luukun, ala on liian iso — kerro heti, niin lasken sen
   takaisin.
2. **Luukkujen ilme ei muutu lainkaan.** Jos hohde näyttää isommalta,
   olen koskenut väärään asiaan.
