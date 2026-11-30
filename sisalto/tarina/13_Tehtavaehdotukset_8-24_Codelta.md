# Tehtäväehdotukset luukkuihin 8–24

**Codelta kalenterin koordinaattorille 30.11.2026.** Ehdotuksia, ei toteutusta.
Jokainen nojaa käsikirjoituksen `[[LAPSEN VUORO]]` -merkintään ja
`04_Matematiikka_ja_minipelit.md`:n päiväkarttaan — en ole keksinyt yhtään
tehtävää niiden ulkopuolelta. Lopussa on rakennusjärjestys ja ne kohdat, jotka
tarvitsevat päätöksen ennen kuin niitä voi rakentaa.

---

## 1. Mitattu lähtötila

Luettu koodista ja käsikirjoituksesta 30.11.2026:

- **Lapsen vuoroja on kaikkiaan 25.** Luukuissa 1–7 niitä on 8 (luukussa 2 on
  kaksi), ja ne ovat valmiit ja testatut. **Luukuissa 8–24 on 17 vuoroa**,
  ja ne kaikki ovat tällä hetkellä samalla varalla (`laji: "kertomus"`):
  tarina näkyy, mutta lapsen omaa tekoa ei ole.
- **Luukussa 23 ei ole lapsen vuoroa lainkaan** — käsikirjoituksessa ei ole
  siellä `[[LAPSEN VUORO]]` -merkintää. Tämä on kirjoittajan päätös, ei
  puute; palaan siihen luvussa 4.
- **Luukku 24 odottaa lapsen vuoroa kahdesti**, ja sen jälkeen tulee
  jouluaaton loppukortti, joka on jo rakennettu.
- Käsikirjoituksessa on kaksi paikkamerkkiä, jotka selain korvaa:
  `{TOIVEPIZZA}` (luukut 2 ja 24) ja **`{LAPSEN_LAUSEKE}` (luukku 11)**.
  Jälkimmäinen tarkoittaa, että vaakatehtävän on tuotettava lapsen oma
  yhdistelmä robotin kielellä — oletusarvo `VIISI PLUS KAKSI PLUS KOLME` on
  jo olemassa, joten varapolku toimii jo nyt.

### Tärkein löydös: uusia mekaniikkoja tarvitaan neljä, ei seitsemäätoista

Luukuissa 1–7 on rakennettu ja testattu kahdeksan mekaniikkaa (yksi per
vuoro). Kun kävin
seitsemäntoista vuoroa läpi niitä vasten, **kolmetoista vuoroa 17:stä voidaan
rakentaa jo olemassa olevan koneiston päälle.** Uutta tarvitaan neljään:

| koneisto | missä se on jo | mihin se riittää |
|---|---|---|
| **Valitse pala → napauta kohde** | luukku 4 (`palat`) | 9 · 15 · 16 · 21 · 22 |
| **Täytevalinta + pizzapohja** | luukut 2 ja 5 (`toivepizza`, `kymppi`) | 10 · 17 · 19 · 20 |
| **Valintanapit + hahmon vastaus** | luukku 3 (`valinta`) | 13 · 18a · 24a · 24b |
| **Löytöpiste kuvasta** | luukut 1 ja 7 (`kivet`, `paivat`) | 14b |
| ⬜ **Leikkaus** (uusi) | — | 8 |
| ⬜ **Vaaka** (uusi) | — | 11 |
| ⬜ **Kytkinruudukko** (uusi, pieni) | — | 12 · 18b · 21 |
| ⬜ **Järjestäminen** (uusi, pieni) | — | 14a |

Tämä muuttaa työmäärän arvion kokonaan: suurin osa luukuista on **tarinan
sovitusta valmiiseen koneistoon**, ei uuden pelin rakentamista.

⚠️ **Ja koneiston uudelleenkäyttö on muutakin kuin säästö.** Lapsi oppii
kalenterin kielen luukuissa 1–7. Jos luukku 9 jakaa sieniä samalla eleellä
jolla luukku 4 kokosi pizzoja, lapsen ei tarvitse opetella käyttöliittymää
uudelleen joulukuun puolivälissä.

### Kaksi reunaehtoa, jotka rajaavat jokaista ehdotusta

