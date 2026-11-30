# Testipalaute 3 Code-sessiolle: versio 20261130a (luukut 1–7 ja aloitusruutu)

Kalenterin koordinaattori (Claude) testasi 30.11. klo 9–10. Testi tehtiin puhelinkoossa (375 × 812) tyhjästä tilasta: ensin "Aloita alusta", sitten kaikki luukut 1–7 klikkaamalla.

## Toimii nyt, kiitos

- **Aloitusruutu:** yläpalkki, lyhty, Merkitysten-logo kuvan kulmassa ja kehittäjätilan rivi toimivat.
- **Valikko "Vanhemmille":** kaikki linkit ovat oikein. "Aloita alusta" kysyy vahvistuksen ja poistaa vain kalenterin avaimet (pelien avaimet jäivät).
- **L1:** kivien napautus osui kaikkiin kolmeen. Lyhdyn kivet ovat täytteiden järjestyksessä, ja yläpalkin lyhty syttyi. Loitonnus näyttää koko kuvan.
- **L2:** toivepizza näkyy kuittauksessa. Ennusteen 7 jälkeen tulee Poksin repliikki. Kuva liukuu itse pahvinpalan kohdalle, ja jälkeen-kuvassa näkyvät kaikki kahdeksan jälkeä.
- **L3:** "Neljätoista" saa vastauksen "Mistä sen tietäisi?", ja "Ei voi tietää" saa vastauksen "Niin minäkin ajattelin".
- **L4:** väärä pala liukuu takaisin, ja avustettu kuittaus on "Poksi kokosi pizzat."
- **L5:** palojen määrä vastaa arvoa (tomaatti = 2). Kympit näkyvät rivissä, ja Poksin "Minä tein sen näin" näkyy.
- **L7:** napautuskohta on uudessa kuvassa oikein. Paperi täydentyy, ja uudet tekstit ovat käytössä.

## A. Korjaa ennen 1.12. klo 00

**A1. Julkaisu oikeaan osoitteeseen (Markon päätös 30.11. klo 8.45).**

- Uusi kalenteri korvaa osoitteen pizzalove.fi/joulu/. Siellä on nyt vanha pulmakalenteri (pelitehdas, 28 pulmaa).
- **Vanhaa pulmakalenteria ei poisteta.** Siirrä se arkistoon repossa, esimerkiksi `julkinen/arkisto/joulu-pulmakalenteri/`, ja pidä siinä `noindex`. Lapsen näkymään ei tule linkkiä vanhaan kalenteriin.
- `/joulu-testi/` saa jäädä testikäyttöön.
- Tarkista julkaisun jälkeen ilman parametreja, että 1.12. aukeaa vain luukku 1 (`?paiva=1` ja `?paiva=2`).
- Marko puskee GitHub Desktopilla. Tee commit valmiiksi.

**A2. Kehittäjätila vuotaa oikeaan kalenteriin.**

- `avaaLuukku` tallentaa avatun luukun `tila.avatut`-listaan myös silloin, kun `?kaikki=1` on käytössä.
- Avain on `pl-joulu-2026-v2`, ja sama origin jakaa sen. Kun kalenteri siirtyy osoitteeseen /joulu/ samalla avaimella, jokaisella laitteella, jolla on testattu, avatut luukut ovat auki oikeassakin kalenterissa. Myös tehtaan vaihekuva on jo myöhemmässä vaiheessa.
- Tämä koskee juuri Markon ja perheen puhelimia, eli lapset näkisivät tarinan etukäteen.
- Korjaus:
  1. Kehittäjätilassa (`?kaikki=1` tai `?paiva=`) ei tallenneta avattuja eikä koettuja luukkuja, tai testi käyttää omaa avaintaan.
  2. Oikea kalenteri käyttää eri avainta kuin testisivu.
- Lisää tälle vartija joulukokeeseen.

**A3. Jälkeen-kuvan jälkeen näkymä jää yläreunaan (L1, myös L2, L4, L5, L6 ja L7).**

- Kun tehtävä ratkeaa, näkymä vierii luukun yläreunan jälkeen-kuvaan. Lyhdyn syttyminen näkyy nyt, ja se on hieno hetki.
- Näkymä kuitenkin jää kuvaan. Jatko on koko luetun tarinan verran alempana (L1:ssä noin 1000 px puhelimessa). Lapsi luulee helposti, että luukku loppui siihen.
- Korjaus: kun kuva on näkynyt (2,4 s), vieritä pehmeästi kuittaukseen ja jatkoon. Toinen vaihtoehto on näyttää jälkeen-kuva kuittauksen ja jatkon välissä, mikä oli palautteen 2 A3:n ensimmäinen ehdotus.

**A4. L1: "Lyhty syttyi." näkyy kahdesti.**

- Kuittauksessa lukee "✓ Lyhty syttyi.", ja jatkon ensimmäinen rivi on sama lause. Toisto ei suodattunut, koska jälkimmäinen on tarinatekstiä.
- Korjaus: kuittaukseen tulee lapsen teko, esimerkiksi "Löysit kolme valokiveä.", ja tarina sanoo "Lyhty syttyi."

