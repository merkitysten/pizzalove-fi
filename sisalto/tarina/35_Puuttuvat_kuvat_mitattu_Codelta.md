# Mitkä kuvat oikeasti puuttuvat tehtävistä

**Codelta kalenterin koordinaattorille 2.12.2026.** Pyyntö oli lyhyt lista
*vain niistä kuvista, jotka oikeasti puuttuvat tehtävistä*. Tämä korvaa
tilausten laajuuden tiedostossa `21_Kuvatilaukset_9-24_Codelta.md`;
tilausten **sisältö ja geometriset ehdot** siellä pätevät yhä.

---

## 0. Miksi lista lyhenee: tyylisääntö 7b sallii rajaamisen

7b sanoo: *«tai rajataan valmiista kuvituksesta»*. Kuvitukset on piirretty
käsikirjoituksen mukaan, joten osa tehtävien esineistä **on jo niissä**.
Siksi mittasin jokaisen luukun kuvituksen esine kerrallaan sen sijaan, että
olisin tilannut uudestaan sen, mitä on jo olemassa.

⚠️ **Mittaustapa ja sen raja.** Esineet on mitattu pikseleinä
900 × 1350 -kuvista. Ratkaiseva luku on **lähteen leveys vs. näyttökoko**:
pieni esine (sieni, venttiili, lukko) näytetään puhelimella noin 48–64 px
leveänä, iso (laatikko, lautanen, arkki, kartta) noin 160–340 px. Jos lähde
on suurempi, rajaus on pienennystä ja tarkka. Jos pienempi, rajausta
venytetään ja se näkyy pehmeänä muun kuvituksen rinnalla.

⛔ **Tämä mittaus ei kata luukkuja 20–24: niillä ei ole omaa vaihekuvaa**
(`tarina.py`: *«ilman omaa kuvaa: 20, 21, 22, 23, 24»*), joten niissä ei ole
mitään mistä rajata. Vaihekuvat 20–24 ovat yhä tilauksista suurin työ.

---

## 1. Luukut, jotka EIVÄT tarvitse yhtään uutta kuvaa

Nämä rakennan ilman tilauksia. Järjestys on luukkujärjestys.

| luukku | tehtävä | millä se tehdään |
|---|---|---|
| **10** ✅ | sama arvo ei ole sama pizza | täytekuvat + pizzapohja — **tehty 2.12.** |
| **13** | kahden reitin vertailu | kartta on jo `luukku-13.webp`:ssä (x 385–660, y 690–1015, **260 × 310 px**, näyttökoko ~340 px) |
| **17** | montako erilaista paria | täytekuvat + pizzapohja |
| **20** | kolme kymppiä, kolme toivetta | täytekuvat + pizzapohja |
| **24** | montako puuttuu, ja ihme | valintanapit + ennuste, ei esineitä |

ⓘ **Luukku 13: dialla on yksi ehto.** Kartassa on punainen ja sininen reitti
katkoviivoina, ja ne **päättyvät samaan holviin** — juuri niin kuin tarina
sanoo. Mutta katkoviivat ovat koristeita: niissä ei ole 3 + 4 + 5 eikä 6 + 3
laskettavaa ruutua. Teen luukusta siis **vertailun ja valinnan** (luukun 3
koneisto) enkä ruutujen laskemista. Käsikirjoitus sanoo *«vertaa reittejä ja
valitsee»*, joten tämä riittää — ruutujen laskeminen vaatisi uuden kartan.

---

## 2. Mitä tilataan — ja vain tämä

### 🔴 Ensin: vaihekuvat 20–24 (5 kpl)

Ennallaan tilauksesta `21_`, luku 9. Nämä eivät ole tehtävän esineitä vaan
koko luukun kuva, ja ilman niitä viisi luukkua näyttää rajausta
pizzatehtaan yleiskuvasta.

### Luukku 9 · kaksi kuvaa viiden sijasta

📐 Mitattu `luukku-09.webp`:stä: hyllyssä on **15 tuoretta sientä** (leveys
~58 px) ja alimmalla hyllyllä **5 kuivunutta** (~50 px), ja ero on muodossa
eikä sävyssä — tuore on sileä kupu, kuivunut ryppyinen ja aaltoreunainen.
Tilauksen ehto 1 täyttyy siis jo kuvituksessa.

| tiedosto | koko | mitä | miksi silti tilaus |
|---|---|---|---|
| `sieni-kuivunut.png` | 256² | kutistunut herkkusieni, ryppyinen lakki | rajaus on 50 px ja näyttökoko 48 px, eli 1 : 1 — se näkyisi karkeana tuoreen sienen (`tayte-08.webp`, 180 px) vieressä |
| `sieni-murut.png` | 256² | kasa muruja | kuvassa on hyllyllä pieniä murupalleroita, mutta ne ovat **15–20 px** eli kolmasosa tarvittavasta |

