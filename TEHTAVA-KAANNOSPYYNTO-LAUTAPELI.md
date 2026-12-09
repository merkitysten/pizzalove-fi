# Tehtävä (Claude Code): käännöspyyntö tekee myös lautapelin ohjeet + valinnainen sähköposti

Päätös: Marko 9.12.2026 (Cowork), kirjattu `Verkkosivut/PAATOSLOKI.md`:hen. Lue ensin `CLAUDE.md`,
`Verkkosivut/ASIAKASKAANNOS.md`, `tyokalut/kaanna.py`:n alkukommentti ja `sisalto/SANASTO.md`
(myös osio «Lautapelin sanasto»).

## Markon sanat
- «Voisiko se mennä samalla pyynnöllä, että jos asiakas pyytää korttipelin ohjeita, niin se tekisi samalla myös
  lautapelin ohjeet?» → **kyllä**.
- «Pitäisikö tässä kohdassa olla myös sähköpostin ilmoittamispaikka, että asiakas voisi kirjoittaa oman
  sähköpostinsa, johon ohjeet lähetetään? … Yksi sähköposti tilauksen tekevältä asiakkaalta on aika vähän» →
  **kyllä, valinnainen kenttä + erillinen markkinointilupa** («Joo, tee vain»).
- ⚠️ Tämä MUUTTAA 16.11.2026 päätöstä «Yksi nappi, ei sähköpostikenttää … Mitään ei talleteta»
  (`palvelin/kaannospyynto.php`:n alkukommentti). Päivitä kommentti: sähköposti EI kulje PHP:n kautta eikä
  tallennu palvelimelle; se menee suoraan HubSpotiin (ks. osa B).

## A. Sama pyyntö tekee myös lautapelin ohjeet

### Mitä syntyy uudelle kielelle xx
Samat neljä PDF:ää kuin fr/sk/de:llä (`lautasaannot.py`): säännöt (5 s.), aloitusopas (1 s.), Nälkäiset apinat,
Salatut pizzat. Apinakortit 01–33 sisältyvät sääntöihin, joten myös `apinakortit-xx.json` käännetään.
Jokaisessa PDF:ssä näkyvä merkintä «Konekäännös – ei tarkastettu» kuten korttipelin arkissa.

### Vaatimukset
1. **Kaksi erillistä vaihetta samassa ajossa:** ensin korttipeli täsmälleen kuten nyt, sitten lautapeli. Jos
   lautapelin käännös tai PDF kaatuu, korttipelin sivu ja arkki julkaistaan silti, ja virhe näkyy ajon
   yhteenvedossa (kuten nyt «Epäonnistuiko jokin arkki?»).
2. **Yksi pyyntö kieltä kohden ja päiväkatto koskevat kieltä, ei dokumenttia.** Lautapeli ei kuluta omaa
   kattoa. Kustannusarvio päätöslokiin (lautapelin teksti on noin 3 × korttipeli).
3. **Lähteet ja sanasto:** tee ensin lähdeteksteistä ehjät. Nyt `lautasaannot-fi.json` on ranskasta
   takaisinkäännetty tarkistusversio ilman avaimia `guide` ja `kirjaset`. Täydennä:
   - `lautasaannot-fi.json`: `guide` lukitusta suomenkielisestä pikaohjeesta
     (`Claude/Pizza Loven -kehitys ja uudet tuotteet/Lauta- ja korttipelin ohjeet/CLAUDE.md`, «Sektioiden
     lopulliset bulletit»), `kirjaset` suomeksi ranskan rakenteen mukaan. **Marko tarkistaa suomen ennen kuin
     sitä käytetään lähteenä.**
   - `lautasaannot-en.json` painetun pitkän ohjeen englannista + `Pikaohje_kaannokset_v7.md`.
   - Käännöskehote peilaa fi + en (+ sv, jos tehdään) ja SANASTO.md:n lautapelin taulukon. Ihmisen tarkastamat
     kielet (`IHMISEN_TARKASTAMAT`) eivät koskaan mene konekäännökseen.
4. **Kone tarkistaa** kuten korttipelissä: rakenne, luvut, kaavat (`3 = (2 + 7) − 6`), lihavoinnit, A–I-viitteet,
   33 korttia. Lisäksi `lautasaannot.py`:n `sanastokoe`, `sisaltokoe`, `kirjaskoe` ja 2 MB:n raja. Hylkäys kuten
   korttipelissä (`hylkays_tunniste`).
5. **`lautasaannot.py` konekielille:** KIELET luetaan myös `sisalto/konekaannos/`-tiedostoista. Kirjasimet: nyt
   vain Source Sans / Nunito / D-DIN (latin, latin-ext). Muille kirjoitusjärjestelmille Noto-varafontit samalla
   tavalla kuin `koteloarkki.py`; oikealta vasemmalle (`OIKEALTA_VASEMMALLE`) ja `latojakoe` myös näille.
   Lippu: `julkinen/kuvat/liput/<kieli>.svg` (jo tuettu), puuttuva lippu ei kaada ajoa.
6. **Sivu:** konekielellä on nyt vain `xx/card-game.html`. Tee lautapelin sisällölle oma sivu (esim.
   `xx/board-game.html` englannin lautapelisivun pohjalta, latauslistassa xx-kielen neljä PDF:ää ja laatikon
   FI · SV · EN -ohjeet) ja linkitä se valikosta. Ei suomenkielisiä sivunimiä (Marko 9.12.: «ettei olisi
   jotain suomea sitten lopussa»; ks. `rakenna.py` LAUTAPELI_SIVU). Ehdota ratkaisu Markolle ennen
   toteutusta, jos se poikkeaa tästä.
