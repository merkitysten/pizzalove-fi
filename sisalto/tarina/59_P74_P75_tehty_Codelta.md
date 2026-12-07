# P74 ja P75 tehty — luukku 7 kysyy kerran, ja sormella liu'uttaminen toimii heti

Code 7.12.2026. Leimat `tehtavat.js?v=2026120703`, `kalenteri.js?v=2026120704`,
`kalenteri.css?v=2026120705` (CSS kolmella sivulla: `index`, `varityskuvat`, `oma`).

---

## 1 · P74: sama kysymys kysyttiin kahdesti, nyt kerran

| | ennen | nyt |
|---|---|---|
| vaihe 1 | «Montako päivää puuttuu?» → *«Arvasit 4. Tarkistetaan!»* | sama kysymys → **«Vastasit 4. Tarkistetaan!»** |
| vaiheet 2–3 | lautanen sivuun, palat yhteen | ennallaan |
| vaihe 4 | **sama kysymys uudelleen** + valintarivi takaisin | **poistettu** |
| kuittaus | «Puuttui neljä päivää. Sinä arvasit 4.» | **«Vastasit 4. Paperista puuttui neljä päivää.»** |

- Sana **«arvata» ei esiinny luukussa missään muodossa**, ei koodissa eikä
  ruudulla. Muuttujan nimi on `vastaus`, ei `arvaus`.
- `tehtava-07-4.m4a` jää repoon muttei soi: `ohje()` johtaa äänen nimen
  vaiheesta, joten neljännen ohjeen poisto riittää.
- **`tehtavat.json` ja `tehtavat-en.json` tarkistettu** (päätös kohta 4). Ne
  eivät ole `julkinen/joulu/`:ssa vaan `sisalto/tarina/`:ssa — `tarina.py`
  kääntää niistä `paivat.js`:n. **Kumpikaan ei sisällä sanaa «arvata» missään
  muodossa**: luukun 7 rivillä on `kuittaus` «Paperin palat yhdistetty.» ja
  `kuittausApu` «Poksi löysi paperin toisen puolikkaan.», eikä tehtävän
  kysymystekstejä ole datassa lainkaan (ne ovat `tehtavat.js`:n `OHJEET`-listassa,
  P64 kohta 7: sama lause on myös äänitiedoston sisältö). Englanninkielisen
  tiedoston luukun 7 kohdat ovat tyhjiä kuten kaikki muutkin.
- Ei oikein/väärin-arviota, kuten P64 kohta 2 vaati jo ennen tätä.

## 2 · P75: veto alkoi vasta 180 ms:n pidon jälkeen

**Syy oli tasan se, mitä päätös sanoo.** `PITO = 180`: kosketuksella veto alkoi
vasta pidon jälkeen, ja jos sormi liikkui yli 6 px sitä ennen, veto **peruttiin**
ja selain vieritti sivua. Hiirellä veto alkoi liikkeestä, joten vika ei näkynyt
tietokoneella eikä testiselaimessa.

**Mitattu: vetoja on koko kalenterissa kuusi kohtaa, ei enempää.**

| kohta | ennen | nyt |
|---|---|---|
| luukku 7 · lautanen ja alapala | pito 180 ms, `touch-action: manipulation` | **veto ensimmäisestä liikkeestä**, `touch-action: none` |
| luukku 6 · tomaatit | pito 180 ms, ei `touch-action`ia | **veto ensimmäisestä liikkeestä**, `touch-action: none` |
| luukku 4 · pizzan palat | pito 180 ms | **akselilukitus** (alla) |
| luukku 8 · leikkausviiva | veto heti, `touch-action: none` | ennallaan ✓ |
| luukku 20 · lukon nuppi | veto heti, `touch-action: none` | ennallaan ✓ |
| etsintäkuva (luukut 2, 3) | selain panoroi itse (`pan-x pan-y`) | ennallaan ✓ — ei veto |

Luukut 8–24 eivät käytä muita vetoja: niiden tehtävät ovat napautuksia. Kolme
kohtaa odotti pitoa, ja kaikki kolme on korjattu.

**Kynnys 6 px jää.** Se erottaa napautuksen vedosta eikä ole pito: napautus
toimii kuten ennen, ja luukussa 7 teko tapahtuu kun esinettä on vedetty yli
24 px mihin suuntaan tahansa.

### ⚠️ Luukun 4 akselit ovat toisin päin kuin päätöksessä

P75 kohta 2 sanoo `touch-action: pan-x` ja *«vaakaliike vierittää riviä»*. Se
olettaa vaakasuunnassa vierivän karusellin. 📐 Mitattu `kalenteri.css`:stä:

```
.palarivi{flex-wrap:wrap; max-height:250px; overflow-y:auto;
          scroll-snap-type:y proximity}
```

**Lista vierii pystysuunnassa.** `pan-x` olisi siis sulkenut listan oman
vierityksen ja antanut vedon sille akselille, jota kukaan ei tarvitse. Toteutin
saman mekanismin käänteisesti: **`pan-y`, eli pysty on vieritys ja vaaka on
veto, joka alkaa heti.** Pito jää rinnalle, joten paikallaan pidetty sormi
aloittaa vedon mihin suuntaan tahansa.

🔴 **Tästä jää yksi jäännös, ja se on sinun päätettävä.** Kohteet (`.pizzat`)
ovat listan **yläpuolella**, joten suoraan ylös liu'uttaminen on sama akseli
kuin vieritys — se vierittää, ei vedä. Vaakaveto kääntyy ylös heti kun veto on
alkanut, ja napautus toimii kuten ennen. Kaksi tapaa poistaa jäännös:

