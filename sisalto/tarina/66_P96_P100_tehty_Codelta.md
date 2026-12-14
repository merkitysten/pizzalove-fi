# P96, P97, P99 ja P100 tehty — ja kolme asiaa, jotka jäävät muille

Code, 12.12.2026

---

## Mitä on tehty

| P | mitä |
|---|---|
| **P96** | Luukun 12 uuni ChatGPT:n kuvilla: tausta kolmena (kylmä/lämmin/kuuma), venttiilit kolmena (kiinni/auki/jäässä), mittarin viisari omana kuvanaan. Näkymä reunasta reunaan. |
| **P97** | Ahneuden savu kuvana rajatussa kerroksessa, ja kertojan repliikki *«Voi ei! Ahneuden savu jäädytti venttiilejä.»* ensimmäisellä kerralla. |
| **P99** | Äänet ja tekstit todennettu päästä päähän: kuusi äänitiedostoa soi, apu tulee kolmannen epäonnistumisen jälkeen, onnistuminen vaihtaa taustan lämpimäksi. |
| **P100** | Luukku 13: P1-ZZ4:n ohjelmointi. Korvaa reittivalinnan. |

---

> **Päivitys 12.12. klo 17 (commit `83bd8c3` + `1268d37`):** kohdat 1 ja 3
> ovat poissa — koordinaattori kirjoitti käsikirjoituksen luukun 13
> uudelleen ja toi ChatGPT:n kuvat, ja tehtävä on nyt kytketty niihin
> kohdan 4 mitoilla. **Jäljellä on vain kohta 2: kertojan ääni puuttuu.**
> Alkuperäinen teksti on alla sellaisenaan.

## 1. ~~⚠️ Luukun 13 käsikirjoitus puhuu yhä vanhasta tehtävästä~~ (hoidettu)

`kasikirjoitus.md` sanoo luukussa 13: *«Kartassa oli kaksi mahdollista
reittiä…»* ja kysyy, kumpi on lyhyempi. Tehtävä ei enää kysy sitä — lapsi
ohjelmoi robotin ruudukossa.

En koskenut käsikirjoitukseen (Markon ohje 11.12.). **Teksti ja tehtävä
ovat siis ristiriidassa siihen asti, kunnes uusi teksti viedään.**

Jos teksti ei ehdi ennen keskiyötä, peruutus on yhden rivin kokoinen:
`tehtavat.json` → luukku 13 → `"laji": "ohjelmointi"` takaisin
`"valinta"`:ksi palauttaa vanhan tehtävän.

## 2. ⚠️ Luukulta 13 puuttuu kertojan ääni

`aanet/luukku-13-a.m4a` ei ole olemassa. Lapsi näkee siis tekstin, eikä
kuuntelukytkintä ole lainkaan.

📐 Tämä löytyi kiertotietä: luukku 13 ei ollut kuuntelutilan
kattavuuslistalla, ja syytä etsiessä selvisi, ettei ääntä ole. **Mikään
ei kertonut siitä**, joten `joulukoe` sanoo sen nyt 🟡:llä — jokaiselta
jo avatulta luukulta vaaditaan kertojan ääni. Tänään tarkistin on
hiljainen; huomenna se nimeää `luukku-13-a`:n, ellei ääni saavu.

## 3. ~~Ruudukon kuvitus (P100 kohta 4)~~ (hoidettu)

P100 sanoo: *«Marko kokeilee. Sen jälkeen kuvitus ruudukkoon (ChatGPT) ja
vasta sitten Coden toteutus.»* Rakensin mekaniikan etukäteen, koska
luukku aukeaa keskiyöllä. Nykyinen ulkoasu on kokeiluversion väripinta.

Kuvitus vaihdetaan taustana: ruudut, esteet ja robotti ovat omia
elementtejään, joten vaihto ei koske mekaniikkaan.

---

## Mitä mitattiin

- **📐 Lauta on 185 px, ja luku on mitattu.** Koko kortti on silloin
  596 px korkea, eli se mahtuu 360 × 640 ja 390 × 664 ruudulle kerralla.
  240 px:llä se oli **134 px yli**, 200 px:llä 13 px yli. Ruudukon korkeus
  on 8/6 leveydestä, joten jokainen lisätty pikseli maksaa 1,33 px
  korkeutta.
- **📐 Koe törmää ensin tahallaan.** Itsetesti antaa robotille «↑6», joka
  vie jäähän, ja ratkaisee vasta sitten. Ilman sitä kierrosta kaksi
  sääntöä — este pysäyttää, eikä epäonnistuminen pyyhi käskylistaa —
  läpäisivät mutaation, koska onnistunut ajo ei käy niissä tiloissa.
