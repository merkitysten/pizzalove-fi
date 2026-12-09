# Luukun 9 esikatselulippu pois — uusi sienitehtävä kaikille

**Marko 9.12.2026:** *«Ota esikatselulippu pois, sienitehtävä kaikille.»*

Taustana puhelintesti samana päivänä klo 9.13: *«Sienitehtävä itsessään toimi nyt
paremmin, jopa ihan hyvin.»* Tehtävän kuvaus on tiedostossa
`63_P86_tehty_Codelta.md`, ja sen §9 listasi tämän työn ennakkoon.

---

## 1 · Mitä poistui

| poistettu | mistä | rivejä |
|---|---|---|
| `TEHTAVAT.sienet`in vanha runko | `tehtavat.js` | ~180 |
| `esikatselu(nimi)`-apuri ja sen kommentti | `tehtavat.js` | 18 |
| kävelijän vanha `.hylly`-haara | `kalenteri.js` | 105 |
| `ESIKATSELU9`, `sienetVanhaMitattu` | `kalenteri.js` | 12 |
| osan 2 kolmas kävely (`?sienet=1`) | `joulukoe.py` | 21 |
| mutaatio «esikatselu vuotaa julkiseen luukkuun» | `joulukoe.py` | 9 |
| osan 5 kehykset 3 ja 4 | `joulukoe.py` | 2 |

`TEHTAVAT.sienetVaiheet` on nyt `TEHTAVAT.sienet` — `laji: "sienet"`
(`sisalto/tarina/tehtavat.json`) ei muuttunut, eli data pysyi koskemattomana.

## 2 · Miksi vanha runko poistettiin eikä jätetty lipun taakse

Kaksi tehtävää samassa kirjanpidossa tarkoittaa, että toisen korjaus rikkoo toisen
ilman että kukaan huomaa — tämä on kirjattuna jo vanhan funktion omaan
kommenttiin. Lipun purkauduttua vanha runko olisi ollut **saavuttamatonta koodia**,
eli koodia jota mikään mutaatio ei voi mitata: `--ankkurit` löytäisi ankkurit yhä
kertaalleen, mutta mutaatio ei punertaisi mitään, koska riviä ei suoriteta.
Tällainen koodi näyttää vartioidulta ja ei ole.

## 3 · ⛔ Esikatselulipun mittaus talteen

Jos seuraava ominaisuus menee taas Markon oman linkin taakse, lippu tehdään
uudestaan — ja tämä on se, mikä siinä oli mitattu:

> **⛔ ESIKATSELULIPPU EI SAA TARTTUA LAITTEESEEN**, toisin kuin `?ruudut=1`
> (joka muistetaan `localStorage`ssa). Jos lippu muistettaisiin, kerran linkkiä
> avannut puhelin saisi esikatselun myös ILMAN lippua — ja silloin «julkinen
> luukku on yhä vanha» ei enää pitäisi paikkaansa sillä laitteella. Esikatselu
> kestää päiviä, ei kalenterin loppuun, joten linkki saa olla pidempi.

> **⚠️ LIPUN PITÄÄ LUKEA SAMA `par`-OLIO kuin `paivat.js`:ssä**, koska kävelijä
> korvaa sen `get`in. Lippu joka lukee osoitetta suoraan jää korvauksen
> ulkopuolelle, eikä vartija voi kävellä esikatselua lainkaan.

> **⚠️ ESIKATSELU OMAAN FUNKTIOON, EI VANHAN HAARAAN.** Portti (`if (lippu)
> return uusi(...)`) vanhan funktion ensimmäisellä rivillä pitää kaksi
> pedagogiikkaa erillään; sama funktio kahdella lipulla ei.

> **⚠️ JOKA ESIKATSELULLE OMA KATTAVUUSLIPPU.** Yksi yhteinen lippu nousee
> kummasta tahansa haarasta, ja silloin esikatselun mittaaminen näyttää
> täsmälleen samalta kuin julkisen.

## 4 · Kaksi väitettä siirrettiin, eivät kuolleet

Poistettu kävelijähaara oli ainoa paikka, jossa mitattiin

1. **sienihyllyn viisi saraketta** (P78 kohta 3, luetaan
   `getComputedStyle(...).gridTemplateColumns`ista eikä napeista), ja