⛔ **Ei tilausta:** `sieni-tuore.png` on jo olemassa nimellä `tayte-08.webp`
(180 px, terävä). ⛔ **Eikä pizzalaatikoita:** kuvituksen viisi laatikkoa
ovat **hahmoja** — niillä on kasvot, kädet ja jalat, ja kukin **pitelee
tyhjää pizzapohjaa**. Teen tehtävän sen mukaan: lapsi antaa sienet
pizzapohjille, joita laatikot pitelevät, eikä laatikon sisään. Pohja on jo
`pizzapohja-tyhja.webp`. Se on sama ele ja vähemmän kuvia.

### Luukku 11 · vaaka — tilaa kolmena osana, mutta nyt mitatulla geometrialla

Vaaka **on** kuvituksessa ja isot osat riittäisivät tarkkuudeltaan (palkki
520 px, vadit 231 ja 273 px, jalusta 190 px). Rajaaminen kaatuu silti
yhteen asiaan: **palkin takana on puolikas pizza asteikkona ja punainen
viisari, ja ne koskettavat palkkia samalla kultasävyllä.** Palkin
irrottaminen vaatisi maskausta, ei rajausta — ja juuri palkki on se osa,
jonka koodi kallistaa.

Tilaus siis ennallaan (`21_`, luku 2), mutta kolme lukua kuvituksesta
mukaan, jotta uusi vaaka istuu samaan maailmaan:

- **kiertopiste** on sydänmedaljongin keskellä, `luukku-11.webp` (462, 590);
  pylvään kärki osuu sen alareunaan (462, 635), medaljongin halkaisija 90 px
- **vadin leveys** suhteessa palkkiin: vati 231 px, palkki 520 px
- palkki on kuvassa kallellaan noin **25°** — eli ääriasento on olemassa ja
  koodin kallistuksen kannattaa pysyä sen sisällä

### Luukku 12 · venttiilit — tilauksen ehto on korjattava

🔴 **Kuvituksessa on 12 venttiiliä, eikä yhdessäkään ole käännettävää
vipukahvaa.** Ne ovat 8-puolaisia **käsipyöriä**, joilla ei ole
«pystyssä / vaakaan» -asentoa. Tilaus `21_` luku 3 pyytää kahvan asentoa
erottimeksi, ja se ei vastaa sitä mitä on piirretty.

Kuvassa on silti kaksi tilaa — **eri akselilla**: 4 kultaista hehkuvaa
(sula) ja 8 hopeansinistä huurteista (jäätynyt).

→ **Suositukseni: tilataan kaksi tilaa jäätymisestä, ei kahvasta.**
`venttiili-jaassa.png` ja `venttiili-sula.png`, 256². Se on sama ero jonka
kuvitus jo tekee, ja se on luettavissa pienenä paremmin kuin kahvan kulma.
Pyörä on lähteessä 66 px eli näyttökoko 48–64 px osuisi, mutta kaksi tilaa
tarvitaan joka tapauksessa uutena.

### Luukku 14 · viisi valokuvaa — ja pahvinkulma puuttuu kokonaan

📐 Kuvituksessa **on viisi sepianväristä valokuvaa** (102–133 px), mutta
näyttökoko on 160–340 px, joten rajaus olisi 1,2–1,6-kertainen venytys.
🔴 Ja ratkaiseva löydös: **pientä vinoa pahvinkulmaa ei ole yhdessäkään
kuvassa** — ei pöydällä, seinällä, hyllyllä eikä oikean laidan
työkalulaatikossa.

→ Tilaus `21_` luku 4 jää voimaan sellaisenaan, **pahvinkulmien
koordinaatit mukaan lukien**. Tämä on listan ainoa kohta, jossa kuvitus ei
auta lainkaan.

### Luukku 15 · lautanen — pizza ei tarvitse tilausta

📐 Kuvituksessa on **kolme pizzaa, jokainen valmiiksi neljään palaan
leikattuna** (133–139 px) — eli juuri se mitä tilaus `21_` luku 5 pyysi.
🔴 Mutta **lautasia ei ole yhtään**: pizzat ovat suoraan puupöydällä.

| tiedosto | koko | mitä |
|---|---|---|
| `lautanen.png` | 512² | tyhjä lautanen ylhäältä, vaalea |

⛔ `luukku-15-pizza.png` ei ole kiireellinen: kuvituksen pizza on 139 px ja
näyttökoko 160 px, eli venytys on **1,15×**. Se on rajalla. Tilatkaa se, jos
muu ehtii; ilman sitä käytän rajausta ja kerron, jos se näyttää pehmeältä.

### Luukku 16 · reseptiarkki — tilausta ei tarvita

📐 Kuvituksessa on **seitsemän revennyttä arkinpalaa** (170–252 px,
näyttökoko 160–340) ja yksi sinetöity käärö. Reunat ovat repäisyjälkisiä, ja
**tekstiä ei ole yhdessäkään** — vain kiehkuroita, sydämiä, pizzarattaita,
uuni ja lehväoksa. Tilaus `21_` luku 6 pyysi tasan tätä.

