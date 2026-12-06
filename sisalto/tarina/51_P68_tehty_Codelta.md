# P68 tehty — äänitila ei enää hyppää loppuun

Code 6.12.2026. Vastaus päätökseen **P68** (Marko 6.12. klo 11.25 *«luukku 6 ei nyt
toimi»*, 11.30 *«tehtävän jälkeen tarina ei jatku»*, 11.38 *«minulla se hyppää tähän»*).

🔴 **Luetaan ensin: kohta 3 on Markon, eikä minulla ole iPhonea.** Vika näkyy vain iOS
Safarissa. Syy on **luettu koodista**, ei mitattu laitteella — ja alla on erikseen se,
mitä vartija todistaa ja mitä se ei voi todistaa.

## 1 · Mikä oli rikki (luettu koodista, ei mitattu iPhonella)

Vanha `aani.js` teki **joka raidalle uuden olion**:

```js
a = new Audio(osoite(nimi));              // uusi olio joka raidalle
if (p && p.catch) p.catch(function () { lopeta(false); });
a.addEventListener('error', function () { lopeta(false); });
```

Kaksi riviä, ja ne yhdessä tekevät viasta näkymättömän:

| rivi | mitä se tarkoittaa iOS:ssä |
|---|---|
| `new Audio(...)` joka raidalle | iOS antaa toistoluvan **oliolle**, ei sivulle. Napautuksella avattu olio heitettiin pois, ja seuraava raita alkoi luvatta. |
| `p.catch(… lopeta(false))` | Torjuttu `play()` (`NotAllowedError`) käsiteltiin **täsmälleen samoin kuin puuttuva tiedosto**: P36 ohittaa puuttuvan raidan. |

Yhdessä: jono eteni äänettömästi raita kerrallaan loppuun. Teksti oli äänitilassa
piilossa, joten mitään ei näkynyt eikä kuulunut — **tarina hyppäsi loppuun.**

⚠️ **Mitä en mitannut:** *miksi* a-osa ehti soida ja vika alkoi vasta tehtävän jälkeen.
Sen todentaminen vaatii iPhonen. Mekanismi riittää selittämään molemmat, mutta rajaa en
ole mitannut, enkä esitä sitä mittauksena.

## 2 · Mitä tein

**Kohta 1 — yksi pysyvä Audio-olio koko kalenterille.** `luoSoitin()` luo olion kerran ja
kiinnittää kuuntelijat kerran; `soita()` vaihtaa `src`:n ja soittaa samalla oliolla.
`avaa()` avaa sen ensimmäisellä napautuksella (Aloita, luukun avaus tai Ääni-nappi)
soittamalla tyhjän hiljaisuuden ja pysäyttämällä heti. Vanhat tapahtumat eivät voi
ratkaista seuraavan raidan lupausta (`paata()` on poletilla suojattu).

**Kohta 2 — varaverkko: tarina ei etene näkymättömästi.**

| tila | mitä tapahtuu |
|---|---|
| raita puuttuu (`error`) | ohitetaan kuten ennen (P36) |
| toisto estetty (`NotAllowedError`) | **jono pysähtyy**, luukun teksti tulee näkyviin, ja soitinriville tulee «Kuuntele»-nappi joka soittaa saman raidan |

Teksti tulee näkyviin **vain tyylisääntönä** (`.arkki--aani-estetty`): `tila.teksti` ei
muutu, joten asetus on ennallaan heti kun ääni soi tai luukku vaihtuu. `katkaise()`
nollaa eston, eli esto on luukun mittainen — P68 sanoo *«tämän luukun ajaksi»*.

**Kohta 3 — en voi tehdä.** Oikea iPhone (Safari) ja Android, luukut 6 ja 5 äänitilassa
alusta loppuun. Raporttiin on kirjattava mikä laite mitattiin.

## 3 · Vartija: kolme väitettä, kolme mutaatiota

Koska iPhonea ei ole, **esto simuloidaan**: `HTMLMediaElement.prototype.play`
sijaistetaan torjumaan `NotAllowedError`illa, kuten iOS tekee ilman napautusta.

- `luukku-01-a` ja `luukku-01-b` ovat **oikeita tiedostoja** (`aanet/`issa on 32 raitaa).
  Keksityt nimet antaisivat `error`-tapahtuman, ja silloin mitattaisiin P36:n
  hiljaisuutta eikä P68:n estoa — iPhonella tiedosto **on** olemassa, ja juuri se tekee
  viasta näkymättömän.
