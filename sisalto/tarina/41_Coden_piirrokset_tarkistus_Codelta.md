# Coden piirrokset: koko kalenterin tarkistus (P47 B)

Tilaus: P47 B (Marko 3.12.2026 klo 18.45). *«Luukuissa ei ole Coden piirtämää
grafiikkaa ilman Markon erillistä lupaa.»* Tämä on Coden oma tiedosto; päätökset
kuuluvat koordinaattorille ja Markolle.

Mitattu 3.12.2026. Luukku 4 oli korjattu ennen tätä mittausta (P47 A, commit
`af98ef1`), joten se näkyy tässä jo kuvina.

---

## 1 · Miten tämä mitattiin — ja mitä menetelmä EI näe

Mittaus tehtiin **ruudulta, ei lähdekoodista**: selain avasi kaikki 24 luukkua
(`?kaikki=1&oma=1`), eteni jokaisen tehtävän läpi ja luki jokaisesta
`.vuoro`-alueesta sen, mitä selain oikeasti piirsi. Lähdekoodi olisi kertonut,
mitä siellä lukee; `getComputedStyle` kertoo, mitä ruudulla on.

⚠️ **Ensimmäinen luotaimeni oli sokea, ja se on kirjattava.** Se etsi
liukuvärejä, katkoviivoja ja SVG-muotoja — ja ohitti **tasaväriset CSS-muodot**.
Luukun 7 paperi, jonka P47 itse nimeää, jäi siltä näkymättömäksi: luotain
raportoi luukusta 7 **nolla koodigrafiikkaa**. Toinen yritys hylkäsi sen
uudelleen, koska paperissa on tekstiä ja suodatin kielsi «tekstilaatikot».

> **Suodatin, joka on liian leveä, ei tuota melua vaan hiljaisuutta.**
> Jos olisin lukenut sen nollan tulokseksi, tämä raportti olisi antanut luukulle
> 7 puhtaat paperit juuri siitä viasta, jota vastaan se kirjoitettiin.

Siksi menetelmä vaihdettiin: selain keräsi **jokaisen luokkanimen** jokaisen
luukun tehtäväalueelta (ei suodatusta), ja luokat luokiteltiin
`kalenteri.css`:ää vasten koneellisesti — piirtääkö sääntö (tausta, liukuväri,
reuna, pyöristys, varjo, rajaus) vai asetteleeko se vain.

**Mitä tämäkään ei näe:**
- Inline-tyylit, jotka JS asettaa ajossa ilman luokkaa.
- Pseudoelementit (`::before`, `::after`) löytyvät vain, koska luin ne käsin —
  luokkahaku ei erota niitä.
- Luukut, joiden tehtävä ei auennut ajurilleni loppuun asti. Jokaisesta
  luukusta saatiin tehtäväalue; **luukku 22 on ainoa, jossa tehtäväalueella ei
  ole mitään grafiikkaa** (sen luvut ovat yhä päättämättä).
- Käyttöliittymä on rajattu pois P47:n mukaisesti: `vuoro__*`, `palaute`,
  `nappi`, `valinnat`/`valinta`, `sailyta`, `zoomnappi`, `summa`.

---

## 2 · Taulukko luukuittain

«Lähde» kertoo, mistä lapsen näkemä tehtäväosa tulee. **Kehys** = pyöristetty
laatikko tai alusta, joka pitää kuvia sisällään; se ei esitä mitään esinettä.
**Piirros** = koodilla tehty esine tai pinta, jonka lapsi näkee osana tarinaa.

