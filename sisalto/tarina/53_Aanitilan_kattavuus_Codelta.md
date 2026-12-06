# Äänitilan asettelu mitattiin yhdestä luukusta — nyt kahdesta, ja raja on mitattu

Code 6.12.2026. **Ei P-kohta:** P-listalla ei ole avointa Code-kohtaa (P66 ja P68 tehty,
P67 ja P69 koordinaattorin, P53 ja P64 kuitattu, P44:n avoin kohta vaatii kuvan).
Tämä jatkaa siitä mihin P68 osoitti.

## 1 · Löydös: P68 oli äänitilan vika, ja äänitilaa mitattiin yhdestä luukusta

📐 **Mitattu:** kävelyn väite *«kuuntelutilassa tehtävä jää ruudun alapuolelle»* oli ehdon
`paiva === 2` takana ja yhden lipun (`kuunteluMitattu`) varassa. Äänitys on luukuilla
**1–7** (32 tiedostoa), joten mitattavia oli kuusi ja mitattiin **yksi**.

Ja kokoava väite sanoi *«kuuntelutilan tehtävänäkymää ei mitattu kertaakaan»* — joka on
**tosi myös silloin kun mittaus kattaa yhden luukun kuudesta**. Sama kuvio kuin nollan
viidessä merkityksessä: väite vastasi *onko* eikä *montako*.

Tämä on juuri se tila, jossa P68 näkyi: teksti on piilossa, ja kun kertoja vaikenee,
tehtävän on oltava ruudulla.

## 2 · 🔴 Kattavuuden kasvattaminen maksoi — ja hinta näkyi vain mutaatiossa

Laajensin mittauksen kuuteen luukkuun. `joulukoe` oli **vihreä** (7227 väitettä,
+32), eikä yksikään väite kaatunut. Mutaatiosarja kertoi toisin:

```
🔴 MUTAATIO EI HUOMATTU: luukun 6 tomaatti menee siniseen keltaisen vuorolla
🔴 MUTAATIO EI HUOMATTU: luukun 6 vaara vuoro moittii lasta
```

**Kaksi jo olemassa olevaa vartijaa lakkasi laukeamasta.** Ne eivät kaatuneet vaan jäivät
**ajamatta**: äänikytkimen napautus, 800 ms:n odotus ja saman askeleen uudelleenajo
vievät myöhempien luukkujen vedot eri tilaan, ja luukun 6 tomaattivedot osuivat
siirtyneeseen asetteluun.

Kokeilin ensin `tila.teksti`n palautusta (äänikytkin asettaa sen sivutuotteena eikä
takaisinkytkentä palauta sitä). **Ei auttanut.** Sitten rajasin luukun 6 pois — **ei
auttanut sekään**, eli syy ei ollut luukun 6 oma mittaus vaan **luukkujen 3–5
mittaaminen**.

> **Uusi mittaus voi tehdä vanhasta mittauksesta tyhjän, eikä tuomio kerro siitä.**
> Kattavuuden kasvattaminen ei ole ilmaista, ja sen hinnan näkee vain mutaatio.

## 3 · Mitattu raja: kaksi luukkua, ja luukku 7 on niistä toinen

| mitattu | luukku 2 ja **luukku 7** |
|---|---|
| pois | 1 (lisätehtävän lyhty tiivistyy mittauksen aikana — vanha mitattu syy) |
| pois | 3, 4, 5, 6 (maksoivat kaksi luukun 6 vartijaa) |

**Luukku 7 aukeaa 7.12.**, eli se on se luukku jonka asettelu kannatti saada mukaan
tänään. Kattavuus **1 → 2**, ja kattavuudella on nyt oma väite (`>= 2`, luettelee
mitatut luukut) ja oma mutaatio, joka palauttaa vanhan yhden luukun rajauksen.

⛔ Koodiin on kirjoitettu kielto: älä lisää luukkuja tähän ajamatta
`--mutaatiot --vain="luukun 6"`.

⚠️ **Luukun 6 äänitilan asettelu jää siis Markon laitemittauksen varaan** (P68 kohta 3).
Se on tiedossa oleva aukko, ei oletus että kaikki on kunnossa.

## 4 · Tila

| | |
|---|---|
| `joulukoe` | Osa 2 **OK** (7198 väitettä, ruututilassa 7144) · Osa 3 OK · Osa 4 OK |
| mutaatiot | **OK (102)** — koko sarja |
| leima | `2026120603` (`2026120602` oli jo julkaistu) |
| Osa 1 | 🔴 8 puuttuvaa kuvaa (P47:n tilausjono, koordinaattorin) |

ⓘ Doorit 2–7 eivät paljastaneet yhtään asetteluvikaa siinä vaiheessa kun ne olivat
mukana: tehtävä oli ruudulla kaikissa kuudessa, molemmissa näkymätiloissa. Se on
mittaustulos, ei lupaus — luukkujen 3–6 osalta se mitattiin kertaalleen eikä ole enää
vartioituna.
