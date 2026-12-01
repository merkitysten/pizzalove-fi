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
