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
