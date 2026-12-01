# Joulukalenterin kääntäminen — sopimus kääntävälle Claudelle

Codelta 1.12.2026. **Marko:** *«Valmistaudu tekemään koodiin
käännösmahdollisuus, että kalenteria voisi lukea englanniksikin. Toinen
claude tekee käsikirjoituksen käännökset.»*

**Työnjako:** sinä käännät tekstin, minä rakennan koneiston. Tämä paperi
kertoo, missä muodossa käännös otetaan vastaan — jotta kumpikaan työ ei
mene hukkaan.

---

## 1. Mitä käännetään — mitattu, ei arvattu

`python3 tyokalut/kaannos.py` (1.12.2026):

| lähde | määrä | kuka |
|---|---|---|
| `sisalto/tarina/kasikirjoitus.md` | 24 luukkua, **~4 214 sanaa** | **sinä** |
| `sisalto/tarina/tehtavat.json` | 117 merkkijonoa, **~294 sanaa** | **sinä** |
| `julkinen/joulu/kalenteri.js` + `tehtavat.js` | ~370 ehdokasta, **ei vielä mitattavissa** | minä |
| `julkinen/joulu/index.html` | otsikko ja some-kortti | minä |
| kuvat | **0 sanaa** | — |

🟢 **Kuvat eivät maksa mitään.** Kuvabrief kieltää tekstin, numerot ja
kirjaimet kuvissa, joten kaikki 24 päiväkuvaa, vaihekuvat ja
jälkeen-kuvat kelpaavat sellaisenaan mille tahansa kielelle. Tämä on
käännöksen yleensä kallein osa, ja se on tässä jo poissa.

⚠️ **Luvut ovat suurempia kuin 30.11. arvio** (3 710 + 360). Syy on
mitattu: edellinen laskenta etsi käännettävää tunnistamalla suomen
sanoja, ja se ei nähnyt sanoja kuten `oliivi`, `musta` tai `maanantai`.
Nyt luokittelu tehdään **suljetulla avainlistalla**, ja tuntematon avain
on virhe eikä varoitus.

---

## 2. Mihin käännös kirjoitetaan

```
sisalto/tarina/kasikirjoitus-en.md     ← luot itse, kopio + käännös
sisalto/tarina/tehtavat-en.json        ← POHJA ON JO OLEMASSA, täytä se
```

Pohja on luotu komennolla `python3 tyokalut/kaannos.py --pohja en`, ja
siinä on 117 kohtaa muodossa:

```json
"luukut.1.0.ohje": { "fi": "Etsi valokivet kuvasta ja napauta ne lyhtyyn.",
                     "en": "" }
```

**Täytä vain `en`-kentät.** Älä koske `fi`-kenttiin — ne ovat lähteen
kopio, ja vartija vertaa niitä oikeaan lähteeseen joka ajolla.

⛔ **Älä kopioi `tehtavat.json`ia englanniksi.** Pohjassa on vain
tekstit; koordinaatit, tunnukset ja kuvatiedostot jäävät **yhteen
paikkaan**. Jos ne kopioitaisiin, suomen puolen korjaus osuisi vain
toiseen tiedostoon — se on tämän projektin toistuvin vikaluokka.

⛔ **Älä koske mihinkään `julkinen/joulu/`-kansiossa.** Se on elävä
kalenteri, ja lapset pelaavat sitä juuri nyt.

---

## 3. Mitä EI käännetä — koskaan

Nämä ovat konesyntaksia. Jos ne muuttuvat, kalenteri ei kaadu vaan
**lakkaa toimimasta hiljaa**, ja se huomataan vasta lapsen ruudulta.

| älä käännä | miksi |
|---|---|
| `## 1. joulukuuta –` | **konesyntaksia.** Näkyvän päivämäärän kokoaa koodi; käsikirjoituksen otsikkorivistä näytetään vain ajatusviivan jälkeinen nimi. Käännä siis **vain otsikon nimi**, jätä `## 1. joulukuuta –` kirjaimelleen |
| `[[LAPSEN VUORO: …]]` `[[VARAPOLKU: …]]` | ohje meille, **ei päädy lapsen ruudulle lainkaan**. Jätä koko merkintä suomeksi |
| `[[KOUKKU]]` | merkki, joka vie luukun lopun. Sen **jälkeinen teksti käännetään**, merkki itse ei |
| `# OSA I – …` ja `*Tunnetila: …*` | työryhmän ohjausrivejä, eivät näy. Osien näkyvät nimet ovat `tehtavat-en.json`issa (`vaiheet.N.nimi`) |
| `{TOIVEPIZZA}` `{LAPSEN_LAUSEKE}` | paikkamerkkejä. Kirjoita aaltosulkeineen täsmälleen samoin. Lause niiden **ympärillä** käännetään, ja sen on toimittava kummallakin: *«pizza, jossa on {TOIVEPIZZA}»* |
| `laji` `tunnus` `paattaa` `tiedosto` `vari` `merkki` `tyyli` | tunnuksia ja tiedostonimiä. Ne eivät ole pohjassa lainkaan |
| `Pizza Love®` | tuotenimi, ® mukaan lukien |