| # | tehtävän näkyvät osat | lähde | korjattava |
|---|---|---|---|
| 1 | lyhty, lyhty palaen, kappalekuva | `lyhty-tehtava.webp`, `lyhty-tehtava-palava.webp`, `luukku-01.webp` | — |
| 1 | löytöpisteen ympyrä, lyhdyn hehku | piirros (ks. §4 harkittavat) | harkittava |
| 2 | 10 täytettä, pizzapohja | `tayte-01…10.webp`, `pizzapohja-tyhja.webp` | — |
| 2 | täytesirun kehys (`.tayte`) | kehys | — |
| 3 | — (pelkkä valintatehtävä) | — | — |
| 4 | pohjat, palat, holvin nuppi | `pizzapohja-tyhja.webp`, `pizzapohja.webp` (rajaus), `luukku-04-nuppi.webp` | **tehty 3.12.** |
| 5 | täytteet, pohja | kuvat | — |
| 6 | **säiliön kansi** (`.sailio__kansi`) | odottaa kuvaa `door_06_kansi.png`; liukuväri siihen asti | 🟡 **tilattu 3.12., kytketty** |
| 6 | säiliö (`.sailio`), tomaatit | kehys; `tayte-02.webp` | — |
| 7 | paperi ja sen rivit (`.paperi`) | `luukku-07-paperi-yla.webp` + `-ala.webp`, vaakarepeämä (P53) | ✅ 3.12.2026 |
| 7 | kappalekuva, löytöpisteet | `luukku-07.webp`; piirros (harkittava) | — |
| 8 | pizza ja sen palat (`.jako`) | `luukku-08-pala.webp`, alfa rajaa palan; viiva ja kahva jäävät | ✅ 3.12.2026 |
| 9 | hylly (`.hylly`) | kehys — ei esitä esinettä (**P54**, ei kuvatilausta) | — |
| 9 | sienet, kuivunut sieni, minipohjat | `tayte-08.webp`, `luukku-09-kuivunut.webp`, `pizzapohja-tyhja.webp` | — |
| 10 | täytteet, pohjat, valmis pizza | kuvat | — |
| 11 | vaa'an jalusta ja vipu, täytteet | `luukku-11-jalusta.webp`, `luukku-11-vipu.webp`, täytekuvat | — |
| 11 | vaa'an kupit (`.vaaka__kuppi`) | kehys *(ei piirros — ks. §5)* | — |
| 12 | venttiilin runko ja vipu | `luukku-12-runko.webp`, `luukku-12-vipu.webp` | — |
| 13 | — (pelkkä valintatehtävä) | — | — |
| 14 | aikajanan paikat (`.aikajana__paikka`) | käyttöliittymä — katkoviiva sanoo «tähän tulee jotain» (**Marko 3.12.**) | — |
| 14 | **puuttuvan kuvan paikka** (`.kuvapuuttuu`) | **piirros:** liukuväri | poistuu kuvien myötä |
| 14 | 4 valokuvaa + pahvinkulma | **puuttuu** (`door_14_kuva_1…4.png`) | 🔴 kuvatilaus |
| 15 | lautanen (`.lautanen`) | käyttöliittymä — sama katkoviivakuvio (**Marko 3.12.**) | — |
| 15 | **pöytä ja kiilat** (`.poyta`, `kiilakuva()`) | **piirros:** SVG | 🔴 ennen 15.12. (P46) |
| 16 | reseptilehti | **puuttuu** (`door_16_resepti.png`) | 🔴 kuvatilaus |
| 16 | reseptin palat (`.resepti__palakuva`) | **rajaus reseptikuvasta** — sallittu (7b) | — |
| 16 | **reseptin aukko** (`.resepti__aukko`) | **tehty 3.12.** harmaa laatikko poistettu, pohjana himmeä reseptikuva (**P54**) | ✅ odottaa kuvaa |
| 17 | täytteet | kuvat | — |
| 18 | **säkin runko ja auki-tila** | **puuttuu** (`door_18_sakki.png`, `door_18_sakki_auki.png`) | 🔴 kuvatilaus |
| 18 | pizzapohjat | kuvat | — |
| 19 | **sydänpohja** | **puuttuu** (`door_19_sydanpohja.png`) | 🔴 kuvatilaus |
| 19 | täytteet, pohja | kuvat | — |
| 20 | täytteet, pohjat | kuvat | — |
| 21 | **hyllylauta** (`.hyllyt__hylly`) | **piirros:** `background:#d8894…` + ruskea alareuna | 🔴 ennen 21.12. |
| 21 | hyllypaikat (`.hyllyt__paikka`) | käyttöliittymä — sama katkoviivakuvio (**Marko 3.12.**) | — |
| 22 | — (tehtäväalueella ei grafiikkaa) | — | luvut yhä päättämättä |
| 23 | 6 todistekuvaa | `luukku-09/11/15/16/18/19.webp` | — |
| 23 | todistelokero (`.todisteet__lokero`) | käyttöliittymä — sama katkoviivakuvio (**Marko 3.12.**) | — |
| 24 | täytteet, pohjat, valmis pizza | kuvat | — |

