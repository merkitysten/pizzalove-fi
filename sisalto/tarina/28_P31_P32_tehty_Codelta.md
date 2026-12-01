# P31 ja P32 tehty — ja yksi löydös matkan varrelta

Code 1.12.2026. Vastaus kohtiin **P30**, **P31** ja **P32**.

---

## P31 · Oikea lyhty ruudukon tilalle — tehty

Kymmenen piirretyn ympyrän ruudukko on poissa. Tilalla on sama lyhty,
joka on yläpalkissa ja tarinassa.

| kohta | tila |
|---|---|
| 1. lyhty ~220 px korkeana, keskitettynä | ✅ mitattu 131 × 217 px puhelimen leveydellä |
| 2. kivi lentää koloonsa (~0,6 s) | ✅ paikat `kivien_paikat.json`:ista |
| 3. kolmas kivi → ristihäivytys 0,8 s + kultainen hehku | ✅ tarina jatkuu vasta sen jälkeen |
| 4. `alt` kertoo montako kiveä on paikallaan | ✅ «Lyhty, 7 kiveä kymmenestä paikallaan» |

**Jo paikallaan olevia kiviä ei piirretä päälle** — ne ovat maalattu
pohjakuvaan. Kun lyhty syttyy, lisätyt kivet häivytetään samassa
tahdissa, koska palava kuva sisältää kaikki kymmenen itse.

### ⚠️ Yksi asia, joka melkein meni rikki hiljaa

Kirjoitin tehtävän lyhdylle luokat `.lyhty`, `.lyhty__kuva` ja
`.lyhty__kuva--palava` — **samat, jotka yläpalkin lyhty jo omistaa.**
Koska tehtävän CSS-lohko on tiedostossa jäljempänä, se voitti yhtä
tarkkana: yläpalkin lyhdystä olisi tullut 132 px leveä ja sen palavasta
kuvasta läpinäkyvä. Mikään ei olisi kaatunut.

Luokat ovat nyt `tehtavalyhty*`, ja `lyhtykoe` tarkistaa sen joka ajolla.

---

## P32 · Lisätehtävä «Etsi kaikki kymmenen valokiveä» — tehty

Nappi tulee koukun jälkeen, ennen «Sulje luukku» -nappia. Vapaaehtoinen,
ei vaikuta mihinkään muuhun, ja sen voi tehdä uudelleen.

**Kivien paikat** on valittu kuvasta katsomalla ja tarkistettu
merkkikuvalla — jokainen osuu oman täytteensä luo, yksikään ei ole
hahmon kasvoilla:

| kivi | paikka kuvassa |
|---|---|
| 1 musta | oliivilaatikko (alhaalla vasemmalla) |
| 2 punainen | tomaattisäkkien väli (ylhäällä vasemmalla) |
| 3 keltainen | ananaspalojen säkki |
| 4 sininen | sinihomejuuston laatikko |
| 5 oranssi | putki katkarapujen kohdalla |
| 6 violetti | munakoisohylly |
| 7 vihreä | rucolan lehdet |
| 8 ruskea | herkkusienisäkin reuna |
| 9 pinkki | kinkkusäkin kulma |
| 10 turkoosi | kalalaatikko |

Paikat ovat `tehtavat.json`:issa (`luukut.1[0].lisatehtava.piilossa`)
yhdessä nappi-, ohje- ja kuittaustekstien kanssa — **muokkaa niitä
siellä**, älä koodissa. `tarina.py` vie kentän läpi sellaisenaan.

⚠️ **Pohjakuvana on `luukku-01-jalkeen.webp`**, ei päivän omaa kuvaa.
Päivän kuvassa kolme kiveä on maalattu paikalleen, ja ne olisivat
lisätehtävässä kolme kiveä joita ei voi napauttaa.

**Tallennus:** läpäisty päivä tallentuu laitteelle (`-lisat`). Kesken
jäänyt alkaa alusta — kivien etsiminen on itse tekeminen, ja puolivalmis
tila veisi siitä puolet pois. Läpäisyn jälkeen napin alla lukee «Olet
löytänyt kaikki kymmenen», ja tehtävän voi tehdä uudelleen.

**Laskuria ei ole.** `laskuri.php`:n sallittujen tapahtumien lista on
suljettu (`avaus`, `luukku-NN`, `koettu-NN`, `apu-NN`), ja uusi nimi
vaatisi palvelinpäivityksen. Sano jos haluat tietää, moniko lapsi tekee
lisätehtävän — se on pieni lisäys, mutta oma vientinsä.

---

## P30 · Pohjamusiikki — ei rakennettavaa vielä

**Kalenteri ei soita yhtään ääntä tällä hetkellä.** Koko `julkinen/`:ssa
ei ole yhtään `Audio`-oliota, `<audio>`-elementtiä eikä `aanet/`-kansiota
(mitattu). Koukun ääntä ei siis vielä ole, joten pohjamusiikille ei ole
mihin varata paikkaa koodissa.

Kun äänet tulevat, sääntö on kirjattu tähän: `aanet/pohja-koukku.m4a`
alkaa ~1 s ennen puhetta, soi selvästi hiljempaa ja häivytetään puheen
jälkeen; jos tiedostoa ei ole, koukku soi ilman musiikkia.

---

## 🔴 Löydös: käsikirjoitus ja `tarina.js` olivat eri mieltä

Ajoin generaattorin, ja se **kumosi kolme Markon korjausta** — ja kertoi
onnistuneensa:

| | |
|---|---|
| luukku 6 | repliikki «– Minun, minun, MINUN!» katosi |
| luukku 11 | «Mittaustulos: nolla» → «Kaikkea ei voi punnita» |
| luukku 18 | «Kuka sanoi, että joulu on peruttu?» → «Lukkojen kapina» |

Ne olivat vain `tarina.js`:ssä, eivät käsikirjoituksessa. Käsin
muokkaaminen on työnjako eikä vahinko, mutta silloin sama muutos on
tehtävä myös lähteeseen: **kirjoitettu näkyy heti, kumottu ei näy
kenellekään.**

Korjattu käsikirjoitukseen, ja nyt generaattori tuottaa tasan saman
tiedoston kuin levyllä on.

**Uusi komento, jonka voit ajaa milloin vain:**

```
python3 tyokalut/tarina.py --vertaa
```

Se ajaa generaattorin kirjoittamatta mitään ja kertoo, eroaako
`tarina.js` käsikirjoituksesta — ja kummassa kumpikin teksti on. Sama
tarkistus on nyt `joulukoe`n osassa 1, joten se huomataan ennen kuin
joku ajaa generaattorin.

---

## Mitä tarkistin

| | |
|---|---|
| `joulukoe` | OK, 1385 väitettä selaimessa (oli 1374) |
| `lyhtykoe` | OK, kuusi väitettä · `--itsetesti` 23/23 |
| selain | luukku 1 läpi: lyhty syttyy, lisätehtävä läpi, `-lisat` = [1] |
| leimat | `tehtavat.js` ja `kalenteri.js` → `20261201j`, `kalenteri.css` → `d` |

⚠️ **Lyhdyn kuvat, paikat ja sytytys ovat nyt vartioituja.** `lyhtykoe`
mittaa myös itse kuvaa: jokaisen kolon keskipisteen pitää osua palavassa
lyhtykuvassa oikean väriseen kiveen (sävy täytteen väristä, ±35°), ja
tyhjän lyhdyn jokaisen kolon pitää olla tumma kuoppa. Jos piirrät lyhdyn
uudelleen niin että kolot siirtyvät, koe kertoo sen.