1. **Napautus riittää aina.** Kalenteria käytetään puhelimella, ja
   itsetesti kävelee luukut läpi oikeilla napautuksilla — raahaus ei ole
   mitattavissa eikä kaikille mahdollinen. Raahaus voi olla lisä, ei
   ainoa reitti.
2. **Maailma reagoi, kalenteri ei arvioi.** Ei «väärin», ei lapsen puolesta
   laskemista, eikä käyttöliittymän teksti kerro sitä lukua jonka tarina
   juuri kysyi. Nämä kolme ovat jo koodissa sääntöinä ja itsetestin
   väitteinä; ehdotukset noudattavat niitä.

---

## 2. Ehdotukset luukku kerrallaan

### Luukku 8 · Mahdoton vähennyslasku — *jaa pala kahtia*
**Lapsen teko:** pizzapala on kuvassa. Lapsi napauttaa palan kaarevalta
reunalta kohdan, josta leikkaus tehdään; viiva kulkee kärjestä sen läpi.
«Leikkaa» irrottaa osat, ja ne liukuvat kahdelle lautaselle — Basson ja
pienen apinan. Osat näkyvät vierekkäin, joten lapsi näkee itse, menivätkö
ne tasan.
**Reaktio:** kun osat ovat yhtä suuret, portaiden yläpuolella oleva sammunut
lamppu välähtää kultaisena — tarinan oma signaali. Jos eivät, osat liukuvat
takaisin ja veitsi palaa. Ei tekstiä siitä, kummalle tuli enemmän.
**Miksi näin:** päiväkartta sanoo *«fyysinen kokonaismäärä säilyy, kaksi
hahmoa saa osansa»*. Vapaa leikkaus näyttää säilymisen; valmiiksi pilkottu
pala ei, koska silloin tehtävä olisi palojen siirtelyä — ja se on luukun 15
tehtävä.
**Uutta:** leikkauskoneisto. Pienin mahdollinen: yksi kiila, yksi viiva,
kaksi lautasta.
**Huom:** luukun 9 lopussa syttyy toinen kultainen valo (pankin oven
yläpuolelle) ja luukussa 11 kolmas (robotin kylkeen). Ehdotan, että valo
tehdään **yhtenä osana, jota mikä tahansa luukku voi sytyttää** — se on
tehtaan sydämen heräämisen näkyvä merkki, ja se toistuu tarinassa.

### Luukku 9 · Kinkun suuri pankki — *riittävätkö sienet?*
**Lapsen teko:** hyllyllä on kaksikymmentä herkkusientä, joista viisi on
näkyvästi kuivunutta. Viisi pizzalaatikkoa odottaa, kukin kolmea sientä.
Lapsi napauttaa sientä ja sitten laatikkoa — **sama ele kuin luukussa 4.**
**Reaktio:** kuivunut sieni murenee napautuksesta eikä mene laatikkoon. Ei
virheilmoitusta: se vain murenee. Laatikko sulkeutuu kolmannen sienen
jälkeen.
**Miksi näin:** 20 − 5 = 15 ja 5 × 3 = 15 tulevat tekemisestä. Lapsi ei saa
kuulla kumpaakaan lukua etukäteen — kysymys *«riittäisivätkö ne?»* on
tarinassa, ja vastaus syntyy siitä, että viimeinen laatikko täyttyy tasan.
**Uutta:** ei mitään. Luukun 4 koneisto uudella kuvituksella.

### Luukku 10 · PIZZ-0 ottaa ohjat — *toive vs. arvo*
**Lapsen teko:** pieni pizzalaatikko toivoo ananasta ja rucolaa. Lapsi tekee
sen pizzan luukun 2 täytevalinnalla. Viereen jää robotin oma pizza: kala,
kinkku, herkkusieni.
**Reaktio:** robotin pizza on arvokkaampi ja laatikko on silti pettynyt.
**Tämä on se luukku, jossa täytteen arvon on pakko näkyä** — koko oivallus
on, että 27 on enemmän kuin 10 ja silti väärin. Jos arvo ei näy, luukku
kysyy jotain mitä lapsi ei voi nähdä.
**Uutta:** ei mitään, mutta tämä luukku vastaa puolestani luvun 4
avoimeen kysymykseen numero 1.

