# Kuvatilaukset — mitä koodi odottaa (Code 2.12.2026)

Tämä korvaa `35_Puuttuvat_kuvat_mitattu_Codelta.md`:n listan siltä osin kuin
tehtävät on nyt rakennettu: **jokaisen kuvan tarkka tiedostonimi ja se, mitä
kuvassa on oltava, tiedetään nyt koodista eikä arvauksesta.**

Kaikki kuvat tuotetaan ChatGPT:llä ja pudotetaan kansioon

```
~/Downloads/Pizza_Love_Pizzatehtaan_kadonnut_sydan_Claude/kuvitukset/
```

`tyokalut/tarina.py` muuntaa ne webp-muotoon ja antaa oikean nimen itse.
**Puuttuva kuva on äänekäs:** generaattori tulostaa rivin `🔴 luukku N
tehtava.xkuva: kuva puuttuu: …` ja palauttaa 1, joten tilaamatta jäänyt kuva ei
voi jäädä huomaamatta. Tehtävät toimivat siihen asti varakuvalla, joka on
tarkoituksella väärän näköinen.

---

## 1. Mitä puuttuu — tilanne 2.12.2026 klo 16.40

🟢 **Kolme tilausta saapui tämän muistion kirjoittamisen aikana:** luukun 9
kuivunut sieni, luukun 11 vaaka kahtena osana ja luukun 12 venttiili kahtena
osana — sekä luukun 24 päiväkuva. Ne on mitattu käytössä (luku 2 kertoo mitä
niistä mitattiin) ja ne toimivat.

**Puuttuu vielä kahdeksan kuvaa, neljässä luukussa:**

| # | luukku | tiedostonimi | mitä kuvassa on oltava |
|---|---|---|---|
| 1 | 14 (14.12.) | `door_14_kuva_1…4.png` | **neljä valokuvaa samasta laatikosta** eri aikoina |
| 2 | 16 (16.12.) | `door_16_resepti.png` | **joulupizzan resepti kokonaisena**, repeämättä |
| 3 | 18 (18.12.) | `door_18_sakki.png` | **täytesäkki lukossa** |
| 4 | 18 | `door_18_sakki_auki.png` | **sama säkki auki** |
| 5 | 19 (19.12.) | `door_19_sydanpohja.png` | **sydämenmuotoinen pizzapohja** |

Luukku 22 odottaa **Markon päätöstä luvuista**, ei kuvaa
(ks. `15_Koordinaattorin_paatokset_30-11.md`).

### 🔴 YHDEKSÄS, JA SEN MÄÄRÄAIKA ON LÄHIN — luukku 6 (6.12.)

| # | luukku | tiedostonimi | mitä kuvassa on oltava |
|---|---|---|---|
| 6 | 6 (**6.12.**) | `door_06_kansi.png` | **säiliön kansi, joka laskeutuu alas** |

⚠️ **Tämä puuttui tästä tilauksesta kokonaan.** Se on `41_Coden_piirrokset_tarkistus_Codelta.md`:n
§6-taulukossa merkitty 🔴:ksi, mutta sitä ei ollut koskaan kirjoitettu tilaukseksi — eli kuva,
jonka määräaika on lähin, oli ainoa jota kukaan ei ollut pyytänyt. Kansi on tällä hetkellä
`linear-gradient(#b9ae9c, #8e8373)`, eli Coden piirtämä harmaa liukuväri.

**Mitä kansi tekee:** luukun 6 tehtävässä (`TEHTAVAT.imurit`) apinat imevät tomaatteja
säiliöstä, ja **kansi laskeutuu peittämään lopputuloksen** — jos jäljelle jääneet jäisivät
näkyviin, lapsen ei tarvitsisi päätellä mitään. Kansi siis liukuu **ylhäältä alas** ja peittää
säiliön kokonaan.

**Mitat mitattu elävältä sivulta 3.12.2026** (`?kaikki=1&avaa=6`):

| | leveys × korkeus |
|---|---|
| puhelin (375 px) | 285 × 96 CSS-pikseliä |
| työpöytä (1024 px) | 542 × 84 CSS-pikseliä |
| **tarvittava lähdekuva** | **vähintään 1100 × 300 px** (DPR 2, ja korkeutta varalle) |

**Kolme vaatimusta, jotka seuraavat liikkeestä — nämä ratkaisevat toimiiko kuva:**

