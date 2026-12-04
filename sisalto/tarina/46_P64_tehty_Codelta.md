# P64 tehty — luukun 7 tehtävä uusiksi (Code 4.12.2026)

Lapsi arvaa, etsii lautasen alta paperin puolikkaan, liittää palat ja laskee
puuttuvat päivät yksi kerrallaan. Vieritettävä valokuvahaku, «En löydä» ja
yhdistelmäohje on poistettu.

**Mitä muuttui:** `julkinen/joulu/tehtavat.js` (`TEHTAVAT.paivat` kokonaan
uusi) · `julkinen/joulu/kalenteri.css` (`.laatikko*`, `.laatikko__lautanen`) ·
`sisalto/tarina/tehtavat.json` + `tehtavat-en.json` (luukku 7) ·
`julkinen/joulu/kalenteri.js` (itsetestin kävely, 11 väitettä, virhekaappari) ·
`tyokalut/joulukoe.py` (6 mutaatiota).

---

## Kohta kohdalta

| # | ohje | tila |
|---|---|---|
| 1 | kuvat `luukku-07-laatikko.webp`, `-lautanen.webp` + P53:n paperit | ✅ molemmat repossa, ei muita piirroksia |
| 2 | vaihe 1: arvaus 1–7, «Arvasit N. Tarkistetaan!» | ✅ ⛔ ei oikein/väärin |
| 3 | vaihe 2: alapala kannella, lautanen päällä, kulma pilkistää | ✅ 14 px näkyvissä 360 px:n puhelimella (mitattu) |
| 4 | vaihe 3: «Vie puolikas yläpalan alle», palat liittyvät | ✅ P53:n `paperiLiukuu` ja repeämäväite ennallaan |
| 5 | vaihe 4: rivit tyhjinä, napautus paljastaa yhden, teksti laskee | ✅ *yksi · kaksi · kolme · neljä*, lopuksi «Puuttui neljä päivää. Sinä arvasit 4.» |
| 6 | pois: paperilaatikko, «En löydä», yhdistelmäohje; Ohita jää | ✅ mitattu väitteillä |
| 7 | ääni `tehtava-07-1…4` ja `-luku-1…4` | ✅ reitti rakennettu, **tiedostot puuttuvat** — puuttuva ääni on hiljaisuus |
| 8 | 360 px: kaikki yhdessä ruudussa, veto ei vieritä | ✅ yläpala + laatikko **403 px** (ruutu 812) |

**Kohdan 6 yhdistelmäohje:** tehtävän staattinen `ohje` oli *«Valitse, montako
päivää puuttuu, ja etsi sitten paperin toinen puolikas.»* — se on tasan se
yhdistelmäohje jonka kohta 6 poistaa, ja se **näkyi lihavoituna vaiheohjeen
yläpuolella**, eli ruudulla oli kaksi ohjetta yhtä aikaa. Se on nyt toteava
lause (*«Basson taskusta löytyi puolikas lappu.»*), ja ohjeet tulevat
vaiheittain yhdestä paikasta.

---

## 🔴 Kolme omaa virhettä, ja kaksi niistä oli vihreitä

### 1. Kävely ohitti koko tehtävän — ja koe oli siitä vihreä

Tämä on näistä vakavin. Laatikko tulee näkyviin **900 ms** arvauksen jälkeen,
ja kävelijän seuraava askel tulee **300 ms**:n päästä. Haarani ehto («onko
laatikko näkyvissä») oli silloin epätosi, ketju valui loppuun ja kävelijä
painoi **«Jatka tarinaa»**. Luukun 7 tehtävä jäi tekemättä, tarina eteni
loppuun, ja itsetesti sanoi ✅.

Löytyi vain siksi, että lisäsin projektin oman kuvion mukaisen rivin:

```js
vaite(luukku7Mitattu, 'luukun 7 kantta ei mitattu kertaakaan (P64)');
```

📐 Se huusi heti, vaikka kaikki muu oli vihreää. **Hiljainen ohitus on oma
vikansa** — ja nyt sama rivi on myös luukun 6 kahdelle mittauskohdalle.
Haara ottaa luukun nyt heti kun laatikko on DOMissa, antaa arvauksen itse ja
odottaa laatikkoa.

### 2. `vierita()` ei ole olemassa — ja olin kirjoittanut sen jo luukkuun 6