2. **ettei luukussa 9 näy täytteen arvoa** (P2: täällä lasketaan sieniä, ei arvoa).

Molemmat siirrettiin uuden haaran vaiheeseen 0. 🔴 **Ilman siirtoa mutaatio
«P78/9: sienihylly kuuteen sarakkeeseen» olisi muuttunut vihreäksi** — eli
poistaminen olisi hiljaa purkanut yhden takuun. Tämä on juuri se vikaluokka, jota
`--mutaatiot` on olemassa huomaamaan: ajettu sarja todistaa siirron (12/12 punaista
rajauksella `--vain='/9'`).

**Mikä EI siirtynyt, ja miksi:**

| vanha väite | miksi ei |
|---|---|
| kuivunut sieni jää hyllyyn | ⛔ päinvastainen uudessa tehtävässä: kuivunut lähtee, ja `20 − 5 = 15` on se jälki joka jää |
| «vuoro ei kerro lukua 15» | uuden tehtävän koko idea on, että lapsi tuottaa luvun 15 itse |
| kuivuneesta ei sanota «väärin» | uudessa haarassa jo olemassa (vaihe 1) |
| loppukuittaus toistaa lapsen vastauksen | uudessa haarassa jo olemassa (vaihe 6) |

## 5 · Mutaatioiden ankkurit siirtyivät

Kaksi P78/9-mutaatiota ankkuroitui vanhan rungon riveihin:

| mutaatio | vanha ankkuri | uusi |
|---|---|---|
| vastauksesta annetaan arvosana | `'Vastasit … Jaetaan ja katsotaan.'` | `'Vastasit … Nyt katsotaan.'` |
| loppukuittaus ei toista vastausta | `+ (vastaus ? ' Vastasit …' : '')` | `if (vastaus) loppu += ' Vastasit …'` |

Loput seitsemän P86/9-mutaatiota menettivät vain kyselyn `&sienet=1`.

## 6 · Mitä numerot kertovat

| | ennen | jälkeen |
|---|---|---|
| väitteitä selaimessa (vieritettävä) | 7 151 | **7 379** |
| väitteitä ruututilassa | 7 588 | **7 832** |
| kävelyjä osassa 2 | 3 | **2** |
| kehyksiä osassa 5 | 5 | **3** |
| mutaatioita | 163 | **162** |

Väitteitä on **enemmän** vaikka koodia on vähemmän: luukku 9 on nyt se tehtävä,
jolla on 60 väitettä, eikä se jota mitattiin vain yhdessä kolmesta ajosta.
Ajoaika lyheni, koska kolmas kävely ja kaksi kehystä mittasivat samaa kahdesti.

## 7 · Mikä jäi auki

- **Ohjeteksti «Anna sienet pizzoille.»** (`tehtavat.json`, luukku 9 `ohje`) on
  vanhasta tehtävästä ja näkyy kortin otsikkorivinä **molemmissa** vaiheissa,
  myös vaiheessa 1 jossa sieniä otetaan pois. Nyt kun tehtävä on julkinen, tämä
  on lapselle näkyvä epätarkkuus. Teksti on Markon, ei minun — en vaihtanut sitä.
- **Kaksi ohjeääntä puuttuu** (`tehtava-09-vaihe1`, `tehtava-09-vaihe2`). Vaiheet
  ovat hiljaisia (P36) kunnes ne on äänitetty;
  `julkinen/joulu/aanet/00_Aanitettavat_korjaukset.md` on päivitetty.
  `tehtava-09-2.m4a` ei soi enää missään.
- **Väite «täytteen arvo näkyy» on peritty ilman omaa mutaatiota.** Se oli
  samassa tilassa poistetussa haarassa, eli tämä ei ole uusi aukko — mutta se on
  aukko: väite, joka ei ole todistetusti kaadettavissa.
- **`.hylly--vaiheet` on yhä lisäluokka**, vaikka hyllyjä on enää yksi. Jätettiin:
  valitsin on tarkempi kuin `.hylly`, joten haara ei osu vaieten mihinkään
  muuhun, jos `.hylly` joskus syntyy toisaalla.
