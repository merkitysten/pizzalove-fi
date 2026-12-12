# «Tilaukset» odottaa luukkua (P114)

P114: *«`tilaukset` poistuu luukusta 20 käytöstä, koska samanarvoisuus on jo luukuissa 10
ja 11. Älä poista sen koodia tai dataa.»* Marko 00.16: *«Voidaan korvata, jos sillä saadaan
rikkaampi tehtävävalikoima.»*

**Tehtävä on tallessa kahdessa paikassa:** koodi (`TEHTAVAT.tilaukset`, `tehtavat.js`) on
koskematta, ja sen data on alla sellaisenaan. Yksi liitos `tehtavat.json`:iin palauttaa sen
mihin tahansa luukkuun.

⚠️ Sama vartiointi kuin parilla oli (muistio 68): `joulukoe` kysyy molempiin suuntiin —
**jos jokin luukku ottaa `tilaukset`in käyttöön, kävelijän on myös mitattava se**, ja jos
tehtävä katoaa sekä kalenterista että koodista, se on virhe. Kattavuusväitettä ei siis
poistettu vaan käännettiin; pelkkä poisto olisi ollut hiljainen vaimennin.

```json
{
  "laji": "tilaukset",
  "ohje": "Tee jokaiselle laatikolle sen toivoma pizza.",
  "tavoite": 10,
  "tilaukset": [
    {
      "nimi": "Poksin pizza",
      "tayte": 3,
      "toive": "Poksi toivoo ananasta.",
      "kuittaus": "Poksi sai pizzansa."
    },
    {
      "nimi": "Lootan pizza",
      "tayte": 8,
      "toive": "Loota toivoo herkkusientä.",
      "kuittaus": "Loota sai pizzansa."
    },
    {
      "nimi": "Kannen pizza",
      "tayte": 4,
      "toive": "Kansi toivoo sinihomejuustoa.",
      "kuittaus": "Kansi sai pizzansa."
    }
  ],
  "vastaukset": {
    "arvo": "– ARVO ON OIKEA. TÄYTE EI OLE SE, JOTA PYYDETTIIN, P1-ZZ4 ilmoitti.",
    "tayte": "– Oikea täyte. Arvo ei ole vielä kymmenen, P1-ZZ4 ilmoitti.",
    "valmis": "Kolme laatikkoa sai juuri sen, mitä toivoi."
  },
  "kuittaus": "Teit kolme erilaista pizzaa, joilla on sama arvo.",
  "kuittausApu": "P1-ZZ4 teki pizzat Poksin neuvolla."
}
```
