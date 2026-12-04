# Kalenterin tyylisäännöt (Joulupizzan salaisuus)

Koordinaattori 1.12.2026 Markon pyynnöstä. Nämä säännöt koskevat jokaista luukkua, ruutua ja tehtävää. Kun teet uuden elementin, katso ensin täältä. Jos jokin ei sovi sääntöön, kysy ennen kuin keksit uuden tyylin. Säännöt syntyivät P39–P41b-korjauksista, ettei samoja asioita tarvitse korjata uudelleen.

## 1. Värit

| rooli | väri |
|---|---|
| yö, tummat paneelit ja pyöreät napit | tummanvioletti (`--tausta` #140f1c ja aloitusruudun paneelin violetti) |
| korostus, reunukset, kuvakkeet, päänappi | kulta (`--kulta` #FFC53D, otsikot #f6c862) |
| luukun tunniste «Luukku N: Nimi» | kulta, ei taustalaatikkoa (P55, 4.12.2026; oranssi päivämäärälappu poistettu). ⚠️ **Kulta on vaalealla pohjalla eri väri:** `--kulta` #FFC53D on arkin kermalla (#FFFDF8) kontrastina **1,55:1** ja tehtäväkortilla (#fff7ef) **1,48:1**, kun pienen tekstin raja on 4,5:1. Vaalealla säiliöllä käytetään saman sävyn tummaa kultaa `--kulta-tumma` #8c5a10 (**5,77:1**); tummalla pohjalla kirkas kulta #f6c862 (värityskuvakortti **9,84:1**). Molemmat luetaan yhdestä muuttujasta — älä kirjoita hexiä uudelleen. |
| tarina-arkki | lämmin kerma, teksti `--musta` |
| täytteet | aina täytteen oma valokiven väri (sama kuin lyhdyssä): oliivi musta, tomaatti punainen, ananas keltainen, sinihomejuusto sininen, katkarapu oranssi, munakoiso violetti, rucola vihreä, herkkusieni ruskea, kinkku pinkki, kala turkoosi |

Ei mustia, harmaita tai sinisiä nappeja. Ei uusia värejä ilman kysymistä.

## 2. Napit (vain nämä neljä)

Kaikki pillerit ovat samankokoisia: korkeus noin 48–52 px, Poppins 16 px lihava, ei kolmiulotteista alavarjoa.

1. **Päänappi:** kultainen täytetty pilleri, tumma teksti. Yksi päänappi ruudussa tai valikon osiossa. Esim. "Aloita", "Valmis", "Osta Pizza Love", "Kyllä, tyhjennä".
2. **Toissijainen nappi:** kultareunainen pilleri, läpinäkyvä tausta, kultainen teksti, tarvittaessa oma kultainen kuvake vasemmalla. Esim. "Kuuntele Bassoa", "Missä tämän päivän luukku on?", "Tutustu Pizza Love -peleihin", "Jaa kalenteri kaverille", "Aloita alusta".
3. **Tekstilinkki:** pieni ja hillitty, ei laatikkoa. Esim. "Peruuta". Tehtävän ohitus ei ole tekstilinkki vaan toissijainen nappi "Ohita tehtävä" (Marko 3.12.2026, P51).
4. **Pyöreä kuvakenappi:** tummanvioletti, kultainen reunus, kultainen SVG-kuvake, vähintään 44 × 44 px. Sulkemisnappi, ääni- ja tekstikytkin. Pois-tila: himmeä kuvake ja vinoviiva. Teksti vain aria-labelissa.

Ei mustia, harmaita, kermanvärisiä, oransseja tai suorakulmaisia nappeja.

## 2b. Laatikot ja avattavat osiot

Avattavan osion (details) sisältö saa saman sisävälin joka reunalle, myös alas (noin 18–20 px). Viimeinen kappale ei saa olla kiinni laatikon alareunassa.

## 2c. Lisätehtäväkortti (P57, Marko 4.12.2026)

Vapaaehtoinen lisätehtävä tarjotaan **korttina, ei pillerinä**. Marko ei puhelimella
huomannut lisätehtävää lainkaan: kermanvärinen pilleri hukkui luukun loppuun, silmä
hyppäsi värityskuvaan, eikä napista näkynyt, mitä siinä tehdään.

- Kerma kortti (`#fff7ef`) kultareunuksella (`2px solid #d9a441`, kulma 14 px).
- Vasemmalla pieni kuva 72–96 px, oikealla kertojan houkuttelulause ja sen alla **päänappi**
  (kohta 2.1). Lisätehtävä on luukun loppuosan ainoa uusi asia, joten sen nappi on päänappi;
  «Tulosta» ja «Sulje luukku» jäävät kortin alle omaan tyyliinsä.
- Järjestys luukun lopussa: kuittaus → lisätehtäväkortti → värityskuva → Tulosta / Sulje luukku.
- Kuva, lause ja napin teksti tulevat `tehtavat.json`:ista (`korttiKuva`, `korttiLause`,
  `korttiNappi`), eivät koodista.
- ⛔ **Jos kuvaa ei ole, korttiin ei piirretä mitään sen tilalle** (kohta 7b). Kortti toimii
  ilman kuvaa.
- ⛔ Napille ei anneta `nappi--vaalea`- eikä `nappi--kevyt`-luokkaa. Molemmat on kokeiltu, ja
  jälkimmäinen näytti linkiltä laatikossa (mitattu 3.12.2026).

## 3. Kuvakkeet ja kaikki kuvat: ei mitään valmista

**Kalenterissa ei käytetä missään valmiita kuvia** (Marko 1.12.2026): ei emojeita, ei kuvakekirjastoja, ei kuvapankkikuvia, ei fontin symbolimerkkejä kuvakkeina (esim. ✕, ▶, ✓). Jokainen kuva ja kuvake on jompaakumpaa:
1. tehty ChatGPT:n kuvageneroinnilla Markon kanssa sovitun mukaan, tai
2. meidän harkitsema ja työstämä yksityiskohta, esim. Coden piirtämä SVG-kuvake, jonka Marko on hyväksynyt.

Kuvakkeiden tyyli: lyhdyn tyyli, eli kultainen viiva, pyöreät päät ja tarvittaessa lämmin täyttö. Aiheet tarinasta: kaiutin, kirjepaperi, lyhty. Uusi kuvake näytetään Markolle ennen käyttöönottoa.

## 4. Sijoittelu

- Ohjaimet eivät mene kuvituksen päälle, koska kuvan kohdat ovat tehtäviä (esim. luukun 2 pahvinpala oikeassa alakulmassa). Ainoa poikkeus on sulkemisnappi oikeassa yläkulmassa.
- Luukun ohjaimet ovat päivämäärälapun rivillä oikealla.
- Sulkemisnappi ei saa peittää otsikkoa tai tekstiä: varaa tilaa oikealle.
- Ei kahta ohjainta vierekkäin tekstipalstan sivussa, koska se kaventaa tekstiä.

## 5. Tasaus ja typografia

- **Tarina-arkki:** vasen tasaus, Poppins, vähintään 17 px, rivinväli noin 1,6.
- **Ponnahdusruudut** (aloitus, valikon otsikot): kaikki keskitetty, ei sekatasausta.
- Otsikot kultaisella tummalla pohjalla tai mustalla kermalla, lihava.
- Toissijainen tieto (esim. valikkorivi) pienempänä ja himmeämpänä, ei omana otsikkonaan.

## 6. Tekstit ruudulla (mikroteksti)

- Lyhyt, konkreettinen ja tarinan äänellä. Yksi asia kerrallaan.
- Tehtävän ohje kertoo, mitä lapsi tekee, ja liittyy tarinaan: "Kerro Bassolle toivetäytteesi.", ei "Kokoa oma toivepizzasi. Ei rajoja eikä oikeaa vastausta."
- **Ei selittäviä tai vakuuttelevia lisälauseita** ("ei rajoja", "ei oikeaa vastausta", "tämä on turvallista"). Jos lause kertoo jotain, minkä lapsi näkee muutenkin, se jätetään pois.
- Ei sanoja, jotka sekoittuvat tarinan esineisiin (esim. "valo" muussa kuin lyhdyn merkityksessä).
- Napin teksti on verbi tai lyhyt kutsu: "Aloita", "Valmis".
- Hahmojen palautteet ovat repliikkejä ja puhuja nimetään: "– Seitsemänkin on järkevä! Poksi sanoi. – …"
- **Palaute on lisä** (Marko 2.12.2026): tarinan pitää toimia, vaikka lapsi ei lukisi tehtävän palautetekstiä lainkaan. Tarinan seuraava osa ei saa nojata palautteeseen, eikä palaute saa olla ainoa paikka, jossa jotain tärkeää kerrotaan.
- Kalenteri ei arvioi lasta: ei "väärin", ei rastia. Oikean vastauksen saa tunnustaa ("Sinä hoksasit…").
- Ei ajatusviivoja (–, —) ruudun ohjeteksteissä; repliikkiviiva on sallittu.
- Kaikki tekstit positiivisia.

## 7. Kuvat

- Kuvat ovat tekstittömiä, paitsi otsikkokirjaimet ja somekuvat. Kylttien tekstit tulevat koodista.
- Pizzoilla ei ole kasvoja.

- **Hahmon kasvot ja tuntomerkit näkyvät aina (P63, Marko 4.12.2026):** myös vauhdikkaissa kohtauksissa. Kannen ruudullinen viitta, punainen kaulaliina ja pinkit lenkkarit, Basson omat piirteet jne. näkyvät, eikä hahmo käänny selin tai väänny tunnistamattomaksi liikkeen takia. (Luukun 6 alkukuva piirrettiin tästä syystä kolmesti.)
- **Aina talvi (P63, Marko 4.12.2026):** jokaisessa luukun kuvassa, myös jälkeen- ja tehtäväkuvissa, on lunta tai jäätä, ja ikkunoissa näkyy talvi tai yö. Ei aurinkoista säätä eikä kesäistä vaaleaa taustaa.

## 7b. Tehtävien näkyvät osat ovat kuvitusta (Marko 2.12.2026)

Kaikki, mitä lapsi näkee ja liikuttaa tehtävässä, näyttää kuvitukselta eikä koodilla piirretyltä matemaattiselta kaaviolta: ei geometrisia ympyröitä, viivoja, pisteruudukkoja tai kaaviomaisia osia. Esimerkiksi kassakaapin lukko on kuvituksen tyylinen nuppi, jota käännetään, ei koodilla piirretty kellotaulu.
- Liikkuvat ja vaihtuvat osat tehdään ChatGPT:llä samaan kuvitustyyliin omina kuvinaan (esim. nuppi omana kuvanaan, avautunut kaappi omana kuvanaan) tai rajataan valmiista kuvituksesta.
- Animaatio liikuttaa näitä kuvia (kääntö, liu'utus, häivytys), se ei piirrä uutta grafiikkaa.
- Kun tarvitset uuden kuvan, kirjoita kuvatilaus koordinaattorille. Älä korvaa puuttuvaa kuvaa piirroksella.
- **100 % sääntö (Marko 3.12.2026):** luukuissa ei ole lainkaan Coden piirtämää grafiikkaa, ellei Marko ole antanut siihen erillistä lupaa. Väliaikaista piirrosta ei julkaista luukkuun edes kuvaa odottaessa. Luvat on lueteltu päätöslokin kohdassa P47.

## 8. Liike ja ajoitus

- Päivän luukun kimallus alkaa 8 sekunnin päästä (lapsi saa etsiä ensin).
- Lisätehtäväkortin kimallus alkaa 2 sekunnin päästä, kolme kertaa (P57).
- ⛔ **Lapsen oman teon tulos ei katoa ajastimella.** Jos tehtävä vaihtaa kuvan — avattu holvi,
  avattu säkki — lopputulos jää ruudulle, ja sen alle tulee päänappi «Jatka». Vasta siitä
  kuittaus. Ajastin saa jatkaa vain silloin, kun sitä edeltää **viesti**, joka siirtyy
  kuittauksena tarinaan. (Sama sääntö kuin jälkeen-kuvassa, E5.)
- Ei automaattista äänen toistoa ennen lapsen napautusta.
- Kaikelle liikkeelle `prefers-reduced-motion`-vaihtoehto.

## 9. Tarkistus ennen kuin näytät Markolle

1. Onko jokainen nappi jokin kohdan 2 neljästä, ja ovatko pillerit samankokoisia?
2. Onko jokainen kuva ja kuvake omaa työtä (kohta 3), ei emojeita, kirjastoja tai symbolimerkkejä? Näyttääkö tehtävän jokainen näkyvä osa kuvitukselta (kohta 7b)?
3. Onko tasaus yhtenäinen?
4. Peittääkö mikään ohjain otsikkoa, tekstiä tai tehtävän kohdetta kuvassa?
5. Läpäiseekö jokainen ruudun teksti kohdan 6?
6. Jos lapsi teki jotain, mikä näkyy kuvana: jääkö se ruudulle, kunnes hän itse jatkaa (kohta 8)?
7. Kuvakaappaus puhelimen koossa (375 × 812).
