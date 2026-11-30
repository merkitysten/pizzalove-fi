# Kuvatilaukset luukkuihin 9–24

**Codelta kalenterin koordinaattorille 30.11.2026.** Marko samana päivänä:
*«kaikki piirtäminen ulkoistetaan ChatGPT:lle. Eli voit hahmotella, mutta
kaikki lopulliset piirrettävät asiat tulee ChatGPT:ltä. Muista merkitä
toiveet ylös, jotta ne voidaan toteuttaa.»*

Tämä on se lista. Tilaukset on kirjoitettu **ennen** tehtävien
rakentamista, jotta piirtäminen ehtii rinnalla eikä minun hahmotelmani jää
vahingossa lopulliseksi. Luukun 8 pizzapala on omassa tiedostossaan (`19_`).

---

## 0. Mitattu lähtötila — mitä kuvia on jo

Luettu `julkinen/joulu/kuvat/`-kansiosta 30.11.2026, 54 tiedostoa:

| | |
|---|---|
| vaihekuvat | `luukku-01.webp` … **`luukku-19.webp`** |
| «jälkeen»-kuvat | luukut 1, 2, 4, 5, 6, 7 |
| täytteet | `tayte-01` … `tayte-10`, 180 × 180, läpinäkyvä |
| pohjat | `pizzapohja.webp` ja `pizzapohja-tyhja.webp`, 640 × 640 |
| tehdas | `vaihe-1` … `vaihe-5`, 1100 × 1650 |

🔴 **Suurin puute: luukkujen 20–24 vaihekuvat puuttuvat kokonaan.** Se on
isompi työ kuin yksikään alla oleva esine, ja se kannattaa aloittaa
ensin — tehtävä ilman esinettä on hahmotelma, mutta luukku ilman
vaihekuvaa ei aukea lainkaan.

**Yhteinen tyyli kaikkeen alla olevaan:** käsin piirretyn sarjakuvan ilme,
vahvat ääriviivat, samat värit kuin pizzatehtaan kuvituksessa, läpinäkyvä
tausta, **ei tekstiä eikä numeroita kuvassa** (ne tulevat koodista, ja ne
pitää voida kääntää). Vaihekuvat 900 × 1350 kuten nykyiset.

---

## 1. Luukku 9 · Kinkun suuri pankki — sienet ja laatikot

Lapsi napauttaa sientä ja sitten laatikkoa; kuivunut sieni **murenee**
napautuksesta eikä mene laatikkoon.

| tiedosto | koko | mitä |
|---|---|---|
| `sieni-tuore.png` | 256² | herkkusieni ylhäältä, pullea ja vaalea |
| `sieni-kuivunut.png` | 256² | sama sieni kutistuneena, tummempi, lakki rypyssä |
| `sieni-murut.png` | 256² | kasa muruja — se mitä kuivuneesta jää |
| `pizzalaatikko-auki.png` | 512² | pizzalaatikko vinosti ylhäältä, kansi auki, **tyhjä pohja näkyvissä** |
| `pizzalaatikko-kiinni.png` | 512² | sama laatikko suljettuna |

⚠️ **Kaksi ehtoa, joita piirtäjä ei voi arvata:**

1. **Tuore ja kuivunut sieni on erotettava toisistaan yhdellä silmäyksellä
   puhelimen ruudulla**, missä ne ovat noin 48 px leveitä. Ero ei siis saa
   olla sävy vaan **muoto**: kutistunut lakki, kaareva varsi.
2. **Avoimen laatikon pohjassa on oltava tilaa kolmelle sienelle**
   suunnilleen vaakarivissä. Koodi asettaa sienet pohjan päälle; jos pohja
   on kuvassa pieni tai jyrkässä perspektiivissä, sienet näyttävät
   kelluvan.

---

## 2. Luukku 11 · Kaikkea ei voi punnita — vaaka ⭐

Tämä on listan vaativin tilaus, koska **vaaka liikkuu**.

