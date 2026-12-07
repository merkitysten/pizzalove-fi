# P71 kohta 1 tehty: äänet kulkevat yhden jonon kautta

**Code 7.12.2026** · commit `a06154c` · leima `2026120702` · ⚠️ **Marko: `git push`**

Marko 7.12. klo 6.57: *«tämän tason ongelmia ei kyllä pitäisi pystyä
syntymään.»*

## Lähtötila: jono oli olemassa, mutta se ei ollut ainoa reitti

P70 rakensi varauksen, joka päättää järjestyksen. P71 vaatii enemmän:
**mikään osa ei kutsu `soita()`:a jonon ohi.** Mittasin jokaisen äänen
aloituskohdan ja sen ympäröivän funktion — kolme tuotantokohtaa aloitti
äänen jonon ohi:

| kohta | mikä oli vikana | nyt |
|---|---|---|
| aloitusruudun tervehdys | kutsui `NorsuAani.katkaise()`a ja `soita`a suoraan, **varaus jäi voimaan** | `lapsiSoitto()`, joka nollaa kirjanpidon ensin |
| soittimen «Kuuntele» | jatkoi estettyä kertojaa ilman varausta | `kertojaVaraus(NorsuAani.uudelleen())` — se **on** kertojan osa |
| `tehtavat.js` | — | ei kutsu ääniä suoraan kertaakaan (mitattu); kulkee jo `apu.soitaOhje`n kautta |

Tervehdyksen vika on sama luokka kuin P70: varaus jää voimaan, ja sen
jälkeen **jokainen** odottava ohje jää jonoon ikuisesti. Oire olisi tasan
P70:n oire, mutta vasta tervehdyksen jälkeen.

## Vartija on staattinen, ja se on tarkoituksellista

`jono_lue` + `jono_tuomio` (osa 1): jokainen `NorsuAani.soita|jono|
uudelleen` tuotantokoodissa on oltava **varattu** (`kertojaVaraus(` tai
`lapsiSoitto(` kolmen rivin ikkunassa) tai jonon omassa haarassa
(`kertojaKatkaise` · `soitaOdottavaOhje` · `apuvalineet` · `lapsiSoitto`).

Syy staattiseen: **vika ei näy ajossa mitenkään.** Se näkyy vasta kun
kaksi raitaa osuu samaan hetkeen oikealla laitteella oikealla verkolla —
siksi sitä ei voi jättää kävelyn varaan. Ikkunan leveys ei ole arvattu
luku: itsetesti (6 tapausta) ajaa sekä suojan kahden rivin päässä (läpi)
että ohituksen kymmenen rivin päässä (kiinni).

Rivillä oleva `kertojaVaraus(` kelpaa yksin, jotta uusi oikea kutsupaikka
ei vaadi listan muokkaamista. ⛔ Lista johon lisätään *päästäksesi
eteenpäin* on vakuuttaja eikä valvoja — sama ansa kuin Norsun
`SALLITUT_AUKI`-listalla.

## 📐 Oma virhe, ja se on kirjattava

Mutaatiosarja sanoi kaksi P71-mutaatiota **«ei huomattu»** — vaikka osa 1
hylkää ne heti. Syy: mutaation tuomio luettiin pelkästä selainkävelystä
(`aja_sivu` etsii ✅), eli staattinen sääntö ei ollut vartija vaan
pelkkä tarkistus joka ei koskaan joutunut koetukselle. **Jonon ohitus ei
siis ollut vartioitu — se vain näytti vartioidulta.** Nyt jono-sääntö
ajetaan myös mutantille, ja se raportoi itse kumpi vartija osumaan
(`(jono-saanto huomasi)`).

Toinen oma virhe: itsetestin viides tapaus oli `continue`n takana, eli
väite ehdon takana. Poistettu, ja tilalle tuli se negatiivinen tapaus
joka pitää ikkunan kapeana.

## Tila

Neljä tilannetta selaimessa (ohje ensin · kertoja ensin · ohje kesken
kertojan · **lapsen napautus kesken kertojan**) ja **110 mutaatiota,
kaikki kiinni**. Joulukoe OK.

⚠️ `lapsi`-ajossa kertojan pito otetaan lupauksella joka ei ratkea.
Ilman sitä pito riippui mediasta: päättömässä Chromessa raita päättyy
heti virheeseen, varaus vapautuu ja ohje soi — eli mittaus mittasi
median ajoitusta eikä jonoa, ja `tehtava-06-1` soi vaikka sen kuului
jäädä jonoon.

## Mitä P71:stä jää

- **Kohdat 2 ja 3 ovat koordinaattorin** (luukun tarkistusprotokolla ja
  Markon iPhone-kuunteluohje).
- Jonon järjestyssääntö on yhä **varaus**, ei nimetty soittolista: se
  päättää *kuka odottaa ketä*, ei *missä järjestyksessä luukun osat
  soitetaan*. Luukun osien järjestys syntyy yhä siitä, missä
  järjestyksessä tarina edetään. P72 kohta 5 nojaa tähän jonoon, ja jos
  osioiden äänet tarvitsevat nimetyn järjestyksen, se on luontevin
  paikka rakentaa se.
