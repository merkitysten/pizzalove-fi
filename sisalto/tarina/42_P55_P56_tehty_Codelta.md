# P55 ja P56 tehty — ja kaksi vartijaa, jotka vanhenivat oikeasta muutoksesta

Code, 4.12.2026. Edellinen: `41_Coden_piirrokset_tarkistus_Codelta.md`.

## 1. P55 · luukun tunniste

Oranssi pylpyrä «4. joulukuuta» on poissa. Otsikko on nyt **«Luukku 4: Pizzamiljonääri»**:
tunniste kultaisena, kaksoispiste erottimena, nimi kuten ennen, ei taustalaatikkoa.
Ääni- ja tekstikytkimet jäivät omalle rivilleen otsikon yläpuolelle.

**Miksi yhdistetty rivi eikä erillinen kulmarivi.** P55 antoi molemmat vaihtoehdot ja
pyysi valitsemaan sen, joka on puhelimella siistimpi. Mitattu 375 px:n ruudulla (otsikon
leveys 319 px, riviväli 22,4 px):

| otsikko | «Luukku N: Nimi» | pelkkä nimi |
|---|---|---|
| Kuka sanoi, että joulu on peruttu? (18) | 2 riviä | 2 riviä |
| Maailman mahdottomin laskutoimitus (24) | 2 | 2 |
| Joulupizzan oikea resepti (17) | 2 | 1 |
| Pizzamiljonääri (4) | 1 | 1 |

Yhdistäminen maksaa rivin vain keskipitkissä otsikoissa, eikä pisimmissä mitään. Ja
tyylisäännöt (32_, kohta 1) sekä värityskuvien alarivi käyttävät jo tätä muotoa, joten
yhdistetty rivi on se, joka pitää kaiken samassa muodossa.

### ⚠️ Kulta ei ole vaalealla pohjalla sama väri — mitattu, ei arvattu

P55 nimesi värin: kulta `--kulta` #FFC53D. Arkki on kermaa (#FFFDF8), ja **sillä pohjalla
se on kontrastina 1,55:1**, kun pienen tekstin luettava raja on 4,5:1. Tunniste olisi
ollut käytännössä näkymätön.

