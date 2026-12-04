# P64 tehty — luukun 7 tehtävä uusiksi (Code 4.12.2026)

Lapsi arvaa, etsii lautasen alta paperin puolikkaan, liittää palat ja vastaa
lopuksi luvulla siihen, montako päivää puuttui. Vieritettävä valokuvahaku,
«En löydä» ja yhdistelmäohje on poistettu.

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
| 4 | vaihe 3: «Liitä paperin palat yhteen», palat liittyvät | ✅ P53:n `paperiLiukuu` ja repeämäväite ennallaan |
| 5 | **vaihe 4, luku ja lukumäärä yhteen**: ei laskuvaihetta, mutta lapsi vastaa luvulla | ✅ torstai–sunnuntai heti liitoksessa, sitten ohje «Montako päivää puuttui?» + valinnat 1–7, kuittaus «Puuttui neljä päivää. Sinä arvasit N.» |
| 6 | pois: paperilaatikko, «En löydä», yhdistelmäohje; Ohita jää | ✅ mitattu väitteillä |
| 7 | ääni `tehtava-07-1…4` | ✅ reitti rakennettu neljälle ohjeelle, **tiedostot puuttuvat** — puuttuva ääni on hiljaisuus |
| 8 | 360 px: kaikki yhdessä ruudussa, veto ei vieritä | ✅ yläpala + laatikko **403 px** (ruutu 812) |

**Kohdan 6 yhdistelmäohje:** tehtävän staattinen `ohje` oli *«Valitse, montako
päivää puuttuu, ja etsi sitten paperin toinen puolikas.»* — se on tasan se
yhdistelmäohje jonka kohta 6 poistaa, ja se **näkyi lihavoituna vaiheohjeen
yläpuolella**, eli ruudulla oli kaksi ohjetta yhtä aikaa. Se on nyt toteava
lause (*«Basson taskusta löytyi puolikas lappu.»*), ja ohjeet tulevat
vaiheittain yhdestä paikasta.

---

## ⚠️ Ohje muuttui kesken työn — ja se oli minun katveeni

Rakensin ensin P64:n **erillisen laskuvaiheen**: rivit tyhjinä ja «Laske
seuraava päivä» -nappi, joka paljasti yhden päivän kerrallaan ja sanoi
*yksi · kaksi · kolme · neljä*. Se oli ohjeen mukainen — mutta Marko oli
poistanut sen committeissa `db217d6` ja `d5612b4` samana päivänä:

- **kohta 5:** ei erillistä laskuvaihetta (*«turha»*); päivät näkyvät kun
  palat liittyvät, kuten P53:ssa.
- **kohta 4:** ohje on «Liitä paperin palat yhteen» — *«yläpala» ei ole
  lapsen sana*.
- **kohta 7:** äänet `tehtava-07-1…3`, ei `-luku-`-tiedostoja.

Olin lukenut ohjeen ennen niitä committeja enkä tarkistanut sitä uudelleen.
Mitään ei kumoutunut — en koskenut niihin tiedostoihin, ja Markon muutokset
ovat ennallaan — mutta rakensin tunnin verran poistettua vaihetta.
📐 **Opetus: lue työmääräys uudelleen juuri ennen kuin committoit**, kun työ
kestää yli hetken. Laskuvaihe on nyt purettu, ja sen kaksi mutaatiota
vaihdettiin uuden säännön vartijoihin.

**Ja ohje muuttui vielä toisen kerran** (`81b4b35`, klo 14.16): kohta 5 on nyt
*«luku ja lukumäärä yhteen»* — ei laskuvaihetta, **mutta lapsi vastaa
luvulla**. Palojen liityttyä sama valintarivi tulee takaisin, ohje on
«Montako päivää puuttui?» ja kuittaus «Puuttui neljä päivää. Sinä arvasit N.»
Alun arvaus on päättelyä, tämä vastaus yhdistää näkyvän joukon lukuun — sama
rakenne kuin luukussa 6. Äänet ovat siksi `tehtava-07-1…4`, eivät `1…3`.
📐 Tämä on sama katve toistamiseen saman päivän aikana, eli opetus yllä ei
riitä muistisääntönä: **tarkistin ohjeen vasta kun koe oli jo vihreä.**

