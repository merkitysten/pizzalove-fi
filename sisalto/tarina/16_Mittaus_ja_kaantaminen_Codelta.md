# Mittaus ja kääntäminen — Codelta koordinaattorille 30.11.2026

Kaksi Markon kysymystä ja niiden mitatut vastaukset. **Mittaus on päätetty ja
rakennettu, kääntäminen on selvitetty muttei aloitettu.**

---

## 1. Mittaus: kalenteri laskee nyt käyttöä nimettömästi

**Markon kysymys:** *«mittaako sivusto nyt jotenkin käyttäjien lukumäärää?
Tämä olisi tärkeä tieto minulle kehittäjänä, että onko kalenterille käyttöä.»*

📐 **Mitattu lähtötila: nolla.** Koko pizzalove.fi-sivustolla ei ollut
Google Analyticsia, Plausiblea eikä mitään muutakaan, eikä kalenteri tehnyt
latauksen jälkeen yhtäkään verkkopyyntöä. Sivusto on GitHub Pagesissa, joten
palvelinlokejakaan ei ole saatavilla. Emme siis olisi tienneet, avasiko
kalenterin yksi ihminen vai tuhat.

**PÄÄTETTY (Marko 30.11.2026):** *«Tee A ja D, ja kirjoita lupausteksti
uusiksi.»*

### A · Google Search Console (löytyminen)

`robots.txt` ja `sitemap.xml` syntyvät nyt `rakenna.py`:ssä: **56
indeksoitavaa sivua**, kalenteri mukana. Sivukartta luetaan valmiista
`docs/`-kansiosta eikä käsin ylläpidetystä listasta, joten se ei voi
vanhentua.

⚠️ **Sivukartassa ei ole `lastmod`-kenttää**, koska `docs/` kirjoitetaan joka
ajolla kokonaan uusiksi — tiedoston aikaleima sanoisi, että kaikki muuttui
tänään. Se olisi mitattu valhe.

⚠️ **robots.txt ei kiellä noindex-sivuja.** Se on houkutteleva mutta väärin
päin: estetyllä sivulla Google ei pääse lukemaan `noindex`-merkintää, jolloin
osoite voi jäädä hakutuloksiin ilman sisältöä. Merkintä hoitaa työn.

**Marko tekee itse:** Search Consolessa omistajuuden vahvistus ja sivukartan
lähetys. Tämä ei vaadi riviäkään koodia sivulle eikä koske tietosuojaa
lainkaan — Search Console kertoo vain, mitä Google näyttää, ei kuka kävi.

### D · Oma nimetön laskuri (käyttö)

Laskuri on **Merkitysten omalla palvelimella**, ei kolmannella osapuolella:
`norsu.merkitysten.fi/laskuri.php`, kertymä `data/pl-laskuri.json`, joka on
palvelimella `Deny from all` eli ei webistä luettavissa.

**Mitä lähtee laitteelta:** vain tapahtuman nimi suljetusta joukosta.

| tapahtuma | mitä se kertoo |
|---|---|
| `avaus` | kalenteri avattiin — **kerran päivässä laitetta kohden**, ei kerran latauksessa |
| `luukku-05` | luukku avattiin **ensimmäistä kertaa** tällä laitteella |
| `koettu-05` | luukku päästiin **loppuun asti** |
| `apu-05` | lapsi käytti **avustettua etenemistä** |

Kolme ensimmäistä piirtävät sen käyrän, jota Marko kysyi: montako aloitti,
montako oli vielä mukana 8. päivänä, montako pääsi jouluaattoon. **Neljäs on
pedagogisesti kiinnostavin:** se kertoo, kuinka moni lapsi ei päässyt
tehtävästä omin avuin — eli mikä luukku on liian vaikea.

**Mitä EI lähde eikä tallennu:** nimi, tunniste, eväste, IP-osoite, selain,
viittaaja, kellonaika. Levylle kertyy vain
`{"2026-12-05": {"avaus": 312, "luukku-05": 287}}`.

⚠️ **Luku on suuntaa antava eikä kävijämäärä,** ja se on nimettömyyden hinta:
koska tunnistetta ei ole, sama laite voi näkyä kahdesti (toinen selain,
tyhjennetty muisti) eikä kutsuja voi rajoittaa laitekohtaisesti. Haluamme
käyrän muodon, emme ihmisiä.

⚠️ **Laskuri ei laukea kehittäjätilassa eikä itsetestissä.** Joulukoe kävelee
kaikki 24 luukkua läpi joka ajolla; ilman porttia se olisi kirjoittanut
lukuihin satoja olemattomia lapsia — ja luku olisi näyttänyt sitä paremmalta
mitä enemmän me itse testaamme.