**Hahmojen nimet ovat Markon päätös, eivät sinun.** `Basso` on jo
englantia (*Basso the Monkey*) ja pysyy. `Poksi`, `Kansi` ja muut
pizzalaatikot ovat suomea. **Jätä ne toistaiseksi sellaisinaan** ja
kerää erilliseen listaan ne, joiden kääntämistä suosittelisit — Marko
päättää. Vaihdettu nimi on brändipäätös, ei käännösvalinta.

---

## 4. Kolme kohtaa, joissa suomen kielioppi on rakenteessa

Nämä eivät ratkea kääntämällä. Lue ne ennen kuin aloitat.

### 4.1 `osittain` — partitiivi

Kalenteri luettelee toivepizzan täytteet: *«oliivia, tomaattia ja
kalaa»*. Muoto tulee `osittain`-kentästä, ja **yhdyssana `ja` on
koodissa**. Minä siirrän sen kieleen; sinä täytät kentän englannin
luontevalla muodolla.

> Suositukseni englanniksi: **monikko**, koska pizzan päällä on monta.
> `oliivia → olives`, `tomaattia → tomatoes`, `kalaa → fish`.
> Kenttä `nimi` on yksikkö (`olive`) ja näkyy täytteen nimenä erikseen.

### 4.2 `varinimi_gen` — genetiivi

`musta` / `mustan`. **Englannissa muoto ei muutu**: kirjoita molempiin
`black`. Älä keksi `black's` — kenttä on olemassa suomen takia, ja
yhtenevä arvo on oikea vastaus eikä laiskuutta.

### 4.3 Lukusanat

`LAPSEN_LAUSEKE_oletus` on **«VIISI PLUS KAKSI PLUS KOLME»**. Käännä se,
ja **anna lisäksi lukusanat 1–10 englanniksi** erillisenä listana: myöhemmät
luukut kokoavat vastaavan lausekkeen koodissa lapsen omista luvuista, ja
tarvitsen taulukon.

---

## 5. Kyltit: käännös mahtuu mitattuun laatikkoon

Päiväkuvissa ei ole tekstiä, joten kyltit (*«JOULUPIZZAA EI VOIDA
VALMISTAA.»*) **piirretään koodilla kuvan päälle** mitattuun alueeseen.
Pidempi teksti pienenee tai valuu yli.

**Sääntö:** kyltin rivi saa olla enintään noin **lähdetekstin mittainen
+ 15 %** merkkeinä. *«JOULUPIZZAA EI VOIDA VALMISTAA.»* on 31 merkkiä →
*«CHRISTMAS PIZZA CANNOT BE MADE.»* on 31. Mahtuu.

⚠️ **Ja kyltin teksti on kopio käsikirjoituksesta.** `tarina.py`
tarkistaa joka ajolla, että kyltin rivi löytyy sen päivän tekstistä.
Käännä se siis **samoin molempiin** — muuten käännös ei käänny lainkaan,
ja virheilmoitus on *«kyltin rivi ei ole käsikirjoituksessa»*.

---

## 6. Miten tarkistat oman työsi

```bash
python3 tyokalut/kaannos.py --kieli en
```

Se vastaa neljällä luvulla, ja kolme niistä on eri vikaa:

| | |
|---|---|
| **puuttuu** | lähteessä on kohta, jota käännöksessä ei ole |
| **orpo** | käännöksessä on kohta, jota lähteessä ei enää ole |
| **ajautunut** | suomen teksti on muuttunut sen jälkeen, kun käänsit sen |

Käsikirjoituksen jäsentyminen tarkistetaan vasta kun olen kytkenyt
kielen generaattoriin (§7). Siihen asti: pidä rakenne rivi riviltä
samana kuin suomessa — sama määrä kappaleita samassa järjestyksessä.

---

## 7. Mitä minä teen, ja missä järjestyksessä

| # | työ | tila |
|---|---|---|
| 1 | mittari ja vartija (`tyokalut/kaannos.py`) | ✅ tehty |
| 2 | `tehtavat-en.json`-pohja | ✅ tehty, 117 kohtaa |
| 3 | käyttöliittymän ~370 merkkijonoa yhteen hakemistoon | ⬜ |
| 4 | `tarina.py` tuottaa `tarina-en.js`:n | ⬜ |
| 5 | kuvapolku yhdestä paikasta (`'kuvat/' + …` on 10 kohdassa) | ⬜ |
| 6 | englannin sivu, oma osoite ja some-kortti | ⬜ Markon päätös, ks. alla |

🔴 **Kohtia 3–5 ei viedä tuotantoon joulukuussa ilman erillistä
päätöstä.** Kalenteri aukesi tänään ja lapset pelaavat sitä; ~370
merkkijonon läpikäynti elävässä moottorissa on juuri se muutos, jonka
virhe näkyy lapselle eikä meille. Työ tehdään ja todennetaan
(`tyokalut/joulukoe.py` kävelee luukut oikeassa selaimessa), mutta
viennin hetki on Markon.

**Kohta 6 on auki, ja suositukseni on `pizzalove.fi/joulu/en/`:** oma
osoite, oma otsikko ja oma some-kortti, mutta **sama kuvakansio** — 28 Mt
kuvia ei kopioida. Se vaatii kohdan 5, ja siksi se on sen jälkeen.
