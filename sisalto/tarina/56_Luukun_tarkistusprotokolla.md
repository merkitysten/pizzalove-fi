# Luukun tarkistusprotokolla (koordinaattori)

Marko 7.12.2026: «tämän tason ongelmia ei kyllä pitäisi pystyä syntymään». Tämä on koordinaattorin oma tarkistuslista. Se on kirjoitettu P68:n (äänitila hyppäsi loppuun), P69:n (ensimmäinen tavu katosi) ja P70:n (ohjeääni katkaisi alkutarinan) jälkeen. Kaikki kolme olisi löytynyt tällä listalla ennen kuin luukku aukesi.

## Milloin

1. **Heti kun luukun kaikki osat ovat kalenterissa:** tarinateksti, alku- ja jälkikuva, tehtävä, äänet (a, b, koukku, tehtava-NN-*) ja värityskuva. Ei illalla eikä luukun aamuna, vaan samana päivänä kun viimeinen osa tulee.
2. **Uudelleen aina kun jokin osa muuttuu:** uusi tai leikattu äänitiedosto, vaihdettu kuva, muutettu teksti tai Coden commit, joka koskee luukkua, ääntä tai tehtäviä (`git log` ennen tarkistusta). Muutos yhteen luukkuun voi rikkoa toisen, joten Coden ääni- tai tehtävämuutoksen jälkeen ajetaan kohta D kaikille jo julkaistuille luukuille, joissa on ääni.
3. **Luukun aamuna** lyhyt tarkistus live-sivulla: luukku aukeaa, alkuosa soi, ei virheitä konsolissa.

## A. Tarina ja teksti

- Teksti vastaa äänitettä sanasta sanaan (`kasikirjoitus.md` ↔ äänitys).
- Nimisäännöt: kadonnut asia on «joulupizzan resepti» (P65). Hahmojen nimet oikein.
- Juonen logiikka: jokaiselle tapahtumalle on syy tarinassa (esim. mistä säiliö meni kiinni), jatkuvuus edellisiin luukkuihin (resepti varastettiin jo aiemmin), ei ristiriitoja.
- Sävy myönteinen, ei huijaus- tai piilotuskehystä matematiikasta.
- Lapsen sanat: ei ammattikieltä («yläpala»).

## B. Kuvat (alku, jälkeen, tehtäväkuvat)

- **Talvi** (P63): lunta tai jäätä, ikkunoissa talvi tai yö.
- Ei tekstiä kuvissa. Pizzoilla ei kasvoja.
- **Täysikokoisena hahmo kerrallaan** (P67): kädet, jalat ja kengät lasketaan, ja jokaisesta kädestä seurataan käsivarsi olkapäähän asti. Ei hyväksytä pienestä esikatselusta.
- Tuntomerkit: Poksi luukusta 9 alkaen P79:n mukaan (`referenssit/poksi_referenssisarja_v2.png`): neliömäinen suljettu laatikko, isot kiiltävät silmät, pinkki sydän poskella, keltaiset raajat, punaiset hanskat valkoisin kalvosimin, punaiset lenkkarit valkoisin pohjin; luukuissa 1–8 vanha pystylaatikko-Poksi. Muut laatikot eivät saa näyttää Poksilta. Kansi ruudullinen metsästyslakki ja viitta, punainen kaulaliina, ei sydäntä, pinkit lenkkarit, kasvot näkyvät. Loota pizzapalamerkki, siniset hanskat ja lenkkarit. Pahvi lommoinen kulma ja paikat.
- Hahmojen kasvot näkyvät myös vauhdikkaissa kohtauksissa. Ei tuplahahmoja.
- Kuva vastaa sitä tarinan hetkeä, jossa se näytetään.

## C. Värityskuva

- Samat anatomiatarkistukset kuin B, täysikokoisena.
- `iso-NN.webp`, `esikatselu-NN.webp` ja `luukku-NN.pdf` ovat sekä `julkinen`- että `docs`-kansiossa. PDF avautuu ja tulostuu yhdelle A4:lle.

## D. Toiminta selaimessa (tyhjä localStorage, 390 × 844 ja 360 × 640)

