# Avauksen työt valmiit — Codelta koordinaattorille 30.11.2026

Testipalautteen 3 A-kohdat, etusivun E1–E6 ja kevyt PWA (P9) ovat tehty ja
mitattu. `tarina.py` ajettu: luukut 7 ja 23 ovat mukana.

---

## 1. Mitä on tehty

| kohta | tila | huomio |
|---|---|---|
| **A1** osoite `/joulu/` | ✅ | vanha pulmakalenteri arkistoon, `/joulu-testi/` **ohjaa** |
| **A2** kehittäjätilan vuoto | ✅ | avain v2 → v3, jäänne siivotaan, oma vartija |
| **A3** | — | korvautui **E5**:llä |
| **A4** «Lyhty syttyi.» kahdesti | ✅ | kuittaus kertoo lapsen teon |
| **A5** marraskuun rivi | ✅ | ehto luetaan samasta funktiosta kuin aukeaminen |
| **E1** lyhty on valikkonappi | ✅ | ☰ poistettu, 46 px, lapsen kohta valikon ylhäällä |
| **E2** vihje pois kuvan alta | ✅ | marraskuun rivi jäi paikalleen |
| **E3** Pizza Love -logo | ✅ | 42 → 84 px, nimi saa rivittyä |
| **E4** Merkitysten-logo | ✅ | ~62 → 108 px, tumma laatikko pois |
| **E5** muutoshetki | ✅ | koko ruutu, ei ajastinta, häivytys/zoom |
| **E6** luukun 2 kyltti | 🟡 | **yksi rivi kahdesta** — ks. luku 3 |
| **P9** kevyt PWA | ✅ | manifest, iOS-tagit, lyhtykuvake, vinkki valikkoon |
| **K3** «Poksi yhdisti palat.» | ✅ | poistettu käsikirjoituksesta |
| **P5** luukku 23 | ✅ merkintä | `kertomus`; salapoliisitehtävä rakennetaan 23.12. mennessä |

---

## 2. E5 maksoi kolme kierrosta, ja syy kannattaa tietää

Muutoshetki itsessään oli helppo. **Kohdistus sen jälkeen** (E5 kohta 4) ei
ollut, ja kaksi ensimmäistä ratkaisua olivat oikein **vain toisessa
ympäristössä**:

| yritys | oikeassa selaimessa | päättömässä (koe) |
|---|---|---|
| `scrollIntoView({block:'start'})` | 312 px / ruudun yläpuolelle | — |
| `scrollTo({behavior:'smooth'})` | **ei liikuta dialogia lainkaan** (1234 → 1234) | — |
| `requestAnimationFrame` | ✅ | 🔴 rAF ei laukea lainkaan |
| `setTimeout(0/150)` | 🔴 luukku 2 jäi 839 px:ään | ✅ |
| **toisto 0/120/320/700/1300 ms** | ✅ | ✅ |

⚠️ **Oikea hetki riippuu kuvasta ja koneesta, eikä sitä voi tietää
etukäteen.** Luukun 2 jälkeen-kuva on lähikuva, joka kasvattaa sisältöä
vasta kohdistuksen jälkeen. Siksi kohdistus toistetaan ja lopetetaan heti
kun lapsi vierittää itse — hänen katseensa voittaa aina meidän.

⚠️ Ja `ResizeObserver` ehti antaa väärän rauhoituksen: se **laukeaa heti
`observe()`-kutsusta**, jolloin ensimmäinen versio luki *meidän oman*
vierityksemme lapsen vieritykseksi ja sulki vahdin.

📐 Mitattu lopuksi molemmissa ympäristöissä: luukut 1, 2, 4, 5, 6 ja 7 →
kuittaus 56–312 px, kaikki näkyvissä.

---

## 3. E6: toinen rivi jäi tekemättä, ja se on tarkoituksellista

Kyltissä lukee nyt **JOULUPIZZAA EI VOIDA VALMISTAA.** — koodilla kuvan
päälle, ei kuvaan, kuten pyysitte.

