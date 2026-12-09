# Yhteinen lopetus: lapsi päättää milloin siirrytään, kaikissa luukuissa

Code, 9.12.2026. Edellinen: `63_P86_tehty_Codelta.md`.

## 1 · Mistä tämä alkoi

Marko testasi luukun 9 esikatselua puhelimella klo 9.13 ja sanoi: *«Tulosruutu meni
liian nopeasti sen jälkeen kun oli sienet laitettu pizzojen päälle.»* Vika korjattiin
siihen luukkuun, mutta korjaus paljasti rakenteellisen asian, ja Marko kysyi sen
suoraan: *«Onko luukut omia rajattuja kokonaisuuksiaan ja vaikuttaako niihin jotkin
yleiset yhteiset säännöt?»*

**Mitattu vastaus oli: ei vaikuta.** P57 kohta 2 (4.12.) sanoo koko kalenterista
«lopputulos jää, kunnes lapsi itse jatkaa» — mutta koodissa sääntö oli kolmessa
paikassa, ja lopetustapoja oli kolme:

| tapa | tehtäviä |
|---|---|
| ajastin `setTimeout(… valmis …, 700–2200)` | **16** |
| animaation takaisinkutsu (`syty(valmis)`) | 2 |
| käsin kirjoitettu «Jatka»-nappi | 3 |

Kuusitoista. Ja niistä kolme oli piilossa ensimmäiseltä hakemiselta, koska ne on
kirjoitettu muotoon `setTimeout(function () { valmis(…) }, 1200)` eikä
`setTimeout(valmis, 1200)`.

Marko 9.12.: **«Laita se kaikkiin, niin se on helppo lapsen oppia.»** Ja napin
paikasta: *«joko keskellä tai sitten oikeassa laidassa. Ei ainakaan vasempaan laitaan
tasattuna.»*

## 2 · Mitä tehtiin

Yksi apuri `lopeta(paikka, valmis, teksti)` `tehtavat.js`:ssä, ja **21 kutsua** sen
taakse. Kaikki kolme lopetustapaa ovat nyt sama tapa. Teksti on «Jatka», paikka
napin oma rivi keskellä.

**Keskelle, ei oikeaan laitaan**, vaikka Marko salli jälkimmäisenkin: sivulla on
oikealta vasemmalle luettavat kielet (`tyokalut/rtlkoe.py`), ja oikea laita kääntyisi
niissä vasemmaksi — eli juuri siihen paikkaan joka kiellettiin. Keskitys ei käänny.

**Kaksi luokkaa, ei yhtä.** `.nappi--keskella` on tyyli, `.nappi--lopeta` on merkintä
siitä, että nappi syntyi tehtävän valmistuttua. Ero ei ole kosmeettinen: kävelijä
napauttaa `--lopeta`-napit itsestään, ja kun lapsen omat «Valmis»- ja «Jatka tarinaa»
-napit (luukut 2, 3, 13, 17, 24) saivat saman luokan, kävelijä napautti luukun 2
«Valmis»-napin heti ensimmäisellä askeleella ja koko tehtävä jäi tekemättä. Kolme
kattavuuslippua kertoi siitä. Ne napit saavat nyt tyylin muttei merkintää.

## 3 · Neljä vikaa, jotka vartija löysi matkalla