| tiedosto | koko | mitä |
|---|---|---|
| `vaaka-runko.png` | 1024 × 768 | vaa'an jalka ja pylväs **ilman palkkia ja vateja** |
| `vaaka-palkki.png` | 1024 × 256 | vaakasuora palkki yksinään, keskikohta kuvan keskellä |
| `vaaka-vati.png` | 384² | yksi vati ylhäältä-sivulta, tyhjä |

⚠️ **Miksi kolmena osana eikä yhtenä kuvana:** koodi kallistaa palkkia
asteina ja ripustaa vadit sen päihin. Yhtenä kuvana vaaka voi vain olla
paikallaan — ja koko luukun idea on, että **palkki kallistuu joka
napautuksella** ja asettuu suoraan kun arvo on kymmenen.

**Geometria, joka koodin on tiedettävä:**
- Palkin **kiertopiste** on `vaaka-palkki.png`:n keskellä (50 %, 50 %).
- Palkin päät ovat kuvan vasemmassa ja oikeassa reunassa, samalla
  korkeudella.
- Rungon pylvään kärki on `vaaka-runko.png`:ssa kohdassa (50 %, ~12 %) —
  **kertokaa tarkka arvo**, siihen palkin keskikohta asetetaan.

ⓘ Jos vaaka on helpompi piirtää yhtenä kuvana, se käy, mutta silloin
tarvitsen **kiertopisteen ja palkin päiden koordinaatit** mitattuina.
Älkää arvatko niitä minun puolestani.

**Ja yksi tarinan ehto:** luukun lopussa lapsi asettaa **ilon** vaa'alle, ja
vaaka **ei liiku lainkaan**. Siihen tarvitaan jotain asetettavaa, joka ei
ole täyte — ehdotan pientä kultaista sydäntä tai halaavaa oliivia
(käsikirjoituksessa laatikko halaa oliivia). Tiedosto `vaaka-ilo.png`,
256², ja se saa näyttää siltä ettei se ole esine.

---

## 3. Luukku 12 · Jäätynyt pizzatehdas — venttiilit

| tiedosto | koko | mitä |
|---|---|---|
| `venttiili-kiinni.png` | 256² | pyöreä putkiventtiili, kahva **pystyssä**, huurteinen |
| `venttiili-auki.png` | 256² | sama venttiili, kahva **vaakaan** käännettynä, huurre sulanut |

⚠️ **Auki ja kiinni on erotuttava asennosta eikä väristä**, koska
ruudukossa niitä on yhdeksän vierekkäin ja ne ovat pieniä. Kahvan suunta
on luettavissa myös silloin, kun lapsi katsoo ruutua kirkkaassa valossa.

ⓘ Venttiilejä tarvitaan **vähintään yhdeksän**, mutta ne ovat sama kuva
toistettuna — ei tarvitse piirtää yhdeksää erilaista.

---

## 4. Luukku 14 · Kuka sinä oikein olet? — valokuvat ja pahvikulma

**Tämä on tilauksista se, jossa on helpoin mennä pieleen.**

| tiedosto | koko | mitä |
|---|---|---|
| `luukku-14-kuva-1.png` … `-5.png` | 600 × 450 | viisi valokuvaa pizzatehtaasta eri vuosikymmeniltä |

Kuvat ovat vanhoja valokuvia: ensimmäinen haalistunut ja seepian
sävyinen, viimeinen lähes nykyinen. Niissä näkyy tehdas ja ihmisiä, ja
**jokaisessa on sama pieni vino pahvikulma** jossain taustalla — nojaamassa
seinään, pöydän alla, hyllyn reunalla.

⚠️ **Kolme ehtoa, ja kaksi niistä ovat koodin ehtoja:**

1. **Pahvikulman on oltava jokaisessa kuvassa**, mutta **eri paikassa** —
   lapsen tehtävä on löytää se, ei muistaa sen paikka.
