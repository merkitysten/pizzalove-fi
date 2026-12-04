# P57 tehty — lisätehtävä korttina, ja lopputulos jää lapsen omaan tahtiin

Code, 4.12.2026 yöllä. Edellinen: `42_P55_P56_tehty_Codelta.md`.

P57 oli kirjattu päätöslokiin 4.12. klo 0.37–0.39, mutta **vain markdownina** — commit
`379f3a0` muutti yhden tiedoston, `15_Koordinaattorin_paatokset_30-11.md`. Koodissa ei
ollut riviäkään. Tämä on se työ.

## 1 · Lisätehtäväkortti

Kermanvärinen pilleri «Lisätehtävä: Avaa pizzaholvi» on poissa. Tilalla on kortti:
kerma pohja, kultareunus, vasemmalla pieni kuva, oikealla kertojan houkuttelulause ja sen
alla päänappi. Kortti kimaltaa kerran kahden sekunnin päästä, kolmesti, ja
`prefers-reduced-motion` vaientaa sen kokonaan. Ei ääntä.

Mitattu ruudulta 375 px:n leveydellä (luukku 4, oikea sivu oikeassa selaimessa):

| | |
|---|---|
| kortti | 319 × 160 px, reunus `rgb(217,164,65)` 2 px, pohja `rgb(255,247,239)` |
| kuva | `kuvat/luukku-04-nuppi.webp`, 83 × 83 px (lähde 900 × 900) |
| nappi | «Avaa holvi», 131 × 50 px, luokka `nappi` — sama päänappi kuin «Sulje luukku» |
| kimallus | `kimallaKortti`, viive 2 s, 3 kertaa |

Sisältö on datassa eikä koodissa: `tehtavat.json` sai kentät `korttiKuva`, `korttiLause`
ja `korttiNappi`, ja ne on luokiteltu `kaannos.py`:ssä (kaksi tekstiä käännettäväksi, kuva
ei). Koordinaattori muokkaa tekstit siellä.

- **Luukku 4:** kuva `luukku-04-nuppi.webp`, lause «Pizzamiljonääri unohti holvin koodin.
  Osaatko sinä avata sen?», nappi «Avaa holvi».
- **Luukku 1:** kuva `lyhty-tehtava/lyhty-tehtava-palava.webp` (lyhty, jossa kaikki kymmenen
  kiveä palavat), lause «Tehtaaseen on piiloutunut kymmenen valokiveä. Löydätkö ne kaikki?»,
  nappi «Etsi valokivet».

⚠️ **Poikkeama päätöksestä, ja sen syy on mitattu.** P57 ehdotti luukulle 1 kuvaksi jotakin
`kivi-NN-palava.webp`:ia. Ne ovat **134 × 134 px**, ja kortin kuvaruutu on puhelimella 83 px:
kolminkertaisella näytöllä se tarvitsisi noin 250 px, joten yksittäinen kivi olisi pehmeä.
Lyhty on **362 × 600 px**, se on saman tehtävän oma kuvitus, ja siinä näkyvät ne kymmenen
kiveä, joista lause puhuu. (Päätös antoi myös vaihtoehdon «kolme pientä kiveä rinnakkain»;
se olisi vaatinut kortille toisen kuvamuodon, eikä yksi terävä kuva tarvinnut sitä.)

**Ja siitä seurasi korjaus kortin mitoitukseen.** Kuva oli pakotettu neliöön
(`aspect-ratio:1/1`), jolloin 362 × 600 kutistui 50 px leveäksi kirjekuoreksi. Nyt **korkeus**
on kiinni (72–96 px) ja leveys vapaa: luukun 4 nuppi on 83 × 83 ja luukun 1 lyhty 50 × 83 —
yhtä korkeita ja molemmat teräviä. Mitattu molemmista ruudulta.

Järjestys luukun lopussa on päätöksen mukainen: kuittaus → lisätehtäväkortti → värityskuva
→ Tulosta / Sulje luukku.

⛔ **Jos kuvaa ei ole, korttiin ei piirretä mitään sen tilalle.** Kortti toimii ilman kuvaa,
ja vartija vaatii molemmat suunnat: kuvallisella kortilla kuvan on tultava datasta, ja
kuvattomassa kortissa ei saa olla `<img>`-elementtiä lainkaan (P47 / tyylisääntö 7b).

## 2 · Lopputulos ei katoa ajastimella