| mitattu | mikä |
|---|---|
| **kuusi luukkua jäi 60 askeleen rajaan** | Luukkukohtainen haara tunnistaa luukkunsa DOMista, ja se DOM jää nyt ruudulle napin ajaksi. Haara osui yhä, ei löytänyt mitään napautettavaa, mutta kuittasi askeleen tehdyksi — loputtomiin. Oire näkyi neljän mutkan päässä: «tarina ei päässyt loppuun lapsen omin napautuksin». |
| **luukussa 1 kaksi Jatkaa allekkain** | Kivet lentävät lyhtyyn omilla animaatioillaan, ja useampi takaisinkutsu näkee «kaikki löytyneet». Ennen tätä sama kaksoiskutsu oli `syty(valmis)` — ja `valmis()` kahdesti on näkymätön, kaksi nappia ei. `lopeta()` palauttaa nyt olemassa olevan napin eikä tee toista. |
| **luukussa 8 ohjerivi 45 px ruudun yläpuolelle** | `focus()` vierittää napin näkyviin. Koko säännön tarkoitus on, että lopputulos jää siihen mihin lapsi katsoo — nappi joka vierittää näkymän itseensä veisi juuri sen pois. Nyt `focus({ preventScroll: true })`. |
| **luukkujen 10 ja 1 loppuväitteet jäivät ajamatta** | Ne lukevat lopputuloksen vasta sillä askeleella, jolla nappi jo on ruudulla, ja kävelijän napautus ehti ensin. Jokainen luukku saa nyt yhden täyden askeleen napin kanssa ennen kuin kävely jatkaa. |

Kolme neljästä olisi mennyt tuotantoon huomaamatta ilman kattavuuslippuja: ne eivät
kaada mitään, ne vain jättävät mittaamatta.

## 4 · Vartija

**Lähdekoe laajeni kahdesta funktiosta koko tiedostoon.** `joulukoe.py`:ssä luki
*«⛔ Älä laajenna tätä koko tiedostoon: 16 muuta `setTimeout(valmis…)`ia ovat
oikein»* — ja juuri ne 16 olivat se vika, jonka Marko löysi puhelimella. Kielto oli
kirjattu, perustelu ei kestänyt. Nyt yksikään `setTimeout` `tehtavat.js`:ssä ei saa
mainita `valmis`ia seuraavan 160 merkin sisällä, kirjoitusasusta riippumatta.

**Kävelyyn yksi väite 24:n sijaan:** lopetusnapin paikka mitataan siellä, mistä
kaikki luukut kulkevat ohi — nappi on viimeisenä, ja keskellä (vasen ja oikea väli
eroavat enintään 2 px). Kattavuuslippu `lopetusMitattu` kaatuu, jos nappia ei nähdä
kertaakaan.

**Kolme uutta mutaatiota, ja yksi niistä rikkoo kaikki luukut yhdellä rivillä** —
`lopeta()`:n sisään lisätty `valmis()`. Juuri se on jaetun komponentin arvo
vartijalle: ennen tätä sama väite olisi vaatinut 21 mutaatiota.

| mutaatio | huomataan |
|---|---|
| `P57: lopetusnappi jatkaa itsestaan` | ✓ |
| `P57: lopetusnappi valuu vasempaan laitaan` | ✓ |
| `P57: sama tehtava saa kaksi lopetusnappia` | ✓ |
| `P57/9: lopputulos katoaa ajastimella` (edellinen) | ✓ |

## 5 · Mikä jäi auki

- **Väitteiden määrä laski 7 365 → 7 151.** Syy on askelten väheneminen: ennen
  luukkukohtainen haara ajoi loppuväitteensä monta kertaa peräkkäin odottaessaan
  ajastinta, nyt kerran. Kaikki kattavuusliput ovat vihreitä, eli yksikään luukku ei
  jää kävelemättä — mutta luku kannattaa tietää, ettei sitä tulkita myöhemmin
  katoamiseksi.
- **Ruututila (P60):** Marko 9.12.: *«Näissä ruutuversioissa ei ole kuvia vaan pelkät
  pop-upit. Pitäydytään toistaiseksi siinä vieritettävässä versiossa.»* Ei korjattu,
  oma työnsä.
- **Luukut 2, 3, 13, 17 ja 24** saivat keskityksen mutta pitävät omat sanansa
  («Valmis», «Jatka tarinaa»). Jos kuvion pitää olla sanaakin myöten sama, se on
  erillinen päätös — teksti näkyy lapselle, luokka ei.
- **Luukun 9 esikatselulippu `?sienet=1` on yhä voimassa.** Julkinen luukku 9 sai
  tämän lopetuksen siinä missä muutkin, koska sääntö on yhteinen; sen oma uusi
  kaksivaiheinen tehtävä odottaa yhä Markon hyväksyntää.
