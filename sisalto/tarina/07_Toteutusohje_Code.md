# Toteutusohje Code-sessiolle: Pizzatehtaan kadonnut sydän (v2)

Kirjoittanut Claude (projektin koordinaattori) 29.11.2026. Marko hyväksyy kaiken ennen julkaisua.

## Tärkein ensin

- **Takaraja:** luukku 1 aukeaa 1.12.2026 klo 00.00 Europe/Helsinki. Ennen sitä valmiina **luukut 1–7 kokonaan**. Luukut 8–24 voi lisätä joulukuun aikana, kunhan jokainen on valmis ennen omaa päiväänsä. Tavoite on silti kaikki ennen 1.12.
- **Tarinan lähde on `01_Kasikirjoitus_v2.md`.** Alkuperäinen `01_Kasikirjoitus.md` on vain arkistoa.
- **Tarina korvaa nykyisen /joulu/-sivun sisällön.** Vanhan tarinan data (`sisalto/joulukalenteri-fi.json` v0.1, `julkinen/joulu/luukut.js`) ja vanhan tarinan kuvat door_01–door_10 eivät kuulu uuteen tarinaan. Älä käytä niitä.
- Muut paketin tiedostot pätevät: `03_Kuvakasikirjoitus.md` (vaihekuvat ja niiden vaihtumiskohdat), `04_Matematiikka_ja_minipelit.md` (täytearvot), `05_Digitaalinen_toteutus_ja_arviointi.md` (reunaehdot, saavutettavuus).

## Mikä muuttuu nykyiseen /joulu/-sivuun

1. **Tausta:** vaakasuuntainen pelilauta vaihtuu 2:3-pystykuvaan, joka vaihtuu viidessä vaiheessa (`kuvitukset/01_…`–`05_…`). Vaihe vaihtuu tarinallisen käänteen jälkeen kuvakäsikirjoituksen mukaan: vaihe 2 luukun 8 lapsen vuoron jälkeen, vaihe 3 luukun 17 jälkeen, vaihe 4 luukun 20 jälkeen ja vaihe 5 luukun 24 jälkeen. Vaihe 4 on vielä tekeillä; käytä vaihetta 3, kunnes se tulee.
2. **Numerokenttä ja oikein/väärin-tarkistus poistuvat.** Tilalle tulevat luukkukohtaiset toiminnalliset tehtävät (alla). Kalenteri ei koskaan sano "väärin". Jos lapsen teko ei ratkaise tilannetta, maailma reagoi (vaaka ei tasapainotu, uuni ei vielä yski), ja lapsi voi kokeilla uudelleen.
3. **Luukun rakenne:** tarina ennen → lapsen vuoro → tarina jälkeen. Jaa v2-käsikirjoitus `[[LAPSEN VUORO: …]]`-merkintöjen kohdalta. Luukuissa 2 ja 24 on kaksi vuoroa, joten niissä on kolme tarinaosaa. Merkinnän teksti on ohje sinulle, ei näytettävää tekstiä.
4. **Tarinan jälkiosa näkyy vasta lapsen teon jälkeen.** Tarjolla on aina myös painike **"Ohita tehtävä"** (avustettu eteneminen; nimi oli "Näytä, miten tarina jatkuu" 3.12.2026 asti, P51). Sillä ei ole seurauksia: luukku merkitään koetuksi samalla tavalla. Nappi on toissijainen nappi, ei tekstilinkki, ja se kysyy varmistuksen Poksin suulla (P52).
5. **Ei aikapainetta, pisteitä, tuloslistoja eikä palkintomerkkejä.**

## Yhteiset ominaisuudet

### Toivepizza (luukku 2 ja luukku 24)