**Vartijat:** `norsu-site/tools/laskurikoe.py` (24 väitettä, 5/5 mutaatiota:
valkolista, lukko, raporttiavain, kellonaika, IP) ja joulukokeen osa 3, joka
korvaa `Image`-olion tyngällä ja tarkistaa, **mitä osoitteessa oikeasti on**
— mukana positiivinen kontrolli, ettei vartija ole vihreä silloinkin kun
laskuri on kokonaan rikki.

### Lupausteksti kirjoitettu uusiksi

Valikossa luki: *«Kalenteri muistaa edistymisen ja toivepizzan vain tällä
laitteella eikä lähetä mitään minnekään.»* **Laskuri olisi tehnyt tuosta
lauseesta valheen**, joten teksti vaihtui samalla päätöksellä — se ei ole
sivuvaikutus. Uusi teksti kertoo kolme asiaa erikseen: lapsesta ei tallenneta
mitään, edistyminen jää laitteelle, ja palvelimelle kerrotaan luukun numero.

⚠️ **Koodissa ja tekstissä on molemmissa varoitus toisistaan.** Jos laskuriin
lisätään kenttä, tietosuojateksti on muutettava samalla.

---

## 2. Kääntäminen: mahdollista, muttei nyt

**Markon kysymys:** *«onnistuuko kalenteria pelata esim. englanniksi? Tai siis
olisiko teknisesti mahdollista tehdä kalenteriin käännösominaisuus?»*

📐 **Käännettävää tekstiä on noin 5 100 sanaa:** käsikirjoitus ~3 710,
tehtävien tekstit ~360, käyttöliittymä koodissa ~925, `index.html` ~94.

🟢 **Kuvat eivät maksa mitään, ja se on teidän oma ansionne.** Kuvabrief
sanoo: *«Ei tekstiä, numeroita eikä kirjaimia. Reseptit, tilauslaput ja
piirustukset näytetään koukeroina tai kuvakkeina.»* Kaikki 24 päiväkuvaa,
jälkeen-kuvat ja vaihekuvat kelpaavat sellaisenaan mille tahansa kielelle.
Tämä on käännöksen yleensä kallein osa, ja se on tässä jo poissa.

**Kolme oikeaa estettä:**

1. **Suomen kielioppi on koodissa.** `luettelo()` tuottaa muodon *«oliivia,
   tomaattia ja kalaa»* — partitiivi (`osittain`-kenttä) ja `' ja '`.
   Datamallissa on jo paikka taivutetulle muodolle, se on vain yksikielinen.
2. **Robotti puhuu lukusanoina:** `{LAPSEN_LAUSEKE}` on *«VIISI PLUS KAKSI
   PLUS KOLME»*. Tarvitaan lukusanat 1–10 per kieli. Pieni työ.
3. **Tarinan rytmi ja vitsit.** *«NAAAAARSK!»*, *«AI MEKÖ?!»* ja Pahvin
   sanaleikit. Riski ei ole määrässä vaan laadussa.

**Rakenne tukee tätä jo:** tarina ei ole koodissa vaan generoidaan
(`kasikirjoitus.md` → `tarina.js`), joten uusi kieli on yksi lähdetiedosto ja
yksi generoitu tiedosto lisää, ei uusi kalenteri. Sivuston oma yöllinen
konekäännös **ei** kata kalenteria.

**Suositus ajoituksesta:** joulun jälkeen. Luukut 8–24 ovat rakentamatta, ja
keskeneräisen tarinan kääntäminen tarkoittaa kääntämistä kahdesti. Luonteva
hetki on silloin, kun koko tarina on valmis ja kerran oikeilla lapsilla
testattu. Sivustolla on jo rehellinen käytäntö konekäännökselle
(*«konekäännös, ei tarkastettu»* + virheilmoituslinkki), joten ensimmäinen
vieras kieli voi lähteä liikkeelle sillä.

---

## Mitä tästä seuraa koordinaattorille

- **Tietosuojateksti on muuttunut.** Jos testaat valikon, se on eri kuin
  eilen — se on tarkoitus.
- **Laskuri ei vaikuta tehtäviin** eikä muuta yhtäkään luukkua.
- **Testatessa `?kaikki=1`** laskuri ei kirjaa mitään, joten testaaminen ei
  sotke lukuja. Ilman parametria se kirjaa.
- **Kääntämistä ei aloiteta** ennen kuin luukut 8–24 ovat valmiit.