- Väitteet: simulaatio ajautui · esto pysäytti jonon **ensimmäiseen** raitaan ·
  `katkaise()` nollasi eston.
- Mutaatiot (kaikki huomattiin): esto luetaan puuttuvaksi tiedostoksi · estetty jono
  etenee silti seuraavaan raitaan · esto jää päälle kun luukku vaihtuu.

⛔ **Mitä vartija EI todista, kaksi asiaa.**

**(a) «Kuuntele»-nappi on vartioimaton.** Vartija mittaa äänimoduulin tilan
(`estetty()`), ei sitä että nappi ilmestyy ruudulle. Syy on sama kuin luvussa 4: napin
näkyminen vaatii että esto on **päällä samaan aikaan kun luukku on piirretty**, ja juuri
se tila kaatoi luukun 2 väitteen. En rakentanut sitä kiireessä uudelleen — kirjaan sen
mieluummin aukkona kuin esitän mittaamatta. Nappi on `display:none` → `inline-flex`
-sääntöparin varassa (`.soitin--estetty .soitin__kuuntele`), eli yhden CSS-säännön
varassa jota mikään ei vartioi.

**(b)** Että yksi pysyvä olio **avautuu** oikealla iPhonella.
Päätön Chrome ei toteuta iOS:n lupasääntöä lainkaan, joten kohta 1 on koodin luettavaa
logiikkaa ja kohdan 3 mittaus on se mikä sen ratkaisee.

## 4 · 🔴 Oma virhe, ja vartija löysi sen

Ensin kirjoitin simulaation **läpikävelyn sisään** (`koeAjo`). Se kaatoi oman väitteensä
toisaalta:

```
luukku 2: kuuntelutilassa tehtävä jää ruudun alapuolelle (yläreuna 1103 px, ruutu 701)
```

Simulaatio **mutatoi äänimoduulin tilan** (jono käy, soitinrivi näkyy, esto päällä →
teksti näkyviin), ja läpikävely mittaa samaa tilaa: luukun 2 tehtävä nousi **402 px**
alemmas. Mittaus ja mitattava olivat sama olio.

Korjaus: simulaatio ajetaan **ennen** läpikävelyä (`koeP68Aja()`, ja läpikävely vasta
60 ms:n päästä), `katkaise()` siivoaa, ja torjunta ratkeaa mikrotaskina eli kauan ennen
kuin läpikävely alkaa. Väitteitä 7182 → **7185**, Osa 2 vihreä.

## 5 · Tila

| | |
|---|---|
| `joulukoe` | Osa 2 **OK** (7185 väitettä, ruututilassa 7131) · Osa 3 OK · Osa 4 OK |
| mutaatiot | OK (97 ankkuria, rajaus `est` 6/6 huomattu) |
| leima | `2026120601` (`2026120408` oli jo julkaistu — sitä ei saa käyttää uudelleen) |
| `docs/` | rakennettu |
| Osa 1 | 🔴 **8 puuttuvaa kuvaa** (luukut 14 ×4, 16, 18 ×2, 19) — P47:n tilausjono, ei tämän työn |

⚠️ **Tekstitila ei muuttunut.** Muutos koskee vain äänitilaa ja estettyä toistoa.

## 6 · Kaksi asiaa Markon mittaukseen

1. **P68 kohta 3:** luukut 6 ja 5 äänitilassa alusta loppuun iPhonella (Safari) ja
   Androidilla. Soittimen pitää näkyä koko ajan, ja a-osan, tehtäväohjeen, b-osan ja
   koukun pitää soida. Jos «Kuuntele»-nappi tulee näkyviin, varaverkko toimi mutta
   kohta 1 ei — kerro silloin missä kohdassa se tuli.
2. **P69:n viimeinen kohta:** kuuluuko ensimmäinen tavu nyt? Sama ajo vastaa molempiin,
   koska P69:n jäljellä oleva epäilys osoittaa tähän samaan olioon.

ⓘ **Diagnoosi osui yhteen koordinaattorin kanssa itsenäisesti luettuna** — sama rivi
(`p.catch(… lopeta(false))`) ja sama seuraus (P36 tekee estosta hiljaisuuden).
Koordinaattorin muistiinpano nimeää lisäksi laukaisijan: b-osa alkaa ajastimesta
(`tehtavat.js` `setTimeout(valmis, 2000)`), eli ilman napautusta — juuri se tilanne,
jossa uusi olio ei saa lupaa.
