# Digitaalinen kalenteri – suunnittelun reunaehdot

Tämä dokumentti on jatkosuunnittelun pohja eikä vaatimus toteuttaa vielä koodia. Uusi käsikirjoitus korvaa aiemman joulupizzamysteerin sisältödatan; vanhojen luukkujen kuvia tai tehtäviä ei pidä käyttää automaattisesti uuden juonen kanssa.

## Käyttäjän kokemus

Pääkuva täyttää mahdollisimman suuren osan kännykän tai tabletin näytöstä, mutta koko kuvan on oltava saatavilla rajaamatta luukkuja pois. Käytä 2:3-kuvaa skaalattuna kuvasuhteen säilyttäen, mahdollista suurennus ja pyyhkäisy; tietokoneella kuvan vierelle voi sijoittaa tarinapaneelin. Numerot sekoitetaan ympäri kuvaa ohjelmallisesti. Ensimmäinen luukku on Basson lyhdyssä. Lapsi etsii päivän luukun, avaa sen, tutkii päiväkuvaa, kuulee tai lukee tarinan ja saa auttaa hahmoja. Tehtävän jälkeen näkyy jatko ja muutos tehtaassa.

Tarinan sisältö kannattaa myöhemmin jakaa kolmeen osaan: `story_before`, `challenge`, `story_after`. Käsikirjoituksen kaikki valmiit ratkaisut eivät saa näkyä ennen tehtävää. Säilytä alkuperäinen käsikirjoitus omana lähdetiedostonaan. Oikean vastauksen voi ilmoittaa toiminnalla, kuvallisella ratkaisulla, sanoin tai symbolisesti. Avustettu eteneminen on yhtä lailla tarinaan osallistumista.

## Päivämäärät ja eteneminen

- Vuosi asetettavissa; Suomen aikavyöhyke Europe/Helsinki. Luukut 1–24 avautuvat päivämäärän mukaisesti; aiemmat avattavissa aina uudelleen.
- Tallennus selaimen localStorageen ilman käyttäjätilejä, erikseen kalenteriversio/vuosi. Kehittäjätila, jossa päivämäärärajoituksia voi testata.
- Pidä löydetyt, avatut ja loppuun koetut luvut erillisinä tiloina. Vaihda pääkuvaa vasta juonellisen käänteen jälkeen, ei pelkän kellon tai klikkauksen perusteella. Jos päiviä jää väliin, tarjoa tapa kokea tarina järjestyksessä. Älä pakota ratkaisemaan tehtäviä yksin; vihjeet ja avustettu eteneminen hyväksytään.
- Kun 24. luukku on koettu, näytä lopullinen juhlanäkymä. Vanhojen luukkujen uudelleenlukeminen ei palauta tehdasta pysyvästi synkäksi.

## Visuaalinen tekninen malli

Säilytä viiden kuvan dramaturgia tiedostossa `calendar_design.json` (mukana). Luo myöhemmin jokaiselle luukulle tunniste, suhteellinen x/y tai polygonipisteet, selite, avautumisalue ja vaihtoehtoinen saavutettava käyttöliittymäelementti. Tarkista kohdistus kaikilla viidellä taustalla; nykyisten luonnosten välillä on pieniä geometrisia eroja. Jos tarvitaan pikselitäsmällinen muutos, käytä lukko-, valo-, savu- ja hahmoelementtejä erillisinä läpinäkyvinä tasoina tai kohdista kuvat käsin. Älä venytä taustoja.

Yksittäiset luukkukuvat tulevat myöhemmin samaan 2:3-pystyformaattiin tai tarvittaessa luettavaan sarjakuvamuotoon. Käytä tiedostonimiä `door_01.png` jne., numerot ja otsikot ensisijaisesti käyttöliittymässä. Vanhoja eri juoneen tehtyjä kuvituksia ei ole tässä uudessa paketissa. Luukkujen pienet paljastukset voivat olla luonnollisen muotoisia kurkistusaukkoja päiväkuviin tai taustaa täydentäviä elementtejä.

## Pelien rajapinta ja saavutettavuus

Pidä tehtävät, tarinat, pelit, taustat, äänet ja käyttöliittymä erillisinä. Ehdotettu pelirajapinta: luukun tunnus, asetukset, onnistumis- tai avustetun etenemisen tapahtuma, paluu tarinaan. Jos käytät iframea ja postMessagea, tarkista lähettäjä, sallittu origin ja viestin rakenne; älä oleta ulkoisten pelien tukevan rajapintaa. Tarjoa paluupainike ja vaihtoehtoinen tehtävä. Olemassa olevien Pizza Love -pelien tiedostoja ei toimitettu tämän paketin yhteydessä.

Koskettava ja näppäimistöllä käytettävä käyttöliittymä, kuvallisten tehtävien tekstivastineet, riittävät osuma-alueet ja kontrastit, toiminta ei perustu ainoastaan väriin, ei pakollisia ääniä, ei vilkkuvia tehosteita. Äänet käynnistyvät käyttäjän toimesta. Tarinalle oma mahdollisuus tekijän äänittämään ääneenlukuun; tekstin saa aina näkyviin. Älä kerää lapsen henkilötietoja. Kieliversiot myöhemmin mahdollisia.

## Arvioitavat asiat ennen toteutusta

1. Onko tarina pedagogisesti ja emotionaalisesti yhtenäinen tekijän ajattelun kanssa?
2. Onko matematiikka luontevasti tarinan sisällä vai ulkoapäin liimattua? Voiko lasta auttaa enemmän kuin pyytää oikeaa lukua?
3. Onko osallisuus ja antaminen kuvattu ilman pakkoa ja suoritusten moraalista arvottamista?
4. Onko Pahvin epäilyn, paljastuksen ja mukaan palaamisen kaari uskottava? Jääkö juoneen aukkoja (esim. lukittu kassakaappi luvussa 22, näkyvien päivien määrä luvussa 7, sydänpalan muoto, joulupukin odotuksen pohjustus)?
5. Tarvitaanko joidenkin lukujen toiminnallisia, kuvallisia ja sanallisia tehtäviä syventää? Luukut 22 ja 23 kaipaavat vielä konkreettisen tehtävän vahvistamisen.
6. Toimiiko viiden kuvan vaihtorytmi? Älä paljasta loppua etukäteen.
7. Onko tämä lapselle ensisijaisesti hauska jouluseikkailu, eikä tehtäväpankki?

Tavoitteellinen ikäryhmä on alustavasti noin 6–12 vuotta; tätä ei pidä käsitellä lopullisena rajauksena. Suunnittele joustavaa tukea nuoremmille ja syventäviä oivalluksia vanhemmille. Tarinasta saa nauttia yhdessä aikuisen kanssa.
