# Kalenterin komponentit ja tyylit

> ⚠️ **GENEROITU TIEDOSTO — älä muokkaa käsin.**
> `python3 tyokalut/komponentit.py` kirjoittaa tämän uudelleen
> `kalenteri.css`:stä, `index.html`:stä ja JS-tiedostoista.
> `--tarkista` kertoo, jos lista on jäljessä koodista.

Säännöt, joita vasten tätä luetaan: [32_Kalenterin_tyylisaannot.md](32_Kalenterin_tyylisaannot.md).

## 1 · Värit ja mitat (tokenit)

| tokeni | arvo |
|---|---|
| `--oranssi` | `#EE7203` |
| `--musta` | `#1A1A1A` |
| `--kulta` | `#FFC53D` |
| `--kulta-tumma` | `#8c5a10` |
| `--pala-reuna` | `drop-shadow(0 0 .6px rgba(90,45,10,.85)) drop-shadow(0 0 .6px rgba(90,45,10,.85))` |
| `--luukku` | `clamp(30px, 4.4vmin, 46px)` |
| `--tausta` | `#140f1c` |
| `--kuva-korkeus` | `min(80vh, calc((100vw - 14px) * 1.5), 900px)` |
| `--kuva-leveys` | `calc(var(--kuva-korkeus) / 1.5)` |
| `--vaihekuva` | `none` |
| `--nuoli-alas` | `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M6 9.5l6 6 6-6' fill='none' stroke='%23000' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")` |

## 2 · Kirjasimet

- `"Bradley Hand","Segoe Script","Comic Sans MS",cursive`
- `'Poppins',-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif`
- `inherit`

Käytössä olevat koot (montako sääntöä käyttää kutakin):

| koko | sääntöjä | esimerkkejä |
|---|---|---|
| `0` | 2 | `.arkki__sulku button`, `.arkki--ruudut .piste` |
| `.58rem` | 1 | `.kuvapuuttuu` |
| `.67em` | 1 | `.vaakanaytto__rivi--valmis` |
| `.68rem` | 1 | `.aikajana__paat` |
| `.72rem` | 1 | `.soitin__aika` |
| `.74rem` | 1 | `.todiste` |
| `.8rem` | 1 | `.todisteet__lokero .todiste` |
| `.95rem` | 1 | `.todisteet__teksti` |
| `1em` | 1 | `.kyltti__rivi--painettu` |
| `1.05em` | 1 | `.kyltti__rivi--kasiala` |
| `8px` | 1 | `.vuoro__tuotos .lampo__luku` |
| `9px` | 1 | `.vuoro__tuotos .lampo__luku--nolla` |
| `10.5px` | 2 | `.kympit .valmispizza__lasku`, `.lampo__luku` |
| `11px` | 2 | `.vuoro__tuotos .valmispizza__lasku`, `.arvopaikka .valmispizza__lasku` |
| `11.5px` | 2 | `.osamerkki`, `.tekijanoikeus` |
| `12px` | 5 | `.tayte__arvo`, `.valmispizza__lasku`, `.vaaka__toive` |
| `12.5px` | 4 | `.tila`, `.valikko .valikko__alanimi`, `.lista__ohje` |
| `13px` | 10 | `.valikko .valikko__pieni`, `.valikko__jaaviesti`, `.valikko__tiiviste` |
| `13.5px` | 6 | `.valikko .valikko__valiotsikko`, `.valikko .valikko__tilaus`, `.valikko .valikko__koodi` |
| `14px` | 8 | `.valikko .valikko__vahvistus`, `.vihjeodotus`, `.tayte` |
| `14.5px` | 6 | `.valikko p`, `.vuoro--tehty .vuoro__kuittaus`, `.vuoro__repliikki` |
| `15px` | 18 | `.opastus p`, `.valikko h3`, `.valikko__laatikko > summary` |
| `15.5px` | 5 | `.koukku p`, `.koukku em`, `.lisakortti__lause` |
| `16px` | 8 | `.muutos__jatka`, `.valikko__osta,.valikko__pelit,.valikko__jaanappi`, `.valikko__lapsinappi` |
| `17px` | 3 | `.tarina h3`, `.arvopizza__arvo`, `.kannut__luku` |
| `17.5px` | 1 | `.valikko h2` |
| `18px` | 2 | `.zoomnappi`, `.loppukortti h3` |
| `19px` | 1 | `.arkki--kuuntelu .vuoro__ohje` |
| `20px` | 2 | `.parit__syote`, `.ohjelmointi__poista` |
| `22px` | 1 | `.opastus h2` |
| `24px` | 2 | `.lasku10__rivi`, `.luku10` |
| `26px` | 1 | `.tulostusnakyma__sulje` |
| `27px` | 1 | `.kupla10__tuntematon` |
| `max(13px, calc(var(--luukku) * .44))` | 1 | `.luukku` |
| `clamp(19px,2.6vw,25px)` | 1 | `.otsikko` |
| `clamp(20px,6.4vw,28px)` | 1 | `.sienilasku` |
| `clamp(22px,7vw,30px)` | 1 | `.imurit__lasku` |
| `clamp(29px, 9vw, 39px)` | 1 | `.vaakanaytto` |
| `clamp(26px, 8vw, 36px)` | 1 | `.paristonaytto__rivi` |
| `clamp(15px, 4.4vw, 19px)` | 2 | `.paristonaytto__rivi--valmis`, `.leikkuunaytto__rivi--valmis` |
| `clamp(22px, 7vw, 32px)` | 1 | `.leikkuunaytto__rivi` |

