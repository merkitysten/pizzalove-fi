# P61 tehty — luukkujen numerot isommiksi, koetun luukun numero ilman varjoa

Code, 4.12.2026. Edellinen: `43_P57_tehty_Codelta.md`. P60 (luukku ruuduiksi) ei odottanut
tätä eikä tämä sitä — ohje sanoi «heti; ei odota P60:tä», ja tämä koskee vain numeroita.

## Mitä muuttui

Yksi tiedosto, `julkinen/joulu/kalenteri.css`, neljä sääntöä:

| | ennen | nyt |
|---|---|---|
| `.luukku` numeron koko | `font-size:10px` (kiinteä) | `max(13px, calc(var(--luukku) * .44))` |
| `.luukku__nro` peittävyys | `.72` | **1** |
| `.luukku--lukossa .luukku__nro` | `opacity:.3; font-size:9px` | `opacity:.45`, **ei omaa kokoa** |
| `.luukku--koettu .luukku__nro` | `opacity:.9; color:#4a2c06` + peritty musta varjo | `color:#3a2204; text-shadow:none` |
| `.luukku--koettu::before` | `inset:26%` | `inset:12%` (ympyrän oma hehku ennallaan) |

⛔ Ei numerolaattaa, ei taustalaatikkoa, ei uutta kuvitusta — luukku on edelleen pieni valo
kuvassa (P16), vain numero kasvaa.

## Mitattu ruudulta kolmella koolla, oikeassa selaimessa

Jokaisessa koossa mitattiin **kaikki 24 luukkua**: numeron laatikko, keltaisen ympyrän
halkaisija, ja menevätkö luukut päällekkäin. Pahin tapaus on «24», koska se on levein.

| ruutu | luukku | numero | keltainen ympyrä | «24» mahtuu | päällekkäisiä |
|---|---|---|---|---|---|
| **360 × 740** (puhelin) | 30,0 px | **13,2 px** | 22,8 px | 10,6 ≤ 11,4 ✓ | 0 |
| **768 × 1024** (tabletti) | 33,8 px | **14,9 px** | 25,7 px | 11,9 ≤ 12,8 ✓ | 0 |
| **1400 × 1200** (iso) | 46,0 px | **20,2 px** | 35,0 px | 16,2 ≤ 17,5 ✓ | 0 |

«Mahtuu» = numerolaatikon puolikas lävistäjä ≤ ympyrän säde, eli numero on **kokonaan**
keltaisen päällä myös kulmistaan. Kerrointa `.44` ei siis tarvinnut laskea `.40`:een.

Neljä tilaa mitattuna 360 px:llä (`?paiva=4`):

| tila | koko | peittävyys | väri | varjo |
|---|---|---|---|---|
| tavallinen (2) | 13,2 px | 1 | valkoinen | on |
| tänään (4) | 13,2 px | 1 | valkoinen | on |
| lukossa (9, 24) | 13,2 px | **0,45** | valkoinen | on |
| koettu | 13,2 px | 1 | **#3a2204** | **ei** |

## Vartija

⚠️ **Tämä ei saa jäädä kuvakaappauksen varaan.** Numeron koko on
`calc(var(--luukku) * .44)`, eikä sen arvoa voi lukea tiedostosta — se riippuu ruudun
koosta, joten ainoa tapa mitata on mitata ruudulta.

`kalenteri.js`:n itsetestiin (`?koe=1`, osa 5j) tuli viisi väitettä: pienin numero ≥ 13 px ·
koko on sama joka luukulla · koetun numerolla ei ole varjoa · numero mahtuu kokonaan
keltaiseen ympyrään · luukut eivät mene päällekkäin. `tyokalut/joulukoe.py` sai neljä
mutaatiota, ja **kaikki neljä jäävät kiinni**: numero takaisin 10 px:iin · lukossa oleva saa
9 px:n kokonsa takaisin · koettu saa varjon takaisin · keltainen ympyrä kutistuu 26 %:iin.

⚠️ **Ja väite oli ensin itse rikki, tavalla joka olisi hylännyt oikean koodin.** Se lisäsi
`luukku--koettu`-luokan ja mittasi ympyrän heti perään — mutta `::before`n `inset` on
`transition`in takana, ja **pseudoelementti ei peri vanhemman inline-`transition`ia**. Koe
luki lukossa olevan luukun 34 %:n ympyrän (9,6 px) 12 %:n (22,8 px) sijaan ja huusi
punaista oikeasta koodista. Siirtymä sammutetaan nyt tyylisäännöllä mittauksen ajaksi.

## Mikä EI ole tässä

`tyokalut/joulukoe.py` on yhä punainen **osassa 1**, ja se on P47:n kuvatilausjono eikä
tämä työ: luukuilta 6, 14, 16, 18 ja 19 puuttuu yhdeksän kuvaa kansiosta
`~/Downloads/Pizza_Love_Pizzatehtaan_kadonnut_sydan_Claude/kuvitukset/`. Ne olivat punaisina
jo ennen tätä muutosta. Osat 2–4 ovat vihreitä (5 829 + 13 väitettä selaimessa).
