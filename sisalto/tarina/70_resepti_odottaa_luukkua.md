# «Resepti» odottaa luukkua (P126, 16.12.2026)

P126 teki luukusta 17 «Sammunut robotti» -luukun: lapsi herättää P1-ZZ4:n laittamalla
paristoja rintaluukun lokeroihin (`TEHTAVAT.paristot`). Vanha luukun 17 teksti, eli tehtaan
tarina ja resepti, on P126:n mukaan **säästössä myöhempiin luukkuihin**. Siksi sen tehtävä
`resepti` (revenneen paperikäärön kokoaminen) odottaa nyt paikkaa samalla tavalla kuin
`tilaukset` muistiossa [69](69_tilaukset_odottaa_luukkua.md).

**Tehtävä on tallessa kahdessa paikassa:** koodi (`TEHTAVAT.resepti`, `tehtavat.js`) on
koskematta, ja sen data on alla sellaisenaan. Yksi liitos `tehtavat.json`:iin palauttaa
sen mihin tahansa luukkuun.

⚠️ Kun resepti saa luukun:

1. Liitä alla oleva rivi `tehtavat.json`:iin ja lisää `reseptikuva` takaisin
   kuvajonoon (`tyokalut/kuvajono.txt`), jos kuvaa ei vielä ole.
2. Palauta `joulukoe.py`:n kaksi reseptimutaatiota (ks. kommentti
   «P126: RESEPTI ODOTTAA LUUKKUA» mutaatiolistassa). Ne poistettiin, koska kävelijä ei voi
   mitata tehtävää, jota yksikään luukku ei käytä, jolloin ne olisivat jääneet huomaamatta.
3. `kalenteri.js`:n vartija herää itsestään: `!kalenterissa('resepti') || reseptiMitattu`.

```json
{
  "laji": "resepti",
  "ohje": "Kokoa resepti.",
  "reseptikuva": "door_16_resepti",
  "palat": [
    {
      "nimi": "yläreuna",
      "muoto": "polygon(0% 0%, 62% 0%, 58% 34%, 0% 44%)"
    },
    {
      "nimi": "revitty kulma",
      "muoto": "polygon(62% 0%, 100% 0%, 100% 38%, 58% 34%)"
    },
    {
      "nimi": "vasen alareuna",
      "muoto": "polygon(0% 44%, 58% 34%, 52% 100%, 0% 100%)"
    },
    {
      "nimi": "oikea alareuna",
      "muoto": "polygon(58% 34%, 100% 38%, 100% 100%, 52% 100%)"
    }
  ],
  "sanat": {
    "kaaro": "Revennyt paperikäärö",
    "pala": "Reseptin pala: {N}",
    "paikka": "Paikka käärössä: {N}"
  },
  "vastaukset": {
    "alku": "Pahvi levitti käärön pöydälle.",
    "valitseEnsin": "Valitse ensin pala.",
    "eiIstunut": "Pala ei istunut tähän.",
    "istui": "Pala istui paikalleen.",
    "kaikki": "Käärö on kokonainen."
  },
  "kuittaus": "Tarina jatkuu."
}
```