`TEHTAVAT.lukko` → `avaa()` kutsui `setTimeout(valmis, 2200)`, ja avattu holvi
(`luukku-04-auki.webp`) sekä pizzamiljonäärin ja Basson repliikit katosivat 2,2 sekunnissa.
Nyt lopputuloksen alle tulee päänappi «Jatka», ja kuittaus «Avasit pizzaholvin.» tulee
vasta siitä.

**Päätös pyysi tarkistamaan saman kaikista tehtävistä, ja se on mitattu.**
`tehtavat.js`:ssä oli **21 kohtaa**, joissa ajastin jatkaa vuoroa. Niistä **kaksi** vaihtaa
kuvan ennen ajastinta, ja vain ne kaksi korjattiin:

| tehtävä | mikä vaihtui | korjattu |
|---|---|---|
| `lukko` (luukku 4) | kassakaapin kuva + repliikit | «Jatka» |
| `avaa` (luukut 12 ja 18) | säkin kuva, ruudukko `avaus--valmis` | «Jatka» |

Loput **19** jättävät ajastimen ennalleen, ja se on tarkoituksellista. Mitattu riisutusta
lähteestä: yhtäkään niistä ei edellä kuvan vaihto (`.src =`) — ne lisäävät tilaluokan
(`loytopiste--loydetty`, `valinta--valittu`, `resepti--kokonainen`…) tai näyttävät viestin,
ja viesti siirtyy kuittauksena tarinaan. Monen laatikko on lisäksi `sailyta`, jolloin
lapsen oma tuotos jää näkyviin muutenkin. Vain kuva katoaa tiivistyksessä.
⛔ Älä siis muuta noita yhdeksäätoista «yhtenäisyyden vuoksi»: ne eivät ole sama asia.
Kuvan vaihtavia kohtia on koko tiedostossa kaksi (`o.aukikuva`, rivit 2063 ja 2676).

Luukun 18 säkki oli päätöksen oma esimerkki, ja siinä ajastin oli 1,6 s.

## 3 · Vartijat

Kolme kerrosta, koska vika voi palata kolmella tavalla.

**Selainväitteet** (osa 2, kävelijä): kortti on olemassa, kehys on vähintään 2 px, pohja ei
ole sama kuin luukun pohja, napin tausta on sama kuin «Sulje luukku» -napin (eli päänappi),
nappi ei ole alleviivattu, nappi on kortin tekstiosassa, kuva ja lause tulevat datasta,
ja kortin kuva on ruudulla 72–96 px leveä. «Jatka»-napit: lukossa nappi on lopputuloksen
jälkeen viimeisenä, avaustehtävässä avatut jäävät näkyviin napin ajaksi. Kävelijä ajaa nyt
**5 823 väitettä** selaimessa (osa 2 vihreä, samoin osat 3 ja 4).

**Lähdekoe** (osa 1): kumpikaan funktio — `lukko`:n `avaa()` ja `avaa`:n `avaaOsa()` — ei saa
sisältää `setTimeout(valmis…)`, ja kummankin on rakennettava «Jatka»-nappi. Tämä on
lähdekoe eikä selainmittaus siksi, että **selainväite näkee napin olemassa olevaksi juuri
sinä hetkenä; se ei näe ajastinta, joka laukeaa sekunnin myöhemmin ja vie lopputuloksen
silti.** Rungon raja luetaan sulkutaseella, ei rivinumeroilla.

⚠️ Lähdekokeen ensimmäinen versio oli punainen oikeasta koodista: se osui **omaan
selitykseeni**, jossa luki «Tässä luki `setTimeout(valmis, 2200)`». Kommentit riisutaan nyt
ennen hakua. Sama ansa on Norsun CLAUDE.md:ssä kolmesti, ja se osui silti.

**Mutaatiot** (6 uutta, yhteensä 66 ankkuria): kortti katoaa · kehys katoaa · nappi kevenee
vaaleaksi · kortin kuva haetaan väärästä kansiosta · kortti kutistuu pilleriksi · avatut
säkit eivät jää näkyviin. Lähdekokeen omat kolme mutaatiota (lukon ajastin palaa, säkin
ajastin palaa, funktio nimetään uudelleen) ajettiin erikseen kloonissa, ja perustila meni
läpi puhtaana.

### ⚠️ Ja mutaatiosarja löysi väitteen, joka ei voinut epäonnistua

Ensimmäisellä täydellä ajolla **65 mutaatiota 66:sta huomattiin**, ja ohi meni
«kortti kutistuu pilleriksi». Väitteeni oli *kortin korkeus ≥ napin korkeus + 16 px* — ja
kun kuva kutistettiin 10 pikseliin, kortti oli yhä 134 px eli napin korkeus + 84. Väite
meni läpi, koska se **ei mitannut sitä, mikä mutaatiossa muuttui**.

