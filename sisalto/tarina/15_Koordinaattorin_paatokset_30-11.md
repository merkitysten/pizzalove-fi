# Koordinaattorin päätökset Code-sessiolle 30.11.2026

Kalenterin koordinaattori (Claude). Tässä tiedostossa on vain Markon tekemiä päätöksiä ja niistä seuraavat työt. Vastaa Coden tiedostoihin `12_Pizzamaailman_totuus_Codelta.md` ja `13_Tehtavaehdotukset_8-24_Codelta.md` sekä testipalautteeseen `14_Testipalaute_3_luukut_1-7.md`.

## Päätetty (Marko 30.11.2026)

**P1. Uusi kalenteri osoitteeseen /joulu/ (klo 8.45).**
Vanha pulmakalenteri siirretään arkistoon, eikä sitä poisteta. Toteutus on kuvattu testipalautteen 3 kohdassa A1.

**P2. Täytteen arvo näkyy vain laskuluukuissa (klo 9.05).**
- Arvo näkyy täytenapeissa samalla tavalla kuin nyt luukussa 5 ("oliivi 1"). Laskuluukkuja ovat **5, 10, 11, 19 ja 20**.
- Arvo **ei näy** toivepizzassa (luukut 2 ja 24, lapsen oma joulupizza), koska toive ei ole summa.
- Muualla täyte on kuva ja nimi.
- Tämä vastaa tiedoston 12 kysymykseen 1 ja tiedoston 13 luvun 4 kohtaan 1. Luukut 10, 19 ja 20 voi siis rakentaa.

**P3. Luukku 5: juokseva summa pois (klo 9.05).**
- Poista rivi "Summa: N" ja automaattinen yhtälö pizzan alta tehtävän aikana.
- Kun pohjan täytteiden arvo on kymmenen, **maailma reagoi**, esimerkiksi pizza lämpenee tai paistuu. Kalenteri ei sano lukua.
- Lapsen valmis kymppi siirtyy riviin, ja **vasta silloin** sen alle saa tulla yhtälö (esim. "2 + 8 = 10") lapsen tuotoksena.
- Jos summa on yli kymmenen, maailma reagoi toisin (esimerkiksi pohja ei paistu). Kalenteri ei kirjoita "liikaa".
- Sama periaate koskee jatkossa luukkuja 10, 19 ja 20: ei juoksevaa summaa tehtävän aikana. Luukun 11 vaaka toteuttaa saman periaatteen omalla tavallaan.

**P4. Kuittauksen ✓-merkki vaihtuu pieneksi lyhdyksi (klo 9.05).**
Koskee kaikkia kuittauksia, myös avustettuja ("Poksi kokosi pizzat."). Käytä yläpalkin lyhdyn kuvaa pienenä.

**P5. Luukku 23 on salapoliisitehtävä (klo 9.14).**
Coden suositus jättää luukku tarinaluukuksi hylättiin. Lapsi selvittää itse, kuka on tänä vuonna pizzatehtaan joulupukki.

- **Käsikirjoitus on päivitetty** (`kasikirjoitus.md` ja kalenterikansion `01_Kasikirjoitus_v2.md`, sisältö sama). Pahvi esittää kolme kysymystään yhdessä, ja niiden jälkeen tulee `[[LAPSEN VUORO]]`. Basson osoittelu siirtyi lapsen vuoron jälkeen, ja loppuun tuli rivi "Sitten molemmat katsoivat lyhtyä." Aja `tarina.py`.
- **Vaihe 1, todisteet.** Pahvin kolme kysymystä ovat johtolankoja: *tietää, mitä muut toivovat*, *osaa valmistaa pizzoja* ja *haluaa jakaa*. Lapsi napauttaa todistekorttia ja sitten johtolankaa (luukun 4 ele). Sama kortti saa olla useamman johtolangan alla. Mitään korttia ei tarvitse käyttää.
- **Vaihe 2, johtopäätös.** Pahvi kysyy: "Kuka sitten on tänä vuonna joulupukki?" Lapsi valitsee yhden tai useamman hahmon: Basso, Poksi, Pahvi, PIZZ-0, Loota, Kansi, pizzamiljonääri ja **lyhdyn kantaja** (kuvana lyhty, tekstinä "Sinä"). Vastaus vahvistetaan napilla.
- **Reaktio:** mitään valintaa ei arvioida. Kuittaukseen tulee lapsen valinta ("Valitsit: Basso, Poksi ja sinä.") ja Pahvin repliikki "Sinä ajattelit itse etkä uskonut huhuja". Sen jälkeen tarina jatkuu.
- **Todistekortit (luonnos, kaikki tarinan omista tapahtumista):**
  1. Basso kirjoitti toiveen muistiin (luukku 2).
  2. Basso kysyi: "Entä jos pizzalaatikko toivoo juuri oliivia?" (luukku 5)
  3. Basso jakoi pizzapalansa kahtia (luukku 8).
  4. Basso antoi laatikolle oliivin (luukku 11).
  5. Reseptissä luki: "Kuuntele, mitä toinen toivoo." (luukku 17)
  6. Basso valmisti Pahville tämän toivoman pizzan (luukku 19).
  7. PIZZ-0 oppi kuuntelemaan (luukku 20).
  8. Lyhdyn kantaja teki kolme toivepizzaa (luukku 20).
  9. Kaikki toivat pizzansa yhteiselle pöydälle (luukku 22).
- Kortin kuva on pieni rajaus kyseisen luukun hyväksytystä päiväkuvasta. Uusia kuvia ei tilata.
- **Taika säilyy.** Kysymys on "kuka on pizzatehtaan joulupukki tänä vuonna", ei "onko joulupukki olemassa". Älä lisää mitään tekstiä, joka kyseenalaistaa joulupukin.
- Uutta mekaniikkaa ei tarvita: luukun 4 ele ja monivalinta. Luukku avautuu 23.12., ja rakennusjärjestys on Coden luvun 3 mukainen.

**P6. Vaaka vain luukussa 11 (klo 9.30).** Vaakaa ei lisätä muihin luukkuihin.

**P7. Luukku 7: rivi "Poksi yhdisti palat." on poistettu käsikirjoituksesta (klo 9.30).** Muutos on tehty `kasikirjoitus.md`:hen. Aja `tarina.py`. Kuittaus testipalautteen 3 mukaan: "Valitsit 4. Löysit toisen puolikkaan."

**P8. Luukut 12 ja 21: ennuste ensin (klo 9.30).** Lapsi arvioi ensin valintanapeilla, montako venttiiliä pitää vielä avata (12) tai montako pizzaa rekeen mahtuu (21). Vasta sen jälkeen hän avaa tai täyttää, ja maailma näyttää tuloksen. Arviota ei arvioida. Malli on luukku 2 (ennuste, sitten paljastus). Luukussa 21 hyllyn napautus täyttää koko hyllyn kerralla (3 paikkaa), jolloin 8 × 3 näkyy rakenteena eikä lapsen tarvitse napauttaa 24 kertaa. Vastausta ei edelleenkään paljasteta luukussa 21.

## Etusivu ja muutoshetki (Markon toiveet 30.11. klo 9.30, tee ennen julkaisua)

**E1. Lyhty on valikkonappi.**
- Poista ☰-nappi. Yläpalkin lyhty avaa valikon, ja saavutettava nimi on "Valikko".
- Tee lyhdystä selvästi napautettava: isompi (noin 44–48 px), hento hehku ja painallukselle reaktio.
- Valikon yläosassa ovat lapsen kohdat:
  1. "Missä tämän päivän luukku on?"
  2. myöhemmin "Lue tarina" (ks. ehdotus V2).
- Valikon alaosassa on nykyinen Vanhemmille-osio sellaisenaan.

**E2. "Missä tämän päivän luukku on?" -nappi pois kuvan alta.**
- Vihje on lyhtyvalikossa. Valinta sulkee valikon, ja tämän päivän luukku sykkii kuten nyt.
- Tämän päivän luukku hehkuu hennosti itsestään, kunnes se on avattu (`luukku--tanaan`).
- Marraskuussa kuvan alle tulee kehittäjätilan ulkopuolella pieni rivi "Ensimmäinen luukku aukeaa 1. joulukuuta." (testipalaute 3, A5).

**E3. Pizza Love -logo isommaksi.**
- Puhelimella logo on liian pieni. Kasvata se noin kaksinkertaiseksi.
- Kalenterin nimi saa rivittyä kahdelle riville pienemmällä fontilla, jos tila ei muuten riitä. Palkki ei saa näyttää ahtaalta.

**E4. Merkitysten-logo isommaksi ja ilman tummaa taustaa.**
- Poista tumma tausta ja kasvata logoa selvästi.
- Luettavuuden varmistaa pehmeä varjo tai hehku logon ympärillä, ei laatikko.
- Logo ei saa peittää luukkua 24 eikä hahmoja.

**E5. Muutoshetki: kuva on tärkeämpi kuin teksti.**
Tämä korvaa testipalautteen 3 kohdan A3. Kun lapsen teko ratkaisee tilanteen:
1. Näytä jälkeen-kuva **koko näytön hetkenä** luukun päällä.
2. Kun ennen- ja jälkeen-kuvan sommittelu on sama (esim. luukku 1), käytä hidasta ristiinhäivytystä (noin 1,5 s). Kun sommittelu on eri (esim. luukun 2 lähikuva), käytä zoomausta kuvaan.
3. **Ei ajastinta.** Kuva jää näkyviin, kunnes lapsi napauttaa sitä tai pientä "Jatka"-painiketta. Lapsi ehtii rekisteröidä muutoksen omaan tahtiinsa.
4. Sen jälkeen näkymä on kuittauksen ja tarinan jatkon kohdalla, ei luukun yläreunassa.

Koskee kaikkia luukkuja, joissa on jälkeen-kuva (1, 2, 4, 5, 6 ja 7). Luukku 1 on tärkein, koska se on ensimmäinen kokemus.

**E6. Luukun 2 kyltti.**
- Päiväkuvassa `door_02` reseptikaapin yllä on tyhjä kyltti. Siihen tulee koodilla (HTML/CSS kuvan päälle, ei kuvaan) käsikirjoituksen teksti:
  - **JOULUPIZZAA EI VOIDA VALMISTAA.**
  - Ei muuta tekstiä. Rivi "JOULU ON PERUTTU" poistui käsikirjoituksesta (P13).
- Teksti tulee käsikirjoituksesta, jotta se käännetään tarinan mukana.
- Kuvat ovat muuten tekstittömiä. Pidä kaikki kuvissa näkyvä teksti koodissa, jotta käännös toimii.

## Lisäpäätökset (Marko 30.11. klo 10.03)

**P9. Kevyt PWA (klo 10.03).**
- Lisää `manifest.webmanifest`:
  - nimi "Joulupizzan salaisuus" (P14) ja lyhyt nimi "Joulukalenteri"
  - `display: standalone`, tumma teema
  - kuvake lyhdystä (180 ja 512 px).
- Lisää iOS-metatagit (`apple-mobile-web-app-capable`, `apple-touch-icon`).
- **Service workeria ei tehdä joulukuussa.**
- Vanhemmille-valikkoon tulee yksi rivi: "Vinkki: lisää kalenteri puhelimen kotivalikkoon heti alussa, niin se aukeaa koko ruudulle ja muistaa edistymisen varmemmin."
- Tehdään tänään, jos aikaa jää kohtien A ja E jälkeen. Muuten 1.–2.12.

**P10. "Lue tarina" -kuvakirjatila lyhtyvalikossa (klo 10.03).**
- Kuvakirja on selattava sivu kerrallaan: päiväkuva ja teksti, eteen ja taakse.
- **Mukana ovat vain jo avautuneet päivät.** Tulevia ei näytetä.
- Lapsen vuorojen kohdalla:
  - Jos lapsi on kokenut luukun, näytetään hänen oma tuotoksensa ja kuittauksensa.
  - Jos ei ole, näytetään tarinan oma jatko kuten "Näytä, miten tarina jatkuu" -polulla.
- Ääni (P11) toimii kuvakirjassa samoilla napeilla.
- Aikataulu: valmis viimeistään 6.12.
- **Tila 23.12. (Code): kirja on sähköinen ja luukku on aukeama. Tämä korvaa alla olevan 21.12.:n PDF-osan.** Marko 23.12.: «Värityskuvia ei varmaan tarvita samaan pdf:ään. Pitäisikö se olla niin, että on kuva toisella sivulla ja sitten teksti vieressä, että aukeamanäkymä olisi se luukku? Voisiko tämä olla sähköinen selattava kirja, eikä niinkään tulostettava pdf?» ja «Sähköisessä kirjassa olisi se etu, että silloin se matikkatehtäväkin voisi olla osa kirjaa ja myös kuunneltavuus.»
  - **Aukeama** (ruutu vähintään 760 px): kuva vasemmalla ja teksti oikealla. Kuva pysyy näkyvissä, kun tekstiä vierittää. Jälkeen-kuva aloittaa luukun toisen aukeaman. Puhelimella kuva on tekstin yläpuolella.
  - **Tehtävät:** vuoron kohdalla on kuvakortti «Tee tehtävä», joka avaa saman tehtävän kuin luukussa, ja sen alla tarinan oma jatko. Marko 23.12.: «Tehtävistä saisi olla jonkinlaiset kuvat myös, että ne houkuttelisi tekemään ne tehtävät.» Kuvat ovat kalenterin omia (P47) eivätkä näytä vastausta.
  - **Napit ovat kuvakkeita** (Marko 23.12.: «mahd vähän tekstiä napeissa»): kaiutin, tauko, jatka, nuolet, rasti ja uudelleen. Nimi jää ruudunlukijalle. Tekstinä ovat vain «Tee tehtävä», «Aloita» ja «Tulosta kirja». Kirjassa tehty tehtävä ei tallennu laitteelle eikä muuta kalenteria.
  - **Kuuntelu:** jos kertoja oli äänessä, kun tehtävä alkoi, se jatkaa tehtävän jälkeen seuraavasta osasta. Muuten tehtävän jälkeen on kaiutin, joka jatkaa tarinaa siitä (Marko 23.12.: «tehtävän jälkeen ei ole nappia, jolla äänen saisi taas päälle»).
  - **Soitin** (Marko 23.12.: «Se soitin voisi olla hyvin tässä kirjassa myös, että pystyisi kelaamaan halutun kohdan audiosta»): soiton ajan selausrivillä ruudun alareunassa on tauko, ura ja aika. Ura kattaa koko luukun, ei yhtä äänitiedostoa kuten kalenterissa.
  - **PDF-kirja poistui** (linkki, `tyokalut/kirjapdf.py`). «Tulosta kirja» jäi, ja paperille tulee tarinan oma jatko ilman tehtäviä.
- **Tila 21.12. (Code): rakennettu.** Marko 21.12.: «Kyllä me halutaan se kuvakirja tehdä, jotta sen voi myös julkaista jouluna kokonaisena.» ja «Ajattelen, että se kuvakirja saisi olla ihan omansa selattava kirja, jonka voisi myös halutessaan tulostaa. Lisäksi tulostettava pdf, jossa värityskuvat olisi kiva lisä.»
  - **Oma sivu** `julkinen/joulu/kirja.html` + `kirja.js`. Lyhtyvalikon lapsen kohdissa on linkki «Lue tarina» (E1), kun jokin luukku on auennut. Sivulla on kansi (otsikkokuva, vaihekuva 1), yksi luukku kerrallaan ja lopuksi Tekijät. Selaus toimii Edellinen- ja Seuraava-napeilla sekä nuolinäppäimillä, ja osoite `kirja.html#luukku-N` vie suoraan luukkuun.
  - **Mukana ovat vain avautuneet luukut**, saman säännön mukaan kuin kalenterissa: kello tai laitteen oma muisti avatuista luukuista.
  - **Luukun sivu:** päiväkuva (luukun 2 kyltti samoin kuin kalenterissa), otsikko «Luukku N: Nimi» (P55), Kuuntele-nappi, tarina, vuoron kohdalla kuittaus, jälkeen-kuva viimeisen vuoron jälkeen ja koukku lopussa (P18). Lapsen toive ja lauseke korvaavat paikkamerkit samoin kuin luukussa.
  - **Kuittaus:** koetussa luukussa näkyy lapsen oma kuittaus, muuten tarinan oma jatko (`kuittausApu`, sama kuin «Ohita tehtävä»). «Tarina jatkuu.» (luukut 16 ja 22) jätetään pois.
  - ⚠️ **Lapsen tuotos ei ole kirjassa kokonaan.** Kalenteri säilyttää laitteella vain toivepizzan ja luukun 11 lausekkeen. Muut tuotokset, kuten pizzat ja ennusteet, ovat olemassa vain luukun ollessa auki. Kirjassa lapsen oma on siis toive, lauseke ja kuittaus. Kirja ei kirjoita laitteelle mitään.
  - **Ääni (P11):** Kuuntele, Tauko ja Jatka soittavat luukun tarinapalat ja koukun peräkkäin. Luukussa 2 kuuluvat lapsen täytteet (P36). Ääni katkeaa, kun sivu vaihtuu. Nappi näkyy vain, jos luukulla on ääni.
  - **Tulostus selaimesta:** «Tulosta kirja» tulostaa kaikki avautuneet luukut, ja jokainen alkaa omalta sivultaan. Kotivalikon sovelluksessa nappia ei näytetä, koska siellä tulostus ei toimi (sama syy kuin värityskuvilla). 📐 Mitattu 21.12.: Chrome upottaa webp-kuvat tulosteeseen häviöttöminä. 22 luukun tuloste oli 145 Mt ja valmistui 17,5 sekunnissa, kaikkien 24 luukun tuloste ei valmistunut 300 sekunnissa. Siksi nappi muuntaa ensin kuvat selaimessa JPEGeiksi. Sen jälkeen koko kirja on 69 sivua, 24 Mt ja valmistuu 4 sekunnissa. Selaimen oma tulostuskomento (Ctrl+P / Cmd+P) ei tee muunnosta, joten koko kirjan tulostamiseen käytetään nappia tai aattona PDF:ää.
  - **PDF värityskuvineen:** `python3 tyokalut/kirjapdf.py` → `julkinen/joulu/kirja/joulupizzan-salaisuus.pdf`. Kaikki 24 luukkua, ja jokaisen perässä sen värityskuva (`varityskuvat/luukku-NN.pdf`). PDF:ssä ei ole lapsen tietoja. 📐 Koe-PDF 21.12.: 95 sivua, 16,6 Mt, 28 s. Yhtenä selaintulosteena se oli 166 Mt, koska Chrome upotti webp-kuvat häviöttöminä. Siksi kuvat menevät PDF:ään JPEG-kopioina (720 px, 254 dpi tulosteessa), ja osat liitetään yhteen `pdfunite`lla. Lataa-linkki näkyy kirjan kannessa, kun luukku 24 on auennut ja PDF on tehty (`kirja.html`:n `data-leima`). Kotivalikon sovelluksessa linkkiä ei näytetä.
  - 🟡 **Julkista PDF:ää ei ole vielä tehty**, koska luukkujen 22–24 teksti odottaa P137:ää (Marko 21.12.: «Käsikirjoitusta ei ole vielä korjattu luukkuihin 22-24»). Tee PDF, kun teksti on lukittu: `python3 tyokalut/kirjapdf.py` ja commit (PDF, `kirja/lahde.json`, `kirja.html`). Joulukoe näyttää puuttuvan tai vanhentuneen PDF:n 🟡-rivinä. Aatosta 24.12. alkaen vanha PDF on 🔴.
  - **Vartijat:** kirjan itsetesti `kirja.html?koe=1&kaikki=1` (446 väitettä) ajetaan joulukokeen osassa 4. Siinä myös: kaikkien 24 luukun tuloste PDF:ksi napin polkua pitkin (sivumäärä, JPEG-kuvat, koko alle 40 Mt), Tekijät-sivu verrattuna kalenterin Tekijät-laatikkoon, PDF:n tuoreus. Mutaatiot kyselyllä `KIRJA` (22 kpl) sekä E1:n kaksi mutaatiota valikkoon.
  - Paikkamerkkien korvaus, «avautunut»-sääntö ja kuittauksen lyhtymerkki siirrettiin `jaettu.js`:iin, jotta kalenteri ja kirja käyttävät samaa koodia.

**P11. Kuuntelunappi, Marko lukee (klo 10.03).**
- Äänitteet tulevat kalenterikansion `aanet/`-kansioon nimillä `luukku-01-a.m4a`, `luukku-01-b.m4a` ja niin edelleen. Jaot on kuvattu tiedostossa `aanet/00_Aanitysohje_ja_jaot.md`.
- Marko käsittelee äänitteet itse Adobe Auditionissa (−16 LUFS, huippu −1 dB). **Älä käsittele ääntä uudelleen.** Muunna vain AAC- tai MP3-muotoon (vähintään 128 kbit/s) ja leikkaa tarvittaessa alun ja lopun ylimääräinen hiljaisuus.
- **Luukussa "Kuuntele"-nappi** on tarinan alussa ja jatkon alussa. Ei automaattista toistoa.
- Osa a soi lapsen vuoroon asti, ja osa b alkaa muutoshetken jälkeen vasta lapsen napautuksesta.
- **Jos äänitettä ei ole, nappia ei näytetä.** Ääni ei siis estä luukun julkaisua, ja sen voi lisätä myöhemmin.
- Muuttuvat repliikit, kuten toivepizza ja hahmon vastaus lapsen valintaan, jäävät pelkäksi tekstiksi.
- Äänitteitä tulee päivä kerrallaan. Luukku 1 tänään, jos Marko ehtii.

**P12. Laskuri ei tallenna laitteelle mitään (Marko 30.11. klo 10.12).**
- Poista `-laskuPvm` ja kaikki muu laskuria varten tehty lukeminen tai kirjoittaminen laitteelle.
- Laskuri ei myöskään käytä kalenterin omaa edistymistä (avatut ja koetut) päättääkseen, lähetetäänkö tapahtuma.
- `avaus` lähetetään jokaisella kalenterin latauksella.
- `luukku-NN`, `koettu-NN` ja `apu-NN` lähetetään joka kerta, kun ne tapahtuvat. Luvut ovat isompia, mutta käyrän muoto säilyy, ja se on mittauksen tarkoitus.
- Suostumusvalintaa ei tehdä. Tarkempi mittaus ei olisi sen arvoinen, että lapsen ensimmäinen näkymä olisi evästekysymys.
- Tarkista, tallentaako norsu.merkitysten.fi:n palvelin (verkkopalvelimen lokit) IP-osoitteita tai selaintietoja, ja kuinka kauan. Korjaa tietosuojateksti vastaamaan totuutta:
  - poista "kerran päivässä"
  - lauseen "Mukana ei ole nimeä, tunnistetta, kellonaikaa eikä mitään muuta" pitää olla totta myös palvelimen lokien osalta. Jos lokeja ei voi poistaa käytöstä, kerro se tekstissä lyhyesti.
- Tee ennen 1.12. klo 00, koska laskuri kirjaa jo oikeasta kalenterista.

**P13. Juonikorjaukset (Marko 30.11. klo 10.22).** Käsikirjoitus on päivitetty, aja `tarina.py`.
1. **Luukku 2:** kyltissä lukee vain "JOULUPIZZAA EI VOIDA VALMISTAA." Kansi kysyy: "Onko joulukin siis peruttu?" Kysymyksestä tulee huhu. Loota saapuu yksin kertomaan reseptistä.
2. **Luukku 8:** "Samalla Basson lyhty lämpeni hieman." Lyhty kerää valoa. Kalenterissa jokaisen luukun valo saa näkyä yläpalkin lyhdyssä.
3. **Luukku 13:** vitsi Poksin kädestä on poistettu, koska laatikoilla on kuvissa kädet.
4. **Luukku 18:** kokki kertoo kirjoittaneensa kyltin. Huhun jäljitys päättyy Kanteen ("Minä vain kysyin"), ja Poksi sanoo: "Huhuista ei voi laskea kummituksia. Eikä jouluja." NAKSeja on nyt neljä, joten lukkoja on yhteensä viisi.
5. Pizzalaatikot esitellään nimellä ensimmäisellä kerralla ("Pizzalaatikko Kansi", "Pizzalaatikko Loota").
6. **Kokin kyltti on rehellinen huoli, ei pahan julistus** (Marko klo 10.24). Kokki on aina tehnyt joulupizzan reseptin mallin mukaan, eikä osaa tehdä sitä ilman. Päähenkilöt tulkitsevat kyltin pahan tekijän viestiksi. Luukussa 18 Pahvi antaa kokille reseptin: "Täytteet saat tietää, kun kysyt." Kuvissa kokki saa näyttää epäilyttävältä luukkuun 18 asti.
7. **Kokin hokema "Ohjeen mukaan!"** (Marko klo 10.29; klo 10.31: alkupäässä pelkästään "Ohjeen mukaan!", ei "Ei toiveen mukaan"). Kokki esiintyy tekstissä luukuissa 9 ja 10 sekä luukussa 18, jossa hokema kääntyy muotoon "Toiveen mukaan!". Luukussa 24 "Toiveen mukaan!" on kokin uusi sisäinen ohje (Marko klo 10.30). Kokin ulkonäköä ei muuteta (ei italialaisvaikutteita), vaan hän näyttää samalta kuin hyväksytyissä kuvissa.

**P14. Kalenterin nimi on "Joulupizzan salaisuus" (Marko 30.11. klo 11.20).** Nimi "Pizzatehtaan kadonnut sydän" poistuu käytöstä.
- Perustelu: nimi kertoo sen, mitä tarinassa konkreettisesti etsitään, eikä paljasta vastausta etukäteen. Salaisuus löytyy sydämestä, ja samalla tehdas löytää kadonneen sydämensä.
- **Vaihda ennen julkaisua** kaikkiin lapselle ja vanhemmalle näkyviin paikkoihin: `<title>`, `og:title` ("Joulupizzan salaisuus — Pizza Love® -joulukalenteri"), yläpalkin nimi, Vanhemmille-valikon esittelyteksti ("Joulupizzan salaisuus on 24 luukun jouluseikkailu…"), PWA-manifestin `name` (P9) ja jouluaaton loppukortti, jos nimi esiintyy siinä.
- Osoite `/joulu/` ja kansioiden nimet eivät muutu.
- Käsikirjoitukseen lisättiin samalla kolme lausetta, jotka sitovat sydämen ja salaisuuden: luukku 15 "Niin tehdas kadotti sydämensä.", luukku 17 "Eikä sitä oikeastaan kuulu säilyttää kaapissa." ja luukku 24 "Tehdas oli löytänyt kadonneen sydämensä." Aja `tarina.py`.

**P15. Kalenterilla on oma somejakokuva, ja kuvausteksti kertoo, että kalenteri on ilmainen (Marko 30.11. klo 11.39).**
- Kuva: `julkinen/joulu/kuvat/jako-joulu-fi.jpg` (1200 × 630, valmis, ei muokata). Basso ja Poksi lyhdyn kanssa, otsikko "Joulupizzan salaisuus" kuvassa, Pizza Love -viiri vasemmassa yläkulmassa ja pieni Merkitysten-signeeraus oikeassa alakulmassa. Logot on lisätty oikeista logotiedostoista.
- Vaihda `julkinen/joulu/index.html`: `og:image` → `https://pizzalove.fi/joulu/kuvat/jako-joulu-fi.jpg` (leveys 1200, korkeus 630 säilyvät). Lisää `og:image:alt`: "Basso ja Poksi hehkuvan lyhdyn kanssa jäisessä pizzatehtaassa. Joulupizzan salaisuus." Poista kommentti "JAKOKUVA ON SIVUSTON YLEINEN".
- `og:description` ja `<meta name="description">` (**vaihdettu, Marko klo 12.46**): "Joulupizzan resepti on kadonnut! Auta Bassoa ja Poksia löytämään se. Ilmainen interaktiivinen joulukalenteri, jonka jokaisessa luukussa lapsi ratkaisee matikkatehtävän." Edellinen versio ("Ilmainen 24 luukun jouluseikkailu…") hylättiin: se kuvasi teknisesti eikä innostanut, eikä kertonut, että luukuissa on matikkaa. Vaihda myös, jos edellinen on jo koodissa. **Koordinaattori vaihtoi tekstin itse `index.html`:ään (julkinen ja docs) klo 14.25**, koska koodissa oli vielä edellinen versio.
- Tekstitön pohja käännösversioita varten on kalenterikansiossa: `kuvitukset/some_kuva/joulu-jako-pohja-tekstiton.jpg` (ilman logoja). Alkuperäiset ChatGPT-kuvat ovat samassa kansiossa.
- Tarkista julkaisun jälkeen Facebookin Sharing Debuggerilla, että uusi kuva näkyy (Facebook muistaa vanhan kuvan, kunnes sivu haetaan uudelleen).

**P16. Etusivun opastus: ei selostustekstiä, vaan ensikäynnin ponnahdus ja sykkivät valot (Marko 30.11. klo 11.46). Tee ennen 1.12. klo 00.**
1. **Kalenterinäkymään ei tule selitystekstiä.** Kuvan alle ei lisätä rivejä. Marraskuun rivi "Ensimmäinen luukku aukeaa 1. joulukuuta." saa jäädä, koska se katoaa itsestään.
2. **Ensikäynnin ponnahdusikkuna.** Näkyy kerran, ensimmäisellä käynnillä, ja sulkeutuu napista tai taustaa napauttamalla. Tieto "nähty" tallennetaan kalenterin omaan edistymisavaimeen (toiminnallinen tieto kuten edistyminen, ei mittausta). "Aloita alusta" nollaa sen. Teksti:
   - **Tervetuloa pizzatehtaaseen!**
   - Joka päivä tehtaassa syttyy uusi valo. Etsi se kuvasta ja napauta.
   - Lyhdystä löydät valikon.
   - Nappi: **Etsitään!**
   - Ennen 1.12. toinen rivi on: "Ensimmäinen valo syttyy 1. joulukuuta." (sama ehto kuin A5).
   - Tyyli kuten valikko (vaalea kortti). Ei logoja, ei muuta tekstiä.
3. **Lyhtyvalikko sykkii.** Pehmeä kultainen loimu, joka voimistuu ja himmenee (noin 2 s sykli). Sykkii, kunnes valikko on avattu kerran tällä laitteella. Sen jälkeen lyhty hehkuu hiljaa ilman sykettä. Tieto tallennetaan samaan edistymisavaimeen.
4. **Tämän päivän luukku sykkii, mutta ei paljasta itseään heti.** Ensimmäiset noin 4 sekuntia ei mitään, jotta lapsi ehtii etsiä. Sitten hidas hehkun sykintä (noin 2,5 s sykli) luukun omalla valolla. Ei numeroa, nuolta eikä rengasta. Syke loppuu, kun päivän luukku on avattu. Luukussa 1 sykkii Basson lyhty. `prefers-reduced-motion`: paikallaan oleva hehku sykkeen sijaan.
5. **Yläpalkin otsikko on kirjainkuva.** `julkinen/joulu/kuvat/otsikko.webp` (**vaihdettu klo 12.40: 800 × 340**, läpinäkyvä, valmis). Ensimmäisessä versiossa ChatGPT oli leikannut J:n yläpään ja Salaisuus-sanan alareunan jo lähdekuvassa; uudessa on marginaali joka puolella. Älä rajaa kuvaa CSS:llä (ei kiinteää korkeutta + overflow hidden, ei `object-fit: cover`): käytä `height: auto` tai `object-fit: contain`. Korvaa tekstin "Joulupizzan salaisuus" yläpalkissa. `alt="Joulupizzan salaisuus"`. Puhelimessa kuva saa kaiken tilan logon ja lyhdyn välissä (noin 200–230 px leveä), ja se voi olla korkeampi kuin nykyinen teksti. Sivu on vain suomeksi; muunkielinen versio saa oman kirjainkuvansa.

**P17. Valikko ja liiketoiminta (Marko 30.11. klo 11.46). Tee tällä viikolla.**
1. **Ulkoiset linkit avautuvat uuteen välilehteen** (`target="_blank" rel="noopener"`): kauppa, pizzalove.fi, merkitysten.fi.
2. **"Osta Pizza Love" vie suoraan Pizza Love -tuotteeseen**, ei kaupan etusivulle. Selvitä tuotesivun osoite merkitysten.fi/shop-sivulta. Linkkiin `?utm_source=joulukalenteri&utm_medium=valikko`. Tämä ei tallenna laitteelle mitään.
3. **"Jaa kalenteri" -nappi valikkoon** (Web Share API: otsikko "Joulupizzan salaisuus", osoite https://pizzalove.fi/joulu/). Jos jakaminen ei ole tuettu, kopioi linkki ja näytä "Linkki kopioitu".
4. **Joulun viimeinen tilauspäivä** ostonapin viereen (Marko 30.11. klo 11.53): "Tilaa 14.12. mennessä, niin ehtii jouluksi." Piilota rivi 15.12. alkaen samalla päiväehdolla kuin luukut.
5. **Kotivalikkovinkkiin ohje:** "iPhone: Jaa → Lisää Koti-valikkoon. Android: ⋮ → Lisää aloitusnäyttöön."

**P18. Luukun loppuun kertojan koukkukysymykset (Marko 30.11. klo 12.09–12.14). Luukku 1 ennen 1.12. klo 00, muut ennen omaa päiväänsä.**
- **Tarkoitus:** kysymykset kuljettavat juonta ja ovat samalla koominen lisäelementti. Kertoja jää miettimään 1–3 kysymystä. Yleensä ensin hassu ja viimeisenä juonta kuljettava kysymys: avoin lanka tai vihje huomiseen. Lopuksi kursivoitu kehotus, joka kertoo, että vastauksia etsitään huomenna (Marko klo 12.17). Sanamuoto vaihtelee, esim. "Näihin etsitään vastauksia huomenna." tai "Ehkä huomenna saamme tietää."
- **Käsikirjoituksessa** merkintä `[[KOUKKU]]` omalla rivillään luukun lopussa. Kaikki sen jälkeen seuraavaan luukkuun asti on koukku: kysymykset kappaleina ja viimeisenä kursivoitu kehotus. Luukut 1–7 ovat valmiina käsikirjoituksessa.
- **`tarina.py`:** jäsennä `[[KOUKKU]]`-merkinnän jälkeinen osa omaksi osakseen (`{'laji': 'koukku', 'html': …}`), jottei merkintä näy lapselle. Koordinaattori lisäsi vuotovartijaan sanan KOUKKU, joten ajo kaatuu, kunnes jäsennys on tehty. Tämä on tarkoituksellista.
- **Näkymä:** koukku tulee aivan viimeiseksi, lyhdyn syttymisen ja muutoshetken jälkeen, eli se on luukun viimeinen asia ennen sulkemista. Kysymykset kertojan äänellä, rauhallisesti allekkain, hieman isommalla rivivälillä kuin tarina. Kehotus pienempänä ja himmeämpänä viimeisenä rivinä. Ei nappia eikä vastauskenttää, koska kysymyksiin ei vastata kalenterissa.
- **Lukukäsikirjoitus luukuille 8–14 on valmis** (Claude Docs, klo 13.45). Äänitysjako on sama kuin luukuissa 1–7: a ennen lapsen vuoroa, b sen jälkeen, sitten koukku. **Poikkeus luukku 11:** `luukku-11-b` on pelkkä "Vaaka tasapainottui.", sitten robotin rivi `{LAPSEN_LAUSEKE}. YHTÄ SUURI, robotti ilmoitti.` näkyy vain tekstinä (joka lapsella eri), ja `luukku-11-c` alkaa "Sitten pieni pizzalaatikko pyysi yhtä oliivia."
- **Robotin rivi luukussa 11 kootaan äänitiedostoista** (Marko klo 13.47): kansiossa `aanet/robotti/` ovat sanat `yksi … kymmenen.m4a` (`nelja`, `seitseman`, `yhdeksan` ilman ääkkösiä), `plus.m4a`, `yhta-suuri.m4a` ja kertojan `robotti-ilmoitti.m4a`. Kalenteri soittaa ne peräkkäin lapsen yhdistelmän mukaan, esim. viisi · plus · kaksi · plus · kolme · yhta-suuri · robotti-ilmoitti, 120 ms tauko sanojen välissä. Robotin puhe saa kuulostaa sanoista kootulta, se sopii hahmoon. Jos yksikin tiedosto puuttuu, rivi on hiljaa (ei puolikasta lausetta). Soitto `luukku-11-b`:n jälkeen ja ennen `luukku-11-c`:tä.
- **Ääni:** koukku on oma äänitiedostonsa `aanet/luukku-NN-koukku.m4a` (nappi piilossa, jos tiedostoa ei ole, kuten P11).
- **Luukku 24:** koukku on erilainen (ei huomista). Koordinaattori kirjoittaa sen, kun luukku 24 lukitaan.
- Koukut näkyvät myös P10:n "Lue tarina" -tilassa luukun lopussa.

**P19. Yläpalkki: kuvitus jatkuu sumeana taustana, viiri roikkuu kuvan päälle, piirretty lyhty (Marko 30.11. klo 12.32). Tee ennen 1.12. klo 00.**
1. **Yläpalkin tausta on sama päivän vaihekuva sumennettuna ja tummennettuna** (esim. `background-image` = nykyinen `vaihe-N.webp`, kuvan yläosa, `filter: blur(16px) brightness(.55)` erillisessä taustakerroksessa). Kuvitus näyttää jatkuvan ylös asti, ja se vaihtuu vaiheen mukana itsestään. Alareunaan pehmeä liukuma kalenterikuvaan, ei kovaa rajaa.
   - ⚠️ **Älä siirrä kalenterikuvaa yläpalkin alle.** Luukut 15 (y 0,096), 3 (0,105) ja 10 (0,105) ovat kuvan yläreunassa ja jäisivät otsikon, viirin tai lyhdyn alle.
2. **Pizza Love -viiri roikkuu ruudun yläreunasta, ja sen kärki ulottuu noin 15–20 px kalenterikuvan vasemman yläkulman päälle**, kuin tehtaan katosta riippuva lippu. Pehmeä varjo viirin alle. Lähin luukku (10, x 0,15, y 0,105) on noin 60 px kuvan yläreunasta puhelimessa, joten viiri ei saa peittää sitä. Tarkista mittaamalla.
3. **Otsikko** (P16 kohta 5) näkyy kokonaan, ei rajausta.
   - **Viirin yläreunassa ei saa olla liikaa mustaa PIZZA-sanan päällä** (Marko klo 12.33: muuten se näyttää rumalta). Käytä uutta tiedostoa `kuvat/pizza-love-viiri-nostettu.webp` (340 × 296): alkuperäisestä on leikattu 26 px mustaa yläreunasta, joten tyhjää PIZZA-sanan yläpuolella on suunnilleen yhtä paljon kuin sivuilla. Käytä sitä yläpalkissa ja valikossa. Vanhaa `pizza-love-viiri.webp`:tä en voinut korvata (tiedosto oli kirjoitussuojattu), joten se jää paikalleen.
4. **Lyhty on piirretty kuva** Coden SVG:n tilalla. **Kuvat ovat repossa (klo 12.45):** `kuvat/lyhty-sammunut.webp` ja `kuvat/lyhty-palava.webp` (159 × 256, sama rajaus, läpinäkyvä, kivet samassa järjestyksessä kuin täytteet 1–10 myötäpäivään vasemmalta ylhäältä) sekä uudet `kuvake-180.png` ja `kuvake-512.png` (palava lyhty tummalla, lämpimästi hehkuvalla taustalla). Näytä lyhty yläpalkissa noin 46 px korkeana. Liekin kirkastuminen edistymisen mukaan: palavan kuvan läpinäkyvyys 0 → 1 sammuneen päällä. P16:n syke ja loimu toimivat kuten ennen. Säilytä `id="lyhty"` ja `aria-label`. Kunnes kuvat ovat repossa, nykyinen SVG pysyy.

**P20. Yläpalkin, valikon ja tervetuloikkunan viimeistely (Marko 30.11. klo 13.09: "Paljon parempi" + tarkennukset). Tee ennen 1.12. klo 00. Korvaa P19:n mitat siltä osin kuin ne eroavat.**
Koordinaattori kokeili kaikki alla olevat arvot oikeassa kalenterissa puhelinkoossa (375 × 812) ja Marko näki kuvat. Mitat ovat CSS-pikseleitä 375 px leveällä ruudulla.

*Yläpalkki*
1. **Otsikko on ruudun keskellä**, ei logon ja lyhdyn välisen tilan keskellä: `.palkki__nimi { position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); width:196px }`, kuva `width:196px`, `filter: drop-shadow(0 3px 6px rgba(0,0,0,.6))`. Mitattu: otsikko 90–286 px, keskikohta 187,5.
2. **Viiri 70 px leveä** (`pizza-love-viiri-nostettu.webp`), `left:12px; top:0`, roikkuu yläreunasta. Pienemmillä kuin 360 px ruuduilla viiri 60 px ja otsikko 170 px.
3. **Lyhty 36 × 58 px**, oikealla 20 px tilaa ruudun reunaan (`margin-left:auto`, palkin `padding-right:20px`). **Lyhty palaa aina:** palavan kuvan läpinäkyvyys vähintään 0,85 (`max(.85, var(--valo))`); edistyminen kirkastaa loimua, ei sytytä lyhtyä. Loimu **pyöreänä**: `radial-gradient(closest-side, rgba(255,197,61,.8), transparent)` neliön muotoisessa elementissä (ei pitkulainen), syke P16 kohdan 3 mukaan.
4. **Kuvitus jatkuu yläpalkkiin peilattuna:** `.palkki__tausta { transform: scaleY(-1) scaleX(1.04); background-size:100% auto; background-position:center 0%; filter: blur(3px) brightness(.78) saturate(1.15) }`. Päälle liukuma alareunaa kohti tummaan (`rgba(26,16,48,0)` 55 % → `rgba(26,16,48,.75)` 100 %), jotta raja kalenterikuvaan on pehmeä eikä kova viiva. Palkin korkeus vähintään 88 px.

*Valikko*
5. **Tumma teema**: tausta `linear-gradient(180deg,#2b1d42 0%,#1a1030 55%,#140b24 100%)`, yläreunassa `inset 0 1px 0 rgba(255,214,140,.35)`, kulmat 22 px. Teksti `#eadcc4`, otsikot ja linkit kulta `#f6c862`, pienet selitteet `#b9a98f`.
6. **Pizza Love -viiri roikkuu valikon yläreunasta** (70 px, ei irti reunasta: `padding-top:0`, viiri kiinni yläreunassa).
7. **Ruksin tilalla sammunut lyhty** (`lyhty-sammunut.webp`, 40 × 62 px), `top:14px; right:20px`. `aria-label="Sulje valikko"`. Valikko sulkeutuu myös taustaa napauttamalla ja Esc-näppäimellä.
8. **Valikon ylälaidassa otsikkokuva** (`otsikko.webp`, 64 % leveys, keskellä), sitten "Mikä tämä kalenteri on?".
9. **Esittelyteksti** — ⚠️ **vaihdettu klo 18.56** (Marko: positiivisesti, ei "vääriä vastauksia ei ole" -lausetta; koordinaattori vaihtoi `index.html`:ään itse): "Joulupizzan resepti on kadonnut, ja Basso ja Poksi lähtevät etsimään sitä. Joka päivä aukeaa uusi luukku ja sen mukana uusi, mieltä kihelmöivä matikkapähkinä." + "Auta Bassoa ja Poksia selvittämään joulupizzan salaisuus!" **Linjaus kaikkiin teksteihin:** kerrotaan myönteisesti (hauska seikkailu, matikkapähkinät, auta Bassoa ja Poksia), ei lupauksia siitä, mitä kalenteri *ei* tee. Alla oleva lainaus on vanha versio:
   > Joulupizzan resepti on kadonnut, ja Basso ja Poksi lähtevät etsimään sitä. Joka päivä aukeaa uusi luukku, ja jokaisessa lapsi pääsee auttamaan: laskemaan, päättelemään ja keksimään omia ratkaisujaan.
   >
   > Vääriä vastauksia ei ole. Lapsen oma ajatus vie tarinaa eteenpäin.
10. **Täytteiden rivi koristeena** ennen nappeja: kymmenen täytekuvaa (`tayte-01…10.webp`) 26 × 26 px tasavälein, `drop-shadow(0 2px 3px rgba(0,0,0,.5))`, ylä- ja alamarginaali 22 px. Vain yksi rivi.
11. **Napit**, järjestys ja välit (Marko: tekstillä tilaa nappien lähellä):
   - **Osta Pizza Love** ensimmäisenä: pilleri (`border-radius:999px`), `linear-gradient(180deg,#ffa53d,#ef7a1a)`, valkoinen lihava teksti 16 px, varjo `0 4px 0 #b8540c, 0 8px 18px rgba(239,122,26,.35)`.
   - **"Tilaa 14.12. mennessä, niin ehtii jouluksi."** heti Osta-napin alla, kulta, 16 px yläpuolella ja 4 px alapuolella.
   - **Tutustu Pizza Love -peleihin**: pilleri, läpinäkyvä, `2px solid #d9a441`, kultainen teksti. Väli edelliseen 14 px.
   - **Jaa kalenteri kaverille**: pilleri, `rgba(255,255,255,.08)`, `2px solid rgba(243,231,209,.55)`, vaalea teksti, 22 px yläpuolella. **Ei nuolta.** Tekstin vasemmalla puolella kuvake `kuvat/jaa-ystava.webp` (**repossa, vaihdettu klo 13.15**: 141 × 112, yksi pizzapala jaettuna kahtia ja sydän, **ei kasvoja**, Marko: pizzat ovat ruokaa eivätkä hahmoja): näytä 34 × 27 px (⚠️ klo 13.18: `docs/joulu/kuvat/jaa-ystava.webp` työpuussasi on vielä vanha kasvollinen versio, kopioi uusi `julkinen/`-kansiosta ennen committia), `alt=""`, väli tekstiin 10 px.
12. **Vinkki-otsikko** 30 px nappien alapuolella. Tietosuoja- ja Aloita alusta -laatikot: `rgba(255,255,255,.05)`, reuna `rgba(246,200,98,.22)`, teksti vaalea.
13. **Merkitysten-logo valikon alareunassa valkoisena** (`merkitysten-logo-valkoinen.svg`).

*Tervetuloikkuna (P16 kohta 2)*
14. Kortti tumma kuten valikko (`linear-gradient(180deg,#2b1d42,#1a1030)`), reuna `1.5px solid rgba(246,200,98,.55)`, hehku `0 0 40px rgba(255,190,80,.25)`, kulmat 18 px.
15. Kortin yläosassa kuva `kuvat/opastus-basso-poksi.webp` (800 × 500, valmis, repossa), koko leveys, `aspect-ratio:16/10; object-fit:cover`, alareuna liukuu korttiin (`mask-image: linear-gradient(#000 75%, transparent)`). `alt=""` (koriste).
16. Otsikko kulta `#f6c862` 22 px, teksti `#eadcc4`. Nappi **Etsitään!**: pilleri `linear-gradient(180deg,#ffd36b,#e9a72a)`, tumma teksti `#2a1a08`, lihava 17 px, varjo `0 4px 0 #a8701a`.

**P21. Tabletti- ja tietokonenäkymä (Marko 30.11. klo 18.15). Kohdat 1–3 ennen 1.12. klo 00, kohta 4 viimeistään 2.12.**
Koordinaattori mittasi nettiversion (`kalenteri.css?v=20261130v`) koossa 768 × 1024 ja 1440 × 900. Puhelinnäkymä (P20) säilyy ennallaan, alla vain leveämpien ruutujen säännöt.

1. **Yläpalkin elementit kasvavat ruudun mukana.** Nyt ne ovat kaikilla ruuduilla samat (viiri 70, otsikko 196, lyhty 36 × 58 px).
   - `@media (min-width:700px)`: viiri 96 px leveä, otsikko 280 px, lyhty 44 × 70 px, palkin korkeus vähintään 112 px.
   - `@media (min-width:1100px)`: viiri 110 px, otsikko 320 px, lyhty 50 × 80 px, palkin korkeus vähintään 124 px.
   - Otsikko pysyy ruudun keskellä (P20 kohta 1). Tarkista, ettei otsikko osu viiriin eikä lyhtyyn millään leveydellä 360–1920 px.
2. **Yläpalkin kuvitustausta koko ruudun levyiseksi, sisältö kalenterikuvan levyiseksi.** Nyt `.palkki` on `max-width:980px`, joten sumea tausta on 1440 px ruudulla keskellä oleva noin 1000 px kaistale, ja viiri ja lyhty ovat kaukana kalenterikuvasta.
   - `.palkki__tausta` venyy koko ikkunan levyiseksi (esim. `left:50%; width:100vw; transform:translateX(-50%) scaleY(-1)`).
   - Viiri ja lyhty asettuvat kalenterikuvan (`.tehdas__kehys`) reunojen kohdalle: palkin sisältö yhtä leveä kuin kuva, vähintään 560 px (jotta otsikko mahtuu), keskitettynä.
3. **Sivun tausta tabletilla ja tietokoneella:** sama päivän vaihekuva koko ikkunan taustana, `position:fixed; inset:0; background-size:cover; filter: blur(28px) brightness(.35) saturate(1.1); transform:scale(1.1)` (reunat eivät vaalene sumennuksessa), `z-index:-1`. Vain `@media (min-width:700px)`. Kalenterikuva näkyy kuin ikkuna tehtaaseen. Kalenterikuvan koko säilyy: koko kuva mahtuu ruudulle kerralla (nyt 480 × 720 px 1440 × 900 -ruudulla), se on oikein.
4. **Luukun lukunäkymän sulkunappi samaksi kuin valikossa.** Lukunäkymän vaalea paperi säilyy (luettavuus), mutta oikean yläkulman ✕ vaihtuu tummaksi pyöreäksi napiksi: 44 × 44 px, tausta `#1a1030`, reuna `2px solid #d9a441`, ✕ kultainen `#f6c862`, varjo `0 4px 12px rgba(0,0,0,.35)`. `aria-label="Sulje luukku"` säilyy.

**P22. Tekijät-kohta valikkoon (Marko 30.11. klo 18.52–18.54). Tee 1.12. aikana.**
- Valikon alareunaan oma suljettava laatikko **Tekijät**, samaa tyyliä kuin Tietosuoja ja Aloita alusta (P20 kohta 12), niiden jälkeen ja ennen Merkitysten-logoa. Kalenterinäkymään ei tule mitään.
- Suljettuna tiiviste: "Marko Blomqvist".
- Avattuna, tässä järjestyksessä:
  > **Tarina ja maailma:** Marko Blomqvist, Yle Areenan Matikkataikaa-kuunnelman käsikirjoittaja.
  >
  > **Tekoäly:** Kalenterin kuvat on tehty tekoälyllä Pizza Love -hahmojen pohjalta, ja tekoälyä on käytetty myös tekstien ja verkkosivun toteutuksessa. Tarinan, tehtävät ja jokaisen kuvan on hyväksynyt Marko Blomqvist.
  >
  > Pizza Love -hahmojen alkuperäinen kuvittaja: Martta-Kaisa Virta.
  >
  > © 2026 Merkitysten Oy. Pizza Love® on Merkitysten Oy:n tavaramerkki.
- ⚠️ Martta-Kaisa Virta **ei ole kalenterin tekijä** vaan Pizza Loven alkuperäinen kuvittaja (sovittu hänen kanssaan). Siksi hänen nimensä ei ole tiivisteessä eikä "Tekijät"-otsikon vieressä, vaan oma pieni rivi tekoälyrivin jälkeen, pienemmällä tekstillä (`.valikko__pieni`).
- Kun äänitteet tulevat (P11), lisätään rivi "**Kertoja:** Marko Blomqvist" ensimmäisen rivin jälkeen.
- **Tila 21.12. (Code):** ✅ Kertoja-rivi lisätty «Tarina ja maailma» -rivin jälkeen (Marko 21.12.: väliin jääneet korjaukset tehdään). Kävelyn väite tarkistaa, että Tekijät-laatikon toinen rivi on «Kertoja: Marko Blomqvist», ja mutaatio `P22: Kertoja-rivi puuttuu Tekijöistä` todistaa, että väite huomaa puuttuvan rivin.

**P23. Selkeä reitti kalenteriin pizzalove.fi:stä (Marko 30.11. klo 20.26). Tee 1.12. aamuun mennessä.**
Koordinaattori katsoi https://pizzalove.fi/fi/ puhelinkoossa: etusivun joulubanneri on jo olemassa (`joulu_banneri`, `sisalto/fi.json → etusivu.joulu`), mutta sen teksti on väärä ("Joulupizzan salaisuus on kadonnut" — kadonnut on resepti) ja kuva on pelipaketin kansi, joka on banneri­koossa postimerkki.
1. **Teksti** `sisalto/fi.json → etusivu.joulu` (P20 kohta 9:n myönteinen linja):
   - otsikko: "Joulupizzan salaisuus"
   - teksti: "Joulupizzan resepti on kadonnut! Auta Bassoa ja Poksia selvittämään salaisuus. Joka päivä aukeaa uusi luukku ja mieltä kihelmöivä matikkapähkinä. Ilmainen joulukalenteri koko perheelle."
   - nappi: "Avaa joulukalenteri"
2. **Kuva** `julkinen/kuvat/joulu-banneri.webp` (760 × 475, valmis, repossa: Basso ja Poksi lyhdyn kanssa). Puhelimessa kuva koko leveydeltä tekstin yläpuolella, ei pikkukuvana vasemmalla. `alt=""`.
3. **Ylävalikkoon välilehti "Joulukalenteri"** heti "Etusivu"-välilehden jälkeen (vain fi, joulukuun ajan), osoite `../joulu/`.
4. Banneri säilyy nykyisellä paikallaan heti esittelyn jälkeen, joten se näkyy puhelimessa ilman vierittämistä.
5. Linkki merkitysten.fi:stä tulee osoitteeseen `https://pizzalove.fi/joulu/?utm_source=merkitysten` (ei tallenna laitteelle mitään).

**P24. Somekuvien alateksti ja englanninkielinen käsikirjoitus (Marko 1.12. klo 7.04).**
1. Somekuvan alateksti on muotoa "#N Luukun nimi" (esim. "#1 Viimeinen valo"), ei "LUUKKU N". Nimi luetaan käsikirjoituksen otsikosta `## N. joulukuuta – Nimi`. Skripti `some_postaukset/tee_somekuva.sh` v2 tekee tämän: fontti VAG Rounded, kultainen, 96 pt, pienenee leveyden mukaan (min 72 pt), sen jälkeen kahdelle riville. Luukut 1–7 on tehty uudelleen; vanhat versiot ovat kansiossa `some_postaukset/_tyotiedostot/vanhat_LUUKKU-N/`.
2. Käsikirjoituksesta on tehty englanninkielinen käännös jaettavaksi (Markon kv-hanke): Claude Docs "PIZZA LOVE – The Secret of the Christmas Pizza (English script)", https://claude.ai/artifact/29oqo3MzTXNVFnKxZhChch. Britannian englanti. Nimet: Basso, Poksi ja PIZZ-0 ennallaan; Pahvi = Cardboard, Kansi = Lid, Loota = Boxy; pizzakivet = pizza gems; kokin "Ohjeen mukaan!" = "Just as the recipe says!" ja "Toiveen mukaan!" = "Just as you wish!"; joulupukki = Father Christmas. Itse kalenteri pysyy suomenkielisenä. Kun suomenkielinen käsikirjoitus muuttuu, käännös päivitetään vastaavasti.

**P25. Osien nimet eivät näy lapselle (Marko 1.12. klo 7.12).**
Osien otsikot ("OSA I – AHNEUDEN VARJO" jne.) ja tunnetilarivit ovat suunnitteluvaiheen merkintöjä. Ne säilyvät käsikirjoituksessa, mutta kalenterin luukussa näkyy vain päivämäärä ja luukun nimi. Koordinaattori poisti `osamerkki`-rivin `kalenteri.js`:stä (julkinen ja docs, v=20261201c); `tarina.js`:n `osa`-kenttä saa jäädä dataan. Englanninkielisestä käännöksestä poistettiin tunnetilarivit; osien otsikot jäivät lukijan avuksi.

**P26. Pahvi on selvästi epäilty jo luukussa 2 (Marko 1.12. klo 7.19).**
Luukun 7 "Meillä on uusi epäilty" ja nimi "Epäilty numero kaksi" edellyttävät, että Pahvia on epäilty ääneen. Luukun 2 loppuun, repliikin "– Se vanha laatikko, jota kaikki pelkäävät." perään, lisättiin: "– Ja nyt se on vienyt joulupizzan reseptin, Loota kuiskasi." Päivitetty: käsikirjoituksen molemmat kopiot, lukukäsikirjoitus (🟡 Loota), englanninkielinen käännös ja `tarina.js` (julkinen ja docs, v=20261201c). `tarina.js` korjattiin käsin, koska koordinaattorin koneella `tarina.py` ei löydä täytekuvia (tuotti `"kuva": null`); Coden ajama `tarina.py` tuottaa saman tekstin. Luukun 2 äänitykseen tulee tämä repliikki mukaan.

**P26b. Epäily perustuu huhuun, ja se sanotaan ääneen (Marko 1.12. klo 7.20).**
Pahvia epäillään vain siksi, että huhujen mukaan Pahvi on paha. P26:n repliikki vaihdettiin, ja epäily kuuluu myös luukuissa 3 ja 7:
- Luukku 2: "– Kaikki tietävät, että Pahvi on paha. Se on varmasti vienyt reseptin, Loota kuiskasi."
- Luukku 3: Basson repliikki on nyt "– Mutta kaikki sanovat, että Pahvi on paha! Totta kai se vei reseptin!"
- Luukku 7: "– Kuka?" / "– Sinä." vaihdettiin muotoon "– Eikö se ollut Pahvi? Basso kysyi." / "– Pahvi on epäilty numero yksi. Epäilty numero kaksi olet sinä."
Päivitetty samat paikat kuin P26:ssa (tarina.js v=20261201d).

**P27. Luukun 2 nimi on "Onko joulu peruttu?" (Marko 1.12. klo 7.26).**
Aiemmin "Joulu on peruttu!". Nimi on lähes Kannen repliikki ("Onko joulukin siis peruttu?"): huhu syntyy kysymyksestä, ja luukussa 18 Kansi sanoo "Minä vain kysyin." Vaihdettu: käsikirjoitus (molemmat), `tarina.js` otsikko (julkinen ja docs, v=20261201e), lukukäsikirjoitus, äänitysohje, somekuva `luukku-02_some.jpg`, englanninkielinen käännös ("Is Christmas Cancelled?") ja nimitaulukko (https://claude.ai/artifact/YMZE9d7ipawFUcZvWPNXok). Äänitysohjeessa osan `luukku-02-c` loppu on nyt Lootan repliikki (P26b).
Luukkujen 6, 11 ja 18 nimiehdotukset odottavat Markon päätöstä (nimitaulukko).

**P28. Luukku 1: miksi lyhty pitää saada loistamaan (Marko 1.12. klo 7.36).**
Ongelma sanotaan ääneen ennen lapsen vuoroa: tehdas on pimeä, lyhty ei syty, koska kiviä puuttuu, ja kun lapsi löytää kivet, valo syttyy ja tutkiminen voi alkaa. Lisätyt kohdat:
- "Mutta tänä joulukuun aamuna kaikki oli toisin." perään: "Kaikkialla oli pimeää ja kylmää." (Markon muotoilu)
- "Poksi pomppasi esiin laatikkopinon takaa." perään: "– Täällä on niin pimeää, etten näe omaa häntääni, Basso sanoi."
- Lyhtykappaleeseen: "Hän yritti sytyttää sen, mutta lyhty pysyi pimeänä."
- Lyhtykappaleen perään: "– Ehkä se syttyy vasta, kun kaikki kivet ovat paikoillaan, Poksi sanoi."
Päivitetty: käsikirjoitus (molemmat), `tarina.js` (julkinen ja docs, v=20261201f), lukukäsikirjoitus, englanninkielinen käännös ja luukun 1 somepäivitys (ei lukua "kolme", koska se on lapsen vastaus).

**P29. Luukku 1: ei kahta kattoa peräkkäin (Marko 1.12. klo 9.45).**
Ensimmäinen kappale: "etteivät ne olisi lentäneet naurusta kattoon" → "etteivät ne olisi lähteneet naurusta lentoon". Katto jää apinan pizzalle. Päivitetty: käsikirjoitus (molemmat), `tarina.js` (v=20261201g), lukukäsikirjoitus ja englanninkielinen käännös ("so they wouldn't fly off with laughter").

**P30. Koukkujen malli ja pohjamusiikki (Marko 1.12. klo 10.50–10.58).**
Malli: televisiojoulukalenterin loppukysymykset. Koukussa on 3 lyhyttä kysymystä (tavoite noin 3–5 sanaa, ei ehdoton sääntö), ensin juoni, viimeisenä kertojan oma paisutteleva tai hassu kysymys. Kertoja paisuttelee jännitystä kuin jatkosarjan juontaja. Loppulause on aina sama: *Avaa huominen luukku.* Luukkujen 1–14 koukut on kirjoitettu uudelleen: käsikirjoitus (molemmat), `tarina.js` (julkinen ja docs, v=20261201h) ja lukukäsikirjoitus. Luukkujen 15–24 koukut kirjoitetaan samalla mallilla (luukku 24 on poikkeus, koska huomista ei ole).
**Pohjamusiikki (Codelle):** koukun äänitiedoston (`luukku-NN-koukku.m4a`) alle soitetaan erillinen pohjamusiikkitiedosto, sama joka luukussa: alkaa noin 1 s ennen puhetta, soi selvästi puhetta hiljempaa ja häivytetään puheen jälkeen. Puhe äänitetään ilman musiikkia. Musiikki on vielä valitsematta (oikeudet: oma, tutun tekemä tai kaupalliseen käyttöön lisensoitu); varaa tiedostolle paikka `aanet/pohja-koukku.m4a`, ja jos tiedostoa ei ole, koukku soi ilman musiikkia.
**Tila 21.12. (Code):** pohjamusiikkia ei ole tehty, eikä sitä kannata tehdä alkuperäisellä tavalla. P68:n jälkeen kalenterissa on yksi pysyvä äänisoitin (iOS sallii toiston vain napautuksella avatulle soittimelle), joten toista, samaan aikaan soivaa raitaa ei ole. iOS ei myöskään anna sivun säätää äänielementin voimakkuutta, eli «selvästi puhetta hiljempaa» ei onnistu sivulla. Kun musiikki valitaan, helpoin ja varmin tapa on miksata se koukkuäänitteisiin äänen käsittelyssä (1 s ennen puhetta, puhetta hiljempaa, häivytys). Silloin koodia ei tarvitse muuttaa.

**P31. Luukun 1 tehtävä: oikea lyhty ympyräruudukon tilalle (Marko 1.12. klo 11.09). Coden työ.**
Nyt tehtävässä on 2 × 5 -ruudukko piirrettyjä ympyröitä. Se korvataan samalla lyhdyllä, joka on yläpalkissa ja tarinassa. Kuvat ovat repossa: `kuvat/lyhty-tehtava/` (julkinen ja docs):
- `lyhty-tehtava.webp` (362 × 600, läpinäkyvä): sammunut lyhty, jonka kolot 8 (ruskea), 9 (pinkki) ja 10 (turkoosi) ovat tyhjiä.
- `lyhty-tehtava-palava.webp`: sama rajaus palavana, kaikki kivet paikoillaan. `lyhty-tehtava-sammunut.webp`: sama rajaus sammuneena, kaikki kivet paikoillaan (varalle).
- `kivi-NN-sammunut.webp` ja `kivi-NN-palava.webp` (NN = 01–10): pyöreät kivikuvat.
- `kivien_paikat.json`: jokaisen kiven keskipiste prosentteina lyhtykuvan leveydestä ja korkeudesta sekä halkaisija prosentteina leveydestä (18,46 %). Kivet ovat täytteiden järjestyksessä myötäpäivään vasemmalta ylhäältä: 1 musta, 2 punainen, 3 keltainen, 4 sininen, 5 oranssi, 6 violetti, 7 vihreä, 8 ruskea, 9 pinkki, 10 turkoosi.
Toiminta:
1. Tehtävässä näkyy `lyhty-tehtava.webp` noin 220 px korkeana puhelimessa (ruudukon tilalla), keskitettynä.
2. Kun lapsi löytää kiven kuvasta, `kivi-NN-sammunut.webp` lentää (noin 0,6 s) napautuskohdasta lyhdyn oikeaan koloon `kivien_paikat.json`:n mukaan. Palaute "Löysit pinkin kiven!" säilyy.
3. Kun kolmas kivi on paikallaan, lyhty vaihtuu ristihäivytyksellä (noin 0,8 s) `lyhty-tehtava-palava.webp`:ksi, ja sen ympärille syttyy pehmeä kultainen hehku. Vasta sen jälkeen tarina jatkuu ("Lyhty syttyi.").
4. Tehtäväteksti pysyy: "Etsi valokivet kuvasta ja napauta ne lyhtyyn." Saavutettavuus: lyhdyllä `alt`, joka kertoo montako kiveä on paikallaan (esim. "Lyhty, 8 kiveä kymmenestä paikallaan").
Luukku 1 on jo auki, joten tämä on kiireellinen: tee heti, kun ehdit.

**P32. Luukku 1: lisätehtävä "Etsi kaikki kymmenen valokiveä" (Marko 1.12. klo 11.16). Coden työ, P31:n jälkeen.**
Tarina (lukukäsikirjoitus, viedään käsikirjoitukseen kun Marko hyväksyy luukun 1): lyhdyn kaikki kymmenen koloa olivat aluksi tyhjinä, ja Basso on etsinyt kiviä koko aamun ja löytänyt seitsemän. Päätehtävä pysyy ennallaan: lapsi päättelee, että puuttuu kolme, ja etsii ne (P31).
Lisätehtävä lapselle, joka haluaa etsiä lisää:
1. Näytetään luukun 1 lopussa koukun jälkeen napilla "Lisätehtävä: Etsi kaikki kymmenen valokiveä". Vapaaehtoinen, ei vaikuta mihinkään muuhun.
2. Lyhtynä `kuvat/lyhty-tehtava/lyhty-tyhja.webp` (kaikki kymmenen koloa tyhjiä, sama rajaus ja kivien paikat kuin P31:ssä).
3. Päivän kuvan päälle piilotetaan kymmenen kivielementtiä (`kivi-NN-sammunut.webp`), kukin oman täytteensä lähelle: musta oliivien, punainen tomaattien, keltainen ananaksen, sininen sinihomejuuston, oranssi katkarapujen, violetti munakoisojen, vihreä rucolan, ruskea herkkusienten, pinkki kinkun ja turkoosi kalojen luo. Osittain piilossa mutta löydettävissä; ei hahmojen kasvoille. Koko noin 28 px puhelimessa.
4. Napautettu kivi lentää koloonsa kuten P31:ssä. Kun kaikki kymmenen ovat paikallaan, lyhty vaihtuu palavaksi (`lyhty-tehtava-palava.webp`) ja näytetään "Löysit kaikki kymmenen valokiveä!".
5. Edistyminen tallennetaan laitteelle samaan tapaan kuin muut tehtävät; uudelleen avattuna lisätehtävä alkaa alusta tai jatkuu, kumpi on Coden rakenteessa luontevampi.

**P33. Luukun 1 teksti lukittu (Marko 1.12. klo 11.41).**
Marko muokkasi luukun 1 lukukäsikirjoituksessa, ja koordinaattori vei sen käsikirjoitukseen (molemmat), `tarina.js`:ään (julkinen ja docs, v=20261201i), äänitysohjeeseen ja englanninkieliseen käännökseen. Pääkohdat: oliivit pomppivat naurusta; tehtaassa on pimeää ja kylmää; savu tulee kuvauksen viimeiseksi; KOPS: Basso kolauttaa isovarpaansa lattialla lojuvaan lyhtyyn, jonka kaikki kymmenen koloa ovat tyhjiä; keltainen kivi ananaksen luota saa liekin välähtämään; Basso löytää aamun aikana seitsemän kiveä ja kutsuu Poksin apuun; Poksi: "Nehän ovat samanvärisiä kuin täytteet! – Montako kiveä vielä puuttuu?" (lapsen vuoro, kukaan ei sano lukua kolme); syttymisen jälkeen tehdas tuntuu lämpimämmältä; narahduksen jälkeen Basso toivoo ovea, Poksi: "Tuo kuulosti joltain muulta – joltain pehmeämmältä." Sana "pizzakivi" on poistettu kaikkialta, kivet ovat valokiviä.
Äänitys: `luukku-01-a` päättyy Poksin kysymykseen "Montako kiveä vielä puuttuu?", `luukku-01-b` päättyy "…joltain pehmeämmältä, Poksi vastasi."

**P34. Basso puhuttelee lasta lyhdyn kautta (Marko 1.12. klo 11.47–11.50).**
Lyhty on vertauskuva lapselle. Vain Basso puhuttelee lasta, aina lyhdyn kautta, ja vain kun hän tarvitsee apua tai tunne on suuri. Tunnistettava ele: "Basso nosti lyhdyn silmiensä tasalle ja kurkisti sen valoon."
- Luukku 1, syttymisen jälkeen: ele + "– Kiitos, Basso kuiskasi. – Nyt voimme yhdessä selvittää, mikä täällä kaikkia vaivaa." (korvaa repliikin "Meidän täytyy selvittää, mitä täällä tapahtuu").
- Luukku 2: Basson kirje on kesken: "Siinä luki: *Rakas joulupukki. Toivon jouluksi pizzaa, jossa on…* Loppu puuttui." / "– En ole vielä keksinyt, mitä siihen tulee, Basso huokaisi." / ele / "– Entä sinä? …". Poistettu "Hänhän tietää aina, mitä kukin toivoo" ja "ikään kuin joku olisi seissyt sen takana".
- Luukku 16: "Autatko? Basso kysyi" saa lyhdyn kuten luukku 8 (tehdään, kun luukku 16 käydään läpi).
Päivitetty: käsikirjoitus (molemmat), `tarina.js` (v=20261201k), lukukäsikirjoitus, englanninkielinen käännös.

**Huom. käsikirjoituksen synkronointi (koordinaattori 1.12. klo 11.55).** Code korjasi klo 11.48 (commit 021d4ae) käsikirjoitukseen luukkujen 6, 11 ja 18 muutokset, jotka olivat jo `tarina.js`:ssä: luukku 6 repliikki "– Minun, minun, MINUN!", luukku 11 nimi "Mittaustulos: nolla", luukku 18 nimi "Kuka sanoi, että joulu on peruttu?". Koordinaattorin kopio kalenterikansiosta kumosi ne hetkeksi; nyt ne ovat molemmissa käsikirjoituksissa. Jatkossa koordinaattori muokkaa repon `kasikirjoitus.md`:tä ja kopioi sen kalenterikansioon, ei toisin päin.
Marko 1.12. klo 11.54: luukkujen 6, 11 ja 18 muutokset hyväksytään toistaiseksi; kokonaisuus katsotaan, kun käsikirjoituksen läpikäynti etenee niihin luukkuihin.
Marko muutti luukun 1 Basson repliikin loppuun "mikä täällä oikein on vikana".

**P35. Luukku 2: lapsen toive täydentää Basson kirjeen (Marko 1.12. klo 12.01).**
Basson kirje joulupukille on kesken (P34). Lapsen valinnan jälkeen Basso kopioi toiveen kirjeeseensä kuin omakseen, ja luukussa 24 paljastuu, että hän on kertonut toiveen eteenpäin (luukku 24 muokataan, kun se käydään läpi).
Teksti (käsikirjoitus ja `tarina.js`, v=20261201n):
- "Basso raapusti täytteet kirjeeseensä." (ääneen)
- *Rakas joulupukki. Toivon jouluksi pizzaa, jossa on {TOIVEPIZZA}.* (kirje, vain ruudulla, ei lueta ääneen)
- "– Nam, onpa herkulliset täytteet! Basso huokaisi haaveillen. – Tuota en olisi itse keksinyt. Kiitos vinkistä!" (ääneen, sama kaikille)
Codelle (kiireellinen, luukku 2 aukeaa 2.12.):
1. Näytä kirjekappale (`<em>`, jossa {TOIVEPIZZA}) kirjeen näköisenä korttina: vaalea paperi, käsialamainen tai kursiivi fontti, hieman kallellaan. Ei äänitettä tälle kappaleelle.
2. {TOIVEPIZZA} on nyt keskellä virkettä ("jossa on kalaa ja ananasta"), joten pieni alkukirjain. Päivitä `kalenteri.js`:n itsetesti, joka odottaa luukulta 2 "– Kalaa!" (rivi noin 1270): odotettu on nyt "jossa on kalaa.".
3. Tyhjä toive: "jossa on pelkkä rapea pohja" toimii sellaisenaan.
**Tila 21.12. (Code):** ✅ kohta 1 tehty (Marko 21.12.: väliin jääneet korjaukset tehdään). Kirje on valkoinen paperikortti, jossa on ohut ruskea reuna (kuplan `#e3d6c2`), kursiivi ja pieni kallistus (−1,2°). Kultareunaa ei käytetty, koska se on lisätehtäväkortin merkki ja kutsuu napauttamaan. Kermaa ei käytetty, koska se on tehtäväkortin väri. Uusia värejä ei tuotu. Kävelyn väite luukussa 2 ja kaksi mutaatiota (`P35: …`). Sama tyyli koskee kaikkia `.tarina em` -kappaleita, joten jos luukun 24 kirje (P35, P36) kirjoitetaan kursiivina, sekin näkyy korttina.

**P36. Luukku 2: Basso lukee lapsen täytteet ääneen (Marko 1.12. klo 12.19).**
Teksti: "Basso raapusti täytteet kirjeeseensä ja luki ne haaveillen ääneen." → kirje ruudulla → "– Nam, onpa herkulliset täytteet! Basso huokaisi. – Tuota en olisi itse keksinyt. Kiitos vinkistä!" (`tarina.js` v=20261201o).
Codelle: äänitys pilkotaan kolmeen: `luukku-02-b-kirje.m4a` (kertojan lause), sitten lapsen valitsemat täytteet arvojärjestyksessä tiedostoista `aanet/taytteet/tayte-NN.m4a` pienellä tauolla (noin 0,3 s) toisistaan, tyhjällä toiveella `aanet/taytteet/pelkka-pohja.m4a`, ja lopuksi `luukku-02-b.m4a` ("– Nam, …"). Ei "ja"-sanaa: Basso luettelee haaveillen. Jos täytetiedosto puuttuu, se ohitetaan hiljaa. Samat täytetiedostot käytetään luukussa 24 (muokataan, kun luukku 24 käydään läpi).

**P37. Äänitteiden käsittely (Marko 1.12. klo 13.15).**
Kaikki äänitteet käsitellään samalla ketjulla: kalenterikansion `aanet/kasittele.sh` (koeversio eq3). High-pass 80 Hz, kohinanpoisto afftdn nr 10, EQ −2,5 dB @300 Hz ja +3,5 dB @3,2 kHz, highshelf +1 dB @9 kHz, de-esser, kompressori 2:1, pehmeä gate (range 0.4), loudnorm −18 LUFS / TP −1,5 dB, M4A AAC 160 kbps. Tauot noin −81 dB, puhe −19 LUFS. Käsittelyn tekee koordinaattori; Code ei käsittele ääntä uudelleen. Korvaa äänitysohjeen aiemman Audition-ohjeen (−16 LUFS). Äänitysohjeen "Laatu ja käsittely" päivitetty.

**P38. Etusivulle Basson tervehdys (Marko 1.12. klo 13.19).**
Teksti: "Hei, onpa kiva nähdä! Minä olen Basso. Pizzatehtaalla on tapahtunut jotain hyvin outoa, ja tarvitsen apuasi. Avaa päivän luukku, niin lähdetään yhdessä selvittämään Joulupizzan salaisuutta!"
Codelle:
1. Näytä tervehdys etusivulla Basson puhekuplana tai kuvan alla, kun ääni on olemassa.
2. Ääni `aanet/tervehdys.m4a` (Marko äänittää omalla äänellään Basson tapaan, ks. äänikartta). Soi automaattisesti vain ensimmäisellä käynnillä (tallenna tieto localStorageen, try/catch). Myöhemmin soi vain, kun lapsi napauttaa Bassoa tai puhekuplaa. Selaimen automaattitoiston esto: jos toisto estyy, näytä toistonappi, älä virhettä.
3. Jos äänitiedostoa ei ole, näytä vain teksti.
4. Luukku 1 alkaa edelleen kertojalla; tervehdys ei muuta tarinaa.

**P39. Codelle, kiireellinen (luukku 2 aukeaa 2.12.): kyltin teksti jää lähikuvan päälle (koordinaattori 1.12. klo 18.50, Markon puhelinkuvakaappaus).**
Kun luukun 2 päiväkuva vaihtuu `kuvaJalkeen`-lähikuvaan (`kalenteri.js` noin rivi 960, `kuva.src = 'kuvat/' + l.kuvaJalkeen`), `lisaaKyltti`-funktion lisäämä `.kyltti`-laatikko ("JOULUPIZZAA EI VOIDA VALMISTAA.") jää näkyviin lähikuvan päälle, jossa kylttiä ei ole. Korjaus: poista tai piilota kaaren `.kyltti`, kun kuva vaihdetaan jälkeen-kuvaksi (myös muutoshetken `jalkeen`-kuvassa, jos kyltti näkyy siellä). Kyltti kuuluu vain alkuperäiseen päiväkuvaan. Tarkista samalla muut luukut, joilla on sekä `kyltti` että `kuvaJalkeen`.

**P40. Äänet valmiina, Codelle (koordinaattori 1.12. klo 19.55).**
Kalenterikansion `aanet/`-kansiossa valmiina, käsitelty (P37): `luukku-01-a`, `luukku-01-b`, `luukku-01-koukku`, `luukku-02-a`, `luukku-02-b-kirje`, `luukku-02-b`, `luukku-02-c`, `luukku-02-koukku` (.m4a) ja `aanet/taytteet/tayte-01…10.m4a` + `pelkka-pohja.m4a`. Vie ne kalenteriin (P11 äänipolku, P36 täytteiden liitos, P18 koukku). Luukun 2 teksti on päivitetty vastaamaan äänitystä (`tarina.js` v=20261201r, commit 8f359b0): b-osa päättyy nyt "…joten seuraavana täytyy olla…" ja c alkaa "Loota nosti pahvinpalan.". Tervehdys (P38): Marko valitsi 1.12. klo 19.52 oton A, valmiina `aanet/tervehdys.m4a` (teksti sama kuin P38:ssa, ei muutoksia). Liitä se etusivulle P38:n mukaan; otsikon lukeminen (`_kokeet/luukku-0N-nimi.m4a`) on päättämättä, älä käytä niitä.

**P41. Ulkoasu ja toivepizza, Codelle (Marko 1.12. klo 22.15–22.49).** Ei ennen 2.12. klo 00:aa; luukku 2 toimii nykyisellään.
1. **Aloitusruutu:** tekstiksi Basson tervehdys (P38) otsikon "Tervetuloa pizzatehtaaseen!" alle ja sen viereen pyöreä kuuntelunappi (`aanet/tervehdys.m4a`; ei automaattista toistoa). Ei erillistä ohjeriviä luukun löytämisestä (Marko 1.12. klo 23.10): Basson "Avaa päivän luukku" riittää, ja kimallus on vinkki. Rivi muotoon "Valikko löytyy oikean yläkulman lyhdystä." pienenä (aloitusruudun kuvassa Basso pitelee lyhtyä, joten pelkkä "lyhdystä" johtaa harhaan). **Päivän luukun kimallus alkaa 8 sekunnin päästä** (nyt noin 4 s, `.luukku--tanaan::before` animation-delay). Poista "Joka päivä tehtaassa syttyy uusi valo", koska "valo" sekoittuu lyhdyn valokiviin. Nappi **"Aloita"** (Marko 1.12. klo 23.16; korvaa "Lähdetään!"), isompi ja lihavoitu. Korjaa ruudun takana olevan ison kuvan rajaus. Korvaa P38:n kohdan 2 automaattisoiton.
2. **Ääni- ja tekstinapit:** päivämäärälapun riville oikealle. Samaa tyyliä kuin sulkemisnappi: pyöreä, tummanvioletti, kultainen reunus, kultainen SVG-kuvake, vähintään 44 px. Ääni = kaiutin aaltoineen, Teksti = rypistynyt kirjepaperi. Pois-tila: himmeä + vinoviiva. Sanat vain aria-labeliin.
3. **Yhtenäiset napit kaikissa tehtävissä:** päänappi kultainen pilleri (kuten aloitusruudussa), varanappi ("Näytä, miten tarina jatkuu") pieni hillitty tekstilinkki.
4. **Sulkemisnappi** ei saa peittää tehtävän otsikkoa: tilaa oikealle.
5. **Toivepizza (luukku 2):** lapsi valitsee täytteen (nappi korostuu täytteen valokiven värillä; reunukset täytteiden väreissä myös valitsemattomina) ja napauttaa pizzaa → täyte siihen kohtaan, rajaton määrä. Pizzalla olevan täytteen napautus poistaa sen; pieni "Aloita alusta" tyhjentää. (Basson kirjettä EI näytetä tehtäväruudussa, Marko 1.12. klo 22.53; kirjekortti näkyy vasta tehtävän jälkeen P35:n mukaan.) Teksti "Tyhjä pohja" pois. Kirje, {TOIVEPIZZA} ja täyteäänet (P36) toimivat kuten ennen: kukin täyte kerran, valintajärjestyksessä. Ohje on jo "Kerro Bassolle toivetäytteesi." (v=20261201w).

**P41b. Aloitusruudun viimeistely (Marko 1.12. klo 23.18, kuvakaappaus Coden versiosta).**
- Otsikoksi Basson ensimmäinen lause **"Hei, onpa kiva nähdä!"** (kultainen, kuten nyt). Leipäteksti alkaa "Minä olen Basso. …". "Tervetuloa pizzatehtaaseen!" pois, ettei tervehditä kahdesti.
- **Ääninappi** pois tekstin oikealta puolelta (se kaventaa tekstipalstan). Uusi paikka: tervehdyksen alle keskelle, kultareunainen pilleri kaiutinkuvakkeella ja tekstillä "Kuuntele Bassoa".
- **Kaikki teksti keskitetään** samalla tavalla kuin otsikko ja täysi leveys käyttöön.
- Rivi "Päivän luukku kimaltelee isossa kuvassa." pois (P41.1). Valikkorivi "Valikko löytyy oikean yläkulman lyhdystä." pienemmällä ja himmeämmällä.
- **Aloita-nappi** kevyemmäksi: matalampi (noin 52 px), pienempi kirjasin, ohut tai ei lainkaan alavarjoa. Nyt se on paksu ja kolmiulotteinen.

**P42. Tyylisäännöt (Marko 1.12. klo 23.20).** Kalenterin kaikki ruudut, napit, kuvakkeet ja ruututekstit tehdään tiedoston `sisalto/tarina/32_Kalenterin_tyylisaannot.md` mukaan. Code käy sen kohdan 9 tarkistuslistan läpi ennen kuin näyttää uuden ruudun Markolle. Lisäksi vastaukset Coden kysymyksiin (31_P39_P41_tehty_Codelta.md): täyteäänet ja {TOIVEPIZZA} **arvojärjestyksessä** (P36 pätee; P41.5:n "valintajärjestys" oli koordinaattorin lipsahdus). Ison kuvan rajaus: Markon päätös.

**P43. Valikon napit ja avattavat osiot (Marko 2.12. klo 6.56; koordinaattori tarkisti pizzalove.fi/joulu/ 390 × 844).**
Valikossa on nyt kuusi eri napin tyyliä (suorakulmainen läpikuultava, oranssi 3D-pilleri, kultareunainen pilleri, harmaareunainen pilleri, kermanvärinen suorakulmio, musta suorakulmio). Tyylisääntöjen kohta 2 päivitetty neljään nappityyppiin. Tee valikko sen mukaan:
- "Osta Pizza Love" → päänappi (kultainen täytetty pilleri, ei 3D-varjoa).
- "Missä tämän päivän luukku on?", "Tutustu Pizza Love -peleihin", "Jaa kalenteri kaverille", "Aloita alusta" → toissijainen kultareunainen pilleri, kaikki samankokoisia. Jaa-napin kuva korvataan omalla kultaisella viivakuvakkeella tai jätetään pois.
- Aloita alusta -vahvistus: "Kyllä, tyhjennä" päänappi, "Peruuta" tekstilinkki (ei mustaa nappia).
- Avattavat osiot (Tietosuoja, Aloita alusta, Tekijät): sisävälit samat joka reunalle, myös alas noin 18–20 px (nyt viimeinen kappale on kiinni alareunassa).
- Tietosuojan tekstissä ajatusviiva "— pelkän luukun numeron" → kaksoispiste: "…kun jokin luukku avataan: pelkän luukun numeron."

**P44. Luukku 4: lisätehtävä "Kassakaapin lukko" (Marko 2.12. klo 13.31–13.35). Codelle, ei kiireellinen: luukun 4 päätehtävä ja luukkujen 9–24 päätehtävät ensin.**
Tarina: pizzamiljonääri ei raaski syödä kolmea pizzaansa ("En voi syödä niitä! Silloin en olisi enää pizzamiljonääri.") ja yrittää lukita ne kassakaappiin, mutta on unohtanut numeroyhdistelmän.
Lisätehtävä (vapaaehtoinen, luukun lopussa kuten luukun 1 valokivet, nappi esim. "Lisätehtävä: Avaa kassakaappi"):
- Näkymä: kassakaapin lukko lähikuvana. Nuppi on oma kuvituskuvansa (`luukku-04-lukko-nuppi`), jota lapsi kääntää sormella tai nuolilla. Jokainen askel naksahtaa (nupin kehällä 16+ merkkiä).
- Oikea yhdistelmä yläasennosta: **4 naksausta vastapäivään (vasemmalle), sitten 8 myötäpäivään (oikealle), sitten 16 vastapäivään.** Samat luvut, joihin apina leikkasi pizzansa.
- Väärä suunta tai määrä: ei virheilmoitusta; lukko ei aukea ja nuppi palaa yläasentoon pehmeästi. Vihjeen voi pyytää: "Muistatko, mihin paloihin apina leikkasi pizzansa?"
- Oikein: kaappi aukeaa (kuva `luukku-04-kassakaappi-auki`). Kaappi on täynnä pieniä pizzanmuruja, ja keskellä on lasikuvun alla ensimmäinen pizzapala, jonka apina on koskaan saanut. Teksti ruudulle: "– Miljoona palaa! Olen rikas! pizzamiljonääri huokaisi onnellisena." ja "– Miljoona murua, Basso kuiskasi Poksille." (2.12. muutettu, koska kuvassa murukasa on valtava; Marko voi vielä vaihtaa.) Kuittaus: "Avasit kassakaapin."
- Tyylisäännöt kohta 7b: nuppi ja avattu kaappi ovat kuvituskuvia (ChatGPT, Marko tilaa), ei koodilla piirrettyjä. Kuvatilaukset alla.
Kuvat tehty 2.12. ChatGPT:n kalenteriketjussa ("Pizza Love Joulukalenteri"): kalenterikansion `kuvitukset/door_04_lisatehtava_nuppi.png` (1254×1254, läpinäkyvä tausta, kehällä tasan 16 lovea, EI osoitinta nupissa; Coden pyynnöstä) ja `kuvitukset/door_04_lisatehtava_kaappi_auki.png` (1024×1536, Poksilla jalat; Markon korjaus). Edelliset versiot `kuvitukset/vanhat_versiot/`issa (`…_nuppi_osoittimella.png`, `…_kaappi_auki_poksi_ilman_jalkoja.png`). Osoitin tulee kaapin runkoon nupin yläpuolelle, pieni kultainen kärki kuten nupin kehä (ei koodilla piirretyn näköinen).
Tehtävädata 2.12.: `sisalto/tarina/tehtavat.json` → `luukut.4[0].lisatehtava` (laji "lukko", nappi, ohje, nuppikuva, aukikuva, lovia 16, yhdistelma, vihje, auki-repliikit, kuittaus). Code tekee `TEHTAVAT.lukko`n ja lisää kentät käännöspohjaan (`kaannos.py --pohja en`).
⚠️ Kentän nimi on toistaiseksi `lisatehtavaTulossa` (2.12. klo 14), koska `avaaLisatehtava` kutsuu nyt aina `kaikkiKivet`iä ja lukko-data olisi rikkonut luukun 4. Code nimeää sen `lisatehtava`ksi samassa commitissa, jossa `TEHTAVAT.lukko` ja lajin mukainen haara `avaaLisatehtava`ssa ovat valmiit. Muunna kalenteriin webp-muotoon kuten muut kuvat. Alkuperäiset tilaukset:
1. `luukku-04-lukko-nuppi.png`: kassakaapin pyöreä numeronuppi suoraan edestä, läpinäkyvä tausta, sama kuvitustyyli ja värit kuin luukku-04.webp:n kassakaapissa. Ei numeroita eikä tekstiä; kehällä tasaväliset lovet ja yläreunassa selvä osoitinmerkki nupissa.
2. `luukku-04-kassakaappi-auki.webp`: sama kassakaappi auki, sisällä valtava kasa pieniä pizzanmuruja ja keskellä lasikupu, jonka alla yksi pizzapala. Pizzamiljonääri sukeltaa onnellisena murukasaan. Basso ja Poksi katsovat vieressä. Ei tekstiä.
Huom. vitsi on oma: ei Roope Ankan tunnusmerkkejä (silinterihattu, säärystimet, ankkahahmo) eikä nimeä missään.

**P44 tehty (Code 2.12.). `TEHTAVAT.lukko`, kaksi mitattua päätöstä ja yksi avoin kohta.**
- Kenttä `lisatehtavaTulossa` nimetty `lisatehtava`ksi tässä commitissa, kuten koordinaattori pyysi. `avaaLisatehtava` haarautuu nyt lajin mukaan (`window.TEHTAVAT[lisa.laji]`) eikä kutsu enää aina `kaikkiKivet`iä, ja luukun 1 valokivet saivat siksi `"laji": "kaikkiKivet"`. Tuntematon laji ei enää tarjoa tehtävää lainkaan (`lisatehtavanTarjous` palaa, jos lajille ei ole toteutusta) — rikkinäinen data ei siis näytä lapselle nappia, joka ei tee mitään.
- **Nuppiin ei piirretä osoitinta.** 📐 Mitattu toimitetusta kuvasta (`luukku-04-nuppi.webp`, 900 × 900): yhden loven käännös (22,5°) muuttaa kuvaa keskimäärin 26–66 yksikköä kirkkausasteikolla 0–255, kun kehän oma vaihtelu on 27–56. Nuppi ei siis ole 16-kertaisesti symmetrinen, ja **yksi naksaus näkyy ilman osoitinta**. Liike ja lapsen oma naksauslaskuri («Vasemmalle: 1») kantavat tilan; väärä liike palauttaa nupin yläasentoon pehmeästi eikä sano mitään.
- ⬜ **Avoin:** koordinaattorin ohje *«osoitin tulee kaapin runkoon nupin yläpuolelle»* ei ole toteutettavissa toimitetulla kuvalla — se on pelkkä nuppi läpinäkyvällä taustalla, eikä runkoa ole ruudulla. Jos osoitin halutaan, se vaatii oman kuvan (nuppi rungossa, kultainen kärki yläpuolella). ⛔ Ei piirretä koodilla: tyylisääntö 7b ja koordinaattorin oma ehto *«ei koodilla piirretyn näköinen»*.
- Nuolinapit ovat P42:n tyyppi 4 (pyöreä, 44 px, teksti vain `aria-label`issa) ja käyttävät **hyväksyttyä kaksiviivaista nuolikuviota** ±90° käännettynä — ei uutta kuvaketta, joten tyylisääntö 3 (uusi kuvake näytetään Markolle) ei laukea. Lisäksi nuppia voi kääntää sormella (yksi naksaus per lovi) ja nuolinäppäimillä.
- Vartija: `joulukoe.py` osa 2 ajaa lukon läpi oikeassa selaimessa — väärä suunta, ylikäännös ja oikea yhdistelmä — ja väittää, ettei missään lue «väärin», ettei kaappi aukea väärällä suunnalla ja että nuolet katoavat kaapin auettua. ⚠️ Lipulla `lukkoMitattu` on oma väitteensä, joten hiljaisuus ei kelpaa mittaukseksi.
  📐 Ja ensimmäinen yritys kuoli äänettömästi: lukon ajo kutsui `toimi()`a luukun lopusta, jossa luukku on jo merkitty koetuksi — `toimi()`n ensimmäinen rivi palaa heti. Koko itsetesti jäi ajamatta (`#koetulos puuttuu`), eikä yksikään väite kaatunut. Lukko ajetaan nyt omasta funktiostaan (`ajaLukko`).

**P45. Luukut 3 ja 4 lukittu (Marko 2.12. klo 14.00).**
Lähde on lukukäsikirjoitus (Claude Docs); `kasikirjoitus.md` päivitetty sen mukaan ja `tarina.js` rakennettu `tarina.py`:llä (v=20261202a).
- Luukku 3: Basso, Poksi ja Loota portaiden juurella; Basso kysyy lapselta (ei Poksi). Tehtävä: ohje "Mitä vastaat Bassolle?", "Ei voi tietää" → "– Jep, pelkkiä huhupuheita! Basso sanoi." (tarina jatkuu itsestään), luku → "– Hmm. Kolme ja neljä on yhdessä seitsemän. Kasvavatko huhut aina, kun niitä kerrotaan? Basso pohti." ja nappi "Jatka tarinaa". Kuittaus "Basso jäi miettimään." Sanaleikki kertoa (kertoa tarina / kertolasku) on tahallinen.
- Luukku 4: portaat jäätyivät yöllä liukkaiksi (ei violettia huurretta), Poksi helpottuu, apina ei raaski syödä pizzojaan ja yrittää lukita ne holviinsa, savu tulee holvin saranoista, lopussa täytevarastosta huuto "– Minä olen kuningas!" (pohjustaa luukun 5).
- Koordinaattorin oikolukukorjaukset lukitessa: "Niimpä" → "Niinpä", ".." → "…", "vatsaan kuunnellen" → "vatsaansa kuunnellen".
- Äänitetty 2.12. (00071 ja 00073), pilkottu ja käsitelty: `luukku-03-a/-b/-koukku.m4a` ja `luukku-04-a/-b/-koukku.m4a` kalenterikansion `aanet/`issa. Code liittää ne kuten luukkujen 1 ja 2 äänet.
- Marko muokkasi tekstiä äänittäessään (klo 14–15.30); `kasikirjoitus.md` päivitetty dokumentin mukaan: mm. "Huhu kertoi, että Pahvi asui…", "Kukaan tehtaassa ei tiennyt Pahvista oikeasti yhtään mitään.", apina leikkasi pizzoja neljäs-, kahdeksas- ja kuudestoistaosiin, "Kaksikymmentäkahdeksan pizzaa!", apina on unohtanut holvin oven avauskoodin. "Pizzakassakaappi" on nyt "pizzaholvi" (Marko luki niin); luukun 4 lisätehtävän nappi "Lisätehtävä: Avaa pizzaholvi", ohje "Pizzamiljonääri on unohtanut holvin avauskoodin. Käännä nuppia ja avaa holvi.", kuittaus "Avasit pizzaholvin."

**P46. Kuvat tilattu ja tehty 2.12. (koordinaattori, ChatGPT:n kalenteriketju). Codelle: aja `tarina.py`, niin webp-muunnokset syntyvät.**
Kaikki kalenterikansion `kuvitukset/`issa. Raakaversiot `kuvitukset/_raakaosat/`, hylätyt `kuvitukset/vanhat_versiot/`.
- **Vaihekuvat 20–24:** `door_20.png` … `door_24.png` (1024×1536). Tarkistettu tarinaa vasten: reessä 8 hyllyä (4+4), jouluaattona reessä 10 laatikkoa (5+5), lyhty roikkuu keulassa, luukussa 23 ei violettia savua.
- **Luukku 9:** `door_09_sieni_kuivunut.png` 512², läpinäkyvä, sama koko ja kuvakulma kuin `tayte_08_herkkusieni`. Sieni-murut-kuvaa ei tehty, koska koodi ei käytä sitä.
- **Luukku 11:** `door_11_vaaka.png` (jalusta) ja `door_11_vipu.png` (palkki + vadit), molemmat 1000×800 = 5:4, läpinäkyvä. Kiertopiste on molemmissa tasan keskellä (500, 400): jalustan akseli ja palkin sydänmedaljonki osuvat siihen. Mitatut vatien keskikohdat vipukuvassa: vasen (178, 640) ja oikea (822, 640) eli **kupit: vasen [18, 79], oikea [82, 79]** (nyt datassa [18, 70], joka osuu ketjuihin). Vadit ovat vipukuvassa, joten ne kallistuvat palkin mukana; kuppien vastakierto pitää täytteet pystyssä.
- **Luukku 12:** `door_12_venttiili.png` (runko: kultainen laippa, 8 pulttia, puolat) ja `door_12_vipu.png` (punainen vipu vaakasuorassa), 512², läpinäkyvä, napa tasan keskellä. Vaakasuora = kiinni, pysty = auki, kuten Coden CSS. Ei sulamista eikä värimuutosta (Coden ratkaisu jää).
- **Luukku 8 (sääntö 7b):** `door_08_pala.png` 1024², läpinäkyvä: kuvituksen tyylinen pizzapala, kärki alhaalla keskellä, rapea reuna ylhäällä, sydäntomaatti keskellä, symmetrinen. Korvaa SVG-kiilan täytön (`jako__pala`): kuva kahtena puolikkaana leikkausviivan mukaan (clipPath), viiva ja kahva voivat jäädä koodiksi. Alfa-rajat 1024-kuvassa: x 79–942, y 31–993.
- **Luukku 7 (sääntö 7b):** `door_07_paperi.png` (1086×1448, läpinäkyvä): kellastunut viivoitettu paperinpuolikas, oikea reuna revitty, viisi vaakaviivaa, ei tekstiä. Koodi kirjoittaa päivät viivoille nykyisen laatikon tilalle.
- Ruututekstien viivat (Coden tehtäväksi, koska tiedosto oli Coden työn alla): "En löydä — näytä mistä etsiä" → "En löydä, näytä mistä etsiä"; "Vedä pala pizzaan — tai napauta palaa ja sitten pizzaa." → "Vedä pala pizzaan tai napauta ensin palaa ja sitten pizzaa."
  - **Tila 21.12. (Code):** ✅ tehty, kaikki kolme tekstiä P46:n muotoon. Lisäksi kävelijä lukee nyt jokaisen tehtävänapin ja palautteen joka askeleella ja kaatuu, jos niissä on ajatusviiva «—» (repliikin lyhyt viiva «–» ei kuulu tähän). Kaksi mutaatiota (`P46: …`) todistaa sen. Luukun 7 vartija, joka vertasi vanhaan tekstiin «En löydä — …», vertaa nyt pelkkään alkuun «En löydä».
- **Luukun 12 vaihekuva korjattu 2.–3.12. (Marko):** kokonaan uudelleen piirretty yhtenäiseksi (paikatut versiot näyttivät saumoja). Basson lähempi käsi osoittaa vartalon edestä ja kauempi pitää kiinni putkesta. Kokki haukkaa jäätynyttä palaa: pala yhdessä kädessä, kärki katkeaa ja putoaa, toinen käsi poskella (ei haamukättä). Sommittelu, tikkaat ja venttiilit (4 kultaista, 8 jäätynyttä) ennallaan. Vanhat versiot `vanhat_versiot/door_12_*`. Code: aja `tarina.py`, niin `luukku-12.webp` päivittyy.
- **Luukun 3 vaihekuvaan lisätty Loota 3.12. (Marko):** kuvasta puuttui Loota, vaikka hänellä on luukussa iso rooli. Koko kuva piirretty uudelleen samalla sommittelulla; vasemman alakulman kaksi nimetöntä laatikkoa korvattu Lootalla (pizzapalamerkki, siniset hanskat ja lenkkarit, keltaiset raajat), joka seisoo Basson vasemmalla puolella pelokkaana. Basso, Poksi ja Loota näkyvät kolmen porukkana. Vanha `vanhat_versiot/door_03_ilman_lootaa.png`. Koordinaattori muunsi `luukku-03.webp`:n (900 px, q80) suoraan `julkinen/` ja `docs/`-kansioihin, koska luukku oli jo auki; `tarina.py` ei muuta tätä.
- **Jakson kuva lukukäsikirjoitukseen (Marko 3.12.):** jokaisen luukun vaihekuva näkyy lukukäsikirjoituksessa luukun otsikon alla, jotta tekstiä ja kuvaa voi verrata äänittäessä ja korjata jompaakumpaa. Kun vaihekuva vaihtuu, koordinaattori vaihtaa kuvan myös käsikirjoitukseen.
- **Värityskuvat (Marko 3.12., kokeiluvaihe):** jaksokuvista tehdään tulostettavat A4-värityskuvat opettajille ja kotiväelle. Kuva on yksinkertaistettu viivapiirros jaksokuvasta (ChatGPT, sama ketju): isot hahmot, muutama tunnistettava taustaesine, paksut viivat, ei harmaasävyjä. Koko arkki yksivärinen (musta valkoisella), jotta sen voi tulostaa mustavalkotulostimella. Kuva mahdollisimman isona kehyksessä. Pizza Love -viiri yksivärisenä (musta viiri, valkoinen teksti; lähde `julkinen/kuvat/viiri.webp`) roikkuu kehyksen yläviivasta vasemmassa yläkulmassa (yläosan ylimääräinen musta leikattu pois). Kalenterin Joulupizzan salaisuus -otsikkokuva mustavalkoisena (mustat ääriviivat, valkoiset täytöt, joten lapsi voi värittää myös sen; lähde `julkinen/joulu/kuvat/otsikko.webp`) leimana kehyksen alaviivan päällä keskellä (puolet viivan alapuolella, kevyesti kallellaan, alaviiva katkaistu leiman koko leveydeltä, ettei se näy kirjainten välistä; kehyksen sisällä alimpana tyhjä kaista, jottei leima peitä piirrosta). Ylhäällä ja keskellä kokeiltu, ei näyttänyt hyvältä. Heti kehyksen alla samalla peruslinjalla pienellä ”© Merkitysten Oy 2026” kehyksen vasempaan ja pizzalove.fi/joulu kehyksen oikeaan reunaan tasattuna. ”#N Luukun nimi” alimpana keskellä leiman alla. Ei krediittejä. Arkki tehdään skriptillä `_tyotiedostot/varityskuvat/varityskuva.py` (Poppins). Kokeilu: `varityskuva_luukku_01.pdf`. Jatketaan muihin luukkuihin, kun Marko on hyväksynyt tyylin.
- **Värityskuvat 1–24 valmiit (3.12.):** Marko hyväksyi asettelun. Kalenterikansiossa `_tyotiedostot/varityskuvat/`: `varityskuva_luukku_NN.pdf` (A4, 300 dpi) jokaiselle luukulle, kaikki yhdessä `varityskuvat_luukut_01-24.pdf`, viivapiirrokset `vari_NN_viiva.png`, vertailukuvat `_vertailu_NN.jpg`. Lukumäärät tarkistettu alkuperäisiä vasten (mm. luukku 2 jäljet 1-2-4, luukku 4 palat 4-8-16, luukku 9 sienet, luukku 12 venttiilit 4+8, luukku 14 valokuvat 5, luukku 18 säkit 10, luukku 21 hyllyt 4+4, luukku 24 laatikot 5+5). Luukun 24 viivapiirros on peilattu (`vari_24_viiva_peilattu.png`), koska viiri peitti laatikkopinon. Arkki uudelleen: `tee_arkki.sh N` (nimet `nimet.py`, ChatGPT-kehotteet `kehotteet.py`). Luukkujen 5–24 nimet ovat käsikirjoituksen nykyiset; jos nimi muuttuu, arkki tehdään uudelleen.
- **Värityskuvien jakelu (EHDOTUS, odottaa Markon hyväksyntää, ei vielä Codelle):** (1) luukun loppuun painike ”Tulosta päivän värityskuva”, (2) oma sivu pizzalove.fi/joulu/varityskuvat, jolle kertyy avautuneiden luukkujen kuvat, linkki kalenterin valikosta ja pizzalove.fi:n etusivulta; sivun alaosassa nostot: opettajille luokan varainhankinta, kotiväelle Pizza Love -peli joululahjaksi. Ei sähköpostiporttia. Somessa päivän värityskuva vasta luukun avauduttua.
- 3.12. EHDOTUS, odottaa Markon hyväksyntää: kuulijan korvan läpiluku luukuille 5–14. Ehdotukset ovat lukukäsikirjoituksessa (Claude Docs) suggestion-kortteina, ja jokaisen muutetun luukun alussa on 🔁 TARKISTA ENNEN ÄÄNITYSTÄ -merkki. Luukut 7, 8 ja 12 ilman muutoksia. Sisältö:
  - L5: Basso ja Poksi saapuvat ("kiiruhtivat täytevarastoon"); kala "ylimmälle, kymmenennelle hyllylle"; ananaksen kruunut avattu ("oma lehtikruunu ja kalan kultainen"); koukun 1. kysymys "Mitä apinat rakentelevat yöllä?" → "Mistä tuo violetti savu oikein tulee?" (luukku 6 vastaa: ahneuden savu).
  - L6: "Ensimmäinen apina imi kahdeksan tomaattia omaan säiliöönsä"; "pizzalaatikko Kansi, joka sattui seisomaan liian lähellä" (Kansi esitellään); Basson repliikki "…kun joku yrittää napata kaiken itselleen"; lämpömittarin perään "ja tehtaassa tuntui heti vähän kylmemmältä"; uusi rivi ennen lopetusta "Kansi katsoi Bassoa pitkään ja kummallisesti." (pohjustaa koukun).
  - L9: alkuun "Basso ja Poksi menivät katsomaan, mitä täytevarastossa tapahtui."; loppuun "Samassa varaston perältä kuului outo KLONK!"; koukku "Mikä kolisee…" → "Mikä klonkkaa varaston perällä?" (vältetään kolista-kliseetä).
  - L10: "pelkkää kalaa, kinkkua ja herkkusieniä" (ei "korkeimman lukuarvon täytteitä"); ennen tehtävää uusi repliikki "🟠 – Tehdäänkö laatikolle juuri se pizza, jota se toivoi? Basso kysyi lyhdyn suuntaan."
  - L11: alkuun "Kun PIZZ-0 oli saatu taas liikkeelle, se päätti…"; "Basso kysyi lyhdyn suuntaan."; loppuun "Samassa koko tehtaan läpi puhalsi jäinen viima." (pohjustaa koukun ja luukun 12).
  - L13: "Ystävykset" → "Basso ja Poksi".
  - L14: "Poksi löysi pöydältä useita vanhoja valokuvia" → "Pöydällä oli lisää vanhoja valokuvia" (kaksi valokuvatoimintoa sekoittuivat).
  Hyväksynnän jälkeen: kasikirjoitus.md ja tarina.js päivitetään samoiksi, 🔁-merkit poistetaan äänitysten jälkeen.
- 3.12. PÄÄTETTY (Marko): lukukäsikirjoituksessa näkyvät kaikki lapsen laitteella näkyvät tarinakuvat, jotta tarinan kulun näkee kuvineen. Jaksokuvan lisäksi jälkeen-kuva (`kuvaJalkeen` tarina.js:ssä) lisätään sille kohdalle, jossa laite näyttää sen: viimeisen tehtävän jälkeen ennen seuraavaa äänitiedostoa, saatteena kursiivirivi "🖼 Lapsen ruudulla…". Nyt mukana luukut 1, 2, 4, 5, 6 ja 7 sekä luukun 4 tehtävän aikana aukeava holvi (luukku-04-auki.webp). Tehtävien käyttöliittymäosia (nuppi, kuivunut sieni, jalusta, vipu, venttiilin runko) ei lisätä. Kun uusi jälkeen-kuva valmistuu, se lisätään käsikirjoitukseen samaan kohtaan.
- 3.12. PÄÄTETTY (Marko): luukun 5 jälkeen-kuvassa ananaksella on vain YKSI kultainen kruunu, kalalta pudonnut (risti päällä, punaiset jalokivet), ja se istuu ananaksen oman lehtitupsun ympärillä. Aiemmassa versiossa oli kaksi kultaista kruunua vierekkäin. Uusi door_05_jalkeen.png kalenterikansiossa, vanha vanhat_versiot/door_05_jalkeen_kaksi_kultakruunua.png. luukku-05-jalkeen.webp päivitetty julkinen/ ja docs/ (900×1350, q80). Tarinateksti vastaa kuvaa: "oma lehtikruunu ja kalan kultainen".
- Vielä tilaamatta (35_-listan mukaan): luukku 14 valokuvat + pahvinkulma, 15 lautanen, 18 lukot/säkit, 19 sydänpohja, 21 hylly/paketti.

**P47. Luukuissa ei ole Coden piirtämää grafiikkaa ilman Markon erillistä lupaa. 100 % sääntö (Marko 3.12. klo 18.45). Luukku 4 korjataan ENNEN 4.12. klo 00.**

Marko testasi luukun 4 puhelimella 3.12. klo 18.42: palat ja pohjat ovat koodilla piirrettyjä (SVG-kiilat täyttöpalloineen, katkoviivaympyrät). Se rikkoo tyylisääntöä 7b, jonka Marko on nimenomaan antanut. Lisäksi tehtävässä on kaksi toimintavikaa.

*A. Luukku 4 «Kokoa palat takaisin pizzoiksi» (`TEHTAVAT.palat`, tehtavat.js), tee heti:*
1. **Pohjat:** katkoviivaympyrät pois. Jokainen kolmesta pohjasta on kuva `kuvat/pizzapohja-tyhja.webp` (raaka pohja, jo repossa). Palat asettuvat sen päälle, ja täysi pizza peittää sen kokonaan.
2. **Palat:** `palanKuva()`:n SVG-kiila, reunakaari ja täyttöpallot pois. Pala on **rajaus valmiista kuvituksesta** (7b sallii): kuva `kuvat/pizzapohja.webp` (juustopizza) leikattuna kiilaksi clipPathilla (SVG `<image>` + `<clipPath>` tai CSS `clip-path`). Neljäsosa, kahdeksasosa ja kuudestoistaosa ovat saman kuvan eri kokoisia kiiloja, joten kootusta pizzasta tulee yksi ehjä juustopizza. Ei omaa täyttöä, ääriviivaa eikä piirrettyjä täytteitä. Varjo saa olla CSS:n `drop-shadow`. Sama kuva palarivissä, haamussa (veto) ja pohjalla. Satunnainen kierto palarivissä säilyy.
3. **Pala takaisin alas:** pohjalla olevaa palaa napauttamalla (tai vetämällä se pois pohjalta) pala palaa palariviin. Nyt palaa ei saa pois, ja se on Markon mukaan huono.
4. **Eri kokoja saa yhdistellä vapaasti:** poista sääntö «ensimmäinen pala ratkaisee, minkä kokoisista paloista pizza kootaan». Mikä tahansa pala käy mihin tahansa pohjaan, kunhan se mahtuu (pohjan summa enintään yksi kokonainen). Nyt neljäsosat kahdelle pohjalle laitettuina estävät kahdeksas- ja kuudestoistaosat niihin; se on vika. Pohjan palat pakataan myötäpäivään kello 12:sta, ja poiston jälkeen ne pakataan uudelleen ilman aukkoja (suurin ensin). Jos pala ei mahdu, se liukuu takaisin ilman virheilmoitusta kuten nyt.
5. **Valmis**, kun kaikki kolme pohjaa ovat täynnä (= kaikki 28 palaa paikallaan). Kuittaus ennallaan ("Kolme pizzaa koossa."; Poksin apu "Poksi kokosi pizzat.").
6. Lisätehtävä (holvi) käyttää jo kuvia, se ei muutu.

*B. Koko kalenterin tarkistus (kaikki luukut 1–24), raportti tiedostoon `sisalto/tarina/41_Coden_piirrokset_tarkistus_Codelta.md`:*
- Taulukko luukuittain: jokainen tehtävän näkyvä osa, jonka lapsi näkee tai liikuttaa, ja sen lähde: **kuva** (tiedosto) vai **koodi** (SVG, CSS-muoto, katkoviiva, gradientti). Käyttöliittymä ei kuulu tähän: painikkeet, tekstit, palautekenttä ja dialogin kehys ovat komponentteja (34_).
- Jokainen koodi-rivi korjataan ennen kyseisen luukun avautumista joko olemassa olevalla kuvalla tai rajauksella valmiista kuvituksesta. Jos kuvaa ei ole, kirjoita kuvatilaus koordinaattorille. **Älä piirrä tilalle mitään.**
- Jo tiedossa olevat: luukku 7 paperi on CSS:ää (`.paperi`) → `door_07_paperi.png` (P46, kalenterikansio, tee ennen 7.12.); luukku 8 kiila on SVG:tä → `door_08_pala.png` (P46, ennen 8.12.); luukku 15 `kiilakuva()` on SVG:tä → käytä samaa `door_08_pala.png`:tä (ennen 15.12.); luukkujen 14 ja 21 katkoviivapaikat (`.aikajana__paikka`, `.hyllyt__paikka`) kirjataan raporttiin, koordinaattori päättää niistä Markon kanssa.
- **Luvalla koodia (Marko tai P46):** luukun 8 leikkausviiva ja kahva; luukun 7 päivien teksti paperin viivoilla. **Lisätty P50:n kohdassa 2 (Marko 3.12.2026): luukun 4 palojen sauma ja nostovarjo.** Kumpikaan ei piirrä viivaa: sauma on kavennus, josta paljas pohja näkyy, ja varjot seuraavat kuvan omaa läpinäkyvyyttä (`drop-shadow`). Muulle koodigrafiikalle ei ole lupaa.

*C. Sääntö jatkossa:* jos tehtävään tarvitaan kuva, jota ei ole, tehtävä tehdään valmiiksi ilman sitä osaa ja kuvatilaus menee koordinaattorille. Koodilla piirrettyä väliaikaisratkaisua ei julkaista luukkuun. Tyylisääntöihin (32_, kohta 7b) lisätty sama.

**P48. Luukku 5 «kymppi»: kymmenen tyhjää paikkaa ryhmiteltynä täytteiden määrän mukaan (Marko 3.12. klo 19.08). Tee ennen 5.12. klo 00.**

Ongelma: lapsi ei näe, montako tapaa on, joten tehtävän loppu jää hämäräksi eikä mikään kannusta keksimään vielä yhtä. Samaa yhdistelmää voi myös tehdä kahdesti, ja se lisätään listaan uudelleen (vika). Täytteiden arvot ovat 1–10, kutakin kerran, joten kymmenen voi muodostaa tasan kymmenellä tavalla (`EHDOTUKSET` tehtavat.js:ssä).

1. **Kymmenen paikkaa neljässä rivissä** pohjan alla (nykyisen `.kympit`-listan tilalla). Rivi = täytteiden määrä: 1 täyte (1 paikka), 2 täytettä (4 paikkaa), 3 täytettä (4 paikkaa), 4 täytettä (1 paikka). Ei rivien otsikoita eikä numeroita: rakenne puhuu itse.
2. **Tyhjä paikka on kuva** `kuvat/pizzapohja-tyhja.webp` pienenä (P47 / tyylisääntö 7b: ei katkoviivaa, ei piirrettyä ympyrää). Täytetty paikka on nykyinen `valmisPizza()` laskuineen («3 + 7 = 10»), symbolikieli säilyy.
3. **Löytynyt yhdistelmä menee oman rivinsä ensimmäiseen vapaaseen paikkaan** löytöjärjestyksessä (ei ennalta määrättyä paikkaa per yhdistelmä, se paljastaisi vastaukset). Lyhyt ilmestymisanimaatio, `prefers-reduced-motion` huomioiden.
4. **Sama yhdistelmä uudelleen:** palaute «Tämä pizza on jo tehty.», valmis pizza välähtää rivissään, valinta tyhjenee, listaan ei lisätä mitään. Poista myös tallennetuista (`lueKympit`) mahdolliset tuplat latauksessa.
5. **Valmis-nappi** toimii kuten nyt ensimmäisen kympin jälkeen. Avoimuus säilyy: lapsi saa lopettaa milloin haluaa.
6. **Poksin lisäys** (Valmis-nappi, kun paikkoja on vapaana): Poksin yhdistelmä menee oikean rivinsä vapaaseen paikkaan, jotta lapsi näkee mihin se kuului. Repliikki ja oliivikysymys kuten nyt.
7. **Kaikki kymmenen löytyy:** juhlahetki heti kymmenennen jälkeen, palaute «Kymmenen tapaa tehdä kymmenen!» (iloinen), ja tehtävä päättyy itsestään 1,5 s päästä. Poksi ei lisää mitään; hänen repliikkinsä on «– Sinä keksit kaikki kymmenen! Minulle ei jäänyt yhtään.» Oliivikysymystä ei esitetä (oliivi on väistämättä käytetty). Kuittaus «Kaikki kymmenen kymppiä löytyi.»
8. Uudet tekstit tehtavat.json:iin luukun 5 alle (esim. `tuplaPalaute`, `kaikkiPalaute`, `poksiKaikki`, `kuittausKaikki`) ja vastaavasti tehtavat-en.json:iin. Koordinaattori päivittää lukukäsikirjoituksen 📱-laatikon.

**P49. Uudet äänet ja tekstit luukuille 3–5 (koordinaattori 3.12. klo 20). Codelle: aja `tyokalut/tarina.py` ja `rakenna.py` ennen 4.12. klo 00, jotta tekstitila vastaa ääntä.**
- Äänet vaihdettu repoon (julkinen/ ja docs/): `luukku-03-b`, `luukku-04-a`, `luukku-04-b` (uusinnat, luukun 4 b-osan tasopudotus korjattu) ja uudet `luukku-05-a`, `luukku-05-b`, `luukku-05-koukku`. Jaot ja otot: kalenterikansion `aanet/00_Aanitysohje_ja_jaot.md`.
- `sisalto/tarina/kasikirjoitus.md` päivitetty lukukäsikirjoituksen mukaiseksi: luukku 3 hiljainen kohta (neljä uutta riviä), luukku 4 (pizzapalat-lause, Poksin laskurepliikki, "Hah! Minä olen kuningas!"), luukku 5 koko teksti ja koukku Markon äänittämässä muodossa. Koodi ei muuttunut.

**P50. Luukku 4: valittu pala nousee ilman neliötä, palojen saumat näkyvät pizzassa (Marko 3.12. klo 21.49, kuvakaappaus puhelimesta). Tee ennen 4.12. klo 00.**
1. **Neliö pois valitun palan alta.** `.pala--valittu` saa nyt `background:#fff4e2` ja `box-shadow`, jotka piirtävät napin muotoisen kerman neliön. Poista molemmat. Valittu pala **nousee pöydästä**: `transform: translateY(-8px) scale(1.18)` ja varjo palan omasta muodosta `filter: drop-shadow(0 10px 8px rgba(60,30,5,.35))` (sama tapa kuin `.pala-haamu`ssa). Siirtymä ~150 ms. `prefers-reduced-motion`: ei siirtoa eikä skaalausta, pelkkä varjo. Fokusrengas (`:focus-visible`) jää näppäimistölle.
2. **Palojen saumat näkyvät valmiissa pizzassa,** jotta lapsi näkee, mistä paloista pizza on koottu. Kaksi keinoa yhdessä, molemmat kuvan omaa muotoa seuraavia tehosteita (ei piirrettyjä viivoja):
   - jokainen pohjalla oleva pala hiukan sisäänpäin (esim. kiilan kärki 1,5 % keskeltä ulos tai pala `scale(.98)` oman keskikohtansa suhteen), jolloin palojen väliin jää ohut rako, josta raaka pohja näkyy;
   - kapea tumma reuna palan alfan mukaan: `filter: drop-shadow(0 0 .6px rgba(90,45,10,.85)) drop-shadow(0 0 .6px rgba(90,45,10,.85))`.
   Sama reuna palariviin ja haamuun, jotta pala näyttää samalta kaikkialla. **Tämä on Markon erillinen lupa P47:n mukaiseen tehosteeseen** (lisää P47:n lupalistaan: luukun 4 palojen sauma ja nostovarjo).
3. Valmiiksi täyttyneen pizzan hehku säilyy.

**P51. Varanappi «Ohita tehtävä» kultareunaisena nappina kaikissa tehtävissä (Marko 3.12. klo 21.59). Korvaa P41.3:n tekstilinkin. Saa tehdä heti.**
- `kalenteri.js` (`vuoroValmis`-polun nappi, nyt «Näytä, miten tarina jatkuu», `nappi nappi--kevyt`): teksti **«Ohita tehtävä»**, tyyli tyylisääntöjen toissijainen nappi (kultareunainen pilleri, läpinäkyvä tausta, kultainen teksti, sama korkeus kuin päänappi). Ei nuolta eikä kuvaketta. Sijainti tehtävän alla kuten nyt, selvä väli tehtävään.
- Toiminta ennallaan (kuittausApu, laskuri `apu-NN`). Päivitä myös vartija (`kalenteri.js` rivi ~2049 etsii vanhaa tekstiä) ja tehtävien ohjetekstit, joissa vanha nimi mainitaan.
- **Varmistusikkuna tulossa, ei vielä:** koordinaattori ehdottaa Markolle, että napin jälkeen tulee brändin mukainen varmistus, jossa Poksi kysyy. Odottaa Markon vahvistusta ja Poksin kuvaa; ohje tulee omana kohtanaan.

**P52. «Ohita tehtävä» kysyy varmistuksen Poksin suulla (Marko 3.12. klo 22.01). Tee P51:n jälkeen, viimeistään ennen 5.12. klo 00.**
- **Kuva on repossa:** `kuvat/poksi-kysyy.webp` (julkinen ja docs, läpinäkyvä, rajattu, noin 400 × 480). Poksi koko vartalona, pää kallellaan, ystävällisen utelias ilme. Alkuperäinen kalenterikansion `kuvitukset/poksi_kysyy.png` (1254², ChatGPT). Ei piirretä mitään koodilla (P47).
- **Kun lapsi painaa «Ohita tehtävä»,** tehtävän päälle avautuu kortti (kalenterin kermanvärinen kortti kultareunuksella, kuten muut korttien komponentit, 34_). Poksin kuva kortin yläreunassa noin 120–140 px korkeana, saa nousta hiukan kortin reunan yli.
- **Teksti** (Poksi puhuu): «– Hypätäänkö tämä yli? Tarina jatkuu silti.»
- **Napit:** päänappi (kultainen pilleri) **«Kokeilen vielä»** sulkee kortin ja palauttaa tehtävään, jossa kaikki lapsen tekemä on ennallaan. Toissijainen nappi (kultareunainen) **«Ohita tehtävä»** tekee saman kuin P51:n nappi nyt (kuittausApu, laskuri `apu-NN`). Päänappi ensimmäisenä ja oletusfokuksessa, Esc ja taustan napautus = «Kokeilen vielä».
- Ei varoitusvärejä, ei punaista, ei huutomerkkejä. Ääni ei soi. `prefers-reduced-motion`: kortti ilman liukua.
- Laskuri: kirjaa erikseen, kuinka moni avasi kortin ja palasi tehtävään (`ohitus-peruttu-NN`), jotta nähdään, pysäyttääkö varmistus vahinkopainalluksia.

- **Hahmojen tuntomerkit kuvissa (Marko 3.12. klo 22.09–22.11, korjattu samana iltana):** **Poksi** = pystysuora suljettu pahvilaatikko, kaikki kulmat suorat, vaaleanpunainen sydän edessä, keltaiset kädet ja jalat, punaiset hanskat, **punaiset lenkkarit** valkoisin pohjin. **Loota** = pizzapalamerkki, siniset hanskat (luukut 2–3; Pizza Loven virallinen laatikkohahmo). **Kansi** = salapoliisi: ruskearuudullinen metsästäjänhattu, punainen kaulaliina, ei sydäntä (luukku 7). **Pahvi** = ainoa, jolla on painunut kulma ja paikkoja. Korjatut kuvat (vanhat `vanhat_versiot/`issa): door_06 (Poksille jalat ja punaiset kengät, putkessa Kansi hatulla ilman sydäntä), door_10 (paperinpala pois Basson leuasta), door_11 (Lootan ja Poksin sekoitus → Poksi), door_12 (toinen Poksi → Kansi kiipeämässä), door_13 ja door_14 (Poksin painunut kulma suoraksi). Webp:t päivitetty julkinen/ ja docs/. Varmistusikkunan `poksi-kysyy.webp` piirretty uudelleen samaan tyyliin (v1 oli eri tyyliä: kansi auki, nenä, siniset kengät). Värityskuvat 6 ja 10–14 tehty vanhoista kuvista; päivitetään erikseen.

**P53. Luukku 7: siivouslista revitty vaakasuunnassa, puolikkaat päällekkäin (Marko 3.12. klo 22.42: «looginen ja selkeä»). Tee ennen 7.12. klo 00.**
Ongelma: tehtävän paperi (keltainen, 5 viivaa, oikea reuna revitty, toinen puolikas sama kuva peilattuna rinnalle) ei ollut sama lappu kuin jaksokuvassa (vaalea) eikä jälkeen-kuvassa (7 riviä luutineen, pystyrepeämä). Tarinan logiikka vaatii vaakarepeämän: taskun puolikkaassa maanantai–keskiviikko, lautasen alla torstai–sunnuntai.
- **Uudet kuvat repossa** (julkinen ja docs): `kuvat/luukku-07-paperi-yla.webp` (700 × 451, läpinäkyvä, 3 riviä, alareuna revitty) ja `kuvat/luukku-07-paperi-ala.webp` (700 × 556, 4 riviä, yläreuna revitty). Leikattu samasta kuvasta (`kuvitukset/door_07_lista_kaksi_palaa.png`), joten repeämät sopivat täsmälleen yhteen. Molemmissa luuta jokaisen rivin vasemmassa reunassa. `luukku-07-jalkeen.webp` korvattu: koottu lista pöydällä, 7 riviä, vaakarepeämä 3. ja 4. rivin välissä.
- **Tekstit koodilla riveille** (Markon lupa P47): päivän nimi alkaen noin 40 %:sta palan leveydestä (luudan oikealle puolelle), pystykeskitettynä riviin. Rivien keskikohdat palan korkeudesta mitattuna: ylä 0,17 · 0,48 · 0,80; ala 0,14 · 0,39 · 0,61 · 0,85 (siniset viivat ylä 0,34 · 0,63, ala 0,28 · 0,50 · 0,73). Tarkista silmällä.
- **Ennen löytöä** näkyy vain yläpala (maanantai, tiistai, keskiviikko). **Löydön jälkeen** alapala liukuu yläpalan alle niin, että repeämät kohtaavat (palat samassa x-kohdassa, rako 0–4 px) ja torstai–sunnuntai ilmestyvät sen riveille. Ei peilausta, ei rinnakkain asettelua.
- Vanha `luukku-07-paperi.webp`/`door_07_paperi.png` jää käyttämättä (ei poisteta). Tehtävän tekstit ja valinnat 1–7 ennallaan.

**P54. Coden P47-rajatapaukset luukut 9 ja 16 (koordinaattori katsoi livenä 3.12. klo 23, Markon puolesta).**
- **Luukku 9 «hylly» jää kehykseksi.** Kermanvärinen pyöristetty alusta on samanlainen tehtäväpaneeli kuin muissa luukuissa (esim. luukun 4 palarivi). Se ei esitä esinettä, ja sienet ja pizzapohjat ovat kuvia. Ei kuvatilausta.
- **Luukku 16 «reseptin aukko» korjataan ennen 16.12.** Nyt reseptin paikalla on iso harmaanbeige suorakulmio ohuin vaalein viivoin: se näyttää koodilla piirretyltä laatikolta eikä reseptiltä, ja palat ovat sen alla lähes näkymättömiä. Korjaus ilman uutta piirrosta: aukon pohjaksi **itse reseptikuva himmeänä** (sama kuva, josta palat on leikattu, `opacity` noin .18–.25 ja harmaasävy), jolloin lapsi näkee reseptin ääriviivat ja palojen paikat. Paikalleen osunut pala näkyy täysin värein. Paloille sama nostovarjo kuin P50:ssä luukussa 4. Jos reseptikuvaa ei vielä ole, kirjaa kuvatilaus koordinaattorille (P47 C), älä jätä harmaata laatikkoa.

**P55. Oranssi päivämäärälappu pois, tilalle «Luukku N: Nimi» (Marko 4.12. klo 0.14).**
- Luukun yläosassa (tarina-arkki) nykyinen oranssi pylpyrä «4. joulukuuta» poistetaan. Tilalle otsikon yläpuolelle pieni kultainen rivi **«Luukku 4»** ja sen alle luukun nimi kuten nyt, tai yksi otsikkorivi **«Luukku 4: Pizzamiljonääri»**. Valitse se, joka on puhelimella siistimpi; kaksoispiste erottimena, ei ajatusviivaa. Ei uutta väriä: kulta (`--kulta`/otsikoiden #f6c862), ei taustalaatikkoa.
- Ääni- ja tekstinapit pysyvät samalla rivillä oikealla.
- Sama muoto kaikkialla, missä päivämäärälappu tai «N. joulukuuta» näkyy luukun tunnisteena (luukun avausnäkymä, Lue tarina -tila, värityskuvasivun luukkulista). Päivämäärä saa jäädä aria-labeliin ja kalenterin luukkulistaan, jossa se kertoo milloin luukku aukeaa.
- Tyylisäännöt (32_, kohta 1) päivitetty: oranssia ei enää käytetä päivämäärälappuun.
- Värityskuvien alarivi vaihdettu samaan muotoon («Luukku 1: Viimeinen valo»), koordinaattori 4.12.: kaikki 24 `julkinen/` ja `docs/joulu/varityskuvat/` (iso, esikatselu, pdf) sekä kalenterikansion PDF:t; vanhat `_tyotiedostot/varityskuvat/vanhat_risuaita/`. Luukkujen 6 ja 10–14 viivapiirrokset ovat vielä vanhoista jaksokuvista (Poksin jalat, Kansi); päivitetään ennen kunkin luukun avautumista.

- **Värityskuvat puhtaaksi mustavalkoiseksi (Marko 4.12. klo 0.21: tuloste suttuinen, erityisesti viirin «Every Pizza Counts»).** Syy: tulostuskuva `iso-NN.webp` oli häviöllinen webp (laatu 80), joka sotkee ohuet viivat ja pienen tekstin, ja harmaat reunapikselit harmaantuivat tulostimessa. Korjaus (koordinaattori): kaikki 24 arkkia kynnystetty puhtaaksi mustaksi ja valkoiseksi; `iso-NN.webp` nyt **häviötön** ja täysi 300 dpi (2480 × 3508, noin 60–80 kt, pienempi kuin ennen); PDF:t 1-bittisiä. Esikatselut ennallaan (ruutu). Codelle: ei muutoksia koodiin, jos tulostus käyttää `iso-NN.webp`:tä leveyden mukaan skaalattuna; tarkista, ettei koodi oleta 2000 px leveyttä. `varityskuva.py` tekee jatkossa saman kynnystyksen.

**P56. Luukun 11 nimi on «Kaikkea ei voi punnita» (Marko 4.12. klo 0.22).** Korvaa «Mittaustulos: nolla» (josta olisi tullut «Luukku 11: Mittaustulos: nolla»). Nimi viittaa Basson repliikkiin «Sinulla on hyvä vaaka, mutta yrität punnita sillä väärää asiaa» ja PIZZ-0:n ilonmittaukseen. Päivitetty: `kasikirjoitus.md` (+ kalenterikansion 01_Kasikirjoitus_v2.md), värityskuva 11 (julkinen ja docs), lukukäsikirjoitus oli jo oikein. **Codelle:** aja `tarina.py` ja `rakenna.py`, jotta `tarina.js`:n otsikko vaihtuu; tarkista myös `tehtavat-en.json`/englanninkielinen otsikko, jos sellainen on.

**P57. Lisätehtävä näkyväksi kortiksi, ja holvin avautuminen jää näkyviin (Marko 4.12. klo 0.37–0.39, puhelin). Luukku 4 heti, muut ennen omaa päiväänsä.**
Marko ei huomannut lisätehtävää: kermanvärinen pilleri «Lisätehtävä: Avaa pizzaholvi» hukkuu, silmä hyppää värityskuvaan, eikä napista näe, mitä siinä tehdään.
1. **Lisätehtäväkortti napin tilalle** (sama komponentti kaikkiin lisätehtäviin): kerma kortti kultareunuksella (kuten 34_:n kortit). Vasemmalla pieni kuva (noin 72–96 px), oikealla kertojan houkuttelulause ja sen alla **päänappi** (kultainen pilleri). Lisätehtävä on luukun loppuosan ainoa uusi asia, joten sen nappi on päänappi; «Tulosta» ja «Sulje luukku» ovat kortin alla nykyisessä tyylissään. Järjestys: kuittaus → lisätehtäväkortti → värityskuva → Tulosta / Sulje luukku.
   - **Luukku 4:** kuva `kuvat/luukku-04-nuppi.webp`. Lause «Pizzamiljonääri unohti holvin koodin. Osaatko sinä avata sen?» Nappi «Avaa holvi».
   - **Luukku 1:** kuva jokin `kuvat/kivi-NN-palava.webp` (tai kolme pientä kiveä rinnakkain). Lause «Tehtaaseen on piiloutunut kymmenen valokiveä. Löydätkö ne kaikki?» Nappi «Etsi valokivet».
   - **Luukku 24 (reki) ja muut tulevat lisätehtävät:** kuva rajauksena luukun omasta kuvituksesta (7b), lause ja nappi koordinaattorilta, kun luukku lukitaan.
   - Kevyt kimallus kortin reunaan noin 2 s kortin ilmestymisen jälkeen (sama tyyli kuin päivän luukun kimallus), `prefers-reduced-motion`: ei animaatiota. Ei ääntä.
   - Tekstit `tehtavat.json`:iin lisätehtävän kenttiin (`korttiKuva`, `korttiLause`, `korttiNappi`) ja vastaavat englanniksi.
2. **Holvin avautuminen ei saa kadota ajastimella.** Nyt `TEHTAVAT.lukko` → `avaa()` kutsuu `setTimeout(valmis, 2200)`, ja avattu holvi (`luukku-04-auki.webp`) ja repliikit katoavat 2,2 s:ssa. Sama sääntö kuin jälkeen-kuvassa (E5): **ei ajastinta.** Avattu holvi ja pizzamiljonäärin ja Basson repliikit jäävät näkyviin, ja niiden alle tulee päänappi «Jatka»; vasta siitä kuittaus «Avasit pizzaholvin.». Tarkista sama kaikista tehtävistä, joissa lopputulos näytetään ja sitten jatketaan ajastimella (esim. luukun 18 säkki): lopputulos jää, kunnes lapsi jatkaa.

**P58. Maksettu Instagram-mainos kalenterille (Marko 4.12.: «Joo, tee tämä.»).**
- **Uusi mainospostaus, ei vanhan postauksen nostoa.** Karuselli, kolme kuvaa, kaikki 1080 × 1350 (4:5), kalenterikansion `some_postaukset/mainos_instagram/`: `mainos-1_kalenteri.jpg` (yleisjulkaisun kansikuva), `mainos-2_luukku-01.jpg` (luukku 1, koska uusi kuuntelija aloittaa siitä), `mainos-3_varitys-01.jpg` (luukun 1 värityskuva).
- **Matikkataikaa vain tekijän taustana:** «Matikkataikaa-kuunnelman käsikirjoittajalta uusi joulukalenteri». Ei Ylen logoja, eikä kalenteria kutsuta Matikkataikaan uudeksi kuunnelmaksi.
- Mainosteksti ja asetukset (vanhemmat ja opettajat Suomessa, noin viikko, painike Lue lisää → pizzalove.fi/joulu) ovat somedokumentissa kohdassa «Maksettu mainos · Instagram».
- Samalla `luukku-01_some.jpg` tehtiin uudelleen muotoon «Luukku 1: Viimeinen valo» (P55); vanha `some_postaukset/vanhat_versiot/`. Uusi `varitys-01_some.jpg`.

**P59. Luukun 5 äänien katkenneet sanat ja luukun 6 jälkeen-kuva (Marko 4.12. klo 12.40).**
- **Ääni:** `luukku-05-b` (kalan «…täysi kymppi») ja `luukku-05-koukku` («Avaa huominen luukku») katkesivat kesken sanan. Syy: pilkkoja (`leikkaa.py`) luuli pp- ja kk-äänteen sulkeumaa tauoksi. Korjaus: loppukohdaksi kelpaa vain yli 0,3 s tauko. Molemmat tehty uudelleen (julkinen, docs, kalenterikansio); vanhat `vanhat_versiot/`. Luukkujen 3–5 muut osat tarkistettu, eivät muuttuneet.
- **Kuva:** `luukku-06-jalkeen.webp` uusittu. Poksi nyt suljettu pystylaatikko (ei avointa kantta eikä pizzaa sisällä), punaiset lenkkarit valkoisin pohjin. Pizzapohjalle pudonnut Kansi tunnistettavaksi: ruudullinen metsästäjänhattu, viitta, punainen kaulaliina, ei sydäntä, kaksi kättä. Basson pinkit kengät ennallaan. Vanha `vanhat_versiot/door_06_jalkeen_poksi_kansi_auki_29-11.png`.
- **Kannen kengät = pinkit lenkkarit valkoisin pohjin** (kuten luukussa 7). Luukun 6 ensimmäisessä kuvassa putkessa näkyvällä Kannella on siniset; pieni, korjataan seuraavan kuvakorjauksen yhteydessä. Siniset lenkkarit jäävät Lootalle.
- **Luukun 7 kuva korjattu samana päivänä:** Kannelta poistettu vaaleanpunainen sydän (tuntomerkki «ei sydäntä»), muu kuva ennallaan. `luukku-07.webp` julkinen ja docs, `some_postaukset/luukku-07_some.jpg` tehty uudelleen muotoon «Luukku 7: Epäilty numero kaksi». Vanhat `vanhat_versiot/`.

- **Värityskuva 6 tehty uudesta jaksokuvasta** (koordinaattori 4.12.): Poksi suljettuna laatikkona, Kansi putkessa hatulla ilman sydäntä, Basson paidassa < = >. `iso-06.webp`, `esikatselu-06.webp`, `luukku-06.pdf` julkinen ja docs; `_tyotiedostot/varityskuvat/`; `some_postaukset/varitys-06_some.jpg`. Vanhat `vanhat_versiot/varitys_06_vanha/`. Somekuvat `luukku-06_some.jpg` ja `luukku-07_some.jpg` tehty uusista kuvista; `tee_somekuva.sh` pitää nimen yhdellä rivillä 64 pt asti ja kahdella rivillä enintään 76 pt, ettei teksti peitä hahmoja.

**P60. Luukku ruuduiksi, joita pyyhkäistään kuin karusellijulkaisua (Marko 4.12. klo 12.57). Code rakentaa esikatseluun, Marko hyväksyy puhelimella ennen julkaisua.**
Toive: luukun osat ovat kuin välilehtiä tai karusellin kuvia, joiden välillä voi pyyhkäistä myös takaisin edelliseen vaiheeseen; värityskuvalle tulee luonteva paikka; jokainen kuva ja tehtävä mahtuu yhteen ruutuun, koska nyt osa tehtävistä ei mahdu vieritettävään luukkunäkymään.
1. **Ruudut ja järjestys.** Luukku on vaakasuuntainen ruutusarja, yksi ruutu kerrallaan koko näkymän korkeudella (`100dvh`, safe-area huomioiden), ei sivun vieritystä:
   1. **Alku:** päivän kuva, «Luukku N: Nimi» (P55), ääni- ja tekstinapit, tarinan osa a.
   2. **Tehtävä** (P51 Ohita-nappi ja P52 Poksin varmistus ennallaan).
   3. **Jälkeen:** jälkeen-kuva ja tarinan osa b (luukussa 2 myös c ja täytteet samaan tapaan omina ruutuinaan, jos eivät mahdu).
   4. **Lisätehtävä** vain niissä luukuissa, joissa sellainen on (P57-kortti on tämän ruudun aloitus).
   5. **Koukku:** koukkukysymykset ja «Avaa huominen luukku.»
   6. **Värityskuva:** esikatselu ja Tulosta-nappi. Sulje luukku -nappi tässä viimeisessä ruudussa.
2. **Navigointi.** Pyyhkäisy vasemmalle ja oikealle; alareunassa pisterivi (yksi piste per ruutu, nykyinen korostettu, pisteet ovat napteja); tabletilla ja tietokoneella lisäksi nuolinapit ruudun reunoilla ja näppäimistön nuolet. **Taaksepäin pääsee aina.** Eteenpäin tehtäväruudusta pääsee vasta, kun tehtävä on tehty tai ohitettu; siihen asti seuraavat pisteet ovat himmeinä. Jo kerran läpikäydyssä luukussa kaikki ruudut ovat vapaita.
3. **Kaikki mahtuu yhteen ruutuun 360 × 640 -puhelimeen asti.** Kuvat skaalautuvat jäljelle jäävään tilaan (`object-fit: contain`), tehtävien osat mitoitetaan ruudun korkeuden eikä leveyden mukaan. Tarinateksti näkyy tekstitilassa omassa paneelissaan, joka vierittyy sisältä; kuva ja napit pysyvät paikallaan. Tarkista erikseen luukut 4 (palat ja alustat), 5 (paikat), 7 (paperin palat) ja 9.
4. **Pyyhkäisy ei saa sekoittua tehtävän vetoihin** (luukun 4 palat, 7:n paperi ym.): tehtäväruudussa ruutu vaihtuu vain pisteistä, nuolista tai ruudun reunasta aloitetusta pyyhkäisystä.
5. **Ääni.** Ruudun äänitiedosto (a, b, koukku) alkaa, kun ruutu tulee näkyviin ja ääni on päällä, ja pysähtyy, kun ruudusta siirrytään pois. Takaisin palatessa ääni ei ala itsestään; ruudussa on toistonappi.
6. **Muisti.** Kesken jäänyt luukku avautuu ruutuun, johon lapsi jäi (localStorage try/catchilla); valmis luukku avautuu ruudusta 1.
7. **Saavutettavuus.** `prefers-reduced-motion`: ei liukuanimaatiota, ruutu vaihtuu suoraan. Ruuduilla `aria-roledescription="vaihe"`, pisteillä `aria-label` «Vaihe 3/6».
8. **Ei uutta kuvitusta (P47).** Pisteet ja nuolet ovat käyttöliittymän ohjaimia kalenterin nykyisillä väreillä (kulta, kerma), eivät piirroksia. Sisältö ja tekstit ennallaan; tämä on rakennemuutos.
9. **Julkaisu.** Kaikki luukut 1–24 samaan malliin. Code rakentaa esikatseluun; Marko testaa puhelimella ja tabletilla, ja vasta hyväksynnän jälkeen julkaistaan. Nykyinen näkymä pysyy käytössä siihen asti.

**P61. Luukkujen numerot isommiksi ja koetun luukun numero selkeäksi (Marko 4.12. klo 12.59). Code, heti; ei odota P60:tä.**
Marko: numeroita on välillä tosi vaikea löytää, ja keltaisen (koetun) luukun musta numero mustalla varjolla tai hehkulla on epäselvä. Nyt `kalenteri.css`: `.luukku` 10 px, `.luukku__nro` opacity .72 ja musta text-shadow, joka periytyy myös koetulle luukulle (#4a2c06 mustalla varjolla). Luukun koko `--luukku` on 30–46 px.
1. **Numeron koko seuraa luukun kokoa:** `.luukku{font-size:max(13px, calc(var(--luukku) * .44))}` (noin 13–20 px). Ei numerolaattaa eikä taustalaatikkoa; luukku on edelleen pieni valo kuvassa (P16), vain numero kasvaa.
2. **Tavallinen ja tämän päivän luukku:** valkoinen numero täydellä peittävyydellä (`opacity:1`), varjo ennallaan, jotta se erottuu kuvasta.
3. **Tuleva (lukossa):** sama koko kuin muilla (poista `font-size:9px`), `opacity:.45`, jotta numeron löytää mutta se ei vedä katsetta.
4. **Koettu (keltainen):** numero tumman ruskea `#3a2204` **ilman varjoa ja hehkua** (`text-shadow:none`); keltainen ympyrä niin iso, että numero on kokonaan sen päällä (`.luukku--koettu::before{inset:12%}`), ja ympyrän oma hehku saa jäädä.
5. Tarkista puhelimella (360 px) ja tabletilla, että kaksinumeroiset luvut (10–24) mahtuvat ympyrään ja että vierekkäiset luukut eivät mene päällekkäin. Jos menevät, pienennä kerrointa .44 → .40, älä tee numeroa pienemmäksi kuin 13 px.

**P62. Luukun 6 tehtävä uusiksi: lapsi siirtää tomaatit itse läpinäkyvistä säiliöistä (Marko 4.12. klo 13.04–13.06). Code ennen 6.12.**
Marko: nykyinen tehtävä ei innosta, ja lasku kuullaan vain kerran keskellä meininkiä, joten sitä ei muista. «Säiliö meni kiinni» ei ole tarinassa, ja «Katso uudelleen» sekä vanha tekstilinkki näyttävät pahalta. Uusi idea: lapsi tekee laskun ruudulla, ja kalenterin kuvitus on tehtävässä mukana.
1. **Kuvat (koordinaattori, valmiina repossa):** `kuvat/luukku-06-imurit.webp` (1200 × 800): kolme apinaa vierekkäin, kukin oman imurisäiliönsä takana, säiliöissä iso lasi-ikkuna, kaikki säiliöt tyhjiä. Vasemmalla **punainen = ensimmäinen apina**, keskellä **keltainen = toinen**, oikealla **sininen = kolmas**. `kuvat/tomaatti.webp` (läpinäkyvä tausta). Lasin sisäalueet kuvan mitoista: punainen x 0,040–0,313, keltainen x 0,368–0,637, sininen x 0,692–0,961, kaikilla y 0,555–0,860 (tarkista silmällä). Mitään muuta ei piirretä (P47).
2. **Alku:** punaisen säiliön pohjalla 8 tomaattia kahdessa neljän rivissä (4 + 4 auttaa laskemaan). Keltainen ja sininen tyhjiä.
3. **Vaihe 1.** Ohje: «Toinen apina imee kolme tomaattia. Siirrä ne keltaiseen säiliöön.» Lapsi vetää tomaatin tai napauttaa sitä, jolloin se liukuu keltaiseen säiliöön. Kolmen jälkeen keltainen ei ota enempää: seuraava liukuu takaisin ja ohje sanoo «Toinen apina imi vain kolme.»
4. **Vaihe 2.** Ohje: «Kolmas apina imee kaksi tomaattia. Siirrä ne siniseen säiliöön.» Sama logiikka, kaksi tomaattia.
5. **Vaihe 3.** Ohje: «Ensimmäinen apina vilkaisee säiliöönsä. Montako tomaattia sinne jäi?» Valinnat 0–8 kuten ennen, kuittaus ennallaan («Vastasit N.»). Tomaatit näkyvät, joten lapsi voi laskea ne.
6. **Pois:** imurianimaatio, harmaa «kiinni mennyt säiliö», teksti «Säiliö meni kiinni. Mitä sinne jäi?» (ei tarinassa) ja «Katso uudelleen». Ohita tehtävä -nappi (P51, P52) jää.
7. **Miksi riita ei jatku loputtomiin:** vaiheen 3 «vilkaisee säiliöönsä» on hetki, jolloin ensimmäinen apina huomaa menetyksen. Tarina jatkuu siitä suoraan: «KOLME?!», imuri täysille ja hätäjarru pysäyttää koko putkiston. Tarinan tekstiä ei tarvitse muuttaa (ehdotus «Ensimmäinen apina imi kahdeksan tomaattia omaan säiliöönsä» sopii tähän).
8. **Ääni:** Marko äänittää kolme lyhyttä ohjetta luukun 6 kanssa (`tehtava-06-1.m4a`, `-2`, `-3`, tekstit kohdista 3–5). Ohje soi vaiheen alussa, kun ääni on päällä. Kunnes äänet ovat olemassa, tehtävä toimii ilman niitä.
9. Vetäminen ei saa vierittää ruutua (P60 kohta 4). Tarkista 360 px:n puhelimella, että tomaatit ovat riittävän isoja sormelle (vähintään 36 px).

**P63. Luukun 6 kuvat jäiseksi kuten muut luukut (Marko 4.12. klo 13.17–13.18: «Kutosluukun kuvissa ei ole sitä jäätä… ikkunassa näkyy jopa aurinkoinen sää… Tämä on kuitenkin joulukalenteri.»).**
- Luukun 6 kuvat oli tilattu 29.11. ilman jäätä; tarinallista syytä ei ollut. Kaikki kolme tehty uudelleen samalla sommittelulla ja samoilla hahmoilla, valaistus ja vuodenaika kuten luukussa 7: hämärä sinivioletti tehdas, lunta ja jääpuikkoja, ikkunassa tähtikirkas talviyö. Uuni ja violetti savu jäävät lämpimiksi korostuksiksi.
- `luukku-06.webp`, `luukku-06-jalkeen.webp` ja tehtäväkuva `luukku-06-imurit.webp` (P62, lasin sisäalueet samat mitat) julkinen ja docs; lähdekuvat `kuvitukset/`. Samalla Kannen kengät putkessa pinkeiksi (P59). Jälkeen-kuvan ensimmäisessä jäisessä versiossa Kansi oli kahdesti; korjattu ennen käyttöönottoa.
- Somekuvat `luukku-06_some.jpg` ja `varitys-06_some.jpg` tehty uusista kuvista. Värityskuva 6 ei muutu (viivapiirros).
- Vanhat `vanhat_versiot/luukku06_ennen_jaata_4-12/`.
- Alkukuvan putkeen imeytyvä Kansi piirretty uudelleen kahdesti (Marko 13.37 «vartalo ja kädet oudosti kierossa», 14.07 «missä on Kannen tunnistettavat piirteet, kuten takki, ja eikö naaman pitäisi näkyä»): nyt Kansi imeytyy putkeen selkä edellä, kasvot katsojaan päin, ruudullinen viitta ja punainen kaulaliina näkyvät, hattu lentää putken yllä, ei sydäntä, pinkit lenkkarit. **Sääntö:** hahmon kasvot ja tuntomerkit näkyvät aina, myös vauhdikkaissa kohtauksissa.
- **Sääntö jatkoon (32_ tyylisäännöt):** kaikissa luukkujen kuvissa on talvi: lunta tai jäätä ja ikkunoissa talvi tai yö, ei aurinkoista säätä. Tarkista tämä jokaisesta uudesta kuvasta.

**P64. Luukun 7 tehtävä uusiksi: lapsi arvaa, nostaa lautasen, liittää palat ja laskee päivät (Marko 4.12. klo 13.36: «Seiskaluukun tehtäväkin on ei-innostava. Tähän myös kuvitus mukaan.»). Code ennen 7.12. Korvaa P53:n tehtävänkulun; P53:n paperikuvat ja rivitekstit jäävät.**
1. **Kuvat (koordinaattori, valmiina repossa):** `kuvat/luukku-07-laatikko.webp` (1200 × 800): lähikuva Basson puulaatikon kannesta jäisessä tehtaassa, kansi tyhjä. `kuvat/luukku-07-lautanen.webp` (läpinäkyvä tausta): lautanen ja puoliksi syöty pizzapala. Lisäksi olemassa olevat `luukku-07-paperi-yla.webp` ja `luukku-07-paperi-ala.webp` (P53). Mitään muuta ei piirretä (P47).
2. **Vaihe 1, arvaus.** Näkyy yläpala (maanantai, tiistai, keskiviikko). Ohje: «Viikossa on seitsemän päivää. Montako päivää puuttuu?» Valinnat 1–7. Kuittaus: «Arvasit N. Tarkistetaan!» (ei oikein/väärin).
3. **Vaihe 2, etsiminen.** Ruudulle laatikkokuva. Alapala (`paperi-ala`) on laatikon kannella, ja lautanen on sen päällä niin, että paperin revitty kulma pilkistää lautasen alta. Ohje: «Paperin toinen puolikas on jossain Basson lähellä. Etsi se!» Lapsi vetää tai napauttaa lautasta, ja lautanen liukuu sivuun.
4. **Vaihe 3, palat yhteen.** Ohje: «Liitä paperin palat yhteen.» (Marko 14.10: «yläpala» ei ole lapsen sana.) Lapsi vetää alapalaa tai napauttaa sitä, ja palat liittyvät yhteen P53:n tapaan (repeämät kohtaavat).
5. **Vaihe 4, luku ja lukumäärä yhteen** (Marko 14.11 ja 14.16: ei laskuvaihetta, mutta lapsi vastaa luvulla). Kun palat liittyvät, alapalan riveillä näkyvät torstai, perjantai, lauantai ja sunnuntai (P53). Ohje: «Montako päivää puuttui?» Valinnat 1–7. Kuittaus: «Puuttui neljä päivää. Sinä arvasit N.» Alun arvaus on päättelyä, tämä vastaus yhdistää näkyvän joukon lukuun; sama rakenne kuin luukussa 6 (P62).
6. **Pois:** nykyinen koodilla tehty paperilaatikko, «En löydä — näytä mistä etsiä» -tekstilinkki ja yhdistelmäohje «Valitse… ja etsi sitten…». Ohita tehtävä -nappi (P51, P52) jää. Jos lapsi ei löydä lautasta 10 sekunnissa, lautanen heilahtaa kerran (ei nuolia, ei renkaita).
7. **Ääni:** Marko äänittää ohjeet `tehtava-07-1` … `-4` (tekstit kohdista 2–5). Tehtävä toimii ilman niitä, kunnes ne ovat olemassa.
8. Tarkista 360 px:n puhelimella, että laatikkokuva, lautanen ja paperit mahtuvat yhteen ruutuun (P60) ja että vetäminen ei vieritä ruutua.

**P65. Kadonneen asian nimi on «joulupizzan resepti» (Marko 4.12. klo 14.17: «Hukassa on kumminkin nimen omaan joulupizzan resepti, joten kyllä sitä saa lanseerata.»).**
- Tarinassa kadonnut asia on aina **joulupizzan resepti**; lyhyesti **resepti**, kun asiayhteys on selvä. Ei rinnakkaisnimiä (jouluresepti, salainen resepti tms.) uusiin teksteihin.
- Koko nimellä muistutetaan **silloin tällöin, ei joka kerta**: luontevimmin ensimmäisellä maininnalla jaksossa, jossa resepti on juonen keskellä.
- Muutettu (ei vielä äänitetty): luukku 14 «Me tulimme kysymään joulupizzan reseptistä.», luukku 16 «…alkanut riidellä joulupizzan reseptistä.», luukku 18 «Pahvi ojensi kokille joulupizzan reseptin.» `kasikirjoitus.md`, kalenterikansion `01_Kasikirjoitus_v2.md` ja lukukäsikirjoitus (luukku 14; 16 ja 18 eivät vielä siellä).
- Luukun 2 «salaista joulureseptiä» jää: jo äänitetty, ja sana toimii lauseessa kuvauksena.
- Huom.: Marko on muokannut luukkujen 6 ja 7 tekstejä lukukäsikirjoituksessa 4.12.; `kasikirjoitus.md` synkronoidaan niistä äänitysten jälkeen kuten aiemmin.

**P66. Luukun 6 tehtävä: lasku muodostuu lapsen siirroista, lapsi laskee itse (Marko 4.12. klo 22.53 ja 23.36). Täydentää ja osin korvaa P62:n kohdat 3–6. Code ennen 6.12.**
Marko testasi puhelimella: siirtäminen on «putkimaista» (säiliö ottaa automaattisesti vain kolme), tomaatteja ei saa takaisin, ja lopun luvun painaminen jää irralliseksi: mitä numeroa pitää painaa ja miksi.
1. **Lasku rakentuu ruudulle toiminnasta.** Kuvan alla yksi rivi isolla: alussa **8** (tomaatit punaisessa säiliössä). Kun keltainen on hyväksytty, rivi jatkuu **8 − 3**; kun sininen on hyväksytty, **8 − 3 − 2**; lopuksi **8 − 3 − 2 = ▢**. Lapsen valitsema luku tulee laatikkoon: **8 − 3 − 2 = 3**. Rivi on tekstiä (ei kuvitusta), kalenterin fontilla ja tummalla värillä, miinusmerkki aito − ja välit molemmin puolin.
2. **Ei automaattista rajaa.** Lapsi saa siirtää keltaiseen niin monta tomaattia kuin haluaa (veto tai napautus). **Takaisin voi siirtää:** säiliössä olevan tomaatin napautus tai veto palauttaa sen punaiseen säiliöön.
3. **Valmis-nappi** (päänappi, kultainen pilleri) säiliön alla. Jos keltaisessa on 3: rivi jatkuu «− 3» ja ohje vaihtuu vaiheeseen 2. Jos ei: kertoja/teksti lempeästi «Toinen apina imi kolme. Laske vielä.» ja tomaatit jäävät paikoilleen; ei punaista, ei väärin-merkintää. Sininen samoin («Kolmas apina imi kaksi. Laske vielä.»). Hyväksytyn säiliön tomaatit eivät enää liiku.
4. **Vaihe 3.** Ohje ja ääni `tehtava-06-3` («Ensimmäinen apina vilkaisee säiliöönsä. Montako tomaattia sinne jäi?»). Valinnat 0–8; valittu luku ilmestyy laatikkoon. Kuittaus: «Vastasit N.» Laskua ei arvioida oikeaksi tai vääräksi; tarina jatkuu «KOLME?!».
5. **Pois:** kultainen kehys keltaisen säiliön ympärillä (koodilla piirretty korostus; ohje sanoo värin, P47) ja automaattinen kolmen raja.
6. **Asettelu:** tehtäväkuva ei saa ylittää kortin reunoja (`max-width:100%`, sama sisennys kuin kortin tekstillä). Kuva, laskurivi, Valmis-nappi ja Ohita tehtävä mahtuvat 360 × 640 -ruutuun (P60).
7. **Tarinateksti:** puhelimessa näkyi vielä vanha teksti («varastostaan», «Kolmas imi vielä kaksi»). Aja `tarina.py` ja `rakenna.py`: `kasikirjoitus.md` on päivitetty äänitteen mukaiseksi (commit ed03119).
8. Äänet `tehtava-06-1`…`-3` ovat repossa; kohdan 3 «Laske vielä» -lauseille ei ole ääntä, ne näkyvät tekstinä.
- Markon sivuhuomio (23.36): «etsi kuvasta virheet» voisi olla hauska värityksen lomaan, mutta ei ole tavoitteemme. Ei toteuteta.

**P66 tehty (Code 4.12.).** Lasku rakentuu laskuriviin lapsen siirroista, kiintiö ja kultainen kehys poistettu, «Valmis» on lapsen päätös, takaisin saa siirtää napautuksella ja vedolla, valittu luku päätyy laskuriviin. Kohta 7 oli jo kunnossa (`tarina.js` uudempi kuin `ed03119`). 📐 Kohta 6 kumoaa P62 kohta 9:n negatiivisen marginaalin: kuva oli 64 px leveämpi kuin tekstipalsta, ja korjauksen hinta on näkyvä tomaatti 23 px → 18 px (kosketusala pysyy 36 px:ssä, se on `::after` eikä kuvan koko). Vartija: 8 väitettä ja 6 mutaatiota; kaksi vanhaa mutaatiota poistettiin, koska ne vartioivat kiintiötä. Ks. `50_P66_tehty_Codelta.md`.

**P67. Värityskuvien anatomiavirheet korjataan (Marko 4.12. klo 23.36: luukun 3 värityskuvassa apinalla kolme kättä ja laatikolla liikaa jalkoja).**
- **Värityskuva 3:** ensimmäinen korjaus jätti Bassolle irrallisen käden Poksin kannelle ilman käsivartta (Marko 23.45: «Voisit kyllä oikeasti vähän katsoa»). Nyt Bassolla kaksi kokonaista kättä olkapäästä asti (oikea leuassa, vasen polvella), Poksilla kaksi kättä (osoittaa sydäntä, toinen lanteella) ja kaksi jalkaa, Lootalla kaksi kättä suun edessä ja kaksi jalkaa.
- **Tarkistustapa:** kuva katsotaan täysikokoisena hahmo kerrallaan, ja jokaisesta kädestä seurataan käsivarsi olkapäähän asti. Pienestä esikatselusta ei hyväksytä.
- **Värityskuva 7** (koordinaattorin tarkistus samalla): Kannelta sydän pois (P59), Bassolla kaksi jalkaa ja kaksi kenkää (oli yksi).
- `iso`, `esikatselu`, `pdf` julkinen ja docs; `_tyotiedostot/varityskuvat/`; `varitys-03_some.jpg` ja `varitys-07_some.jpg` (somekuva 3 oli vielä vanhassa «#3» -muodossa). Vanhat `vanhat_versiot/varitys_03_vanha_kolme_katta/` ja `…_07_vanha_kansilla_sydan/`.
- **Sääntö jatkoon:** jokainen värityskuva ja jaksokuva tarkistetaan ennen julkaisua: kädet, jalat ja kengät lasketaan jokaiselta hahmolta, ja hahmojen tuntomerkit (Poksi sydän, Kansi ilman sydäntä, Loota pizzapalamerkki, Pahvi paikat) täsmäävät.
- Markon ajatus «etsi kuvasta virheet» -tehtävästä: ei toteuteta (ei tavoitteemme).

**P68. Äänitilassa tarina hyppää iPhonessa tehtävän jälkeen suoraan loppuun (Marko 6.12. klo 11.25 «luukku 6 ei nyt toimi», 11.30 «tehtävän jälkeen tarina ei jatku», 11.38 kuvakaappaus «minulla se hyppää tähän»). KIIREELLINEN: luukku 6 on auki tänään, ja sama vika koskee kaikkia luukkuja. Code heti.**
- **Havainto (Markon iPhone, 4G):** Ääni päällä, Teksti pois. Lapsi vastaa «3», ja ruutu hyppää suoraan loppunäkymään: «Vastasit 3. Katsotaan, mitä apina sanoo.» ja värityskuva. Soitinta ei näy, b-osa (1 min 16 s) ja koukku eivät soi, eikä b-osan tekstiä näy, koska teksti on piilossa. Lapsi ei saa tietää, mitä apina sanoi.
- **Koordinaattorin testi (sisäänrakennettu selain, Chromium, 390 × 844):** sama kulku toimii: b-osa ja koukku soivat loppuun, sitten värityskuva. Tekstitila ja «Ohita tehtävä» toimivat myös. Vika ei siis näy pöytäkoneen selaimessa.
- **Syy (koodista päätelty, ei mitattu iPhonella):** `aani.js` `soita()` luo joka raidalle uuden `new Audio()`. iOS Safari hylkää `play()`:n, jota ei kutsuta suoraan napautuksesta. b-osa käynnistyy ajastimesta (`tehtavat.js` `setTimeout(valmis, 2000)`, ja äänitilassa jälkikuva sulkeutuu itsestään), joten `play()` hylätään → `lopeta(false)` → `valmis()` → jono etenee → koukku hylätään samoin → loppunäkymä. «Puuttuva tiedosto on hiljaisuus» -periaate (P36) tekee estetystä toistosta näkymättömän. Sama koskee jokaista raitaa, joka alkaa ajastimesta tai edellisen raidan päättyessä, kaikissa luukuissa.
1. **Yksi pysyvä Audio-olio koko kalenterille.** `soita()` vaihtaa olion `src`:n ja kutsuu `play()`, eikä luo uutta oliota. Olio avataan ensimmäisellä napautuksella (Aloita, luukun avaus tai Ääni-nappi), jolloin iOS sallii myöhemmät soitot ilman napautusta.
2. **Varaverkko: tarina ei saa koskaan edetä näkymättömästi.** Erota estetty toisto (`play()` hylätty, `NotAllowedError`) puuttuvasta tiedostosta. Estetyssä toistossa jono pysähtyy, luukun teksti tulee näkyviin tämän luukun ajaksi (ei tallenneta asetukseksi), ja soittimeen tulee napautettava «Kuuntele»-nappi, joka soittaa saman raidan. Puuttuva tiedosto ohitetaan kuten ennenkin (P36).
3. **Testaa oikealla iPhonella (Safari) ja Androidilla:** luukku 6 äänitilassa alusta loppuun, äänet päällä. Alkuosa, tehtävän ohjeet, b-osa ja koukku soivat, ja soitin näkyy koko ajan. Toista luukulla 5. Kirjaa raporttiin, millä laitteella mitattiin.
4. Ei koske tekstitilaa: siinä tarina jatkuu jälkikuvan Jatka-napista, ja se toimii.

**P68 tehty (Code 6.12.).** Kohdat 1 ja 2 rakennettu. Yksi pysyvä `Audio`-olio (`luoSoitin()`, kuuntelijat kerran, `src` vaihtuu), avaus ensimmäisestä napautuksesta (`avaa()`, hiljainen raita + pysäytys), ja estetty toisto (`NotAllowedError`) erotettu puuttuvasta tiedostosta: jono pysähtyy, luukun teksti tulee näkyviin **vain tyylisääntönä** (`.arkki--aani-estetty`, `tila.teksti` ei muutu), ja soittimeen tulee «Kuuntele». `katkaise()` nollaa eston, eli esto on luukun mittainen. Diagnoosini oli sama kuin koordinaattorin, itsenäisesti luettuna: `p.catch(… lopeta(false))` luki torjunnan puuttuvaksi tiedostoksi, ja P36 teki siitä hiljaisuuden. Vartija: 3 väitettä ja 3 mutaatiota, esto simuloituna (`play()` sijaistettu torjumaan) **oikeilla tiedostonimillä** — keksityt antaisivat `error`-tapahtuman ja mittaisivat P36:ta. 🔴 **Kohta 3 on Markon:** päätön Chrome ei toteuta iOS:n lupasääntöä, joten se ei voi todistaa että olio **avautuu** iPhonella — vain että varaverkko toimii. Sama mittaus vastaa P69:n viimeiseen kohtaan (kuuluuko ensimmäinen tavu). 📐 Oma virhe: simulaatio läpikävelyn sisällä mutatoi äänimoduulin tilan ja nosti luukun 2 tehtävän 402 px alemmas — mittaus ja mitattava olivat sama olio; simulaatio ajetaan nyt ennen läpikävelyä. Leima `2026120601`. Ks. `51_P68_tehty_Codelta.md`.

**P68:n varaverkko vartioitu + P55:n ja P56:n Code-kohdat kuitattu (Code 6.12.).** «Kuuntele»-nappi oli yhden CSS-sääntöparin varassa (kirjasin sen aukoksi raportissa 51); nyt sitä vartioi 8 väitettä ja 4 mutaatiota, ajettuna läpikävelyn **jälkeen**. 📐 Kolme omaa virhettä, jotka kaikki näyttivät vihreältä ja löytyivät vain mutaatiolla: **(a)** päätön Chrome heittää `play()`sta **synkronisesti** `NotAllowedError`in — eli selain joka tekee niin olisi jäänyt kokonaan ilman varaverkkoa, ja nyt molemmat haarat tunnistavat eston; **(b)** `if (tarinaOsa) { vaite(…) }` ohitti väitteen kokonaan; **(c)** väite oli tosi väärästä syystä, koska `avaaLuukku` nollaa `aaniKaytossa`n ja kysyy äänen lupauksella → teksti näkyi tekstitilan takia eikä varaverkon. Läpikävelyn ajaksi toisto sijaistetaan nyt *puuttuvaksi tiedostoksi* (P36:n hiljaisuus), koska äänitilan asettelu on mitattava tilanteesta jossa ääni toimii. **P55 Codelle: ei, koodi ei oleta leveyttä** — ainoa paikka on `kuvaPolku()`, CSS skaalaa; 📐 mitattu 24 arkista: 2480 × 3508 häviötön, 70–116 kt, keskiarvo **96 kt** eli vähemmän kuin se 250 kt jota `tulostus.js`:n vanha kommentti puolusti (kommentti korjattu mitatuilla luvuilla). **P56 Codelle: englanninkielistä otsikkoa ei ole** — `tehtavat-en.json` sisältää 258 avainta ja vain tehtävätekstejä, otsikot tulevat `kasikirjoitus.md`:stä, eikä englanninkielistä `tarina`a ole. Leima `2026120602`. Ks. `52_P68_varaverkon_vartija_ja_P55_P56_Codelta.md`.

**Äänitilan kattavuus 1 → 2 luukkua (Code 6.12., ei P-kohta).** P68 oli äänitilan vika, ja 📐 mittaus kertoi että äänitilan asettelua mitattiin **tasan yhdestä luukusta kuudesta** (ehto `paiva === 2`; äänitys on luukuilla 1–7). Kokoava väite *«ei mitattu kertaakaan»* oli tosi myös yhden luukun kattavuudella — se vastasi *onko* eikä *montako*. 🔴 Kattavuuden nosto kuuteen maksoi: `joulukoe` oli **vihreä**, mutta kaksi jo olemassa olevaa luukun 6 mutaatiota lakkasi laukeamasta (vedot osuivat siirtyneeseen asetteluun äänikytkimen napautuksen ja 800 ms:n odotuksen jäljiltä) — ne eivät kaatuneet vaan jäivät **ajamatta**. `tila.teksti`n palautus ei auttanut, eikä luukun 6 rajaaminen pois: syy oli luukkujen **3–5** mittaaminen. Mitattu raja on siis **luukut 2 ja 7** (7 aukeaa 7.12.), kattavuudella oma väite ja oma mutaatio, ja koodissa kielto laajentaa ilman `--mutaatiot --vain="luukun 6"` -ajoa. ⚠️ Luukun 6 äänitilan asettelu jää Markon laitemittauksen varaan (P68 kohta 3). Leima `2026120603`. Ks. `53_Aanitilan_kattavuus_Codelta.md`.

**P47:n kuvajono päivätty, `joulukoe` voi olla vihreä (Code 6.12., ei P-kohta).** Osa 1 oli punainen **joka ajolla** kahdeksasta koordinaattorin tilaamasta kuvasta (luukut 14 ×4, 16, 18 ×2, 19), joten «menikö koe läpi» ei ollut vastattavissa valon väristä — ja seuraava aito datavirhe olisi tullut samaan punaiseen lohkoon, jonka lukija on oppinut ohittamaan. Perusluettelo `tyokalut/kuvajono.txt` tekee tuomiosta nelijakoisen: jonossa + luukku ei auki = 🟡 odottaa · ei jonossa = 🔴 uusi · **luukku jo auki** = 🔴 myöhässä · jonorivi jonka kuva on olemassa = 🔴 vanhentunut. Jono saa siis odottaa muttei luukun oman päivän yli (14.12. aamuna punainen, jos luukun 14 kuvat yhä puuttuvat). ⚠️ Koska muutos tekee punaisesta keltaisen, sillä on **oma itsetesti (6 väitettä) joka ajetaan Osa 1:n sisällä** — mutaatiosarja ei ulotu `tyokalut/`iin. Itsetesti korjasi myös oman odotukseni: tyhjä perusluettelo ei vanhene vaan tekee kaikista uusia. **Koko `joulukoe` on nyt OK.** Ks. `54_Kuvajono_paivatty_Codelta.md`.

**Luukku 7: pitkähkö painallus ei tehnyt mitään (Code 6.12., ei P-kohta).** Kävin luukun 7 läpi ennen sen omaa päivää. 📐 Mitattu: `vedettiin`-salpa asetettiin **aina** kun pito (180 ms) ylittyi, myös ilman liikettä — jolloin painallus oli liian pitkä napautukseksi (`click` torjuttiin 400 ms:n salvalla) ja liian lyhyt vedoksi (`matka <= 24`), eli **mitään ei tapahtunut**. Lapsen sormi viipyy helposti 200 ms, ja oire olisi ollut «nappi ei tee mitään» ilman syytä. Korjaus: salpa vain kun veto teki jotain. ⛔ Luukkujen 5–6 samannäköinen rivi on **oikein** eikä sitä yhdenmukaisteta: siellä ohi pudottaminen on lapsen peruutus, ja salvan poisto siirtäisi tomaatin napautuksena — peruuttaminen katoaisi. Luukun 7 esineellä on vain yksi tekeminen. Vartija teki vian näkyväksi vasta kun lapsen ele tehdään oikein: kävely napautti `.click()`illa, joka ohittaa koko vetokoneiston; uusi väite tekee `pointerdown` → 260 ms → 3 px → `pointerup` → `click` (synteettinen `pointerup` ei tuota `click`iä itse). ⬜ **Yksi havainto Markolle, en muuttanut:** loppukysymyksen vastaus ei näy kuittauksessa — teksti sanoo «Sinä arvasit N», jossa N on alun arvaus eikä juuri valittu luku (P66 teki luukussa 6 päinvastoin). Leima `2026120604`. Ks. `55_Luukku_7_pitkahko_painallus_Codelta.md`.

**P69. Äänitiedostojen alkuun 0,5 s hiljaisuutta (Marko 6.12. klo 11.50: «lähes kaikkien audioiden eka tavu on leikattu pois»).**
- **Mitattu:** tiedostoissa itsessään ei ole leikattua tavua. Luukkujen 6–7 leikkauskohdat tarkistettiin alkuperäisistä nauhoista: ennen leikkauskohtaa on hiljaisuutta (−64…−79 dB), ja puhe alkaa noin 0,1 s leikkauskohdan jälkeen. Hiljaisuutta oli kuitenkin vain 0,05–0,11 s (luukut 3b–7 ja tehtäväohjeet) tai 0,3 s (luukut 1–3, tervehdys). Puhelin, etenkin iPhone ja langattomat kuulokkeet, hukkaa toiston alusta tätä pidemmän pätkän, joten ensimmäinen tavu katoaa kuunnellessa.
- **Tehty (koordinaattori):** kaikkien kertojaäänten alkuun hiljaisuutta niin, että puhe alkaa 0,5 s kohdalla; täytteiden nimissä (`taytteet/`) 0,3 s, koska ne soivat kesken jonon. Muuten ääni ennallaan (koodattu uudelleen AAC 160k). `julkinen/joulu/aanet`, `docs/joulu/aanet` ja kalenterikansion `aanet/`. Vanhat `vanhat_versiot/aanet_ennen_alkuhiljaisuutta_6-12/`.
- **Jatkossa:** `kasittele.sh` lisää alkuun 0,4 s (`adelay=400`), joten uudet tiedostot alkavat 0,5 s kohdalla.
- Jos tavu katoaa vielä, syy on toistossa: P68 kohta 1 (yksi pysyvä Audio-olio pitää ääniyhteyden auki raitojen välillä) on silloin seuraava korjaus. Code: kerro raportissa, kuuluuko ensimmäinen tavu iPhonella P68:n jälkeen.

**P70. Äänitilassa tehtävän ohjeääni katkaisee alkutarinan (Marko 7.12. klo 6.47: «luukku 7 menee suoraan siihen tehtävään. Eli luukun alkutarinaa ei kuule»). KIIREELLINEN: luukku 7 on auki tänään. Code heti.**
- **Toistettu (koordinaattori, live-sivu, tyhjä localStorage, Ääni päällä, 390 × 844):** luukku 7 soittaa heti `tehtava-07-1` (5 s), eikä `luukku-07-a` (1 min 27 s) kuulu. Luukku 6 samoin: kumpaakaan ei kuulunut, soitin tyhjä. Luukku 5 (ei tehtäväohjeääntä) soittaa alkuosan oikein. 6.12. luukku 6 soitti alkuosan, eli kyse on kilpailusta, joka voi mennä kumpaan suuntaan.
- **Syy (koodista):** kuuntelutilassa tehtäväkortti piirretään heti luukun avautuessa. `kysyAani()` tarkistaa `luukku-NN-a`:n olemassaolon ja soittaa sen, ja samaan aikaan tehtävä kutsuu `apu.soitaOhje('tehtava-NN-1')` (`tehtavat.js` rivit 1670 ja 1952), joka tarkistaa oman tiedostonsa ja kutsuu `NorsuAani.soita()`. `soita()` aloittaa `seis()`:llä, joten myöhemmin valmistuva tarkistus katkaisee toisen. Yleensä ohje voittaa, ja alkutarina katkeaa.
1. **Ohjeääni ei koskaan katkaise kertojaa.** Jos tarinapala tai koukku soi tai on alkamassa, `soitaOhje` odottaa, että se loppuu, ja soittaa ohjeen vasta sitten. Jos lapsi on sillä välin edennyt tehtävän seuraavaan vaiheeseen, vanhentunutta ohjetta ei soiteta (vain uusin).
2. Luukun avautuessa järjestys on aina: alkutarina loppuun → tehtävän 1. ohje. Myöhempien vaiheiden ohjeet (lapsen napautuksesta) soivat heti, koska kertoja ei silloin soi.
3. **Testi:** tyhjä localStorage, Ääni päällä, luukut 6 ja 7: alkuosa soi loppuun ja ohje sen perään. Toista hitaalla verkolla (DevTools «Slow 3G»), koska vika on ajoituksesta kiinni. Vartija: kumpi tahansa tarkistus voi valmistua ensin, ja tulos on sama.
- **Kiertotie tänään** (koordinaattori testasi): kun luukku on auki, Ääni-napin painaminen pois ja takaisin päälle soittaa alkutarinan alusta.

**P70 tehty (Code 7.12.).** Kohdat 1 ja 2 rakennettu. Syy on kilpailu eikä kutsujärjestys, kuten koordinaattorin mittaus näyttää (6.12. alkuosa soi, 7.12. ei): `soita()` aloittaa `seis()`:llä, joten myöhemmin valmistuva tiedostotarkistus katkaisee toisen. **Kertojalle otetaan varaus heti kun se on tulossa** — ennen kuin tiedetään onko ääntä olemassa — ja ohje odottaa varauksen vapautumista; jonossa on vain **uusin** ohje, eli seuraavaan vaiheeseen ehtineelle lapselle vanhentunutta ohjetta ei soiteta. `kertojaVaraus` / `kertojaVapaa` / `kertojaKatkaise` / `soitaOdottavaOhje` (`kalenteri.js`), `soitaPala` ja kolme koukkukohtaa varauksen sisään, viisi `NorsuAani.katkaise()`-kohtaa `kertojaKatkaise`ksi, ja `nimi()` vietäväksi (`aani.js`) — ilman sitä «kumpi raita soi» ei ole mitattavissa ulkopuolelta. Vartija: **kolme tilannetta** (ohje ensin · kertoja ensin · ohje kesken kertojan, jolloin ohje ei saa soida lainkaan) ja **kolme mutaatiota**; kaikki 107 mutaatiota kiinni. 📐 Kolme omaa väärää punaista matkalla, ja jokainen on oma vikaluokkansa: `nimi()`n lukeminen 400 ms:n kuluttua on punainen myös korjatulla koodilla (päättömässä Chromessa m4a ei purkaudu, joten kertojan raita päättyy heti), molemmat ajot samalla luukulla antoivat eri tuloksen eri ajoilla (toinen avasi luukun joka oli jo auki), ja ensimmäinen versio kirjasi omat jälkimerkintänsä samaan taulukkoon jota se mittasi. 🔴 **Kohta 3 on Markon:** vartija mittaa varauksen, ei luukun avaamista napauttamalla — suoraan kutsuttu `avaaLuukku` jättää tarinapalan `virta()`n ulkopuolelle (`NYK:osat=0`), ja kävelyn oma äänitilan mittaus tehdään kesken luukun äänikytkimellä. Siis: tyhjä localStorage, Ääni päällä, luukut 6 ja 7, myös hitaalla verkolla. Leima `2026120701`. Ks. `57_P70_ohjeaani_ei_katkaise_kertojaa_Codelta.md`.

**P71. Äänten järjestyksen päättää yksi paikka, ja koordinaattori tarkistaa luukun heti kun sen osat ovat kalenterissa (Marko 7.12. klo 6.57: «tämän tason ongelmia ei kyllä pitäisi pystyä syntymään. Sinun pitäisi tehdä tarkistus aina heti silloin, kun se äänitiedosto ladataan kalenteriin»). Code P70:n jälkeen.**
- **Juurisyy P68:lle ja P70:lle on sama:** kertoja, koukku ja tehtävän ohje käynnistävät kukin oman äänensä, ja `NorsuAani.soita()` katkaisee aina edellisen. Mikään ei päätä niiden järjestystä.
1. **Code:** kaikki äänet kulkevat yhden jonon kautta, joka päättää järjestyksen (tarinapala → tehtävän ohje → … → b-osa → koukku). Mikään osa ei kutsu `soita()`:a jonon ohi. Lapsen oma napautus (eteenpäin, Ääni-nappi, kelaus) on ainoa, joka saa katkaista soivan raidan. Vartija: tehtävän ohje ei voi katkaista kertojaa, teki tiedostotarkistus kumman tahansa ensin.
2. **Koordinaattori:** luukku tarkistetaan `56_Luukun_tarkistusprotokolla.md`:n mukaan heti kun sen kaikki osat ovat kalenterissa, ja uudelleen aina kun jokin osa muuttuu (myös Coden ääni- tai tehtävämuutos, jolloin ääniosuus ajetaan kaikille julkaistuille luukuille). Ei illalla.
3. Tarkistuksen lopuksi Markolle lyhyt iPhone-kuunteluohje, koska koordinaattori ei kuule ääntä eikä testiselain toimi kuten Safari.

**P71 kohta 1 tehty (Code 7.12.).** Jono oli jo olemassa (P70), mutta se ei ollut **ainoa reitti**. Mittasin jokaisen äänen aloituskohdan ja sen ympäröivän funktion: kolme tuotantokohtaa aloitti äänen jonon ohi. Aloitusruudun tervehdys kutsui `NorsuAani.katkaise()`a ja `soita`a suoraan, jolloin **varaus jäi voimaan** ja sen jälkeen jokainen odottava ohje olisi jäänyt jonoon ikuisesti — sama vikaluokka kuin P70, mutta vasta tervehdyksen jälkeen; nyt `lapsiSoitto()`, joka nollaa kirjanpidon ensin. Soittimen «Kuuntele» jatkaa estettyä kertojaa, joten se on kertojan osa (`kertojaVaraus(NorsuAani.uudelleen())`). `tehtavat.js` ei kutsu ääniä suoraan kertaakaan — se kulkee jo `apu.soitaOhje`n kautta. **Vartija on staattinen** (`jono_tuomio`, osa 1): jokainen äänen aloitus tuotantokoodissa on oltava varattu tai jonon omassa haarassa, ja ikkunan leveys on mitattu (itsetesti ajaa suojan kahden rivin päässä → läpi, ohituksen kymmenen päässä → kiinni). Syy staattiseen: vika ei näy ajossa mitenkään, vaan vasta kun kaksi raitaa osuu samaan hetkeen oikealla verkolla. 📐 **Oma virhe:** mutaatiosarja sanoi kaksi P71-mutaatiota «ei huomattu», koska mutaation tuomio luettiin pelkästä selainkävelystä — jonon ohitus ei ollut vartioitu vaan **näytti** vartioidulta; nyt sääntö ajetaan myös mutantille. Neljä tilannetta selaimessa (ohje ensin · kertoja ensin · ohje kesken kertojan · lapsen napautus kesken kertojan) ja **110 mutaatiota, kaikki kiinni**. ⚠️ Jonon sääntö on yhä **varaus** eikä nimetty soittolista: se päättää kuka odottaa ketä, ei missä järjestyksessä luukun osat soitetaan. P72 kohta 5 nojaa tähän jonoon, ja jos osioiden äänet tarvitsevat nimetyn järjestyksen, se on luontevin paikka rakentaa se. Kohdat 2 ja 3 ovat koordinaattorin. Leima `2026120702`. Ks. `58_P71_yksi_aanijono_Codelta.md`.

**P72. Luukun ruututila (P60) uusiksi: neljä osiota, ei yhden ruudun pakkoa, Jatka-nappi (Marko 7.12. klo 7.16–7.46). Code P70:n ja P71:n jälkeen. Korvaa P60:n kohdat 1, 3 ja 4; muut P60:n kohdat jäävät.**
Marko testasi esikatselua (`?ruudut=1`) iPhonella luukussa 5: «Pääsin ensimmäisestä ruudusta tähän, mutta sitten jumahti. Tässä myös tuo asettelu on ongelmallinen, koska en näe täytteitä enkä pizzoja kaikkia. Periaatteessa tähän saakka se välilehtiajatus näkyi hyvin, mutta toteutus ei nyt ole kovin tyylikäs.» Koordinaattori toisti 390 × 664:llä (iPhonen Safari alapalkin kanssa): tehtäväruudussa näkyy 3 täytettä kymmenestä ja kaksi riviä pizzoja, loput sisäkkäisessä vieritysalueessa, josta mikään ei kerro. Eteenpäin pääsee vasta kun tehtävä on tehty, joten lapsi jää jumiin. Juurisyy on P60 kohta 3 («kaikki mahtuu yhteen ruutuun»), jonka Code toteutti ainoalla mahdollisella tavalla.
1. **Neljä osiota:** (1) **Alku:** päivän kuva, «Luukku N: Nimi», tarinan osa a. (2) **Tehtävä.** (3) **Jatko:** jälkikuva, tarinan osa b (luukussa 2 myös c ja täytteet), luukuissa 1 ja 4 lisätehtävä samassa kohdassa kuin vieritettävässä näkymässä, ja osion lopussa koukku ja «Avaa huominen luukku.». Koukku ei ole oma osionsa (Marko 7.27: «koukku ei ole sellainen sana, jota haluamme sinne erikseen… eikö se koukku ole sen jatkon loppuosa?»). (4) **Värityskuva:** esikatselu, Tulosta, Sulje luukku.
2. **Pisterivi jää** alareunaan, neljä pistettä (Marko 7.42: «Miksei se nykyinen tapa näyttää eteneminen ole hyvä?»). Ei sanallisia välilehtiä eikä kuvavälilehtiä; ne harkitaan vasta, jos testissä lapset eivät löydä pisteitä. Tulevat pisteet himmeinä ja `disabled`, taaksepäin pääsee aina, jo koetussa luukussa kaikki vapaita (P60 kohta 2).
3. **Ei yhden ruudun pakkoa.** Jokainen osio vierittyy pystysuunnassa normaalisti kuten vieritettävä näkymä. **Ei sisäkkäisiä vieritysalueita:** kaikki täytteet, tallennetut pizzat, hyllyt, palat ja muut tehtävän osat näkyvät sivulla. Kumoaa P60 kohdan 3 ja Coden `dvh`-mitoituksen ja sisältä vierittyvät valikoimat ruututilassa.
4. **Jatka-nappi osion loppuun** (päänappi, kultainen pilleri), teksti «Jatka». Tehtäväosiossa se näkyy vasta, kun tehtävä on tehty tai ohitettu. Värityskuvaosiossa ei Jatka-nappia (Sulje luukku). Pyyhkäisy toimii lisäksi Alku-, Jatko- ja Värityskuvaosioissa, ei Tehtäväosiossa (ei sekoitu raahaukseen; pisteet ja Jatka toimivat).
5. **Ääni P71:n jonon kautta.** Osioon tullessa sen äänet alkavat (Alku: a; Tehtävä: ohjeet; Jatko: b ja koukku peräkkäin). Osion vaihto pysäyttää äänen. Takaisin palatessa ääni ei ala itsestään; osiossa on «Kuuntele uudelleen».
6. **Pysyy esikatselussa** (`?ruudut=1`). Vieritettävä näkymä on oletus, kunnes Marko hyväksyy.
- **Testijärjestys:** (a) Code rakentaa P72:n esikatseluun ja mittaa 360 × 640 ja 390 × 664: yhtään sisäkkäistä vieritysaluetta ei ole, ja jokainen tehtävän osa on saavutettavissa sivua vierittämällä. (b) Koordinaattori ajaa `56_Luukun_tarkistusprotokolla.md` kohdan D kaikille julkaistuille luukuille ruututilassa, teksti- ja äänitilassa. (c) Marko ja perhe testaavat puhelimilla; lapset käyvät pari luukkua läpi itse ilman neuvoja, Marko katsoo missä he pysähtyvät. (d) Marko hyväksyy, ja ruututilasta tulee oletus.

**P72 tehty askeleeseen (a) asti (Code 7.12.).** Neljä osiota, ja **osiojako luetaan datasta**: Jatko alkaa vasta VIIMEISEN vuoron jälkeen, koska luukuissa 2 ja 24 on kaksi vuoroa (muuten luukun 2 keskimmäinen tarinanpätkä olisi mennyt väärään järjestykseen). Automaattinen siirto poistettu, tilalla kultainen **Jatka** osion lopussa; pisterivi näyttää aina koko luukun ja tulevat pisteet ovat `disabled` eivätkä vain himmeitä. **Ei yhden ruudun pakkoa:** `height:100dvh`, ruudun oma vieritys ja seitsemän kierrosta `dvh`-kattoja poistettu — arkki on se yksi vieritysalue. Ääni osioittain P71:n jonon kautta, «Kuuntele uudelleen» myös tehtäväosiossa (soittaa sen ohjeen joka on nyt voimassa). Tehtäväosiossa **ei pyyhkäisyä lainkaan**: P60:n «vain reunasta» kumoutui, koska reuna on se kaista jossa peukalo lepää. 📐 **Askel (a) mitattu:** luukut 1–7 kooilla 360 × 640 ja 390 × 664 — ei yhtään ylimääräistä vieritysaluetta, ei vaakavieritystä, jokainen kontrolli saavutettavissa; osiot 336–1 142 px, eli neljä luukkua seitsemästä on ruutua korkeampi ja vierittyy. 🔴 **Kolme löydöstä:** (1) `overflow-x: clip` näyttää oikealta mutta **rikkoo raahauksen** — `elementFromPoint` palauttaa sen sisältä `null`, ja luukun 4 pala ei päätynyt pizzaan; (2) `.palarivi`n ja `.etsinta`n katot EIVÄT ole yhden ruudun pakon seurausta vaan P50:n oma päätös — ilman kattoa luukun 4 paletti venyi 764 px:iin ja palan olisi joutunut raahaamaan yli ruudun mitan, joten nämä kaksi tehtävän omaa ikkunaa jäävät (vartijalla on niistä nimilista, kolmas hälyttäisi); (3) kävelijän oli opittava painamaan **Jatkaa** kuten lapsi — ilman sitä se teki tehtävän romahtaneessa osiossa (`height:0`), ja oire näkyi neljänä sisältövirheenä aivan muualla. Lisäksi luukun 6 vanha väite «tehtävä mahtuu ruutuun» vanheni: P72 kumosi sen kysymyksen, ja tilalla on **saavutettavuus** (vieritä ensin, mittaa sitten). Vartijat: 11 uutta väitettä, staattinen osioporttisääntö äänille (äänetön koe ei voi mitata soittoa) ja 10 mutaatiota. **Pysyy esikatselussa**; askeleet (b)–(d) ovat koordinaattorilla ja Markolla. Ks. `60_P72_P73_tehty_Codelta.md`.

**P73. Soitin ja Ääni- ja Teksti-napit yhdelle riville (Marko 7.12. klo 7.48: «Tässä on minusta nyt hukattu tilaa… Voisiko soitin olla kapeampi, ettei se veisi niin paljon tilaa?»). Code P72:n kanssa; koskee sekä vieritettävää näkymää että ruututilaa.**
- **Mitattu (390 × 844, luukku 6):** `.saatimet` (Ääni, Teksti) omalla rivillään 44 px, `.soitin` omalla rivillään 44 px, ja niiden ympärillä tyhjää; kuvan alareunasta otsikkoon noin 100 px.
1. **Yksi rivi:** [tauko/jatka] [palkki] [aika] [Ääni] [Teksti]. Ei erillistä kytkinriviä.
2. **Napit pysyvät nykyisen kokoisina** (44 px, kosketusala vähintään 36 px, P61/raportti 49). Tila säästetään poistamalla toinen rivi ja ylimääräiset välit, ei pienentämällä nappeja. Tavoite: kuvan alareunasta otsikkoon enintään noin 50 px.
3. **Palkki joustaa** jäljelle jäävään leveyteen. Aika pienemmällä fontilla («0:02 / 0:34»). Mahtuu 360 px:n leveydelle ilman rivitystä; mittaa.
4. **Ääni pois:** tauko, palkki ja aika piilossa; Ääni ja Teksti jäävät samalle riville oikeaan reunaan, rivin korkeus ei muutu (sisältö ei hypi).
5. Ääni-nappi (tila) ja soittimen tauko pysyvät erillisinä napeina (Marko 3.12., `39_Kertojan_soitin_Codelta.md`).

**P73 tehty (Code 7.12.).** Rivi on nyt `[tauko] [palkki] [aika] [Ääni] [Teksti]`, ja erillinen soitinrivi on poistettu. 📐 Mitattu 390 px:n ruudulla luukusta 6: kuvan alareunasta otsikkoon **54 px** (oli noin 100 px soittimen näkyessä, 65 px äänettömänä), palkki **44 px** (oli 2 × 44), kelausura 119 px vieritettävässä ja 107 px ruututilassa, ei rivitystä 360 px:llä. Napit eivät pienentyneet. 📐 **Ja `.sisus`in yläväli oli kahdessa paikassa:** muutin sen 16 → 6 px eikä puhelimella muuttunut mikään, koska `@media (max-width:520px)` kirjoitti 14 px:n päälle — eli juuri sillä leveydellä, jolla luukkua luetaan. 🔴 **Kaksi mitattua sokeaa kohtaa kokeessa:** päätön selain ei mene puhelimen leveyteen (`--window-size=390,844` → `innerWidth` 500 px), joten P73:n mitat mitataan kaventamalla arkkia 366 ja 336 px:iin — ilman sitä mutaatio, joka kasvatti ajan fontin 2,4 rem:iin, meni läpi; ja koe ei soita ääntä, joten `arkki--ei-aania` piilottaa Ääni- ja Teksti-napit, eli mitattava rivi ei ollut olemassa ennen kuin luokka otetaan mittauksen ajaksi pois. Neljä mutaatiota. ⚠️ **Tämä muuttaa myös julkista vieritettävää näkymää**, toisin kuin P72. Leimat `kalenteri.js?v=2026120717`, `kalenteri.css?v=2026120712`. Ks. `60_P72_P73_tehty_Codelta.md`.

**P74. Luukku 7: lapsi vastaa kerran, ja paperi testaa vastauksen; ei arvaamista (Marko 7.12. klo 8.03 ja 8.09: «ei puhuta arvaamisesta… Kysytäänkö luukun aikana siis samaa asiaa kaksi kertaa?» ja «Se on tavallaan hypoteesi, jota sitten lähdetään testaamaan.»). KIIREELLINEN: luukku 7 on auki tänään. Code heti. Korvaa P64:n kohdat 2 ja 5.**
- Nyt sama kysymys kysytään kahdesti: vaiheessa 1 «Montako päivää puuttuu?» (kuittaus «Arvasit N. Tarkistetaan!») ja vaiheessa 4 «Montako päivää puuttui?» (kuittaus «Puuttui neljä päivää. Sinä arvasit N.», `tehtavat.js` noin rivi 1998; havaitsi Code raportissa 55).
1. **Vaihe 1 (ennallaan, kuittaus muuttuu):** ohje ja ääni `tehtava-07-1` «Viikossa on seitsemän päivää. Montako päivää puuttuu?», valinnat 1–7. Kuittaus: **«Vastasit N. Tarkistetaan!»** Lapsen vastaus on hypoteesi, ei arvaus.
2. **Vaiheet 2 ja 3 ennallaan:** lautanen sivuun, palat yhteen (`tehtava-07-2`, `-3`).
3. **Vaihe 4 poistuu:** ei toista kysymystä, ei valintariviä, `tehtava-07-4` ei soi (tiedosto jää repoon). Kun palat liittyvät ja torstai, perjantai, lauantai ja sunnuntai näkyvät, tehtävä päättyy kuittaukseen: **«Vastasit N. Paperista puuttui neljä päivää.»** (N = vaiheen 1 vastaus). Ei oikein/väärin-arviota.
4. **Sana «arvata» ei esiinny luukun 7 tehtävässä missään muodossa.** Tarkista myös `tehtavat.json` ja englanninkielinen `tehtavat-en.json` vastaavat kohdat.
5. Vartija: luukussa 7 on yksi valintarivi, ja kuittauksessa näkyy lapsen vastaus.
- **Ääni (koordinaattori, tehty):** `luukku-07-b.m4a` ensimmäisen jakson lopussa oli ylimääräinen «Basso» uusintaotosta (Marko 8.09: «Basso. Basso, oletko sinä maistanut…», noin 11–12 s). Jakso 1 päättyy nyt «…ei kadonnut resepti» (00080 3:54,1); kohta 3:55,2–3:56,0 poistettu. Kesto 46,6 s → 44,4 s. `julkinen`, `docs`, kalenterikansio; vanha `vanhat_versiot/luukku-07-b_ylimaarainen_basso_7-12.m4a`. Leikkaussääntö jatkoon: jakson loppukohta tarkistetaan energiasta, ei vain tekstityksen ajasta, koska tekstitys ei näytä uusintaoton aloituksia.

- **Ääni (koordinaattori, tehty, löytyi samassa tarkistuksessa):** `luukku-06-b.m4a` alkoi «Ensimmäinen apina kiljaisi» ilman «KOLME?!»-huutoa, koska tekstitys oli kirjoittanut viimeisen oton muotoon «Kuule!» (00079 3:19,0). Huuto lisätty alkuun viimeisestä otosta, äänenvoimakkuutta −9 dB (huuto oli 12 dB muuta puhetta voimakkaampi, ja ilman laskua `kasittele.sh`:n loudnorm painoi koko tiedoston −45 LUFS:iin). Nyt −20,7 LUFS kuten ennen. Vanha `vanhat_versiot/luukku-06-b_ilman_kolme_7-12.m4a`. **Marko: kuuntele, että huuto on oikea otto.**
- **Korjaus 7.12. klo 14 (Marko 13.56: «KOLME-huuto tulee nyt kaksi kertaa ihan peräkkäin ja sen jälkeinen "apina kiljaisi" tulee hiljempaa kuin muu tarina»):** edellinen kohta oli koordinaattorin virhe. «KOLME?!» oli jo jakson alussa (3:24,5); tekstitys ei näyttänyt sitä, ja koordinaattori luki tekstitystä eikä tarkistanut energiasta. Toinen otto (3:19,0) poistettu. Samalla «Ensimmäinen apina kiljaisi» (3:26,2–3:28,0) nostettu +12 dB, koska se oli luettu noin 13 dB muuta kerrontaa hiljempaa. Nyt yksi huuto, kertojan repliikki samalla tasolla kuin muu tarina, −20,0 LUFS, kesto 77,5 s. Väärä versio `vanhat_versiot/luukku-06-b_kolme_kahdesti_7-12.m4a`.
- Luukkujen 6 ja 7 muut jaksot tarkistettu tekstityksestä: ei toistoja eikä puuttuvia repliikkejä.

**P74 tehty (Code 7.12.).** Vaihe 4 poistettu: luukku kysyy kerran, ja kuittaus on **«Vastasit 4. Paperista puuttui neljä päivää.»** Vaiheen 1 kuittaus on **«Vastasit N. Tarkistetaan!»**, muuttujan nimi `vastaus` eikä `arvaus`, ja sana «arvata» ei esiinny luukussa missään muodossa. `tehtava-07-4.m4a` jää repoon muttei soi: `ohje()` johtaa äänen nimen vaiheesta. Kohta 4 tarkistettu: `tehtavat.json` ja `tehtavat-en.json` ovat `sisalto/tarina/`:ssa (eivät `julkinen/joulu/`:ssa) eikä kumpikaan sisällä sanaa — tehtävän kysymystekstejä ei ole datassa lainkaan, vaan `tehtavat.js`:n `OHJEET`-listassa (P64 kohta 7). 📐 **Oma löydös matkalla, ja se on oma vikaluokkansa:** mutaatio joka palauttaa valintarivin näkyviin juuri ennen kuittausta **ei näy kävelyssä** — rivi ilmestyy ja vuoro päättyy samalla tikillä, ja valmistuva vuoro tiivistää tehtävän pois DOMista, joten se 300 ms:n askel jolla rivi olisi näkyvissä ei ole olemassa. Siksi kohdan 5 vartija on **staattinen** (`kysymys_lue`, osa 1): sääntö on *«riviä ei palauteta näkyviin»*, ei *«rivi ei näy»* — ensimmäinen on luettavissa koodista, toinen ei ole mitattavissa. Neljä tapausta itsetestissä, ja sääntö ajetaan myös mutantille (P71:n oppi). Leimat `tehtavat.js?v=2026120703`, `kalenteri.js?v=2026120704`. Ks. `59_P74_P75_tehty_Codelta.md`.

**P75. Sormella liu'uttaminen ei toimi puhelimessa: veto alkaa vasta 180 ms:n pidon jälkeen (testaajapalaute 7.12. klo 7.55: «Kesti hiukan, miten ymmärrän yhdistää paperit. Unohtuu, että monesti napautus riittää»; Marko 8.14: lapsi «koitti liu'uttaa»). KIIREELLINEN luukun 7 osalta. Code heti P74:n kanssa.**
- **Syy (koodista):** `tehtavat.js` `vedaTaiNapauta` (luukku 7, noin rivi 2069) ja samat apurit luukuissa 4 (noin rivi 1028) ja 6 (noin rivi 1773): kosketuksella veto alkaa vasta, kun sormea on pidetty paikallaan 180 ms (`PITO`). Jos sormi liikkuu yli 6 px ennen sitä, veto perutaan ja selain vierittää sivua. Lapsi liu'uttaa heti, joten sivu vierii eikä mitään muuta tapahdu. Hiirellä veto alkaa heti, siksi vika ei näy tietokoneella eikä koordinaattorin testiselaimessa.
1. **Luukku 7 (lautanen ja alapala) ja luukku 6 (tomaatit):** veto alkaa heti kosketuksesta, ilman pitoa. Näille esineille `touch-action: none`; ne eivät ole vierivässä rivissä, ja sivua voi vierittää muualta. Luukku 7: kun esinettä on vedetty yli 24 px mihin suuntaan tahansa, tehdään sen ainoa teko (lautanen sivuun, palat yhteen), koska esineellä ei ole muuta tekemistä. Napautus toimii kuten ennen.
2. **Luukku 4 (vierivä palarivi):** `touch-action: pan-x` paloille. Vaakaliike vierittää riviä, pystyliike aloittaa vedon heti ilman pitoa.
3. **Tarkista muut luukut** (myös 8–24): jokainen veto, joka nyt odottaa pitoa, toimii heti tai saa akselilukituksen kuten kohdassa 2. Listaa raporttiin, mitä löytyi.
4. **Testi kosketuksella, ei hiirellä:** DevTools-kosketusemulointi tai oikea puhelin. Vartija mittaa `pointerType: 'touch'` -vedon, joka liikkuu heti ilman pitoa.
- Koordinaattorin protokollaan lisätty: vedot testataan kosketuksella, ja Markon puhelintestissä kokeillaan myös liu'uttamista.

**P75 tehty kohdat 1, 3 ja 4 (Code 7.12.); kohta 2 toteutettu akselit toisin päin, ja siitä jää yksi Markon päätös.** Luukuissa 7 (lautanen, alapala) ja 6 (tomaatit) veto alkaa **ensimmäisestä liikkeestä** ilman pitoa, ja esineillä on `touch-action: none`. Kynnys 6 px jää: se erottaa napautuksen vedosta eikä ole pito. 📐 **Kohta 3 mitattu: vetoja on koko kalenterissa kuusi kohtaa.** Kolme odotti pitoa (luukut 4, 6, 7) ja ne on korjattu; luukku 8 (leikkausviiva) ja luukku 20 (lukon nuppi) alkoivat jo heti `touch-action: none`illa, ja etsintäkuva (luukut 2, 3) on selaimen omaa panorointia eikä veto. **Luukut 8–24 eivät käytä muita vetoja** — niiden tehtävät ovat napautuksia. ⚠️ **Kohta 2 sanoo `pan-x` ja «vaakaliike vierittää riviä», ja se olettaa vaakakaruselli**n: mitattuna `.palarivi` on `flex-wrap: wrap` + `overflow-y: auto` + `scroll-snap-type: y`, eli **lista vierii pystysuunnassa**. `pan-x` olisi sulkenut listan oman vierityksen. Toteutin saman mekanismin käänteisesti (**`pan-y`**: pysty vierittää, vaaka vetää heti), ja pito jää rinnalle. 🔴 **Jäännös Markolle:** kohteet (`.pizzat`) ovat listan yläpuolella, joten suoraan ylös liu'uttaminen vierittää yhä. Kaksi tapaa poistaa se — palarivi vaakakaruselliksi (muuttaa luukun 4 ilmeen, ja luukku on auki) tai listan vieritys JS:llä (uutta koodia avoimeen luukkuun) — kumpaakaan ei tehty ilman lupaa. Kohta 4: jokainen vartija mittaa `pointerType: 'touch'` -vedon, koska hiirellä veto alkoi liikkeestä myös ennen korjausta; luukun 7 alapala **vedetään** sormella yli 24 px eikä napautetaan, ja `touch-action` on osa väitettä (ilman sitä selain ottaa eleen eikä `pointermove` tule lainkaan). Viisi uutta mutaatiota ja viisi vanhaa uusiksi; **115 ankkuria, kaikki osuvat**. 📐 **Ja yksi vanha väite oli sokeutunut korjauksen sivutuotteena:** 6.12. mitatun «pitkähkö painallus jää kahden tuolin väliin» -vian vartija painoi sormea 260 ms ja liikutti sitä 3 px — pitoviiveen aikana se riitti, koska veto alkoi ajastimesta, mutta nyt veto alkaa 6 px:n kynnyksestä, joten `pointerup` palaa ennen sitä riviä jota väite vartioi. Väite oli vihreä eikä mitannut mitään, ja sen löysi vain täysi mutaatiosarja. Liike on nyt 12 px, eli vedon ja teon kynnysten välissä (6 < 12 < 24). **Kun ehto poistetaan, on katsottava mitkä väitteet kulkivat sen kautta — niiden ei tarvitse muuttua punaisiksi mennäkseen rikki.** Leima `kalenteri.css?v=2026120705` (kolme sivua: `index`, `varityskuvat`, `oma`). Ks. `59_P74_P75_tehty_Codelta.md`.

**P76. Ruututilan asettelu: tehtävän kuva valuu kortin reunan yli, ja «Kuuntele uudelleen» on kaukana ohjeesta, jota se soittaa (Marko 7.12. klo 11.38, kuvakaappaus luukun 7 vaiheesta 2 puhelimella: «Tämä kuva ei asetu nätisti ruudulle. Myös tuota kuuntele uudelleen napin paikkaa vähän kyseenalaistan, koska nythän se on tuolla jossain omassa tilassaan.» ja «Eikö nämäkin ole sellaisia asioita, jotka pitäisi olla ihan selviä? Miten tämän tason virheet saataisiin pois kalenterista?»). Kohta 1 KIIREELLINEN: luukku 7 on auki. Code P75:n jälkeen.**
- **Syy 1 (koodista):** `kalenteri.css` `.laatikko{margin:12px -32px 0}` alle 560 px:n leveydellä. Negatiivinen marginaali on peritty luukun 6 periaatteesta «kuva reunasta reunaan» (tomaatin koko). P72 toi tehtävän kultareunaisen kortin sisään, mutta marginaalia ei käyty uudelleen läpi, joten kuva ulottuu puhelimessa kortin reunan yli.
- **Syy 2 (koodista):** `kalenteri.js` `ruutuToisto` lisää napin osion sisällön loppuun (`sisalto.appendChild`). Tehtäväosiossa se on siksi kortin alla, erillään ohjeesta.
1. **Mikään tehtävän osa ei ylitä kortin sisäreunaa ruututilassa.** Luukku 7: laatikko kortin sisään (`margin-left/right: 0`). Käy läpi KAIKKI tehtävien negatiiviset vaakamarginaalit ja muut reunan yli ulottuvat elementit (julkaistut luukut 1–7 ja valmiina odottavat). ⚠️ Luukku 6: jos kortin sisään mahduttaminen pienentää tomaatin alle 23 px:n (mitattu raja), älä päätä itse: raportoi mitat, Marko päättää (esim. kortin pehmusteen kavennus tehtävän kohdalla).
2. **«Kuuntele uudelleen» sen tekstin viereen, jota se soittaa.** Tehtäväosiossa pieni kaiutinnappi ohjetekstin (`.palaute`) yhteyteen, samaan korttiin, ei osion loppuun. Nappi pysyy paikallaan, kun ohje vaihtuu (soittaa yhä NYT voimassa olevan ohjeen, P72 kohta 5). Tarinaosioissa (Alku, Jatko) nappi tekstin alkuun eikä loppuun. Kosketusalue vähintään 44 px, vaikka piirretty kuvake on pienempi. Tekstitilassa piilossa kuten nyt (`arkki--ei-aania`). Nappi saa olla pelkkä kuvake, kunhan sillä on `aria-label` «Kuuntele uudelleen».
3. **Vartija asettelulle, ei vain vieritykselle.** Jokaisessa julkaistussa luukussa, jokaisessa tehtävävaiheessa, ruututilassa 360 × 640 ja 390 × 664: (a) jokaisen näkyvän elementin laatikko on oman korttinsa sisäreunan sisällä (P72:n «ei vaakavieritystä» ei huomaa tätä, koska kortti on arkin sisällä); (b) toistonappi on samassa kortissa kuin ohje ja enintään noin 16 px:n päässä siitä. Mutaatiot: palauta `-32px` ja siirrä nappi takaisin loppuun → molempien on mentävä punaiseksi.
4. **Oikea puhelinleveys testissä.** P73 mittasi, että päätön Chrome ei mene puhelimen leveyteen (`--window-size=390,844` → `innerWidth` 500 px). Tarkista, ajetaanko asettelukokeet todella 360/390 px:n leveydellä (laite-emulointi, esim. Playwrightin `viewport` + `isMobile`/`hasTouch`), eikä kaventamalla arkkia. Jos ei, korjaa: puhelimen asetteluvirheet eivät muuten näy kokeessa ollenkaan.
5. **Kuvakaappausgalleria ihmissilmälle.** Koe tallentaa 390 px:n kuvakaappauksen jokaisen julkaistun luukun jokaisesta osiosta ja tehtävävaiheesta yhdeksi katsottavaksi sivuksi (ei repoon julkiseksi). Koordinaattori katsoo sen ennen kuin luukku menee Markolle (protokolla D8).
- Koordinaattorin protokollaan lisätty kohta D8: kuvakaappaukset katsotaan puhelinleveydellä, ja jokaisesta kysytään kaksi asiaa: ulottuuko jokin kortin reunan yli, ja onko jokainen nappi sen asian vieressä, jota se ohjaa.

✅ **P76 kohta 5 tehty (Code 7.12.).** `python3 tyokalut/joulukoe.py --galleria` tallentaa
390 px:n kuvakaappauksen **jokaisesta askeleesta** ja kokoaa ne yhdeksi sivuksi
`_tyotiedostot/galleria/galleria.html` (kansio on `.gitignore`ssa — galleria on katsottava,
ei julkaistava). Oletus on tämä päivä ja kaksi seuraavaa; `--galleria=9` yksi luukku,
`--galleria=1-9` väli, `--galleria=kaikki` kaikki. 📐 Mitattu 7.12.: **luukut 1–9 = 113 kuvaa,
2 min 48 s**; yksi luukku ~20 s.

Kaksi sääntöä, ja molemmat ovat mitattuja oppeja eivätkä tyylivalintoja:
- **Ei omaa kävelijää.** Galleria pysäyttää saman `?koe=1&ruudut=1` -kävelyn jota vartija ajaa
  (uusi `?pysayta=9-3` = luukku 9, askel 3). Oma kävelijä ajautuisi erilleen, ja galleria
  alkaisi näyttää ruutua jota kukaan ei mittaa.
- **Askelmäärää ei arvata.** Askeleita otetaan kunnes kävely päättyy ennen pyydettyä askelta.
  Käsin kirjoitettu luku vanhenisi heti kun luukkuun lisätään vaihe — eli juuri silloin kun
  galleriaa katsottaisiin.

Leveys on oikea samasta syystä kuin osassa 5: kuva otetaan kehyssivulta, jonka `iframe` on
390 × 664 px (pelkkä `--window-size=390` antaa `innerWidth` 500). Vartijoina `galleria_tuomio`
(ajetaan myös mutantille, P71:n oppi) ja kaksi mutaatiota — `pysayta`-lippu pois ja pysähdys
ilman kuittausta — molemmat huomataan. 🔴 **Syy vartijalle:** galleria ajetaan käsin, ja
**tyhjä galleria näyttää samalta kuin «ei vikoja»**. Leima `kalenteri.js?v=2026120747`. Ks. `62_P78_ja_galleria_tehty_Codelta.md`.

🟡 **Ja galleria näytti heti yhden asian jonka vain ihmissilmä näkee, ja se on Markon päätös:**
luukussa 5 täytelista täyttää 390 × 664 px:n ruudun, ja **pizza — se johon arvo muodostuu — jää
taitteen alle.** Lapsi saa palautteen «Kymmenen! Kokeile toistakin tapaa, jos keksit.» asiasta
jota hän ei samaan aikaan näe. Mitattu: luukku 5 ei vieritä näkymää lainkaan (vain luukut 6 ja 7
kutsuvat `vieritaNakyviin`iä). En korjannut: vierittäminen lapsen puolesta on oma päätöksensä.

**P76 tehty kohdat 1–4 (Code 7.12.); kohta 5 tehty samana iltana, ks. ✅ yllä.** Kortin
sisäreunan ylitti **neljä** kohtaa, ei yksi: luukku 7 (`.laatikko` −32 px), luukku 15
(`1fr` antoi lautasen venyä 105 → **238 px** kun palat kertyivät), luukku 5 (kymppirivi
293 px, kortissa tilaa 288/258 px) ja luukku 8 (`74vw` > kortin leveys 360 px:llä).
«Kuuntele uudelleen» on nyt ohjerivillä `.palaute`n vieressä samassa kortissa (kuvake
20 px, kosketusala 44 px) ja tarinassa tekstin alussa; koukun sisään sitä ei saa laittaa,
koska P18:n väite kieltää napit koukussa. ⚠️ **Nappi vaaditaan vain luukuista joilla on
ohjeääni: 22/24 ei kutsu `soitaOhje`a lainkaan.** 🔴 **Kohdan 4 vastaus oli EI** — koe
kavensi arkkia eikä mennyt puhelimen leveyteen, joten media-ehdon takana oleva vika oli
sille näkymätön. Korjaus: **joulukokeen osa 5** ajaa koko läpikävelyn kehyksessä 390 ja
360 px, ja leveys luetaan kehyksestä eikä oleteta. Se löysi heti kaksi oikeaa vikaa
(luukut 5 ja 8), jotka osa 2 oli vihreänä koko ajan. 7 uutta mutaatiota, joista kaksi
ajetaan kehyssivulla. Luukun 6 tomaattiin ei tarvinnut koskea (kuva on jo kortin sisällä,
P66 kohta 6), joten ⚠️-ehto ei lauennut. Leimat `kalenteri.css?v=2026120715` (kolme
sivua) · `tehtavat.js?v=2026120722` · `kalenteri.js?v=2026120723`. Ks.
`61_P76_P77_tehty_Codelta.md`.

**P77. Kuittaus pyyhkii tehtävän pois ennen kuin lapsi ehtii nähdä tuloksen: luukussa 7 yhdistetty paperi katoaa 1,2 s:n kuluttua (Marko 7.12. klo 11.44, kuvakaappaus kuittauksesta «Vastasit 3. Paperista puuttui neljä päivää.»: «tämä tuli nyt tosi nopeasti sen kuvan päälle, jossa siivouslista on yhdistetty. Eli ei todellakaan pysy lapsi perässä. Mikä tämän ruudun merkitys siis on?»). Luukku 7 on auki, joten kohta 1 KIIREELLINEN. Code P76:n kanssa.**
- **Syy (koodista):** `tehtavat.js` `liitaPalat` kutsuu `valmis(...)` 1 200 ms palojen liittymisen jälkeen, ja `kalenteri.js` `tiivistaVuoro` tyhjentää kortin (`kaari.innerHTML = ''`) ja jättää lyhdyn ja yhden rivin. Yhdistettyä paperia ei ole merkitty `sailyta`-luokalla, joten sekin katoaa.
- **Miksi tämä on väärin juuri luukussa 7:** P74:n mukaan lapsen vastaus on hypoteesi ja **paperi testaa sen**. Yhdistetty paperi on se testi. Nyt se katoaa ennen kuin lapsi ehtii laskea päivät, ja tilalle tulee lause, joka kertoo tuloksen valmiiksi. Kun lapsi on vastannut väärin, juuri silloin hänen pitää nähdä paperi rauhassa.
- **Tiivistyksen alkuperäinen syy ei koske ruututilaa:** se tehtiin vieritettävään näkymään, jotta lapsi huomaa tarinan jatkuneen. Ruututilassa (P72) tähän on Jatka-nappi osion lopussa.
1. **Luukku 7: yhdistetty paperi jää näkyviin.** Merkitse `paperi` `sailyta`-luokalla (sama mekanismi kuin toivepizzassa ja kympeissä), jolloin se säilyy kuittauksessa koko kokoisena. Kuittauslause tulee paperin ALLE, ei sen tilalle.
2. **Ruututilassa ei automaattista siirtymää eikä kiirettä:** kuittaus saa tulla, mutta lapsen tekemä ja näkemä jää kortin sisälle, ja Jatka-nappi on niiden alla. Lapsi päättää itse, milloin jatketaan. ⛔ Ei uutta ajastinta, joka siirtää eteenpäin.
3. **Käy läpi kaikki luukut (1–24, myös valmiina odottavat):** katoaako kuittauksessa jotain, mitä lapsi on juuri tehnyt tai mikä näyttää tehtävän tuloksen (paperi, pizza, laskettu määrä, löydetty esine)? Listaa raporttiin luukku kerrallaan: mitä jää näkyviin, mitä katoaa ja miksi. Jos jonkin luukun ratkaisu ei ole selvä, kysy Markolta äläkä päätä itse.
4. **Vartija:** jokaisessa luukussa, jossa tehtävällä on näkyvä tulos, tulos on DOMissa ja näkyvissä kuittauksen jälkeen (luukku 7: molemmat paperin palat ja kaikki seitsemän päivää). Mutaatio: poista `sailyta` luukun 7 paperista → punainen.
- Koordinaattorin protokollaan lisätty kohta D9: jokaisen tehtävän lopussa katsotaan, jääkö tulos näkyviin, ja ehtiikö lapsi nähdä sen ennen kuin mikään vaihtuu.

**P77 tehty kohdat 1–4 (Code 7.12.).** Luukun 7 paperi sai `sailyta`-luokan, ja `tiivistaVuoro` lisää
tuotoksen nyt **ensimmäiseksi** koko leveydeltä — lause tulee sen alle. Järjestys oli
oma korjauksensa: ruudukon `grid-column` ei päätä järjestystä, lähdejärjestys päättää.
Uutta ajastinta ei lisätty. 📐 **Kohta 3 mitattu: 13 tehtävää jättää tuloksensa, 11 ei.**
Niistä viisi on vastausvalintoja (tulos on vastaus) ja kaksi päätetty jo P57:ssä
(luukut 12 ja 18). **Kuusi luukkua tehtiin Markon kysymyksen jälkeen: 1 (syttynyt
lyhty), 4 (koottu pizza), 6 (laskettu kuva), 8 (leikattu pizza), 11 (vaa'an asento) ja
19 (sydänpizza).** Suositin ensin neljää, ja Marko kysyi *«Miksei kaikkia kuutta
kannattaisi? Mikä on perustelu?»* — 📐 **mittaus kumosi perusteluni:** kuittauskortti on
luukussa 1 **288 px** ja luukussa 6 **287 px**, kun jo tuotannossa oleva luukku 5 on
532 px. Ainoa kustannusargumenttini oli siis väärä, ja luukun 11 oma kommentti sanoo
*«vaa'an ASENTO on ainoa palaute»* eli asento **on** tulos. ⚠️ Kävelijä vie loppuun vain
luukut 1, 2, 4, 5, 6, 7 ja 24, joten **luukkujen 8, 11 ja 19 vartijarivit odottavat
eivätkä vielä mittaa mitään.** ⚠️ Ja vartija oli
ensin **sokea juuri sille mutaatiolle jota varten se on**: se johti odotuksensa samasta
`sailyta`-luokasta jonka mutaatio poistaa, joten luokan katoaminen vei myös odotuksen.
Korjaus on luukkukohtainen taulukko `P77_TULOS`. Ks. `61_P76_P77_tehty_Codelta.md`.

## Marko 7.12.2026: tarinassa ei «Kuuntele uudelleen» -nappia

Marko P76 kohta 2:n tuloksesta: *«Tuo kuuntele uudelleen nappi on ruma ja minusta
epämääräisesti aseteltu.»* — ja ratkaisu hänen omin sanoin: *«Eihän sitä edes tarvita.
Eikö se voi mennä oletuksena alkuun sitten kun se osa tarinasta on kuunneltu?»*

📐 **Mitattu syy:** kuuntelutilassa tarinan teksti on piilossa, joten P76 kohta 2:n
sääntö *«nappi tekstin alkuun»* jätti napin kiinni tyhjään — se jäi leijumaan otsikon ja
Jatkan väliin. Ja muoto oli toinen kieli kuin palkissa: ääriviivapilleri tekstietiketillä,
kun samaa asiaa tekevät napit ovat pyöreitä kuvakenappeja.

**Tehty.** Tarinaosioista (Alku, Jatko) nappi poistettiin kokonaan. Tilalla on **soitin**,
joka ei enää katoa osan loputtua: `NorsuAani.kohta()` tunsi vain kaksi tilaa (*soi* ja
*ei mitään*), ja nyt kolmas on *kuunneltu loppuun* — soitin jää näkyviin **alkuun
kelattuna**, nappi on ▶ «Kuuntele uudelleen», ja se soittaa koko sen osion kertojaosuuden
alusta (Jatko = tarinan c + koukku, siksi lista eikä yksi funktio). Myös uran napautus
aloittaa saman, jotta ura ei ole kuollut. Tehtäväohjeen pieni kaiutinnappi säilyy
ennallaan: se on kiinni näkyvässä tekstissä.

⚠️ **Mitä ei ole mitattu:** `ended` ei voi lauketa päättömässä selaimessa (ei
äänilaitetta), joten itse kolmas soitintila jää **Markon laitetestiin**. Vartijat
mittaavat sen mitä voi: ettei tarinassa ole ohjerivin ulkopuolista nappia (koko raidasta,
ei näkyvästä osiosta), ja että osan uudelleensoitto soittaa kaikki osat järjestyksessä.
Kaksi uutta mutaatiota todistavat molemmat.

**P76. Hiljaa luetut repliikit tasataan muun kerronnan tasolle (Marko 7.12. klo 13.56 luukun 6 «apina kiljaisi» -kohdasta; koordinaattorin tarkistus kaikille julkaistuille äänille 14.40).**
- **Mitattu:** jokaisesta äänitiedostosta puhejaksot (tauot ≥ 0,25 s erottavat), ja jokaisen jakson voimakkuutta verrattu tiedoston mediaaniin. Löytyi kuusi jaksoa, jotka ovat 8–12 dB mediaania hiljempia: luukku 3 b «Basso sanoi» (−9), luukku 4 a «Poksi ehdotti» (−12), luukku 4 b «Basso huusi» (−8), luukku 5 b «se ajatteli» (−8), luukku 6 b «Poksi sanoi» (−9) ja luukku 1 a 101,7 s (−8). Kaikki ovat repliikin perään luettuja puhujamerkintöjä, joten kyse on lukutavasta, ei leikkausvirheestä. Lisäksi luukku 1 a 162,1 s ja luukku 2 b 82,5 s (−20 ja −22 dB) ovat alle sekunnin mittaisia hengityksiä tai hälyä, eivät sanoja.
- **Tehty:** luukku 4 a «Poksi ehdotti» (105,6–106,7 s) +10 dB, koska −12 dB on samaa luokkaa kuin Markon huomaama luukun 6 kohta (−13). Muut −8…−9 dB jätetty: puhujamerkintä saa olla hieman hiljempi. Vanha `vanhat_versiot/luukku-04-a_poksi_ehdotti_hiljaa_7-12.m4a`.
- **Sääntö jatkoon (`56_Luukun_tarkistusprotokolla.md` kohta E):** jokaisesta uudesta äänitiedostosta ajetaan sama mittaus. Yli 10 dB mediaania hiljempi puhejakso nostetaan muun kerronnan tasolle ennen julkaisua.

**P77. Luukku 8: tasan leikkaus hyväksytään silmän keskeltä, hylkäys kysyy, ohje kertoo tavoitteen, jälkikuva (Marko 7.12. klo 15.46 hyväksyi koordinaattorin tarkistuksen 14.50). KIIREELLINEN: luukku 8 aukeaa 8.12. aamulla. Code tänään.**
- **Mitattu (live, `?paiva=8`, 390 × 664):** palan keskelle (sydämen kohdalle, 55 % korkeudelta) napautettu viiva hylätään: «Palat lähtivät takaisin», vaikka lautasilla puolikkaat näyttävät yhtä suurilta. Syy: viivan kääntöpiste on juustovaluman kärjessä (`.jako__viiva` x1 = 47,71 / 100), noin 2 % kuvan näkyvästä keskilinjasta (pala-alfa 79–942 / 1024, keskikohta 49,8 %) vasemmalle, ja hyväksyntä on `|osuus − 0,5| ≤ 0,055` eli noin ±3,5°. Mitattu osuus keskelle napautettuna 0,556. Hyväksytyksi meni vain pystysuora viiva x = 47,7 %.
1. **Tasaisuus mitataan siitä, miltä palat näyttävät.** Kääntöpiste palan näkyvälle keskilinjalle (tai osuus lasketaan puolikkaiden näkyvistä pinta-aloista kuvan alfakanavasta), ja sallittu poikkeama noin ±6° (`poikkeama` 0,095). Vartija: palan keskelle 40–60 % korkeudelta napautettu viiva hyväksytään; selvästi vino (lautasilla näkyvästi eri kokoiset palat) ei.
2. **Hylkäys:** lautaset jäävät näkyviin, kunnes lapsi koskee palaan uudelleen (ei 1,5 s:n katoamista). Teksti «Palat lähtivät takaisin.» → **«Ovatko palat yhtä suuret?»** Ei oikein/väärin-sanaa; lapsi vertaa lautasia itse.
3. **Ohje (koordinaattori muutti `tehtavat.json`):** «Vedä viivaa tai napauta palaa: mistä kohdasta leikkaat?» → **«Leikkaa pala niin, että molemmat saavat yhtä paljon.»** Ääni `tehtava-08-1` (Marko äänittää tämän lauseen). Aja `tarina.py` ja `rakenna.py`.
4. **Jälkikuva:** koordinaattori tilaa `kuvat/luukku-08-jalkeen.webp` (Basso ja pieni apina syövät puolikkaitaan portailla, lamppu portaiden yllä palaa kultaisena, Poksi ihmettelee). `tarina.py` kytkee sen itse (`kuvaJalkeen`), kun tiedosto on olemassa. Luukku toimii ilman sitä.
5. Kuvat, värityskuva ja tarina tarkistettu: kunnossa (talvi; Poksilla kaksi kättä ja kaksi jalkaa; Basson toinen käsi pizzan takana).
- **P77 kohta 4 tehty (koordinaattori 7.12. klo 16.20):** `kuvat/luukku-08-jalkeen.webp` (900 × 1350) julkinen ja docs. Basso ja pieni apina portailla syövät puolikkaitaan, puolikkaat muodostavat yhdessä tomaattisydämen; lamppu portaiden yllä kultainen; Poksi ihmettelee valoa. Tarkistettu täysikokoisena: Poksilla kaksi kättä, kaksi jalkaa, punaiset lenkkarit; apinat pitävät puolikasta kahdella kädellä; pienellä apinalla paljaat jalat (ensimmäisessä versiossa sillä oli Poksin lenkkarit, korjattu); talvi; ei tekstiä. Alkuperäiset `_tyotiedostot/jalkikuvat/`. **Code: aja `tarina.py` ja `rakenna.py`, niin `kuvaJalkeen` kytkeytyy.**

**P77 tehty kohdat 1–3 (Code 7.12.).** 📐 **Mittasin tasaisuuden kuvasta enkä siirtänyt
kääntöpistettä:** `luukku-08-pala.webp`:n alfakanavasta (560 × 560, `dwebp -pam`, alfa > 128,
vain kiilan sisällä olevat 130 446 pikseliä) **pinta-alan puolittava kulma on −88,77° eli osuus
0,5196**, kun kulmien keskikohta (0,5) jakaa palan 48 / 52 %. Kärki (47,71) ei ole näkyvän palan
keskiviivalla (49,91), ja juuri siitä syntyi hylkäys. Nyt hyväksyntä lasketaan puolittajasta
(`JAKO_TASAN`), ja kärki jää siihen mistä pala kärjistyy — **siirrettiin kysymys johon vastataan,
ei geometria.** Poikkeama 0,095 (`tehtavat.json` + `JAKO_POIKKEAMA`). Hylkäys: lautaset jäävät
näkyviin **kunnes lapsi koskee palaan uudelleen** (ajastin poistettu), teksti «Ovatko palat yhtä
suuret?». Ohje ja `poikkeama` ajettu läpi `tarina.py`:llä ja `rakenna.py`:llä; `tehtavat-en.json`in
lähdelause päivitetty (käännös on tyhjä, joten mitään ei vanhentunut).

⚠️ **Mitattu seuraus, jonka Marko voi halutessaan tiukentaa yhdellä luvulla:** ±6° hyväksyy
pahimmillaan jaon **40 / 60 %** (±3,5° hyväksyi 44 / 56 %). Ja kun keskikohta on oikein, näkyvän
keskiviivan napautus 40–60 %:n korkeudelta on vain **+1,1…+2,6°** puolittajasta — se olisi siis
mahtunut myös vanhaan ±3,5°:een. Toteutin päätöksen sellaisena kuin se on kirjattu; luku on
yhdessä paikassa.

⚠️ **Vartijat ja yksi mitattu sokeus.** Napautuskoe kertoo vain yhdestä pisteestä, joten tuomio on
nyt myös puhdasta logiikkaa (`TEHTAVAT.jakoTasan`): **epäsymmetria on se mikä paljastaa siirretyn
keskikohdan** — 0,61 kelpaa ja 0,40 ei. Selaimessa kävelijä napauttaa nyt näkyvälle keskiviivalle
55 %:n korkeudelta (ennen kuvan ylälaitaan 0,50 · 0,05, jossa kärjen ja keskiviivan ero on 0,3° —
siis tasan se kohta jossa vika EI näy), ja hylkäyksen jälkeinen odotus on **1 700 ms** eli yli
vanhan ajastimen. Neljä uutta mutaatiota, kaikki kiinni; vanha ajastinmutaatio poistettiin
vanhentuneena ja sen tilalla on sama sääntö toisesta suunnasta.

🔴 **Kohta 4 (jälkikuva) odottaa koordinaattorin kuvaa** `kuvat/luukku-08-jalkeen.webp`; luukku
toimii ilman sitä. Kohta 5 oli jo kunnossa.

📐 **Ja oma virhe edellisestä commitista korjattu samalla:** `22ad16f` («Kuuntele uudelleen»
-nappi pois tarinasta) vei vain `julkinen/joulu/`:n eikä `docs/joulu/`:a, eli **julkaistu sivusto
jäi ilman sitä muutosta.** `rakenna.py` on nyt ajettu ja docs/joulu on mukana. Leimat
`tarina.js?v=2026120740` · `tehtavat.js?v=2026120741` · `kalenteri.js?v=2026120742`.

**P78. Luukku 9: Poksin kaksoisolennot pois kuvista, tarinan järjestys, tehtävään ensin kysymys, kolina ennen koukkua (Marko 7.12. klo 15.46). Ennen 9.12.**
1. **Kuvat (koordinaattori):** päivän kuvassa `luukku-09.webp` ja värityskuvassa 9 viidellä pizzalaatikolla on Poksin tuntomerkit (pinkki sydän, keltaiset raajat, punaiset hanskat ja lenkkarit), eikä tarinassa puhuva Poksi erotu. Uusiksi: laatikot tavallisiksi pahvisiksi pizzalaatikoiksi ilman sydämiä, hanskoja ja lenkkareita (silmät ja suu saavat olla, kuten tehtaan laatikkopinoissa); Basso ja Poksi mukaan omina itsenään. Sienimäärät ennallaan (hyllyillä 3 × 5 hyvää + 5 kuivunutta). Ei tuplahahmoja (P67:n sääntö). Lisäksi jälkikuva `luukku-09-jalkeen.webp`: pankin oven yllä kultainen valo, viisi laatikkoa herkkusienipizzoineen.
2. **Tarina (koordinaattori, `kasikirjoitus.md` ja lukukäsikirjoitus):** kohta «Herkkusieni mietti pitkään. / Lopulta se avasi varaston oven. / – No hyvä on. En minä oikeastaan tiedä, mitä teen näillä sienillä yksin.» siirretään ennen kysymystä «Riittäisivätkö jäljellä olevat sienet?» ja lapsen vuoroa; «viidellätoista» → «näillä», koska luku kertoisi vastauksen. Ennen koukkua uusi rivi **«Varaston perältä kuului kolinaa.»** (luukku 10 alkaa siitä).
3. **Tehtävä (Code):** ensin kysymys **«Riittävätkö sienet?»** valinnoin **Kyllä** / **Ei**, kuittaus «Vastasit kyllä. Jaetaan ja katsotaan.» (tai «ei»). Sitten jakaminen kuten nyt, ja loppukuittaus «Ne riittivät! Jokainen pizza sai kolme sientä. Vastasit kyllä.» (tai «ei»). Ei oikein/väärin-arviota (sama rakenne kuin P74). Sienet **viiteen sarakkeeseen** kuten pankin hyllyillä (nyt kuusi): kolme riviä hyviä, kuivuneet samoissa paikoissa kuin `tehtavat.json` `kuivuneet`. Ohjeäänet `tehtava-09-1` («Riittävätkö sienet?») ja `tehtava-09-2` («Napauta sientä, niin se menee odottavalle pizzalle.»).
4. Värityskuva 9 tehdään uudesta päivän kuvasta (koordinaattori).

✅ **P78 tehty kohta 3 (Code 7.12.).** Kysymys «Riittävätkö sienet?» (Kyllä / Ei) on tehtävän
ensimmäinen vaihe: hylly ja pizzat kiinnitetään DOMiin vasta vastauksen jälkeen, joten lapsi ei
voi napauttaa sientä ennen kuin on vastannut. Kuittaukset toistavat lapsen oman vastauksen eivätkä
tuomitse sitä — «Vastasit kyllä. Jaetaan ja katsotaan.» ja «Ne riittivät! Jokainen pizza sai kolme
sientä. Vastasit kyllä.» Hylly on **viisi saraketta** (36 px × 5 + 4 × 6 px = 204 px, mahtuu 343 px:n
korttiin). Ohjeäänen nimi johdetaan vaiheesta (`tehtava-09-1` kysymys, `tehtava-09-2` jakaminen);
puuttuva tiedosto on hiljaisuus, joten tehtävä toimii ennen äänityksiä. Vartijoina neljä mutaatiota
(kysymys pois datasta · kuusi saraketta · arvosana kuittauksessa · loppukuittaus ilman lapsen
vastausta), ja kaikki huomataan.

🔴 **Ja oma virhe mitattiin matkalla: kävelijän vihreä oli tyhjä.** Kysymyshaara nosti
kattavuuslipun `sienetMitattu` ja merkitsi askeleen tehdyksi, jolloin kävelijä otti seuraavan
askeleen 260 ms:n päästä — mutta hylly rakennetaan `setTimeout(kaynnista, 900)`:n jälkeen. Koko
sienivaihe jäi siis saavuttamatta, eikä yksikään väite punertunut: 📐 pakotettu `false` neljässä
eri väitteessä (myös vanhassa «viisi kuivunutta» -väitteessä) tuotti **0 punaista ja saman luvun
7572**. Korjaus on kaksiosainen: kysymyshaara odottaa itse 1200 ms (oma `setTimeout`, ei
`tehty = true`), ja kattavuuslippu nostetaan vain siinä haarassa josta se vastaa. Sama oppi kuin
CLAUDE.md:n «tyhjä mittaus näyttää vihreältä» — lippu joka täyttyy toisesta koodipolusta ei vartioi
mitään.

Leimat `kalenteri.css?v=2026120743` · `tarina.js?v=2026120744` · `tehtavat.js?v=2026120745` ·
`kalenteri.js?v=2026120747`, ja `docs/joulu/` on mukana. Ks. `62_P78_ja_galleria_tehty_Codelta.md`.

**P79. Poksi söpömmäksi referenssisarjan mukaan, kalenterin piirrostyyli ennallaan (Marko 7.12. klo 18.25: «Tätä kalenterin Poksia pitäisi viedä vähän enemmän tällaiseen söpöön suuntaan, mutta tehdään se siten, että ei koko tyyliä muuteta.»). Koordinaattori, luukusta 9 alkaen.**
- **Referenssi:** `sisalto/tarina/referenssit/poksi_referenssisarja_v2.png` (kopio kalenterikansion `_tyotiedostot/referenssit/`).
- **Uusi Poksi:** neliömäinen, suljettu pahvilaatikko (leveämpi ja matalampi kuin tähänastinen pystylaatikko, suorat kulmat, kannen reunat näkyvät); isot pyöreät silmät valkoisin kiiltopistein; pieni pyöreä suu; pinkki sydän poskella silmän alla (ei keskellä kylkeä); keltaiset kädet ja lyhyet keltaiset jalat; oranssinpunaiset hanskat valkoisin kalvosimin; punaiset lenkkarit valkoisin pohjin ja nauhoin. Ilmeet kuten referenssin alarivissä.
- **Ennallaan:** kalenterin piirrostyyli (paksut ääriviivat, varjostus, värimaailma, talvinen tehdas) ja muut hahmot. Vain Poksin muoto ja kasvot muuttuvat.
- **Laajuus:** luukut 1–8 jäävät ennalleen (jo julkaistu). Luukusta 9 alkaen Poksi muutetaan päivän kuvaan, jälkikuvaan ja värityskuvaan osana luukun tarkistusta (`56_Luukun_tarkistusprotokolla.md` kohta B), ChatGPT:n muokkauksena «vaihda vain Poksi, pidä kaikki muu». Luukun 9 kuvat tehdään joka tapauksessa uusiksi (P78), joten ne tehdään suoraan uudella Poksilla.
- **Muut pahvilaatikot** (esim. luukun 9 viisi pizzalaatikkoa) eivät saa näyttää Poksilta: ei sydäntä, ei keltaisia raajoja, ei punaisia hanskoja tai lenkkareita.

### P80 (7.12.2026 klo 18.41): uusi Poksi koko kalenteriin, myös jo avattuihin luukkuihin

Marko hyväksyi. Tarkentaa P79:ää: P79:n rajaus «luukut 1–8 ennallaan» kumotaan. Kalenterissa on yksi Poksi, `referenssit/poksi_referenssisarja_v2.png` mukainen.

1. Järjestys: (a) luukku 8 päiväkuva, jälkikuva ja värityskuva ennen 8.12. avautumista; (b) luukku 9; (c) kalenterin etusivun kuva ja aloitusoppaan kuva; (d) luukut 7 → 1 takaperin, noin kaksi luukkua päivässä uusien luukkujen ohella. Jokaisesta luukusta päiväkuva, jälkikuva ja värityskuva.
2. Kohtaus, sommittelu ja tyyli pidetään ennallaan; vain Poksi vaihdetaan. Muut laatikot eivät saa näyttää Poksilta (P79).
3. Jokainen kuva tarkistetaan täysikokoisena (P63, P67). Vanhat kuvat arkistoidaan `vanhat_versiot/poksi_vanha/`.
4. Jo julkaistuja somepostauksia ei muuteta. Jo tulostetut värityskuvat saavat olla vanhoja.
5. Tarinan teksti ei muutu, ellei käsikirjoituksen läpikäynti löydä Poksin ulkonäön kuvauksia, jotka ovat ristiriidassa uuden kanssa.

### P81 (7.12.2026 klo 18.50): lyhty ja kultainen kilahdus kulkevat koko joulukuun läpi

Marko hyväksyi; kilahduksen merkitys Markon 18.49 linjauksen mukaan («kuulostaa kultakolikolta, jotain positiivista»).

1. **Kilahdus on hyvä merkki.** Kun joku jakaa tai antaa, tehtaan putkissa kilahtaa ja kulkee kultainen välähdys: tehtaan sydän herää vähitellen. Tämä valmistaa osaa IV «Tehtaan sydän herää» (luukku 17: «Tehtaan putkissa kulki kultainen valonvälähdys») ja luukun 24 loppua, jossa valo leviää putkiin, uuneihin ja kuljetushihnoihin. Luukun 8 koukku «Mikä putkistossa kilahti?» saa vastauksensa vähitellen. Kilahdus ei liity PIZZ-0:aan; robotin heräämistä ennakoi luukun 9 «Varaston perältä kuului kolinaa».
2. **Lyhty lämpenee samalla.** Samoissa antamisen kohdissa Basson lyhty lämpenee hieman (yksi lyhyt rivi). Basso puhuu lapselle «lyhdyn suuntaan» lapsen vuoron kohdalla. Luukun 23–24 «lyhty oli kerännyt valoa koko joulukuun» lunastuu.
3. **Kuvat:** Basso kantaa lyhtyä jokaisessa luukun kuvassa. **Lyhty on aina täsmälleen `julkinen/joulu/kuvat/lyhty-palava.webp`:n ja `opastus-basso-poksi.webp`:n mukainen:** kultainen pyöreä lyhty, rengaskahva, keskellä liekki ja sen ympärillä renkaana kymmenen värillistä valokiveä (täytteiden värit). Kuvageneraattorille annetaan aina tämä viitekuva; tavallinen messinkilyhty on virhe (Marko 7.12.). Tehdään P80:n uusintakuvien yhteydessä (luukut 1–9) ja jatkossa jokaisessa uudessa kuvassa.
4. **Teksti:** luukkuihin 1–7 ei kosketa (äänitetty). Luukut 8–20 muutetaan lukukäsikirjoitukseen ehdotuksina Markon hyväksyttäviksi, ja hyväksytyt viedään `kasikirjoitus.md`:hen.
5. Luukun 10 ensimmäinen rivi ei saa toistaa luukun 9 viimeistä riviä.

### P82 (7.12.2026 klo 18.57): luukun 8 nimi «Vähemmän on enemmän»

Markon valinta. Vanha nimi «Mahdoton vähennyslasku» lupasi laskutehtävän, vaikka lapsi jakaa palan kahtia. Uusi nimi pitää Basson repliikin paradoksin ja kertoo jakamisesta.

1. Tehty: `sisalto/tarina/kasikirjoitus.md`, kalenterikansion `01_Kasikirjoitus_v2.md` (vanha arkistoitu `vanhat_versiot/01_Kasikirjoitus_v2_ennen_L8_nimi_7-12.md`), lukukäsikirjoitus.
2. **Code:** aja `tarina.py` ja `rakenna.py`, jotta nimi päivittyy `docs/joulu/tarina.js`:ään ja `julkinen/joulu/tarina.js`:ään ennen 8.12. avautumista.
3. Luukun 8 värityskuvan alareunan nimi vaihtuu, kun värityskuva tehdään uudelleen P80:n mukaan.
4. Luukun 8 somepostaukset tehdään uudella nimellä.

### P83 (7.12.2026 klo 19.48): luukut 8 ja 9 kirjoitettu uudelleen Markon kanssa

Marko hyväksyi lukukäsikirjoituksessa. Tekstit viety `kasikirjoitus.md`:hen ja kalenterikansion `01_Kasikirjoitus_v2.md`:hen (vanhat `vanhat_versiot/01_Kasikirjoitus_v2_ennen_L8_korjauksia_7-12.md` ja `…_ennen_L9_Loota_7-12.md`). **Code: aja `tarina.py` ja `rakenna.py`.**

**Luukku 8 «Vähemmän on enemmän» (P82):** Basso pyytää lasta leikkaamaan, koska «minun puoliskostani saattaisi kumminkin tulla vähän isompi»; Basson maha muistuttaa tehtaan kompressoria; portaiden lamppu **syttyy palamaan** (ei vain välähdä); lampusta irtoaa kultainen kipinä putkeen ja kuuluu «pieni, hento helähdys» (P81: hyvä merkki, ei rahaa, ei robottia; kulkusta ei nimetä, ettei reki paljastu). Koukku: «Mikä putkistossa helähti? / Kenen lamppu syttyy seuraavaksi? / Ja mistä Basson mahan paineilma pääsee ulos?»

**Luukku 9 «Lootan talte»:**
1. Täytteet eivät ole toimijoita (Marko): kinkku- ja herkkusienihahmot poistettu. Hamstraaja on **Loota** (luukussa 3 «Parempi ottaa se talteen»; pelokas keräilijä, lempitäyte herkkusieni luukussa 20). Ahneuden merkki on violetti savu, joka pöllähtää Lootan kannen raosta (luukkujen 4–6 kaava).
2. Paikka on **kellarin häkkivarasto** (kerrostalon häkkivaraston tapaan), ei holvi; holvi on luukun 4 pizzamiljonäärin. Lootalla on oma lukittu häkki.
3. Juoni: Loota vie aamupäivän asioita talteen → sienisäiliö tyhjä → Poksi muistaa → Basso kysyy Lootalta → Loota avaa häkin → lapsen vuoro → kultainen valo syttyy Lootan häkin oven yläpuolelle → Loota yrittää kantaa valoa kannessaan talteen (hölmöläisten valonkanto, KLOPS ×3), kannen sisällä on pimeää, lamppu palaa yhä → perimmäisestä häkistä, «jota kukaan ei tiettävästi omistanut», kuuluu kolinaa (PIZZ-0, luukku 10).
4. **Tehtaan kokki** (⚪, «Ohjeen mukaan!») on oma hahmonsa: kokinhattuinen apina, aina samannäköinen; kaari luukkuihin 18 («Toiveen mukaan!») ja 24.
5. **Kuva:** Loota ja kokki, Basso lyhdyn kanssa, uusi Poksi (P79–P80); Lootan häkki verkkoseinin; hyllyllä 15 tuoretta + 5 kuivunutta herkkusientä; viisi tavallista pizzalaatikkoa ilman Poksin piirteitä; hamstraustavarat aikuisten vitsiksi: pussillinen muovipusseja, aromipesä (valkoinen styroksilaatikko), kuntopyörä jonka tangolla talvitakki ja kaulahuivi, VHS-nauhoja, C-kasettisoitin, sisäkkäiset jogurttipurkit, tyhjiä lasipurkkeja, sotkeutunut jouluvalosarja, yksinäinen sukka, kumilenkkipallo, rikkinäinen vispilä ja kolme juustohöylää, oliivi purkissa, rikkinäinen kauha, patakinnas. Ei tekstiä missään. Ei kinkku- eikä herkkusienihahmoja.
6. Luukun 10 avausrivi ehdotettu muotoon «Seuraavana aamuna kolina kuului jo aivan läheltä» (odottaa Markoa).

Huom. luukussa 5 (julkaistu) täytteet ovat hahmoja (kinkku aurinkolaseissa, kruunupäinen kala). Ei muuteta.

### P84 (7.12.2026 klo 22.20): värityskuva jälkikuvasta, kokin ilme, kuvien tarkistuslista

Markon havainnot luukkujen 8 ja 9 kuvista.

1. **Värityskuva tehdään luukusta 8 alkaen jälkikuvasta**, ei päiväkuvasta. Värityskuva tulee luukun lopussa, joten jälkikuva ei paljasta mitään, ja iloinen hetki on mukavampi värittää. Luukut 1–7 jäävät ennalleen, kunnes ne tehdään uudelleen P80:n mukaan; silloin myös niiden värityskuva jälkikuvasta.
2. **Tehtaan kokki** (apina, kokinhattu, esiliina) ei ole koskaan ilkeä eikä surullinen: päiväkuvissa tiukka ja keskittynyt (kulmat kurtussa, suu suora viiva), jälkikuvissa tyytyväinen hymy.
3. **Kuvien tarkistuslista lisäksi P63/P67:ään:** kenen suuntaan kukin hahmo katsoo ja sopiiko se tarinaan; montako valoa palaa ja vastaako se tekstiä (yksi jakaminen = yksi lamppu); onko jälkikuvan lamppu päiväkuvassa sammuneena samalla paikalla; ettei mikään hehku siellä, missä tarinan mukaan on pimeää (Lootan kansi luukussa 9).
4. Luukun 8 ja 9 kuvat korjattu näiden mukaan 7.12. illalla.

✅ **tarina.py ja rakenna.py ajettu (Code 8.12.).** Luukun 8 uusi otsikko «Vähemmän on enemmän»,
uudet tekstit ja äänet sekä luukun 9 uusi tarina «Lootan talte» ja jälkikuva ovat sivulla.
Leimat `tarina.js?v=2026120801` · `kalenteri.js?v=2026120803`, `docs/joulu/` mukana.

🔴 **Ja ajo paljasti, että luukun 7 lopputarkistus (P74) ei ollut ajanut kertaakaan.** Koe oli
punainen viestillä «luukku 13: valintarivi palasi näkyviin», vaikka luukku 13 on valintatehtävä
jonka napit kuuluu näkyä. 📐 Mitattu irrallisessa työpuussa: punainen jo ennen ajoa, eli ajo ei
aiheuttanut sitä. Syy: kävelijän muuttuja `luukku7Kesken` nollattiin vain siinä haarassa joka luki
sen, ja haaran ehto oli «laatikko **tai** tuo muuttuja» — joten vanhentunut arvo kaappasi
luukun 13 ja luki **sen** ruutua luukun 7 säännöillä. Samalla se nosti kattavuuslipun, eli
**lippu vakuutti luukun 7 lopusta jota ei oltu mitattu.** Sama vikaluokka kuin eilisen
`sienetMitattu`. Ja rikki se meni samana päivänä kun se kirjoitettiin: P74:n tarkistus syntyi
7.12. aamulla, P77 kohta 1 (`sailyta`, paperi jää näkyviin) iltapäivällä — eikä loppuhaara enää
koskaan nähnyt «laatikko katosi» -tilaa. Korjattu kolmessa osassa (tila nollataan luukuittain ·
ehto on muuttuja eikä laatikon katoaminen · väitteet ketjun alkuun, koska «Jatka» voitti ne), ja
uusi mutaatio `P74/7` todistaa että tarkistus nyt ajaa.

🔴 **Ja sama kuvio toisin päin: kuuntelutilan vartija oli löystynyt hiljaa.** Luukkujen 8 ja 9
äänet nostivat mitatun kattavuuden kahdesta neljään (luukut 2, 7, 8, 9), mutta odotus jäi
kahteen — joten mutaatio, joka poistaa luukun 7 mittauksesta, jätti yhä kolme ja meni läpi.
📐 Luku mitattiin hiekkalaatikossa, ei arvattu. Lattia on nyt 4, ja se on **lattia**: uusi
äänitetty luukku nostaa kattavuutta eikä riko tätä, mutta kadonnut mittaus huomataan.
*Vartija jonka odotus on kirjoitettu lukuna löystyy aina siihen suuntaan johon todellisuus
kasvaa, eikä kukaan huomaa — koska mikään ei muutu punaiseksi.*

🔴 **Ja kolmas samana päivänä: luukun 6 väärän vuoron vartija ei mitannut mitään.** Kaksi luukun 6
mutaatiota oli ollut punaisia (toinen hailyvä, toinen ei lauennut lainkaan), ja arvelin syyksi
animaation. **Arvaus oli väärä.** Mitattuna: `yrita()`a ei kutsuttu kertaakaan, koska testi raahasi
tomaatin ensimmäisellä askeleella — ja silloin säiliöt ovat vielä **0 px korkeita**
(kävelyssä `110 × 0`, oikealla sivulla `146 × 110`, mitattu selaimessa `?kaikki=1&paiva=6`).
Pudotus osui tyhjään, eikä väite «tomaatti ei mennyt siniseen» voinut epäonnistua. **Vika oli
mittaushetkessä, ei tuotteessa** — lapsen pudotus osuu säiliöön normaalisti. Korjattu kolmessa
osassa (veto kertoo osuiko · koe odottaa että säiliöllä on laatikko · oma kattavuuslippu), ja nyt
luukun 6 yhdeksästä mutaatiosta huomataan yhdeksän, hailyvyys mukaan lukien.
Leima `kalenteri.js?v=2026120804`.

📐 **Kolme vihreää samana vuorokautena, joista yksikään ei mitannut mitään:** luukussa 9 lippu
nousi väärästä koodipolusta, luukussa 7 toisen luukun ruudulta, luukussa 6 vedosta joka ei osunut
mihinkään. Yhteinen nimittäjä ei ole huolimattomuus vaan se, että **väite joka ei voi
epäonnistua näyttää täsmälleen samalta kuin väite joka pitää.**

### P85 (9.12.2026 klo 7.30): luukun 9 kysymys on ennuste, ei tietokysymys

Marko 9.12. klo 7.22: «Riittävätkö sienet?» Kyllä/Ei-nappien yllä kuulosti lopulliselta kysymykseltä, johon pitäisi jo tietää vastaus. Lapsi ei voi vielä tietää: hyllyllä on kaksikymmentä sientä, mutta viisi on kuivunut, ja vasta jakaminen näyttää, riittääkö viisitoista viidelle pizzalle.

1. **Ruudun kysymys on nyt «Mitä luulet, riittävätkö sienet kaikille?»** `sisalto/tarina/tehtavat.json` (luukku 9, `vastaukset.kysymys`) ja `julkinen/joulu/tarina.js`. Leima `tarina.js?v=2026120901` (`julkinen/joulu/index.html`).
2. **Basson repliikki tarinassa ei muutu** («Riittävätkö sienet kaikille viidelle pizzalle? Basso kysyi lyhdyn suuntaan.»), koska se on äänitetty ja Basso kysyy sen lapselta.
3. **Ääni `tehtava-09-1` sanoo vielä «Riittävätkö sienet?».** Marko äänittää uuden repliikin «Mitä luulet, riittävätkö sienet kaikille?», ja koordinaattori leikkaa sen samalla tavalla kuin muut tehtäväohjeet.
4. **Sama periaate jatkossa:** kun lapsi vastaa ennen kuin toiminta näyttää vastauksen, kysymys muotoillaan ennusteeksi («Mitä luulet…»), kuten luukuissa 12 ja 21. Kuittaus toistaa vain lapsen oman vastauksen, ei arvioi sitä oikeaksi tai vääräksi (P78).
5. `kalenteri.js`:n tarkistus `/riittäv/` täsmää yhä uuteen kysymykseen.

### P86 (9.12.2026 klo 7.55): luukun 9 sienitehtävä kahdeksi vaiheeksi, laskut syntyvät lapsen toiminnasta. Code, ensin esikatseluun

Marko 9.12. klo 7.43: «Se sienten vieminen pizzojen päälle on hyvin putkimainen. Eli riittää, että sieniä vain painelee.» Nykyisessä tehtävässä sieni menee automaattisesti ensimmäiselle vajaalle pizzalle, kolmen sienen sääntöä noudattaa koodi eikä lapsi, sääntö ei näy ruudulla, eikä yhtään laskua synny. Marko 7.49: «Pyydä codea tekemään tämä, mutta siten, että se päivittyy ensin jonnekin minun oman linkin taakse, että voin ensin testata sitä ja vasta sen jälkeen julkiseen ajoon.»

0. **Esikatselu ensin.** Uusi tehtävä näkyy vain esikatselulipun takana (Code valitsee lipun samaan tapaan kuin `?ruudut=1`). Code antaa Markolle valmiin puhelinlinkin luukkuun 9 sekä vieritettävässä näkymässä että ruututilassa. **Julkinen luukku 9 pysyy nykyisenä**, kunnes Marko on testannut puhelimella ja hyväksynyt. Hyväksynnän jälkeen uusi tehtävä on oletus ja lippu poistetaan.
1. **Alku ennallaan:** ennuste «Mitä luulet, riittävätkö sienet kaikille?» ja Kyllä/Ei (P85), ääni `tehtava-09-1`. Lapsi vastaa ennen kuin näkee hyllyn (nykyinen järjestys).
2. **Vaihe 1, kokki tarkistaa sienet.** Ohjeteksti: «Kokki tarkistaa sienet. Napauta kuivuneet sienet pois hyllyltä.» Hyllyllä 20 sientä, joista 5 kuivunutta (nykyiset paikat ja kuva `luukku-09-kuivunut.webp`). Kuivuneen napautus vie sen pois hyllyltä. Tuoreen napautus tässä vaiheessa: «Tämä sieni on vielä hyvä.», eikä muuta tapahdu. **Lasku rakentuu ruudulle poistojen mukana:** `20`, sitten `20 − 1`, `20 − 2`, … `20 − 5`, ja kun viides kuivunut on poistettu, rivi täydentyy muotoon `20 − 5 = 15`. Rivi jää näkyviin koko tehtävän ajaksi.
3. **Vaihe 2, sienet pizzoille.** Ohjeteksti: «Ohjeen mukaan jokaiseen pizzaan kolme sientä.» Lapsi valitsee sienen (valittu korostuu) ja sitten pizzan, jolle sieni menee. Veto sieneltä pizzalle saa toimia lisäksi (kosketuksella heti ilman pitoa, P75). **Ei automaattista pizzanvaihtoa eikä «vuorossa»-korostusta:** lapsi päättää järjestyksen. Jos lapsi yrittää neljättä sientä samalle pizzalle, kokki tiuskaisee **«Ohjeen mukaan!»** (tarinasta tuttu repliikki), ja sieni jää hyllylle. Kun kaikilla viidellä pizzalla on kolme sientä, ruudulle syntyy toinen rivi **`15 : 3 = 5`** ensimmäisen alle.
4. **Kaksi riviä, ei sulkulauseketta.** `(20 − 5) : 3 = 5` ei näy, koska kumpikin rivi vastaa yhtä lapsen tekoa ja sulkulauseke olisi kalenterin nuorimmille liian aikainen. Ei laskuria eikä «jäljellä N» -tekstiä kummassakaan vaiheessa.
5. **Loppu ennallaan:** «Ne riittivät! Jokainen pizza sai kolme sientä.» ja lapsen oma vastaus («Vastasit kyllä.»), ei oikein/väärin-arviota (P78). Kuittaukseen jäävät valmiit pizzat ja molemmat laskurivit.
6. **Äänet:** uusi tehtävä **ei soita** nykyistä `tehtava-09-2`:ta («Napauta sientä, niin se menee odottavalle pizzalle»), koska se ei enää pidä paikkaansa. Vaiheiden 1 ja 2 ohjeet äänitetään (aanet/00_Aanitettavat_korjaukset.md), ja siihen asti vaiheet ovat ilman ääntä (P36).
7. **Testi:** kosketuksella 360 × 640 ja 390 × 664, vieritettävä näkymä ja ruututila. Vartija mittaa: kuivuneen poisto kasvattaa laskua, tuore ei poistu vaiheessa 1, neljäs sieni samalle pizzalle ei mene, `15 : 3 = 5` syntyy vasta viidennen pizzan täyttyessä, julkinen luukku ilman lippua on yhä vanha tehtävä.

### P87 (9.12.2026 klo 18.00): luukku 10 uudelleen, robotin nimi P1-ZZ4, laatikot eivät syö. Code tekee tehtävän TÄNÄÄN

Marko kävi luukun 10 läpi lukukäsikirjoituksessa 9.12. klo 16.55–17.49. Teksti on hyväksytty ja viety `kasikirjoitus.md`:hen ja kalenterikansion `01_Kasikirjoitus_v2.md`:hen. Luukku aukeaa 10.12. aamulla.

**A. Maailman säännöt (pätevät koko kalenterissa):**
1. **Robotin nimi on P1-ZZ4** (Marko 17.33; ennen PIZZ-0). Kirjoitettuna siitä voi lukea sanan PIZZA. Nimi on vaihdettu `kasikirjoitus.md`:hen kaikkiin luukkuihin, `tehtavat.json`:iin ja `tehtavat-en.json`:iin sekä lukukäsikirjoitukseen. **Code:** vaihda nimi kaikkialle, missä koodi tai data sitä käyttää (`tyokalut/tarina.py`, `tarina.js` syntyy uudelleen, mahdolliset robottiäänen tunnistukset). Ääneen luetaan merkki kerrallaan.
2. **Laatikot eivät syö pizzaa** (Marko 17.39): ne sulkevat pizzan sisäänsä, «halaavat» sitä ja rakastavat sen lämpöä. **Apinat syövät.** Tämä koskee kaikkia tekstejä, kuvia ja kuittauksia.
3. **Tilauspaikka on linjasto, ei tiski** (Marko 17.42): laatikot odottavat pizzaansa linjaston päässä.
4. **Robotin kaari:** P1-ZZ4 tekee pizzoja luvuille eikä syöjille. Luukussa 10 se ei kuuntele (keskeyttää laatikot), luukussa 20 se oppii kuuntelemaan. Marko 17.25: «sen merkitys on tehdä niitä pizzoja, joita laatikot haluavat, ei mitä hän haluaa… Pitää kuunnella sitä toista, jotta voi auttaa.» Tätä ei sanota tarinassa ääneen.

**B. Luukun 10 tehtävä: lapsi kuuntelee toiveen ja laskee arvon laatikon puolesta. KORVATTU TOISEN KERRAN 9.12. klo 22.45 (Marko), lue kokonaan uudelleen. Tämä kumoaa klo 19.10 version (toiveet tekstivihjeinä, lasku syntyy itsestään).**
Syyt: (1) Marko 22.42: «ei lapsi osaa välttämättä lukea, niin ei voi olla tekstiä paljoa». Tekstivihjeet eivät toimi lukutaidottomalle. (2) Äänitetyssä dialogissa laatikko ei tiedä pizzansa arvoa («– SANO PIZZAN ARVO? – Mikä arvo? En minä tiedä…»). Lapsi tekee kummankin asian, jota tarinassa ei tehty: kuuntelee toiveen loppuun ja vastaa robotin kysymykseen laatikon puolesta. Opetus: arvon voi laskea, mutta arvo ei ratkaise, onko pizza hyvä. Tätä ei sanota ääneen.
1. **Kolme laatikkoa peräkkäin, putkena** (kuvat `luukku-10-laatikko-1/2/3.webp`). Ruudulla yksi laatikko kerrallaan.
2. **Toive puhekuplassa KUVINA, EI TEKSTIÄ.** Laatikon yläpuolella puhekupla, jossa toivottujen täytteiden kuvat (`kuvat/tayte-NN.webp`):
   - Laatikko 1: ananas + rucola (`3 + 7 = 10`)
   - Laatikko 2: oliivi + katkarapu (`1 + 5 = 6`)
   - Laatikko 3: tomaatti + munakoiso (`2 + 6 = 8`). **Muutettu 9.12. klo 23.37** (Marko: «pelissä ei ole tuplahomejuustopizzaa»; ennen sinihomejuusto + sinihomejuusto). Munakoiso on tarkoituksella sama täyte, jonka robotti hylkäsi tarinan alussa «liian pienenä».
   ⛔ Kuplassa ei näy arvoja eikä tavoitetta. Ei etukäteen näkyvää summaa.
3. **Vaihe 1, kuuntele:** lapsi napauttaa täytenappeja (arvot näkyvät napeissa, P2). Kuplan täyte menee pizzalle ja kuplan vastaava kuva himmenee. Väärä täyte: se ei mene pizzalle, laatikko heilahtaa lempeästi ja kupla sykähtää (ei tekstiä, ⛔ ei «väärin»). Kun pizzalla on kuplan täytteet, siirrytään vaiheeseen 2.
4. **Vaihe 2, laske:** soitetaan robotin repliikki `tehtava-10-2.m4a` («SANO PIZZAN ARVO?», leikattu luukun äänityksestä, sama ääni kuin tarinassa). Ruudulla valmis pizza ja lasku `3 + 7 = ?` sekä kolme numeronappia (oikea, oikea − 1, oikea + 1; järjestys vaihtelee). Väärä luku: näytetään lapsen valitsema luku hetken ja nappi palaa, ⛔ ei «väärin». Oikea: lasku täydentyy (`3 + 7 = 10`), kansi sulkeutuu pizzan ympärille, seuraava laatikko.
5. **Lopuksi kolme laatikoiden pizzaa arvoineen: 10, 6 ja 8. EI kalapizzoja.** **Muutettu 9.12. klo 23.37** (Marko: «Miksi tässä on nuo kalapizzatkin?»): ilman selittävää tekstiä robotin kalapizzat laatikoiden pizzojen vieressä eivät aukea lapselle. Tarinan loppu ja robotin «VIRHE» kertovat saman asian. ⛔ Rivi «MATEMAATTISESTI SAMA, P1-ZZ4 ilmoitti. Laatikko katsoi pizzaa eikä sanonut mitään.» poistetaan kokonaan.
6. **Ohjeääni** `tehtava-10-1.m4a` (äänitetty): «Täydennä laatikoiden pizzat sellaisiksi kuin ne toivovat.» Ohjeteksti täsmälleen sama.
7. **Kuittaus** «Kuuntelit laatikoiden toiveet.», kuittausApu «Poksi kuunteli laatikoiden toiveet.»
8. **Marko testaa TÄNÄ ILTANA 9.12. ennen nukkumaanmenoa** koko luukun, joten Code julkaisee ensin esikatselulinkin taakse ja antaa linkin heti. Testi ensin itse kosketuksella 360 × 640 ja 390 × 664, vieritettävä näkymä ja ruututila: väärä täyte ei mene pizzalle, laatikossa 3 tomaatti ja munakoiso kelpaavat ja muu ei, väärä luku ei etene, molemmat äänet soivat, loppu näyttää kolme pizzaa ilman kalapizzoja. Aja myös `tyokalut/tarina.py` (käsikirjoitus muuttunut luukuissa 9 ja 10).

**C. Kuvat (koordinaattori):** uusi päiväkuva (uusi Poksi, Basso lyhdyn kanssa P81, kokki tiukka mutta ei ilkeä P84, robotti linjastolla, kalapizzapinot, laatikot jonossa) ja jälkeen-kuva (laatikot kansi kiinni pizzojensa ympärillä, robotin päässä punainen valo, kalapizzapinot). Värityskuva jälkeen-kuvasta (P84).

### P88 (9.12.2026 klo 18.25): lyhdyn rivi ei toistu samana (tarkentaa P81 kohtaa 2)

Marko 18.22: «Tämä nyt toistuu liikaa aivan samana replana jaksoissa: Basson lyhty lämpeni hieman.» Luukuissa 8 ja 9 rivi on jo äänitetty, joten ne jäävät ennalleen.
1. **Jokaisessa luukussa lyhdyn hetki kuvataan eri sanoin**, ja kuvauksen pitää sopia juuri siihen kohtaukseen. Luukku 10: «Sama lämpö tuntui hetken Basson lyhdyssäkin.» (jatkaa laatikoiden lämpöä). Luukku 11: «Lyhdyn liekki nousi hetkeksi korkeammalle Basson kädessä.»
2. **Kaikissa luukuissa lyhty ei reagoi.** Rivi tulee vain silloin, kun joku todella jakaa tai antaa, eikä se ole luukun pakollinen osa.
3. Koordinaattori tarkistaa luukut 12–24 tätä vasten, kun ne käydään läpi.

### P89 (9.12.2026 klo 23.31): ruututilan soitinpalkki kehyksen alareunaan, pisteiden yläpuolelle

Marko testasi luukkua 10 iPhonella ruututilassa: soitinpalkki (tauko, kelausura, aika, Ääni, Teksti) on kehyksen yläreunassa kuvan yläpuolella, ja sulkemisen X peittää Teksti-napin. Palkki siirrettiin sinne Coden korjauksessa c07f73c (9.12. klo 15.14), jotta se näkyy kaikissa ruuduissa; muutos tuli sivulle vasta 23.20, koska julkaisu oli kaatunut 16.50 alkaen.
Marko 23.31: «Juu siirretään se sinne alas. Kokeillaan sitä.»
1. **Ruututilassa palkki on kehyksen alareunassa**, ruutupisteiden yläpuolella, ja näkyy edelleen jokaisessa ruudussa (P73: yksi palkki). Kuva on ruudun ylin asia.
2. **Mikään ei ole X:n alla.** X ei peitä yhtäkään nappia millään leveydellä 360–430 px.
3. Vieritettävä näkymä ei muutu.
5. **Lisätty 9.12. klo 23.40: tarinan loppuosan ruudussa (`ruutu--jatko`) on kuva.** Marko 23.38 (luukku 10, iPhone, ruututila, Tekstit pois): «Tästä viimeisestä tarinasta puuttuu kuva.» Mitattu: jatko-ruudussa on 0 kuvaa; jälkeen-kuva näkyy vain hetken siirtymänä («Katso mitä tapahtui»), joten kun tekstit ovat pois, ruutu on tyhjä ja näkyy pelkkä palkki. Jatko-ruudun ylimpänä on luukun jälkeen-kuva (`luukku-NN-jalkeen.webp`) samalla tavalla kuin alku-ruudussa päiväkuva; jos jälkeen-kuvaa ei ole, päiväkuva. Koskee kaikkia luukkuja. Testiin: jokainen ruutu Tekstit pois -tilassa näyttää kuvan tai tehtävän, ei koskaan pelkkää palkkia.
4. **Testi:** 360 × 640, 390 × 664 ja 390 × 844 ruututilassa, jokaisessa ruudussa luukuissa 1–10: palkki näkyy, on pisteiden yläpuolella, ei peitä tehtävän nappeja eikä jää X:n alle. Linkki Markolle puhelimella testattavaksi.

### P90 (10.12.2026 klo 00.21): luukku 10 puhelintestin jälkeen: tehtävän järjestys, pizza laatikkoon, tehty tehtävä tiivistyy, kuvat uusiksi

Marko testasi luukun 10 iPhonella 10.12. klo 0.10–0.18 (luukku on jo julkinen). Marko 00.21: «tee» kaikkiin alla oleviin.

**A. Tehtävä (Code), luukku 10:**
1. **Järjestys ylhäältä alas:** puhekupla + laatikko → pizzapohja → täytenapit → lasku ja numeronapit. Toive on ensimmäinen asia, jonka lapsi näkee ilman vieritystä. Marko: «Pitäisikö tuo toivekuva olla ylinnä? Nyt kuvaa joutuu scrollaamaan paljon.»
2. **Täytenapit tiiviiksi:** vain täytteen kuva ja arvo, ei nimeä, viisi nappia rivissä (2 riviä). Kosketusalue vähintään 44 px. Koskee VAIN luukun 10 tehtävää, ellei Code mittaa, että sama nappirivi on yhteinen; silloin muutos vain tämän tehtävän luokalla.
3. **Lasku isommaksi ja irti pizzasta:** symbolit ja numerot samaa kokoa kuin numeronapit, ja reilu väli pizzaan. Marko: «symbolikieli on nyt tosi pienellä … ja liian lähellä pizzaa».
4. **Oikean vastauksen jälkeen pizza liukuu laatikon pohjalle** ja jää näkyviin avoimeen laatikkoon (laatikkokuvissa on tyhjä pohja); vasta sitten seuraava laatikko. Marko: «Sehän voisi mennä ja se olisi kiva lisä.»
5. **Loppunäkymä: kolme avointa laatikkoa, kussakin oma pizza, arvo alla** (10, 6, 8). Korvaa pelkät pizzat. Ei kalapizzoja (P87 B kohta 5).
6. **Tehty tehtävä tiivistyy yhdeksi riviksi** («Kuuntelit laatikoiden toiveet.») kun lapsi painaa Jatka ja tarina jatkuu, vieritettävässä näkymässä. Marko: «Miksi koukkukysymysten kohdalla tulee vielä uudelleen nuo pizzat kuvaan?» Syy: tehty tehtävä jäi tarinan väliin, ja Tekstit pois -tilassa se oli ainoa asia jälkeen-kuvan ja värityskuvan välissä. Selvitä, koskeeko sama muita luukkuja; jos koskee, sama tiivistys kaikkiin.
   → ⛔ **Rajattu 10.12. klo 01: vain luukku 10, muut ennallaan, ei sweeppiä.** Mittaus ja perustelut: «P90 A.6:n rajaus» alempana. Tämä kohta on jo selvitetty — älä mittaa uudelleen äläkä tee sweeppiä.
**A2. Tarkennus 10.12. klo 7.26 (Marko testasi Coden toteutuksen): «Parempi tosi paljon, mutta vielä nätimpää olisi, jos tuon pizzan tekemisen jälkeen se kuva, jossa pizza on siellä laatikossa olisi chat-gpt:llä tehty erillinen kuva, jossa se pizza höyryää ja pizzalaatikko olisi rakastuneen näköinen.»**
- Koordinaattori tekee kolme kuvaa: `luukku-10-laatikko-1-pizza.webp`, `-2-pizza.webp`, `-3-pizza.webp` (läpinäkyvä tausta, sama hahmo kuin tehtävän laatikko, oma pizza pohjalla höyryten, rakastunut ilme ja sydämiä).
- **Code:** kohdissa 4 ja 5 pizzan koodilla laatikkoon liittämisen tilalle tämä kuva. Kohta 4: oikean vastauksen jälkeen laatikon kuva vaihtuu pizza-kuvaksi (lyhyt häivytys) ja jää hetkeksi näkyviin ennen seuraavaa laatikkoa. Kohta 5: loppunäkymässä kolme pizza-kuvaa, arvo kunkin alla. Jos kuvaa ei ole, nykyinen toteutus jää varareitiksi.

7. **Testi** 360 × 640 ja 390 × 664, vieritettävä ja ruututila, Tekstit päällä ja pois: kupla näkyy ilman vieritystä tehtävän alkaessa, pizza jää laatikkoon, loppunäkymässä kolme laatikkoa pizzoineen, koukkujen kohdalla ei pizzoja.

**B. Kuvat (koordinaattori):** `luukku-10.webp` ja `luukku-10-jalkeen.webp` uudelleen. Marko: «Poksi ei näytä itseltään. Se ei ole söpö ja siltä puuttuu se sen sydän tuntomerkki. Bassokin on vähän oudon näköinen. Housut on siniset … Jälkeen kuvassa lyhty ei hohda.»
1. Poksi kuten luukuissa 7–9: pyöreä, söpö, vaaleanpunainen sydän poskessa.
2. Basso kuten luukuissa 7–9: housut vaalean turkoosin ja valkoisen raidalliset.
3. Lyhty: päiväkuvassa hehku kuten luukussa 9; jälkeen-kuvassa selvästi kirkkaampi kuin päiväkuvassa (lämpö tarttuu lyhtyyn).
4. Värityskuva ja somekuva uudelleen uudesta jälkeen-kuvasta.

### P90 A.6:n rajaus (10.12.2026 klo 01): tiivistys VAIN luukkuun 10, ei sweeppiä

Tarkentaa P90 kohtaa A.6. Sen alkuperäinen muotoilu («selvitä, koskeeko sama muita luukkuja; jos koskee, sama tiivistys kaikkiin») jää yllä näkyviin, mutta **sweeppiä ei tehdä.** Code mittasi ensin, kuten kohta käski, ja Marko sai mittauksen ja neljä vaihtoehtoa (vain luukku 10 · kolme pahinta 21, 23, 5 · kaikki paitsi 7 ja 9 · kaikki 18). Marko valitsi ensimmäisen: **vain luukku 10, muut luukut ennallaan.**

**Mittaus** (kävely kaikkien luukkujen läpi, kuittaukseen jäävän `.vuoro__tuotos`-lohkon korkeus): tiivistymätön lohko on **18 luukussa 24:stä**, 62 px – 776 px. Luukut 1 (231 px, kivikehys), 2 (120, pohja), 4 (208, pizzat), 5 (436, kympit), 6 (205, imurit), 7 (373, paperi), 8 (384, jako), 9 (209, sienilasku ja odottajat), 11 (214, vaaka), 14 (118, aikajana), 15 (186, lautaset), 16 (265, resepti), 17 (62, parit), 19 (120, pohja), 20 (261, kympit), **21 (776, hyllyt)**, 23 (569, todisteet), 24 (121, reki). Ilman jäävää lohkoa: luukut **3, 12, 13, 18 ja 22**.

**Miksi ei sweeppiä.** Korkeus yksin ei tee lohkosta vikaa, eivätkä nuo 18 luukkua ole yksi ilmiö. Luukussa 10 jäivät kolme pizzaa, jotka lapsi oli **jo nähnyt** tehtävän lopussa, ja ne ilmestyivät uudelleen koukkukysymyksen kohdalle — juuri siitä Marko huomautti. Muualla lohko on lapsen oma tuotos, jonka näkyminen on erikseen päätetty. Sweep kumoaisi:

- **P77 kohta 1** — «yhdistetty paperi jää näkyviin kuittaukseen» (luukku 7)
- **P86 kohta 5** — luukun 9 laskurivit
- periaatteen **«lapsen oma tuotos jää näkyviin — lapsi haluaa nähdä tekemänsä»**, joka on myös vartijan väitteenä (`tuotosMitattu`)

Lisäksi **yhdeksän** näistä luukuista on jo julkisia.

**Voimaan jää:** `tuotosMitattu`-väite vartijassa, P77 kohta 1 ja P86 kohta 5 sellaisinaan. Luukku 10 on tämän jälkeen **ainoa luukku ilman `sailyta`-luokkaa**; syy on kirjoitettu myös koodiin (`julkinen/joulu/tehtavat.js`, luukun 10 `vertailu`), jotta poikkeusta ei korjata pois yhdenmukaisuuden vuoksi. Toteutus: `47e2081` (A.1–A.5 ja luukun 10 oma A.6) ja `73cbdca` (rajaus koodiin).

### P91 (10.12.2026 klo 21.05): luukku 11 = toivevaaka, kolme kierrosta. Code tekee TÄNÄÄN, luukku aukeaa 11.12.

Marko 20.18: «Nykyinen tehtävä on ihan pöllö, koska siinä pitää vain kertaalleen saada se vaaka tasapainoon.» 20.22: «mitä ja miksi?» 20.29: korttipelissä pizzalla on arvo ja ennalta määrätty täytteiden määrä. 20.51: «Mikä järki, että siellä on vastapainona kala? … Olisiko järkeä, että robotti olisi rakentanut tällaisen koneen, jolla saadaan toiveet mitattua, mutta ei vielä tietäisi mitä täytteitä sinne pitää laittaa?» 20.55: robotti tekee pizzat. Teksti hyväksytty lukukäsikirjoituksessa ja viety `kasikirjoitus.md`:hen.

**Tarina:** P1-ZZ4 on rakentanut toivevaa'an. Laatikko istuu vaa'an kuppiin, vaaka mittaa toiveen arvon ja täytteiden määrän (kuten korttipelin pizzakortti), mutta ei sitä, mitkä täytteet. Laatikko osaa sanoa yhden täytteen. Lapsi päättelee loput. Robotti paistaa pizzan vaa'an täytteistä. Robotin kaari: luukussa 10 se teki vain kalapizzoja, nyt ensimmäistä kertaa toivotun pizzan, lapsen avulla.

**Tehtävä (Code), `laji` uusi tai nykyinen `vaaka` muutettuna:**
1. **Vaa'an vasemmassa kupissa istuu laatikko** (kuva `luukku-11-laatikko-1/2/3.webp`, koordinaattori tekee; siihen asti tehtävän 10 laatikkokuvat `luukku-10-laatikko-N.webp` kelpaavat). ⛔ Ei kalaa eikä muuta täytettä vastapainona.
2. **Vaa'an näyttö:** toiveen arvo numerona ja täytteiden määrä tyhjinä paikkoina (○○ tai ○○○). Ei tekstiä.
3. **Laatikon puhekupla:** yksi täyte kuvana (sama kupla kuin luukun 10 tehtävässä).
4. **Kierrokset:** (a) arvo 10, kaksi täytettä, kupla ananas → oikea: ananas + rucola. (b) arvo 8, kolme täytettä, kupla katkarapu → katkarapu + oliivi + tomaatti. (c) arvo 10, kolme täytettä, kupla tomaatti → tomaatti + kaksi eri täytettä, joiden summa on 8: oliivi + rucola (1 + 7) tai ananas + katkarapu (3 + 5). Kaksi oikeaa ratkaisua, kumpikin kelpaa. (Sinihomejuusto vaihdettiin tomaattiin, koska 10 − 4 = 6 kahdella eri täytteellä ilman toista sinihomejuustoa antaa vain yhden ratkaisun.)
5. **Säännöt:** kaikki täytteet eri täytteitä (pelissä ei tuplatäytteitä); kuplan täyte on pakollinen; täytteitä täsmälleen näytön paikkojen verran. Väärä täyte tai liikaa: vaaka keikahtaa, täyte palaa, ⛔ ei «väärin». Arvot näkyvät täytenapeissa (P2).
6. **Tasapainossa:** vaaka asettuu, robotti lukee yhtälön robottisanoista (esim. KAHDEKSAN YHTÄ SUURI KUIN VIISI PLUS YKSI PLUS KAKSI; muutettu P92:ssa), ruudulle jää yhtälö `8 = 5 + 1 + 2`, sitten pizza paistuu ja laatikko saa sen (luukun 10 pizza-kuvien tapaan riittää, että pizza ilmestyy laatikon kohdalle). Seuraava kierros.
7. **Ohjeääni** `tehtava-11-1`: «Täytä vaa'an toinen puoli laatikon toiveella niin, että vaaka on tasapainossa.» Kuittaus «Täytit laatikoiden toiveet.», kuittausApu «Poksi täytti laatikoiden toiveet.»
**Tarkennus 10.12. klo 21.30 (Marko hyväksyi koko tekstin lukukäsikirjoituksessa):** tarinan loppuun tuli pieni laatikko, jonka toiveen robotti päättelee itse vaa'asta (yksi täyte, arvo yksi → oliivi), sekä apinat, jotka lukitsevat täytesäkkinsä (NAKS) ja aloittavat savun ja kylmän kierteen luukkuihin 12–18. Tehtävään nämä eivät vaikuta. Kuittaus «Täytit laatikoiden toiveet.» pysyy.
8. **Testi** kosketuksella 360 × 640 ja 390 × 664, vieritettävä ja ruututila: kupla ja vaa'an näyttö näkyvät tehtävän alkaessa ilman vieritystä, väärä täyte ei jää, tuplatäyte ei kelpaa, kolme kierrosta, yhtälö jää näkyviin. Linkki `?paiva=11`.

### P92 (10.12.2026 klo 22.15): luukun 11 äänet valmiit, robottisanat, uusi otsikko

Marko 22.04: «85 on äänitiedosto» (`aanet/00085_Wireless PRO1.wav` kalenterikansiossa). Leikattu parhaista otoista, commit `1cecac4`.

**Tiedostot `julkinen/joulu/aanet/`:** `luukku-11-a` (56 s), `tehtava-11-1` (6 s), `luukku-11-b` (184 s), `luukku-11-koukku` (15 s). Kaikki −18,3…−18,9 LUFS, alkuhiljaisuus 0,5 s.
- ⚠️ **`luukku-11-b` sisältää lukukäsikirjoituksen osat b JA c.** Luukussa 11 on kaksi tarinaosaa (tehtävän jälkeen yksi), ja kirjain tulee tarinaosan järjestysnumerosta. Älä jaa osaa kahtia. `luukku-11-c` ei ole olemassa.

**Robottisanat `julkinen/joulu/aanet/robotti/`:** `yksi`, `kaksi`, `kolme`, `nelja`, `viisi`, `kuusi`, `seitseman`, `kahdeksan`, `yhdeksan`, `kymmenen`, `plus`, `yhta-suuri` (sanoo «yhtä suuri kuin», ks. kohta 5) (robotin ääni, 0,6–1,7 s) ja `robotti-ilmoitti` (kertoja, 1,5 s). Tiukat tiedostot: EI 0,4 s alkuhiljaisuutta, 0,03 s alkuliuku. Sanoilla on sama vahvistus, joten ne kuulostavat jonossa samalta.

**Code tekee:**
1. Kun vaaka tasapainottuu, robotti lukee yhtälön soittamalla sanat jonossa: `[toiveen arvo] yhta-suuri [täyte 1] plus [täyte 2] (plus [täyte 3])` ja perään `robotti-ilmoitti`. Täytteet siinä järjestyksessä kuin lapsi ne napautti. Väli sanojen välillä noin 0,1 s, ennen `robotti-ilmoitti`a noin 0,3 s.
2. ⚠️ P69: iPhone ja langattomat kuulokkeet hukkaavat ensimmäisen tavun. Jonon alkuun 0,4 s hiljaisuus (tai sama ratkaisu kuin muissa äänissä). Sanojen välissä ei tarvita.
3. Datan kenttä `robotti`: «– {YHTALO}, P1-ZZ4 ilmoitti.» → **«– {YHTALO}, robotti ilmoitti.»**, koska ääni sanoo «robotti ilmoitti».
4. Pizza paistuu vasta, kun robotin lause on soinut loppuun (kuuntelutilassa).
5. **Marko 22.26: «yhtä suuri kuin».** Datan kenttä `yhtaSuuri`: «YHTÄ SUURI» → **«YHTÄ SUURI KUIN»**. Tiedosto pysyy nimellä `yhta-suuri.m4a`, mutta sen sisältö on nyt «yhtä suuri kuin» (vanha arkistoitu). Perustelu: merkki = luetaan koulussa «on yhtä suuri kuin»; robotti jättää vain sanan «on» pois.

**Otsikko vaihtui:** luukku 11 on nyt **«Voiko kaikkea punnita?»** (Marko vaihtoi lukukäsikirjoituksessa, äänitteessä sama). `kasikirjoitus.md` päivitetty, samoin Markon muut tekstimuutokset (Basso tönäisi robottia kevyesti, «vaa'allasi», «jäi miettimään tätä. Ja lopulta…», «Tehtaassa kaikki eivät…», «Nimittäin tehtaan nurkassa… toisilleen», robotti «yritti ymmärtää, mitä tehtaassa juuri nyt tapahtuu, ja mitata…»). **Aja `tyokalut/tarina.py`**, jotta `tarina.js` päivittyy. Värityskuva 11 tehty uudelleen uudella otsikolla.

**Testi:** `?paiva=11` puhelimella ääni päällä: a soi, ohjeääni soi, jokaisen kierroksen jälkeen robotin yhtälö kuuluu kokonaisena ilman katkenneita tavuja, b soi tehtävän jälkeen kokonaan, koukku.

### P93 (11.12.2026 klo 7.15): luukku 11 puhelintestin jälkeen

Marko 7.11 (kuvakaappaus 390 leveä, kierros 2): «Näissä olisi kaikissa hyvä olla sanottuna se, että esim. katkarapu ja kaksi tuntematonta. Otsikko on suhteessa tosi iso tässä kuvassa ja samaan aikaan symbolikielet ovat puristuksissa vaan alla. Kun täytteen on painanut, niin se voisi muuttua valituksi myös tuolla alhaalla … Samalla sitä tuplatäytteisyyttä ei tule kokeiltua … Valmiit pizzat ei osu niihin laatikoihin, jotka on siellä vaakakupissa. Se on nyt niin huomaamaton, että sitä ei edes oikein näe.»

**A. Toive sanotaan ja näytetään jokaisen kierroksen alussa.**
1. **Kupla:** tunnettu täyte TÄYSVÄRISENÄ (nyt haalea) ja sen perään yhtä monta kysymysmerkkiruutua kuin tuntemattomia täytteitä: «🦐 ? ?». Kysymysmerkkiruudut samaa muotoa kuin yhtälön tyhjät paikat, jotta lapsi näkee, että ne ovat samat asiat.
2. **Ääni:** robotti sanoo toiveen ääneen. Tiedostot `tehtava-11-kierros-1/2/3.m4a` (Marko äänittää, koordinaattori leikkaa):
   - kierros 1: «TOIVE PAINAA KYMMENEN. KAKSI TÄYTETTÄ. ANANAS JA YKSI TUNTEMATON.»
   - kierros 2: «TOIVE PAINAA KAHDEKSAN. KOLME TÄYTETTÄ. KATKARAPU JA KAKSI TUNTEMATONTA.»
   - kierros 3: «TOIVE PAINAA KYMMENEN. KOLME TÄYTETTÄ. TOMAATTI JA KAKSI TUNTEMATONTA.»
   Järjestys: ohjeääni `tehtava-11-1` → `tehtava-11-kierros-1`. Seuraavat kierrokset alkavat kierroksen äänellä, kun uusi laatikko on istunut kuppiin. Sama lause tekstinä robotin repliikkinä kuplan alla (aikuiselle), pienellä.
   Siihen asti, kun tiedostot ovat olemassa, kierros toimii ilman ääntä (P72 tapaan: puuttuva ääni ei pysäytä).

**B. Mittasuhteet: ohje pienemmäksi, symbolikieli isommaksi.**
1. Tehtävän ohjeteksti on nyt 4 riviä jättikokoa. Koko samaksi kuin muiden luukkujen tehtäväohjeissa leipätekstinä, korkeintaan 2–3 riviä 390 leveänä.
2. Apurivi «Napauta täytettä uudelleen, jos haluat ottaa sen pois.» pois näkyvistä (C tekee sen tarpeettomaksi; ruudunlukijalle saa jäädä).
3. Yhtälöt isommiksi ja väljemmiksi: nykyinen yhtälö vähintään 1,5-kertaiseksi nykyisestä, valmiit yhtälöt (vihreät) yhtä isoiksi kuin nykyinen tai lähes, ja kunnon väli rivien ja täytenappien välissä.
4. Vaaka saa pienentyä sen verran, että kupla, vaaka, yhtälöt ja täytenapit mahtuvat 390 × 664:ään ilman vieritystä. Tarkista myös 360 × 640.

**C. Täytenappi näyttää valinnan.**
1. Napautettu täyte: nappi muuttuu valituksi (kultainen reunus ja täyttö, sama kuin muualla kalenterissa käytetty valittu-tila). Uusi napautus poistaa täytteen kupista ja valinnan napista.
2. Kuplan tunnettu täyte on kupissa alusta asti ja sen nappi on valittu ja lukittu (ei poistu).
3. Koska nappi on joko valittu tai ei, tuplatäytettä ei voi yrittää. Tuplatäytteen erillinen käsittely saa jäädä varmistukseksi, mutta lapsi ei näe sitä.
4. ⛔ Ei «väärin»: liikaa täytteitä tai väärä summa, vaaka keikahtaa kuten nyt.

**D. Valmis pizza menee näkyvästi laatikkoon.**
1. Kun vaaka on tasapainossa ja robotti on lukenut yhtälön: täytteet nousevat oikeasta kupista pizzapohjalle vaa'an keskelle (iso, vähintään vaa'an leveyden kolmannes), pizza paistuu (hehku noin 0,8 s), liukuu vasemman kupin laatikkoon, ja laatikon kuva vaihtuu onnelliseksi laatikoksi pizzan kanssa. Pito 1,5 s. Sitten laatikko poistuu ja seuraava istuu kuppiin.
2. Kuvat `luukku-11-laatikko-1-pizza.webp` (ananas + rucola), `-2-pizza` (katkarapu + oliivi + tomaatti), `-3a-pizza` (tomaatti + oliivi + rucola), `-3b-pizza` (tomaatti + ananas + katkarapu): koordinaattori tekee. Siihen asti koodattu pizza laatikon päällä kelpaa, kunhan se on iso ja keskellä huomiota.
3. ⛔ Kuuntelutilassa seuraava kierros tai tarina ei ala ennen kuin pizza on laatikossa.

**Testi:** 390 × 664 ja 360 × 640 kosketuksella, kaikki kolme kierrosta, myös kierroksen 3 kumpikin ratkaisu.

### P94 (11.12.2026 klo 7.40): käsikirjoitussääntö, tehtävä keskelle, loppu enintään noin 2 min

Marko 7.38: «kun käsikirjoitetaan, niin koitetaan pitää se loppukin n. 2 min pituisena, ettei jakso turhaan veny liikaa. Tai että se olisi enemmän keskellä se tehtävä. En usko, että tuo keinotekoinen katkaisu ja jatka-napin lisääminen oikeasti auttaa.»

- **Sääntö käsikirjoitukseen:** tehtävän jälkeinen tarina (koukkua lukuun ottamatta) enintään noin 2 min. Tavoite on, että tehtävä on jakson keskivaiheilla, ei alussa.
- ⛔ Pitkää loppua ei korjata keinotekoisella katkaisulla ja jatka-napilla. Korjaus tehdään käsikirjoituksessa.
- Luukku 11 jää nykyiselleen (loppu 3 min 4 s, äänitetty). Ei muutoksia Codelle.
- **Arvio muista luukuista** (käsikirjoituksen sanamäärä, luukun 11 äänitteen tahti noin 1,4 sanaa/s): luukut 12–23 loput 0:10–0:50, eli sääntö täyttyy. Poikkeama on luukku 24: viimeinen osa noin 3:20. Tarkistetaan, kun luukkua 24 käsitellään. Luukun 18 alku noin 2:40 on pitkä alku, tarkistetaan samalla periaatteella.

### P95 (11.12.2026 klo 20.40): luukku 12 = venttiilit ja uuni, «täsmälleen yhdeksän», savu vie aina kaksi

Marko 20.26: «onko se nyt vain että viisi pitää avata?» 20.27: «Miksi basso sen sanoo, jos ajatus on, että lapsi sen hoksaa?» 20.28: «Jos minä olisin lapsi, niin varmaan avaisin kaikki, jos se on mahdollista.» 20.32: «Tee tuollainen suunnitelma codelle.»

**Ajatus:** lapsi ei vain laske puuttuvaa määrää. Hän kokeilee, näkee mitä ahneuden savu tekee, ja suunnittelee etukäteen. Kukaan ei kerro sääntöä. Tarina kertoo vain, että uuni tarvitsee **täsmälleen** yhdeksän avointa venttiiliä (liian vähän: sammuu, liian monta: ylikuumenee). Savun sääntö (se jäädyttää aina kaksi viimeksi avattua venttiiliä) on lapsen hoksattava.

**Tehtävä (Code).** Luukku 18 käyttää samaa `TEHTAVAT.avaa`-koneistoa. ⛔ Luukku 18 ei saa muuttua. Jos luukun 12 uusi kulku ei mahdu siihen siististi, tee luukulle 12 oma tila tai oma funktio.
1. **Alkutila:** 12 venttiiliä ruudukossa 4 × 3, neljä auki (samat kohdat kuin päiväkuvassa: ylärivin 1. ja 4., alarivin 1. ja 3.). Alussa auki olevia ei voi sulkea (kuten nyt).
2. **Lapsi avaa ja sulkee:** napautus avaa suljetun venttiilin (neljänneskäännös, kuten nyt). Lapsen itse avaaman voi napauttaa kiinni. Ei laskuria, ei «vielä X».
3. **Uuni:** venttiilien alla uuni ja sen kyljessä lämpömittari, jonka asteikko on 0–12 ja vihreä alue täsmälleen kohdassa 9 (sininen alla, punainen yllä). Ei numeroita mittarissa. Kun lapsi on avannut vähintään yhden venttiilin, uuni sykkii kevyesti: napauttamalla uunia käynnistetään yritys. (Ruudunlukijalle nappi «Käynnistä uuni».)
4. **Yritys:** violetti savu leijuu vasemmalta (lukituista säkeistä) venttiilien yli, ja **lapsen kaksi viimeksi avaamaa** venttiiliä jäätyvät violettiin jäähän ja kääntyvät kiinni (jos lapsi avasi vain yhden, jäätyy se yksi). Sitten mittarin neula nousee avointen venttiilien määrään.
   - **alle 9:** neula jää siniselle, uunin liekit hiipuvat, uuni yskäisee (köh). Liian kylmä.
   - **yli 9:** neula punaiselle, höyry pihisee uunin raoista, pizzan reuna tummuu hetkeksi. Liian kuuma.
   - **täsmälleen 9:** neula vihreälle, liekit muuttuvat violetin jäisistä oransseiksi ja uuni hehkuu. Valmis.
   Epäonnistuneen yrityksen jälkeen (noin 1,5 s) jää sulaa ja venttiilit palaavat alkutilaan (neljä auki). Jokainen yritys alkaa samasta kohdasta.
5. ⛔ Ei «väärin», ei «yritä uudelleen» -tekstiä. Maailma vastaa: kylmä tai kuuma näkyy uunista ja mittarista.
6. **Apu:** kolmannen epäonnistuneen yrityksen jälkeen Poksin repliikki (teksti ja ääni `tehtava-12-apu`): «Katso, savu jäädyttää aina kaksi.» ⛔ Apu ei kerro, montako avataan. Kalenterin tavallinen «Poksi tekee» -apu toimii kuten muissa luukuissa.
7. **Ohjeääni** `tehtava-12-1`: «Avaa venttiileitä ja käynnistä uuni napauttamalla sitä.» Kuittaus «Uuni käynnistyi.», kuittausApu «Poksi käynnisti uunin.»
8. **Kuvat:** koordinaattori tekee `luukku-12-uuni-kylma.webp` (violetit jäiset liekit) ja `luukku-12-uuni-lammin.webp` (oranssit liekit) sekä `luukku-12-venttiili-jaassa.webp` (venttiili violetin jään peitossa, sama koko kuin `luukku-12-runko.webp`). Siihen asti: uuni päiväkuvan rajauksena ja jää CSS-huurteena. Mittari ja savu koodataan.
9. **Testi:** 360 × 640 ja 390 × 664 kosketuksella, vieritettävä ja ruututila. Venttiilit, uuni ja mittari näkyvät yhtä aikaa ilman vieritystä. Kokeile: viisi auki (7, kylmä), kaikki auki (10, kuuma), yksi auki, seitsemän auki (9, valmis), avaa ja sulje samaa venttiiliä, kolme epäonnistumista (Poksin apu). Tarkista luukku 18 ennallaan.

**Tarina** muuttuu samalla: «vähintään yhdeksän» → «täsmälleen yhdeksän», ja kysymys «Montako pitäisi vielä avata?» poistuu (se ohjaisi laskemaan viisi). Marko kirjoittaa luukun 12 tekstin lukukäsikirjoituksessa, koordinaattori vie sen `kasikirjoitus.md`:hen. Äänitettävät: `tehtava-12-1`, `tehtava-12-apu`.

**Kuvat luukkuun 12 (koordinaattori):** päiväkuva tehdään uudelleen (Basso ja Poksi eivät ole oikean näköisiä, Bassolta puuttuu lyhty, uunissa tavalliset liekit, lukoista ei tule savua). Jälkeen-kuva puuttuu kokonaan. Lisäksi tehtävän kolme kuvaa, värityskuva ja somekuvat.

### P96 (11.12.2026 klo 21.45): luukku 12, tehtävä kuvitetuksi näkymäksi (korvaa P95 kohdan 8 kuvat)

Marko 21.26: «Ainakin äsken ne oli kaikki saman näköisiä eikä siitä tiedä milloin venttiili on auki ja milloin kiinni.» 21.28 (kuvakaappaus 390 leveä): «Tämä on nyt tehtävänä aivan todella ruma eikä tästä ymmärrä yhtään mitä pitäisi tehdä tai mitä tuo kuvitus tarkoittaa.»

Syyt: venttiilit ovat kaikki samaa kultaa (tila vain kahvan asennosta), uuni on päiväkuvan värjätty rajaus, mittari on selittämätön väripalkki. **Tehtävä tehdään yhdeksi kuvitetuksi näkymäksi**, joka näyttää samalta kuin päiväkuva. Koneisto (P95: täsmälleen yhdeksän, savu vie kaksi viimeksi avattua, paluu alkutilaan, apu kolmannen jälkeen) pysyy ennallaan.

**Kuvat** (koordinaattori, `julkinen/joulu/kuvat/`):
- `luukku-12-tausta-kylma.webp`, `luukku-12-tausta-lammin.webp`, `luukku-12-tausta-kuuma.webp`: sama näkymä 1024 × 1536 (pystykuva), vain uunin liekit vaihtuvat: violetit jäiset, lämpimät oranssit, ylikuumentunut punainen ja höyryä. Kuvissa on tehtaan seinä, kultainen venttiilitaulu, jossa 12 tyhjää koloa, uuni ja pyöreä mittari ilman neulaa.
- `luukku-12-venttiili-kiinni.webp` (huurteinen harmaansininen), `-auki.webp` (kultainen, hehkuu), `-jaassa.webp` (violetin jään sisällä): 512 × 512, läpinäkyvä tausta. Venttiilin oma kehä on täsmälleen kuvan keskellä ja sen halkaisija on puolet kuvan leveydestä; ympärillä on tilaa jääpuikoille, hehkulle ja savulle (⛔ älä rajaa kuvaa ympyräksi tai neliöksi).
- `luukku-12-viisari.webp`: 512 × 512, läpinäkyvä tausta, kultainen viisari osoittaa suoraan ylös, nivelen keskipiste täsmälleen kuvan keskellä (ChatGPT:n kuva, ei koodattu viiva).
- ⛔ Vanhat `luukku-12-runko.webp` ja `luukku-12-vipu.webp` eivät ole enää käytössä luukussa 12. Uunin rajaus päiväkuvasta ja värisuodatin poistuvat.

**Mitat taustakuvassa (osuuksina kuvan leveydestä W ja korkeudesta H):**
- Kolojen keskipisteet: x = 0,186 · 0,396 · 0,604 · 0,814 W; y = 0,224 · 0,361 · 0,500 H. Kolon kultaisen renkaan halkaisija noin 0,187 W. Venttiilikuva keskelle koloa, kuvan leveys 0,374 W (= 2 × renkaan halkaisija), jolloin venttiilin kehä peittää kolon renkaan kokonaan. Kuvat saavat mennä naapurin päälle läpinäkyviltä osiltaan.
- Mittarin keskipiste (neulan nivel) noin x = 0,778 W, y = 0,754 H. Kultainen kehä noin 0,38 W. Asteikko: sininen vasemmalla (lumihiutale), vihreä ylhäällä (pizzapala), punainen oikealla (liekki).
- Uuni: vasen alaneljännes, noin x 0,02–0,58 W, y 0,62–0,88 H. Uunia napauttamalla käynnistetään yritys; napautusalue koko uuni.

**Code tekee:**
1. Tehtävän alue on taustakuva koko leveydeltä (ei kermanväristä korttia sen takana), venttiilit asetetaan koloihin, ja uunikuva vaihtuu tilan mukaan: kylmä alussa ja epäonnistumisessa liian vähällä, kuuma kun yli 9, lämmin kun täsmälleen 9.
2. Venttiilin tila näkyy kuvasta: kiinni = huurteinen, auki = kultainen. Alussa neljä kultaista samoissa kohdissa kuin päiväkuvassa (ylärivin 1. ja 4., alarivin 1. ja 3.). Savun jäädyttämät = violetti jää. Napautus vaihtaa kuvan (pieni kiertymis- tai välähdysanimaatio sallittu).
3. **Neula:** `luukku-12-viisari.webp` mittarin keskelle (nivel kohtaan x 0,778 W, y 0,754 H), kuvan leveys 0,32 W, kierto kuvan keskipisteen ympäri. ⛔ Ei koodattua viivaa (Marko 21.35: kuvat ChatGPT:ltä, kuten on sovittu). Kulma pystysuorasta: 9 → 0° (vihreä); alle 9 → −45° − (8 − n)·8° (sininen; 8 → −45°, 4 → −77°); yli 9 → +45° + (n − 10)·15° (punainen; 10 → +45°, 12 → +75°). Neula kääntyy pehmeästi yrityksen jälkeen. Tarkista kulmat taustakuvan värialueita vasten ja säädä, jos rajat ovat eri kohdissa.
4. Savu: violetti savu leijuu taulun yli vasemmalta ja kaksi viimeksi avattua muuttuvat jäiksi, kuten P95:ssä.
5. Uuni sykkii kevyesti (hehku), kun lapsi on avannut vähintään yhden venttiilin, jotta lapsi näkee, mitä napauttaa.
6. Ohjeteksti pysyy: «Avaa venttiileitä ja käynnistä uuni napauttamalla sitä.» Ei muuta tekstiä tehtäväalueelle.
7. Testi 390 × 664 ja 360 × 640: koko näkymä näkyy kerralla, venttiilien tila erottuu yhdellä silmäyksellä, uuni ja mittari näkyvät.

### P97 (11.12.2026 klo 21.45): luukku 12, savu näkyvä kuvana ja kertojan repliikki ensimmäisellä kerralla

Marko 21.43: «Pitäisikö siihen luukun 12 tehtävään lisätä joku kertojan ääni, joka kertoo että mitä se ahneuden savu tekee? Näkyykö se ahneuden savu jollain animaatiolla, miten se tulee ja jäädyttää?» 21.44: «Kylläkylläkyllä» (koordinaattorin ehdotukseen).

**Code tekee:**
1. **Savu kuvana:** `luukku-12-savu.webp` (violetti savupilvi, läpinäkyvä tausta, ChatGPT:n kuva). ⛔ Ei koodattua savua. Kun lapsi napauttaa uunia, pilvi liukuu sisään taulun vasemmasta reunasta (lukitut säkit ovat tarinassa vasemmalla), leijuu venttiilien yli, pysähtyy hetkeksi kahden viimeksi avatun päälle, ne muuttuvat violetiksi jääksi (`-jaassa.webp`), ja pilvi haihtuu. Yhteensä noin 1,5 s. Vasta sen jälkeen viisari kääntyy ja uuni vaihtaa kuvaa.
2. **Kertoja** `tehtava-12-savu`: «Voi ei! Ahneuden savu jäädytti venttiilejä.» Soi vain ensimmäisellä kerralla, kun savu jäädyttää. Teksti samoin ensimmäisellä kerralla (pieni rivi tehtäväalueen alla). Myöhemmillä kerroilla ei repliikkiä.
3. ⛔ Repliikki ei kerro määrää eikä sitä, mitkä venttiilit jäätyvät: lapsen pitää hoksata sääntö itse. Poksin apu (`tehtava-12-apu`) kolmannen epäonnistumisen jälkeen pysyy.
4. Puuttuva äänitiedosto ei pysäytä tehtävää (P72).

Äänitettävät luukkuun 12: `luukku-12-a`, `tehtava-12-1`, `tehtava-12-savu`, `tehtava-12-apu`, `luukku-12-b`, `luukku-12-koukku`.

### P98 (11.12.2026 klo 22.00): tarinan kaari 13–24, Pahvin kasvutarina pidemmäksi ja huipennus luukkuun 22

Marko 21.52: «Miten jännitys nyt nousee tarinan edetessä kohti viimeistä luukkua mentäessä? … Mikä on se koko tarinan loppuhuipennus?» 21.54: «Lapsihan avasi sen holvin siinä jakson lopussa.» (luukun 4 lisätehtävä) 21.55: «Mikä on se kyllin iso syy, että koko tehdas taas jäätyisi?» 21.56: «Pahvia on tässä pidetty pahana koko tarinan alun ajan, niin voidaanko me muka sitä nyt heti puolessa välissä paljastaa, että se onkin hyvä? Minusta ei. Pidetään sitä edelleen pahana. Se on vähän kuin kaunotar ja hirviö -elokuvan hirviö … kasvutarina.» 22.00: «se Pahvin kasvutarina pitää olla pidempi kuin se nyt on … ei se voi näin lässähtää.»

**Ongelma nykyisessä käsikirjoituksessa:** pääkonflikti ratkeaa luukussa 18 ja Pahvi paljastuu hyväksi jo luukuissa 14–16 («Pelastin sen»). Luukut 19–24 ovat ilman todellista uhkaa.

**Päätetty kaari:**
- **Pahvi ei ole salaa hyvä.** Pahvi on katkeroitunut perustaja, joka on itsekin kadottanut sydämensä: hän vei reseptin, koska «te ette ansaitse sitä», ja on tarinan suurin hamstraaja. Hänen sydämensä on haalistunut, koska hänkin lakkasi jakamasta. Kasvutarina kuin Kaunottaren ja hirviön hirviöllä: Basso ja Poksi auttavat häntä näkemään hyvyyden. Muutos tapahtuu vasta huipennuksessa.
- **14:** Pahvi paljastuu tylyksi ja kärttyisäksi perustajaksi («Ja katsokaa, mitä siitä tuli»). Poksi huomaa haalistuneen sydämen.
- **15:** historia katkerana muistona: sopimus, laskeminen, Pahvi unohdettiin.
- **16:** resepti: «Minä otin sen.» Pahvi ei anna sitä. (Repliikki «Pelastin sen» poistuu.)
- **17:** resepti luetaan, mutta Pahvi kieltäytyy tulemasta mukaan; sydän välähtää vain hetkeksi.
- **18:** huhut selviävät ja suurin osa säkeistä avataan, mutta uhka jää: Pahvi ja resepti puuttuvat, ja yksi lukko jää kiinni (ne kaksi apinaa, jotka lukitsivat ensimmäisinä luukussa 11). Lämpö palaa vain osittain.
- **19:** ensimmäinen särö: Basso kysyy Pahvilta, millaisen pizzan hän haluaisi. Kukaan ei ole kysynyt vuosiin.
- **20–21:** Pahvi auttaa nurisen (esim. näyttää vanhan reen). Joka luukussa pieni merkki, että kylmä kasvaa ja joulu lähestyy.
- **22, HUIPENNUS:** P1-ZZ4: «TILAUKSIA ON ENEMMÄN KUIN PIZZOJA» (ensimmäistä kertaa toiveita myös tehtaan ulkopuolelta). Huhu paisuu rikkinäisen puhelimen tapaan: «kaikille ei riitä» → «pizzat loppuvat» → «joulu on peruttu». Kaikki piilottavat ja lukitsevat pizzansa yhtä aikaa, syntyy suurin savumyrsky, koko tehdas jäätyy, uuni sammuu ja lyhty himmenee. Käänne: Basso antaa neljä säästämäänsä palaa, lyhty leimahtaa, muut seuraavat, viimeinen lukko aukeaa (NAKS), ja viimeisenä Pahvi tuo reseptin yhteiselle pöydälle («Anna jotakin omastasi»). Pahvin sydän syttyy, myrsky hajoaa.
- **23–24:** kuten nyt; luukussa 24 «Pahvi katsoi vanhaa, paikattua sydäntään» saa täyden merkityksen.
- **Korjattava ristiriita:** luukussa 22 pizzamiljonäärin repliikki «Muistin koodin heti … Se oli kolme» poistuu, koska lapsi on voinut avata holvin jo luukun 4 lisätehtävässä.

Koordinaattori tekee muutokset lukukäsikirjoitukseen ehdotuksina luukku kerrallaan (14 → 24) ja vie hyväksytyt `kasikirjoitus.md`:hen. Tehtävät pysyvät, ellei erikseen sovita.

### P99 (11.12.2026 klo 23.10): luukku 12, äänitteet, teksti äänitteen mukaiseksi, uusi jälkeen-kuva

1. **Äänitteet valmiit** (commit `5c6550b`, nauha `00086`, leikkaus `aanet/jaot12.json`): `luukku-12-a`, `tehtava-12-1`, `tehtava-12-savu`, `tehtava-12-apu`, `luukku-12-b`, `luukku-12-koukku`. Kaikki noin −18,5 LUFS. `tehtavat.js` käyttää jo nimiä `tehtava-12-savu` ja `tehtava-12-apu`.
2. **Teksti äänitteen mukaiseksi:** `kasikirjoitus.md` luukku 12 on kirjoitettu kokonaan uudelleen lukukäsikirjoituksen ja äänitteen mukaan (vanha versio uunista lennähtävästä valokuvasta on poissa). Kaksi tarinalohkoa: a ennen LAPSEN VUOROA, b sen jälkeen. **Aja `tyokalut/tarina.py`**, jotta `tarina.js` päivittyy. Tarkistus: OK (24 luukkua, 26 lapsen vuoroa).
3. **Jälkeen-kuva vaihtui** (commit `9700eca`): Basson housut luonnolliset, venttiilitaulu sama kuin päiväkuvassa ja tehtävässä (4×3, yhdeksän kultaista, kolme jäässä), valokuvassa nuori laatikko punaisella poskisydämellä, pizza ja kolme iloista apinaa. Tiedostonimi ennallaan.
4. Testaa luukku 12 kokonaan 390×664 ja 360×640: äänet a → tehtävä (ohje, savu ensimmäisellä kerralla, apu kolmannen epäonnistumisen jälkeen) → jälkeen-kuva → b → koukku.

### P100 (12.12.2026 klo 12.10): luukku 13, tehtävä = P1-ZZ4:n ohjelmointi huoltokäytävässä (Marko hyväksyi idean, mekaniikka kokeilussa)

Korvaa nykyisen valintatehtävän (reitit 3+4+5 vs. 6+3). Karttaa ei ole. Marko hylkäsi kartan, pelkän labyrintin ja «lyhin reitti» -version, koska niissä ei ollut aitoa selvitettävää.

1. **Tarina:** sankarit löytävät hylätyn huoltokäytävän, joka on liian pimeä ja kylmä kulkea. P1-ZZ4:n otsalamppu valaisee, mutta robotti liikkuu vain tarkoilla käskyillä: «– ANNA KÄSKYT. SUUNTA JA ASKELMÄÄRÄ.» Maali on seinän pieni sydän, josta tarina jatkuu kuten ennen («Reitti johti suoraan seinään… Naps!»). Lukukäsikirjoituksen teksti tulee ehdotuksina erikseen.
2. **Mekaniikka (Marko hyväksyi 12.12. klo 12.13):** laattalattia 6 × 8, lähtö vasen alakulma, maali ylärivi. Esteinä jääpaakkuja ja savuputkia. Käsky annetaan kahdessa vaiheessa, ja kerrallaan näkyy vain toinen: (a) «Mihin suuntaan robotti menee?» ja neljä nuolta (↑ ↓ ← →, ruudun suunnat); nuolen napautus vie nuolen heti käskyriville vilkkuvaksi keskeneräiseksi käskyksi «↑?» (lapsi yritti testissä liu'uttaa nuolta riville, joten nuolen pitää näkyvästi siirtyä sinne); (b) nuolet vaihtuvat numeroihin 1–6 ja kysymykseen «Montako askelta ↑ ?», numero valmistaa käskyn ja nuolet palaavat. «Vaihda suunta» tai keskeneräisen käskyn napautus perää suunnan. Valmiin käskyn napautus poistaa sen. Enintään 6 käskyä. Käynnistä ajaa listan askel kerrallaan (noin 0,38 s/askel), käynnissä oleva käsky korostuu. Esteeseen tai seinään osuminen: «TÖRMÄYS… PALAAN ALKUUN.», lista jää näkyviin korjattavaksi. Lista loppuu ennen maalia: «OHJELMA LOPPUI. EN OLE PERILLÄ.» Maaliin osuminen lopettaa heti. Kolmannen epäonnistumisen jälkeen Poksi näyttää ensimmäisen käskyn (↑4). Ei vetämistä. Kokeiluversion koodia saa käyttää pohjana.
3. **Kokeiluversio (koordinaattori):** https://claude.ai/artifact/FsnPbstLgHDfQaVCCPxmV7 , ilman kuvitusta. Yksi ratkaisu: ↑4 →4 ↑3; muitakin on.
4. **Kuvat valmiit (ChatGPT, Marko näki ne kokeiluversiossa 12.12.):** `julkinen/joulu/kuvat/`
   - `luukku-13-lattia.webp` (1024 × 1536): ylhäällä jäinen seinä, alla 6 × 8 laattaa. **Laattaruudukon alue kuvassa:** vasen 0,88 %, leveys 98,42 %, ylä 14,5 %, korkeus 85 % kuvan mitoista; ruudut jakavat alueen tasan (6 saraketta, 8 riviä). Mitattu laattojen saumoista, heitto alle 5 px.
   - `luukku-13-jaa.webp` ja `luukku-13-putki.webp` (512, läpinäkyvä): esteet, piirretään ruudun keskelle noin 88 % ruudun leveydestä.
   - `luukku-13-robotti.webp` (512, läpinäkyvä): P1-ZZ4 ylhäältä otsalamppu päällä, ruudun kokoisena (noin 105 %), liikkuu ruutu kerrallaan (siirtymä noin 0,3 s).
   - `luukku-13-sydan.webp` (512, läpinäkyvä): seinän sydänpainike maalisarakkeen yläpuolella seinäkaistassa: keskikohta x = 0,88 % + 98,42 % × 4,5/6, y = 7,2 %, leveys 11 % kuvan leveydestä.
   - Maaliruutu (ylärivi, sarake 5 vasemmalta) hehkuu kultaisena, kuljetut ruudut jäävät hehkumaan heikosti. Törmäysruutu välähtää punaisena.
   - Taso: `....M.` / `.J.S..` / `J..S.J` / `......` / `.JS.J.` / `......` / `..J..S` / `A.J...` (J jää, S savuputki, M maali, A lähtö). Kokeiluversion koodissa sama.
   - Lähdekuvat: kalenterikansio `kuvitukset/door_13_tehtava_*.png`.
   - **Törmäyskuvat (Marko hyväksyi 12.12. klo 17.56):** `luukku-13-robotti-liukas.webp` (robotti selällään, pizzapalat kiertävät päätä) jääpaakkuun osuessa ja `luukku-13-robotti-jaassa.webp` (robotti huurtunut, jääpuikot viiksissä) savuputkeen osuessa. Robotti siirtyy törmäysruutuun, kuva vaihtuu, ruutu välähtää punaisena, noin 1,6 s, sitten robotti palaa alkuun tavallisena. Seinään osuessa ei erikoiskuvaa.
   - **Jälkeen-kuva:** `luukku-13-jalkeen.webp` (900 × 1350): robotti sydänseinän edessä, Basso ja Poksi hehkuvalla polulla. Näytetään noin 0,9 s maaliin pääsyn jälkeen koko ruudulle, kuten muissa luukuissa, ja tarina jatkuu b-osalla napautuksesta.
5. **Teksti:** `kasikirjoitus.md` luukku 13 kirjoitettu uudelleen (kartta pois, huoltokäytävä, robotti kulkee edellä, sydän seinässä). Lukukäsikirjoituksessa samat ehdotuksina, Marko hyväksyy ja voi vielä muuttaa. **Aja `tyokalut/tarina.py`.** Tarkistus: OK (24 luukkua, 26 lapsen vuoroa).
6. **Äänitteet (Marko äänittää myöhemmin):** `luukku-13-a`, `tehtava-13-1` (ohje: «Anna robotille käskyt. Valitse ensin suunta ja sitten askelten määrä. Kun käskyt ovat valmiit, paina Käynnistä.»), `tehtava-13-tormays` («TÖRMÄYS. PALAAN ALKUUN.»), `tehtava-13-kesken` («OHJELMA LOPPUI. EN OLE PERILLÄ.»), `tehtava-13-apu` (Poksi: «Katso! Ensin neljä askelta ylös.», vasta kolmannen epäonnistumisen jälkeen), `luukku-13-b`, `luukku-13-koukku`. Tehtävä toimii ilman ääniä tekstinä (kuten kokeiluversiossa), äänet soivat kun tiedostot ovat olemassa.
7. **Code:** toteuta tehtävä P100:n ja kokeiluversion mukaan, kuvat kohdan 4 mitoilla, ja testaa 390 × 664 ja 360 × 640. Koko lauta ja käskypaneeli mahtuvat ruudulle ilman vieritystä (kokeiluversiossa 360 × 640 ei vielä mahdu: pienennä lautaa tai kysymysriviä).

### P101 (12.12.2026 klo 19.45): luukku 13, lauta selvästi isommaksi (Marko testasi puhelimella)

Marko 19.34 (kuvakaappaus iPhonesta): «Kartan pitää olla selkeästi isompi, jotta tuota pystyy pelaamaan.» Nyt lauta on noin 160 px leveä, eli vain puolet kortin leveydestä, ja laatat ovat liian pieniä. Tavoite: **lauta kortin koko sisäleveydellä** (390 px puhelimella noin 290 px, laatta noin 48 px), ja kaikki mahtuu ruudulle ilman vieritystä 390 × 664 ja 360 × 640.

1. **Lauta täyteen leveyteen:** leveys = min(kortin sisäleveys, (näkyvä korkeus − ohjainten korkeus) × kuvasuhde). Pienennä kortin sivupehmusteita tehtävänäkymässä.
2. **Seinäkaista matalammaksi:** näytä lattiakuvasta vain alaosa alkaen y = 8 % (ruudukko alkaa 14,5 %:sta, joten seinää jää noin 6,5 %). Sydän (`luukku-13-sydan.webp`) siirtyy jäljelle jäävän seinäkaistan keskelle maalisarakkeen kohdalle, ja se saa ulottua vähän ylimmän laattarivin päälle.
3. **Robotin repliikki puhekuplaksi laudan päälle** (yläreunaan, laattojen päälle puoliläpinäkyvänä), ei omaksi riviksi laudan alle.
4. **Ohjaimet kahdelle riville:**
   - rivi 1: käskylista; viimeisenä pieni ⌫-nappi (poistaa viimeisen tai keskeneräisen käskyn). Käskyn napautus poistaa sen kuten ennen.
   - rivi 2: suuntavaiheessa neljä nuolta + Käynnistä samalla rivillä; määrävaiheessa numerot 1–6 + Vaihda suunta (Käynnistä piilossa, koska käsky on kesken).
   - «Tyhjennä» pois (⌫ ja käskyn napautus riittävät).
   - Kysymys («Mihin suuntaan robotti menee?» / «Montako askelta ↑ ?») pienenä rivinä ohjainten yläpuolella.
5. **«Ohita tehtävä»** pienemmäksi tekstilinkiksi, joka saa jäädä ruudun alle vieritettäväksi.
6. Kosketuskohteet vähintään 44 px. Testaa 390 × 664 ja 360 × 640: lauta, käskylista, nuolet ja Käynnistä näkyvät kerralla.

### P102 (12.12.2026 klo 21.40): luukut 13 ja 14, käsikirjoitus lukukäsikirjoituksen mukaiseksi; luukun 14 uusi tehtävä

1. **Luukku 13:** `kasikirjoitus.md` vastaa nyt lukukäsikirjoitusta (Marko hyväksyi): portaat jäässä, P1-ZZ4:n sulanut muisti muistaa huoltokäytävän ja johdattaa heidät alkuperäisen kuljetushihnan päähän ruosteiselle luukulle; Basso tunnistaa narinan äänestä; koukut vaihdettu. Lukukäsikirjoitukseen lisätty tehtävän kuvat (lauta ja törmäyskuvat) sekä uusi päiväkuva (`luukku-13.webp`, commit `7d0a76e`).
2. **Luukku 14 (P98:n mukainen uusi rakenne, Marko hyväksyi tekstin):** Pahvi ei paljastu vielä hyväksi eikä perustajaksi. Vanha valokuvien järjestämistehtävä siirtyy luukkuun 15.
3. **Luukun 14 tehtävä (Codelle, korvaa vanhan valokuvatehtävän):** pöydällä vanha pizza, leikattu seitsemään palaan, ja kolme lautasta: Basson, Poksin ja Pahvin pölyinen lautanen pöydän kulmassa. Lapsi jakaa palat lautasille (vetämällä tai napauttamalla palaa ja sitten lautasta). Tehtävä onnistuu, kun kaikki seitsemän palaa on jaettu ja Basson ja Poksin lautasilla on yhtä monta. Koska seitsemän on pariton, Pahville jää aina vähintään yksi (3 + 3 + 1 tai 2 + 2 + 3 tai 1 + 1 + 5 tai 0 + 0 + 7: kaikki kelpaavat, kunhan Basso = Poksi). Kun Basso ja Poksi ovat saaneet kolme kumpikin ja yksi pala on jäljellä, Pahvin lautanen alkaa hehkua. Apu kolmannen epäonnistumisen jälkeen: Poksi kysyy «Kuka muu täällä on?» ja Pahvin lautanen hehkuu. Kuvat (pöytä, lautaset, palat, jälkeen-kuva) tulevat koordinaattorilta erikseen.
4. **Aja `tyokalut/tarina.py`.** Tarkistus: OK (24 luukkua, 26 lapsen vuoroa).

### P103 (12.12.2026 klo 21.40): ehdotus, odottaa Markon hyväksyntää: P1-ZZ4 on Pahvin hylkäämä robotti

Marko 21.36: «Miksi robotti muuten jäi matkasta?» ja 21.37: «Vai onko Pahvi hylännyt robotin sinne häkkivarastoon jostain syystä ja robotti ei halua kohdata vanhaa isäntäänsä?»

- **Ajatus:** häkkivaraston perimmäinen häkki, «jota kukaan ei tiettävästi omistanut» (luukku 9), on Pahvin. **Apinat rakensivat P1-ZZ4:n** tehtaan alkuaikoina (Marko 21.40: Pahvi ei osaa rakentaa robottia, apinat ovat taitavia rakentajia), ja robotti oli Pahvin apulainen. Kun Pahvi katkeroitui, hän sulki robotin häkkiinsä. Robotin sulanut muisti (luukut 12 ja 13) pitää sen tiedoston lukittuna, eikä robotti halua kohdata vanhaa isäntäänsä.
- **Luukku 14 (ehdotus lukukäsikirjoituksessa):** robotti pysähtyy portaiden alapäähän, valot vilkkuvat levottomasti: «EN MENE YLÖS. TIEDOSTO LUKITTU.» Basso kysyy, mikä tiedosto; robotti ei vastaa vaan peruuttaa varjoihin. Basso ja Poksi kiipeävät kahdestaan. Ei vielä paljasteta mitään.
- **Myöhemmin (ehdotus, ei vielä kirjoitettu):** paljastus luukussa 15 tai 16 (Pahvin vanhoissa valokuvissa näkyy nuori robotti Pahvin vierellä; robotti: «PERUSTAJA TUNNISTETTU»), ja sovinto Pahvin muutoksen yhteydessä (luukku 20 «P1-ZZ4 oppii kuuntelemaan» tai 22).

### P104 (12.12.2026 klo 22.00): luukut 15–22 uudelleen P98:n ja P103:n mukaan (ehdotuksina lukukäsikirjoituksessa, odottaa Markon hyväksyntää)

Marko 21.46: «Kirjoita käsikirjoitus uusiksi luukusta 15 alkaen säilyttäen draaman jännityksen.» Pahvi pysyy tylynä luukkuun 22 asti. Luukut 23–24 ennallaan.

| Luukku | Uusi sisältö | Tehtävä |
|---|---|---|
| 15 | Uusi nimi **«Kuvat keinutuolin alla»**. Valokuvat Pahvin keinutuolin alta; vanhimmassa robotti; P1-ZZ4: «PERUSTAJA TUNNISTETTU. HÄN OLI MINUN ISÄNTÄNI.»; Pahvi: «Ja katsokaa nyt, mitä siitä tuli.» «SINÄ?!» | valokuvien järjestys (oli luukussa 14) |
| 16 | Historia: sopimus, apinat rakensivat tehtaan ja robotin; laskeminen; Pahvi sulki robotin häkkiin. Basso tunnistaa paperikäärön varjon kainalosta. «Minä otin sen. Te ette ansaitse sitä.» | ensimmäisen juhlan jako 12 → 6 (oli luukussa 15) |
| 17 | Pahvi heittää revenneen reseptin pöydälle. Resepti luetaan, Basso opettelee sen ulkoa. Pahvi kieltäytyy tulemasta, jälki välähtää hetken. | reseptipalapeli (oli luukussa 16) |
| 18 | Huhut selviävät (Loota, Kansi), kokki: «Toiveen mukaan!» Säkit aukeavat, mutta kahden apinan säkki jää kiinni. «LÄMPÖTILA NOUSEE. MUTTA EI TARPEEKSI.» | lukossa olevat säkit (ennallaan, viimeinen lukko ei aukea) |
| 19 | Basso kysyy Pahvilta toivetta oven takaa; Pahvi ei kiitä, mutta keinutuoli lakkaa narisemasta. | sydänpizza (ennallaan) |
| 20 | Robotti haluaa yhden täydellisen yhdistelmän; 45 vaihtoehtoa; muisti: «ISÄNTÄ SANOI KERRAN SAMAN. KYSY ENSIN. LASKE SITTEN.» Robotti ei vielä uskalla portaita. Pakkanen kiristyy. | kahden täytteen yhdistelmät (oli luukussa 17); vanha samanarvoisuustehtävä pois |
| 21 | Pahvi nurisee portailta ja heittää rekipiirustuksen alas. Lentokoe. Lyhty lepattaa, joku kuiskaa «Riittääkö pizzoja kaikille?» | reen paikat 8 × 3 (ennallaan) |
| 22 | Huipennus: huhu paisuu, savumyrsky, tehdas jäätyy, lyhty himmenee. Basso antaa neljä palaa, muut seuraavat, kahden apinan säkki aukeaa. Pahvi tulee alas, pyytää robotilta anteeksi ja tuo reseptin pöytään, sydän syttyy. Pizzamiljonäärin koodirepliikki poistettu. | jako yhteiseltä pöydältä (ennallaan) |

Kun Marko on hyväksynyt, koordinaattori vie tekstit `kasikirjoitus.md`:hen ja nimet (`nimet.py`, otsikot) sekä kirjaa Codelle tehtävien siirrot (15, 16, 17, 20).

### P105 (12.12.2026 klo 22.00): NAAAAARSK on Pahvi itse, ei keinutuoli

Marko 21.55: «Olin ajatellut, että se on se pahvi joka narisee. Ei välttämättä se keinutuoli.» Toistuva NAAAAARSK (luukut 1, 3, 12, 13, 15) on vanhan Pahvin oma narina, kun se liikahtaa. Keinutuoli saa olla huoneessa, mutta ääni ei tule siitä. Korjattu ehdotuksina luukkuihin 13, 15 ja 19 («Ensimmäistä kertaa Pahvi ei narissut»). Kuvissa ja äänissä ei muutoksia.

### P106 (12.12.2026 klo 22.05): perustajan paljastus hitaammaksi (korvaa P104:n rivit 15–17)

Marko 21.56–21.57: «Paljastuuko se liian aikaisin edelleen se, että Pahvi on perustaja? … Ja jotenkin liian helposti.» Paljastus jaetaan kolmeen luukkuun:
- **15:** vain epäily. Robotti ei kerro mitään («TIEDOSTO LUKITTU», valot sammuvat). Pahvi kieltää: «Älkää naurattako», mutta lipsauttaa «minun kuviini». Poksi huomaa sen.
- **16:** Pahvi kertoo tehtaan tarinan kolmannessa persoonassa («yksi laatikko teki sopimuksen»). Lopussa: «Se sulki robotin häkkiin ja itsensä tänne ylös.» Basso: «Tänne ylös? Siis… SINÄ?!» Pahvi kääntää selkänsä vastaamatta.
- **17:** alussa resepti: «Minä otin sen. Te ette ansaitse sitä.» Sitten palapeli ja kieltäytyminen kuten P104:ssä.

### P107 (12.12.2026 klo 22.10): jännite nousee luukkuun 22 asti, käänne vasta siellä

Marko 22.05: «sen jännitteen pitää nousta aivan loppuun saakka, kunnes tapahtuu iso käänne. Eli käytännössä vasta 22 luukussa pitää tapahtua käänne, ja sitten on kaksi luukkua aikaa korjata kaikki.»
- **Periaate:** luukuissa 15–21 jokin pieni asia onnistuu, mutta uhka kasvaa joka kerta. Pahvi ei muutu, resepti ei tule alas, kahden apinan säkki pysyy kiinni, ja pakkanen kiristyy. Käänne (Basson neljä palaa, Pahvi tuo reseptin, sydän syttyy) tapahtuu vasta luukussa 22. Luukut 23–24 korjaavat kaiken.
- **Pakkasmittari jatkumona (ehdotukset lukukäsikirjoituksessa):** luukku 18 «LÄMPÖTILA NOUSEE. MUTTA EI TARPEEKSI.», luukku 19 «ULKOLÄMPÖTILA: MIINUS KAKSIKYMMENTÄ. JA LASKEE.», luukku 20 «MIINUS KOLMEKYMMENTÄ … JOS SAVU PALAA, TEHDAS JÄÄTYY KOKONAAN.», luukku 21 lyhty lepattaa ja joku kuiskaa «Riittääkö pizzoja kaikille?», luukku 22 savumyrsky.

### P108 (12.12.2026 klo 22.15): Pahvi pysyy julkisesti pahana luukkuun 22 asti

Marko 22.08: «Entä Pahvi? Minusta hänen pitäisi pysyä pidempään "pahana".» Pahvin julkiset pehmenemiset poistettu luukuista 16–21 (ehdotuksina):
- **16:** «Hetken Pahvin ääni oli melkein lämmin» → «Pahvi tuhahti, kuin koko muisto olisi ollut pelkkää typeryyttä.» (Samalla «meillä» → «heillä», koska Pahvi kertoo tarinan kolmannessa persoonassa.)
- **17:** sydänjäljen välähdys pois → «Pahvi ei edes katsonut häneen.»
- **19:** Pahvi ei ota pizzaa: «Viekää se pois. En minä tarvitse teidän sääliänne.» Ainoa vihje jää salaiseksi: «Kukaan ei nähnyt, että vähän myöhemmin pizza oli kadonnut oven edestä.» (Kuten luukun 14 salaa pidelty pizzapala: julkisesti tyly, salaa jotain muuta.)
- **21:** Pahvi ei auta. Reen muistaa P1-ZZ4 («MINÄ LENNÄTIN SITÄ ENNEN»), ja Pahvi kylvää epäuskoa: «Unohtakaa koko reki. … Joulu on peruttu, niin kuin kaikki sanovat.»
- **22:** ensimmäinen julkinen muutos.

### P109 (12.12.2026 klo 22.45): uusi luukku 14 «Viivoja seinässä», kohtaaminen siirtyy luukkuun 15 (ehdotuksina; korvaa P104/P106:n rivit 14–17)

Marko 22.30: Pahvi nähdään ensin salaa: «Poksi ja Basso voisivat olla vaikka piilossa ja nähdä miten Pahvi katselee tehdasta ylhäältä?» 22.32: «Se voisi olla vaikka tukkimiehen kirjanpitoa, joka sekin on tavallaan yksi lukujärjestelmä.»

| Luukku | Sisältö | Tehtävä |
|---|---|---|
| 14 «Viivoja seinässä» (uusi) | Robotti jää portaiden alapäähän («TIEDOSTO LUKITTU»). Ovi raollaan; Basso ja Poksi piiloutuvat laatikoiden taakse. Pahvi katsoo kaukoputkella tehdasta: «Taas ne riitelevät … Ihan niin kuin arvelin.» Kurottuu seinää kohti, NAAAAARSK: Basso näkee, että narina tulee Pahvin kulmista. Vetää liidulla viivan. «Viisikymmentä riitaa tässä joulukuussa. Ja joulua odotetaan vielä. Ha!» Poksi aivastaa, he pakenevat. | **tukkimiehen kirjanpito, 3 kierrosta:** seinässä 50 viivaa kolmena rivinä (10, 17, 23). K1 ylin rivi 10 (8/10/12), K2 keskirivi 17 (15/17/21), K3 koko seinä 50 (40/50/60). Lapsi valitsee luvun kolmesta. Apu: «Laske nipuittain: viisi, kymmenen…» |
| 15 «Kuka sinä oikein olet?» | Ensimmäinen kohtaaminen (entinen luukku 14). Basso ja Poksi eivät uskalla koputtaa: he istuvat portaiden alapäässä, kunnes Pahvi avaa oven itse: «Luuletteko, etten kuule aivastusta? Ylös. Nyt.» Pahvin ulkonäkö ei enää yllätä («Läheltä se näytti vielä vanhemmalta»). Sitten tyly Pahvi, 7 palaa ja 3 lautasta, valokuva, «Ulos. Molemmat.», salaa pidelty pizzapala | 7 palan jako |
| 16 «Nariseva keinutuoli» | Valokuvat tuolin alta, robotti «TIEDOSTO LUKITTU», Pahvi kieltää ja lipsauttaa «minun kuviini» (entinen 15) | kuvien järjestys |
| 17 «Varastettu resepti» | Tarina kolmannessa persoonassa → «SINÄ?!» → resepti: «Minä otin sen» → palapeli → luetaan, Pahvi ei tule (entiset 16 ja 17 yhdessä) | reseptipalapeli |

- **Pois:** ensimmäisen juhlan jakotehtävä 12 → 6 (toisti luukun 15 seitsemän palan jakoa); juhla mainitaan Pahvin tarinassa yhdellä lauseella. Entisen luukun 17 otsikko «Joulupizzan oikea resepti» ja kuva poistuvat.
- **Pahvi kirjaa vain yhtä asiaa:** riitoja, jotka hän näkee ikkunastaan (Marko 22.41). Ei joulujen laskentaa; joulupizzan katoamisvuosia ei ole käsikirjoituksessa määritelty.
- **Luukut 18–24 ennallaan.** Tiedostonimet (luukku-NN-a/b/koukku) numeroitu uudelleen lukukäsikirjoitukseen.
- **Kuvat:** entisen luukun 14 uusi päiväkuva (Pahvi keinutuolissa, pöydällä 7 palaa) on nyt luukun 15 kuva. Luukkuun 14 tehdään uusi päiväkuva (Pahvi ikkunassa kaukoputken kanssa, viivoja seinässä, Basso ja Poksi laatikoiden takana).
- Codelle tehtävämuutokset kirjataan, kun Marko on hyväksynyt tekstit.

### P110 (12.12.2026 klo 22.50): ei emojeita käyttöliittymässä; luukun 13 käynnistysnappi SVG-kuvakkeeksi

Marko 22.45 iPhone-kuvakaappauksen kanssa: «Tässä Code on nyt käyttänyt emojeita, vaikka ne on nimenomaisesti kiellettyjä.»

**Sääntö (pysyvä):** kalenterin näkyvässä käyttöliittymässä ei ole emojeita. Tämä koskee myös merkkejä, jotka puhelin piirtää emojina, vaikka koodissa ne ovat tavallisia symboleja: esimerkiksi ▶ (U+25B6), ◀, ⏹, ✂, ✅, ❤, ⭐. iPhone näyttää ▶:n harmaana emojilaatikkona. Kuvakkeet tehdään upotettuna SVG:nä (`fill="currentColor"`), ei merkkeinä. Koodin kommenteissa merkit saavat olla.

Sallitut merkit: tavalliset nuolet ↑ ↓ ← → ja ⌫, koska ne piirtyvät tekstinä (tarkistettu kuvakaappauksesta).

**Codelle, luukku 13:**
1. `tehtavat.js` noin rivi 5016: `aja.textContent = '▶'` korvataan upotetulla SVG-kolmiolla (valkoinen vihreällä napilla, samankokoinen kuin nuolet). `aria-label` ja `title` «Käynnistä» pysyvät.
2. «Ohita tehtävä» näkyy nyt isona kehystettynä nappina, joka leikkautuu kortin alareunaan. P101:n mukaan se on pieni tekstilinkki ohjainten alla, ja sen pitää mahtua kokonaan näkyviin 390×664- ja 360×640-ruudulla.
3. Käy läpi muutkin näkyvät tekstit (`textContent`, `innerHTML`, CSS `content`) ja vaihda emojit ja emojina piirtyvät merkit SVG:ksi tai pois. Hakuni löysi näkyvistä teksteistä vain tämän yhden ▶:n.

### P111 (12.12.2026 klo 23.05): luukun 14 viivatehtävä Codelle, kuvat ja luukkujen 14–17 tehtävien siirrot

Marko 22.52: «Joo, mennään näillä. Alan äänittämään. Tee kuvat.» ja «Ja ohjeet Codelle viivatehtävään.» Teksti: lukukäsikirjoituksen luukku 14 «Pahvi vetää viivoja» (P109).

**Kuvat (valmiina repossa, `julkinen/joulu/kuvat/`):**
- `luukku-14.webp` (900×1350): päiväkuva. Basso ja Poksi kurkistavat laatikoiden takaa, Pahvi seisoo parvekkeella kaukoputken ja liidun kanssa ja katsoo alas kylmenevään tehdashalliin, viivoja seinässä. (Marko 23.16: Pahvi katsoo sisälle tehtaaseen, ei ulos; pyöreä ikkuna vaihtui tekstissä parvekkeeksi.) Vanha kuva arkistossa `kuvitukset/vanhat_versiot/luukku-14_vanha_ennen_P109_*.webp`.
- `luukku-14-seina.webp` (1024×848): tehtävän lauta. Lankkuseinä ja kolme vaakalankkua, ei ikkunaa. **Liituviivat on jo koottu kuvaan** ChatGPT:n liitukuvista (`kuvitukset/door_14_liitu_*.png`, koostaja `kuvitukset/koosta_l14_seina.py`). Code ei piirrä viivoja.
  - Rivi 1 (ylin lankku): 2 viiden nippua = **10**. Lankku y 5,7–20,0 % kuvan korkeudesta.
  - Rivi 2: 3 nippua + 2 irtoviivaa = **17**. y 34,6–49,3 %.
  - Rivi 3: 4 nippua + 3 irtoviivaa = **23**. y 64,3–79,1 %.
  - Kaikilla lankuilla x 6–92 % kuvan leveydestä. Viivat alkavat vasemmalta noin 10 %:sta.
- `luukku-14-jalkeen.webp` (900×1350): Poksi aivastaa, Basso peittää hänen suunsa liian myöhään, Pahvi kääntyy parvekkeelta ovea kohti. Näytetään 0,9 s sen jälkeen, kun kierros 3 on oikein (sama kuvio kuin luukussa 13), ennen luukku-14-b:tä.
- `luukku-15.webp` (900×1350): uusi kohtaamiskuva (Pahvi keinutuolissa, pöydällä 7 palaa). Vanha arkistossa.

**Tehtävä «viivat» (luukku 14), kolme kierrosta:**
1. Lauta täyteen kortin leveyteen kuten luukussa 13 (P101). Kysytty rivi korostetaan (esim. kultainen kehys lankun ympärille ja muut lankut himmennetään puoliläpinäkyvällä tummalla kerroksella). Kierroksella 3 mitään ei himmennetä.
2. Ohjerivi: K1 «Montako viivaa on ylimmässä rivissä?», K2 «Montako viivaa on keskimmäisessä rivissä?», K3 «Montako viivaa koko seinässä on?»
3. Vastaukset kolmena numeronappina, suuruusjärjestyksessä: K1 **8 · 10 · 12**, K2 **15 · 17 · 21**, K3 **40 · 50 · 60**. Oikeat: 10, 17, 50.
4. Väärä vastaus: lyhyt palaute kertomatta oikeaa, nappi pois käytöstä, yritetään uudelleen. Kolmannen väärän jälkeen saman kierroksen aikana Poksin kupla: «Laske nipuittain: viisi, kymmenen…» (ei äänitiedostoa).
5. Oikea vastaus: luku jää näkyviin lankun viereen tai alle (teksti, ei kuva) ja siirrytään seuraavaan kierrokseen.
6. Ei emojeita eikä emojina piirtyviä merkkejä (P110).

**Tehtävien siirrot P109:n mukaan** (Code on jo rakentanut osan vanhoille paikoille):
- Luukku 14: valokuvien järjestäminen (`.valokuvat`, kuvat `luukku-14-aika*.webp`) **siirtyy luukkuun 16**. Kuvatiedostot nimetään `luukku-16-aika*.webp` (vanhat nimet saa jättää, jos osoite tulee datasta).
- Luukku 16: reseptipalapeli (`.resepti`, `luukku-16-resepti.webp`) **siirtyy luukkuun 17**.
- Luukku 15: seitsemän palan jako (P102:n tehtävä, joka oli kirjattu luukulle 14).
- Ensimmäisen juhlan jako 12 → 6 poistuu.
- Otsikot: 14 «Pahvi vetää viivoja», 15 «Kuka sinä oikein olet?», 16 «Nariseva keinutuoli», 17 «Varastettu resepti».

**Koordinaattori tekee itse:** luukun 14 tekstin päivityksen `kasikirjoitus.md`:hen ja v2-kopioon, kun Markon äänitys on leikattu (sama järjestys kuin luukussa 12). Code ei muokkaa tarinatekstiä.

### P112 (12.12.2026 klo 23.50): luukkujen 13 ja 14 äänitteet valmiina

Marko äänitti nauhat 00087 (luukku 13), 00088 (luukku 14) ja 00089 (luukun 14 koukku). Leikkaus: `aanet/tee_jaot13_14.py` ja `jaot13_14.json` kalenterikansiossa. Kaikki noin −18…−19,5 LUFS.

Tiedostot `julkinen/joulu/aanet/`: `luukku-13-a`, `tehtava-13-1`, `tehtava-13-tormays`, `tehtava-13-kesken`, `tehtava-13-apu`, **`tehtava-13-liukas`** (uusi), `luukku-13-b`, `luukku-13-koukku`, `luukku-14-a`, `luukku-14-b`, `luukku-14-koukku`.

**Codelle:**
- `tehtava-13-liukas` («LIUKASTUIN. PALAAN ALKUUN.») soi, kun robotti liukastuu jääpaakkuun (liukas-kuva). `tehtava-13-tormays` soi seinään tai savuputkeen osuessa.
- Luukussa 14 ei ole tehtävä-äänitteitä. Poksin apu («Laske nipuittain…») on vain kupla (P111).

`kasikirjoitus.md`:n ja v2-kopion luukku 13 vastaa nyt äänitystä. Luukkujen 14–17 teksti synkronoidaan lukukäsikirjoituksesta erikseen, ennen kuin luukku 14 aukeaa.

### P113 (13.12.2026 klo 00.05): vastaukset Coden kysymyksiin P111:stä ja P112:sta

1. **Ketjun pää:** luukun 17 «parit» (kymmenestä täytteestä kahden täytteen pizzat, 45) **siirtyy luukkuun 20**. Koko ketju: 14 viivat (uusi) · 15 lautaset (seitsemän palan jako) · 16 valokuvat · 17 resepti · 20 parit. Luukut 18 ja 19 pysyvät ennallaan. Jos luukussa 20 on jo tehtävä, älä siirrä sitä, vaan kerro koordinaattorille, mitä siellä on.
2. **Luukun 14 jälkeen-kuva:** tulee kuten luukussa 13, «Jatka»-napista eikä ajastimella. P111:n «0,9 s» oli virhe.
3. **Järjestys:** siirrä tehtävät nyt. Luukut 14–17 eivät ole vielä auki kenellekään. Koordinaattori päivittää luukkujen 14–17 tekstit ja otsikot `kasikirjoitus.md`:hen ennen kuin luukku 14 aukeaa (14.12.).
4. **Robotin ruututekstit äänitteen mukaisiksi** (teksti muutetaan, ei äänitetä uudelleen):
   - liukastuminen jääpaakkuun: «LIUKASTUIN. PALAAN ALKUUN.» ja ääni `tehtava-13-liukas`
   - savuputki ja seinä: «TÖRMÄYS. PALAAN ALKUUN.» ja ääni `tehtava-13-tormays`
   - käskyt loppuvat: «OHJEET LOPPUI KESKEN. PALAAN ALKUUN.» ja ääni `tehtava-13-kesken`
   Kuvat (liukas ja jäässä) pysyvät ennallaan: kuva kertoo, mitä tapahtui, ja teksti on se, mitä robotti sanoo.

### P114 (13.12.2026 klo 00.20): parit korvaa luukun 20 tilaukset

Code 00.15: luukussa 20 on jo `tilaukset` (kolme samanarvoista tilausta), joten `parit` odottaa paikkaa muistiossa 68_parit_odottaa_luukkua.md. Marko 00.16: «Voidaan korvata, jos sillä saadaan rikkaampi tehtävävalikoima.»

**Codelle:**
- Liitä `parit` (kahden täytteen pizzat kymmenestä täytteestä, 45) luukkuun 20 muistion 68 mukaan.
- `tilaukset` poistuu luukusta 20 käytöstä, koska samanarvoisuus on jo luukuissa 10 ja 11. Älä poista sen koodia tai dataa: jätä se talteen samaan tapaan kuin `parit` odotti (oma muistio), jos sitä tarvitaan myöhemmin.
- Luukku 20 aukeaa 20.12.; luukun 20 tarinateksti päivitetään `kasikirjoitus.md`:hen, kun Marko on käynyt läpi lukukäsikirjoituksen luukun 20 ehdotukset.

### P115 (13.12.2026 klo 00.25): tarinakortin kuva näytetään kokonaan, ei rajattuna

Marko 00.23 iPhone-kuvakaappauksella (luukku 13, kuuntelu kohdassa 0:18 / 1:05, jälkeen-kuva): «Tässä kuvan rajaus on huonosti.» Kuva on rajattu suunnilleen neliöksi: ylhäältä jäävät pois jääpuikot ja alhaalta Basson lyhty, vaikka kuvan alla on tyhjää tilaa noin kolmanneksen kortin korkeudesta.

**Sääntö (pysyvä):** päivä- ja jälkeen-kuvat (`luukku-NN.webp`, `luukku-NN-jalkeen.webp`) ovat kaikki 900×1350 eli 2:3. Tarinakortissa ne näytetään **kokonaan**: ei `object-fit: cover` -rajausta eikä kiinteää neliölaatikkoa. Kuva saa niin paljon korkeutta kuin kortissa on soittimen yläpuolella. Jos tila ei riitä koko leveyteen, kuva kapenee ja keskitetään (`contain`), mutta mitään ei leikata pois.

Tarkista 390×664 ja 360×640 sekä Markon iPhonen koko (kuvakaappaus 1170×2532). Koskee kaikkia luukkuja, ei vain luukkua 13.

### P116 (14.12.2026 klo 6.50): luukku 14 auki väärin, kolme korjausta

Marko 6.38 iPhonelta: luukun 14 otsikko oli yhä «Kuka sinä oikein olet?», seinäkuva puuttui (rikkinäisen kuvan merkki ja harmaat lankut) ja ohjeessa luki «Pahvi on vetänyt seinään viivan joka päivä». Koordinaattorin virhe: luukkujen 14–15 tekstiä ei ollut synkronoitu ennen avautumista, kuten P112 lupasi.

Korjattu heti, koska luukku on auki:
1. `kasikirjoitus.md` (ja v2): luukku 14 «Pahvi vetää viivoja» äänityksen mukaan; luukku 15 «Kuka sinä oikein olet?» on entinen luukku 14 uudella alulla (Pahvi kutsuu ylös). Entinen luukku 15 «Ensimmäinen sopimus» poistui (sen sisältö on Pahvin tarinassa luukussa 17, P109). `tarina.py`: OK, 24 luukkua, 26 lapsen vuoroa.
2. **Seinäkuva:** `tehtavat.js` lisäsi `.webp`-päätteen nimeen, jonka `tarina.py` oli jo antanut päätteen kanssa, ja osoitteeksi tuli `luukku-14-seina.webp.webp`. Koordinaattori korjasi rivin (pääte lisätään vain, jos sitä ei ole). **Codelle:** tarkista, onko sama kaksoispääte muissa tehtävissä, jotka lukevat kuvan nimen `tarina.js`:stä.
3. **Ohje** (`tehtavat.json`): «Pahvi vetää seinään viivan aina, kun joku riitelee.» Pahvi laskee riitoja, ei päiviä (P109).

Luukut 16 ja 17 ovat `kasikirjoitus.md`:ssä vielä vanhoina («Varastettu resepti», «Joulupizzan oikea resepti»). Ne synkronoidaan lukukäsikirjoituksesta ennen 16.12.

### P117 (14.12.2026 klo 7.15): KIIRE: luukun 15 tehtävä on väärä; Ohita-nappi; kuvajonon järjestys

**1. Luukku 15 aukeaa huomenna, ja sen tehtävädata on väärä.** `tehtavat.json` luukku 15: `lautaset` 3 pizzaa × 4 palaa kuudelle ystävälle. Se on ensimmäisen juhlan jako, joka **poistui** P109:ssä. P113:n «15 lautaset» tarkoitti **seitsemän palan jakoa**, jonka P102 kohta 3 määrittelee (siellä luukun numerona 14, koska numerot siirtyivät myöhemmin):
- pöydällä vanha pizza, leikattu **seitsemään** palaan, ja **kolme** lautasta: Basson, Poksin ja **Pahvin pölyinen lautanen** pöydän kulmassa
- onnistuu, kun kaikki 7 palaa on jaettu ja **Basso = Poksi** (3+3+1, 2+2+3, 1+1+5, 0+0+7 kelpaavat)
- kun Basso ja Poksi ovat saaneet 3 kumpikin ja yksi pala on jäljellä, Pahvin lautanen alkaa hehkua
- apu kolmannen epäonnistumisen jälkeen: Poksi kysyy «Kuka muu täällä on?» ja Pahvin lautanen hehkuu
- ohje: «Jaa palat niin, että Basso ja Poksi saavat yhtä monta.» kuittaus: «Jaoit seitsemän palaa.»
Jos `lautaset` ei taivu nimettyihin lautasiin, tee pienin muutos, jolla tämä toimii huomiseksi; kuvat palaan ja lautasiin voi lainata (`door_08_pala`), kunnes koordinaattori tuo omat.

**2. P110 kohta 2 ↔ P51:** P51 (Markon päätös 3.12.) voittaa. «Ohita tehtävä» pysyy kultareunaisena nappina, ei tekstilinkkinä. Ehto: se näkyy kokonaan ilman leikkautumista 390×664- ja 360×640-ruudulla. P110 kohta 2 kumotaan siltä osin.

**3. P47:n kuvajono:** koordinaattori tekee kuvat avautumisjärjestyksessä: luukun 16 neljä aikakuvaa (`door_14_kuva_1–4`, nyt luukussa 16) ensin, sitten 17 resepti, 18 säkki ja auki, 19 sydänpohja. Code ei tee kuvia.

**4. Luukun 11 kierrosäänet (3):** Markon äänitettävät, eivät estä mitään.

### P118 (14.12.2026 klo 7.25): luukun 14 viivatehtävään neljäs kierros, alin rivi ensin

Marko 7.14 iPhonelta: «Eikö tuo kolmaskin rivi pitäisi ensin merkitä numeromerkillä, ennen kuin lasketaan rivien summaa?» Kahden ensimmäisen rivin luku jää näkyviin, mutta kolmannen ei, joten koko seinän summaa ei voi laskea riveistä.

Korjattu heti, koska luukku on auki:
- `tehtavat.json`, luukku 14: kierrokset 10 (8/10/12), 17 (15/17/21), **23 (20/23/27)** ja koko seinä 50 (40/50/60). Väärät vaihtoehdot: 20 = irtoviivat unohtuneet, 27 = nippu laskettu kuudeksi.
- Koko seinän kierroksen `ya`/`yb` on 80,5–88,5 %, joten sen luku (50) tulee alimman lankun alle eikä 23:n päälle.
- `tehtavat.js` (koordinaattorin pieni korjaus): koko seinän kierroksen kerros piilotetaan (`display: none`), jotta se ei himmennä alinta riviä kolmannella kierroksella.
- `kasikirjoitus.md`:n lapsen vuoro päivitetty. `tarina.py`: OK.

**Lukujen paikka** (Marko 7.15: «Nuo numerotkin on minusta vähän väärässä paikassa suhteessa noihin tukkimiehen kirjanpitoihin»): luku tulee nyt samalle lankulle heti rivin viivojen perään, pystysuunnassa lankun keskelle. Datassa `lukuX` (43, 66, 83 ja koko seinän 50:lle 44 alimman lankun alle). `tehtavat.js` lukee `lukuX`:n ja keskittää luvun `translateY(-50%)`.

**Codelle:** tarkista puhelimen kokoisella ruudulla, että luvut eivät peitä viivoja eivätkä mene lankun yli.

### P119 (14.12.2026 klo 7.25): leima nostettu, jotta P116–P118 näkyvät puhelimissa

Marko 7.19: «Minusta tuntuu, että ne sinun muutokset eivät menneet julkiseen kalenteriin.» Palvelimella oli jo uusi `tarina.js` (tarkistettu: otsikko «Pahvi vetää viivoja», «alimmassa rivissä», `lukuX`), mutta osoite oli sama `?v=2026121117`, joten puhelin käytti välimuistissa olevaa vanhaa versiota. Koordinaattori nosti `index.html`:n ja `varityskuvat.html`:n `tarina.js`- ja `tehtavat.js`-leimat arvoon **2026121407**. `kalenteri.js`/`.css`-leimoihin ei koskettu, koska niissä on Coden kesken oleva työ.

**Opittu, pysyvä:** kun koordinaattori muuttaa `tarina.js`:ää tai `tehtavat.js`:ää, sama commit nostaa myös niiden `?v=`-leiman.

### P120 (14.12.2026 klo 7.35): viivatehtävän viimeisellä kierroksella kultainen kehä koko seinän ympärille

Marko 7.26: «Tähän viimeiseen voisi vielä tulla sellainen iso kultainen kehä kaikkien lankkujen ympärille. Eli kun aikaisemmissa on ollut aina ympyröitynä se mitä lasketaan, niin sama logiikka myös tähän viimeiseen.»

Koordinaattori teki (luukku on auki):
- `tehtavat.json`: koko seinän kierroksen `ya` 3,5 ja `yb` 81,0 (kaikki kolme lankkua), luku 50 omalla `lukuY` 88,5 alimman lankun alla.
- `tehtavat.js`: koko seinän kerros näkyy vain omalla kierroksellaan kultaisella kehyksellä (`viivat__rivi--valittu`), ilman himmennystä, ja piilotetaan lopuksi. `lukuY` luetaan datasta, jos se on annettu.
- Leimat `tarina.js` ja `tehtavat.js` → 2026121408 (P119).

**Codelle:** tarkista puhelimen ruudulla, että kehä ja luku 50 näkyvät eivätkä mene laudan reunan yli.

### P121 (14.12.2026 klo 8.00): luukkujen otsikot: 15 «Pölyinen lautanen», 16 «Vanhat valokuvat»

Marko 7.39: «Eikö se ole selvä, että Pahvi on pahvi? Tuo luukun otsikko on nyt huono. … Tarkasta muutkin luukkujen nimet.» 7.54–7.56: luukku 9 pysyy ennallaan; «Pölyinen lautanen on myös hyvä»; «Vanhat valokuvat tuntuisi tässä vaiheessa parhaalta.» Luukku 18 «Viimeinen lukko» odottaa, kunnes Marko on lukenut luukun 18 tekstin.

- **15:** «Kuka sinä oikein olet?» → **«Pölyinen lautanen»**. Päivitetty `kasikirjoitus.md`:hen (ja v2), `tarina.py` ajettu, `tarina.js`-leima 2026121409. Lukukäsikirjoituksen otsikko päivitetty. Värityskuvan alarivi päivitetään samalla nimellä.
- **16:** «Nariseva keinutuoli» → **«Vanhat valokuvat»** (narina on Pahvi, ei tuoli, P105). Viedään `kasikirjoitus.md`:hen, kun luukun 16 teksti synkronoidaan ennen 16.12.

### P122 (14.12.2026 klo 8.20): luukun 16 kuvat (päiväkuva ja neljä valokuvaa), luukun 15 jälkeen-kuva

Marko 7.58: «Päivitä kaikki kuvat käsikirjoitukseen.» ja 8.04: «luukun 15 jälkeen kuvaa en näe. Lisäksi toki tarvitaan ne uudet tulevien luukkujen kuvatkin.» Kuvat tehdään avautumisjärjestyksessä (P117).

- **Luukku 15:** `luukku-15-jalkeen.webp` (palat 3, 3 ja 1, Pahvin pölyinen lautanen hehkuu, Pahvi tuijottaa kädet ristissä). Lukukäsikirjoituksessa.
- **Luukku 16 päiväkuva:** `luukku-16.webp` (Pahvi nukkuu keinutuolissa, valokuvia tuolin alla, Poksi kurottaa, Basso sormi suulla). Vanha kuva arkistossa `kuvitukset/vanhat_versiot/`.
- **Luukku 16 valokuvat (P47:n neljä aikakuvaa):** `kuvitukset/door_16_kuva_1–4.png` → `luukku-16-aika1–4.webp` (420 px, 3:4). `tehtavat.json`: `aika1–4kuva` = `door_16_kuva_N`, vinon kulman paikat mitattu kuvista (x/y: 0,16/0,42 · 0,12/0,33 · 0,18/0,22 · 0,16/0,17), kuvan 3 teksti «Laatikko, jonka sydän on haalistunut ja haljennut». Leima `tarina.js` → 2026121410.
- **Codelle:** tarkista, että vinon kulman kohdat osuvat kuvissa laatikon taittuneeseen yläkulmaan, ja hienosäädä x/y tarvittaessa. Kuvat 1 ja 2: nuori laatikko ja robotti; 3 ja 4: ilman robottia.

## P123 (14.12.) Luukkujen 15 ja 16 kuvat korjattu, luukun 15 värityskuva uusittu

Marko 11.45: luukun 16 oviaukosta näkyi ulkoilma ja Poksi näytti avoimelta muuttolaatikolta. Sama virhe oli luukussa 15.

- Commit 2de322e: uudet kuvat `luukku-15.webp`, `luukku-15-jalkeen.webp`, `luukku-16.webp`, `luukku-16-jalkeen.webp`. Oviaukossa on nyt sisäportaikko, ja Poksi on suljettu pizzalaatikko. Luukun 15 päiväkuvan pizzassa on 7 palaa, jälkeen-kuvassa palat 3, 3 ja 1.
- Commit ce3da7a: luukun 15 värityskuva (`varityskuvat/luukku-15.pdf`, `iso-15.webp`, `esikatselu-15.webp`) tehty uusiksi korjatusta päiväkuvasta.
- **Coden tehtävä:** värityskuvien webp-tiedostoilla ei ole `?v=`-leimaa, joten puhelin voi näyttää vanhaa luukun 15 värityskuvaa (sama kuin luukuissa 13 ja 14). Lisää värityskuvien osoitteisiin versioleima tai muu välimuistin ohitus.
- Luukkujen 13 ja 14 päiväkuvat tarkistettu: niissä Poksi on jo suljettu laatikko, ei muutoksia.

## P124 (14.12.) Luukkujen 15 ja 16 äänet ja luukun 16 teksti

Marko äänitti nauhat 90 (luukku 15) ja 91 (luukku 16). Leikkaukset: `aanet/tee_jaot15_16.py` ja `jaot15_16.json` kalenterikansiossa.

- Uudet tiedostot `julkinen/joulu/aanet/`: `luukku-15-a`, `luukku-15-b`, `luukku-15-koukku`, `tehtava-15-1`, `luukku-16-a`, `luukku-16-b`, `luukku-16-koukku`, `tehtava-16-1` (.m4a).
- `tehtava-15-1` = «Jaa seitsemän pizzan palaa tasan Bassolle ja Poksille.» Soi luukun 15 jakotehtävän ohjeena.
- `tehtava-16-1` = «Järjestä kuvat vanhimmasta uusimpaan.» Soi luukun 16 valokuvatehtävän ohjeena. Äänitys oli hiljainen, nostettu käsin (−17.7 LUFS).
- **Coden tehtävä:** kytke `tehtava-15-1` ja `tehtava-16-1` tehtävien ohjeääniksi samalla tavalla kuin `tehtava-13-1` luukussa 13. Luukussa 15 jakotehtävän data on yhä P117:n mukainen (seitsemän palaa).
- `kasikirjoitus.md`: luukun 15 teksti synkattu äänitteeseen, ja luukku 16 on nyt «Vanhat valokuvat» (uusi teksti, valokuvatehtävä). Vanhan luukun 16 «Varastettu resepti» -teksti siirtyy luukkuun 17, kun luukku 17 synkataan. tarina.js leima 2026121422.

## P125 (15.–16.12.) Markon linjaukset luukkujen 15 ja 16 tehtäviin

1. **Luukku 15:** lapsi jakaa palan joko napauttamalla ensin palaa ja sitten lautasta tai vetämällä palan sormella lautaselle. Palan napautus ei enää poista palaa. Toteutettu: Code `8ea0f27`.
2. **Luukku 16:** tehtävä on pelkkä valokuvien järjestäminen vanhimmasta uusimpaan. Kulmien etsintä on poistettu myös koodista ja datasta (P122:n kulma-kohdat eivät enää ole voimassa). Toteutettu: Code `7c4db99`.
3. **Työsäännöt:** kalenterin koodisessioiden työsäännöt ovat nyt yhdessä paikassa, `pizzalove-fi/CLAUDE.md`, luku «Joulukalenteri». Lue se ennen kalenterin koodimuutoksia.

## P126 (16.12.) Luukku 17 «Sammunut robotti»: paristotehtävä ja kuvat

Luukun 17 teksti on lukukäsikirjoituksessa (Marko hyväksynyt), synkataan `kasikirjoitus.md`:hen äänityksen jälkeen. Vanha luukun 17 teksti (tehtaan tarina ja resepti) on säästössä myöhempiin luukkuihin.

**Tehtävä (Codelle):** robotin avoin rintaluukku, neljä paristolokeroa vierekkäin vasemmalta oikealle: 8, 4, 2 ja 1 paristoa. Lokeron yläpuolella merkkivalo, joka syttyy vasta kun lokero on täynnä; puolillaan oleva lokero välkähtää eikä ota virtaa (sääntö: täynnä tai tyhjä). Lapsi vetää tai napauttaa paristoja lokeroihin. Näyttö kertoo osan ja määrän, neljä kierrosta:
1. SILMÄ 5 (4+1)
2. VIIKSET 6 (4+2)
3. KÄDET 11 (8+2+1)
4. SYDÄN 15 (kaikki täynnä, kaikki valot palavat, robotti käynnistyy, jälkeen-kuva)
Valorivi luetaan kuin binääriluku, mutta ykkösiä ja nollia ei näytetä lapselle. Ohjeääni `tehtava-17-1`, kierrosäänet `tehtava-17-kierros-1`…`-3` (äänitetään).

**Kuvat** (ChatGPT, `julkinen/joulu/kuvat/`): `luukku-17.webp` (sammunut robotti portaiden alapäässä), `luukku-17-paneeli.webp` (avoin rintaluukku, tyhjät lokerot 8/4/2/1 ja sammuneet valot, 1200×800), `luukku-17-paristo.webp` (yksi paristo, läpinäkyvä tausta), `luukku-17-jalkeen.webp` (robotti herännyt, sydänvalo palaa). Code sommittelee paristot lokeroihin ja sytyttää valot; valot ja paristot ovat kuvitusta, ei piirrettyä grafiikkaa.

## P127 (16.12.) HARKINNASSA: tarinan suunta luukuista 18–24

**Tila 21.12. (Code):** ratkaistu. Marko hyväksyi suunnan P130:ssa (17.12.), ja luukut 18–21 toteutettiin P131–P135:n mukaan.

Markon ajatus, ei vielä päätetty:
- Robotin sydämestä hohtaa hologrammi, joka näyttää muistoja.
- Noin luukussa 19 nähdään ensimmäinen näky: Pahvi lukitsee P1-ZZ4:n häkkivarastoon «ikiajoiksi». Annetaan luulla, että se tehtiin pahuuttaan.
- Apinat käyttävät robottia hyväkseen ja ahneuden savu valtaa tehtaan.
- Pahvi tulee alas tornistaan, ja sillä on keino saada ensimmäinen joulu näkyviin robotin hologrammisydämestä: kaikki pizzat jaettiin ja kaikilla oli sopivasti. Lopussa paljastuu, että Pahvi suojeli vanhinta ja luotettavinta ystäväänsä tehtaan itsekkyydeltä.
- «KUUSI» robotin muistinpalasessa voi tarkoittaa joulukuusta.
- Fakta (Marko 16.12.): P1-ZZ4 oli häkkivaraston perimmäisessä häkissä, josta Basso ja Poksi sen löysivät.
- Päätetty (Marko 16.12.): luukussa 17 annetaan jo hologrammin vihje: robotin sydänvalosta välähtää hetkeksi himmeä kuva, joka katoaa.
- Luukun 17 kuvat tehty uudelleen niin, että robotti ja Poksi näyttävät samalta kuin luukussa 12 (`door_12_jalkeen.png` on hahmoviite).

## P128 (16.12.) Äänten leikkausohje yhteen paikkaan

Leikkauksen ja käsittelyn ohje on nyt vaihe vaiheelta kalenterikansion tiedostossa `aanet/00_Aanitysohje_ja_jaot.md`, luku «Leikkaus ja käsittely vaihe vaiheelta». Samassa kansiossa ovat kaikki työkalut: `leikkaa.py`, `osat_mod.py`, `kasittele.sh` ja mallit `tee_jaot13_14.py` ja `tee_jaot15_16.py`.

**Coden tehtävä:** lisää `CLAUDE.md`:n lukuun «Joulukalenteri» yksi rivi: äänet leikataan ja käsitellään kalenterikansion `aanet/00_Aanitysohje_ja_jaot.md`:n ohjeen mukaan; Code ei käsittele valmiita ääniä uudelleen.

## P129 (16.12.) Vaihekuvien aloitusluukut uuden tarinan mukaan

Marko hyväksyi 16.12. Kalenterin viisi vaihekuvaa on kuvitettu vanhan tarinan mukaan. Uudessa tarinassa savu pahenee luukuissa 18–21 ja käänne tulee luukussa 22, joten vaiheiden aloitusta siirretään. Kuvia ei tehdä uudelleen.

**Coden tehtävä:** muuta `sisalto/tarina/tehtavat.json` → `vaiheet` → `alkaen`:
- vaihe 1 Ahneuden varjo: 1 (ennallaan)
- vaihe 2 Ensimmäinen kipinä: 9 (ennallaan, jatkuu nyt luukkuun 21 asti)
- vaihe 3 Pahvin sydän: **22** (oli 18)
- vaihe 4 Sydän herää: **23** (oli 21)
- vaihe 5 Joulun ihme: 25 (ennallaan)

Aja `tyokalut/tarina.py` ja nosta leima P119:n mukaan.

**Tila 21.12. (Code):** toteutettu `01e4ab7` (16.12.), ⚠️ **korvattu P139:llä:** vaihe 3 alkaa nyt luukusta 23 ja vaihe 4 luukusta 24 (`387df05`). Älä palauta näitä rajoja.

## P130 (17.12.) Tarinan runko luukuille 18–24 (Marko hyväksyi suunnan)

Täydentää P127:ää. Jännite kasvaa luukkuun 22, Pahvi pysyy julkisesti pahana luukkuun 22 asti.

- **Ahneuden savu menee robottiin:** robotin sydän muuttuu vähitellen violetiksi, kuin sydämessä leimahtelisi violettia savua; myös silmät hehkuvat violetteina. 18: ensimmäinen leimahdus, reunaan jää ohut violetti kiemura. 19: kiemura kasvaa. 20: sydän melkein kokonaan violetti, robotti toistaa apinoiden sanoja. 21: kokonaan violetti, sitten robotti sammuu. 22: Pahvi puhdistaa sydämen, se muuttuu taas kultaiseksi. Kuvat tilataan tämän mukaan.
- **18 Isompi pala** (kirjoitettu 17.12.): apinat käyttävät robottia pizzojen jakamiseen; tehtävä puolikkaat, neljännekset, kahdeksasosat.
- **19:** hologrammi näyttää Pahvin lukitsevan P1-ZZ4:n häkkivaraston perimmäiseen häkkiin (harhautus, lapsi luulee Pahvia pahaksi).
- **20:** Basso näkee huurteisen ikkunan läpi pihalla valtavan, pimeän, lumen peittämän kuusen ja tunnistaa sen hologrammista. KUUSI ei ollut luku.
- **Joulukuusi** (Marko 17.12.): elävä kuusi tehtaan pihalla. Ensimmäisessä joulussa se oli pieni taimi. Se on kaikki yhteen tuova paikka, jonka äärellä on jaettu jouluiloa ja yhdessäoloa. Sitä ei ole koristeltu vuosiin. Lopussa se koristellaan niin, että jokainen tuo siihen jotain omastaan, itselle tärkeän asian, jolla yhteistä iloa jaetaan (vrt. reseptin «Anna jotakin omastasi»). Kuivunutta kuusta ei käytetä.
- **21:** savu täyttää tehtaan, robotti sammuu, vain lyhty valaisee.
- **22:** Pahvi tulee alas, puhdistaa robotin sydämen antamalla siihen jotain omastaan; hologrammi aukeaa kokonaan kaikkien nähden: ensimmäinen joulu pienen kuusen alla ja häkkikohtaus kokonaisena (Pahvi suojeli ystäväänsä).
- **23:** resepti ja salapoliisitehtävä (kuka on tehtaan joulupukki).
- **24:** kuusi koristellaan yhdessä, ja se syttyy.

## P131 (17.12.) Luukku 18 «Violetti sydän»: pizzanleikkuutehtävä ja kuvat

Teksti on lukukäsikirjoituksessa (Markon muokkaama ja äänittämä 17.12.). Synkkaa `kasikirjoitus.md` äänitteen mukaan (otsikko «Violetti sydän»), aja `tyokalut/tarina.py` ja nosta leima (P119). Vanha luukun 18 teksti (resepti ja lukot) jää dokissa säästöön; vanha `tehtavat.json`-rivi `luukut.18` (laji `avaa`, säkit) korvataan alla olevalla.

**Tehtävä (uusi laji, esim. `leikkaa`):**
- Kuva `kuvat/luukku-18-pizza.webp`: kokonainen pizza ylhäältä puulaudalla, laudan reunassa 12 kultaista nastaa tasavälein kuin kellotaulussa (ylin = 12, alin = 6). Läpinäkyvä tausta, 900 px.
- Lapsi napauttaa nastoja. Jokainen napautus tekee leikkauksen pizzan keskipisteestä nastan kohdalle (robotin leikkuri). Uusi napautus samaan nastaan poistaa leikkauksen. Palat syntyvät pizzakuvasta rajaamalla (sektorit), ei piirrettynä grafiikkana.
- Kolme kierrosta, joka kierroksella uusi kokonainen pizza ja uusi apinaporukka (apinat ovat kuvituksessa, eivät koodissa piirrettyjä):
  1. 2 apinaa → hyväksytään leikkaukset, jotka jakavat pizzan kahteen yhtä suureen osaan (esim. 12 ja 6, tai 3 ja 9).
  2. 4 apinaa → neljä yhtä suurta osaa (esim. 12, 3, 6, 9).
  3. 3 apinaa → kolme yhtä suurta osaa (esim. 12, 4, 8). Puolittaminen ei tässä auta.
- Oikein: tasavälein N leikkausta. Väärin (palat eri kokoisia, kun leikkauksia on N): soitetaan `tehtava-18-riita`, robotin sydänvalo välkähtää ja savu sakenee hetkeksi; lapsi voi poistaa leikkauksen.
- Kierroksen jälkeen valmiit palat jäävät näkyviin pienenä (kaksikon, nelikon ja kolmikon palat vierekkäin), jotta loppuosassa puolikas, neljännes ja kolmannes näkyvät rinnakkain.
- Äänet (Marko äänittänyt, Code käsittelee 17.12.): `tehtava-18-1` (ohje), `tehtava-18-kierros-1` (neljä apinaa), `tehtava-18-kierros-2` (kolme apinaa), `tehtava-18-riita`.
- Kuittaus esim. «Leikkasit jokaiselle porukalle yhtä isot palat.», apukuittaus «Robotti leikkasi palat.»

**Kuvat:** `luukku-18.webp` (robotti hallissa, pizza tulee uunista liukuhihnalla, ahneet apinat), `luukku-18-pizza.webp`, `luukku-18-jalkeen.webp` (kolme pöytää: kaksikko puolikkailla, nelikko neljänneksillä, kolmikko kolmanneksilla; apinat riitelevät; robotin sydän ja silmät leimahtavat violetteina).

**Violetti sydän (P130):** luukun 18 lopussa robotin sydän leimahtaa violetiksi ja reunaan jää ohut violetti kiemura. Jatkossa kuvissa violetti kasvaa.

## P132 (18.12.) Luukku 19 «Paluu häkkivarastoon»: arvotehtävä ja kuvat

Teksti on lukukäsikirjoituksessa (18.12.). Synkkaa `kasikirjoitus.md` äänitteen mukaan otsikolla «Paluu häkkivarastoon» (Markon otsikko), aja `tyokalut/tarina.py` ja nosta leima (P119). Vanha luukun 19 teksti («Pahvin toive») jää dokissa säästöön; vanha `tehtavat.json`-rivi `luukut.19` (laji `sydan`, Pahvin toive) korvataan.

**Tehtävä (laskuluukku, täytteiden arvot näkyvät napeissa, P-päätös 30.11.):** «Tee pizzoista yhtä arvokkaat.» Kolme pizzaa vuorotellen, jokaisessa valmiiksi täytteitä; lapsi lisää täytteitä, kunnes pizzan arvo on täsmälleen 15. Summa näkyy. Täytteen voi napauttaa pois; yli 15 ei hyväksytä (täyte välähtää ja palaa). Täytearvot: oliivi 1, tomaatti 2, ananas 3, sinihomejuusto 4, katkarapu 5, munakoiso 6, rucola 7, herkkusieni 8, kinkku 9, kala 10.
1. Valmiina kinkku (9) → puuttuu 6
2. Valmiina tomaatti ja ananas (2 + 3 = 5) → puuttuu 10
3. Valmiina herkkusieni ja oliivi (8 + 1 = 9) → puuttuu 6
Kaikki ratkaisut, joiden summa on 15, kelpaavat. Pohjana nykyiset `pizzapohja.webp` ja `tayte-NN.webp` (ei uutta piirrettyä grafiikkaa).
Äänet: `tehtava-19-1` (ohje), `tehtava-19-kierros-1` («Yksi pizza valmis. Seuraava!»), `tehtava-19-kierros-2` («Enää yksi pizza.»). Kuittaus esim. «Teit kaikista pizzoista yhtä arvokkaat.», apukuittaus «Poksi teki pizzoista yhtä arvokkaat.»

**Kuvat:** `luukku-19.webp` (kokkiapina tuo kolme pizzaa, robotin sydän kuin violetti laavalamppu, jonka pohjalta nousee kuplia, jauhoissa kolme ympyrää), `luukku-19-jalkeen.webp` = robotin muisto hologrammina robotin silmin: häkin kalterit, nuori Pahvi (ehjä, kirkkaan punainen sydän) lukitsee oven eikä katso robottia, robotin käsi kurottaa. Jälkeen-kuva näytetään tehtävän jälkeen ennen loppuosaa kuten aiemmin.

## P133 (18.12.) Robotin sydän on säiliö, joka täyttyy violetilla (Marko)

Täsmentää P130:n violetin sydämen. Sydän on kuin säiliö: violetti laava täyttyy alhaalta ylös ja kuplii kuin laavalampussa, yläosa on kultainen. Tekstissä ei puhuta «kultaisista kaarista» (McDonald's-mielleyhtymä), vaan kultaisesta yläreunasta tai hehkusta. Kuvat tilataan tämän mukaan.
- 18: sydän leimahtaa hetkeksi kokonaan violetiksi (jälkeen-kuva), pohjalle jää ohut violetti kerros.
- 19: laava täyttää sydämen noin puoliväliin ja kuplii, yläosa kultainen.
- 20: laava kiehuu ja on noussut melkein ylös; vain yläreuna hehkuu kultaisena.
- 21: sydän täyttyy kokonaan, kiehuu yli ja sammuu.
- 22: Pahvi sytyttää sydämen uudelleen, kulta valtaa sen takaisin.

## P134 (18.12.) Luukku 20 «Huurteinen ikkuna»: teksti, ääni ja paritehtävä

Teksti on lukukäsikirjoituksessa (18.12.). Synkkaa `kasikirjoitus.md` äänitteen mukaan otsikolla «Huurteinen ikkuna», aja `tyokalut/tarina.py` ja nosta leima (P119). Vanha luukun 20 teksti («P1-ZZ4 oppii kuuntelemaan») jää dokissa säästöön.

**Tehtävä:** nykyinen `luukut.20` (laji `parit`) pysyy. Lapsi valitsee kaksi eri täytettä, syntyy pizza; samaa paria ei hyväksytä toista kertaa. Uusi ohjeääni `tehtava-20-1`: «Kokeile, montako erilaista kahden täytteen pizzaa saat. Samaa paria ei saa tehdä kahdesti.» Tarkista, että tehtävän ohje- ja kuittaustekstit sopivat uuteen tarinaan (apinat haluavat kaikki yhdistelmät, Basso ja Poksi tekevät parit ennen robottia).

**Kuvat:** koordinaattori tekee uudet `luukku-20.webp` (päiväkuva: apinat vaativat pizzoja, robotin sydän melkein täynnä violettia, vain yläreuna kultaisena, P133) ja `luukku-20-jalkeen.webp` (Basso ja Poksi huurteisen ikkunan kurkistusaukolla, pihalla valtava pimeä lumen peittämä kuusi). Siihen asti nykyiset kuvat saavat olla.

## P135 (18.12.) Luukku 21 «Pimein päivä»: lämpömittaritehtävä

Teksti on lukukäsikirjoituksessa (18.12.). Synkkaa `kasikirjoitus.md` äänitteen mukaan otsikolla «Pimein päivä», aja `tyokalut/tarina.py` ja nosta leima (P119). Vanha luukun 21 teksti («Missä joulupukki viipyy?») jää dokissa säästöön; vanha `luukut.21` (laji `hyllyt`) korvataan. `hyllyt`-koodia ei poisteta.

Tarina: savu jäädyttää tehtaan, robotti sammuu luukun lopussa (sydän täyttyy, P133). Sankarit eivät aiheuta sammumista. Basson lyhdyn valo pitää sydämen kultaisen yläreunan hehkumassa. Pahvi tulee portaat alas: «Mitä te olette tehneet?!»

**Tehtävä, uusi laji `lampomittari`:** iso lämpömittari, asteikko +5 … −10, punainen viiva alkaa nollasta. Kortit tulevat yksi kerrallaan tekstikortteina (ei kortti­kuvia, ei emojeja, P110). Lapsi siirtää viivaa ylös tai alas aste kerrallaan (nuolinapit tai viivan raahaus) ja painaa valmis. Väärästä lukemasta Poksi: «Lue kortti uudestaan. Lisääntyykö lämpö vai pakkanen?» Viiva palaa edelliseen oikeaan lukemaan.

| # | Kortin teksti | Oikea lukema |
|---|---|---|
| 1 | Apinat huutavat «Lisää!». Pakkanen lisääntyy 3 astetta. | −3 |
| 2 | Basso nostaa lyhdyn korkealle. Lämpö lisääntyy 1 asteen. | −2 |
| 3 | Savu valuu portaita alas. Lämpö vähenee 4 astetta. | −6 |
| 4 | Poksi avaa uunin lämpöventtiilin, ja tuli leimahtaa. Pakkanen vähenee 2 astetta. | −4 |
| 5 | Kaikki apinat huutavat yhteen ääneen «LISÄÄ!». Pakkanen lisääntyy 6 astetta. | −10 |

Pedagoginen ydin: «pakkanen lisääntyy» ja «lämpö vähenee» laskevat lukemaa, «pakkanen vähenee» ja «lämpö lisääntyy» nostavat. Älä näytä nuolia tai merkkejä (+/−) korteissa, lapsi päättelee suunnan sanoista. Asteikon luvut näkyvät mittarissa.

Äänet: `tehtava-21-1` (ohje: «Lue kortti ja siirrä lämpömittarin lukemaa. Muista: kun pakkanen lisääntyy, lämpö vähenee.»), `tehtava-21-k1` … `tehtava-21-k5` (korttien tekstit, luvut sanoina: «kolme astetta»), `tehtava-21-vaara` (Poksin «Lue kortti uudestaan. Lisääntyykö lämpö vai pakkanen?»). Kortin teksti näkyy kortissa ja sen ääni soi, kun kortti tulee esiin. Kuittaus «Seurasit, miten pakkanen kiristyi.», apukuittaus «Poksi seurasi lämpömittaria.»

Grafiikka: mittarin runko on valmis: `julkinen/joulu/kuvat/luukku-21-mittari.webp` (342×1200, läpinäkyvä tausta, tyhjä lasiputki keskellä, punainen säiliöpallo alhaalla; pallon yläreuna noin 77 % korkeudesta, putken yläpää noin 12 %; kalibroi tarkat kohdat silmämääräisesti). Code piirtää vain asteikon viivat, luvut ja liikkuvan punaisen viivan käyttöliittymänä. Kunnes kuva tulee, käytä yksinkertaista paikkamerkkiä.

**Kuvat:** koordinaattori tekee `luukku-21.webp` (jäätyvä halli, violetti savu lattialla, iso lämpömittari seinällä, robotin sydämessä enää ohut kultainen kaistale) ja `luukku-21-jalkeen.webp` (sammunut robotti polvillaan, Basso painaa lyhtyä sydäntä vasten, ohut kultainen yläreuna hehkuu; portaiden yläpäässä Pahvin varjo).

**Kannutehtävä** (3 dl ja 5 dl kannuilla 4 dl) siirtyy luukun 23 reseptiin, päätetään erikseen.

## P136 (20.12.) Basson lyhdyn virallinen malli kuvissa (Marko)

Kuvissa Basson lyhty piirretään aina kuten `julkinen/joulu/kuvat/lyhty-tehtava/lyhty-tehtava-palava.webp`: kultainen pyöreä lyhty, keskellä liekki, kehällä kymmenen kiveä myötäpäivään ylhäältä: musta, punainen, keltainen, sininen, oranssi, violetti, vihreä, ruskea, pinkki, turkoosi (täytteiden värit 1–10, luukku 1). Musta kivi on aidosti musta. Kuvia tilattaessa liitetään tämä lyhty mallikuvaksi. Pizzapöydissä jokaisessa pizzassa on eri täytepari. Poksin virallinen malli on `_tyotiedostot/referenssit/poksi_referenssisarja_v2.png` kalenterikansiossa: pystyssä seisova, lähes neliön muotoinen ja syvyyssuunnassa ohut pizzalaatikko (ei syvä kuutio eikä muuttolaatikko); takaa katsottuna pelkkä litteä neliö. Kuvien piirtotyyli pysyy kalenterin yksityiskohtaisena sarjakuvatyylinä (ei siistiä «pelityyliä», Marko 20.12.). Basson paidan keltainen nuolisymboli on vain paidan etupuolella; takaa katsottuna paita on tasaisen punainen. Paidassa ei ole keltaisia reunuksia hihansuissa, kaula-aukossa eikä helmassa (malli: luukun 12 jälkeen-kuva).

## P137 (20.12.) Luukut 22–24 luonnoksena dokissa (Marko lukee 21.12., älä toteuta vielä)

Suunta hyväksytty 20.12. («Joo»), tekstit odottavat Markon lukua. Code ei toteuta ennen erillistä P-päätöstä.
- 22 «Viimeinen pizzapala»: Pahvi palauttaa luukussa 12 tulostetun ja luukussa 15 nappaamansa valokuvan robotin vatsan postiluukkuun («MUISTO… VASTAANOTETTU»). Tehtävä `kultasydan`: kulta tuplaantuu jokaisesta jakamisesta 1, 2, 4 → lapsi 8 ja 16. Hologrammi: pihan kuusen istutus ensimmäisenä jouluna ja häkkikohtaus kokonaan (Pahvi suojeli robottia LISÄÄ-huudoilta). Savu vetäytyy nurkkiin.
- 23 «Joulupizzan salaisuus»: Pahvi tuo reseptin ja myöntää jauhojäljet (luukku 2). Tehtävä 1 `kannut` (4 dl taikinaan). Apinat tuovat säästämänsä täytteet; nuorin apina ahnehtii, toinen jakaa; Pahvi nauraa ja sen sydän punertuu. Tehtävä 2 `todisteet` uusin kortein → joulupukki on Pahvi.
- 24 «Maailman mahdottomin laskutoimitus»: pihan kuusi, jokainen tuo jotain omastaan, lyhdyn valo sytyttää latvan, viimeinen savu haihtuu. Tehtävä `reki`. Robotin «mahdoton laskutoimitus»: jaettu ilo kasvaa. Pahvi joulupukkina, P1-ZZ4 vierellä; reen päällimmäinen pizza on lapsen toivepizza ({TOIVEPIZZA}), viedään ensimmäisenä lyhdyn kantajalle.
- Savu: 21 huippu, 22 nurkissa, 23 pienenee jakamisista, 24 katoaa.

## P138 (20.12.) Luukkujen 22–24 kuvat ja värityskuvat valmiina; Basson ulkonäkö tarkennettu

- Uudet kuvat repossa: `julkinen/joulu/kuvat/luukku-22.webp`, `luukku-22-jalkeen.webp`, `luukku-23.webp`, `luukku-23-jalkeen.webp`, `luukku-24.webp`, `luukku-24-jalkeen.webp` (P137:n tarinan mukaan). Jälkeen-kuvat ovat uusia tiedostoja; Code kytkee ne luukkuihin samalla tavalla kuin 19–21 kun P137 hyväksytään. **Tila 21.12. (Code):** kytketty jo P139:n `tarina.py`-ajossa (`387df05`, Marko 21.12. «Mukaan nyt»), joten luukut 22–24 näyttävät jälkeen-kuvan jo ennen P137:ää. Samassa ajossa päivittyivät värityskuvien 22–24 välimuistitiivisteet.
- Värityskuvat 22–24 uusittu (`julkinen/joulu/varityskuvat/luukku-NN.pdf`, `iso-NN.webp`, `esikatselu-NN.webp`). Otsikot: 22 «Viimeinen pizzapala», 23 «Joulupizzan salaisuus», 24 «Maailman mahdottomin laskutoimitus».
- Basson ulkonäkö (lisäys P136:een, Marko 20.12. «ole tarkkana basson paidan ja ulkonäön suhteen»): turkki ja tukka vaalean persikanbeige, ei oranssi. Paidan symboli on keltainen «<=>» (kulmanuoli, kaksi vaakapalkkia, kulmanuoli), ei yhtenäinen kaksipäinen nuoli. Malli: `luukku-12-jalkeen.webp` ja `luukku-21.webp`. Muut apinat eivät käytä punaista paitaa eivätkä raidallisia housuja.

## P139 (21.12.) Vaihekuva vaihtuu vasta käänteen jälkeen (korjaa P129:n)

Marko hyväksyi 21.12. Vaihe näkyy, kun luukku `alkaen − 1` on koettu (`kalenteri.js` → `vaihe()`). P129:n «vaihe 3 alkaa luukusta 22» vaihtoi siksi taustan jo luukun 21 jälkeen, pimeimmän päivän päätteeksi. Tarkoitus oli, että tausta kirkastuu vasta luukun 22 käänteen jälkeen.

**Coden tehtävä:** muuta `sisalto/tarina/tehtavat.json` → `vaiheet` → `alkaen`:
- vaihe 1 Ahneuden varjo: 1 (ennallaan)
- vaihe 2 Ensimmäinen kipinä: 9 (ennallaan, näkyy nyt luukun 22 kokemiseen asti)
- vaihe 3 Pahvin sydän: **23** (oli 22), näkyy kun luukku 22 on koettu
- vaihe 4 Sydän herää: **24** (oli 23), näkyy kun luukku 23 on koettu
- vaihe 5 Joulun ihme: 25 (ennallaan), näkyy kun luukku 24 on koettu

Päivitä `kalenteri.js`:n itsetestin kohta 4 (rivit noin 3286–3297, «vaihe seuraa edistymistä») vastaamaan tätä: `[8, 21]` → vaihe 2, `[8, 21, 22]` → vaihe 3, `[8, 21, 22, 23]` → vaihe 4, `[8, 21, 22, 23, 24]` → vaihe 5. Älä muuta `vaihe()`-funktion logiikkaa. Aja `tyokalut/tarina.py` ja nosta leima P119:n mukaan.

Huom: luukun 21 jo kokeneilla tausta palaa vaiheeseen 2, kunnes luukku 22 on koettu. Tämä on hyväksytty (luukku 21 on tarinan pimein päivä). Vaihekuvat 3–5 ovat yhä vanhan tarinan kuvia; niiden uusiminen on erillinen työ.

**Tila 21.12. (Code):** toteutettu `387df05`. Vaihekuvat 3–5 uusittiin P140:ssä.

## P140 (21.12.) Vaihekuvat 3–5 uusittu uuden tarinan mukaan

Marko pyysi 21.12. Sommitelma ennallaan, muutettu vain hahmot ja tarinan esineet: Basso P138:n mukaan ja 10-kiven lyhty kädessä, Poksi ohut pizzalaatikko, robotti P1-ZZ4 mukana kaikissa kolmessa.
- `vaihe-3.webp` (näkyy luukun 22 jälkeen, P139): reseptikäärö poistettu, Pahvi parvekkeella liikuttuneena, robotin sydän kultainen, savua vain nurkissa.
- `vaihe-4.webp` (luukun 23 jälkeen): Pahvi nauraa, sydän punainen, apinat jakavat, yksi pieni savukiehkura haihtumassa.
- `vaihe-5.webp` (luukun 24 jälkeen): Pahvi joulupukin lakissa parvekkeella robotin kanssa, sisäkuusi poistettu, pihan kuusi tähtineen näkyy ikkunasta, ei savua.
Lähdekuvat `kuvitukset/03_pahvin_sydan.png`, `04_sydan_heraa.png`, `05_joulun_ihme.png` on vaihdettu samoihin kuviin (vanhat `kuvitukset/vanhat_versiot/*_vanha_211226.*`), joten `tarina.py` ei palauta vanhoja. Coden ei tarvitse tehdä muuta kuin P139.

Tarkennus 21.12. (Marko): tehtaassa on vain YKSI kokkiapina (kokin hattu ja takki vain juustoa suppiloon kaatavalla apinalla). Muut apinat neulepuseroissa, korkeintaan pipo tai tonttulakki. Jokaisella apinalla yksi häntä. Vaiheen 4 täytekaapeissa ei ole ovia (avohyllyt kuten vaiheessa 3). Vaihekuvat 3–5 korjattu näin; edelliset versiot `kuvitukset/vanhat_versiot/*_v1_211226.png`. Sääntö koskee kaikkia tulevia kuvia.

## P141 (21.12.) Luukku 22 «Kultainen sydän»: kultasydäntehtävä (korvaa P137:n luukun 22 osan)

Marko hyväksyi ja äänitti luukun 22 21.12. Teksti on lukukäsikirjoituksessa. Synkkaa `kasikirjoitus.md` äänitteen mukaan otsikolla «Kultainen sydän», aja `tyokalut/tarina.py` ja nosta leima (P119). Vanha luukun 22 teksti (reki ja jakaminen) jää dokissa säästöön; vanha `luukut.22`-tehtävä korvataan, vanhaa koodia ei poisteta.

Tarina lyhyesti: robotti on sammunut, kaikki luulevat joulun olevan pilalla. Pahvi antaa robotille valokuvan (yksi pala syttyy). Apinat tunnistavat oman LISÄÄ-huutonsa, kokki tunnustaa piilottaneensa viimeisen palan. Pahvi kertoo säännön: «Aina kun joku jakaa omistaan, kulta tuplaantuu.» Lapsi tekee tehtävän. Lopuksi robotti herää, hologrammi näyttää ensimmäisen joulun ja häkkikohtauksen, savu jää nurkkiin.

**Tehtävä, uusi laji `kultasydan`:** robotin sydän, 16 yhtä suurta palaa (rivit ylhäältä 4, 6, 4, 2). Alussa pala 1 on kultainen. Neljä tekstikorttia tulee yksi kerrallaan (ei korttikuvia, ei emojeja, P110). Lapsi napauttaa sammuneita paloja kultaisiksi (napautus kultaiseen palaan sammuttaa sen takaisin, jos se on tällä kortilla lisätty; alun ja aiempien korttien kultaiset palat pysyvät) ja painaa valmis.

| # | Kortti | Kultaisia yhteensä |
|---|---|---|
| k1 | Basso kaivaa taskustaan pizzapalan, jonka hän oli säästänyt itselleen jouluaattoa varten. Hän katsoo sitä hetken. Sitten hän laskee sen P1-ZZ4:n käteen. | 2 |
| k2 | Poksi halaa P1-ZZ4:sta niin lämpimästi kuin vain pizzalaatikko osaa. | 4 |
| k3 | Kokkiapina laittaa viimeisen lämpimän pizzapalan robotin käteen. | 8 |
| k4 | Kaikki apinat tarttuvat toisiaan käsistä P1-ZZ4:n ympärillä. | 16 |

Väärästä määrästä soi `tehtava-22-vaara` ja palat palaavat edellisen kortin oikeaan tilaan. Tuplausta ei näytetä numeroina tai merkkeinä; lapsi laskee itse. Kultaisten palojen määrää ei näytetä luvulla.

Äänet: `tehtava-22-1` (ohje), `tehtava-22-k1` … `tehtava-22-k4` (korttien tekstit), `tehtava-22-vaara`. Tekstit dokissa. Kuittaus «Sait robotin sydämen täyteen kultaa.», apukuittaus «Poksi auttoi laskemaan kullan.»

**Grafiikka valmiina** (`julkinen/joulu/kuvat/`): `luukku-22-sydan-sammunut.webp` ja `luukku-22-sydan-kulta.webp` (900×686, läpinäkyvä tausta, sama sommitelma pikselilleen). `luukku-22-sydan-palat.json` antaa jokaisen palan suorakulmion (x, y, w, h osuuksina kuvan leveydestä ja korkeudesta), pala 1 vasemmassa yläkulmassa, järjestys riveittäin vasemmalta oikealle. Kultainen pala = kultakuvan rajaus palan suorakulmiolla sammuneen kuvan päällä. Älä piirrä sydäntä koodilla.

Kuvat `luukku-22.webp` (Pahvi asettaa kuvan postiluukkuun) ja `luukku-22-jalkeen.webp` (hologrammi) ovat jo repossa (P138), samoin värityskuva 22.

✅ **P141 tehty (Code 21.12.).**
- **Äänet (nauha `00047_Vierailija`):** `luukku-22-a` (2 min 54 s), `luukku-22-b` (1 min 39 s), `luukku-22-koukku`, `tehtava-22-1`, `tehtava-22-k1` … `k4` ja `tehtava-22-vaara`, −18,2 … −19,8 LUFS. Jokaisesta kohdasta on valittu viimeinen kokonainen otto. Kohta «Pahvi tuli P1-ZZ4:n luo…» on a-osassa uusinnasta (11:55), koska vain siinä ovat NAAAAARSK ja «Basson lyhdyn valossa». Poksin repliikki «Ehkä kulta tuplaantuu aina, kun joku jakaa» (6:35) jäi pois, koska sitä ei ole lukukäsikirjoituksessa. Otot ja pois jätetyt kohdat on kirjattu kalenterikansion tiedostoon `aanet/tee_jaot22.py`.
- **Teksti äänitteen mukaan** (`kasikirjoitus.md`, otsikko «Kultainen sydän»): «P1-ZZ4 on poissa», «itselleen yhtään mitään», «pienen P1-ZZ4:n sydämessä», «Joulu ei koskaan palannut», «Mutta kukaan ei ajatellut».
- **Markon kuunneltavaksi** (litterointi epävarma): a-osassa 2:01 «napannut itselleen» ja 2:44 «yhtään mitään», kortissa k4 «ympärillä» ja b-osassa 20:26 «P1-ZZ4 vastasi».
- **Tehtävä `kultasydan`** toteuttaa P141:n. Tarkistusnappi on «Jatka» eikä «Valmis» (Marko 20.12., luukku 21). Viimeinen oikea Jatka vie suoraan tarinaan, eikä erillistä «Jatka tarinaa» -nappia ole (Marko 21.12.: «nyt tulee vain kaksi painallusta eikä mikään muutu välissä»). P57:n periaate pysyy, koska lapsi painaa itse eikä ajastinta ole. Palauterivi on alussa tyhjä, koska «Napauta paloja kultaisiksi ja paina Jatka» toisti ohjeen (Marko 22.12.: «Tässä on aika paljon tätä selostusta. Onko se kaikki tarpeen?»). Riville tulee vain väärän määrän palaute.
  - Kultainen pala on kultakuvan rajaus sammuneen kuvan päällä `luukku-22-sydan-palat.json`:n suorakulmioilla. Kävelijä vertaa tehtävän kopiota tiedostoon.
  - Kosketusala ulottuu puoliväliin palojen välistä. 📐 360 px:n ruudulla se on 39 × 43 px, kun raja on 36 px (P62 kohta 9), ja sydän pysyy kortin sisällä (P76 kohta 1). 44 px vaatisi 288 px leveän sydämen, mutta kortin sisällä tilaa on 258 px.
  - Kultainen sydän jää kuittaukseen (P77). Vanha `kertomus`-tehtävä jää koodiin.
- **Kehys:** kun Ääni-nappi piilottaa tekstin, ruutua korkeamman avoimen tehtävän yläreuna pysyy näkyvissä. 📐 Luukussa 22 kuuntelutilan kortti oli 733 px korkea, mutta ruutua oli 631 px, joten ohjerivi jäi 75 px ruudun yläpuolelle. Lyhyisiin tehtäviin muutos ei vaikuta.
- **Vartija:** kävelyhaara `.kulta__sydan` ja 29 mutaatiota (`--mutaatiot --vain=P141`). Leimat `?v=2026122104`, toisen leikkauksen ja suoran jatkon jälkeen `?v=2026122106`, alarivin poiston jälkeen `?v=2026122107`.
- **Toinen leikkaus (Marko 21.12. kuunteli):** kaksi keskeytynyttä aloitusta poistettiin. a-osan kokkiapinan repliikin «Me huusimme vain lisää» edestä lähti keskeytynyt ensimmäinen yritys (nauhalla 6:08,4–6:09,5). b-osan kohdasta 1:06 lähti «Tehtaassa oli…» (nauhalla 19:39,3–19:40,6), jonka olin ensin leikannut käsin hiipuvaksi «Sitten kuva sammui» -lauseeksi. Tämä lause on oikeasti jo kohdassa 19:30. Litteroinnissa ei ollut riviä kummallekaan pätkälle. Kävin kaikki luukun 22 pätkät läpi saman tunnusmerkin perusteella, eikä muita löytynyt. P142:n vaihtohetki (35,36 s) ei siirtynyt.

## P142 (21.12.) Luukku 22: hologrammi vaihtuu kesken b-osan (Marko)

Luukun 22 b-osassa (`luukku-22-b.m4a`) hologrammi näyttää kaksi muistoa. Kuvat:
- `luukku-22-jalkeen.webp`: ensimmäinen joulu (nuori Pahvi ja robotti istuttavat kuusta). Näkyy b-osan alusta.
- `luukku-22-jalkeen-2.webp` (uusi): häkkikohtaus (apinat huutavat, nuori Pahvi lukitsee robotin häkkiin). Sama sommitelma, vain hologrammin sisältö vaihtuu.

**Coden tehtävä:** kun b-osan äänite soi, vaihda jälkeen-kuva toiseen kohdassa «Sitten kuva vaihtui.» pehmeällä ristihäivytyksellä (noin 0,8 s). Toinen kuva jää näkyviin b-osan loppuun ja tehtävän jälkeiseen näkymään. Vaihtohetki on yksi säädettävä vakio sekunteina luukun 22 tiedoissa. Alkuarvo: 36 % äänitteen kestosta (tekstin osuus ennen lausetta); Marko tarkistaa ja kertoo tarkan sekunnin. Jos lapsi ohittaa tai keskeyttää äänen, näytä toinen kuva. Kuvakirjanäkymässä (P10) ja tulosteessa näytetään molemmat kuvat peräkkäin. Älä tee muutosta muihin luukkuihin.

✅ **P142 tehty (Code 21.12.).**
- **Vaihtohetki on mitattu:** lause «Sitten kuva vaihtui.» on `luukku-22-b.m4a`:ssa kohdassa 35,36–36,70 s (ffmpeg silencedetect −45 dB, tauko ennen lausetta 34,76–35,36 s). Vakioksi tuli **35,4 s**, joten kuva alkaa vaihtua lauseen alussa. P142:n alkuarvo 36 % kestosta (100,6 s) olisi ollut 36,2 s, jolloin lause olisi jo melkein ohi. Koordinaattorin arvio 35,3 s oli 0,1 s:n päässä. Vakio on `tehtavat.json`:ssa kohdassa `kuvanvaihto` → `"22"` → `sekunti`. Kun Marko antaa tarkan sekunnin, muutetaan vain se ja ajetaan `tarina.py`.
- **Säännöt:** kuva vaihtuu vain yhteen suuntaan. Ensimmäinen kuva näkyy b-osan alusta ja tauon ajan. Toinen kuva tulee vakiosekunnissa ja heti, jos lapsi kelaa sen ohi, ääni katkeaa tai ohitetaan, äänitiedosto ei toimi, ääni laitetaan pois kesken tai b-osa luetaan ilman ääntä. Taaksepäin kelaaminen ei palauta ensimmäistä kuvaa. Ristihäivytys kestää 0,8 s, ja `prefers-reduced-motion` vaihtaa kuvan heti. Ruututilassa (`?ruudut=1`) vaihtuu myös jatko-osion kuva.
- **Kuvakirja ja tuloste** (`kirja.js`): molemmat kuvat ovat peräkkäin. `kirjapdf.py` ottaa toisen kuvan mukaan PDF:n lähdeleimaan.
- **Vartija:** sivun sisäinen ajo `koeP142` kokeilee kuuntelun, tauon, hetken ennen ja jälkeen vakion, häivytyksen paikan ja keston, katkeamisen, rikkinäisen tiedoston, äänen poiston, kelauksen ja lukijan, ruututilassa myös jatkokuvan. Lisäksi kävelyn loppuväite (tehty luukku 22 näyttää toisen kuvan), kirjan itsetesti ja 17 mutaatiota (`--mutaatiot --vain=P142`). Joulukokeen osa 1 on taas vihreä. Leimat `?v=2026122105`.

## P143 (21.12.) Hahmojen viralliset mallit kuviin (korvaa P138:n Basso-kohdan) (Marko)

Hahmot olivat liukuneet kuvasta toiseen. Mallit ovat kalenterin alun kuvista, koottuna `_tyotiedostot/referenssit/hahmomallit_basso_pahvi_robotti.jpg`:
- **Basso** (luukku 1): lämmin karamellinruskea turkki, vaaleampi kasvo, pieni pörröinen tukkatupsu (ei vaaleaa persikkaturkkia, ei isoa piikkipäätä). Punainen hihaton paita; rintasymbolissa nuolet < ja > ovat **valkoiset** ja = on **keltainen**. Sini-valkoraidalliset housut, vaaleanpunaiset nauhakengät. P138:n «vaalea persikanbeige» ja «keltainen <=>» olivat virhe.
- **Pahvi** (luukku 14): korkea kulunut pahvilaatikko, alaosa levenee kuin takki, paikat kyljissä, sydän kyljessä. Pahvinruskeat tasaiset pahvijalat ja ruskeat kengät (ei keltaisia putkijalkoja, ei lenkkareita). Keltaiset kädet, valkoiset hanskat.
- **P1-ZZ4** (luukku 12 jälkeen): punainen pyöreä pää, sivuilla keltaiset nupit, violetit tuuheat kulmakarvat, kultaiset kiharaviikset, punainen rusetti, puna-kultainen vartalo, rinnassa lasinen sydän, vatsassa postiluukku, raajat puna-violetti-vaaleanpunaraidalliset, valkoiset hanskat (ei pipoa).
- **Poksi:** P136 ennallaan (ohut pystyssä seisova pizzalaatikko, ei syvää laatikkoa).

Korjattu 21.12.: `luukku-22`, `-22-jalkeen`, `-22-jalkeen-2`, `-23`, `-23-jalkeen`, `-24`, `-24-jalkeen`, `vaihe-3`, `vaihe-4`, `vaihe-5`. Vanhat versiot `kuvitukset/vanhat_versiot/*_hahmot_liukuneet_211226.png`. Luukkujen 19–21 kuvissa on samaa liukumaa; niitä ei vielä korjattu.

## P144 (22.12.) Hahmo- ja tyylimallit luukuista 1–11 (korvaa P143:n P1-ZZ4-kohdan) (Marko)

P143:n robottimalli oli jo liukunutta versiota (pyöreä pää luukusta 13 alkaen). Myös piirtotyyli on liukunut luukkujen aikana. Mallit otetaan nyt kalenterin alusta:
- `_tyotiedostot/referenssit/hahmomallit_v2_a.jpg`: Basso, Poksi, Pahvi, P1-ZZ4 (luukut 10 ja 11).
- `_tyotiedostot/referenssit/hahmomallit_v2_b.jpg`: Kansi (luukku 7), Loota (luukku 9), pizzamiljonääri (luukku 4), kokkiapina (luukku 10).
- `_tyotiedostot/referenssit/tyylimalli_luukut_1_4_10.jpg`: piirtotyylin malli (paksut mustat ääriviivat, runsas yksityiskohta, kirkkaat värit, alkupään mittasuhteet).

**P1-ZZ4:** kellertävät kulmikkaat kasvot punaisen kypärän sisällä, keltaiset korvanupit, pörröiset kulmakarvat, oranssinruskeat kiharaviikset, punainen rusetti, punakultainen runko, rinnassa näyttö ja mittari, hopeiset käsivarret punaisin ja kultaisin renkain, valkoiset mekaaniset hanskat. Sydän näkyy rintanäytöllä (kuten luukussa 12), postiluukku näytön alla. Ei pyöreää päätä, ei hehkuvia silmiä, ei violetteja raitaraajoja.
**Kokkiapina** on samankokoinen kuin muut apinat. **Apinat** ovat aikuisia tehtaan työläisiä, eivät taaperoita.

Järjestys (Marko): ensin luukkujen 23 ja 24 kuvat näillä malleilla. Kun 23 ja 24 on äänitetty, luukkujen 13–22 kuvat korjataan yhtenä eränä samoilla malleilla (samat tiedostonimet, ei uutta toteutusta Codelle).

## P145 (22.12.) Kirjoitussääntöjä luukkujen 23–24 työstöstä (Marko)

- Ei kollektiivista muistamista tai oivaltamista («kaikki muistivat»). Yksi hahmo muistaa, sanoo tai tekee, ja muut seuraavat perässä.
- Ei liiallista selittämistä. Ihmeen saa jättää ihmeeksi («Se on joulupizzan salaisuus!»), syytä ei avata.
- Jokaisella esineellä ja teolla pitää olla peruste aiemmasta tarinasta. Ennen viittausta tarkistetaan, mitä aiemmassa luukussa oikeasti tapahtui (esim. luukussa 9 valoa ei saatu talteen; pizzamiljonäärin holvin koodia ei kerrota).
- Avoimet koukut maksetaan takaisin, kun mahdollista (esim. kokin patakinnas luukussa 24).

## P146 (22.12.) Luukut 23 ja 24: uusi rakenne, tehtävät ja kuvat (korvaa P137:n 23–24-osat) (Marko)

Lähde: lukudokin luukut 23 ja 24 sellaisina kuin Marko ne hyväksyy (äänitys 22.12.). Tekstit, 🎙-rivit ja tiedostonimet sieltä sanasta sanaan.

**Otsikot `tarina.js`:** luukku 23 = «Joulupizzan salaisuus» (oli «Kuka on joulupukki?»), luukku 24 = «Maailman mahdottomin laskutoimitus» (ennallaan).

**Luukku 23 (yksi tehtävä):**
- Äänitiedostot: `luukku-23-a`, `tehtava-23-1`, `tehtava-23-vaara1`, `luukku-23-b`, `luukku-23-koukku`. Ei enää `luukku-23-c`:tä eikä `tehtava-23-2`:ta.
- Tehtävä: uusi laji `kannut` (dokin tehtävärivi): vesihana, 3 dl:n ja 5 dl:n kannu, taikinakulho. Toiminnot: täytä hanasta, kaada tyhjäksi, kaada kannusta toiseen (kaato loppuu kun vastaanottaja täyttyy tai kaatava tyhjenee). Kun jossain kannussa on täsmälleen 4 dl ja lapsi kaataa sen kulhoon → valmis. Muun määrän kaatamisesta kulhoon soi `tehtava-23-vaara1` ja kulho pysyy tyhjänä. Vesimäärä näkyy kannussa veden korkeutena (Code piirtää veden; ei numeroita, P110).
- Kuvat: `luukku-23-kannu-3.webp`, `luukku-23-kannu-5.webp` (tyhjät, läpinäkyvä tausta), `luukku-23-hana.webp`, `luukku-23-kulho.webp`. Koordinaattori toimittaa.
- `tehtavat.json` `luukut.23`: vanha todisteet-tehtävä poistetaan, tilalle `kannut`.

**Luukku 24:**
- Äänitiedostot: `luukku-24-a`, `tehtava-24-1`, `tehtava-24-vaara`, `luukku-24-b`, `lahja-24-1`, `lahja-24-2`, `luukku-24-c`, `luukku-24-loppu`.
- Tehtävä 1: nykyinen laji `todisteet` uusilla korteilla (siirretty luukusta 23). Kysymykset (ruudulla sanasta sanaan samat kuin Kannen repliikissä): «Kuka tietää, mitä muut toivovat?» / «Kuka osaa tehdä joulupizzaa?» / «Kuka haluaa jakaa?». Kortit ja oikea lokero: «Basso kysyi sinulta, millaisen pizzan toivot.» → 1 · «Pahvi seurasi kaukoputkella koko tehdasta ja tiesi, mistä jokainen riiteli.» → 1 · «Kokkiapina teki pizzoja liukuhihnalla.» → 2 · «Pahvi toi joulupizzan reseptin.» → 2 · «Poksi halasi robottia lämpimäksi.» → 3 · «Pahvi antoi robotille rakkaimman muistonsa.» → 3. Vaihtoehdot: Basso, Poksi, kokkiapina, Pahvi, sinä. Oikea: Pahvi. Väärästä: `tehtava-24-vaara`. Korttien kuvat: kunkin luukun kuva (luvut suluissa dokissa).
- Tehtävä 2: uusi laji `lahja`. Pizzanpalan muotoinen paketti; lapsi napauttaa 3 kertaa: `luukku-24-lahja-1.webp` → `-2` → `-3` → `-4` (avattu, kultainen hehku). Avatun paketin päälle piirtyy lapsen toivepizza (tallennettu toive luukusta 2). Ääni: `lahja-24-1` («Pizza, jossa on»), täytteiden sanaäänet (aanet/taytteet/, kuten muualla), `lahja-24-2`. Jos toivetta ei ole muistissa: avatussa paketissa tyhjä pizzapohja ja lapsi valitsee täytteet (nykyinen toivepizza-vuoro), sitten sama ääni. Tämä korvaa nykyisen erillisen «Basso kysyy toiveen» -varapolun luukussa 24.
- Vanhat `valinta`- ja `reki`-tehtävät poistuvat `luukut.24`:stä.
- Lyhty: tarinassa Basson lyhty sammuu luukussa 24 («Sen tehtävä oli tehty»). Luukun 24 jälkeen lyhtynäkymä näyttää lyhdyn sammuneena (himmennys riittää; erillistä kuvaa ei tehdä, ellei Code tarvitse).

**Kuvat (valmiina repossa, P144-mallit):** `luukku-23.webp`, `luukku-23-jalkeen.webp`, `luukku-24.webp`, `luukku-24-jalkeen.webp`, `luukku-24-lahja-1..4.webp`. Jälkeen-kuvat näytetään tehtävän jälkeen kuten muissakin luukuissa (luukussa 24 todistetehtävän jälkeen, ennen `luukku-24-b`:tä).

**Vaihekuvat 23/24:** P139/P140 ennallaan.

**Tila 22.12. klo 12.30:** luukku 23 on äänitetty. Dokin luukun 23 teksti on lopullinen ja vastaa äänitystä (koordinaattori tarkisti; tiedostot `luukku-23-a`, `tehtava-23-1`, `tehtava-23-vaara1`, `luukku-23-b`, `luukku-23-koukku` kuten yllä). Uusia repliikkejä: pizzamiljonääri jakaa kolme pizzaansa syötäväksi («TSAIJJAIJJAI! Näin pizzasta kuuluu nauttia!»), Pahvi ja P1-ZZ4 kipuavat yläkertaan. Luukku 24 äänitetään myöhemmin.

**Kannutehtävän kuvat valmiit (22.12.):** `julkinen/joulu/kuvat/luukku-23-kannu-3.webp` (449×348), `luukku-23-kannu-5.webp` (600×456), `luukku-23-hana.webp` (493×600), `luukku-23-kulho.webp` (600×469). Kaikki läpinäkyvää taustaa. Kannut ovat tyhjiä ja keskenään samassa mittakaavassa (näytä samalla skaalalla, niin 5 dl:n kannu näkyy isompana). Kannun lasi on läpinäkyvä: piirrä vesi kannukuvan **alle** (z-index alempi), niin lasi ja ääriviivat jäävät veden päälle. Vesialue kuvan mitoista suhteessa (vasen, oikea, ylä = kannu täynnä, ala = pohja): kannu-3 0.16 / 0.72 / 0.21 / 0.86, kannu-5 0.16 / 0.72 / 0.20 / 0.87. Pinnan korkeus lineaarisesti: ala − (dl / tilavuus) × (ala − ylä). Hana kaataa kannuun, kulhoon kaadetaan lopuksi.

**Luukun 23 äänet valmiit (22.12. ilta, nauha 00105):** `julkinen/joulu/aanet/luukku-23-a.m4a` (75,6 s), `tehtava-23-1.m4a` (11,0 s), `tehtava-23-vaara1.m4a` (5,9 s), `luukku-23-b.m4a` (155,3 s), `luukku-23-koukku.m4a` (12,5 s). Kaikki noin −18 LUFS. Jaot: `aanet/tee_jaot23.py` kalenterikansiossa. Teksti päivitetty dokkiin äänitteen mukaan: «…pelkän lisää-pizzan reseptin.», «Kokkiapina riensi hakemaan mittakannua.», «Minulla ei ole täytteitä, mutta ajattelin, että syötäisiinkö nämä yhdessä sillä aikaa, kun joulupizza paistuu?». Code: tarina.js:n luukku 23 dokin tekstin mukaan, ja ?v=-leima (P119). Marko tarkistaa kolme kohtaa (b-osan «Ota. Jaetaan.», «Jostain kuului…» ja pois jätetty nauru 15:30); jos jokin muuttuu, koordinaattori leikkaa uudelleen.

**Luukku 23, korjaus 22.12. klo 23.50 (Marko):** lopputavut katkesivat («…varall», «…haih»), koska pilkkoja lopetti palan sulkeuman (t, k) kohdalle. Uusi `aanet/hanta.py` jatkaa jokaisen palan loppua niin kauan kuin ääntä tulee ilman 0,25 s:n taukoa (enintään 0,6 s). Kaikki viisi luukun 23 tiedostoa tehty uudelleen; vanhat `aanet/vanhat_versiot/*_tavut_katki_221226.m4a`. Marko: «Ota. Jaetaan.» ok; «Mitä nyt tapahtui?» on kertojan repliikki ja lisätty tekstiin. Pahvin nauru (15:30) jätetään pois (Marko 22.12.: «liian kreisi, pelkkä kertojan kuvailu riittää»). Nykyinen `luukku-23-b.m4a` on lopullinen.

**Luukun 24 äänet valmiit (23.12. yöllä, nauhat 00106 ja 00108).** Kaikki `julkinen/joulu/aanet/`-kansiossa, noin −18 LUFS. Jaot: `aanet/tee_jaot24.py` kalenterikansiossa.
- Tarina: `luukku-24-a` (256,8 s), `luukku-24-b` (59,8 s), `luukku-24-c` (114,7 s), `luukku-24-loppu` (25,7 s, nauha 00108).
- Tehtävä 1: `tehtava-24-1` (12,1 s), `tehtava-24-vaara` (5,2 s).
- Lahja: `lahja-24-1` («Pizza, jossa on», 2,2 s), `lahja-24-2` (4,4 s).
- **Uudet, todisteet-tehtävään:** `kysymys-24-1` «Kuka tietää, mitä muut toivovat?», `kysymys-24-2` «Kuka osaa tehdä joulupizzaa?», `kysymys-24-3` «Kuka haluaa jakaa?» (leikattu Kannen repliikistä) ja `todiste-24-1` … `todiste-24-6` (kortit dokin järjestyksessä).

**Code, todisteet luukussa 24 (lapsi ei välttämättä osaa lukea, Marko 22.12.):**
1. Kun lapsi napauttaa todistekorttia pakassa, kortti valitaan kuten nyt **ja** soi sen ääni `aanet/todiste-24-N.m4a` (N = kortin järjestysnumero luukut.24-datassa, 1–6). Uusi napautus soittaa saman äänen uudelleen.
2. Jokaisessa kysymyslaatikossa on kysymysteksti; napautus tekstiin (ei lokeroon) soittaa `aanet/kysymys-24-N.m4a`. Lokeron toiminta ennallaan.
3. Ääni katkeaa, kun toinen ääni alkaa (sama soitin kuin muualla). Ei uusia emojeja (P110).
4. Korttien 5 ja 6 tekstit muuttuivat äänityksessä: «Poksi halasi P1-ZZ4:n lämpimäksi.» ja «Pahvi antoi P1-ZZ4:lle rakkaimman muistonsa.» Muut kortit kuten dokissa.
5. tarina.js:n luukku 24 dokin lukukäsikirjoituksen mukaan (koordinaattori synkkasi tekstin äänitykseen 23.12.), ja ?v=-leima (P119).

**Luukku 24, korjaus 23.12. klo 0.10 (Marko):** lause «Pienin apina ei ollut koko joulukuussa sanonut sanaakaan.» poistettu tekstistä ja äänestä, ja c-osan hutiotto («Joulupukki nauroi…» alku, 1:30) poistettu. Uudet `luukku-24-a.m4a` (252,8 s) ja `luukku-24-c.m4a` (111,8 s); vanhat `aanet/vanhat_versiot/`.

**Värityskuvat 23 ja 24 uusittu (23.12., koordinaattori):** vanhat oli tehty 21.12. vanhoista päiväkuvista (pipot kuusessa, pyöreäpäinen robotti, lapsiapinat). Uudet viivapiirrokset lopullisista päiväkuvista (`kuvitukset/door_23.png`, `door_24.png`), P144-hahmot. Repossa `julkinen/joulu/varityskuvat/luukku-23.pdf`, `iso-23.webp`, `esikatselu-23.webp` ja samat 24:lle. Vanhat `_tyotiedostot/varityskuvat/vanhat_versiot/julkaistut_231226/`. **Code:** aja `tyokalut/tarina.py`, jotta värityskuvien 23–24 välimuistitiivisteet päivittyvät.

**P1-ZZ4 palautettu alkuperäiseksi luukkujen 13–22 kuviin (23.12., Marko hyväksyi mallikorjauksen luukusta 17: «kelpaa»).** Robotti oli liukunut vaaleanpunaiseksi ja liilaksi, pyöreäpäiseksi ja pipopäiseksi. Vain robotti vaihdettu P144-malliin (luukkujen 10–11 P1-ZZ4), sen asento, ilme ja tila ennallaan (sammunut luukuissa 17, 21-jälkeen ja 22; violetti sydän 18-jälkeen, 19-jälkeen, 20, 21). Myös hologrammien sisällä oleva robotti (19-jälkeen käsi, 22-jälkeen ja 22-jälkeen-2) korjattu. Luukussa 13 robotilla saa olla otsalamppu, koska se valaisee kohtauksen. Uudet `julkinen/joulu/kuvat/luukku-13.webp`, `-13-jalkeen`, `-17`, `-17-jalkeen`, `-18`, `-18-jalkeen`, `-19`, `-19-jalkeen`, `-20`, `-21`, `-21-jalkeen`, `-22`, `-22-jalkeen`, `-22-jalkeen-2`. Vanhat `kuvitukset/vanhat_versiot/*_vanha_robotti_231226.*`. **Code:** nosta kuvien välimuistileima / aja `tyokalut/tarina.py` (kuvien nimet eivät muuttuneet).
Jäljellä: värityskuvat 13 ja 17–22 sekä somekuvat 13 ja 17–19 vanhalla robotilla; somekuvat 20–24 puuttuvat. **Tehty 23.12. klo 12:** värityskuvat 13, 17, 18, 19, 21 ja 22 korjattu (vain robotti piirretty uudelleen, muu sivu ennallaan; 20:ssä ei robottia). Repossa `julkinen/joulu/varityskuvat/luukku-NN.pdf`, `iso-NN.webp`, `esikatselu-NN.webp`; vanhat `_tyotiedostot/varityskuvat/vanhat_versiot/julkaistut_vanha_robotti_231226/`. Somekuvat 13 ja 17–24 sekä postaustekstit `some_postaukset/postaukset_20-24.md` kalenterikansiossa. **Code:** aja `tyokalut/tarina.py`, jotta värityskuvien välimuistitiivisteet päivittyvät.

**Äänittämättömät ohjeäänet (Marko 23.12.):** `tehtava-11-kierros-1…3` ja `tehtava-21-1` jäävät äänittämättä tänä vuonna: «Mennään ilman niitä.» Tehtävät toimivat ilman ääntä. Lauseet ovat yhä listassa `aanet/00_Aanitettavat_korjaukset.md`, jos Marko äänittää ne jonkin muun äänityksen yhteydessä. Ei toimenpiteitä Codelle.

✅ **P146, luukku 23 tehty (Code 22.12.). Luukku 24: ks. alla.**
- **Teksti:** `kasikirjoitus.md`:n luku 23 on lukudokin tekstin mukaan sanasta sanaan, otsikkona «Joulupizzan salaisuus». Marko antoi Codelle luvan tähän chatissa 22.12. («Kyllä, vie luukku 23»). Muihin lukuihin ei koskettu.
- **Tehtävä `kannut`:** lapsi napauttaa kannua ja sitten kohdetta (hana, toinen kannu tai kulho). Hanan voi napauttaa myös ensin. «Kaada tyhjäksi» on kannun alla. Väärästä määrästä kulho pysyy tyhjänä ja vesi jää kannuun. Määrä ei näy numerona, mutta ruudunlukija saa sen sanoina. Neljän desin jälkeen vesi näkyy kulhossa ja lapsi painaa «Jatka tarinaa» (P57). Kulho jää kuittaukseen (P77).
- **Coden muotoilemat tekstit (ei dokissa, Marko voi muuttaa):** «Napauta kannua ja sitten hanaa, toista kannua tai kulhoa.», «Napauta ensin kannua.», «Kannu on tyhjä.», «Kannu on jo täynnä.», kuittaus «Mittasit taikinaan täsmälleen neljä desiä vettä.» ja apukuittaus «Basso mittasi veden kahdella kannulla.»
- **Vartija:** kävelyhaara `.kannut` ja 24 mutaatiota (`--mutaatiot --vain=P146`). Leimat `?v=2026122201`.
- **Kulho kerää veden (Marko 23.12., korvaa kohdan «kulho pysyy tyhjänä»):** Marko kaatoi kulhoon 2 dl + 2 dl, ja kulho torjui oikean ratkaisun. «Muuta niin, että sen voi ratkoa kummallakin tavalla.» Osissa kaataminen kelpaa, ja kulhon voi tyhjentää. `tehtava-23-vaara1` soi vain, kun vettä tulisi yli neljä desiä; vesi jää silloin kannuun.
- **Haaste (Marko 23.12.):** «yhdellä kertaa neljä dessiä on kyllä ajattelua vaativa homma, joten sekin olisi hyvä olla vaikka lisätehtävänä». Osissa täyttänyt lapsi näkee tekstin «Taikinassa on neljä desiä vettä. Onnistutko kaatamaan kerralla neljä desiä?» ja napin «Kokeile». Haasteessa kelpaa vain neljä desiä kerralla (muuten `vaara1`), ja «Jatka tarinaa» on koko ajan esillä. Onnistuminen: «Onnistuit! Kaadoit neljä desiä kerralla.» Tekstit ovat Coden, ja haastetta ei ole äänitetty. Kymmenen uutta mutaatiota, leimat `?v=2026122302`.
- **Tilavuudet ja kulhon määrä näkyvät (Marko 23.12., korvaa kohdan «ei numeroita»):** «pitäisi näkyä ne mitta-astioiden tilavuudet ja se, paljonko kulhossa on kulloinkin vettä. Mitta-astioiden kokoja ei muista tehtävää tehdessä.» Kannujen alaosassa lukee «3 dl» ja «5 dl» ilman täyttörajaa (Marko 23.12.: «Laske sitä dl-merkintää alemmas ja ota pois tuo täyttöraja»), ja kulhon kyljessä on veden määrä, joka muuttuu kaataessa (0–4 dl). Kannussa oleva määrä näkyy yhä veden korkeutena. Seitsemän uutta mutaatiota, leimat `?v=2026122308`.

✅ **P146, luukku 24 tehty (Code 23.12.).** Marko pyysi toteutusta chatissa 23.12. («toteuta luukut 23 ja 24»).
- **Teksti:** `kasikirjoitus.md`:n luku 24 on lukudokin tekstin mukaan sanasta sanaan (äänitykseen synkattu versio). Vanha teksti on dokin säästössä. Lopputervehdys on koukun paikalla ja soittaa `luukku-24-loppu`n.
- **Todisteet:** kortti ja kysymyksen teksti puhuvat napautuksesta. Kortti kelpaa vain oikean kysymyksen alle: väärä lokero heilahtaa ja kortti pysyy valittuna. Väärä nimi soittaa `tehtava-24-vaara`n. Korttien kuvat ovat luukkukuvien rajauksia (`rajaus` `tehtavat.json`:issa).
- **Jälkeen-kuva** tulee todisteiden jälkeen (`jalkeenKuva` vuorossa), myös kuvakirjassa.
- **Lahja:** kolme napautusta, lapsen toivepizza paketin päällä. Ilman toivetta täytteet valitaan paketin omaan pohjaan. Pelkkä pohja on sekin toive: silloin soi `taytteet/pelkka-pohja`. Vanha «Hetkinen»-varapolku (`VARAPOLKU`-merkintä) on poistettu.
- **Lyhty:** yläpalkin lyhty on sammunut, kun luukku 24 on koettu.
- **`reki`** jää koodiin odottamaan luukkua.
- **Coden muotoilemat tekstit (ei dokissa, Marko voi muuttaa):** «Napauta korttia ja sitten kysymystä, jonka alle se kuuluu.», «Napauta nyt paikkaa kysymyksen alla.», «Napauta ensin korttia.», «Kortti kuuluu toisen kysymyksen alle.», «Napauta seuraavaa korttia.», «Kuka sopii kaikkiin kolmeen?», «Napauta lahjaa.», kuittaukset «Selvitit, kuka on joulupukki.» / «Kansi selvitti, kuka on joulupukki.» ja «Avasit lahjasi.» / «Basso auttoi avaamaan lahjasi.»
- **Vartija:** kävelyhaarat `.todiste` ja `.lahja`, 31 mutaatiota (`--mutaatiot --vain=P146/24`). Leimat `?v=2026122301`. Vanha varapolku kantoi myös kolmea P72-mutaatiota; niillä on nyt omat väitteensä (`karusellinSaannot`).

## P147 (24.12. klo 8.30) Luukku 24: korjaukset Markon testin jälkeen. Code tekee HETI, luukku on auki.

Marko testasi luukun 24 puhelimella 24.12. aamulla.

1. **Äänet korjattu (koordinaattori, valmiina repossa):** `aanet/luukku-24-a.m4a` (260,4 s): mukaan puuttunut «Sen kädessä oli lasikupu,» (pizzamiljonäärin kohta), vatsojen murinat kokonaan («Sitten toisen» puuttui) ja Kannen «Ja kolmas:». `aanet/kysymys-24-3.m4a`: alkaa nyt «Kuka haluaa jakaa?» (ennen puuttui «Kuka»). Ei koodimuutosta, mutta nosta äänien välimuistileima.
2. **Todistekortit eivät saa olla valmiiksi järjestyksessä.** Nyt kortit tulevat pakkaan kysymysten järjestyksessä (kaksi ensimmäistä 1. kysymykseen jne.), joten tehtävä ratkeaa itsestään. Näytä kortit pakassa järjestyksessä **3, 6, 1, 5, 2, 4** (kortin numero = `todiste-24-N`, äänet ja oikeat lokerot pysyvät kortin numeron mukana). Kiinteä järjestys, ei satunnaista, jotta jokainen lapsi saa saman tehtävän; vierekkäin ei ole kahta saman kysymyksen korttia.
3. **Ääninappi kysymyksiin ja kortteihin.** Lapsi ei välttämättä osaa lukea. Jokaisessa kysymyslaatikossa näkyvä pieni kaiutinnappi (sama SVG-kuvake kuin muualla kalenterissa «Kuuntele»-toiminnossa, ei emojia, P110), joka soittaa `kysymys-24-N`. Kortin napautus soittaa `todiste-24-N` (P146:n lisäys 22.12.); jos se ei vielä soi, korjaa. Ääni katkaisee edellisen äänen.
4. **Lahjapizza näyttää liian tyhjältä.** Nyt jokaista valittua täytettä on pizzassa yksi pala. Piirrä jokaista valittua täytettä **8 palaa**, levitettynä tasaisesti pohjan sisälle (enintään 75 % säteestä, ei reunan yli), pieni satunnainen kierto ja koon vaihtelu (±10 %), kiinteällä siemenellä, jotta kuva on joka kerta sama. Kahdella täytteellä 16 palaa sekaisin, ei rinkeissä.
5. **Varakulku (laitteella ei tallennettua toivetta):** Marko teki pizzan itse luukussa 24, ja silti kalenteri sanoi «Juuri sitä sinä toivoit jo joulukuun toisena päivänä». Varakulussa soi vain `lahja-24-1` ja täytteiden sanaäänet, **ei** `lahja-24-2`:ta, eikä tekstiä «…toivoit jo joulukuun toisena päivänä» näytetä. Tallenna valinta toiveeksi kuten luukussa 2.
6. Testaa 360 × 640: kortit sekaisin, kaiutinnapit soivat, lahjapizzassa runsaasti täytteitä, varakulku ilman lahja-24-2:ta. Linkki `?paiva=24`.

✅ **P147 tehty (Code 24.12.).** Muutokset ovat sekä kalenterissa että kuvakirjassa.
- **Kortit:** järjestys on datassa (`jarjestys` `tehtavat.json`:issa). Kortin numero, ääni ja oikea kysymys pysyvät kortin mukana.
- **Kaiutin:** 44 px:n nappi joka kysymyksessä. Se soi myös silloin, kun lapsi on ottanut äänen pois päältä. Kortin napautus soittaa kortin, kun ääni on päällä. Kysymyksen tekstin napautus toimii ennallaan.
- **Pizza:** 8 palaa täytettä kohti, sekaisin ja joka kerta samoin. Palat ovat sitä isompia, mitä vähemmän niitä on. Sama koskee paketissa tehtyä pizzaa. Jos lapsi on itse laittanut siihen vähintään yhtä monta palaa, hänen oma asettelunsa jää.
- **Lause:** `lahja-24-2` ja «Juuri sitä sinä toivoit jo joulukuun toisena päivänä.» tulevat vain, jos luukku 2 on koettu ja toive oli jo laitteella. Muuten teksti on «Pizza, jossa on {TOIVE}.»
- **Äänien leima:** äänitiedostoilla ei ole `?v=`-leimaa. Palvelin antaa niille 10 minuutin välimuistin, joten korjatut äänet tulevat laitteille itsestään.
- **Vartija:** 13 mutaatiota (`--mutaatiot --vain=P147/24`). Leimat `?v=2026122401`.

## Odottaa Markon päätöstä

- **Idea, harkinnassa (Marko 20.12.): Pahvi on tämän vuoden joulupukki.** Pahvi löytää joulun ihmeen ja oppii taas jakamaan ja iloitsemaan jakamisesta, kun näkee, että apinatkin oppivat sen. Vaikuttaa luukkuihin 22–24: luukun 23 salapoliisitehtävän vastaus (nykyisin vaihtoehdot Basso, Poksi, Basso ja Poksi yhdessä, lyhdyn kantaja) ja luukun 24 reki. Kirjoitettu luonnokseen P137 (20.12.); lopullinen päätös Markon luvun jälkeen.

- **Luukun 22 luvut** (ei kiireellinen).
- Tietokonenäkymä (kuva pieni keskellä, reunat tyhjinä): ei kiireellinen, joulukuun aikana.
- **Muut avoimet Markon päätökset** (Coden tarkistus 21.12.): ks. alla «Tilakatsaus 21.12.2026», kohta B.

## Tilakatsaus 21.12.2026 (Code tarkisti koko lokin repoa vasten)

Marko 21.12.: «Tarkasta koko P-lista, että se olisi ajantasalla.» Kohdat P1–P140 verrattiin repoon: git-historiaan, koodiin, `tehtavat.json`:iin, `kasikirjoitus.md`:hen sekä kuva- ja äänikansioihin. Kaikki alla mainitut commitit on tarkistettu olemassa oleviksi. Vanhoja kohtia ei kirjoitettu uudelleen. Tämä osio kertoo, mikä on yhä auki, mikä on korvautunut ja mikä on tehty ilman tilamerkintää.

### A. Yhä tekemättä

1. **Marko 21.12.: «Käsikirjoitusta ei ole vielä korjattu luukkuihin 22–24. Eli siitä ei kannata nyt murehtia.»** Kohdat 1 ja 2 odottavat siis luukkujen 22–24 käsikirjoituskorjausta. **Luukku 22 (aukeaa 22.12.), P98:n «Korjattava ristiriita»:** pizzamiljonäärin repliikki «Muistin koodin heti, kun lakkasin laskemasta paloja. Se oli kolme.» on yhä luukussa 22 (`kasikirjoitus.md` noin rivi 1457, livenä `tarina.js`:ssä). Se poistuu P137:n mukana. Jos P137 ei ehdi, koordinaattori poistaa rivin käsikirjoituksesta ennen avautumista.
2. **Luukut 22 ja 23, koukku (P30):** käsikirjoituksessa ei ole `[[KOUKKU]]`-osaa, vaikka luukuissa 1–21 on. Koukut tulevat P137:n mukana.
3. **P80 (c)–(d), uusi Poksi vanhoihin kuviin:** aloitusoppaan kuva (`opastus-basso-poksi.webp`), vaihekuvat 1–2 sekä luukkujen 1–7 päivä-, jälkeen- ja värityskuvat ovat yhä 30.11.–4.12. versioita. Kansiota `vanhat_versiot/poksi_vanha/` ei ole. Vaihekuvassa 2, joka näkyy luukun 22 kokemiseen asti (P139), Bassolla on vanha messinkilyhty (P81). Myös varmistuskortin `poksi-kysyy.webp` (P52) on vanha Poksi (`77cf86b`, 3.12.).
4. ✅ **Tehty 21.12. (Code). P46, ruututekstien ajatusviivat (Codelle):** `tehtavat.js` noin rivit 625 ja 697 «En löydä — näytä mistä etsiä» ja noin rivi 1033 «Vedä pala pizzaan — tai napauta palaa ja sitten pizzaa.» Tekstit korjataan P46:n muotoon. Samalla päivitetään `kalenteri.js`:n vartija (noin rivi 11198), joka vertaa vanhaan merkkijonoon ja jäisi muuten aina todeksi.
5. ✅ **Tehty 21.12. (Code). P22, Tekijät:** rivi «Kertoja: Marko Blomqvist» puuttuu. `index.html` (noin rivi 344) sisältää yhä vain kommentin «kun äänitteet tulevat», vaikka äänet tulivat 1.12.
6. ✅ **Tehty 21.12. (Code). P10, «Lue tarina» -kuvakirja:** Marko 21.12.: «Kyllä me halutaan se kuvakirja tehdä». Oma sivu `kirja.html`, linkki lyhtyvalikossa, PDF värityskuvineen. **23.12.: PDF poistui, luukku on aukeama ja tehtävät voi tehdä kirjassa (ks. P10:n tilarivi).**
7. ✅ **Tehty 21.12. (Code). P35 kohta 1, kirjekortti:** korttia ei ole, vaan Basson kirje näkyy tavallisena kursiivina (`.tarina em`). Kohta 2 (itsetesti) on tehty.
8. **P36, täyteäänet luukussa 24:** täytteiden nimet soivat vain luukussa 2 (`aani.js`), joten luukun 24 {TOIVEPIZZA} jää ilman niitä. Tehdään luukun 24 äänitteiden mukana.
9. **P30, koukkujen pohjamusiikki:** valitsematta, eikä paikkaa `aanet/pohja-koukku.m4a` ole koodissa. Code 21.12.: kun musiikki valitaan, se miksataan koukkuäänitteisiin äänen käsittelyssä eikä soiteta sivulla erikseen (yksi soitin P68:n jälkeen, eikä iOS salli äänenvoimakkuuden säätöä). Perustelu on P30:n tilarivissä.
10. **Äänittämättä:** `tehtava-11-kierros-1…3` (P93 A.2) ja `tehtava-21-1` (P135). Koodi on valmis, ja joulukoe näyttää molemmat 🟡-rivinä. Kalenterikansion äänityslistaan `aanet/00_Aanitettavat_korjaukset.md` lisättiin 21.12. molemmat repliikkeineen (Code). Äänitys on Markolla.
11. **P91 kohta 1 ja P93 D.2:** luukun 11 omia laatikko- ja pizzakuvia ei tehty, vaan tehtävä käyttää luukun 10 laatikkokuvia. Luukku on mennyt, joten kohdan voi sulkea.

### B. Markon päätettävät (kysytty, vastausta ei ole lokissa)

- ~~**P10:** tehdäänkö «Lue tarina» -kuvakirja, vai poistuuko kohta?~~ Vastattu 21.12.: tehdään (ks. A6).
- **P80 (c)–(d):** uusitaanko Poksi luukkujen 1–7 kuviin, aloitusoppaan kuvaan ja vaihekuviin 1–2, vai jätetäänkö ennalleen?
- **P72 (b)–(d):** ruututila on yhä esikatselu (`?ruudut=1`). Jääkö se esikatseluksi joulun yli?
- **P75, jäännös:** luukun 4 palarivin suora ylösliu'utus vierittää yhä. Vaihtoehdot ovat vaakakaruselli, JS-vieritys tai ennallaan; luukku on mennyt.
- **P76:** luukun 5 pizza jää 390×664-ruudulla taitteen alle. Vieritetäänkö lapsen puolesta?
- **P40:** otsikoita ei ole luettu ääneen (käytäntö luukuissa 15–21). Vahvistetaanko käytäntö?
- **P57:** reki on luukun 24 päätehtävä eikä lisätehtävä. Tehdäänkö luukulle 24 erillinen lisätehtävä?
- **P94:** luukun 24 loppuosa oli noin 3:20. Pituus tarkistetaan P137:n tekstistä 2 minuutin sääntöä vasten ennen äänitystä.
- **P68 kohta 3, P69, P70 kohta 3 ja soittimen kolmas tila:** iPhone-kuittaus puuttuu. Kohdat ovat todennäköisesti kunnossa, koska P89–P93:n puhelintesteissä ei näkynyt vikaa.
- **Mutaatiosarjan rinnakkaistaminen:** ks. 8.12. merkintä tämän tiedoston lopussa.

### C. Korvautuneet kohdat: lue myöhempi kohta ennen vanhaa

- **P2:** luukku 20 ei ole enää laskuluukku (parit, P114/P134). Laskuluukut ovat 5, 10, 11 ja 19.
- **P3:** luukussa 19 pizzan arvo näkyy tehtävän aikana (P132).
- **P5:** luukku 23 toteutettiin supistettuna (`98b7413`: 4 vaihtoehtoa, 6 korttia). Korvautuu P137:llä.
- **P7:** luukun 7 kuittaus korvautui P64/P74:llä.
- **P8:** luukku 12 korvautui P95:llä ja luukku 21 P135:llä.
- **P11:** äänten käsittely tarkentui P37:ssä, P69:ssä ja P128:ssa. ⚠️ Alun hiljaisuutta ei leikata (P69). Kuuntelunapit korvautuivat soitinpalkilla (P72, P73).
- **P13:** luukun 2 kysyjä on Poksi (`8f359b0`). Luukun 18 kohdat raukesivat, koska luukku kirjoitettiin uudelleen (P130, P131).
- **P18:** luukun 11 äänijako korvautui P91/P92:lla (`luukku-11-c`:tä ei ole).
- **P20 kohta 4 ja P21 kohta 3:** tausta näkyy myös puhelimella, ja asennettuna on yksi sumennus (Marko 1.–2.12., `0f0a2bb`, `7931ed1`).
- **P26:** `tarina.py` toimii ilman kuvalähteitä (`7bebd92`), joten käsin korjausta ei tarvita.
- **P27:** nimiehdotukset ratkesivat (Marko 1.12.; luukku 11 P56/P92, luukku 18 P131).
- **P34:** luukun 16 kohta raukesi, koska luukku kirjoitettiin uudelleen. Sääntö tarkentui P81:ssä ja P88:ssa.
- **P37:** Code leikkaa ja käsittelee äänet P128:n ohjeen mukaan.
- **P44:** osoitinta ei tehty, ja luukku 4 on mennyt. Kohta on suljettu.
- **P46:** «vaihekuva» tarkoittaa tässä luukun päiväkuvaa (`luukku-NN.webp`), ei P129–P140:n taustakuvaa `vaihe-N.webp`. Värityskuvien jakelu on toteutettu (`4626d43`, `c307ad3`). Kuulijan korvan läpiluku ratkesi äänityksissä.
- **P46, P47 B ja P54, luukkujen 14–21 kuvat ja paikat:** vanhentuneita, koska tehtävät tehtiin uudelleen (P98–P135). Kiilakuva, reseptin aukko ja katkoviivapaikat on poistettu, ja `tyokalut/kuvajono.txt` on tyhjä.
- **P56:** luukun 11 nimi on «Voiko kaikkea punnita?» (P92).
- **P65:** luukkujen 16 ja 18 rivit poistuivat uudelleenkirjoituksessa. Periaate on voimassa.
- **P72 kohta 4:** tehtäväosion omaa Jatka-nappia ei ole, vaan tehtävän Jatka vie suoraan eteenpäin (Marko 9.12., `c07f73c`).
- **P75, mittaus «vetoja kuusi»:** vanhentunut. Vetoja on nyt myös luukuissa 9, 15, 17, 18 ja 21.
- **P76 ja P77, numero käytetty kahdesti:** rivin noin 841 P76 koskee hiljaisia repliikkejä ja rivin noin 846 P77 luukkua 8. Viittaus ilman tarkennusta tarkoittaa ensimmäisiä P76:ta (ruututila) ja P77:ää (luukun 7 kuittaus).
- **P77 (luukku 7), tulosvartijat:** luukun 11 tulos on kolme yhtälöä (P91) ja luukun 19 arvopizzarivi (P132). Molemmat mitataan mutaatioin.
- **P78:** luukun 9 tarina ja kuvat korvautuivat P83:lla, kysymys P85:llä ja jakaminen kahdeksi vaiheeksi P86:lla. `tehtava-09-2` ei ole käytössä.
- **«Hahmojen tuntomerkit kuvissa» (P52:n yhteydessä, Marko 3.12.):** Poksin kuvaus korvautui P79:llä, P80:llä ja P136:lla (litteä, lähes neliön muotoinen pizzalaatikko, referenssisarja v2).
- **P95:** ⛔ «luukku 18 ei saa muuttua» ei ole enää voimassa. Luukku 18 on `leikkaa` (P131).
- **P98, kaari 14–24:** korvautui P109:llä, P126:lla, P127/P130–P135:llä ja luonnoksella P137. Voimassa on vain periaate «Pahvi pysyy pahana luukkuun 22 asti».
- **P101 kohta 5 ja P110 kohta 2 («Ohita» tekstilinkiksi):** kumottu P117 kohdassa 2. Nappi pysyy kultareunaisena.
- **P102 kohdat 2–3:** numerot siirtyivät. Jakotehtävä on luukussa 15 ja valokuvat luukussa 16 (P109, P117).
- **P103:** toteutui osin (luukut 14 ja 19). Motiivi korvautui P130:ssa: Pahvi suojeli robottia.
- **P104, P107 ja P108:** ehdotukset eivät toteutuneet sellaisinaan, vaan korvautuivat P109:llä, P126:lla, P130–P135:llä ja P137:llä. Luukun 20 parit toteutuivat P114:ssä.
- **P109:** hyväksyttiin P111:ssä. Otsikot korvautuivat P121:llä ja P126:lla, ja kierroksia on neljä (P118).
- **P111:** toteutettu `3daba70`. Myöhemmin muuttuivat kierrokset (P118), Jatka-nappi (P113), resepti (odottaa luukkua, `70_resepti_odottaa_luukkua.md`) ja otsikot (P121, P126).
- **P117 kohta 3, kuvajono:** vanhentunut, koska luukkujen 17–19 tehtävät vaihtuivat (P126, P131, P132).
- **P121:** luukku 18 ei ole «Viimeinen lukko» vaan «Violetti sydän» (P131).
- **P122:** kulmapisteet poistettiin (P125).
- **P130:** luukun 18 «Isompi pala» ja kahdeksasosat korvautuivat P131:llä (2, 4 ja 3 apinaa), sydän P133:lla ja luukut 22–24 luonnoksella P137.
- **`docs/`-ohjeet (P20 kohta 11, P45–P82 useissa kohdissa):** historiaa. `docs/` ei ole gitissä 8.12. jälkeen (`4b0b0cb`), vaan julkaisu rakentuu GitHub Actionsissa.

### D. Tehty, mutta kohdassa ei ole tilamerkintää

- **P1–P44:**
  - E1–E6 `f89d9fc`, `4443181`
  - P9 `4443181`, P12 `171a64f`, P14 `ad75464`
  - P15–P16 `e0a7b99`, P17 `a7dd705`, P18 `b259a90`
  - P19 `794bb61`, P20 `39fabc2`, P21 `65b9bac`
  - P22 `b3c5ff6` (paitsi kertojarivi, kohta A5), P23 `e65dcc3`
  - P31 `0adab18`, P32 `ffc4944`
  - P36 `3793eb7` (luukku 2), P38 ja P41 `d8f4fda`
  - P39 `ad96802`, P40 `97fd90f`
  - P41 myös `cff2a27`, P41b `7ef12e1`, P43 `02f36ed`
- **P45–P79:**
  - P45 `b8ed085`, P47 `af98ef1` ja `c8ec21e`
  - P48–P49 `961b4c4`, P50 `bb28a93`
  - P51–P52 `be552e0`, P53 `a551651`, P54 `df76c5c`, P55 `1a4b878`
  - P57 `379f3a0`, P60 `657cb71`, P61 `7235088`
  - P62 `3219756`, P64 `2f4fe32`
  - P77 (luukku 8) kohta 4 `c7788af`
- **P80–P115:**
  - P83 kohta 6 `1f1c813`, P85–P86 äänet `e72bfcf`
  - P86 `0c04884` ja `fbfbfe3`, P87 `06d004b`…`13656ca`
  - P89 `eab3818`, P91 `1071992`, P92 `95cb6cd`, P93 `1469a30`
  - P95 `7e60352`, P96–P97 `6f5e266`
  - P100 `a4bf534`, P101 `7c63271`, P110 `622b21f`
  - P111–P113 `3daba70` ja `b1a6972`
  - P114 `c19bf7e`, P115 `41be30e`
- **P116–P140:**
  - P116 kohta 2 `7934b36` (muissa tehtävissä ei ollut kaksoispäätettä)
  - P117, P118 ja P120 «Codelle» `b15b394`
  - P122–P124 `08784d6`
  - P126 `1d87e7f` ja `b4b8376`, P128 `b4b8376`
  - P131 `988c3e6`, P132 `f1ba591`
  - P134 `a20aaf3` (tehtävä muuttui Markon pyynnöstä 20.12.: `ef1e6be`, `a1391d2`)
  - P135 `30c1365` ja `4abe6f6`

## Coden ehdotuksista: mitä voi aloittaa heti

**Tila 21.12. (Code):** historiaa. Kaikki tämän osion kohdat tehtiin 30.11.–10.12. Luukkujen 15, 19 ja 20 tehtävät vaihtuivat myöhemmin (P117, P132, P134), eikä luukun 19 sydänpohjaa enää tarvita.

- **Ensin** testipalautteen 3 A-kohdat (A1, A2, A4 ja A5; A3 korvautuu E5:llä) ja etusivun kohdat E1–E6. Ne tehdään ennen 1.12. klo 00, ja luukun 2 kyltti (E6) ennen 2.12.
- **Sen jälkeen luukku 8** (leikkaus), Coden ehdotuksen mukaan. Se ei odota mitään päätöstä.
- Luukut 9 ja 15 voi rakentaa ehdotuksen mukaan (luukun 4 ele).
- Luukut 10, 19 ja 20 voi rakentaa P2:n ja P3:n mukaan.
- **Luukun 19 sydänpohja:** koordinaattori tilaa kuvan ChatGPT:ltä (tyhjä ja paistettu). Älä lisää sitä Coden kuvatilauksiin.

Koordinaattori päivittää tämän tiedoston, kun päätökset tulevat.

---

### ✅ 8.12.2026 — Tarkistuksen ja sivuston tehokkuus mitattu (Marko kysyi)

**Tarkistuksen kesto, mitattu:**

| ajo | kesto | mita se kattaa |
|---|---|---|
| `--ankkurit` | **0,13 s** | osuuko jokainen 151 mutaatiota koodiin |
| tavallinen `joulukoe.py` | **10,6 s** | data, 2 lapikavelya, varasto, tulostus, 2 puhelinleveytta |
| `--vain=<rajaus>` | **~20 s** | yhden luukun mutaatiot |
| `--mutaatiot` koko sarja | **9 min 4 s** | 151 mutaatiota, ~3,6 s/kpl |

**Tehty:** ankkuritarkistus siirrettiin halpaan ajoon (`27be4f2`). Se ajettiin ennen vain
`--mutaatiot`in alussa, eli vain kun joku maksoi 9 minuuttia. Hinta 0,7 s/ajo.

**Sivuston rakenne, mitattu:** koodi 837 kt raakana → **270 kt pakattuna** (GitHub Pages
tarjoilee gzipilla). Ensilatauksen kuvat ~540 kt. Kaikki kuvat ovat jo WebP, aanet m4a.
Skriptit ovat `</body>`:n edella, joten ne eivat estä ensimaalausta. Aanet ja luukkukuvat
haetaan vasta tarvittaessa (`aani.js` kayttaa yhta uudelleenkaytettavaa `Audio`-oliota,
luukkukuva haetaan luukun avauksessa) — 51 Mt:n kansiosta ensilataus koskee ~1,4 Mt.

**Korjattu:** `merkitysten-logo-valkoinen.svg` oli index.html:ssa kahdella eri
valimuistiavaimella (rivi 116 ilman leimaa, rivi 363 leimalla), joten sama tiedosto
haettiin kahdesti ja rivi 116 olisi tarjoillut vanhaa logoa leiman noston jalkeen (`1771ce1`).

🟡 **EI tehty, Markon paatos:** mutaatiosarjan rinnakkaistaminen (8 ydinta → arvio 9 min
≈ 2 min). Koodissa on tasta mitattu varoitus 7.12.2026: luukun 6 vartija jai huomaamatta
**4/6 rinnakkaisessa ajossa** mutta 1/5 perakkaisessa, koska kuorman alla animoitu siirto
luetaan ennen kuin se on DOMissa. Rinnakkaisuus siis nopeuttaa ja samalla heikentaa
vartijoita. Luukun 6 oma ajoitusriippuvuus on nyt poistettu (`ea6ba4c`), mutta muita ei ole
kayty lapi.
