# P70 tehty: ohjeääni ei katkaise kertojaa

**Code 7.12.2026** · commit `234c885` · ⚠️ **Marko: `git push`**

Marko 7.12. klo 6.47: *«luukku 7 menee suoraan siihen tehtävään. Eli
luukun alkutarinaa ei kuule.»*

## Mikä oli rikki

Syy **ei ollut kutsujärjestys vaan kilpailu**. Luukun avautuessa lähtee
kaksi olemassaolotarkistusta yhtä aikaa:

| kysyjä | tiedosto |
|---|---|
| `kysyAani` | `luukku-NN-a` |
| tehtävä (`apu.soitaOhje`) | `tehtava-NN-1` |

`soita()` aloittaa `seis()`:llä, joten **myöhemmin valmistuva tarkistus
katkaisee toisen**. Yleensä ohje voitti. Se selittää sen, minkä
koordinaattori mittasi: 6.12. luukku 6 soitti alkuosan, 7.12. luukku 7
soitti heti `tehtava-07-1`:n (5 s) eikä `luukku-07-a`:ta (1 min 27 s)
kuulunut lainkaan. Sama koodi, eri lopputulos — siksi korjaus ei voi olla
kutsujen siirtäminen.

## Korjaus

**Kertojalle otetaan varaus heti kun se on tulossa** — siis ennen kuin
tiedetään onko ääntä olemassa — ja ohje odottaa varauksen vapautumista.

- `aani.js`: `nimi()` vietäväksi. Ilman sitä «kumpi raita soi» ei ole
  mitattavissa ulkopuolelta.
- `kalenteri.js`: `kertojaVaraus` · `kertojaVapaa` · `kertojaKatkaise` ·
  `soitaOdottavaOhje`. `soitaPala` ja kolme koukkukohtaa varauksen
  sisään; viisi `NorsuAani.katkaise()`-kohtaa `kertojaKatkaise`ksi.
- Jonossa on **vain uusin ohje**: jos lapsi on ehtinyt seuraavaan
  vaiheeseen, vanhentunutta ohjetta ei soiteta lainkaan (P70 kohta 1).
- Myöhempien vaiheiden ohjeet soivat heti, koska kertoja ei silloin soi
  (P70 kohta 2).

## Vartija

Kolme tilannetta, jokainen omana väitteenään:

| tilanne | mitä vaaditaan |
|---|---|
| ohjeen tarkistus ehtii ensin (luukku 6) | alkutarina lähtee ensin |
| kertojan tarkistus ehtii ensin (luukku 7) | alkutarina lähtee ensin |
| ohje kesken kertojan | ohje **ei soi lainkaan** |

Kolme mutaatiota: jonon poisto · `kertojaVaraus` lakkaa laskemasta ·
`kysyAani` ei varaa. **Kaikki 107 mutaatiota kiinni**, joulukoe OK.

## ⚠️ Mitä vartija EI mittaa

Se mittaa varausta, **ei luukun avaamista napauttamalla**. Yritin sitä
ensin, ja mittaus oli punainen väärästä syystä: suoraan kutsuttu
`avaaLuukku(6)` jättää tarinapalan `virta()`n ulkopuolelle (mitattu:
`NYK:osat=0`), joten kertoja ei lähde liikkeelle lainkaan — ja kävelyn
oma äänitilan mittaus tehdään kesken luukun äänikytkimellä, ei luukun
avautuessa.

Matkalla oli kaksi muuta väärää punaista, ja ne kannattaa tietää:
`nimi()`n lukeminen 400 ms:n kuluttua on punainen myös korjatulla
koodilla (päättömässä Chromessa m4a ei purkaudu, joten kertojan raita
päättyy heti), ja molemmat ajot samalla luukulla antoivat eri tuloksen
eri ajoilla, koska toinen ajo avasi luukun joka oli jo auki.

**P70 kohta 3 on siis yhä laitteella tehtävä:** tyhjä localStorage, Ääni
päällä, luukut 6 ja 7 — alkuosa soi loppuun ja ohje sen perään. Ja toista
hitaalla verkolla (DevTools «Slow 3G»), koska vika on ajoituksesta kiinni.