7. **Jo olemassa olevat konekielet** (`ja`, `pl`): lautapeli lisätään täydennysajona (kuten `--taydenna`), ei
   uutena pyyntönä.
8. **Pyyntöteksti** (`rakenna.py` `pyynto_kysymys`, `pyynto_tekeilla` ym. ja kaikkien kielten `ui`): nyt
   «Want the Pizza Love card game rules in %s?» → kattaa molemmat pelit. Pyyntö näkyy myös lautapelisivuilla.

## B. Valinnainen sähköposti ja markkinointilupa

### Päätökset
- Kenttä on **valinnainen**: «Lähetämme linkin, kun ohjeet ovat valmiit.» Pyyntö toimii ilman osoitetta.
- **Erillinen markkinointilupa**, ruksi EI valmiiksi ruksattu (esim. «Haluan tiedon uusista Pizza Love
  -peleistä ja tarjouksista»). Ilman ruksia osoitetta käytetään vain ohjeiden toimittamiseen.
  Peruste: sähköinen suoramarkkinointi kuluttajalle vaatii luvan; olemassa olevan asiakkaan poikkeus ei koske
  pyytäjää, joka ei ole ostanut (KKV; sähköisen viestinnän palvelulaki 917/2014).
- Osoite menee **suoraan HubSpotiin** (portaali 148247061) selaimesta HubSpotin lomakerajapinnalla (julkinen,
  ei salaisuutta). EI GitHubin ajon syötteeksi (näkyy lokissa), EI `kaannospyynto.php`:n kautta, EI
  tallenneta palvelimelle.
- HubSpotin lomakkeen (kentät: sähköposti, pyydetty kieli, lupa) tekee **Cowork selaimella**, kun Code on
  valmis vastaanottamaan sen; lomakkeen GUID tulee `rakenna.py`:n vakioksi. Lomakkeen lupateksti HubSpotin
  omalla «legal consent» -toiminnolla, jotta lupa kirjautuu.

### Avoimet kohdat, joihin Code ehdottaa ratkaisua ja Marko päättää
- **Miten valmistumisilmoitus lähtee.** Vaihtoehdot: (1) HubSpotin lomakkeen seurantaviesti heti: «Ohjeesi
  valmistuvat noin N minuutissa: <linkki>» — linkin pitää toimia myös, jos käännös hylättiin tai on jonossa
  (tilasivu, ei 404); (2) jokin muu, joka ei tallenna osoitetta palvelimelle tai GitHubiin. Tarkista,
  sisältääkö Markon HubSpot-tilaus lomakkeen seurantaviestit.
- Viestin kieli (englanti + pyydetyn kielen linkki vai konekäännetty viesti).

### Ei kuulu Codelle (Cowork + Marko)
- Tietosuojaselosteen päivitys (`Claude/Tietosuojaseloste_Merkitysten_2026.docx`): uusi käsittelytarkoitus,
  Markon hyväksyntä.
- Verkkokaupan kassan markkinointimaininta ostaville asiakkaille (olemassa olevan asiakkaan poikkeuksen ehto).

## Testaus ennen julkaisua
- Paikallisesti ilman API:a: `kaanna.py xx --vastaus <valmis vastaus>` myös lautapelille. Tee testivastaus
  itse yhdelle latinalaiselle ja yhdelle ei-latinalaiselle kielelle (esim. pl ja ja), aja kaikki kokeet ja
  PDF:t.
- Yksi oikea ajo vasta Markon luvalla (maksaa API-käyttöä): täydennysajo kielelle `pl`.
- Sähköpostiosa: testilähetys Markon osoitteeseen, luparuksi tyhjänä ja ruksattuna; tarkista HubSpotista, että
  lupa kirjautui vain jälkimmäisessä.

## Valmis kun
- Uuden kielen pyyntö tuottaa ilman Markon toimia korttipelin sivun ja arkin sekä lautapelin sivun ja neljä PDF:ää,
  ja lautapelin epäonnistuminen ei estä korttipeliä.
- `ja` ja `pl` ovat saaneet lautapelin ohjeet.
- Pyyntö toimii ilman sähköpostia; sähköpostin kanssa osoite ja lupa näkyvät HubSpotissa oikein.
- Päätöslokiin on kirjattu, mitä tehtiin, kustannus kieltä kohden ja mitä jäi auki.

## Lisäys 9.12.2026 iltapäivä (Cowork): pika-aloitus myös sääntöihin
Marko 9.12.: «Nykyiseen painettavaan lautapeliin emme pysty tekemään muutoksia, mutta netissä kaiken pitäisi olla
mahd. helppoa.» → `lautasaannot-{fr,sk,de}.json` `ennen` ja `guide.valmistelut[0]` noudattavat nyt 7.12. pika-aloitusta
(commit eb08b13). **`lautasaannot-fi.json` on sinulla työn alla, joten en koskenut siihen: päivitä sen `ennen`
samaksi** (lähdeteksti konekäännöksille):
1. «Kiinnitä täytetarra kunkin tornin päällimmäiseen nappulaan. Muihin nappuloihin ei tarvitse laittaa tarroja.»
2. «Kokoa boksit: kiinnitä pienet pyöreät kaksipuoliset tarrat boksin kulmissa oleviin merkittyihin kohtiin ja paina
   osat tiiviisti yhteen.»
3. «Myöhemmin, jos haluatte: loput täytetarrat, 1–10-tarrat valkoisiin punnuksiin (apinavaakaa varten) ja valkoinen
   tarra varanappulaan.»
Samoin `guide.valmistelut[0]` ja `lautasaannot-en.json`. Lähde: `sisalto/fi.json` `lautapeli.kokoaminen_pika`.
