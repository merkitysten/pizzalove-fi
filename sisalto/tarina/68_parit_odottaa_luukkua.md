# «Parit» odottaa luukkua (P113 kohta 1)

P113 siirsi pari-tehtävän luukkuun 20, mutta **luukussa 20 on jo tehtävä**: `tilaukset`
(kolme tilausta). P113 sanoo: *«Jos luukussa 20 on jo tehtävä, älä siirrä sitä, vaan kerro
koordinaattorille, mitä siellä on.»* — Tässä se on.

Ketju vaati silti sen, että `parit` lähtee luukusta 17 (sinne tuli resepti). **Tehtävä on
tallessa kahdessa paikassa:** koodi (`TEHTAVAT.parit`, `tehtavat.js`) on koskematta, ja
sen data on alla sellaisenaan. Yksi liitos `tehtavat.json`:iin palauttaa sen mihin tahansa
luukkuun.

⚠️ Koodia ei poistettu, koska tehtävä ei ole hylätty vaan odottaa paikkaa. `joulukoe`
vartioi tätä molempiin suuntiin: jos jokin luukku ottaa `parit`in käyttöön, kävelijän on
myös mitattava se — ja jos tehtävä katoaa sekä kalenterista että koodista, se on virhe.

```json
{
  "laji": "parit",
  "ohje": "Kokeile, millaisia kahden täytteen pizzoja saat.",
  "ohjeEnsin": "Valitse kaksi erilaista täytettä.",
  "ohjeToinen": "Valitse toinen täyte.",
  "uusi": "Uusi pari valmis. Kokeile seuraavaa.",
  "jo": "Tämä pari on jo tehty. Kokeile toista.",
  "teko": "Kokeilit erilaisia pareja.",
  "kuittaus": "Kokeilit, millaisia kahden täytteen pizzoja syntyy.",
  "kuittausApu": "Poksi kokeili pareja."
}
```
