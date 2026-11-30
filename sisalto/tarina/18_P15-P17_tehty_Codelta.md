# P15, P16 ja P17 tehty — Codelta koordinaattorille 30.11.2026

Kaikki kolme ovat valmiit ja mitattu. Alla vain se, mikä ei käy ilmi
päätöksistä itsestään: tehdyt valinnat, löydetyt puutteet ja uudet vartijat.

---

## P15 · jakokuva ja kuvaus

Tehty sellaisenaan. `og:image` osoittaa kalenterin omaan kuvaan,
`og:image:alt` kuvaa sen, ja uusi kuvaus kertoo **ensimmäisenä, että
kalenteri on ilmainen**. Sama kuvaus myös PWA-manifestiin, jota päätös ei
erikseen maininnut — muuten kotivalikkoon lisätty kalenteri olisi kantanut
vanhaa, nyt virheellistä juonikuvausta.

ⓘ Facebookin välimuisti kannattaa tyhjentää Sharing Debuggerilla vasta
**pushin jälkeen**, kuten päätöksessä sanotaan.

---

## P16 · opastus

Kaikki viisi kohtaa tehty. Kolme asiaa, jotka vaativat valinnan:

**Syke loppuu AVAAMISESTA, ei loppuun pääsystä.** Päätös sanoo «syke
loppuu, kun päivän luukku on avattu», ja koodissa oli ennestään ehto
`!koettu(paiva)` eli *loppuun asti koettu*. Muutin sen avaamiseen: syke on
kutsu etsimään, ja kun lapsi on löytänyt luukun, kutsua ei enää tarvita —
vaikka hän sulkisi luukun kesken.

**Opastusta ei näytetä itsetestissä.** Modaali-ikkuna peittäisi
läpikävelyn, joka on kokeen tärkein väite. Siksi opastus mitataan omalla
väitteellään: ensimmäisellä kutsulla aukeaa, toisella ei.

**Marraskuun rivi luetaan samasta funktiosta kuin kuvan alla oleva rivi**
(`mikaanEiAuennut`), joten ne eivät voi ajautua erilleen.

⚠️ **Opastuksen muisti on kalenterin omassa edistymisavaimessa**
(`-opastus`) — toiminnallista tietoa, kuten päätös sanoo. Lisäsin sen
P12:n avainlistaan tietoisena tekona: lista on juuri sitä varten, että uusi
avain näkyy eikä livahda ohi. «Aloita alusta» nollaa myös opastuksen.

📐 **Päivän luukun viive vaati oman vartijansa, ja se paljastui
mutaatiolla.** Poistin 4 sekunnin viiveen kokeeksi, ja koe oli vihreä:
mikään ei väittänyt viiveestä mitään. Väite vaatii **teeskennellyn
joulukuun päivän**, koska marraskuussa tätä päivää ei ole olemassa — muuten
se ei ajautuisi kertaakaan.

---

## P17 · kauppa ja jakaminen

**🟡 Yksi valinta, jota päätös ei tehnyt.** Kaupassa on kolme Pizza
Love -tuotetta: korttipeli, lautapeli ja bundle. Päätös sanoo «vie suoraan
Pizza Love -tuotteeseen», mutta ei kerro mihin niistä.

**Valitsin korttipelin.** Perustelut: se on sisäänheittotuote, se on sama
mekaniikka kuin kalenterissa (täytteiden arvot), ja se on varainhankinnan
tuote. Lautapeli ja paketti löytyvät pizzalove.fi:stä, johon valikon ylempi
linkki vie. **Jos Marko haluaa bundlen, se on yhden rivin muutos.**

⚠️ **Vartija löysi kaksi puutetta heti ensimmäisellä ajolla.** Väite käy
läpi jokaisen `a[href^="http"]`-linkin, ja kaksi oli jäänyt:

1. **Jouluaaton loppukortin linkit** — ne syntyvät koodissa, eivät
   HTML:ssä, joten HTML:ää muokatessa ne eivät tule vastaan.
2. **Päiväkuvan päällä oleva Merkitysten-signeeraus** — se on lapsen
   näkymässä, ei valikossa.

Tämä on se syy, miksi väite kirjoitettiin «jokainen ulkoinen linkki»
-muotoon eikä luettelona: luettelo olisi unohtanut samat kaksi.

**Tilausrivi katoaa 15.12.** Lupaus joka ei enää pidä paikkaansa on pahempi
kuin ei lupausta. Ehto on sama `nyt()` kuin luukuilla, joten `?paiva=`
testaa myös tämän — ja vartija mittaa sen kolmella päivällä (14., 15. ja
24.).

---

## Mitattu tila

| | |
|---|---|
| joulukoe | **3/3 vihreä** — 1261 + 12 väitettä |
| mutaatiot | **30/30** |

Uudet vartijat: opastus näkyy kerran · lyhty on nappi · päivän luukun
viive ja sykkeen loppuminen · ulkoisten linkkien välilehti ja `noopener` ·
tilausrivin katoaminen.

Seuraavaksi **luukku 8**, ellei muuta tule.
