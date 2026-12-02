# Kertojan soitin: tauko, jatko ja kelaus (Code 3.12.2026)

Markon pyyntö: *«Onko meillä pause ja play -toimintoa kuunneltavalle tarinalle?
Mietin myös että sellainen etenevä palkki olisi hyödyllinen, että voisi kelata
tarvittaessa johonkin haluamaansa kohtaan.»* → **A + C**: tauko/jatko ja
etenevä palkki, jota voi kelata.

Ennen tätä ääntä pystyi vain **katkaisemaan** (ääninappi pois), ja katkaisu
aloitti osan alusta. Lapsi joka ei kuullut yhtä lausetta joutui kuuntelemaan
koko osan uudelleen.

---

## 1. Mitä rakennettiin

| osa | tiedosto | mitä |
|---|---|---|
| tauko / jatko | `aani.js` | `tauko()` · `jatka()` · `tauolla()` — pysäyttää, ei lopeta |
| kohta ja kelaus | `aani.js` | `kohta()` → `{sijainti, kesto, tauolla}` · `kelaa(osuus)` |
| kelauksen muisti | `aani.js` | `kelattu()` · `nollaaKelaus()` — ks. luku 3 |
| ilmoitus | `aani.js` | `katso(fn)` — UI ei kysele kellolla, vaan raita kertoo |
| soitinrivi | `kalenteri.js` | `soitinOsa()` · `paivitaSoitin()` |
| ulkoasu | `kalenteri.css` | `.soitin` |

Kolme elettä, kaikki mitattu oikeassa selaimessa 375 × 812 (luukku 3, osa
`luukku-03-a.m4a`, kesto **76 s**):

| ele | mitattu |
|---|---|
| napautus uran 75 %:n kohtaan | 58 s / 76 s = **76 %**, palkki 76,4 %, teksti `0:58 / 1:16` |
| raahaus 25 %:n kohtaan | **20 s = 26 %** (toisto ehti edetä sekunnin) |
| ArrowRight ×2, ArrowLeft | 20 → 30 → **25 s** (+5 s / −5 s) |
| tauko, 3 s odotus, jatko | 19,6 s → 19,6 s → **22,6 s** — jatkoi, ei aloittanut alusta |

---

## 2. ⚠️ Palkki on OSAN palkki, ei tarinan

Luukun kertomus on **ketju** (3 osaa, luukussa 2 viisi), ja luukun 2 keskiosa
vaihtuu lapsen oman vastauksen mukaan. Koko tarinan palkki vaatisi kaikkien
osien kestot etukäteen — myös sen osan, jota ei ole vielä valittu.

Osat ovat 1–3 min, joten osan sisäinen palkki kattaa tarpeen. **Palkki kertoo
siis vähemmän kuin näyttää kertovan**, ja se on tietoinen rajaus, ei puute.

## 3. ⚠️ KELATTU KUUNTELU EI OLE «KUUNNELTU LOPPUUN»

> Palkin vetäminen loppuun täyttäisi muuten saman ehdon kuin tarinan
> kuunteleminen, ja mittari tarkoittaisi kahta eri asiaa.

Laskuritapahtuma `kuultu-NN` kirjataan vain, kun osa päättyi **eikä sitä ole
kelattu** (`loppuun && !NorsuAani.kelattu()`). Laskuri nollataan joka kerta,
kun luukun kertomus alkaa (`kysyAani`).

Hinta on tiedossa: lapsi joka kelaa kerran ja kuuntelee lopun ei näy
«kuunnellut loppuun» -luvussa. Se on oikein päin — **mittarin on parempi
aliarvioida kuin tarkoittaa kahta asiaa.**

## 4. ⚠️ Soitin näkyy vain, kun jotain soi

«Ääni päällä» ei riitä ehdoksi: luukun alussa ja tehtävän aikana mitään ei
soi, ja tyhjä palkki näyttäisi rikkinäiseltä. Ehto on
`kuunnellaan() && !!NorsuAani.kohta()`.

## 5. 📐 Mitattu vika, jonka tämä työ paljasti

`paivitaSaatimet()` kävi läpi **jokaisen `.saadin`-napin** ja antoi sille
äänisäätimen nimen. Soittimen tauko-nappi käyttää samaa tyyliä, joten se

- ilmoitti itsensä ruudunlukijalle nimellä **«Tekstit: päällä»**,
- sai `aria-pressed`in, eli esittäytyi kytkimenä jota se ei ole,
- **himmeni** (`saadin--pois`) aina kun tekstit olivat pois päältä.

Valitsin on nyt `.saadin--aani, .saadin--teksti`. Vika oli näkymätön koodia
lukemalla: nappi toimi moitteettomasti ja näytti oikealta — vain sen **nimi**
oli väärä, ja nimen näkee vain mittaamalla.

Neljä uutta väitettä kävelijässä (`mittaaSoitin`): nimi on `Tauko` tai
`Jatka` · ei `saadin--pois` · ei `aria-pressed` · nappi on olemassa.

## 6. Mitä EI ole mitattu

- **Oikealla kosketusnäytöllä.** Raahaus mitattiin `pointer`-tapahtumilla
  päättömässä Chromessa; sormi ja 44 px:n kosketusalue ovat eri asia.
- **Ketjun vaihtuminen kesken kelauksen.** Osan loppuun kelaaminen käynnistää
  seuraavan osan; sitä ei ole ajettu läpi mittauksena.
- **Kuvan vaihtuminen kelatessa.** `naytaKuvaKuunnellessa` seuraa osaa, ei
  sekuntia, joten kelaus osan sisällä ei vaihda kuvaa — se on nykyinen
  käyttäytyminen, ei päätös.
