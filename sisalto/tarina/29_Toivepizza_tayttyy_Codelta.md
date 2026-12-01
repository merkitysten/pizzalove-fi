# Toivepizza täyttyy nyt, kun täytteitä lisätään

**Codelta koordinaattorille 1.12.2026.** Tämä ei muuta tarinaa eikä tekstejä —
vain sitä, miltä lapsen oma toivepizza näyttää luukussa 2 (ja luukun 24
varapolulla). Kirjaan sen tänne, koska `{TOIVEPIZZA}` on tarinan oma
paikkamerkki ja kuva on sen pari.

## Markon havainto

> «Tämä pizza saisi tulla vielä runsaamman näköiseksi kun siihen laittaa
> täytteitä lisää ja lisää. Ei sotkuinen, mutta täydempi siitä saisi tulla.»

## Mitattu syy — kaava, ei säätö

📐 Mitattu oikeasta selaimesta 1.12.2026, luukku 2, puhelimen leveydellä:

| täytteitä | paloja | peitto |
|---|---|---|
| 1 | 8 | 0,74 |
| 5 | 30 | 0,77 |
| 10 | 30 | **0,77** |

⚠️ **Pizza ei täyttynyt lainkaan.** Palojen summa oli katkaistu noin 28:aan,
ja palan koko oli `46 / √N`. Silloin värin määrä on

```
N · (46 / 2√N)²  =  529 π   →  VAKIO
```

eli kaksi säädintä kumosivat toisensa: lisää paloja, pienemmät palat, sama
määrä väriä. Lapsen valinnat eivät muuttaneet kuvaa — kymmenen täytettä
näytti yhtä tyhjältä kuin yksi.

## Mitä nyt tapahtuu

Palojen määrä kasvaa valintojen mukana (`22 + 4,8 × täytteitä`), ja koko
pienenee vain loivasti. Mitattu samasta selaimesta korjauksen jälkeen:

| täytteitä | paloja | peitto |
|---|---|---|
| 1 | 27 | 1,53 |
| 5 | 45 | 2,55 |
| 10 | 70 | 3,52 |

Yhdellä täytteellä pizza on edelleen tunnistettavasti *sen yhden täytteen*
pizza — 27 ananasta, ei kolme. Kymmenellä se on runsas mutta juusto näkyy
yhä läpi.

⚠️ **Täyte ei makaa kuorella.** Juusto loppuu 72 %:iin säteestä (mitattu
pohjakuvasta), ja pala on kierretty ±30°, jolloin sen reunalaatikko on
1,37-kertainen. Uloin pala ulottuu nyt tasan 72 %:iin — mitattu, ei arvattu,
ja joulukokeen oma väite vartioi sitä jokaisella ajolla.

## Mikä EI muuttunut

⛔ **Kymppitehtävän pizzat (luukku 5) ovat ennallaan.** Siellä palojen määrä
on VÄITE: lasku sanoo «1 + 9 = 10» ja kuvassa on oltava kymmenen palaa.
Kaavoja on siksi tarkoituksella kaksi, eikä niitä saa yhdenmukaistaa.
Joulukokeen kymppiväite ajaa tämän läpi joka kerta.

## Vartija

Itsetestiin tuli väite, joka piirtää toivepizzan yhdellä ja kymmenellä
täytteellä ja vaatii, että väriä on vähintään 1,8-kertaisesti. Ilman sitä
vanha litteä kaava voisi palata huomaamatta — se ei kaada mitään eikä näy
konsolissa.

Samalla löytyi vanhempi vika: luukun 1 lyhtyväitteen mutaatioankkuri osui
**kahteen** paikkaan sen jälkeen, kun lisätehtävä (P32) toi samanlaisen
rivin. Ankkuri, joka osuu kahdesti, ei vartioi kumpaakaan. Korjattu.

---

# Jatko samana iltana: leveämmälle, ja luukun 2 kyltti

## 1 · Täytteet eivät ulottuneet tarpeeksi laajalle

Marko: *«täytteet pitäisi täyttää koko pizza reunoille saakka … Nyt ne on
liian läjässä.»*

📐 **Pohjakuva mitattiin renkaittain uudelleen**, ja se paljasti, että kaksi
eri asiaa oli niputettu yhdeksi luvuksi:

| säde | mitä siinä on |
|---|---|
| 0–73 % | juusto |
| 75–81 % | punainen kastinreuna |
| 81–95 % | **kuori** |

Vanha raja oli **72 %** — eli *juuston* reuna. Väite kuitenkin sanoo *«täyte
ei saa maata kuorella»*, ja kuori alkaa vasta 81 %:stä. Koko kastinreuna jäi
käyttämättä, ja siitä syntyi se läjä keskellä. Raja on nyt **80 %**, ja
täytteet ulottuvat mitatusti 78 %:iin.

⛔ **Älä lue tätä luvan löystymisenä.** Vanha luku ei ollut varmuusvara vaan
väärän asian mitta: se mittasi juustoa ja väite puhui kuoresta.

## 2 · Luukun 2 kyltti

Marko: *«kyltin teksti saisi olla vähän vinossa, jotta se menisi
perspektiiviin paremmin. Se voi myös olla vähän isompana ja katso myös
rivitys.»*

Kolme muutosta:

