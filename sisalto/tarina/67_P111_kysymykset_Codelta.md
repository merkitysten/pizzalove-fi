# P111 — Coden kysymykset ja avoimet kohdat (12.12.2026 klo 23.30)

Luin P111:n ja mittasin lähtötilan. **En ole vielä rakentanut mitään** — alla on se,
mikä vaatii vastauksen, ja se, minkä mittaus jo ratkaisi.

## 🔴 Vaatii vastauksen

### 1 · Minne luukun 17 «parit» menee?

P111 siirtää reseptin 16 → 17, mutta **luukussa 17 on jo tehtävä**: `parit`
(*«Kokeile, millaisia kahden täytteen pizzoja saat»*). P111 ei sano, mitä sille tapahtuu.
Kolme vaihtoehtoa: siirtyy 18:aan (ja 18:n oma tehtävä eteenpäin) · poistuu · jää, jolloin
luukussa 17 on kaksi tehtävää.
⚠️ Tämä on ketju: jokainen siirto työntää seuraavaa. Mitattu nykytila:
**14 valokuvat · 15 lautaset · 16 resepti · 17 parit.**

### 2 · Milloin luukun 14 jälkeen-kuva näytetään?

P111 sanoo kaksi eri asiaa samassa lauseessa: *«0,9 s sen jälkeen, kun kierros 3 on
oikein»* ja *«sama kuvio kuin luukussa 13»*. 📐 Mitattu koodista: luukussa 13 jälkeen-kuva
tulee **«Jatka»-napista** (`naytaJalkeen` luukun viimeisen vuoron jälkeen), ei ajastimella.
**Teen Jatka-napin mukaan**, ellei toisin sanota — se on olemassa oleva mekanismi, ja 0,9 s
vaatisi oman polkunsa.

### 3 · Siirtyvätkö tehtävät ennen tekstiä vai tekstin jälkeen?

Otsikot ja tarina ovat koordinaattorin (`kasikirjoitus.md`), tehtävät minun
(`tehtavat.json`). Mitattu nykytila: otsikot ovat **vielä vanhat** (14 «Kuka sinä oikein
olet?», 15 «Ensimmäinen sopimus», 16 «Varastettu resepti»). Jos siirrän tehtävät nyt,
luukuissa on hetken tehtävä, jota teksti ei vastaa. **Sanokaa kumpi järjestys**, niin
ajoitan siirron sen mukaan.

## ⚠️ Avoimia kohtia, jotka eivät estä työtä

- **Kysymysten äänet.** P111 kieltää äänen vain Poksin vihjeeltä. Teen K1–K3:lle saman
  kuin luukussa 13: `tehtava-14-1…3` soitetaan **vain jos tiedosto on olemassa**, muuten
  ei mitään. Jos ääniä ei tule, mikään ei hajoa.
- **`kuvitukset/`-kansiota ei ole tässä repossa** (mitattu). En siis voi ajaa
  `koosta_l14_seina.py`:tä enkä tarkistaa liitukuvien lähdettä. Jos viivojen määrä
  muuttuu, kuva on koottava koordinaattorin koneella.
- **P110 kohta 2 ↔ P51** on yhä auki (muistio 66): teinkö oikein, kun en muuttanut
  «Ohita tehtävä» -nappia tekstilinkiksi.
- **Luukun 13 äänet puuttuvat yhä** (`luukku-13-a`, `tehtava-13-*`). Luukku on auki tänään.

## ✅ Mittaus ratkaisi — ei tarvitse kysyä

- **Viivamäärät kuvassa pitävät paikkansa.** Purin `luukku-14-seina.webp`:n pikseleiksi ja
  laskin pystyviivat P111:n antamilta lankkualueilta: **8 · 14 · 19**. Se EI ole ristiriita
  vaan vahvistus: sarakeprojektio ei näe nipun **poikkiviivaa**, joten nippu näkyy neljänä.
  8 = 2×4 · 14 = 3×4+2 · 19 = 4×4+3, eli **2/3/4 nippua ja 0/2/3 irtoviivaa = 10 · 17 · 23**,
  ja yhteensä **50**. Vastausvaihtoehdot ja oikeat vastaukset täsmäävät.
- **Kuvia ei tarvitse nimetä uudelleen.** P111 epäili tätä itse: osoitteet tulevat datasta
  (`aika1kuva: "door_14_kuva_1"`), joten valokuvatehtävä toimii luukussa 16 ilman yhtäkään
  tiedostonimen muutosta.
- **Kaikki P111:n kuvat ovat repossa:** `luukku-14.webp` · `luukku-14-seina.webp` ·
  `luukku-14-jalkeen.webp` · `luukku-15.webp`.

## Mitä voin aloittaa heti ilman vastauksia

Itse **viivatehtävä** (uusi `laji: "viivat"`, kolme kierrosta, korostus ja himmennys,
numeronapit, väärän vastauksen palaute, Poksin vihje kolmannesta väärästä). Se ei riipu
yhdestäkään yllä olevasta kysymyksestä. Siirrot ja jälkeen-kuvan ajoitus odottavat
vastauksia.

---

## P112 (äänitteet) — tehty heti, koska luukku 13 aukeaa nyt

Kytkin P112:n nimet: **jääpaakku → `tehtava-13-liukas`**, **seinä JA savuputki →
`tehtava-13-tormays`**. Poistin oman varanimijärjestelmäni (`soitaVaralla`): nimet tulevat
nyt nauhalta eivätkä arvauksesta, ja nimi jota ei ole levyllä on hiljaisuus. Lisäsin
vartijan (`OHJELMOINTI_AANET`), joka sanoo 🟡 jos jokin viidestä puuttuu.

### 🔴 Kysymys: kuultu ja luettu sanovat eri asian

P112 lainaa äänitteen sanoiksi **«LIUKASTUIN. PALAAN ALKUUN.»**, mutta ruudulla lukee
**«– OHO! LIUKASTUIN JÄÄHÄN. ALOITAN ALUSTA.»** — tekstin, jonka Marko pyysi klo 21.42
(«kömpelö teksti»). Sama koskee savuputkea: ruudulla «BRRR! SAVU JÄÄDYTTI MINUT…», mutta
ääni on yhteinen `tormays`.
📐 Kestot tukevat sitä, että nauhalla on lyhyemmät lauseet: liukas 3,48 s · törmäys 3,07 s.
⚠️ Tämä on tasan se, minkä P99 korjasi luukusta 12: lapsi kuulee yhden lauseen ja lukee
toisen. **Kumpi muutetaan?** Tekstin muuttaminen on ilmaista, uudelleenäänitys ei.

## 🔴 Punainen tarkistuksessa, joka ei ole minun

`joulukoe` osa 5: **luukun 14 aikajana ylittää kortin sisäreunan** — 390 px:n ruudulla
10 px ja 360 px:n ruudulla 11 px yli (`aikajana__paikka`, P76 kohta 1).
Mitattu: **ei ailahtelua** (4/4 osumaa kolmella ajolla), **ei johdu luukun 14 äänistä**
(siirsin ne hetkeksi pois — punainen pysyi), ja `door_14_kuva_1…4` **puuttuvat levyltä**
(P47:n kuvatilausjono), joten aikajana piirtyy ilman kuvia.
➡️ Tämä on juuri se tehtävä, jonka P111 siirtää luukkuun 16. **Korjaan sen siirron
yhteydessä**, ellei sitä haluta aiemmin.

Toinen punainen on odotettu: `luukku-14-seina.webp` on repossa mutta ei vielä käytössä,
koska viivatehtävää ei ole rakennettu.
