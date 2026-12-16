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

## Vanha luukun 17 teksti kasikirjoitus.md:stä (poistettu 16.12.2026)

Marko 16.12.: «Synkkaa ja lisää». Luukku 17 on nyt lukukäsikirjoituksen «Sammunut
robotti» (P126). Lukukäsikirjoituksen omaan säästöön (🗄) on talletettu vielä vanhempi
versio («Pahvi avasi suuren vanhan kirjan…»). Alla oleva teksti oli `kasikirjoitus.md`:ssä
juuri ennen synkkausta, ja se säilytetään sellaisenaan.

```markdown
## 17. joulukuuta – Joulupizzan oikea resepti

Basso luki reseptin ääneen.

### Joulupizzan resepti

*Kuuntele, mitä toinen toivoo.*

*Anna jotakin omastasi.*

*Tehkää yhdessä sellaista, mihin ette yksin pysty.*

*Jakakaa ilo.*

Basso käänsi paperin ympäri.

– Missä paistoaika on?

Ei missään.

– Entä juuston määrä?

Ei missään.

– Edes vähän ananasta?

Ei.

Pahvi naurahti niin, että sen kansi narahti.

– Kaikki lukivat reseptiä joka joulu, mutta kukaan ei enää ymmärtänyt sitä. Jokainen etsi siitä salaista täytettä. Eikä sitä oikeastaan kuulu säilyttää kaapissa.

Poksi hymyili.

– Ehkä tämän reseptin avulla voi valmistaa minkä tahansa toivepizzan.

Pahvi nyökkäsi.

– Jokaisen lempipizza voi olla erilainen. Mutta niiden kaikkien valmistamiseen tarvitaan samaa joulun reseptiä.

Basso mietti kymmentä täytettä.

Jos pizzalle sai valita kaksi erilaista täytettä, kuinka monta erilaista pizzaa niistä voisi syntyä?

[[LAPSEN VUORO: Lapsi tutkii, kuinka monta erilaista kahden täytteen pizzaa kymmenestä täytteestä voi tehdä. Vastausta ei paljasteta tässä luukussa. Tarinan oma vastaus tulee luukun 18 alussa.]]

Mahdollisuuksia oli valtavasti.

Miksi kukaan oli edes yrittänyt löytää vain yhtä oikeaa joulupizzaa?

Basso taitteli reseptin huolellisesti.

– Pahvi, tuletko meidän mukaamme?

– Minäkö?

– Niin. Sinä kuulut tähän tehtaaseen siinä missä me muutkin.

Pahvin kyljessä oleva vanha sydän välähti punaisena.
```