## 3 · Napit ja kytkimet

| luokka | tyyli | mistä syntyy |
|---|---|---|
| `.kiila-nappi` | `background: none` · `border: 0` · `padding: 0` · `width: 44px` · `height: 44px` | tehtavat.js |
| `.kuuntele` | `background: transparent` · `color: #f6c862` · `border: 2px solid #d9a441` · `border-radius: 999px` · `font-size: 16px` · `font-weight: 700` · `line-height: 1.2` · `padding: 12px 22px` · `min-height: 50px` | kalenteri.js |
| `.kuuntele--soi` | `background: rgba(246,200,98,.22)` · `border-color: #f6c862` | — |
| `.lista__nappi` | `background: rgba(255,255,255,.07)` · `color: #fff` · `border: 1px solid rgba(255,255,255,.22)` · `border-radius: 9px` · `font-size: 13px` · `font-weight: 700` · `line-height: 1` · `padding: 6px 10px` | kalenteri.js |
| `.lista__nappi--koettu` | `background: rgba(255,197,61,.2)` · `border-color: rgba(255,197,61,.5)` | — |
| `.nappi` | `background: linear-gradient(180deg,#ffd36b,#e9a72a)` · `color: #2a1a08` · `border: 0` · `border-radius: 999px` · `box-shadow: none` · `font-size: 16px` · `font-weight: 700` · `line-height: 1.2` · `padding: 14px 22px` · `min-height: 50px` | index.html, kalenteri.js, tehtavat.js |
| `.nappi--iso` | — | index.html |
| `.nappi--keskella` | — | tehtavat.js |
| `.nappi--kevyt` | `background: none` · `color: #6b6257` · `border-radius: 8px` · `box-shadow: none` · `font-size: 13.5px` · `font-weight: 600` · `line-height: 1.3` · `padding: 12px 4px` · `min-height: 44px` | index.html, tehtavat.js |
| `.nappi--lopeta` | — | tehtavat.js |
| `.nappi--toinen` | `background: transparent` · `color: var(--nappi-toinen-teksti,#f6c862)` · `border: 2px solid #d9a441` · `box-shadow: none` | index.html, kalenteri.js |
| `.nappi--vaalea` | `background: #fff3d2` · `color: #6d4300` · `border: 2px solid #d9a441` · `box-shadow: 0 2px 0 rgba(217,164,65,.45)` · `font-weight: 800` | kalenteri.js |
| `.ohjelmointi__nappi` | `background: #2b2650` · `color: #f3efff` · `border: 2px solid #4a4380` · `border-radius: 10px` · `min-height: 44px` | tehtavat.js |
| `.ohjelmointi__nappi--teksti` | `font-size: 14px` · `font-weight: 700` | — |
| `.paristot17__nappi` | `background: none` · `border: 0` · `padding: 0` · `height: 50px` | tehtavat.js |
| `.saadin` | `background: none` · `color: #f6c862` · `border: 0` · `box-shadow: none` · `padding: 0` · `width: 44px` · `height: 44px` | kalenteri.js, tehtavat.js |
| `.saadin--pois` | `color: #8d7a52` | — |
| `.saadin__aalto` | — | — |
| `.saadin__sana` | `width: 1px` · `height: 1px` | — |
| `.saadin__yli` | — | — |
| `.soitin__kuuntele` | — | kalenteri.js |
| `.tayte` | `background: #fff` · `color: var(--musta)` · `border: 2px solid #e6ded2` · `border-radius: 11px` · `font-size: 14px` · `font-weight: 700` · `line-height: 1` · `padding: 6px 11px 6px 7px` | tehtavat.js |
| `.todisteet__kuuntele` | `background: #fffaf1` · `color: #7a4a12` · `border: 2px solid #d9a441` · `border-radius: 50%` · `padding: 0` · `width: 44px` · `height: 44px` | tehtavat.js |
| `.valikko__jaanappi` | `background: transparent` · `color: #f6c862` · `border: 2px solid #d9a441` · `border-radius: 999px` · `box-shadow: none` · `font-size: 16px` · `font-weight: 700` · `line-height: 1.2` · `padding: 12px 18px` · `min-height: 50px` · `width: 100%` | index.html |
| `.valikko__lapsinappi` | `background: transparent` · `color: #f6c862` · `border: 2px solid #d9a441` · `border-radius: 999px` · `font-size: 16px` · `font-weight: 700` · `line-height: 1.2` · `padding: 12px 18px` · `min-height: 50px` · `width: 100%` | kalenteri.js |
| `.valinta` | `background: #fff` · `color: var(--musta)` · `border: 2px solid #e6ded2` · `border-radius: 11px` · `font-size: 15px` · `font-weight: 800` · `line-height: 1` · `padding: 11px 16px` | tehtavat.js |
| `.vihjenappi` | `background: rgba(255,255,255,.06)` · `color: #fff` · `border: 1px solid rgba(255,255,255,.2)` · `border-radius: 11px` · `font-size: 13.5px` · `font-weight: 700` · `line-height: 1` · `padding: 9px 16px` · `opacity: .75` | — |
| `.viivat__nappi` | `background: #2b2650` · `color: #f3efff` · `border: 2px solid #4a4380` · `border-radius: 10px` · `min-height: 48px` | tehtavat.js |
| `.zoomnappi` | `background: #fff` · `color: #5b5349` · `border: 2px solid #e6ded2` · `border-radius: 10px` · `font-size: 18px` · `font-weight: 800` · `line-height: 1` · `width: 40px` · `height: 36px` | tehtavat.js |