Joka kohdassa luetaan soittimen aika ja ladatut äänitiedostot, jotta tiedetään mikä raita soi ja soiko se loppuun.

1. **Tekstitila (oletus):** alkuosa → tehtävän kaikki vaiheet → väärä vastaus → takaisinsiirto → oikea vastaus → jälkikuva → Jatka → b-osa → koukku → värityskuva → Tulosta. Lisäksi «Ohita tehtävä» -polku.
2. **Äänitila (Ääni päällä, teksti pois), tyhjällä tilalla:** alkuosa soi koko kestonsa, sitten tehtävän 1. ohje. Mikään ääni ei katkaise toista. Vaiheohjeet soivat oikeissa kohdissa. b-osa soi koko kestonsa, sitten koukku, sitten värityskuva. Ruutu ei hyppää.
3. **Ääni ja teksti päällä:** sama kulku, teksti näkyy.
4. **Hidas verkko** (Slow 3G): kohta 2 uudelleen, koska äänivirheet ovat usein ajoituksesta kiinni.
5. **Luukun avaaminen uudelleen** ja jo koetun luukun näkymä.
6. Konsolissa ei virheitä.
7. **Vedot kosketuksella:** jokainen raahattava esine testataan kosketusvedolla, joka liikkuu heti ilman pitoa (lapsi liu'uttaa heti). Hiiritesti ei riitä (P75). Markon puhelintestissä kokeillaan sekä napautusta että liu'uttamista.
8. **Asettelu puhelinleveydellä (P76):** jokaisen osion ja tehtävävaiheen kuvakaappaus 390 px:n leveydeltä katsotaan silmällä. Kaksi kysymystä joka kuvasta: ulottuuko jokin kortin reunan yli, ja onko jokainen nappi sen asian vieressä, jota se ohjaa (esim. «Kuuntele uudelleen» ohjeen vieressä). Pelkkä «ei vaakavieritystä» ei riitä.
9. **Tulos jää näkyviin (P77):** jokaisen tehtävän lopussa katsotaan, jääkö lapsen tekemä tai tehtävän tulos (esim. yhdistetty paperi) näkyviin kuittauksen jälkeen, ja ehtiikö lapsi nähdä sen ennen kuin mikään vaihtuu. Kuittaus ei saa korvata tulosta.

## E. Äänitiedostot

- Kaikki odotetut tiedostot ovat palvelimella (a, b, koukku, tehtava-NN-1…).
- Puhe alkaa 0,5 s kohdalla (P69). Loppu leikataan vasta ≥ 0,3 s tauon kohdalta (sanan loppu ei katkea).
- Jokaisen tiedoston kesto ja leikkauskohdat tarkistetaan alkuperäisestä nauhasta: ennen alkukohtaa hiljaisuutta, lopun jälkeen hiljaisuutta.
- **Jokaisen jakson sisältö luetaan tekstityksestä ja verrataan sivun tekstiin:** ensimmäinen ja viimeinen repliikki mukana, ei toistettuja sanoja (uusintaotot), ei puuttuvia repliikkejä. Tekstitys kirjoittaa huudot ja nimet usein väärin («Kuule!» = «KOLME!», «Tasso» = «Basso»), joten epäselvä kohta tarkistetaan energiasta: lyhyt puhepurske ennen jakson alkua tai lopun jälkeen on usein uusintaotto tai puuttuva huuto.
- **Hiljaiset kohdat (P76):** puhejaksojen voimakkuus verrataan tiedoston mediaaniin; yli 10 dB hiljempi jakso nostetaan ennen julkaisua.
- Huudot ja muut selvästi muuta puhetta voimakkaammat kohdat tasataan ennen `kasittele.sh`:ta, ja valmiin tiedoston kokonaisvoimakkuus mitataan (noin −20 LUFS).

## F. Mitä koordinaattori ei voi tarkistaa

- **Koordinaattori ei kuule ääntä.** Äänen olemassaolo, kesto, järjestys ja leikkauskohdat mitataan, mutta lausuttu sisältö ja kuulostaako se hyvältä vaatii kuuntelijan.
- **Testiselain ei ole iPhone.** Se ei estä ääntä kuten Safari, joten P68:n kaltainen vika ei näy siinä.
- Siksi jokaisen tarkistuksen lopuksi Markolle lähetetään lyhyt kuunteluohje (noin 3 min): luukku N iPhonella, Ääni päällä, alusta loppuun, ja mitä pitää kuulla missäkin järjestyksessä. Luukkua ei merkitä tarkistetuksi ennen tätä.

## G. Some

- Somekuvat ja -tekstit «Luukku N: Nimi» -muodossa, ei juonipaljastuksia, kuva vastaa luukkua.

## Kirjaus

Jokaisesta tarkistuksesta yksi rivi tämän tiedoston loppuun: päivä, luukku, mikä laukaisi tarkistuksen, mitä tarkistettiin, mitä löytyi ja mitä jäi tarkistamatta.

## Tarkistusloki

- 7.12.2026, luukut 6 ja 7: kohta D2 tyhjällä tilalla. Löytyi P70 (ohjeääni katkaisee alkuosan). Code korjaa.
- 7.12.2026 klo 7.50, luukut 6 ja 7: laukaisija Coden P70 (234c885), live-sivu. Kohta D2 alkuosa tyhjällä tilalla 390 × 844: luukku 6 alkuosa soi 0:34 loppuun ja sen jälkeen tehtava-06-1 (0:05); luukku 7 alkuosa (1:27) alkaa eikä katkea ensimmäisten sekuntien aikana. P70 korjattu. Tarkistamatta: luukun 7 kulku alkuosan jälkeen, D4 hidas verkko, iPhone-kuuntelu (Marko).
- 7.12.2026 klo 8.30, luukut 6 ja 7: laukaisija Markon havainto ylimääräisestä «Basso»-sanasta. E-kohta tekstityksestä kaikille jaksoille: luukku 7 b ylimääräinen «Basso» poistettu; luukku 6 b:stä puuttui «KOLME?!», lisätty. Muut jaksot kunnossa. Tarkistamatta: Markon kuuntelu (06-b:n huuto oikea otto, 07-b sujuu).
- 7.12.2026 klo 8.20, luukku 7: testaajapalaute, paperien yhdistäminen liu'uttamalla ei onnistu. Syy: kosketusveto odottaa 180 ms:n pitoa (sama luukuissa 4 ja 6). P75 Codelle. Löytyi vasta palautteesta, koska testit tehtiin hiirellä; kohta D7 lisätty.
- 7.12.2026 klo 11.38, luukku 7: Markon kuvakaappaus puhelimesta. Laatikkokuva ulottuu kortin reunan yli (`.laatikko` −32 px), ja «Kuuntele uudelleen» on kortin alla kaukana ohjeesta. P76 Codelle. Löytyi vasta Markolta, koska kokeet mittasivat vieritystä eivätkä asettelua, eikä kukaan katsonut kuvia puhelinleveydellä; kohta D8 lisätty.
- 7.12.2026 klo 11.44, luukku 7: Markon kuvakaappaus. Kuittaus tyhjensi kortin 1,2 s palojen liittymisen jälkeen, ja yhdistetty paperi (vastauksen testi) katosi. P77 Codelle; kohta D9 lisätty.
- 7.12.2026 klo 14.45, luukut 1–7: P76-mittaus kaikille julkaistuille äänille. Luukku 4 a «Poksi ehdotti» nostettu +10 dB; muut puhujamerkinnät −8…−9 dB jätetty.
- 7.12.2026 klo 18.45, luukku 8: laukaisija Coden P77 (c7788af) ja Markon pyyntö. Live `?paiva=8&ruudut=0` 390 × 664, kosketus: uusi ohje näkyy; vino leikkaus hylätään, palat jäävät näkyviin ja kysytään «Ovatko palat yhtä suuret?»; keskelle napautettu pystyleikkaus hyväksytään; jälkikuva `luukku-08-jalkeen` näkyy koko ruudulla Jatka-napilla; Jatka vie tarinaan, koukkuun ja värityskuvaan. Ääniä (luukku-08-a/b/koukku, tehtava-08-1) ei vielä ole, joten kohdat E ja D2 tehdään, kun Marko on äänittänyt. Kuvissa vanha Poksi (P79 koski luukusta 9 alkaen).