1. **Alareuna on se, joka johtaa.** Kuva kiinnitetään alareunastaan (`background-position:
   bottom`), koska kannen alahuuli liikkuu edellä kun kansi laskeutuu. Piirrä siis **selvä
   alareuna**: huuli, lista tai tiiviste.
2. **Yläosa jää usein piiloon ja se on tarkoitus.** Kun kansi on puoliksi kiinni, vain
   alaosa näkyy. Yläosan on siis jatkuttava neutraalina — **ei logoa, ei tekstiä, ei
   kuviota joka katkeaa** kesken liikkeen.
3. **Leveys venyy 285 → 542 px.** Kuva skaalataan leveyssuunnassa (`100% auto`), joten
   **pystysuorat raidat tai saumat venyvät**. Vaakasuora rakenne (listat, poimutus) kestää
   venytyksen, pystysuora ei.

**Tyyli:** sama kuin tehtaan muissa osissa — ei fotorealismi vaan Pizza Loven piirrostyyli.
Säiliö on tehtaan laite, joten metalli tai pahvi sopii; väri saa olla nykyistä harmaata
lämpimämpi, kunhan **tomaatit eivät näy läpi** (kannen on peitettävä täysin).

⚠️ **Tehtävä toimii ilman kuvaa**, kuten muutkin: liukuväri jää siihen asti. Kun
`door_06_kansi.png` pudotetaan `kuvitukset/`-kansioon, `tarina.py` muuntaa sen ja kansi
vaihtuu kuvaksi ilman koodimuutosta.

⚠️ **Kaikki viisi tehtävää TOIMIVAT jo ilman kuvaa.** Luukuissa 18 ja 19 on
tahallaan väärän näköinen varakuva, luukuissa 14 ja 16 lukee *«kuva tulossa»*
— puuttuva kuva ei siis näytä rikkinäiseltä koneistolta, eikä kuvan saapuminen
vaadi enää koodimuutosta.

## 2. Yksityiskohdat, jotka koodi vaatii

⚠️ Nämä eivät ole tyylitoiveita vaan **ehtoja, joita ilman tehtävä näyttää
rikkinäiseltä**. Jokainen on johdettu siitä, mitä koodi kuvalla tekee.

### Kaikille yhteinen

- **PNG, läpinäkyvä tausta.** Jokainen näistä asetetaan jonkin päälle tai
  kierretään; valkoinen laatikko kuvan ympärillä näkyisi.
- **Neliön muotoinen kuva-ala ja kohde keskellä.** Koodi asettaa kuvat
  `object-fit: contain` -tilaan, joten tyhjä marginaali on kuvan sisällä eikä
  koodissa.
- **Sama kuvitustyyli kuin päiväkuvissa** (paksu ääriviiva, lämmin väri).

### 🟢 Luukku 9 — kuivunut herkkusieni (saapunut 2.12.)

Hyllyllä on kaksikymmentä sientä, joista **viisi on kuivunut käyttökelvottomiksi**.
Tuore sieni on olemassa oleva täytekuva `tayte-08`; kuivunut on sen pari.

- **Saman kokoinen ja samassa asennossa kuin `tayte-08`**, jotta ero on
  *kunto* eikä koko tai kuvakulma.
- Kuivuneen on oltava tunnistettavissa **kuvasta, ei väristä**: kutistunut
  lakki, käpristyneet reunat, kuiva pinta. ⛔ Älä tee siitä pelkkää harmaata
  versiota — harmaa luetaan «pois käytöstä», ei «kuivunut», ja lapsen on
  ymmärrettävä *miksi* sitä ei voi käyttää.
- **Edelleen sieni.** Se jää hyllylle näkyviin: se on se, mikä ei riittänyt.

### 🟢 Luukku 11 — pizzavaaka kahtena osana (saapunut 2.12.)

Koodi **kiertää vipua** sen mukaan, kumpi puoli painaa, ja pitää jalustan
paikallaan. Yksi kuva ei kelpaa: koko vaa'an kiertäminen kallistaisi myös
jalustan, ja kuva näyttäisi kaatuvalta eikä punnitsevalta.

`door_11_vaaka.png` — **jalusta**: jalka, pylväs ja nivelen kohta. Vipua EI.

`door_11_vipu.png` — **vipu ja kupit**:
- **nivel tasan kuva-alan keskellä** (koodi kiertää `transform-origin: 50% 50%`),
- **vipu vaakasuorassa** (tasapaino on nolla astetta),
- **kaksi kuppia**, yksi kummassakin päässä, symmetrisesti,
- kupit **tyhjinä ja ylhäältä avoimina**: koodi asettaa niihin täytekuvat.