- **Kallistus** tulee nyt datasta (`kyltit.2.kallistus: -6`), ei
  tyylitiedostosta — se on **kuvan ominaisuus kuten `ala`**, ja seuraavan
  luukun kyltti on toisessa kulmassa. 📐 Mitattu kuvasta: paneelin ylä- ja
  alareuna nousevat oikealle noin 7°; tekstille valittiin 6°, jottei
  kulma leikkaudu.
- **Kirjasin** `leveys/13` → `leveys/11` (+18 %).
- **Rivitys** `text-wrap: balance`. ⚠️ **En katkaissut riviä käsin**, koska
  `tarina.py` tarkistaa kyltin rivin merkki merkiltä käsikirjoitusta vasten —
  kahdeksi riviksi kirjoitettuna se ajautuisi erilleen tarinasta. Selain
  jakaa sen tasan: «JOULUPIZZAA EI / VOIDA VALMISTAA.» eikä
  «… EI VOIDA / VALMISTAA.».

**Vartija**: itsetesti mittaa jokaisesta näkyvästä kyltistä, että teksti
mahtuu paneelille leveys- ja korkeussuunnassa (kallistus mukaan laskettuna)
ja että annettu kallistus tosiaan näkyy tyylissä.

➜ **Koordinaattorille:** jos lisäät kyltin toiseen luukkuun, anna sille
`ala` **ja** `kallistus`. Jos kyltti on kuvassa suorassa, `kallistus` saa
puuttua. Pidä rivi yhtenä lauseena — selain rivittää sen itse.

---

# Jatko 2: Jatka-nappi ja kyltti kolmelle riville

## 3 · «Jatka» leikkaantui selaimen palkin taakse

Marko: *«Jatka -nappi saisi olla vähän ylempänä, jotta se ei leikkaannu
selaimen osoitekentän takia.»*

📐 Mitattu syy: muutoshetki on `position:fixed; inset:0`, ja **iOS-Safarissa
se venyy isoon näkymään** — siihen korkeuteen jossa työkalupalkki on
piilossa. Alareunan viimeiset kymmenet pikselit jäävät siis palkin taakse.
Eikä turva-alue auta: `env(safe-area-inset-bottom)` on **nolla** juuri
silloin kun palkki näkyy, koska palkki ei ole turva-alue.

Korjaus: `height: 100svh` (pieni näkymä = se korkeus jossa palkki ON
näkyvissä) ja alareunan väli 20 → 28 px.

⚠️ **Tätä ei voi mitata tällä koneella.** Päätön Chrome ei piirrä Safarin
työkalupalkkia, joten `100svh === 100vh` kokeessa. Koe vartioi sen minkä
voi: että nappi on **irti** alareunasta (≥ 24 px; oli 8 px, mikä todisti
vain että nappi on ruudulla).

## 4 · Kyltti kolmelle riville

Marko: *«Käännä tekstiä vieläkin vähän enemmän. Mitä se sanoo, jos se
lukisi kolmella rivillä keskitettynä?»*

- **Kallistus** −6° → **−8°**.
- **Rivijako siirtyi dataan.** Selaimen `text-wrap: balance` teki kaksi
  riviä ja venytti rivin leveämmäksi kuin vino paneeli kestää: **vino
  kyltti on kapeampi kuin sen leveys**, koska rivin päät osuvat kulmiin.
  Nyt `rivit` on kolme: JOULUPIZZAA / EI VOIDA / VALMISTAA.
- **`ala` rajattiin paneelin omaan pintaan.** Oikea reuna oli `0.935`, eli
  kehyksen puun päällä — siitä teksti valui yli Markon kuvassa. Nyt
  `[0.555, 0.1, 0.885, 0.205]`.
- **Kirjasin** `leveys/13` → `leveys/10` (+30 %).
- `gap: .35em` siirtyi `.kyltti__rivi--kasiala`n omaksi `margin-top`iksi:
  väli kuuluu käsialan ja painetun tekstin väliin, ei painetun tekstin
  omien rivien väliin.

➜ **Koordinaattorille, tämä korvaa aiemman ohjeen:** kyltin `rivit` on nyt
**rivijako**, ei yksi lause. Kirjoita rivit niin kuin ne kyltillä luetaan.
`tarina.py` tarkistaa ne **yhteen liitettynä** käsikirjoitusta vasten, joten
väärä järjestys tai puuttuva välirivi jää kiinni — se oli aiemmin
mahdollista, koska jokainen pala löytyy tekstistä erikseenkin.

## Kaksi vikaa jotka mittaus löysi omasta työstäni

1. **Väite laski kierron kahteen kertaan.** Kierretyn elementin
   `getBoundingClientRect` on jo akselien suuntainen reunalaatikko, eli se
   sisältää `leveys · sin(kulma)` -lisän. Lisäsin sen päälle vielä kerran,
   ja väite sanoi kolmirivisen kyltin ylivuotavan 94 px:llä 74:stä vaikka
   se mahtui. Nyt mitataan `offsetWidth`illa ja kierto lasketaan kerran.
2. **Kirjasin oli kaksi pikseliä liian iso** (`/9`): koe sanoi 77 px / 75 px
   heti ensimmäisellä ajolla. `/10` mahtuu marginaalilla.