⛔ **Ei tilausta.** ⚠️ Yhdellä ehdolla: palaset ovat **eri** arkeista eivätkä
yhden arkin paloja, joten repeämät eivät osu toisiinsa. Teen palapelin siis
kuvion jatkuvuuden varaan (sama ratkaisu kuin tilauksessa luvattiin) enkä
reunan muodon varaan. Jos haluatte aidot repeämät, se on uusi tilaus:
**yksi** kokonainen arkki, jonka koodi repii.

### Luukku 18 · lukot

📐 Kuvituksessa on **11 säkkiä ja 7 riippulukkoa**, ja neljä säkkiä on auki
ilman lukkoa. 🔴 Kaksi asiaa:

1. **Auki olevaa lukkoa ei ole** — kaikkien seitsemän kaari on kiinni ja
   pujotettu köyden läpi, myös niiden kahden kohdalla joissa apina pitelee
   avainta vieressä.
2. **Lukko on 35–42 px leveä** ja näyttökoko 48–64 px, eli venytys
   1,14–1,83×. Tämä on mittauksen heikoin löydös: jo yhdeksänkertaisessa
   rajauksessa lukko on pehmeä ja pakkausartefaktinen.

| tiedosto | koko | mitä |
|---|---|---|
| `lukko-kiinni.png` | 256² | kultainen riippulukko, kaari kiinni köyden läpi |
| `lukko-auki.png` | 256² | sama lukko, **kaari auennut** |

ⓘ Säkkiä ei tarvitse tilata: ylähyllyn säkit ovat 148–152 px ja
jauhosäkki 185 px, eli rajaus riittää.

### Luukku 19 · sydänpohja

🔴 **Sydämenmuotoista pizzapohjaa ei ole missään kuvituksessa.**
`luukku-19.webp`:n pohja on **pyöreä** (225 px), ja ainoa sydämenmuotoinen
pizzamainen esine koko aineistossa on luukun 11 sydänjuusto (82 px), joka ei
ole pohja.

→ Tilaus `21_` luku 7 jää voimaan: `pizzapohja-sydan.png` ja
`pizzapohja-sydan-tyhja.png`, 640², keskitettynä samaan neliöön kuin
nykyiset pohjat.

### Luukku 21 · reen hyllyt

⛔ **Ei mitattavissa:** `luukku-21.webp`:ää ei ole olemassa, joten rekeä ja
hyllyjä ei voi rajata mistään. Tilaus `21_` luku 8 jää voimaan, ja se
kannattaa tehdä **samalla kun luukun 21 vaihekuva** — muuten reki piirretään
kahdesti eri tyyliin.

---

## 3. Yhteenveto: 12 kuvaa, ei 25

| kiire | mitä | kpl |
|---|---|---|
| 🔴 heti | vaihekuvat 20–24 | 5 |
| 🟡 ennen 9.12. | `sieni-kuivunut`, `sieni-murut` | 2 |
| 🟡 ennen 11.12. | vaaka kolmena osana + `vaaka-ilo` | 4 |
| 🟡 ennen 12.12. | `venttiili-jaassa`, `venttiili-sula` | 2 |
| ⚪ ennen 14.12. | viisi valokuvaa + pahvinkulman koordinaatit | 5 |
| ⚪ ennen 15.12. | `lautanen` (ja `luukku-15-pizza` jos ehtii) | 1–2 |
| ⚪ ennen 18.12. | `lukko-kiinni`, `lukko-auki` | 2 |
| ⚪ ennen 19.12. | sydänpohja, kaksi tilaa | 2 |
| ⚪ ennen 21.12. | `luukku-21-hylly`, `luukku-21-paketti` | 2 |

**Pois listalta mittauksen perusteella:** `sieni-tuore` (on `tayte-08`) ·
`pizzalaatikko-auki` ja `-kiinni` (laatikot ovat hahmoja, jotka pitelevät
pohjaa) · `luukku-16-resepti` (seitsemän revennyttä palaa on jo piirretty).
Se on **viisi kuvaa vähemmän**, ja kaksi tilausta (venttiili, luukku 9)
muuttui sellaiseksi, joka vastaa piirrettyä kuvitusta.

---

## 4. Kaksi asiaa, joita en saa päättää puolestanne

1. **Venttiilin kaksi tilaa:** kahvan asento vai jäätyminen? Suositukseni on
   jäätyminen, koska kuvitus tekee jo sen eron — mutta se muuttaa luukun
   elettä: lapsi *sulattaa* venttiilejä eikä *avaa* niitä. Käsikirjoitus
   sanoo *«Lapsi avaa venttiilejä»*, joten tämä on tekstikysymys.
2. **Luukku 16:n repeämät:** kuvion jatkuvuus (nykyiset seitsemän palaa,
   ei tilausta) vai aidot repeämät (yksi uusi arkki)? Jälkimmäinen on
   kauniimpi ja kalliimpi.