📐 **Mitattu saapuneesta kuvasta** (alfakanavasta, `tehtavat.json` →
`kupit`): kupin keskipiste on **17,8 % / 82,0 %** leveydestä ja **80 %**
korkeudesta. Arvio oli 70 %, ja sillä kala roikkui ketjussa kupin yläpuolella.
**Kuvaa ei siis sovitettu koodiin — koodi sovitettiin kuvaan.**

### 🟢 Luukku 12 — lämpöventtiili kahtena osana (saapunut 2.12.)

Koodi **kääntää vipua neljänneskäännöksen**: vaakasuora on kiinni, pystysuora on
auki. Ero on asennossa, ei värissä.

`door_12_venttiili.png` — **runko**: putken pää, laippa, pultit. Vipua EI.

`door_12_vipu.png` — **vipu yksin**:
- **selvästi suuntainen** (kahvallinen vipu, ei pyöreä käsipyörä): pyörä
  näyttäisi käännettynä samalta,
- **vaakasuorassa**, akseli **tasan kuva-alan keskellä**,
- ⚠️ ei nuolta eikä tekstiä: sama syy kuin luukun 4 nupissa.

Tehtaan talvi näkyy päiväkuvassa, joten venttiiliin **ei tarvita huurretta** —
ja jos siihen tulee jäätä, se lupaisi sulattamista, jota koodi ei tee.

### Luukku 14 — neljä valokuvaa samasta laatikosta

Lapsi järjestää kuvat **vanhimmasta uusimpaan** ja etsii piirteen, joka
**toistuu jokaisessa**: pieni, vino pahvikulma.

`door_14_kuva_1.png` … `door_14_kuva_4.png`, numero = **oikea aikajärjestys**
(1 = vanhin).

- **Sama laatikko** jokaisessa: sama muoto, samat mittasuhteet.
- **Ikä näkyy ja on yksikäsitteinen**: kuvassa 1 sydän on kirkkaan punainen ja
  pahvi uutta; kuvassa 4 sydämestä on jäljellä vain pieniä punaisia kohtia
  (tarinan sanoin) ja pahvi on kulunut. Kuvat 2 ja 3 siltä väliltä niin, että
  **järjestyksen voi päätellä kulumisesta** — ei päivämäärästä, ei tekstistä.
- **Pieni, vino pahvikulma jokaisessa kuvassa**, ja **eri kohdassa kuvaa**,
  jotta se on etsittävä. Sen on oltava sama tunnistettava yksityiskohta:
  taittunut kulma, joka kääntyy hiukan ulospäin.
- **Valokuvan näköinen**: vaalea reunus ja hieman kellastunut sävy erottavat ne
  kalenterin muista kuvista — nämä ovat *kuvia kuvassa*.
- ⚠️ **Ei vuosilukuja eikä tekstiä.** Teksti olisi vastaus, ja se kertoisi
  järjestyksen ilman katsomista.

⚠️ Kulman kohta jokaisessa kuvassa mitataan ja kirjataan dataan, kuten luukun 11
kupit. Kerro siis vain, että kulma on eri paikassa — ei missä.

### Luukku 16 — resepti kokonaisena

**Yksi kuva, jonka KOODI repii paloiksi.** Erillisinä palakuvina reunat eivät
osuisi yhteen; rajauksina ne osuvat aina.

`door_16_resepti.png`:
- **koko paperikäärö levitettynä**, suorassa, kokonaisena ja **repeämättä**,
- **teksti epäselvänä tai käsialamaisena**: lapsi kokoaa muodoista ja kuvioista,
  ei lue; ⛔ eikä kuvassa saa lukea yhtään täytettä (tarinan oma käänne on se,
  ettei reseptissä lue täytteitä),
- **kuvioita reunoilla ja keskellä** (koristereunus, sinetti, tahroja) — niistä
  lapsi näkee, mikä pala jatkaa mitäkin,
- **reunaan asti täynnä**, ei tyhjää marginaalia: tyhjä palanen on arvoitus,
  jota ei voi ratkaista.

**Tarkennus P54:n jälkeen (3.12.2026).** Sama kuva näkyy nyt KAHDESSA roolissa:
palojen kuvana täysin värein **ja** kokoamisalustan pohjana **harmaana, 22 %:n
peitolla**. Siitä seuraa kolme mitattavaa vaatimusta:

| | |
|---|---|
| **suhde 3 : 4** | alusta on `aspect-ratio: 3/4`, ja kuva venytetään siihen (`100% 100%`). Toisen muotoinen kuva vääntyy |
| **leveys ≥ 720 px** | alusta on enintään 230 CSS-pikseliä leveä, ja kolminkertaisella näyttötiheydellä se on 690 px. 720 × 960 riittää |
| **tummat viivat, vaalea paperi** | harmaana ja 22 %:n peitolla jäljelle jäävät vain tummimmat viivat. Iso tumma pinta muuttuu harmaaksi möykyksi, eikä lapsi erota palojen paikkoja. ⛔ Ei tummaa taustaa, ei täyteväritystä laidasta laitaan |

**Siihen asti luukussa 16 ei ole reseptiä** (P47 C): alustalla ja paloilla on
«kuva tulossa» -raidoitus ja yläpuolella lukee *reseptikuva tulossa*. Tehtävä
toimii, mutta mikään ruudulla ei esitä reseptiä. Kuvan saapuminen riittää — koodi
ei vaadi muutosta, ja tiedoston nimi on `luukku-16-resepti.webp`.

### Luukku 18 — täytesäkki kahdessa tilassa

`door_18_sakki.png` — säkki **suu sidottuna ja riippulukko kiinni**.
`door_18_sakki_auki.png` — **sama säkki auki**, täytteitä näkyvissä, lukko poissa.

- **Sama säkki, sama kuvakulma, sama koko ja sama valo** molemmissa. Koodi
  vaihtaa vain kuvan; jos säkki liikahtaa, se näyttää vaihtuvan toiseksi.
- Ero on **lukko ja suu**, ei väri eikä asento.
- Säkkejä on ruudulla kymmenen vierekkäin, joten kuvan on toimittava **pienenä
  (noin 60 px)**: iso lukko, selvä silhuetti.

### Luukku 19 — sydämenmuotoinen pizzapohja

`door_19_sydanpohja.png`:
- **sydämeksi muotoiltu pizzapohja** samassa tyylissä kuin `pizzapohja.webp`,
- **paistettu ja juustoinen**: koodi asettaa päälle täytteet (tomaatti ja
  oliivi), joten pohjan on näytettävä valmiilta alustalta,
- ⚠️ **ei täytteitä valmiina kuvassa** — ne ovat lapsen asetettavia,
- sydämen on **mahduttava neliöön** reunoja koskematta: täytteet asetellaan
  ympyrän kaavalla, joten kärki ei saa olla aivan kuvan reunassa.

### 🟢 Luukku 24 — päiväkuva (saapunut 2.12.)

Viimeinen puuttunut päiväkuva. **Kaikki 24 päiväkuvaa ovat nyt olemassa.**

---

## 3. Mitä EI tarvita

Nämä harkittiin ja jätettiin tilaamatta, jotta niitä ei tehdä turhaan:

| ei tilata | miksi |
|---|---|
| `sieni-murut` (luukku 9) | kuivunut sieni **jää hyllylle** eikä murene: se on se, mikä ei riittänyt |
| venttiilin huurre/jää (luukku 12) | lupaisi sulattamista; tarina sanoo «avata», ja koodi kääntää vivun |
| luukun 16 palakuvat erikseen | koodi repii yhden kuvan, jolloin reunat osuvat aina |
| luukun 21 reki | hyllyt ja pizzat tehdään samalla kuvakielellä kuin luukun 24 reki |
| luukun 23 todistekortit | kortit ovat **rajauksia joulukuun omista päiväkuvista** |
| luukun 15 palat ja lautaset | pizzan pala on muoto eikä esine; sama geometria kuin luukun 8 jakotehtävässä |

---

## 4. Huomio, joka kuuluu Markolle

Luukun 23 todistekortit ovat **noin 62 px leveitä rajauksia** vilkkaista
päiväkuvista, ja mitattuna ne erottuvat toisistaan huonosti — kortin merkitys
tulee käytännössä sen alla olevasta lauseesta. Se toimii, mutta jos korteista
halutaan tunnistettavia, se vaatii **kuusi tiukempaa rajausta** (yksi hahmo tai
esine per kortti). Se on kuvatyötä, ei koodia, joten se on tilauskysymys.