1. **Palarivi vaakasuuntaiseksi karuselliksi** (`nowrap` + `overflow-x`), jolloin
   päätös toteutuu kirjaimellisesti: vaaka vierittää, pysty vetää. Muuttaa
   luukun 4 ilmeen (nyt 250 px korkea ruudukko → yksi rivi), ja luukku on auki.
2. **Lista vieritetään JS:llä** ja paloilla on `touch-action: none`. Enemmän
   koodia avoimeen luukkuun, ja juuri sitä kuviota (kaksi vierittäjää samaan
   arvoon) vastaan projektissa on oma varoituksensa — tässä JS olisi ainoa
   vierittäjä, joten kuvio olisi laillinen, mutta se on uutta koodia.

Kumpaakaan ei tehty ilman lupaasi. Nykytila on silti parannus: tänään luukussa 4
mikään liu'utus ei vedä mitään.

## 3 · Vartijat

**Selaimessa, `pointerType: 'touch'` -tapahtumilla** — hiirellä mitattu väite
olisi vihreä myös rikotulla koodilla, koska hiiri ei koskaan odottanut pitoa:

- luukku 7: `touch-action` on `none` · pelkkä painallus ei vedä · **ensimmäinen
  liike aloittaa vedon** · alapala **vedetään sormella** yli 24 px, ja teko
  tapahtuu vedosta (ei `.click()`).
- luukku 6: sama kolmikko tomaatille, ja peruttu veto ei jätä haamua.
- luukku 4: `touch-action` on `pan-y` · pystyveto **ei** aloita raahausta ·
  vaakaveto aloittaa sen heti.
- luukku 7 (P74): kuittaus «Vastasit N.» · kuittauksessa sekä lapsen vastaus
  että paperista puuttuneet päivät · **sana «arvata» ei esiinny luukun
  tekstissä** (koko `innerText`, ei vain kuittaus).

**Staattisesti, koska ajanhetkeä ei voi mitata.** 📐 Mutaatio, joka palauttaa
valintarivin näkyviin juuri ennen kuittausta, **ei näkynyt kävelyssä**: rivi
ilmestyy ja vuoro päättyy samalla tikillä, ja valmistuva vuoro tiivistää
tehtävän pois DOMista — se 300 ms:n askel, jolla rivi olisi näkyvissä, ei ole
olemassa. Sääntö on siksi *«riviä ei palauteta näkyviin»* (luettavissa
koodista), ei *«rivi ei näy»* (ei mitattavissa). Neljä tapausta itsetestissä,
mukana luukun 6 oma rivi (siellä rivi palaa tarkoituksella) ja *«tehtävää ei
löytynyt»*, joka ei saa näyttää nollalta osumalta. Sääntö ajetaan myös
mutantille — P71:n oppi: muuten vartija vain näyttäytyy vartijana.

**Mutaatiot: 115 ankkuria, kaikki osuvat.** Kahdeksan uutta (kolme P74, viisi
P75) ja viisi vanhaa uusiksi. **Kaksi vanhaa poistettiin**, koska ne koskivat
neljättä vaihetta, jota ei enää ole.

### 📐 Yksi vanha väite oli sokeutunut, ja sen löysi vain mutaatio

Täysi sarja jäi punaiseksi yhdestä kohdasta: **«pitkähkö painallus jää kahden
tuolin väliin» selvisi.** Se on 6.12. mitatun vian vartija — veto oli alkanut
mutta ei tehnyt mitään, eikä napautus kelvannut, eli *«nappi ei tee mitään»*.

Syy on P75:n oma seuraus. Vartija painoi sormea 260 ms ja liikutti sitä **3 px**:
pitoviiveen aikana se riitti, koska veto alkoi ajastimesta. Nyt veto alkaa 6 px:n
kynnyksestä, joten 3 px:n ele ei aloita vetoa lainkaan ja `pointerup` palaa
**ennen sitä riviä jota väite vartioi**. Väite oli vihreä eikä mittatunut
mitään — sama vikaluokka kuin tyhjä mittaus, mutta syntyneenä korjauksen
sivutuotteena.

Korjattu nostamalla liike **12 px**:ään, eli vedon ja teon kynnysten väliin
(6 < 12 < 24): veto alkaa mutta ei tee mitään, joten napautuksen on toimittava.
Samalla lisätty väite siitä, että 12 px todella aloittaa vedon.

> **Kun poistat ehdon, katso mitkä väitteet kulkivat sen kautta.** Niiden ei
> tarvitse muuttua punaisiksi mennäkseen rikki.

## 4 · Mitä tämä ei kata

- **Oikea puhelin.** Kävely ajaa päätöntä Chromea ja lähettää
  `pointerType: 'touch'` -tapahtumia; se todistaa logiikan ja `touch-action`in,
  ei iOS:n ja Androidin omaa eleentunnistusta. P75 kohta 4 pyytää juuri tätä:
  **kokeile luukuissa 7, 6 ja 4 liu'uttamista sormella.**
- **Luukun 4 jäännös** (luku 2): ylöspäin liu'uttaminen vierittää yhä.
- Luukun 7 ääni `tehtava-07-4.m4a` jää repoon. Jos haluat sen pois, se on
  tiedoston poisto eikä koodimuutos.