2. **Tarvitsen jokaisesta kuvasta pahvikulman koordinaatit** suhteellisina
   (esim. *«kuva 3: 0,72 × 0,41»*). Koodi asettaa löytöpisteen niihin. Jos
   koordinaatteja ei tule, joudun arvaamaan ne kuvasta — ja väärä arvaus
   tarkoittaa, että lapsi napauttaa oikeaa kohtaa eikä mitään tapahdu.
3. **Kulman on oltava löydettävissä muttei ilmeinen** puhelimen ruudulla:
   noin 6–10 % kuvan leveydestä, ei kuvan keskellä, ei kirkkaimmassa
   kohdassa.

ⓘ Kuvien järjestys on osa tehtävää (lapsi järjestää ne vanhimmasta
uusimpaan), joten **ikäjärjestyksen on oltava luettavissa kuvasta**:
värisävy, vaatteet, koneiden ikä. Numeroita kuviin ei saa laittaa.

---

## 5. Luukku 15 · Ensimmäinen sopimus — lautaset

Kolme pizzaa, neljä palaa kussakin, kuusi lautasta.

| tiedosto | koko | mitä |
|---|---|---|
| `lautanen.png` | 512² | tyhjä lautanen ylhäältä, vaalea |
| `luukku-15-pizza.png` | 640² | kokonainen pizza ylhäältä, **neljä palaa valmiiksi leikattuna** (viillot näkyvissä, palat kiinni toisissaan) |

⚠️ **Tässä pizza SAA olla valmiiksi leikattu** — toisin kuin luukussa 8,
jossa koko tehtävä on leikkaaminen. Ero on tarkoituksellinen: 9 kysyy
riittääkö, **15 kysyy tasanko**, 22 kysyy montako tapaa on.

ⓘ Jos `lautanen.png` tehdään, se korvaa myös luukun 8 vaaleat ympyrät —
yksi kuva, kaksi luukkua.

---

## 6. Luukku 16 · Varastettu resepti — **yksi arkki, ei kuutta suikaletta**

| tiedosto | koko | mitä |
|---|---|---|
| `luukku-16-resepti.png` | 800 × 1200 | yksi kokonainen reseptiarkki, vanhaa paperia |

⚠️ **Älkää piirtäkö kuutta suikaletta. Piirtäkää yksi arkki — koodi
repii sen.** Kolme syytä:

1. Erikseen piirretyt suikaleet **eivät osu toisiinsa**: reuna, joka
   piirrettiin kahdesti, ei ole sama reuna.
2. Koodi tietää silloin itse, mikä suikale kuuluu mihinkin — eikä kenenkään
   tarvitse ylläpitää erillistä listaa.
3. Repeämän muoto saadaan oikeaksi kerralla.

**Mitä arkissa on:** reseptin kuvia ja kuvioita — pizzan vaiheet, nuolia,
tahroja, reunaan piirretty koristekuvio. **Ei luettavaa tekstiä**: teksti
pitäisi kääntää, ja käännetty resepti vaatisi uuden kuvan joka kielelle.
Piirtäkää «tekstin» tilalle aaltoviivaa, kuten vanhoissa kartoissa.

ⓘ Kuvion on **jatkuttava arkin yli vaakasuunnassa** (esim. reunakoriste
molemmissa reunoissa, nuolia keskellä), koska juuri kuvion jatkuvuus
kertoo lapselle, mikä suikale kuuluu mihinkin.

---

## 7. Luukku 19 · Pahvin toive — sydämenmuotoinen pohja

| tiedosto | koko | mitä |
|---|---|---|
| `pizzapohja-sydan.png` | 640² | **paistettu** sydämenmuotoinen pizzapohja, tomaattikastike päällä |
| `pizzapohja-sydan-tyhja.png` | 640² | sama pohja **paistamattomana**, vaalea taikina |

⚠️ **Kaksi ehtoa, jotka tulevat koodista:**

