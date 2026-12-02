# Luukut 13, 17, 20 ja 24 — tehtävät ilman uutta kuvaa (Code 2.12.2026)

Nämä ovat ne neljä luukkua, jotka mittaus `35_Puuttuvat_kuvat_mitattu_Codelta.md`
nimesi rakennettaviksi **ilman yhtäkään uutta kuvaa**. Kaikki neljä on nyt tehty.
Luukku 10 oli valmis jo aiemmin samalta listalta.

| luukku | tehtävä | uutta koodia |
|---|---|---|
| 13 | vertaa kahta reittiä ja valitse | ei — olemassa oleva `valinta` |
| 17 | kaksi täytettä, monta pizzaa | `TEHTAVAT.parit` |
| 20 | kolme tilausta, sama arvo | `TEHTAVAT.tilaukset` |
| 24 | puuttuvat pizzat + reki, joka ei tyhjene | `TEHTAVAT.reki` |

---

## 1. Luukku 13 — vertailu, ei ruutujen laskemista

Käsikirjoitus: *«Toinen kulki kolmen, neljän ja viiden ruudun pituisia käytäviä
pitkin. Toinen kulki kuusi ruutua suoraan ja kolme sivulle.»*

📐 Mitattu kartasta (`luukku-13.webp`): punainen ja sininen katkoviiva **ovat
koristeita** — niissä ei ole 3 + 4 + 5:tä eikä 6 + 3:a laskettavaa ruutua, ja
molemmat päättyvät samaan holviin, kuten tarina sanoo. Ruutujen laskeminen
vaatisi uuden kartan, joten tehtävä on **vertailu ja valinta** (luukun 3
koneisto). Käsikirjoitus sanoo itse *«vertaa reittejä ja valitsee»*.

Kolme vaihtoehtoa: *Kolme, neljä ja viisi ruutua* · *Kuusi ja kolme ruutua* ·
*Yhtä pitkiä*. Kolmas on tahallinen harhautus: reitit **päättyvät** samaan
paikkaan, ja siitä voi päätellä väärin, että ne ovat yhtä pitkiä.

Jokainen vastaus laskee summat ääneen Poksin suulla. Oikea päättää vuoron,
muut jättävät «Jatka tarinaa» -napin, joten kukaan ei jää jumiin eikä
kenellekään sanota «väärin».

## 2. Luukku 17 — vuoro, joka ei tiedä vastausta

Käsikirjoitus: *«Lapsi tutkii, kuinka monta erilaista kahden täytteen pizzaa
kymmenestä täytteestä voi tehdä. Vastausta ei paljasteta tässä luukussa.
Tarinan oma vastaus tulee luukun 18 alussa.»*

Siitä seuraa **kolme kieltoa**, ja jokaisella on oma väitteensä kävelijässä:

| ⛔ | miksi |
|---|---|
| ei laskuria | kertoisi luvun suoraan |
| ei ruudukkoa, jossa kaikki paikat ovat valmiina | kertoisi sen laskemalla |
| ei täytteen arvoa | P2: luukku 17 ei ole laskuluukku — täällä täytteet ovat *erilaisia*, eivät *eriarvoisia* |

Ruudulla on siis vain se, minkä lapsi on itse tehnyt. Jo tehty pari ei kelpaa
toiseen kertaan: toisto on havainto, ei virhe.

⚠️ **Lopettaminen on lapsen oma.** Tehtävällä ei ole oikeaa määrää, joten
«Jatka tarinaa» ilmestyy ensimmäisen parin jälkeen. Vuoro ei siis voi
«valmistua» — ja se on tarkoitus.

## 3. Luukku 20 — putki, ei listaa

Kolme tilausta tulee **yksi kerrallaan**, ja ruudulla on aina vain se, jonka
pizzaa lapsi juuri tekee.

📐 Syy on mitattu: yksi kymmenen täytteen valikko on 390 × 844 -ruudulla noin
**700 px korkea** (sama mittaus kuin luukussa 10), joten kolme pohjaa
rinnakkain olisi vaatinut kolme valikkoa eikä yksikään olisi mahtunut ruudulle
yhtä aikaa oman pohjansa kanssa.

Valmiit pizzat jäävät näkyviin kuittaukseen (`sailyta`), koska **kolme
erilaista kympin pizzaa vierekkäin on se, minkä tarina seuraavaksi sanoo
ääneen** (*«SAMANARVOINEN EI TARKOITA SAMANLAISTA»*).

Kaksi kieltäytymistä, kumpikin oma väitteensä:

- **oikea arvo väärällä täytteellä** → PIZZ-0 ilmoittaa, ettei se ole se, mitä
  pyydettiin;
- **oikea täyte väärällä arvolla** → PIZZ-0 ilmoittaa, ettei arvo ole vielä
  kymmenen.

⚠️ Kummastakin on väite siitä, **ettei vuoro valmistu** — ilman niitä kävely
menisi läpi, vaikka mikä tahansa kympin pizza kelpaisi, ja luukun koko oivallus
katoaisi huomaamatta.