### Luukku 11 · Kaikkea ei voi punnita — *vaaka* ⭐
**Lapsen teko:** vaa'an toisella puolella on kala, arvo kymmenen. Lapsi
napauttaa täytteitä toiselle puolelle, ja **palkki kallistuu joka
napautuksella.** Kun arvo on kymmenen, vaaka asettuu suoraan. Mikä tahansa
yhdistelmä kelpaa.
**Reaktio:** robotti sanoo lapsen oman yhdistelmän ääneen —
`{LAPSEN_LAUSEKE}`, esimerkiksi *«VIISI PLUS KAKSI PLUS KOLME. YHTÄ SUURI.»*
Sitten tarina jatkuu: laatikko halaa oliivia, ja PIZZ-0 yrittää punnita
sen ilon. **Ehdotan, että lapsi saa asettaa ilon vaa'alle itse — ja vaaka
ei liiku lainkaan.** Robotti ilmoittaa: MITTAUSTULOS: NOLLA.
**Miksi näin:** käsikirjoituksessa on tämä kohtaus jo sanatarkasti, ja
päiväkartta sanoo *«ilo ei ole vaa'an mittaama suure»*. Kun lapsi tekee
nollamittauksen itse, luukun opetus ei ole repliikki vaan hänen oma
havaintonsa. **Tämä on vahvin yksittäinen ehdotukseni tässä paperissa.**
**Mekaniikan lähde:** tämä on Apinavaa'an ajatus — *torni on luku,
tasapaino tarkoittaa että siirto täsmää* — mutta pizzamaailman omana
vaakana. Apinavaa'an grafiikkaa, nappuloita tai noppaa ei tuoda kalenteriin;
vain ajatus. (Perustelu: `12_Pizzamaailman_totuus_Codelta.md`.)
**Uutta:** vaakakoneisto. Keskikokoinen.

### Luukku 12 · Jäätynyt pizzatehdas — *venttiilit*
**Lapsen teko:** venttiiliruudukko, neljä auki alussa. Lapsi napauttaa
venttiileitä auki. Kun yhdeksän on auki, uuni yskäisee.
**Reaktio:** uunin yskäisy ja savun hälveneminen kuvassa. Mitkä tahansa
venttiilit kelpaavat.
**Miksi näin:** päiväkartta sanoo *«vähintään 9 auki, aluksi 4»* — eli
tehtävä on «avaa tarpeeksi», ei «avaa viisi». Käyttöliittymä ei siis saa
sanoa viittä. Vähennyslasku 9 − 4 on lapsen oma, jos hän haluaa sen tehdä.
**Uutta:** kytkinruudukko. Pieni, ja sitä käytetään myös luukuissa 18 ja 21.

### Luukku 13 · Salaisuus seinän takana — *kaksi reittiä*
**Lapsen teko:** kartalla on kaksi reittiä. Lapsi voi laskea ruudut
napauttamalla niitä pitkin — ruudut syttyvät sitä mukaa — ja valitsee sitten
reitin luukun 3 valintanapeilla.
**Reaktio:** kumpikin reitti päättyy samaan seinään. Valinta ei siis ole
oikein tai väärin, ja lyhyempi osoittautuu kulkukelvottomaksi.
**Miksi näin:** 3+4+5 = 12 ja 6+3 = 9. Lukuja ei kirjoiteta näkyviin;
syttyvät ruudut antavat lapselle tavan laskea ne itse.
**Uutta:** ei mitään, jos reitit tehdään kuvaan ja napautettaviksi ruuduiksi.

### Luukku 14 · Kuka sinä oikein olet? — *järjestä ja etsi*
**Lapsen teko:** kaksi vaihetta. Ensin lapsi järjestää valokuvat
vanhimmasta uusimpaan (napauta kuvaa, napauta paikkaa). Sitten hän etsii
piirteen, joka toistuu jokaisessa kuvassa — **pienen vinon pahvikulman** —
luukkujen 1 ja 7 löytöpistemekaniikalla.
**Reaktio:** kun kulma on löytynyt jokaisesta kuvasta, se jää näkyviin
kaikkiin, ja Pahvin henkilöllisyys paljastuu lapselle ennen kuin tarina
sanoo sen.
**Miksi näin:** päiväkartta sanoo *«ei numeerista pakkoa»*. Tämä on luukku,
jossa päättely on visuaalista — ja ainoa luukku, jossa lapsi saa oivalluksen
ennen hahmoja.
**Uutta:** järjestäminen. Pieni.