- **📐 Kuuntelutilan lattia nostettiin 6 → 7.** Koko mutaatiosarja (230)
  löysi yhden läpimenon, ja se oli sama vaimennus **kolmatta kertaa**:
  kalenteri kasvaa, kattavuus nousee, lattia jää paikalleen, ja mutaatio
  läpäisee koska jäljelle jäävät luukut riittävät yhä. Ainoa oire on
  vihreä.

Kokeet: `joulukoe` OK (12 016 väitettä), ankkurit OK (230),
P100-mutaatiot 5/5 kiinni.

---

## P110 tehty (12.12.2026) — ja yksi ristiriita koordinaattorille

**1 · Käynnistysnappi on SVG-kuvake.** `kuvakeKolmio()` (tehtavat.js), valkoinen kolmio
vihreällä napilla, `aria-label` ja `title` «Käynnistä» ennallaan.
📐 Vihreä tummennettiin `#3ec27a` → `#2f9f62`: valkoinen kuvake vaatii 3:1 kontrastin, ja
vaaleammalla se oli **2,28:1** (mitattu). Nyt 3,36:1.
⚠️ **Kolmio on kaksoiskappale, ja se on tahallinen:** `kuvakeJatka()` on kalenteri.js:n
IIFE:n sisällä eikä tule ulos — suora kutsu **kaatoi tehtävän** (`kuvakeJatka is not
defined`), ja hyvä niin: hiljainen varareitti olisi jättänyt napin tyhjäksi. Siksi polulla
on oma vartija (`kolmiot_samat`), joka vertaa tiedostojen polkuja toisiinsa.

**2 · «Ohita tehtävä» mahtuu kokonaan — mutta EI tekstilinkkinä.**
🔴 **P110 kohta 2 on ristiriidassa P51:n kanssa** (Marko 3.12.2026): *«TOISSIJAINEN NAPPI,
EI TEKSTILINKKI … tehtävän ohitus ei ole tekstilinkki»*. Nappi on yhteinen kaikille 24
luukulle, joten linkiksi muuttaminen olisi muuttanut jokaisen luukun — ja kumonnut Markon
oman aiemman päätöksen ilman että hän on sitä pyytänyt.
**Tein tavoitteen, en muotoa:** lauta mitoitetaan nyt napin pohjaan asti (ennen ohjainten
pohjaan), ja nappi on tässä tehtävässä pienempi (36 px). 📐 Mitattu 360 × 640: napin pohja
**603 px**, kortin pohja 608 px — mahtuu. Hinta: lauta 286 → **272 px**.
➡️ Jos ohituksen halutaan sittenkin olevan tekstilinkki, se on **P51:n muutos** ja koskee
kaikkia luukkuja. Kerro, niin teen sen kerralla.

**3 · Muut emojit:** haku ei löytänyt muita näkyvistä teksteistä. Ainoa muu osuma
(`✅ kaikki kunnossa`) on kävelijän **testituloste**, ei lapsen näkymä. ⌫ ja nuolet jäävät,
kuten P110 sallii.

**Vartijat:** käynnistysnappi on kuvake eikä merkki (teksti tyhjä, `svg` olemassa) ·
«Ohita tehtävä» ei leikkaudu kortin alareunaan · kolmion polku on sama molemmissa
tiedostoissa. Mutaatiot 3/3, luukun 13 koko sarja 23/23.

---

## P115 — tarinakuva näytetään kokonaan (13.12.2026)

Marko 00.23: *«Tässä kuvan rajaus on huonosti.»*

**Mikä sen aiheutti, mitattuna.** Kaksi eri sääntöä rajasi samaa kuvaa:
`.paivakuva` (luukun kortti) `object-fit:cover` + `min-height:54vh`, ja `.jatkokuva`
(jatko-ruutu) `cover` + `max-height:46vh`. 📐 Jälkimmäinen on se, jonka Marko näki:
46vh:n laatikko 366 px:n levyisellä kortilla on **366 × 305 eli lähes neliö**, ja
`cover` leikkasi loput — ylhäältä jääpuikot, alhaalta Basson lyhty.

**Mitä tehtiin.** Molemmat `contain`iin, ja laatikko kapenee kuvan mukaan
(`width:auto; max-width:100%; margin:0 auto`) eikä jää beigeksi palkiksi kuvan ympärille.
`max-height` jätettiin: se **ei rajaa kuvaa vaan sen tilan**, eli soitin pysyy näkyvissä.

📐 Mitattu kolmella koolla, suhde joka kerta tasan 2:3 eli mitään ei leikkaudu:

| ruutu | kuva | osuus kortin leveydestä |
|---|---|---|
| 390 × 844 (Markon iPhone) | 349 × 523 | **95 %** |
| 390 × 664 | 274 × 412 | 75 % |
| 360 × 640 | 265 × 397 | 79 % |

