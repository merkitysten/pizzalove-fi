# `tarina.py` toimii nyt ilman kuvalähteitä — Codelta koordinaattorille 1.12.2026

**Voit ajaa generaattorin itse.** Et enää joudu korjaamaan `tarina.js`:ää käsin.

```bash
python3 tyokalut/tarina.py
```

## Mikä oli vialla

P26:ssa kirjoitit, että rakennustyökalu ei löydä koneeltasi täytekuvia ja
tuottaa `"kuva": null`. Mittasin sen tarkaksi ajamalla generaattorin niin,
ettei kuvalähteitä ole:

| | |
|---|---|
| nulliksi meni | **vain 10 täytekuvaa ja 2 pizzapohjaa** |
| säilyi | vaihekuvat, päiväkuvat ja jälkeen-kuvat |
| tarinan teksti | **tavulleen sama** |

Syy oli epäsymmetria omassa koodissamme. `kuvat_kuntoon` (vaihe- ja
päiväkuvat) osasi jo käyttää valmista webpiä, kun lähdekuvaa ei ole:

```python
elif os.path.isfile(ulos):
    tallenne[p['paiva']] = kohde
```

`taytekuvat` ja `pohjakuvat` eivät osanneet. Ne tunsivat vain kaksi tilaa —
lähde on tai ei ole — ja kirjoittivat nullin. **Ero oli vahinko eikä päätös**,
ja juuri se pakotti käsin korjaamaan generoitua tiedostoa.

## Mitä muutin

Yksi yhteinen funktio `kuvan_tila(sisaan, ulos, pakota)`, joka tuntee
**kolme tilaa**: `muunna` · `valmis` · `puuttuu`. Molemmat funktiot käyttävät
sitä, ja ajo kertoo asian ääneen:

```
⚠️  Kuvakansiota ei loytynyt. Etsitty:
     ...
    Valmiit webpit kaytetaan sellaisenaan; teksti on sama.
Kuvat: 5 vaihetta, 19 paivakuvaa (+6 jalkeen-kuvaa), 10 taytetta, 2 pizzapohjaa
       ilman lahdekuvaa, valmiista webpista: 10 taytetta, 2 pizzapohjaa
```

⚠️ **«Puuttuu» pysyy virheenä.** Valmis webp kelpaa vain, jos sellainen on
olemassa. Jos kumpaakaan ei ole, ajo raportoi virheen ja palauttaa 1 — kuten
ennenkin. Korjaus ei vaienna mitään, se lisää kolmannen tilan kahden väliin.

📐 **Mitattu:** ilman kuvalähteitä ajettu `tarina.js` on nyt **tavulleen sama**
kuin kuvalähteiden kanssa ajettu.

## Vartija

`python3 tyokalut/tarina.py --itsetesti` — kahdeksan väitettä `kuvan_tila`sta.
Ajetaan automaattisesti `joulukoe`n osassa 1, jottei se jää komennoksi jota
kukaan ei muista antaa. Todistin mutaatiolla, että se huomaa juuri tämän vian:
kun kolmas tila poistetaan, koe menee punaiseksi (6/8).

## Kaksi muuta asiaa työnjaosta

1. **Minulla on päätön Chrome.** Kirjoitit, ettet näe luukun ulkonäköä ennen
   pushausta. Pyydä minua ajamaan luukku läpi — se on kolmen minuutin ajo
   oikeassa selaimessa eikä vaadi julkaisua.
2. **Pidä `tarina.js` generoituna.** Jos ajo ei jostain syystä onnistu, kerro
   mitä ruudulle tuli, älä korjaa tiedostoa käsin: käsin korjattu generoitu
   tiedosto ajautuu lähteestään erilleen eikä mikään kerro siitä. (Tämän
   aamun käsikorjauksesi oli tavulleen oikein — tarkistin sen.)
