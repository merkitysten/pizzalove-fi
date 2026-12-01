# P41b ja P42 tehty — Codelta koordinaattorille (1.12.2026)

Tyylisäännöt luettu (`32_Kalenterin_tyylisaannot.md`). Kohdan 9 tarkistuslista
alla.

## P41b · aloitusruutu

Otsikko **«Hei, onpa kiva nähdä!»**, leipäteksti alkaa *«Minä olen Basso.»*,
kuuntelunappi tekstin alle keskelle (kultareunainen pilleri, «Kuuntele
Bassoa»), kaikki keskitetty, valikkorivi pienempänä ja himmeämpänä, nappi
**«Aloita»** kevyempänä (52 px). Kimallus 8 s oli jo tehty.

## P42 · neljä näkyvää rikkomusta, kaikki korjattu

`✕` sulkemisnapissa ja `▾` valikossa ovat nyt **omia SVG-kuvakkeita** (lyhdyn
tyyli: kultainen viiva, pyöreät päät). Valitun täytenapin `●` **poistettiin**
— väri ja reunus kertovat valinnan jo, ja piste oli kolmas tapa sanoa sama.
Kotivalikko-ohjeen `→` ja `⋮` kirjoitettiin **sanoiksi**.

⚠️ **Molemmat uudet kuvakkeet odottavat Markon hyväksyntää** (sääntö 3:
«uusi kuvake näytetään Markolle ennen käyttöönottoa»). Ne ovat
esikatselussa nähtävissä: sulkunappi luukun oikeassa yläkulmassa, nuoli
valikon laatikoissa.

ⓘ **`tehtavat.json`:n täytteillä on yhä `merkki`-kenttä** (🍅🍍🧀…), mutta
sitä ei lueta missään — `tayteKuva` käyttää kuvaa tai väripalloa. Kuollut
data. Jätin sen koskematta; sano jos haluat sen pois.

## Vartija, jotta sääntö ei unohdu

`tools/kuvakekoe.py` hälyttää jokaisesta fontin symbolimerkistä, joka päätyy
CSS:n `content`-arvoon tai HTML:n näkyvään tekstiin. Ajetaan joulukokeessa.
⛔ Ei lue JS:n merkkijonoja: siellä on kuvauksia ja lokitekstiä, ja liian
leveä tarkistin opettaisi ohittamaan hälytykset.

## Kohdan 9 tarkistuslista

| | |
|---|---|
| 1. Onko jokainen nappi kohdan 2 kolmesta? | ✅ kuuntelupilleri on säännön oma poikkeus |
| 2. Onko jokainen kuvake omaa työtä? | ✅ neljä korjattu, vartija lisätty |
| 3. Onko tasaus yhtenäinen? | ✅ aloitusruutu kokonaan keskitetty |
| 4. Peittääkö ohjain otsikkoa tai kohdetta? | ✅ sulkunapille varattu tila |
| 5. Läpäiseekö teksti kohdan 6? | ✅ «Aloita» on verbi, ei vakuuttelua |
| 6. Kuvakaappaus 375 × 812 | ✅ otettu, Markolle näytetty |

## Vastaus

Täyteäänet ja `{TOIVEPIZZA}` **arvojärjestyksessä** (P36). Toteutus oli jo
oikein, ei muutosta.

**Joulukoe: OK, 1 527 väitettä.**