---

## 3 · Mitä P47 ei vielä tiennyt — viisi uutta löydöstä

P47 nimesi ennalta luukut 7, 8, 15, 14 ja 21. Mittaus löysi viisi lisää, ja
yksi niistä on kiireellisin koko listalla:

1. 🔴 **Luukku 6 · säiliön kansi.** `.sailio__kansi` on harmaa liukuväri, joka
   liukuu alas ja peittää tomaatit. Se on **liikkuva esine kokonaan koodilla
   piirrettynä** — ei kehys vaan kansi. **Luukku aukeaa 6.12., eli tämä on
   listan kiireellisin.** Mitattu arvo: `linear-gradient(rgb(185,174,156),
   rgb(142,131,115))`.
2. 🔴 **Luukku 21 · hyllylauta.** P47 nimesi vain katkoviivapaikat, mutta
   `.hyllyt__hylly` piirtää itse **ruskean hyllylaudan** (tausta + 3 px ruskea
   alareuna). Paikat ja lauta on tilattava yhtenä kuvana, tai lauta erikseen.
3. 🟡 **Luukku 23 · todistelokero.** `.todisteet__lokero` on sama
   katkoviivakuvio kuin luukuissa 14 ja 21. Kuuluu samaan päätökseen.
4. 🟡 **Luukku 9 · hylly.** `.hylly` on pyöristetty beige pinta sienten alla.
   Lievin tapaus: se lukee enemmän alustana kuin esineenä, mutta sen nimi on
   hylly ja lapsi näkee sen pintana.
5. 🟡 **Luukku 16 · reseptin aukko.** `.resepti__aukko` on tasavärinen laatikko
   siinä kohdassa, josta pala puuttuu. Reseptin palat itse ovat **rajauksia
   reseptikuvasta**, mikä on 7b:n mukaan oikein — vain aukko on piirretty.

---

## 4 · Harkittavat: ovatko nämä grafiikkaa vai käyttöliittymää?

Nämä ovat koodilla piirrettyjä, mutta ne eivät esitä esinettä. Koodi ei voi
ratkaista tätä rajaa — Marko ratkaisee.

| missä | mikä | Coden näkemys |
|---|---|---|
| 1, 7 | `.loytopiste` — läpikuultava ympyrä kuvan päällä | **käyttöliittymä:** se kertoo, mihin voi painaa, eikä esitä mitään |
| 1 | `.tehtavalyhty::after` — hehku lyhdyn takana | **tehoste**, ei esine (32_ §8 sallii liikkeen ja tehosteet) |
| 4 | `.saadin::before` — rengas nuolinapin ympärillä | **käyttöliittymä**, ja P47 kohta 6 jättää holvin ennalleen |
| 14 | `.kuvapuuttuu` — liukuväri puuttuvan kuvan paikalla | **väliaikainen**: poistuu, kun 4 valokuvaa saapuvat |

---

## 5 · Yksi oma lukemani oli väärin

Ensimmäisessä luokittelussa merkitsin **luukun 11 vaa'an kupit** piirroksiksi.
Ne eivät ole: `.vaaka__kuppi` on pelkkä `display:flex`-asettelu, ja taustan toi
mukaan alisääntö `.vaaka__kuppi .tayte__arvo`, jonka luokittelijani laski
emoluokalle. Vaa'an jalusta ja vipu ovat kuvia, kupit ovat näkymättömiä.

