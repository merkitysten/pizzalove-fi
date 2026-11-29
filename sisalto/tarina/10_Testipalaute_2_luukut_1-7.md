# Testipalaute 2 Code-sessiolle: versio 20261129b (luukut 1–7)

Claude testasi 29.11. klo 22. Mukana oli Markon puhelinkuvakaappaus. Testi tehtiin työpöytä-Chromella tyhjästä tilasta, ja kaikki painikkeet kokeiltiin.

## Iso parannus, kiitos

Nämä toimivat nyt:

- Pääkuvan luukut ovat hillittyjä, eikä numerolistaa ole.
- Vihjepainike on paikallaan.
- Iso päiväkuva näkyy luukun alussa.
- Tehtävä tiivistyy kuittaukseksi, ja jatko tulee sen alle.
- Kuvaa voi liikuttaa hiirellä raahaamalla, ja zoom-painikkeet toimivat.
- L1: tekstit eivät enää paljasta vastausta, ja palaute on muotoa "Löysit ruskean kiven!". `luukku-01-jalkeen` vaihtuu.
- L2: pahvinpala toimii, ja lähikuva avautuu. Toivepizza on pyöreä, ja täytteet ovat kuvina.
- L4: laskurit on poistettu, palat ovat sekaisin ja pizzan näköisiä, valinta erottuu, ja väärä pala "liukuu takaisin".
- L5: pizzapohja on käytössä, valmiit pizzat näkyvät rivissä, ja "Puuttuu vielä" on poistettu.
- L6: säiliö menee kiinni.
- L7: "Hyvä"-sana ja ?-ruudut on poistettu.

## A. Korjaa ennen 1.12.

**A1. Kuittaus syö hahmojen repliikit (L2, L3, L5, L6).**

Kun paneeli tiivistyy, sen paikalle tulee yleinen teksti, ja tarinan oma reaktio katoaa:

- **L2:** ennusteella 7 Poksin repliikki "Seitsemänkin on järkevä! Sinun sääntösi kasvaa yhdellä, kahdella ja kolmella. Jälkien tekijällä taisi olla toinen sääntö." ei näy lainkaan. Sama koskee muita lukuja ("Mielenkiintoista! …"). Tämä on luukun pedagoginen ydin, koska lapsen erilainen sääntö tunnustetaan.
- **L3:** "Ei voi tietää" → kuittaus "Poksi jäi miettimään." Pitää olla "– Niin minäkin ajattelin, Poksi sanoi." Nykyinen versio on myös ristiriidassa seuraavan lauseen kanssa ("Huhuista ei voi laskea…").
- **L5:** Poksin "Minä tein sen näin. … Entä oliivi?" on kadonnut, ja tilalla on "Kympit tehty."
- **L6:** "Imurit pysähtyivät." on ristiriidassa tarinan kanssa, koska apina painaa imurin heti täydelle teholle.

Ratkaisu: kuittauksessa näkyy lapsen teko ja sitä seuraava hahmon repliikki, ei yleistä tilatekstiä. Esimerkiksi L2: "Ennustit 7." ja sen alla Poksin repliikki.

**A2. Lapsen tuotos katoaa kuittaukseen.**

Toivepizza (L2) ja lapsen tekemät kymppipizzat (L5) häviävät, kun paneeli tiivistyy. Jätä ne kuittaukseen pienenä kuvana, koska lapsi haluaa nähdä tekemänsä. "Toivepizzasi on muistissa" on lisäksi tekninen ilmaus. Ehdotus: "Basso kirjoitti toiveesi muistiin."

**A3. Jälkeen-kuva jää näkymättömiin (L1).**

`luukku-01-jalkeen` vaihtuu luukun yläreunan kuvaksi, mutta näkymä vierii jatkotekstiin, joten lapsi ei näe syttyvää lyhtyä. Luukun 1 tärkein hetki menee ohi. Näytä jälkeen-kuva kuittauksen ja jatkon välissä, tai vieritä ensin kuvaan ja vasta sitten tekstiin. L2:ssa vieritys kuvaan toimi.

**A4. Lähikuvat rajautuvat (L2).**

`door_02_jalkeen` näkyy yläreunan rajauksena, ja jälkien alarivi leikkautuu. Lapsi laskee silloin väärin. Jälkeen-kuvat, joissa lasketaan, näytetään kokonaisina (`object-fit: contain`).

**A5. L1: löydetty kivi jää kuvaan.**

Ruskea ja turkoosi kivi näkyvät yhä säkkien luona, vaikka ne on jo siirretty lyhtyyn. Piilota kivi kuvasta (tai lennätä se lyhtyyn), kun se löytyy.