### Luukku 15 · Ensimmäinen sopimus — *tasan kuudelle*
**Lapsen teko:** kolme pizzaa, neljä palaa kussakin. Kuusi ystävän
lautasta. Lapsi jakaa palat — luukun 4 ele.
**Reaktio:** lautanen näyttää, montako palaa siinä on. Kun jokaisella on
yhtä paljon, pöytä on valmis.
**Miksi näin:** 3 × 4 = 12 ja 12 ÷ 6 = 2.
⚠️ **Luukut 9, 15 ja 22 ovat kaikki jakamista, ja ne on erotettava toisistaan
tai joulukuu toistaa itseään kolmesti.** Ehdotan eroa: **9 kysyy
riittääkö**, **15 kysyy tasanko**, **22 kysyy montako tapaa on.** Sama ele,
kolme eri kysymystä.

### Luukku 16 · Varastettu resepti — *palapeli*
**Lapsen teko:** revennyt resepti kuutena suikaleena. Lapsi napauttaa
suikaletta ja sitten paikkaa.
**Reaktio:** väärään paikkaan menevä suikale liukuu takaisin; repeämän
muoto ja kuvion jatkuvuus kertovat, mikä kuuluu mihin.
**Miksi näin:** päiväkartta sanoo *«geometrinen palapeli; muodot, suunnat,
kuviot ja vierekkäisyys»*.
⚠️ **Tämä on ehdotuksistani kallein**, jos repeämät tehdään aidon
epäsäännöllisiksi. Suikaleina se on luukun 4 koneisto; vapaamuotoisena
palapelinä se on oma pelinsä. Suosittelen suikaleita ensimmäiseen versioon.

### Luukku 17 · Joulupizzan oikea resepti — *montako erilaista paria?*
**Lapsen teko:** lapsi kokoaa kahden täytteen pizzoja ja näkee ne kertyvän
riviin. Hän voi lopettaa milloin haluaa.
**Reaktio:** jo tehty pari ei kelpaa toista kertaa — pizza liukuu takaisin,
ja lapsi huomaa itse, että järjestyksellä ei ole väliä (ananas+kala on sama
kuin kala+ananas).
**Miksi näin:** vastaus on 45, ja **käsikirjoitus kieltää paljastamasta sitä
tässä luukussa** — tarinan oma vastaus tulee luukun 18 alussa. Siksi
kalenteri ei näytä lukumäärää eikä tavoitetta; se näyttää vain lapsen omat
löydöt. Päiväkartta sanoo erikseen, ettei 45:n laskemista vaadita keneltäkään.
**Uutta:** ei mitään, mutta tarvitsee oman «lopetan tähän» -napin, joka ei
arvioi mitään.

### Luukku 18 · Lukkojen kapina — *montako on vielä lukossa*
**Lapsen teko:** ensin arvio valintanapeilla, sitten lukkojen avaaminen
yksi kerrallaan kytkinruudukolla.
**Reaktio:** avatut säkit purkautuvat täytteiksi. Lapsen arviota ei
arvostella: luvun näkee, kun lukot on avattu.
**Miksi näin:** 10 − 3 − 2 = 5. Tarinan oma vastaus luukun 17 kysymykseen
tulee tämän luukun alussa.
**Uutta:** ei mitään (valinta + kytkinruudukko).

### Luukku 19 · Pahvin toive — *pieni arvo, oikea pizza*
**Lapsen teko:** Pahvi toivoo tomaattia ja oliivia. Lapsi valmistaa sen
**sydämenmuotoiselle pohjalle.**
**Reaktio:** arvot näkyvät, ja summa on kolme. Mitään ei sanota siitä, että
kolme on pieni — lapsi näkee sen itse, koska hän on nähnyt kympit luukussa 5.
**Miksi näin:** päiväkartta sanoo *«kysy toive ja valmista juuri se, ei
pelkkää arvosummaa 3»* — eli ananas (arvo 3) ei kelpaa, vaikka summa
täsmäisi. Tämä on luukun 10 oivallus toisin päin.
**Tarvitaan:** uusi kuva — **sydämenmuotoinen pizzapohja**, tyhjä ja
paistettu, kuten nykyiset kaksi pohjaa. Tämä on kuvatilaus.