## 4. Luukku 24 — ennuste, joka menee pieleen

Kaksi vuoroa. Ensin kaksikymmentä toivetta ja kymmenen pizzaa (`valinta`),
sitten `TEHTAVAT.reki`: lapsi **ennustaa**, montako pizzaa reessä on yhden
antamisen jälkeen, ja **laskee ne sitten itse** napauttamalla.

⚠️ Ennuste menee tarkoituksella pieleen. Se on koko luukun idea, joten

- palaute ei arvioi ennustetta eivätkä napit kerro oikeaa lukua,
- ruudulla ei ole laskuria: luvun saa vain laskemalla,
- tarina paljastaa luvun vasta seuraavassa kappaleessa (*«– Kymmenen.»*), joten
  tehtävän palaute ei saa sanoa sitä ensin.

Himmeä pizza kirkastuu napautuksesta ja saa oranssin kehyksen. 📐 Ensimmäinen
versio oli `opacity: .42` ja `grayscale(.7)`, ja mitattuna 390 × 844 pizzat
olivat vaaleita kiekkoja, joiden täytteitä ei erottanut — **laskettavaa ei siis
näkynyt**. Ero on nyt kirkkaus ja kehys, ei häivytys.

---

## 5. Uusi tyylilinja, joka syntyi näistä

> **Tehtävän ohje ei toista kysymystä, jonka tarina juuri esitti.**

Luukussa 13 luki ensin *«Kumpi reitti on lyhyempi?»* tasan kaksi riviä sen
jälkeen, kun tarina kysyi *«Kumpi reitti olisi lyhyempi?»*. Ohje on **käsky
toimia**, ei kysymyksen kaiku — kuten luukussa 3 (*«Mitä vastaat Bassolle?»*).
Nyt: *«Valitse reitti.»* · *«Valitse luku.»* · *«Ennusta ensin, laske sitten.»*

Tämä on tyylisäännön 2 (*poista teksti, joka nimeää sen minkä pelaaja jo näkee*)
sovellus tarinan ja tehtävän rajalle.

---

## 6. Kolme mitattua vikaa kävelijässä

Nämä eivät ole luukkujen vikoja vaan **kokeen** vikoja, ja jokainen oli
sellainen, jonka oire on hiljaisuus.

1. **Valinta-haara napautti samaa valintaa askelrajaan asti.** Valinnat jäävät
   näkyviin vastauksen jälkeen (lapsi saa jatkaa myös omalla luvullaan), ja
   luukku 3 ei paljastanut tätä, koska sen *«Ei voi tietää»* päättää vuoron itse.
   Jatkonappi on nyt etusijalla — ja se haetaan näkyvyyden suodattavalla
   `uudet`illa, koska `nappi()` löysi `display: none` -tilassa olevan napin
   ennen yhtäkään vastausta ja luki tyhjän palautteen.

2. **Reki-haara katkaisi kävelijän ketjun.** Se aloitti oman `if`-lauseen
   `else if`:n sijaan, jolloin edellinen haara ja uusi ajoivat samassa
   askeleessa: väitteiden määrä nousi **1 724 → 5 978**, ja luukku 24 näytti
   rikkinäiseltä aivan muusta syystä kuin miksi se oli.

3. **Merkki laskemisesta kuuluu elementtiin, ei globaaliin lippuun.**
   Varapolkukoe kävelee luukun 24 **toiseen kertaan**, ja globaali lippu jätti
   sen kierroksen haaran ulkopuolelle — jolloin yleinen `valinnat`-haara
   napautti ennustenappeja askelrajaan asti eikä varapolku ehtinyt koskaan
   näkyviin.

⚠️ Ja neljäs, joka ei ollut vika vaan mittausvirhe: luetun `box-shadow`in
arvo **heti luokan vaihdon jälkeen on vielä vanha**, koska siirtymä
(`transition`) on juuri alkanut. Ensimmäinen mittaukseni sanoi, ettei kehystä
tule — se tuli 600 ms myöhemmin.

---

## 7. Mitä näistä EI ole mitattu

- **Luukun 20 kolmea tilausta ei ole kokeiltu muilla ratkaisuilla kuin
  kävelijän kahdella täytteellä** (3 + 7, 8 + 2, 4 + 6). Ratkaisuja on monta, ja
  juuri se on luukun väite — mutta kone kokeilee niistä yhden.
- **Luukun 13 päättävää vastausta ei kävellä.** Kävelijä ottaa tahallaan sen
  vastauksen, joka EI päätä vuoroa, koska se on luukun ainoa kieltäytyminen.
  Päättävän vastauksen koneisto mitataan luukussa 3.
- **Vaihekuvat 20–24 puuttuvat yhä** (`35_` luku 2): nämä luukut näyttävät
  rajausta tehdaskuvasta. Tehtävät toimivat, mutta luukun oma kuva puuttuu.