Tarkistin sen lukemalla säännön, en luottamalla taulukkoon — ja se on syy,
miksi §2:n rivit on luettu säännöistä eikä luokittelijan tulosteesta.

---

## 6 · Kuvatilaukset koordinaattorille

Kiireysjärjestyksessä. **Mitään ei piirretä tilalle odotellessa** (P47 C).

| mihin mennessä | luukku | mitä tarvitaan |
|---|---|---|
| **6.12.** | 6 | **Säiliön kansi** omana kuvanaan (liukuu alas, joten se on oma kuvansa säiliöstä). Säiliö itse voi jäädä kehykseksi tai tulla samalla. |
| 7.12. | 7 | ⚠️ **EI OLE KUVATILAUS.** `door_07_paperi.png` on ollut levyllä 2.12. alkaen; se on vain kytkemättä (`tehtavat.json`issa ei ole kenttää, joten `tarina.py` ei muunna sitä). Coden työtä. |
| 8.12. | 8 | ⚠️ **EI OLE KUVATILAUS.** `door_08_pala.png` on ollut levyllä 2.12. alkaen, kytkemättä. Coden työtä — sama kuva myös luukun 15 kiiloihin. |
| 9.12. | 9 | **Hylly** (`.hylly`, nyt pyöristetty beige pinta). ⚠️ Tämä puuttui tästä taulukosta ensimmäisessä versiossa, vaikka luukkutaulukko merkitsi sen 🟡 ennen 9.12. |
| 14.12. | 14 | `door_14_kuva_1…4.png` + pahvinkulma (jo tilattu); lisäksi päätös aikajanan paikoista |
| 15.12. | 15 | **lautanen** (`.lautanen`) tarvitaan; kiiloihin `door_08_pala.png`, joka on jo levyllä |
| 16.12. | 16 | `door_16_resepti.png` — koodi on valmis, kuva puuttuu. Siihen asti alustalla lukee «reseptikuva tulossa» |
| 18.12. | 18 | `door_18_sakki.png`, `door_18_sakki_auki.png` (jo tilattu) |
| 19.12. | 19 | `door_19_sydanpohja.png` (jo tilattu) |
| 21.12. | 21 | **hyllylauta** ja hyllypaikat |
| 23.12. | 23 | todistelokero — sama päätös kuin 14 ja 21 |

Katkoviivapaikat (14, 21, 23) ovat **yksi päätös kolmessa paikassa**: ne ovat
sama kuvio, ja jos ne tilataan erikseen, kolme eri näköistä paikkaa päätyy
kolmeen luukkuun.

---

## 7 · Mitä EI ole mitattu

- **Ei ole mitattu, miltä nämä näyttävät Markon puhelimella.** Mittaus on
  päättömässä Chromessa 375 × 812.
- **Ei ole mitattu, mitkä piirrokset lapsi oikeasti huomaa.** Taulukko kertoo,
  mikä on piirretty — ei sitä, mikä pistää silmään.
- **Luukku 22:n tehtävä on tyhjä** tältä osin, koska sen luvut ovat yhä
  päättämättä. Jos siihen tulee grafiikkaa, se on tarkistettava erikseen.
- **Vartijaa koko vikaluokalle ei ole.** Luukulla 4 on nyt oma väitteensä
  («pala ei ole kuva», «pohjassa on koodilla piirretty muoto»), mutta muille
  luukuille vastaavaa ei kirjoitettu — se vaatisi luettelon siitä, mikä kussakin
  luukussa on sallittua, ja luettelo vanhenisi jokaisen kuvatilauksen myötä.
  Suositus: kirjoitetaan vartija vasta, kun kuvat ovat paikallaan, jolloin
  sääntö on «tehtäväalueella ei ole piirrettyä muotoa» ilman poikkeuslistaa.