Tunniste käyttää siksi saman sävyn tummaa kultaa **#8c5a10 = 5,77:1**, ja nimi pitää oman
`--musta`-värinsä. Värityskuvasivun kortti on tumma (#2b1d42), ja siellä kirkas kulta
lukee hyvin (#f6c862 = **9,84:1**) — sama tunniste, kaksi pohjaa, kaksi kultaa.

Tämä on sama löydös kuin P51:ssä eilen (toissijaisen napin kultainen teksti vaalealla
tehtäväkortilla, 1,48:1). Molemmat lukevat nyt **yhden muuttujan** `--kulta-tumma`, joten
sävy on yhdessä paikassa eikä kahdessa. Tyylisääntö 1 on tarkennettu näillä luvuilla.

### Missä tunniste vaihtui

- **Tarina-arkki** (`kalenteri.js`, `kalenteri.css`): `.paivamerkki` poistettu,
  `.luukkutunnus` otsikon alussa.
- **Värityskuvasivun luukkulista** (`varityskuvat.html`): «4. joulukuuta» → «Luukku 4»,
  väri harmaasta kultaan. Sivu listaa vain jo auenneet luukut, joten päivämäärä ei
  kertonut siinä mitään.
- **Ennallaan tarkoituksella:** kalenterin luukkulista ja aria-labelit
  («5. joulukuuta — aukeaa vasta omana päivänään») sekä joulukuuta edeltävät rivit.
  Niissä päivämäärä vastaa kysymykseen *milloin*, ja P55 jättää sen sinne.

### ⚠️ Lapun poistaminen siirsi kytkimet väärään reunaan

Yläpalkissa oli kaksi lasta — päivälappu ja kytkimet — ja `justify-content: space-between`
työnsi kytkimet oikeaan reunaan. Kun lappu poistui, **ainoa jäljellä oleva lapsi jäi rivin
alkuun**: mitattuna Ääni ja Teksti olivat x = 28 ja x = 78, eli vasemmassa reunassa,
vaikka P55 sanoo ne oikealle. Mikään ei kaatunut, eikä sitä näe koodia lukemalla — vain
kuvakaappauksesta ja mitatusta paikasta. Korjattu `flex-end`iksi.

> **Kun poistat elementin, katso mitä sen naapureista tulee.** `space-between` kahdella
> lapsella ja yhdellä lapsella ovat eri asettelu.

### Vartijat

Jokaisesta luukusta mitataan avaamisen jälkeen: tunniste on olemassa, se on tasan
«Luukku N:», otsikko on «Luukku N: Nimi», oranssi lappu ei ole palannut, otsikossa ei ole
päivämäärää, tunnisteella ei ole taustalaatikkoa, **tunnisteen kontrasti omaa pohjaansa
vasten on ≥ 4,5:1**, kytkimet ovat yläpalkissa ja **yläpalkki työntää ne oikeaan reunaan**.
Osa 2 ajaa nyt 5 826 väitettä (oli 5 609). Viisi uutta mutaatiota todistavat, että väitteet
osaavat pettää — niistä yksi on juuri se, että tunniste maalataan kirkkaalla kullalla
(täysin kelvollista CSS:ää, joka näyttää koodissa oikealta), ja toinen se, että kytkimet
valuvat vasempaan reunaan.

⚠️ **Kaksi asiaa, jotka vartijan kirjoittamisessa menivät ensin pieleen**, ja molemmat ovat
tämän projektin tuttuja vikalajeja:

1. **Paikkaväite ei ajanut kertaakaan.** Ensimmäinen versio luki vain nappien
   geometrian — ja päättömässä ajossa kytkimet ovat 0 × 0, koska äänitystä ei ole ladattu.
   Väite ohitettiin jokaisessa luukussa, eikä väitemäärä noussut yhtään. Nyt sääntö
   (`justify-content`) mitataan aina ja geometria lisäksi silloin kun on mitattavaa.
2. **Väite oli punainen oikeasta koodista.** Chrome laskee `flex-end`in muotoon
   `flow-end`, ja merkkijonovertailu kaatui 24 kertaa. Vartija, joka hälyttää oikeasta
   koodista, opettaa ohittamaan hälytykset.

Värityskuvasivu on **lähdekoe eikä selainmittaus** (`joulukoe.py` osa 1): `aja_sivu` lataa
aina `index.html`:n, eikä värityskuvasivulla ole omaa itsetestiä. Luukun sisällä oleva
värityskuvalaatikko mitataan osassa 2. ⛔ Älä lue lähdekoetta todisteeksi siitä, että sivu
näyttää oikein.

## 2. P56 · luukun 11 nimi

`tarina.py` ja `rakenna.py` ajettu: `tarina.js` sanoo nyt **«Kaikkea ei voi punnita»**.
Englanninkielistä otsikkoa ei ole missään (`tehtavat-en.json` ei sisällä otsikoita), joten
siellä ei ollut korjattavaa. PIZZ-0:n repliikki «MITTAUSTULOS: NOLLA» jää tarinaan — se on
se kohta, johon uusi nimi viittaa.

⚠️ Commit `3c16f74` muutti käsikirjoituksen muttei ajanut generaattoria, joten kalenterissa
oli vanha nimi ja `joulukoe` oli punaisena kohdassa *«tarina.js ja käsikirjoitus ovat eri
mieltä»*. Vartija toimi täsmälleen niin kuin pitää.

## 3. Kaksi vartijaa, jotka vanhenivat oikeasta muutoksesta

Commit `fe900bd` teki värityskuvista häviöttömät 300 dpi:n mustavalkoiset ja PDF:istä
1-bittiset. Se on parannus — ja se muutti kaksi vartijaa punaiseksi, vaikka mikään ei
ollut rikki:

| vartija | oli | mitä tapahtui |
|---|---|---|
| `varityskuvat (P46)` | PDF ≥ 50 000 tavua | neljä luukkua (1, 2, 8, 16) keveni 44–49 kt:hon |
| osa 4 · tulostus | tulostettu arkki ≥ 300 kt | arkki keveni 260 kt:hon |

**Mitattu, ettei kyse ollut viasta:** jokainen neljästä PDF:stä on yksi sivu, yksi kuva,
2480 × 3508 px (A4 300 dpi), 1 bpc, ja kuvavirta on 98 % tiedostosta. Tulostettu arkki on
samoin yksi sivu, yksi kuva, A4-MediaBox, ja kuvavirta **99,3 %** tiedostosta. Ne ovat
pienempiä vain siksi, että viivapiirroksessa on vähemmän mustaa.

⛔ **Rajan laskeminen olisi ollut vaimennin:** seuraava pakkauksen parannus olisi vienyt
sen uudelleen, ja silloin joku laskisi sitä taas. Molemmat vartijat kysyvät nyt sitä mikä
merkitsee — **onko arkki A4 300 dpi:llä ja onko kuva siinä** — eivätkä sitä montako tavua
se sattuu olemaan. Tavuraja jäi vain tyngän tunnistamiseen (tyhjä 1-bittinen A4 on pari
kiloa; pienin aito 44 kt).

Tulostuskokeen uusi väite *«arkin kuva on vain N % tulostetusta tiedostosta»* on se, joka
oikeasti tarkoittaa «kuva upottui»: jos sivulta tulostuisi kalenterin näkymä, kuva olisi
pieni osa isompaa PDF:ää. Kaikki neljä uutta väitettä on todistettu mutaatiolla.

⚠️ Mitä tämä EI kata: osa 4 on mutaatiosarjan ulkopuolella, koska sarja lukee vain sivun
oman itsetestin tulosta. Tulostuksen väitteet on siis todistettu käsin eikä sarjassa.

## 4. Mitä odottaa koordinaattorilta

- **Luukku 6 aukeaa 6.12.** Sen tehtäväkuva `door_06_kansi.png` puuttuu yhä (P47 C:
  tehtävä on valmis ilman kuvaa, paikanpitäjä kertoo puutteesta). Samoin puuttuvat
  luukun 14 neljä kuvaa, 16 reseptikuva, 18 kaksi säkkikuvaa ja 19 sydänpohja — yhdeksän
  kaikkiaan, ja ne ovat `joulukoe`n osan 1 ainoa punainen.
- **Värityskuvien viivapiirrokset** luukuissa 6 ja 10–14 ovat yhä vanhoista jaksokuvista
  (P55:n oma huomio). Luukku 6 on ensimmäinen, jonka se koskee.

## 5. Mittaus

`Nimitormaykset: OK` · `Osa 1 · data: 🔴` (yhdeksän puuttuvaa kuvaa) ·
`Osa 2 · sivu: OK (5 826 väitettä)` · `Osa 3 · varasto: OK (13)` · `Osa 4 · tulostus: OK` ·
`Ankkurit: OK (60)`. Leimat **2026120402**.