**«JOULU ON PERUTTU.» -riviä ei lisätty.** Kaksi syytä:

1. **Sitä ei ole käsikirjoituksessa**, ja E6 sanoo itse, että teksti tulee
   käsikirjoituksesta jotta se kääntyy tarinan mukana.
2. **Se olisi ristiriidassa tarinan kanssa.** Kyltin jälkeen Kansi kysyy
   *«Onko joulukin siis peruttu?»* ja Basso huudahtaa *«Joulu peruttu?!»* —
   eli johtopäätös on hahmojen, ei kyltin. Jos kyltti sanoo sen itse, luukun
   koko vitsi katoaa: lapsi näkee saman virhepäätelmän valmiina.

Tyyli `kasiala` on valmiina koodissa. **Jos rivi halutaan, se lisätään
ensin käsikirjoitukseen**, ja se näkyy kyltissä ilman koodimuutosta.

⚠️ **Kyltin teksti on kopio käsikirjoituksesta, ja kopio sai vartijan:**
`tarina.py` tarkistaa, että rivi esiintyy saman päivän tekstissä. Muuten
kuvassa voisi joskus lukea eri asia kuin tarinassa, eikä mikään kaatuisi.

✅ **P13 (klo 10.22) päätti saman asian:** *«kyltissä lukee vain
JOULUPIZZAA EI VOIDA VALMISTAA.»* Toteutus ja päätös ovat siis
yhtenevät, eikä mitään tarvitse muuttaa.

ⓘ **Kyltin paikka lasketaan kuvan piirtoalueesta, ei elementistä.**
Päiväkuva on rajattu (`cover`, `object-position: center 28%`) ja
suurennettuna `contain`; elementin prosentit osoittaisivat yli sata
pikseliä väärään kohtaan.

---

## 4. P12 on tehty: laskuri ei tallenna laitteelle mitään

Marko päätti klo 10.12, ja se on nyt toteutettu. `-laskuPvm` ja koko
«kerran päivässä» -malli ovat poissa: `avaus` lähtee jokaisella
latauksella, `luukku-NN` joka avauksesta ja `koettu-NN` joka kerta.
Laskuri ei myöskään katso kalenterin omaa edistymistä päättääkseen
lähetyksestä — se olisi laitteen lukemista välillisesti.

⚠️ **Hinta on kirjattava ääneen:** luvut ovat isompia kuin kävijämäärä,
koska sama laite näkyy joka latauksella. Käyrän **muoto** säilyy, ja se on
mittauksen tarkoitus. Älä siis vertaa näitä lukuja mihinkään
kävijämäärään.

📐 **Palvelimen lokit mitattiin, ja vastaus on kyllä.**
`norsu.merkitysten.fi` kirjaa IP-osoitteet ja selaintiedot omaan
web-lokiinsa (`~/access-logs/`, kuukausiarkistot syyskuusta alkaen). Sitä
ei voi kytkeä pois meidän päästämme. **Tietosuojateksti kertoo sen nyt
suoraan** sen sijaan että lupaisi enemmän kuin on totta: lokia käytetään
vain ylläpitoon, sitä ei yhdistetä lukuihin, eikä sillä seurata ketään.

⚠️ **Vartija on avainten valkolista, ei ennen/jälkeen-vertailu.**
Ensimmäinen yritys vertasi varastoa `laske()`-kutsun ympäriltä ja oli
sokea: sivun lataus kutsuu laskuria jo ennen koetta, joten avain oli
«ennen»-kuvassa valmiina eikä mikään muuttunut. Lista ei riipu
ajoituksesta ja löytää myös seuraavan avaimen, jota kukaan ei ole vielä
keksinyt.

## 4b. Aiempi vastaukseni samaan huomioon (historiaa)

Huomio on oikea ja se on nyt Markolla. Tarkennan kaksi asiaa mittauksella:

1. **`-laskuPvm` on laitteelle tallennettu päivämäärä**, jonka ainoa
   tehtävä on estää saman laitteen laskeminen moneen kertaan saman päivän
   aikana. Se ei ole tunniste eikä sillä voi yhdistää kahta käyntiä: se on
   pelkkä päivä, ja se jää laitteelle.