1. **Täytteet asetetaan pohjan päälle koodilla**, joten sydämen on
   mahduttava samaan 640 × 640 neliöön kuin nykyiset pyöreät pohjat ja
   oltava **keskitetty**. Vaihtoehto pyöreälle pohjalle, ei uusi koko.
2. **Sydämen sisällä on oltava yhtenäinen alue täytteille.** Jos kärki on
   hyvin terävä tai lovi hyvin syvä, täyte osuu reunan yli — ja se näyttää
   vialta, vaikka koodi toimii oikein.

---

## 8. Luukku 21 · Missä joulupukki viipyy? — reen hyllyt

| tiedosto | koko | mitä |
|---|---|---|
| `luukku-21-hylly.png` | 512 × 256 | yksi reen hylly sivulta, **kolme tyhjää paikkaa** |
| `luukku-21-paketti.png` | 192² | yksi pizzalaatikkopino tai lahjapaketti, joka mahtuu paikkaan |

⚠️ **Hyllyjä tarvitaan kahdeksan, mutta ne ovat sama kuva toistettuna.**
Koodi pinoaa ne. Älkää piirtäkö koko rekeä yhtenä kuvana: silloin
kahdeksan hyllyä on lukittu yhteen kuvaan eikä yksittäinen hylly voi
sulkeutua täyttyessään.

ⓘ Jos reki halutaan näkyviin kokonaisena, se kuuluu **vaihekuvaan**
(`luukku-21.webp`, joka on jo olemassa) — ei tehtävään.

---

## 9. Luukut 20–24 · vaihekuvat

🔴 **Nämä viisi puuttuvat kokonaan**, ja ne ovat tilauksista suurin työ:
900 × 1350, sama tyyli kuin luukut 1–19. Sisällöt ovat
käsikirjoituksessa (`kasikirjoitus.md`):

| luukku | mitä kuvassa tapahtuu |
|---|---|
| 20 | PIZZ-0 oppii kuuntelemaan — kolme tilausta rinnakkain |
| 21 | Missä joulupukki viipyy? — reki ja tyhjät hyllyt |
| 22 | Viimeinen pizzapala — yhteinen pöytä |
| 23 | Kuka on joulupukki? — paljastus (*«AI MEKÖ?!»*) |
| 24 | Maailman mahdottomin laskutoimitus — jouluaatto |

Luukku 23 on tarinaluukku ilman lapsen vuoroa (suositukseni, `13_` luku 4),
joten sen kuva kantaa koko luukun. Se on näistä viidestä tärkein.

---

## 10. Yhteenveto: mitä tilataan, missä järjestyksessä

| kiire | mitä |
|---|---|
| 🔴 **heti** | vaihekuvat 20–24 (5 kpl) |
| 🔴 **ennen 8.12.** | `luukku-08-pala.png` (tilaus `19_`) |
| 🟡 ennen 9.12. | sienet ja laatikot (5 kpl) |
| 🟡 ennen 11.12. | vaaka kolmena osana + ilo (4 kpl) |
| 🟡 ennen 12.12. | venttiilit (2 kpl) |
| ⚪ ennen 14.12. | viisi valokuvaa + pahvikulman koordinaatit |
| ⚪ ennen 15.12. | lautanen ja neliosainen pizza (2 kpl) |
| ⚪ ennen 16.12. | reseptiarkki (1 kpl) |
| ⚪ ennen 19.12. | sydänpohja, kaksi tilaa (2 kpl) |
| ⚪ ennen 21.12. | hylly ja paketti (2 kpl) |

**Ja kolme asiaa, jotka tarvitsen kuvien mukana** — nämä ovat se osa, jota
piirtäjä ei voi arvata ja jota minä en saa arvata hänen puolestaan:

1. **Luukku 11:** vaa'an kiertopiste ja palkin päiden paikat.
2. **Luukku 14:** pahvikulman koordinaatit jokaisessa viidessä kuvassa.
3. **Luukku 8:** palan kärjen paikka ja kiilan kulma, jos ne poikkeavat
   tilauksen luvuista (`19_`, luku 1).