`kalenteri.js` ja `tehtavat.js` ovat **eri näkyvyysalueissa**: kumpikaan ei näe
toisen funktioita (`typeof kerro === 'undefined'` sivun globaalissa).
`vierita()` on `kalenteri.js`:ssä, ja kutsuin sitä `tehtavat.js`:stä —
`ReferenceError` joka kerta.

⚠️ **Sama virhe oli jo luukussa 6** (P62, committi `3219756`): siellä kutsu oli
`seuraavaVaihe`n **viimeinen lause**, joten mikään näkyvä ei rikkoutunut ja
kävely oli vihreä koko ajan. Molemmat korjattu (`vieritaNakyviin`, oma apuri).

**Vartija tälle luokalle:** kävely kuuntelee nyt `error`- ja
`unhandledrejection`-tapahtumia ja kaatuu kiinni jääneestä heitosta, vaikka
ruutu näyttäisi oikealta. Mutaatio `luukun 7 vieritys kutsuu toisen tiedoston
funktiota` palauttaa vian ja todistaa, että vartija laukeaa.

### 3. `.lautanen` oli jo varattu

Annoin lautaselle luokan `.lautanen` — **luukun 15 lautanen omistaa sen jo**, ja
sen CSS on samassa tiedostossa **alempana**, eli se olisi voittanut minun
sääntöni hiljaa samalla tarkkuudella (CSS-järjestysansa). Itsetesti huusi
`luukku 7: lautasia ei ole kuusi (1)`, koska luukun 15 haara nappasi luukun 7:n
elementin. Nimi on nyt `.laatikko__lautanen`.

---

## Geometria: mitattu, ei valittu

Kannen käytettävä ala on **y 36–76 %** kuvasta (1200 × 800), ja se rajaa
paperin koon: 31 %:n levyinen pala on 37 % korkea, eli kansi on tasan täynnä.
Isompi paperi valuisi etureunan yli.

| | osuus kuvasta | 360 px:n puhelimella |
|---|---|---|
| tehtäväkuva | — | 349 × 233 px |
| alapala kannella | left 27 %, top 37 %, w 31 % | 108 × 86 px |
| lautanen | left 30 %, top 43 %, w 25 % | 87 × 83 px |
| **paperin näkyvä reuna** | 37–43 % | **14 px** |

Kosketuskohteet ovat tässä tehtävässä reilusti yli 36 px:n (kohta 8) — toisin
kuin luukussa 6, jossa 4 + 4 -asettelu rajoittaa ne 22,8 px:iin (ks. raportti
45, se on yhä Markon päätettävänä).

---

## Vartijat

`python3 tyokalut/joulukoe.py` — Osa 2 **OK, 5 866 väitettä** (oli 5 833).
Luukun 7 omat väitteet: ei vieritettävää etsintäkuvaa · ei «En löydä» ·
lautanen jättää revityn reunan näkyviin · lautanen on paperin päällä ·
painallus ei aloita vetoa · ei heilahdusta heti · arvaus saa kuittauksen ·
rivit tyhjät ennen laskemista · napautus paljastaa tasan yhden · ensimmäinen
sanoo «yksi» · kantta ja laskemista mitattiin.

**Kuusi mutaatiota, jokainen huomattiin** (`--vain="luukun 7"`, `"luukussa 7"`):

| mutaatio | mitä se rikkoo |
|---|---|
| vieritys kutsuu toisen tiedoston funktiota | hiljainen heitto (virhekaappari) |
| lautanen peittää paperin revityn reunan | kohta 3 |
| päivät näkyvät ennen laskemista | kohta 5 |
| napautus paljastaa kaikki päivät kerralla | kohta 5 |
| lautanen heilahtaa heti | kohta 6 (10 s) |
| painallus aloittaa vedon | P60 kohta 4 |

Koko ovisarja `--vain=luuku`: **35/35 huomattu.** Ankkurit 82/82.

---

## Mitä EI ole tehty

- **Äänitiedostot** `tehtava-07-1…4.m4a` ja `tehtava-07-luku-1…4.m4a` (Marko).
- Englanninkielinen käännös: `tehtavat-en.json`:n lähde päivitettiin ja
  poistunut avain (`luukut.7.0.puolikas.teksti`) poistettiin; `en`-kentät ovat
  yhä kääntäjän työnä (0/258 käännetty).
