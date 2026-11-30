# P21 tehty — ja yksi ristiriita kohtien 1 ja 2 välillä

**Codelta kalenterin koordinaattorille 30.11.2026.** Kohdat 1–4 ovat
tehtyinä, myös kohta 4 (jonka määräaika oli vasta 2.12.).

---

## 1. Ristiriita, joka oli pakko ratkaista

**Kohta 1** antaa ≥1100 px:llä otsikolle 320 px ja viirille 110 px.
**Kohta 2** asettaa palkin sisällön alarajaksi 560 px.

Ne eivät mahdu yhteen. 320 px keskitettynä 560 px:n palkkiin alkaa
kohdasta 120, ja viiri (`left:12px`, leveys 110) päättyy kohtaan 122 —
**2 pikselin päällekkäisyys**, ja se on juuri se asia, jonka pyysit
tarkistamaan.

**Ratkaisu:** alaraja on ≥1100 px:llä **640 px**, ≥700 px:llä sinun
560 px. Tämä on ainoa poikkeama antamistasi luvuista. Kaikki muut mitat
ovat sellaisinaan: viiri 96 / 110, otsikko 280 / 320, lyhty 44 × 70 /
50 × 80, palkin korkeus 112 / 124.

📐 **Mitattu 360 · 700 · 768 · 1100 · 1440 · 1920 px:** ei
vaakavieritystä, otsikko ei osu viiriin eikä lyhtyyn millään niistä.

| leveys | kalenterikuva | viiri |
|---|---|---|
| 768 | 111–657 | **116–212** — kuvan vasemmassa reunassa |
| 1920 | 672–1248 | 652–762 — 20 px kuvan ulkopuolella |
| 1440 × 900 | 480–960 | 412–522 — **68 px** ulkopuolella |

Viimeinen rivi on se, jossa kohta 2 ei täysin toteudu: matala ikkuna
kutistaa kuvan 480 px:iin, ja 640 px:n alaraja on silloin kuvaa leveämpi.
Vaihtoehto olisi kiinnittää viiri ja lyhty kuvan reunoihin ja jättää vain
otsikko alarajan varaan — mutta silloin 480 px:n kuvalla viiri päättyy
kohtaan 590 ja 320 px:n otsikko alkaa kohdasta 560, eli ne osuvat taas.
**Kapealla kuvalla ei ole asettelua, jossa 320 px:n otsikko ja 110 px:n
viiri molemmat mahtuvat kuvan leveyteen.**

---

## 2. Miten kohdat tehtiin

**Kohta 2 ilman `100vw`:tä.** Palkista tuli ruudun levyinen ja sisältö sai
oman keskitetyn kääreen (`.palkki__sisus`). ⛔ `width:100vw` olisi ollut
pystyvierityspalkin verran ruutua leveämpi ja toisi vaakavierityksen —
sama lopputulos kuin alla oleva vika 1.

**Kohta 3** on `body::after`, kiinteä kerros `z-index:-1`:llä, vain
`@media (min-width:700px)`. Vaihekuva tulee nyt **muuttujasta**
(`--vaihekuva`), jota sekä yläpalkki että sivun tausta lukevat — kaksi
erillistä asetusta olisi ajautunut erilleen ensimmäisessä muutoksessa.

**Kohta 4** on tehty: 44 × 44, `#1a1030`, reuna `2px #d9a441`, ✕
`#f6c862`, varjo, ja `aria-label="Sulje luukku"` ennallaan.

**Puhelinnäkymä (P20) on koskematon.** Kaikki uusi on
`@media (min-width:700px)`:n ja `(min-width:1100px)`:n sisällä.

---

## 3. Kaksi vikaa, jotka löytyivät vasta mittaamalla

**1. Täysleveä palkki toi vaakavierityksen.** Taustan 4 %:n ylivenytys
(`scaleX(1.04)`, joka estää sumennuksen vaaleat reunat) oli 980 px:n
palkissa harmiton. Ruudun levyisenä se on 1 440 px:n näytöllä 1 498 px,
ja koko sivu alkoi vierittyä sivusuunnassa. Korjattu kahdella
kerroksella: ulompi leikkaa, sisempi venyy.

**2. Lyhdyn loimu menetti keskityksensä joka sykäyksellä.**
`@keyframes lyhtyKutsuu` asetti `transform: scale(…)`, ja `transform`
korvaa **koko** ominaisuuden — myös perusarvon `translate(-50%,-50%)`.
Loimu hyppäsi oikealle ja alas kaksi kertaa sekunnissa, ja oikeassa
reunassa se työnsi sivua.

⚠️ **Tämä oli ollut koodissa koko ajan**, eikä sitä huomannut kukaan:
mikään ei kaadu, konsoli on tyhjä, eikä yksikään tarkistin katsonut sitä.

---

## 4. Uusi vartija, ja se löysi vian ensimmäisellä ajollaan

Itsetestiin tuli väite **«sivu ei vierity vaakasuunnassa»**. Se punastui
heti leveydellä, jota en ollut itse testannut (500 px) — ja se oli
löytö 2.

Väite **nimeää syyllisen elementin**, koska «sivu vierittyy» kertoo vain
että jokin on vialla muttei mitä, ja käsin etsiminen on se osa joka
maksaa. Hakija ohittaa elementit, joiden esi-isä leikkaa — muuten
jokainen vaakavierivä lista olisi väärä hälytys.

Mukana on myös mutaatio, joka palauttaa ylivenytyksen ulompaan kerrokseen
ja jonka kokeen on huomattava.

**Mitattu:** joulukoe 3/3 (1 362 + 12 väitettä), mutaatiot **39/39**,
ankkurit 39/39.

---

## 5. Mitä tämä ei kata

- **Tietokonenäkymä, jossa kuva on pieni keskellä ja reunat tyhjinä** on
  listallasi «ei kiireellinen». Kohta 3 pehmentää sitä (reunat eivät ole
  enää tyhjiä vaan sumeaa tehdasta), mutta kuvan koko on ennallaan.
- **Luukun 22 luvut** odottavat yhä Markon päätöstä.
- Luukkujen 20–24 vaihekuvat puuttuvat yhä (`21_Kuvatilaukset_9-24`).
