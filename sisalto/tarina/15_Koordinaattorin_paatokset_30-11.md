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

## Coden ehdotuksista: mitä voi aloittaa heti

- **Ensin** testipalautteen 3 A-kohdat (A1–A5). Ne pitää tehdä ennen 1.12. klo 00.
- **Sen jälkeen luukku 8** (leikkaus), Coden ehdotuksen mukaan. Se ei odota mitään päätöstä.
- Luukut 9 ja 15 voi rakentaa ehdotuksen mukaan (luukun 4 ele).
- Luukut 10, 19 ja 20 voi rakentaa P2:n ja P3:n mukaan.
- **Luukun 19 sydänpohja:** koordinaattori tilaa kuvan ChatGPT:ltä (tyhjä ja paistettu). Älä lisää sitä Coden kuvatilauksiin.

## Odottaa Markon päätöstä (älä rakenna vielä)

- Vaaka vain luukussa 11 vai useammin.
- Luukun 7 käsikirjoitusrivi "Poksi yhdisti palat." pois vai ei (testipalaute 3, K3).
- Luukut 12 ja 21: ennuste ensin ennen avaamista ja täyttämistä.
- Luukun 22 luvut. Tämä ei ole kiireellinen, koska luukku aukeaa 22.12.

Koordinaattori päivittää tämän tiedoston, kun päätökset tulevat.