- Luukussa 2 näytetään tyhjä pizzapohja ja kymmenen täytettä samassa järjestyksessä kuin pääkuvan alalaidassa. Lapsi napauttaa täytteitä pizzalle ja pois, kunnes painaa Valmis. Ei määrärajaa, ei arvoja näkyvissä, ei oikeaa vastausta.
- Tallennus localStorageen omalla avaimella (esim. `pl-joulu-2026-v2-toivepizza`), taulukkona täytteiden tunnisteita. Lapsi voi vaihtaa toivettaan palaamalla luukkuun 2. Mitään ei lähetetä minnekään, eikä nimeä kysytä.
- Paikkamerkki `{TOIVEPIZZA}` käsikirjoituksessa korvataan luettelolla partitiivissa: oliivia, tomaattia, ananasta, sinihomejuustoa, katkarapuja, munakoisoa, rucolaa, herkkusieniä, kinkkua, kalaa. Kaksi täytettä: "kalaa ja ananasta". Kolme tai useampi: "oliivia, tomaattia ja kalaa". Luukussa 2 ensimmäinen kirjain isolla ("Kalaa ja ananasta!"). Jos täytteitä ei valittu yhtään: luukussa 2 "– Pelkkä pohja! Sekin on rohkea valinta!" ja luukussa 24 "pelkkä rapea pohja".
- **Varapolku luukussa 24:** jos tallennettua toivetta ei ole, Basso sanoo ennen loppua "– Hetkinen. Me emme ole vielä kysyneet sinulta!", ja lapsi valitsee toivepizzansa siinä kohdassa samalla käyttöliittymällä.

### Lyhty

- Basson lyhty on lapsen paikka tarinassa. Toteuta se käyttöliittymän pieneksi lyhdyksi, ei kuvaan piirrettynä: lyhdyn valo kirkastuu jokaisesta koetusta luukusta (24 portaatonta askelta). Ei numeroa eikä pisteitä.
- Luukku 1 sytyttää lyhdyn. Jouluaattona lyhty on kirkkaimmillaan.

### Robotin lauseke (luukku 11)

- `{LAPSEN_LAUSEKE}` = lapsen vaa'alle asettamien täytteiden arvot isoin kirjaimin sanoina robotin äänellä, esim. "VIISI PLUS KAKSI PLUS KOLME".

### Tila

- Pidä erillään: avatut luukut, koetut luukut (lapsen vuoro tehty tai ohitettu) ja toivepizza. Käytä uusia avaimia, jotta vanhan v0.1-kalenterin tila ei sekoitu uuteen.
- Kehittäjätila `?kaikki=1` säilyy. Päivitä `joulukoe`-vartija uuteen dataan.
- Vanhojen luukkujen uudelleen avaaminen ei palauta tehdasta synkemmäksi.

## Luukkujen 1–7 tehtävät (riittävä taso 1.12.)

Pidä toteutus yksinkertaisena ja kosketukselle sopivana. Hienompi pelillisyys voi tulla myöhemmin.

