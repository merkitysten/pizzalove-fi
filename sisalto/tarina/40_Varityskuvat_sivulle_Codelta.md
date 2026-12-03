# Värityskuvat kalenteriin (P46, osa 2) — Code 3.12.2026

Koordinaattorin P46 teki 24 tulostettavaa arkkia
(`_tyotiedostot/varityskuvat/`). Tämä on niiden **jakelu sivustolla**:
mitä rakennettiin, mitä jätettiin tekemättä ja miksi.

---

## 1. Mitä rakennettiin

| osa | tiedosto |
|---|---|
| 24 arkkia + esikatselukuvat | `julkinen/joulu/varityskuvat/` (48 tiedostoa, 22 Mt) |
| oma sivu | `julkinen/joulu/varityskuvat.html` |
| päiväsääntö yhtenä lähteenä | `julkinen/joulu/paivat.js` (uusi) |
| linkki kalenterin valikosta | `julkinen/joulu/index.html` |
| linkki pizzalove.fi:n etusivulta | `rakenna.py` + `sisalto/fi.json` |
| vartija | `tyokalut/joulukoe.py` osa 1 |

Sivu näyttää **vain avautuneiden luukkujen** kuvat, uusin ensin, ja
kertoo montako on vielä tulossa. Kuvat ovat 560 px leveitä webp-
esikatseluja (55–67 kt), ja «Tulosta» avaa A4-PDF:n omaan välilehteensä.

## 2. ⚠️ KOOTTUA 01–24 -PDF:ÄÄ EI VIEDÄ SIVUSTOLLE

Työkansiossa on `varityskuvat_luukut_01-24.pdf`, jossa on kaikki 24 arkkia.
Sivustolla se **näyttäisi joulukuun kaikki luukut etukäteen** — saman asian,
jonka koko kalenterin rakenne estää, ja jonka koordinaattori kielsi
somessa (*«päivän värityskuva vasta luukun avauduttua»*). Se jää
työtiedostoksi.

## 3. Luukun loppuun tuli nappi — Marko ratkaisi ristiriidan

Ensimmäinen versioni oli **linkki** PDF:ään luukun lopussa, ja kävelijä
kaatoi sen 24 kertaa:

> *«⚠️ LUUKUN SISÄLLÄ EI OLE LINKKEJÄ EIKÄ MAINOKSIA (Marko 29.11.2026).»*

Marko 3.12.: *«Laita se myös siihen luukun loppuun. Tämähän on lasta
osallistava asia, eikä mainos. Voisiko se olla avaa värityskuva, joka
sitten avautuu ruudulle ja josta sen voisi sitten tulostaa?»*

Niin se tehtiin, ja se ratkaisee myös vanhan säännön hengen: **nappi ei
vie lasta pois luukusta.** «Avaa värityskuva» avaa arkin tarinan perään
samaan näkymään, ja vasta sen alla on «Tulosta».

⚠️ **Ruudulle kuva, tulostukseen PDF.** Näyttökokoinen webp (1100 px) on
A4:lla noin 130 dpi eli rakeinen; arkki itse on 300 dpi. Siksi «Tulosta»
avaa PDF:n eikä kutsu `window.print()`ia ruudun kuvasta.

⚠️ **Poikkeus on NIMETTY, ei aukko.** Kävelijä sallii linkin vain
`.varitys`-laatikon sisällä (kuten `.loppukortti`issa) — muuten mikä
tahansa uusi linkki pääsisi luukkuun tämän varjolla.

Laskurin `varitys-NN` mittaa, montako kertaa päivän kuva avattiin.
⛔ Se ei kerro, tulostettiinko se: avaaminen on ainoa teko, jonka
kalenteri näkee.

## 4. 📐 Mitattu vika: testin sauma katkesi tiedostoa siirtäessä

Päiväsääntö (`avautunut`, `nyt`, `kaikkiAuki`) siirtyi `paivat.js`:ään,
jotta värityskuvasivu ei kirjoittaisi siitä toista kopiota. Siirto rikkoi
kävelijän: se avaa jokaisen luukun **korvaamalla `par.get`-metodin**, ja
`paivat.js` oli luonut oman `URLSearchParams`-olion. Kaksi oliota näyttävät
täysin samalta, mutta korvaus osui vain toiseen.

Oire oli kaukana syystä: `Cannot read properties of null (reading 'luukku')`
aivan toisessa funktiossa, 800 riviä alempana — koska luukku ei auennut,
`nyky` jäi nulliksi. Korjaus: **yksi olio** (`JOULUPAIVA.par`), ja väite
joka nimeää tämän vian jos sauma joskus katkeaa uudelleen:

> *«päiväsääntö lukee eri osoiteriviä kuin kalenteri»*

## 5. Vartija

`joulukoe.py` osa 1 tarkistaa, että jokaisella luukulla on sekä PDF että
esikatselukuva ja että kumpikaan ei ole typistynyt. Ilman sitä puuttuva
tiedosto olisi **täysin hiljainen**: linkki näyttäisi oikealta ja antaisi
404:n, ja sivulle jäisi rikkinäinen kuva.

## 6. Mitä EI ole mitattu

- **Tulostusjälki.** Arkit on katsottu ruudulta, ei paperilta.
- **Nimien ajantasaisuus.** Sivu lukee otsikot generoidusta `tarina.js`:stä,
  mutta **PDF:ään leimattu nimi on tehty erikseen** (`nimet.py`). Jos
  käsikirjoituksen otsikko muuttuu, sivu päivittyy ja arkki ei.
- **Käyttö.** Sivulla ei ole laskuria (ks. luku 3), joten emme tiedä
  käykö siellä kukaan.