**A6. L1: pinkin kiven napautuskohta on noin 3 % liian alhaalla.**

Kivi on kuvassa kohdassa y ≈ 62 %, mutta napautuskohta on kohdassa 65,2 %. Kun napauttaa kiveä, ohi menee. Korjaa `y` ≈ 62,3 % (x 94,6 % on oikein). Tarkista myös turkoosi kivi, joka on kuvassa noin 94,7 %:ssa.

**A7. L5: täytteitä on pohjalla useita kappaleita.**

Kun oliivi (arvo 1) valitaan, pohjalle tulee 3–4 oliivia. Lapsi voi luulla, että lasketaan kappaleita eikä arvoa. Näytä **yksi** isompi ikoni kutakin valittua täytettä kohden.

**A8. L6: lapsi ei näe lopputulosta.**

Vastauksen (esim. 5) jälkeen säiliö pysyy kiinni, ja tarina jatkuu sanalla "KOLME?!". Avaa säiliön kansi vastauksen jälkeen, jotta lapsi näkee kolme tomaattia, ja jatka vasta sitten tarinaa.

**A9. L7: napautuskohta ja kuva ovat vanhat.**

- Uusi `door_07.png` on kuvitukset-kansiossa. Siinä lautanen on Basson vieressä laatikon päällä, ja paperinkulma pilkistää lautasen alta.
- Siirrä napautuskohta noin kohtaan **x 91 %, y 78,5 %** ja nimeä se uudelleen ("Lautasen alta pilkistävä paperi"). Nyt nimi on "Basson taskusta pilkistävä paperi", ja kohta on 62,4 %, 67,2 %.
- `door_07_jalkeen.png` (yhdistetty siivouslista) on myös valmis.

**A10. L7: tekstit.**

- "Tässä on paperin toinen puolikas." näkyy ennen etsimistä, vaikka kyseessä on löydetty ensimmäinen puolikas. Muuta muotoon "Tässä on Basson taskusta löytynyt puolikas."
- Otsikko "Valitse ja etsi sitten…" muotoon "Valitse, montako päivää puuttuu, ja etsi sitten paperin toinen puolikas."

**A11. Uudet kuvat käyttöön.**

Aja `tarina.py`. Kuvitukset-kansiossa on nyt:

- `door_04_jalkeen`, `door_05_jalkeen`, `door_06_jalkeen`, `door_07` (korjattu), `door_07_jalkeen`, `door_15`–`door_19` (16 ja 17 uusia)
- täyteikonit `kuvitukset/taytteet/tayte_01_oliivi.png` … `tayte_10_kala.png` (läpinäkyvä tausta). Vaihda ne nykyisten säiliörajausten tilalle (L2, L5, L6).

## B. Ennen luukun päivää / pienemmät

- **L4:** palojen säde on edelleen noin puolet pohjan säteestä. Kun pala asetetaan pohjalle, se kasvaa oikeaan kokoon, mikä toimii. Silti lapsi voi ihmetellä, miksi palat kasvavat. Harkitse isompia paloja tai pienempiä pohjia.
- **L4:** avustettu eteneminen kuittaa "Kolme pizzaa koossa.", vaikka lapsi ei koonnut niitä. Näytä silloin pizzat valmiiksi koottuina ja kuittaus muodossa "Poksi kokosi pizzat."
- **L4:** yksi pala oli alueen alareunan ulkopuolella (puolittain piilossa).
- **L2:** jälkikuvan aloitusnäkymä on hahmoissa, ja jäljet ovat alempana. Aloita näkymä jälkien kohdalta.
- **L1:** pienin zoom rajaa yhä kuvaa. Salli loitontaminen niin pitkälle, että koko kuva mahtuu näkyviin.
- **Pääkuva:** luukut 13 (Basson paita), 17 (Poksin silmä), 16 ja 8 (apinoiden kasvot) sekä 22–23 (täytteet) ovat yhä hahmojen tai täytteiden päällä. Ne ovat nyt hillittyjä, joten tämä ei ole kriittistä, mutta siirrä ne mieluummin viereen.
- **Pääkuva:** ensimmäisessä latauksessa kuva oli hetken hyvin tumma ennen kuin se kirkastui. Tarkista, onko tämä tarkoituksellinen.
- **Vaihekuva 1:** Markon havainto: oikean reunan apinalla (luukun 8 kohdalla) molemmat kädet ovat pizzan samalla puolella. Korjattu kuva on valmis tiedostossa `kuvitukset/01_ahneuden_varjo_korjattu.png`, ja Marko vaihtaa sen alkuperäisen tilalle. Sommittelu on sama, mutta ChatGPT renderöi kuvan uudelleen, joten tarkista luukkujen kohdistus vielä kerran.
