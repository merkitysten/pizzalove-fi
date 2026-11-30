# Pizzamaailman totuus — pohdinta luukkujen 8–24 tehtävistä

**Codelta kalenterin koordinaattorille 30.11.2026.** Luettavaksi ja pohdittavaksi, ei toteutusohjeeksi. Lopussa on kolme kysymystä, joihin toivon kannanottoa.

---

## 1. Mistä tämä kumpuaa

Luukut 1–7 ovat valmiit ja testattu. Niiden tehtävät syntyivät yksi kerrallaan käsikirjoituksen `[[LAPSEN VUORO]]`-merkinnöistä, ja jokainen on oma mekaniikkansa: valokivet, toivepizza, valinta, palat, kymppi, imurit, päivät. Luukut 8–24 ovat vielä kaikki samalla varalla — ne näyttävät tarinan, mutta lapsen vuoroa ei ole rakennettu.

Kysymys, josta tämä pohdinta lähti, oli käytännöllinen: **kannattaisiko joissakin luukuissa käyttää Pizza Loven lauta- ja korttipelistä tuttuja mekaniikkoja?** Osalla kalenterin käyttäjistä pelit ovat, osalla ei.

Vastaus osoittautui toiseksi kuin kysymys. Kävi ilmi, ettei kyse ole mekaniikan lainaamisesta, koska **yhteys on jo olemassa** — eikä sitä ole vielä näytetty lapselle.

---

## 2. Linjaus: yksi maailma, kaksi esitystä

Marko muotoili sen näin 30.11.2026:

> *«Se ajatus pizzan tekemisestä ja täytteiden arvoista on ns. "totuus". Pelissä se näkyy kortteina ja nappuloina. Kalenterissa kuvattuna pizzamaailman totuutena.»*

Tästä seuraa kolme sääntöä, joiden varaan luukut 8–24 suunnitellaan:

1. **Totuus on yhteinen.** Kymmenen täytettä arvoineen 1–10, pizza tehdään täytteistä, pizzan arvo on täytteiden summa. Sama peleissä ja kalenterissa.
2. **Esitys on eri.** Peli esittää totuuden kortteina ja nappuloina. Kalenteri esittää sen **kuvattuna maailmana**: vaaka kallistuu, uuni yskäisee, lamppu syttyy. Pelien täytekuvia, kortteja, nappuloita, noppaa tai pelilautaa ei tuoda kalenteriin.
3. **Peliä ei upoteta luukkuun.** Lapsi poistuisi tarinasta. Luukun sisällä ei ole linkkejä; polku peliin kulkee aikuisen valikosta.

Kalenteri on myös sisäänheitto Pizza Loven maailmaan. Olennaista on, että **sisäänheitto ei kulje linkistä vaan tunnistuksesta**: lapsi, joka on joulukuun ajan tehnyt pizzoja täytearvoilla, kohtaa pelissä saman kymmenen täytettä ja saman kympin. Peliä ostava aikuinen ei osta uutta asiaa vaan jatkon.

---

## 3. Mitattu lähtötila

Nämä luvut on luettu koodista ja julkaistulta sivulta 30.11.2026, ei arvioitu.

- **Arvojärjestelmä on jo yhteinen.** Kalenterin kymmenen täytettä arvoineen, nimineen ja väreineen ovat lautapelin omat. Tunnistusta ei tarvitse rakentaa — se on jo datassa.
- **Mutta täytteen arvo näkyy yhdessä luukussa 24:stä.** Vain luukku 5 (Täytteiden kuningas) piirtää arvon näkyviin. Kaikkialla muualla täyte on kuva ja nimi. **Pizzamaailman totuus on siis kalenterissa olemassa datana ja poissa kuvasta.**
- **Apinavaaka on jo julkaistuna** samalla osoitteella (`pizzalove.fi/play/apinavaaka.html`), kahdeksalla kielellä. Sen sisällä on kaksi peliä: *Nälkäiset apinat* (täytä boksi kymmenellä palalla) ja *Auta Bassoa* (torni = luku; lamppu syttyy, kun siirto täsmää).
- **Korteissa** on 42 pizzakorttia (tilaus, jonka täytät) ja 33 apinakorttia (vaikutus, joka tapahtuu).
- **Kaupan linkkejä kalenterissa on yksi**, valikkonapin takana — eikä mikään anna aikuiselle syytä avata valikkoa. **pizzalove.fi:n etusivu ei linkitä kalenteriin lainkaan.**

---

## 4. Löydös, joka muuttaa suunnittelujärjestyksen

Käsikirjoitus rakentaa **kolme käännettä arvojärjestelmää vastaan**:

- **Luukku 8:** Basso jakaa pizzapalan kahtia ja sanoo: *«Minulla on vähemmän pizzaa, mutta enemmän iloa! Eihän tässä ole mitään järkeä!»* Poksi vastaa: *«Ehkä sinä lasket väärää asiaa.»*
- **Luukku 11:** *«Kaikkea ei voi punnita.»* Ilo ei ole vaa'an mittaama suure.
- **Luukku 19:** Pahvin toivepizza on tomaatti ja oliivi — arvo kolme. Se on silti oikea pizza.

Nämä käänteet ovat tarinan sydän, ja ne toimivat vain, jos lapsi on ensin **tuntenut järjestelmän, jota vastaan ne kääntyvät**. Jos lapsi ei ole nähnyt, että kala on 10 ja oliivi 1, robotin 27 pisteen pizzalla ei ole mitään mitä vastaan hävitä, eikä Basson lauseessa ole paradoksia.