### Luukku 20 · PIZZ-0 oppii kuuntelemaan — *kolme kymppiä, kolme toivetta*
**Lapsen teko:** kolme tilausta rinnakkain. Poksi toivoo ananasta, Loota
herkkusientä, Kansi sinihomejuustoa. Kunkin pizzan arvon on oltava kymmenen
**ja** sen on sisällettävä toivottu täyte.
**Reaktio:** kun kolme ehtoa täyttyy, robotti on oppinut kuuntelemaan.
Kaikki ehdot täyttävät yhdistelmät kelpaavat — 3+7, 8+2, 4+6 ovat vain
esimerkki.
**Miksi näin:** tämä on luukun 5 koneisto yhdellä lisäehdolla, ja siksi
**halvin luukku koko listassa suhteessa siihen mitä se tuottaa.**
**Uutta:** ei mitään.

### Luukku 21 · Missä joulupukki viipyy? — *reen hyllyt*
**Lapsen teko:** reessä on kahdeksan hyllyä, kolme paikkaa kussakin. Lapsi
täyttää paikkoja napauttamalla ja näkee, montako mahtuu.
**Reaktio:** täysi hylly sulkeutuu. Vastausta ei paljasteta tässä
luukussa — tarinan oma vastaus tulee luukun 22 alussa, kuten luukussa 17.
**Miksi näin:** 8 × 3 = 24. Luku ei saa näkyä käyttöliittymässä; se syntyy
hyllyistä.
**Uutta:** ei mitään (kytkinruudukko tai luukun 4 ele).

### Luukku 22 · Viimeinen pizzapala — *monta tapaa jakaa*
**Lapsen teko:** yhteiselle pöydälle tuodut pizzat ja palat jaetaan niin,
että jokaiselle riittää. Jakotapoja on monta, ja kalenteri hyväksyy ne
kaikki.
🔴 **TÄMÄ LUUKKU TARVITSEE PÄÄTÖKSEN ENNEN RAKENTAMISTA.** Päiväkartta sanoo
itse, ettei käsikirjoitus määrittele tuojien, palojen eikä saajien määriä, ja
että sen oma ehdotus (3 pizzaa + Basson 4 palaa = 16, jaa kahdeksalle kaksi)
*«on lisäesimerkki, ei vielä vahvistettu tarinan fakta»*. En rakenna
kalenteriin lukuja, joita tarina ei ole päättänyt.

### Luukku 23 · Kuka on joulupukki? — *ei lapsen vuoroa*
**Suositukseni: jätetään tarinaluukuksi.** Perustelut:
- Käsikirjoituksessa ei ole tässä `[[LAPSEN VUORO]]` -merkintää, ja
  päiväkartta toteaa saman. Tyhjä kohta on tässä valinta, ei unohdus.
- Luukku 23 on paljastus (*«AI MEKÖ?!»*) ja se päättyy suoraan luukun 24
  kysymykseen (*«meillä on vielä yksi iso ongelma»*). Tehtävä näiden väliin
  katkaisisi tarinan kaksi tunteellisinta luukkua peräkkäin.
- Kalenteri jatkaa silti lapsen napautuksesta: tarinaluukku luetaan ja
  suljetaan kuten muutkin.

Jos luukkuun kuitenkin halutaan vuoro, päiväkartan ehdotus on
järjestämistehtävä (toiveet → pizzat → toimitus) — ja se on sama koneisto
kuin luukussa 14.