## 4 · Pinnat, kehykset ja ruudut

| valitsin | tyyli |
|---|---|
| `.arkki` | `background: #fffdf8` · `color: var(--musta)` · `border: 0` · `border-radius: 18px` · `box-shadow: 0 30px 80px rgba(0,0,0,.65)` · `padding: 0` · `width: calc(100vw - 24px)` |
| `.arkki__sisus` | `padding: 0 0 26px` |
| `.opastus__sisus` | `background: linear-gradient(180deg,#2b1d42,#1a1030)` · `border: 1.5px solid rgba(246,200,98,.55)` · `border-radius: 18px` · `box-shadow: 0 0 40px rgba(255,190,80,.25)` · `padding: 0 22px 20px` |
| `.valikko__sisus` | `background: linear-gradient(180deg,#2b1d42 0%,#1a1030 55%,#140b24 100%)` · `border-radius: 22px 22px 0 0` · `box-shadow: inset 0 1px 0 rgba(255,214,140,.35)` · `padding: 0 22px calc(26px + env(safe-area-inset-bottom))` |
| `.muutos` | `background: #0b0712` · `padding: calc(6px + env(safe-area-inset-top,0px)) 0 calc(28px + env(safe-area-inset-bottom,0px))` · `height: 100svh` |
| `.muutos__kuvat` | `min-height: 0` · `width: 100%` · `height: min(100%, 150vw)` |
| `.vuoro` | `background: #fff7ef` · `border: 1px solid #ffe0c4` · `border-radius: 14px` · `padding: 15px 16px` |
| `.tarina` | `font-size: 16px` · `line-height: 1.6` |
| `.koukku` | — |
| `.pohja` | `background: url(kuvat/pizzapohja-tyhja.webp) center/contain no-repeat` · `border-radius: 50%` · `box-shadow: 0 4px 12px rgba(0,0,0,.13)` · `width: min(240px,74%)` |
| `.kyltti` | `color: #3a2a16` · `line-height: 1.15` |
| `.otsikko` | `font-size: clamp(19px,2.6vw,25px)` · `line-height: 1.18` |
| `.tehdas__kuva` | `background: #241a30` · `border-radius: 14px` · `box-shadow: 0 16px 46px rgba(0,0,0,.6)` · `width: 100%` · `height: 100%` |
| `.luukku` | `background: transparent` · `color: #fff` · `border: 0` · `border-radius: 50%` · `font-size: max(13px, calc(var(--luukku) * .44))` · `font-weight: 700` · `line-height: 1` · `padding: 0` · `width: var(--luukku)` · `height: var(--luukku)` |
| `.lyhty` | `background: none` · `color: #caa64a` · `border: 0` · `padding: 0` · `width: 36px` · `height: 58px` |

### Ponnahdusruudut (dialogit)

| id | luokka |
|---|---|
| `#arkki` | `arkki` |
| `#opastus` | `opastus` |
| `#valikko` | `valikko` |

## 5 · Kuvakkeet

⚠️ Kalenterissa ei käytetä valmiita kuvia eikä fontin symbolimerkkejä (tyylisäännöt kohta 3). Vartija: `tyokalut/kuvakekoe.py`.

- `kuvakeToisto()` — SVG koodissa
- `kuvakeAani()` — SVG koodissa
- `kuvakeTeksti()` — SVG koodissa
- `kuvakeTauko()` — SVG koodissa
- `kuvakeJatka()` — SVG koodissa
- `--nuoli-alas` — SVG CSS-maskina

## 6 · Poikkeamat säännöistä

⚠️ 3 kohtaa, jotka eivät ole tyylisääntöjen mukaisia tai ovat kahdessa paikassa:

- `.lautanen` on määritelty 2 kertaa ilman media-ehtoa — jälkimmäinen voittaa hiljaa
- `.lautanen .kiila` on määritelty 3 kertaa ilman media-ehtoa — jälkimmäinen voittaa hiljaa
- `--kulta` (#FFC53D) on kirjoitettu 2 kertaa suoraan, vaikka tokeni on olemassa