**Vartija on suhde, ei tyylisääntö.** Kuvat ovat 900 × 1350, joten jos laatikon suhde
eroaa kuvan omasta, jotain on leikattu — tuli leikkaus `cover`ista, `aspect-ratio`sta
tai `min-height`istä. Yksi väite kattaa ne kaikki eikä vanhene, jos rajaus palaa jotain
uutta tietä.

⚠️ **Ja kaksi kertaa vartija oli tyhjä, ennen kuin se puri.** (1) Suhdeväite oli
`naturalWidth`-ehdon sisällä, ja jatko-ruudun kuva on vasta luotu → `naturalWidth` on 0,
joten väite ei ajanut. Nyt `cover` mitataan **aina** (tyylisääntö on luettavissa ilman
latausta) ja suhde vain ladatusta kuvasta. (2) Mutaatio ajettiin oletuskyselyllä
`koe=1`, mutta **jatko-ruutu syntyy vain ruututilassa** → mutaatio meni läpi, vaikka
koodi oli rikki. Mutaatiolle annettiin `PUHELIN`-kysely.

Kokeet: joulukoe OK, ankkurit 258, P115 3/3.

---

## P116 — rikkinäinen kuva on nyt vartioitu (14.12.2026)

Koordinaattori korjasi itse kaikki kolme kohtaa (`d27bf7a`). Codelle jäi kohta 2:
*«tarkista, onko sama kaksoispääte muissa tehtävissä»*.

**Vastaus: ei ole.** Mitattu kaikista `...kuva`-kentän lukupaikoista — muut käyttävät
joko `'kuvat/' + o.x` (ei liitosta) tai kuviota `/\.webp$/.test(o.x) ? o.x : 'oletus.webp'`.
Seinäkuva oli ainoa liittäjä.

**Mutta pelkkä tarkistus ei estä seuraavaa, joten tehtiin vartija.** 🔴 Vika on luokkaa
*«ei kaada mitään»*: osoite on kelvollinen merkkijono, mikään ei heitä, konsoli on tyhjä
ja koe oli vihreä — ainoa oire on harmaa lauta lapsen ruudulla. Nyt kävely kuuntelee
jokaisen kuvan `error`-tapahtuman (kaappausvaiheessa, koska `error` ei kupli) ja
raportoi sen luukun, jossa kuva näytettiin.

⚠️ **Ja vartija oli kolme kertaa väärässä, ennen kuin se oli oikein — jokainen kierros
mitattu, ei päätelty:**

| yritys | mitä mittaus sanoi |
|---|---|
| pyyhkäisy luukun kortista | mutaatio «luukun 4 nupin kuva» meni läpi: lisätehtävän kuvat ovat kortin ulkopuolella |
| pyyhkäisy koko näytöstä | sama mutaatio meni yhä läpi: `complete && naturalWidth === 0` näkee vain kuvat, jotka ovat jo **ehtineet** epäonnistua |
| kuuntelija + väite joka askeleella | **12 728 väitettä**: `tilattuKuva` (luukut 9, 16–19) korvaa puuttuvan kuvan «kuva tulossa» -merkillä, eli käsitelty virhe ei ole vika |

**Ratkaiseva ero on, onko `<img>` yhä DOMissa virheen jälkeen:** käsitelty on poistettu,
käsittelemätön jää harmaaksi merkiksi ruudulle. Ja koska kaappausvaihe ajaa **ennen**
elementin omaa kuuntelijaa, tarkistus on tehtävä vasta seuraavalla askeleella.

⚠️ **Neljäs virhe oli minun, ja se kaatoi koko itsetestin:** `var rikkiKuvat = []` muualla
tiedostossa on **nostettu mutta arvo asetetaan vasta kun rivi ajetaan**, ja kävely alkaa
ennen sitä → `undefined.length` → sivu ei kirjoittanut tulosta lainkaan («#koetulos
puuttuu», 1,3 s). Kaatuminen näytti tasan samalta kuin aikakatkaisu. Alustus on nyt
`window`-kentässä eli järjestyksestä riippumaton.

📐 **Ja vartija löysi heti yhden vanhentuneen nimen:** luukun 16 valokuvatehtävän varanimi
oli `luukku-14-aikaN.webp` — tehtävä siirtyi luukkuun 16 P113:ssa, mutta käsin kirjoitettu
numero jäi. Kuvaa ei olisi koskaan ollut olemassa sillä nimellä. Varanimi luetaan nyt
luukusta samalla säännöllä kuin `tarina.py` nimeää kuvan.

Kokeet: joulukoe OK, ankkurit 260, P116 2/2.