### Luukku 24 · Maailman mahdottomin laskutoimitus — *kaksi vuoroa*
**Vuoro 1:** montako pizzaa puuttuu? Lapsi valitsee (20 − 10 = 10), ja sen
jälkeen Basso antaa yhden pois: 10 − 1 = 9.
**Vuoro 2:** lapsi ennustaa, montako pizzaa reessä on nyt, ja laskee ne
sitten napauttamalla. 9 + 1 = 10.
**Reaktio:** ihme ei ole laskuvirhe. Lapsen ennustetta ei arvostella — hän
laskee itse ja näkee, mitä tapahtui.
**Miksi näin:** päiväkartta sanoo *«anna lapsen ennustaa ja tutkia ihmettä»*.
Luukun 2 ennustemekaniikka tekee tämän jo: ennuste ensin, paljastus vasta
lapsen napautuksesta.
**Uutta:** ei mitään. Jouluaaton loppukortti on jo rakennettu.

---

## 3. Ehdotettu rakennusjärjestys

Toteutusohje sanoo *«jokainen valmis ennen omaa päiväänsä»*, joten
päiväjärjestys on pohja. Mutta koska koneisto on yhteinen, kannattaa
rakentaa **koneisto kerran ja sovittaa se sitten moneen luukkuun**:

| vaihe | luukut | mitä syntyy |
|---|---|---|
| 1 (nyt, 8.12. mennessä) | **8** | leikkaus + kultainen valo osana |
| 2 | **9 · 15** | luukun 4 ele uuteen kuvitukseen, kaksi luukkua kerralla |
| 3 | **10 · 19 · 20** | täytevalinta kolmeen luukkuun; 20 on lähes ilmainen |
| 4 | **11** | vaaka — paras luukku, kannattaa tehdä huolella |
| 5 | **12 · 18 · 21** | kytkinruudukko kolmeen luukkuun |
| 6 | **13 · 14 · 17 · 24** | valinta, järjestäminen, parit, finaali |
| 7 | **16 · 22** | palapeli; 22 vasta kun luvut on päätetty |

Luukut 10, 19 ja 20 eivät kuitenkaan ole rakennettavissa ennen kuin
täytteen arvon näkyvyys on päätetty (luku 4, kysymys 1) — ja ne ovat vasta
10.–20. joulukuuta, joten päätökselle on aikaa.

---

## 4. Mitä pitää päättää

1. **Näkyykö täytteen arvo?** (`12_Pizzamaailman_totuus_Codelta.md`, kysymys 1.)
   Luukut 10, 19 ja 20 eivät toimi ilman sitä: niiden koko oivallus on arvon
   ja toiveen ero. Oma ehdotukseni on *luettava kaikkialla, ratkaiseva vain
   laskutehtävissä* — ja se koskee myös jo hyväksyttyjä luukkuja 1–7, joten
   sitä ei muuteta kysymättä.
2. **Luukku 22:n luvut.** Montako pizzaa ja palaa tuodaan pöytään, ja
   kuinka monelle jaetaan? Päiväkartan ehdotus on 16 palaa kahdeksalle.
   Tarvitsen tarinan oman vastauksen, en arviota.
3. **Luukku 23: tarinaluukku vai vuoro?** Suositukseni on tarinaluukku,
   perustelut yllä.
4. **Luukun 19 sydänpohja** on kuvatilaus (tyhjä ja paistettu, kuten
   nykyiset pohjat). Lisään sen kuvatilauksiin, kun tämä ehdotus on katsottu.
5. **Vaa'an esiintyminen.** Luukku 11 on ainoa paikka, jossa vaaka on
   käsikirjoituksessa. Jos siitä halutaan maailman toistuva työkalu, se on
   kirjoitettava johonkin toiseenkin luukkuun — en lisää sitä jälkikäteen
   ilman tarinallista syytä.

---

## 5. Mikä ei muutu

- Napautus riittää aina, eikä mikään tehtävä vaadi raahausta.
- Kalenteri ei sano «väärin», eikä laske lapsen puolesta.
- Käyttöliittymän teksti ei kerro sitä lukua, jonka tarina juuri kysyi.
- Luukkujen 17 ja 21 vastausta ei paljasteta niissä luukuissa.
- Luukun sisällä ei ole linkkejä; ainoa poikkeus on jouluaaton loppukortti.
- «Näytä, miten tarina jatkuu» on aina tarjolla samanarvoisena, joten
  jokainen luukku on koettavissa loppuun asti myös ilman tehtävän
  ratkaisemista.