**A5. Ennen joulukuuta mikään ei kerro, milloin kalenteri aukeaa.**

- Kun sivu avataan 30.11. ilman parametreja, "Missä tämän päivän luukku on?" ei tee mitään näkyvää.
- Linkki voi levitä jo tänään. Silloin vanhempi näkee kuvan, jossa mikään ei aukea.
- Korjaus: lisää marraskuussa painikkeen paikalle pieni rivi "Ensimmäinen luukku aukeaa 1. joulukuuta." Rivi ei näy kehittäjätilassa.

## B. Korjaa ennen luukun omaa päivää

**L2 (2.12.)**

- Jälkikuvan aloitusnäkymä on yhä hahmoissa, ja jäljet ovat alempana (palautteen 2 B-kohta). Lapselle sanotaan "Laske jäljet kuvasta", mutta jälkiä ei näy.
- Repliikin "– Seitsemänkin on järkevä! …" puhuja ei näy. Lisää loppuun "Poksi sanoi."

**L3 (3.12.)**

- "– Niin minäkin ajattelin, Poksi sanoi." ja heti perään "– Huhuista ei voi laskea kummituksia, Poksi sanoi." Sama puhuja nimetään kahdesti peräkkäin. Poista jälkimmäisestä "Poksi sanoi".
- Kun lapsi on valinnut muun vastauksen kuin "Ei voi tietää", näkyvissä on sekä "Jatka tarinaa" että "Näytä, miten tarina jatkuu". Piilota jälkimmäinen, kun "Jatka tarinaa" on näkyvissä.

**L4 (4.12.)**

- Palojen alue on 250 px korkea oma vieritysalue. 28 palasta 21 on piilossa, eikä mikään kerro, että niitä on lisää.
- Puhelimessa vieritysalue arkin sisällä on hankala.
- Korjaus: alue kasvaa sisällön mukaan ilman omaa vieritystä. Toinen vaihtoehto on, että palat mahtuvat kerralla näkyviin.

**L5 (5.12.)**

- Ensimmäisen napautuksen jälkeen ohjerivi vaihtuu ("Napauta täytettä uudelleen, jos haluat ottaa sen pois.") ja rivittyy kahdelle riville. Kaikki napit siirtyvät noin 20 px alas kesken napautusten, ja testissä toinen napautukseni osui tyhjään. Varaa ohjeriville kiinteä korkeus.
- Kuittaus "Kympit tehty." on yleinen tilateksti. Ehdotus: "Teit kympin." ja lapsen oma pizza pienenä, kuten nyt.

**L6 (6.12.)**

- Imurianimaatio käynnistyy heti, kun luukku avautuu. Lapsi lukee silloin vielä tarinaa ylhäällä, ja animaatio on ohi, kun hän vierittää tehtävään. Käynnistä animaatio vasta, kun tehtävä tulee näkyviin (IntersectionObserver).
- A8 ei vielä toteudu käytännössä. Kansi aukeaa, mutta kuittaus korvaa säiliön heti, joten lapsi ei näe kolmea tomaattia. Jätä avattu säiliö kuittaukseen (`vuoro__tuotos`), kuten L2:ssa ja L5:ssä.

**L7 (7.12.)**

- Sama asia sanotaan kolmesti: kuittaus "Paperin palat yhdistetty.", sen alla "Palat sopivat yhteen." ja tarinassa "Poksi yhdisti palat."
- Lisäksi tarina on ristiriidassa sen kanssa, että lapsi yhdisti palat.
- Kuittausehdotus: "Valitsit 4. Löysit toisen puolikkaan."
- Käsikirjoituksen rivi "Poksi yhdisti palat." on Markon päätettävä (ks. alla K3).

## Kysymykset Markolle (ei vielä Codelle)

- **K1. ✓-merkki kuittauksessa.** Merkki näkyy jokaisessa kuittauksessa, myös silloin, kun Poksi teki tehtävän lapsen puolesta. Merkki voi lukeutua "oikein"-merkiksi. Vaihdetaanko se esimerkiksi pieneksi lyhdyksi, vai jätetäänkö se pois?
- **K2. L5: juokseva "Summa" ja valmis yhtälö.** Kalenteri näyttää summan jokaisen napautuksen jälkeen ja kirjoittaa yhtälön "2 + 8 = 10" automaattisesti. Laskeeko kalenteri silloin lapsen puolesta? Vaihtoehto: summaa ei näytetä, vaan maailma reagoi, kun pohjalla on kymmenen (esimerkiksi pizza lämpenee), ja yhtälö näytetään lapsen tuotoksena vasta jälkeenpäin.
- **K3. L7:** poistetaanko käsikirjoituksesta rivi "Poksi yhdisti palat."?

## Testaajille

Testatessa käytetään `?kaikki=1`. Kunnes A2 on korjattu, valitse ennen 1.12. kalenterin valikosta "Vanhemmille → Aloita alusta" jokaisella laitteella, jolla on testattu.