| # | Lapsen vuoro | Toteutus | Kun valmis |
|---|---|---|---|
| 1 | Etsii kolme puuttuvaa valokiveä | Lyhty, jossa 10 värillistä paikkaa täytteiden väreissä. Paikallaan musta, punainen, keltainen, sininen, oranssi, violetti ja vihreä (1–7). Puuttuvat ruskea, pinkki ja turkoosi (8–10) ovat piilossa päiväkuvassa: ruskea herkkusienisäkin vieressä, pinkki kinkun luona, turkoosi kalasäiliön alla. Napautus siirtää kiven lyhtyyn omaan väripaikkaansa. | Kun 10 kiveä on paikallaan, lyhty syttyy. |
| 2a | Kokoaa toivepizzan | Ks. Toivepizza. | Valmis-painike. |
| 2b | Ennustaa seuraavan jälkiryhmän | Ennen-kuvassa ryhmät, joissa 1, 2 ja 4 jälkeä, ja seuraavan ryhmän päällä on repaleinen pahvinpala. Lapsi valitsee ennusteen (5–9). Sitten lapsi napauttaa kuvassa näkyvää pahvinpalaa, ja avautuu lähikuva `door_02_jalkeen.png`, jossa pahvinpala on nostettu ja sen alla on kahdeksan jäljen ryhmä. Ennuste 7: Poksi kehuu omaa sääntöä (ks. käsikirjoitus). Muu luku: "Jälkien tekijällä oli ehkä eri sääntö kuin sinulla." Ei arviota. | Paljastuksen jälkeen. |
| 3 | Kummitushuhut | Valinnat 3, 4, 7, 14 ja "ei voi tietää". Luku: Poksi kysyy "Mistä sen tietäisi?" ja lapsi voi valita uudelleen tai jatkaa. "Ei voi tietää": Poksi sanoo "Niin minäkin ajattelin." | Kun lapsi on valinnut "ei voi tietää" tai jatkaa. |
| 4 | Kokoaa palat pizzoiksi | Kolme yhtä suurta pizzaa leikattuna 4, 8 ja 16 palaan, palat sekaisin. Kaikilla paloilla on sama säde (pituus kärjestä reunaan); vain kärjen kulma muuttuu (90°, 45°, 22,5°). Muuten koottu pizza olisi eri kokoinen ja luukun ajatus kumoutuisi. Lapsi napauttaa palan ja sitten pohjan (tai raahaa). | Kun kolme pizzaa on koossa. |
| 5 | Muodostaa arvon kymmenen | Kymmenen täytettä arvoineen ja pizzapohja. Summa näkyy pohjan reunassa. Kun summa on 10, pizza siirtyy riviin ja uusi pohja tulee. Lapsi voi tehdä useita. Lopuksi Poksi näyttää yhden yhdistelmän, jota lapsi ei tehnyt. Jos oliivia ei käytetty, Basso kysyy oliivista. | Valmis-painike, kun vähintään yksi kymppi on tehty. |
| 6 | Laskee jäljelle jääneet tomaatit | Animaatio: 8 tomaattia, imu vie 3 ja sitten 2. Tomaatit näkyvät, joten ne voi laskea. Lapsi valitsee määrän 0–8. | Valinnan jälkeen tarina jatkuu ("KOLME?!"). |
| 7 | Päättelee puuttuvat päivät | Paperissa näkyy maanantai, tiistai ja keskiviikko. Lapsi valitsee, montako puuttuu (1–7), ja napauttaa paperin toista puolikasta näkymässä. | Kun puolikas on löydetty. |

## Luukut 8–24

Tehtävät on kuvattu `[[LAPSEN VUORO]]`-merkinnöissä. Toteuta ne joulukuun aikana järjestyksessä niin, että jokainen on valmis ennen omaa päiväänsä. Luukut 17 ja 21 jättävät vastauksen tarkoituksella auki, koska tarinan oma vastaus tulee seuraavan luukun alussa. Minipelit (selainpelit) ovat myöhempi lisä, eivät 1.12. ehto.

## Kuvat

- Päiväkuvat (`kuvitukset/door_01.png` jne.) tulevat ChatGPT:ltä Markon hyväksymänä. Kuvissa ei ole tekstiä eikä numeroita.
- Osassa luukkuja on päiväkuvan lisäksi lähikuva (esim. `door_02_jalkeen.png`), joka avautuu, kun lapsi napauttaa kuvasta oikeaa kohtaa. Lähikuvan ei tarvitse olla samaa sommittelua kuin päiväkuva. Ensimmäinen on luukussa 2 (pahvinpalan alla olevat jäljet).
- Jos luukun päiväkuvaa ei vielä ole, näytä rajaus vaihekuvasta luukun kohdalta. Sisältö ei odota kuvia.
- Luukkujen sijainnit: määritä 24 luonnollista kohtaa vaihekuvaan 1 (luukku 1 on Basson lyhdyssä), suhteellisina koordinaatteina, sekoitetussa järjestyksessä, pieni numero käyttöliittymässä. Tarkista kohdistus jokaisessa vaihekuvassa, koska kuvat eivät ole pikselitarkasti samoja.

## Hyväksymiskriteerit 1.12.

- Luukut 1–7 voi kokea alusta loppuun ilman oikeaa vastausta, ja jokaisessa on avustettu eteneminen.
- Kalenteri ei sano missään "väärin".
- Toivepizza säilyy sivun uudelleenlatauksen yli, ja varapolku toimii, kun tallennusta ei ole.
- Toimii kännykällä pystyasennossa ja näppäimistöllä.
- `?kaikki=1` avaa kaiken testausta varten.
- Marko on käynyt luukut 1–7 läpi ja hyväksynyt ne.