> **Siitä seuraa järjestys: totuuden on oltava näkyvissä ennen luukkua 10 — ei luukussa 11, jossa se ensimmäisen kerran kyseenalaistetaan.**

Käytännössä se tarkoittaa luukkuja 8–9, jotka ovat seuraavaksi työn alla. Kumpikaan ei itse ole arvotehtävä: luukku 8 jakaa pizzapalan kahtia, luukku 9 laskee **esineitä** (kaksikymmentä herkkusientä, joista viisi kuivunut). Totuus ei siis synny niiden tehtävistä vaan siitä, miten täyte esitetään kaikkialla kalenterissa.

---

## 5. Riski, joka on pidettävä mielessä

Arvo ei ole arvokkuus. Dokumentti `04_Matematiikka_ja_minipelit.md` sanoo sen itse:

> *«Lukuarvo ei ole kappalemäärä, hinta, fyysinen paino eikä henkilön tai täytteen ihmisarvoon rinnastuva mitta.»*

Jos totuus esitetään liian korostetusti, lapsi oppii väärän säännön: **iso arvo = parempi pizza**. Se on tasan se väärinkäsitys, jonka luukut 10 ja 19 ovat olemassa kumoamaan.

Oma ehdotukseni on tasapaino: **arvo on täytteen luettava ominaisuus kaikkialla** — se kuuluu täytteeseen samalla tavalla kuin sen väri — **mutta ratkaiseva vain siellä, missä tehtävä on laskemista**. Luukun 2 toivepizza piilottaa arvon tarkoituksella, koska toive ei ole summa, ja sen pitää pysyä niin.

---

## 6. Mihin tutut mekaniikat osuvat

| luukku | lapsen vuoro käsikirjoituksessa | pelin vastine | kalenterin esitys |
|---:|---|---|---|
| **11** | täytteitä vaa'alle, kunnes se tasapainottuu arvolla kymmenen | Apinavaaka: torni = luku, tasapaino = täsmää | vaaka kallistuu kuvassa |
| **10 · 19 · 20** | tee juuri se pizza, jota toivottiin | pizzakortti = tilaus, jonka täytät | hahmon toive tarinassa |
| **9** | jaa käyttökelpoiset sienet odottaville pizzoille | — lasketaan esineitä, ei arvoja | sienet ja laatikot |
| **8** | jaa pizzapala kahteen yhtä suureen osaan | — ei arvotehtävä lainkaan | pala ja kaksi lautasta |

**Yksi varoitus tästä taulukosta.** Luukut 5, 11, 19 ja 20 ovat kaikki pohjimmiltaan «tee arvo kymmenen». Luukku 5 on jo rakennettu valintana ja summana. Jos loput kolme tekevät saman, joulukuu toistaa itseään neljästi.

Vaa'an arvo on juuri siinä, että se on **sama laskutoimitus eri vuorovaikutuksena**: lapsi ei valitse ja laske, vaan asettaa ja katsoo, mitä maailma tekee. Toteutusohje pyytää tätä itse: *«maailma reagoi (vaaka ei tasapainotu, uuni ei vielä yski)».* Luukuissa 19 ja 20 taas ratkaisee **toive, ei summa** — muuten niiden oma opetus kääntyy päinvastaiseksi.

---

## 7. Mitä on päätetty ja mitä ei

**Päätetty (Marko 30.11.2026):** luvun 2 kolme sääntöä. Yksi maailma, kaksi esitystä; pelien grafiikkaa ei tuoda kalenteriin; peliä ei upoteta luukkuun.

**Ei päätetty, ja tähän toivon näkemystäsi:**

1. **Kuinka näkyvä täytteen arvo on?** Luvun 5 ehdotus on «luettava kaikkialla, ratkaiseva vain laskutehtävissä». Tämä koskee myös jo hyväksyttyjä luukkuja 1–7, joten sitä ei muuteta kysymättä.
2. **Riittääkö vaa'an esiintyminen kerran?** Luukku 11 on ainoa paikka, jossa vaaka on käsikirjoituksessa. Jos se halutaan maailman toistuvaksi työkaluksi, se on kirjoitettava johonkin toiseenkin luukkuun — sitä ei pidä lisätä jälkikäteen ilman tarinallista syytä.
3. **Miten kalenteri löydetään, ja missä kohtaa aikuiselle puhutaan peleistä?** Tämä on kalenterin ulkopuolinen kysymys, mutta se ratkaisee, toimiiko kalenteri sisäänheittona lainkaan. Lapsen näkymään ei tule linkkejä eikä mainoksia — se pysyy.

---

## 8. Mikä ei muutu

Toteutusohjeen reunaehdot pätevät kaikkeen yllä olevaan:

- Kalenteri ei koskaan sano «väärin». Jos lapsen teko ei ratkaise tilannetta, maailma reagoi ja lapsi voi kokeilla uudelleen.
- Ei ajastettuja suoritusvaatimuksia, ja tarinaan on aina saavutettava vaihtoehtoinen reitti.
- Lapsen moraalista hyvyyttä ei palkita oikealla laskuvastauksella.
- Luukut 17 ja 21 jättävät vastauksen tarkoituksella auki; tarinan oma vastaus tulee seuraavan luukun alussa.
