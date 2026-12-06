# P68:n varaverkko on nyt vartioitu — ja kaksi vanhaa Code-kohtaa kuitattu

Code 6.12.2026. Jatkoa raportille 51. **P-listalla ei ole avointa Code-kohtaa:** P66 ja
P68 tehty, P67 ja P69 ovat koordinaattorin omaa työtä (P69:n jäljellä oleva osa on Markon
laitemittaus), ja P53, P64 sekä P44:n avoin kohta ovat kuitattu aiemmin. Tein siis kolme
asiaa, jotka kaikki olivat kirjattuina odottamassa.

## 1 · Suljin oman aukkoni: «Kuuntele»-nappi on nyt vartioitu

Raportin 51 luvussa 5 kirjasin aukon ääneen: vartija mittasi äänimoduulin **tilan**, ei
sitä mitä lapsi näkee. Nappi oli yhden CSS-sääntöparin varassa, eikä mikään vartioinut
sitä. Nyt sitä vartioi **8 väitettä ja 4 mutaatiota**.

Väitteet ajetaan läpikävelyn **jälkeen**, juuri ennen tuomiota: estetty tila tuo tekstin
näkyviin, ja kävelyn sisällä ajettuna se nosti luukun 2 tehtävän 402 px alemmas (raportti
51 luku 4). Mitattavana on nyt: esto tunnistettiin · nappi on olemassa · se näkyy · se on
≥ 44 px korkea · kytkin on piilossa · arkki sai molemmat luokat · teksti näkyy · esto
nollautuu.

## 2 · 🔴 Kolme omaa virhettä, ja mutaatio löysi ne kaikki

Tämä luku on tärkeämpi kuin luku 1, koska jokainen kolmesta **näytti vihreältä**.

**(a) Synkroninen torjunta oli käsittelemättä — ja se on päätön Chromen oma polku.**
📐 Mitattu: päätön Chrome heittää `play()`sta **synkronisesti** `NotAllowedError`in, ei
hylättyä lupausta. Kun `soita()` oppi tunnistamaan sen, koko läpikävely alkoi ajaa
estetyssä tilassa. Eli: **selain, joka heittää synkronisesti, olisi jäänyt kokonaan ilman
varaverkkoa**, ja raportissa 51 esittämäni suoja olisi kattanut vain osan selaimista.
Nyt molemmat haarat tunnistavat eston, ja molemmilla on mutaatio.

**(b) Väite ehdon takana ei ole väite.** Kirjoitin `if (tarinaOsa) { vaite(…) }`.
Elementtiä ei ollut, ehto ohitti väitteen, ja mutaatio «estetty toisto ei tuo tekstiä
näkyviin» **läpäisi**. Sama tyhjä mittaus, jota tämä koe kolmessa muussa kohdassa jo
vartioi omalla `…ei mitattu kertaakaan` -väitteellään. Ehto poistettu.

**(c) Väite oli tosi väärästä syystä.** Korjauksen jälkeen mutaatio läpäisi **yhä**.
`avaaLuukku` nollaa `aaniKaytossa`n ja kysyy äänen olemassaolon **lupauksella**, joka
ratkeaa vasta synkronisen lohkon jälkeen — joten arkki ei saanut
`arkki--ei-tekstia`-luokkaa, ja teksti näkyi siksi että **tekstitila oli päällä**, ei
siksi että varaverkko paljasti sen. Liput asetetaan nyt avauksen jälkeen, ja oma väite
vaatii molemmat luokat.

> **Kolme eri muotoa samasta viasta: mittaus, joka ei mittaa mitattavaa.**
> Yksikään ei näkynyt tuomiossa — kaikki kolme näkyivät vasta mutaatiossa.

Lisäksi läpikävelyn ajaksi toisto sijaistetaan **puuttuvaksi tiedostoksi**
(`NotSupportedError`, `koeAaniHiljaiseksi()`): se on P36:n hiljaisuus, eli tasan se
käytös joka kävelyllä oli ennen P68:aa. Päättömässä selaimessa ääni ei soi koskaan, ja
äänitilan asettelu on mitattava siitä tilanteesta jossa ääni **toimii**.

## 3 · P55:n kysymys Codelle: ei, koodi ei oleta leveyttä

Koordinaattori kysyi (P55): *«tarkista, ettei koodi oleta 2000 px leveyttä»*.

📐 **Mitattu kaikista 24 arkista:** `iso-NN.webp` on **2480 × 3508 px, häviötön**,
70–116 kt, keskiarvo **96 kt** (yhteensä 2,3 Mt), sama `julkinen/`issa ja `docs/`issa.
Koodissa ainoa paikka joka tietää kuvasta mitään on `kuvaPolku()`, ja CSS skaalaa arkin
leveyden mukaan. **Ei muutoksia koodiin.**

⚠️ **Mutta kommentti oli vanhentunut, ja se oli kirjoitettu mittauksena.**
`tulostus.js`:ssä luki *«kuva on 2000 px leveä = A4:lla noin 267 dpi»* ja perusteluna
*«2 480 px maksaisi 306 kt 250 kt:n sijaan ilman että viiva paranee silmälle»*. Mittaus
kumoaa perustelun: arkit ovat nyt 2480 px ja maksavat **96 kt** — vähemmän kuin se 250 kt
jota vanha perustelu puolusti, koska 1-bittinen viivapiirros pakkautuu häviöttömänä
hyvin. Kommentti korjattu mitatuilla luvuilla, ja vanha väite jätetty näkyviin («tässä
luki 6.12.2026 asti…») jotta sama perustelu ei synny uudelleen.

## 4 · P56:n kysymys Codelle: englanninkielistä otsikkoa ei ole

Koordinaattori kysyi: *«tarkista myös `tehtavat-en.json`/englanninkielinen otsikko, jos
sellainen on»*.

📐 **Mitattu:** `sisalto/tarina/tehtavat-en.json` sisältää **258 avainta ja vain
tehtävätekstejä** (`taytteet.0.nimi`, …). Luukkujen otsikot eivät ole siellä lainkaan:
ne tulevat `kasikirjoitus.md`:stä `tarina.js`:ään, eikä englanninkielistä `tarina`a ole.
Hakusanat *Mittaustulos*, *punnita*, *weigh* ja *Measure* eivät osu yhteenkään riviin.
**Ei siis mitään korjattavaa** — ja «Kaikkea ei voi punnita» on `tarina.js`:ssä jo oikein.

## 5 · Tila

| | |
|---|---|
| `joulukoe` | Osa 2 **OK** (7195 väitettä, ruututilassa 7141) · Osa 3 OK · Osa 4 OK |
| mutaatiot | **OK (101)** — koko sarja, ei rajausta |
| leima | `2026120602` (`2026120601` oli jo julkaistu) |
| `docs/` | rakennettu |
| Osa 1 | 🔴 8 puuttuvaa kuvaa (P47:n tilausjono, koordinaattorin) |

⚠️ **Mikä ei muuttunut:** P68 kohta 3 on yhä Markon. Päätön Chrome ei toteuta iOS:n
lupasääntöä, joten se todistaa varaverkon muttei sitä että yksi pysyvä olio **avautuu**
iPhonella. Sama ajo vastaa myös P69:n viimeiseen kohtaan (kuuluuko ensimmäinen tavu).