Korjaus ei ollut mutaation poisto vaan väitteen vaihto: kortin **kuvan leveys** luetaan
ruudulta, ja sen on oltava 72–96 px (yläraja mukana, koska liian iso kuva työntää lauseen ja
napin ulos kortista). Ja koska väite on ehdon takana — `loading="lazy"`, ruudun alapuolella
leveys on 0 — lisättiin oma loppuväite siitä, että kuva on ylipäätään mitattu kertaakaan.
Hiljainen ohitus olisi muuten lukenut vihreänä täsmälleen kuten tyhjä väite ennen sitä.

> **Mutaatiosarjan arvo ei ole siinä, että se löytää rikkinäisen koodin, vaan siinä, että
> se löytää vartijan joka ei vartioi.**

## 4 · 🔴 Levy täyttyi kesken työn — ja syy oli kokeissa

Mutaatiosarjan aikana **koko levy täyttyi**: 264 Mt vapaana, eivätkä komennot enää
käynnistyneet lainkaan. Syy mitattiin:

> `~/Library/Caches/Google/Chrome-headless/` oli **19 Gt ja 1 697 hylättyä
> `scoped_dir`-profiilia**, vanhimmat 30.11. alkaen.

Päätön Chrome jättää profiilin joka ajosta, eikä mikään siivonnut niitä. Yksi `--dump-dom`
jättää noin 11 Mt, ja mutaatiosarja ajaa Chromea kymmeniä kertoja.

Poistin yli 10 minuuttia vanhat `scoped_dir`-hakemistot — 1 697 kappaletta, ja levy vapautui
**264 Mt → 19 Gt**. Tuoreita 17 ei koskettu, koska tuore profiili voi olla käynnissä oleva
ajo. Mitään muuta ei poistettu.

**Ja syy korjattiin, ei oire:** `joulukoe.py` siivosi tämän jälkeen hylätyt profiilit ennen
jokaista Chromen käynnistystä.

⚠️ **TÄSSÄ LUKI 4.12. AAMUUN ASTI, ETTÄ SIIVOUS ON `joulukoe.py`:N OMA FUNKTIO
(`siivoa_profiilit`) — JA SE ON VANHENTUNUT SAMANA PÄIVÄNÄ.** Markon pyynnöstä sama
tehtiin muihinkin työkaluihin, ja silloin mitattiin kaksi asiaa jotka muuttavat tämän
luvun: siivous oli kirjoitettu **kolmeen** paikkaan ja puuttui **seitsemästä**, ja
**siivous yksinään ei riitä** — se ajetaan käynnistyksen edellä, joten viimeisen ajon
profiilit jäävät seuraavaan ajoon asti (78 kpl, 1,3 Gt tämän mutaatiosarjan jälkeen).
Nyt jokainen käynnistys menee `tyokalut/chromeprofiilit.py`:n `ajo()`:n kautta, joka antaa
ajolle oman profiilihakemiston ja poistaa sen. Mitattuna se on myös ~4× nopeampi.
Ks. `../Verkkosivut/PAATOSLOKI.md`, 4.12.2026.

⚠️ **Marko: koneella oli lisäksi seitsemän vanhaa `python3 -m http.server` -prosessia**
29.11.–3.12. ajalta (portit 8080, 8081, 8913, 53645, 56312, 59446 ja yksi portissa 0);
kaksi niistä kuunteli koko lähiverkkoa (`0.0.0.0`). **Tapoin ne 4.12. Markon pyynnöstä**
nimetyillä PID:eillä — ei porttikuviolla, joka on kerran tappanut toisen istunnon
palvelimen.

## 5 · Mitä EI tehty

- **Englanninkieliset tekstit.** Uudet kentät ovat käännöskatalogissa
  (`tehtavat-en.json`, 259 avainta), mutta **yksikään niistä ei ole käännetty** — koko
  katalogin `en`-kenttä on tyhjä, ja se on ollut niin ennen tätäkin työtä. Uudet kentät
  odottavat siis siinä jonossa muiden kanssa.
- **Luukku 24 (reki) ja muut tulevat lisätehtävät.** Päätös sanoo, että kuva, lause ja nappi
  tulevat koordinaattorilta, kun luukku lukitaan. Komponentti on valmis ja lukee ne datasta.