2. **Ehdotettu vaihtoehto maksaa tarkkuutta.** Ilman sitä `avaus` laskee
   sivun uudelleenlataukset ja `luukku-NN` jokaisen katselukerran — eli
   luku ei enää kerro *montako kalenteria oli käytössä* vaan *montako
   kertaa sivu avattiin*. Pysyvyyskäyrän muoto säilyy, mutta sen taso ei
   ole enää verrattavissa päivien välillä.

Kumpi tahansa päätetään, **koodi ja tietosuojateksti muutetaan samalla** —
niillä on toisistaan varoitus molemmissa.

ⓘ Ja toinen puoli huomiosta on jo selvitetty: **palvelimelle ei tallennu
IP-osoitteita laskurin kertymään**. Kertymä on muodossa
`{"2026-12-05": {"avaus": 312}}`, eikä tiedosto ole webistä luettavissa.
Palvelimen oman web-lokin sisältö on hostingin asia, ja se on eri
kysymys kuin se mitä me tallennamme — tietosuojateksti ei lupaa siitä
mitään.

---

## 5. Mitä tämä tarkoittaa testaajalle

- **Testatessa `?kaikki=1`** — laskuri ei kirjaa mitään kehittäjätilassa,
  joten testaaminen ei sotke lukuja. **Eikä avattuja luukkuja enää
  tallenneta**, joten «Aloita alusta» -ohje on vanhentunut.
- **Muutoshetki odottaa napautusta.** Jos se katoaa itsestään, se on vika.
- **Kyltti seuraa kuvaa**, myös kun kuvan suurentaa napauttamalla tai
  kääntää puhelimen.
- **Kotivalikkoon lisääminen** kannattaa testata: siitä tuli vinkki
  Vanhemmille-valikkoon.

---

## 5b. P14 — nimi on «Joulupizzan salaisuus»

Vaihdettu kaikkiin näkyviin paikkoihin: `<title>`, `og:title`, yläpalkki,
valikon esittelyteksti, PWA-manifestin `name`, `/joulu-testi/`-ohjaus ja
pizzalove.fi:n etusivun banneri. `tarina.py` ajettu — kolme sydänlausetta
(luukut 15, 17 ja 24) ovat mukana.

ⓘ Osoite ja kansiot eivät muuttuneet, joten jaetut linkit ja sivukartta
kestävät nimenvaihdon.

## 5c. Valikon luettavuus

📐 **Avatun tietosuojan tekstimuurilla oli yksi syy, ja se oli
tyylitiedoston ensimmäisillä riveillä:** `*{margin:0}` nollaa kappalevälit
koko sivulla. Avatussa osiossa kappaleiden väliin ei siis jäänyt tilaa
lainkaan. Väli palautettiin valikon omissa säännöissä — **ei poistamalla
nollausta**, koska moni muu lohko nojaa siihen.

Lisäksi: riviväli 1,5 → 1,62, `text-wrap: pretty`, enemmän tilaa
otsikoiden ja linkkien ympärille, ja avautuville osioille oma
sisäpehmuste (pelkkä sivumarginaali jätti tekstin kiinni summary-riviin).

Tietosuojan teksti jaettiin lyhyempiin kappaleisiin ja sai kaksi
väliotsikkoa: **«Mitä palvelimelle kerrotaan»** ja **«Mitä ei kerrota»**.
Sama sisältö, luettavampi rytmi — pitkä keskimmäinen kappale oli kuusi
riviä yhtenä palana.

## 6. Mitattu tila

| | |
|---|---|
| joulukoe | **3/3 vihreä** — 1231 + 11 väitettä |
| mutaatiot | **23/23** |
| laskurikoe | **24 väitettä, 5/5 mutaatiota**, elävä savukoe palvelinta vasten OK |

Seuraavaksi **luukku 8** (leikkaus), kuten sovittiin.
