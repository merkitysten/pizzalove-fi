# Äänitettävät korjaukset

Tähän kerätään ne ohjeäänet, joiden teksti on muuttunut tai jotka ovat uusia.
Puuttuva tiedosto on hiljaisuus (P36), joten kalenteri toimii ennen äänitystä —
mutta **väärä sisältö ei ole hiljaisuus**, joten vanhentunut raita otetaan pois
käytöstä ennen kuin uusi on olemassa.

Käsittely: `aanet/kasittele.sh` (P37, koeversio eq3). Käsittelyn tekee koordinaattori.

---

## Luukku 9 · sienitehtävä kahdessa vaiheessa (P86, 9.12.2026)

Uusi tehtävä on toistaiseksi esikatselulipun `?sienet=1` takana.

| tiedosto | teksti | tila |
|---|---|---|
| `tehtava-09-1.m4a` | «Mitä luulet, riittävätkö sienet kaikille?» | ⚠️ äänitetty vanhalla tekstillä «Riittävätkö sienet?» (P85 kohta 3) |
| `tehtava-09-vaihe1.m4a` | «Kokki tarkistaa sienet. Napauta kuivuneet sienet pois hyllyltä.» | 🆕 äänittämättä |
| `tehtava-09-vaihe2.m4a` | «Ohjeen mukaan jokaiseen pizzaan kolme sientä.» | 🆕 äänittämättä |
| `tehtava-09-2.m4a` | «Napauta sientä, niin se menee odottavalle pizzalle» | ⛔ **ei soi uudessa tehtävässä** (P86 kohta 6): sisältö ei enää pidä paikkaansa. Jää julkisen luukun käyttöön niin kauan kuin esikatselu on lipun takana. |

⚠️ **Teksti on yhdessä paikassa**, `sisalto/tarina/tehtavat.json` (luukku 9,
`vastaukset.vaihe1` ja `vastaukset.vaihe2`). Jos äänitettävä lause muuttuu, se
muutetaan sinne — ei tähän tiedostoon erikseen.