---

## 🔴 Neljä omaa virhettä, ja kolme niistä oli vihreitä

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

### 1b. Kävelijä painoi «Ohita tehtävä» — ja tarinaan kirjattiin, ettei lapsi tehnyt sitä

Kun palat liittyvät, laatikko katoaa 0,5 s:ssa ja kuittaus tulee 1,6 s:n
kohdalla. Siinä välissä haarani ehto oli epätosi, ketju valui loppuun ja
ainoa käytettävissä oleva nappi oli **«Ohita tehtävä»**. Kävelijä painoi sitä.
Tehtävä oli tehty, mutta vuoroon kirjattiin `kuittausApu` — *«Poksi löysi
paperin toisen puolikkaan»* — eli **tarina sanoi, ettei lapsi tehnyt sitä
itse**, ja koe oli vihreä.

⚠️ Tämä ei ole vain luukun 7 asia: **kävelijä ohittaa minkä tahansa tehtävän,
joka pysähtyy hetkeksi.** Korjasin sen luukkukohtaisesti (haara pitää luukun,
kunnes vuoro on `--tehty`), koska kävely käyttää ohitusta tarkoituksella
jossain muualla (mutaatio «ohitus ei kysy varmistusta» vartioi sitä). Yleinen
kielto olisi voinut rikkoa sen. **Jätän tämän Markon tiedoksi: sama katve voi
olla muissakin luukuissa.**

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

`python3 tyokalut/joulukoe.py` — Osa 2 **OK, 5 869 väitettä** (oli 5 833).
Luukun 7 omat väitteet: ei vieritettävää etsintäkuvaa · ei «En löydä» ·
lautanen jättää revityn reunan näkyviin · lautanen on paperin päällä ·
painallus ei aloita vetoa · ei heilahdusta heti · arvaus saa kuittauksen ·
palojen liittyessä näkyy neljä päivää · ei erillistä laskuvaihetta ·
loppukysymys näkyy seitsemällä valinnalla · kuittaus kertoo sekä puuttuneet
että arvauksen · kantta, liitosta ja loppukysymystä mitattiin.

**Seitsemän mutaatiota, jokainen huomattiin** (`--vain="luukun 7"`,
`"luukussa 7"`):

| mutaatio | mitä se rikkoo |
|---|---|
| vieritys kutsuu toisen tiedoston funktiota | hiljainen heitto (virhekaappari) |
| lautanen peittää paperin revityn reunan | kohta 3 |
| palat liittyvät ilman päiviä | kohta 5 |
| loppukysymys jää esittämättä | kohta 5 (vaihe 4) |
| kuittaus ei kerro arvausta | kohta 5 |
| lautanen heilahtaa heti | kohta 6 (10 s) |
| painallus aloittaa vedon | P60 kohta 4 |

Koko ovisarja `--vain=luuku`: **36/36 huomattu.** Ankkurit 83/83.

### Sivuhuomio: paluuarvo 1 tarkoitti kahta eri asiaa

`joulukoe.py`:n Osa 1 luki `tarina.py --vertaa`:n **paluuarvoa** ja raportoi
siitä *«tarina.js ja kasikirjoitus ovat eri mieltä»*. Mutta `--vertaa` palauttaa
1 myös **puuttuvista kuvista**, joten P47:n yhdeksän tilaamatonta kuvaa
näkyivät väärällä syyllä — samalla kun vertailu sanoi rivillään itse `OK`.
Nyt Osa 1 lukee **tuomiorivin**, ja kuvapuute on oma vikansa
(*«kasikirjoituksen kuvia puuttuu (8, P47-tilausjono)»*). Todennettu kloonissa
molempiin suuntiin: aito ajautuma laukeaa, ja kuvapuute ei vaikene.

---

## Mitä EI ole tehty

- **Äänitiedostot** `tehtava-07-1…4.m4a` (Marko). Neljäs on vaiheen 4 ohje
  «Montako päivää puuttui?».
- Englanninkielinen käännös: `tehtavat-en.json`:n lähde päivitettiin ja
  poistunut avain (`luukut.7.0.puolikas.teksti`) poistettiin; `en`-kentät ovat
  yhä kääntäjän työnä (0/258 käännetty).
