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
