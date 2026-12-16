# pizzalove-fi – ohjeet agentille

- Päätökset: `../Verkkosivut/PAATOSLOKI.md` (Markon kansio). Lue ennen muutoksia, kirjaa päätökset sinne tarkasti.
- Claude tekee commitit valmiiksi; Marko vain puskee GitHub Desktopilla.
- **`docs/` ei ole gitissä (Marko 8.12.2026: «siirrä»).** GitHub Actions (`julkaise.yml`) ajaa `rakenna.py`:n jokaisesta pushista ja julkaisee tuloksen; gitissä ollut `docs/` oli pelkkä jälkeen jäävä kopio, joka aiheutti kymmenien tiedostojen sekaannuksia. Aja `rakenna.py` paikallisiin kokeisiin vapaasti, mutta älä lisää `docs/`:ia takaisin gittiin (`git add -f`).
- **Konekäännökset (Marko 16.11.2026): kaiken pitää tapahtua automaattisesti ilman Markolta vaadittavia toimintoja.** Käännös, kielen sivu ja sääntöarkki syntyvät ja julkaistaan yhdellä ajolla (`.github/workflows/konekaannos.yml`, `tyokalut/kaanna.py`). Markon katselmointi on vapaaehtoinen, ei julkaisun ehto. Suunnitelma: `../Verkkosivut/ASIAKASKAANNOS.md`.
- **Jokainen päätön Chrome-käynnistys menee `chromeprofiilit.ajo()`:n kautta** (`tyokalut/chromeprofiilit.py`). Ilman sitä Chrome jättää joka ajosta ~11–18 Mt:n profiilin, jota mikään ei poista: 📐 4.12.2026 niitä oli **19 Gt / 1 697 kpl** ja **levy täyttyi kesken ajon** (264 Mt vapaana), jolloin komennot eivät enää käynnistyneet. Oma profiilihakemisto on mitattuna myös **~4× nopeampi** (koko sääntöarkki 21,9 s → 5,7 s). ⛔ Älä kirjoita uutta `siivoa_profiilit`-funktiota — se oli kolmessa paikassa ja puuttui kuudesta.
- Ei API-avaimia repoon (Claude API: Workload Identity Federation). Lisensoidut aineistot (VAG Rounded, Adobe Stock) eivät kuulu tähän julkiseen repoon.

## Joulukalenteri (`julkinen/joulu/`, `sisalto/tarina/`, `tyokalut/`) — 16.12.2026

- **⛔ Käsikirjoitukseen (`sisalto/tarina/kasikirjoitus.md`) ei kosketa.** Sitä hoitavat Marko ja koordinaattorisessio. `tyokalut/tarina.py`:n ajaminen on sallittua ja usein pakollista.
- **Päätökset:** koordinaattorin P-loki `sisalto/tarina/15_Koordinaattorin_paatokset_30-11.md`. Uusi P-kohta on työmääräys. Kun Marko linjaa jotain chatissa, kirjaa linjaus commit-viestiin («Marko pv.kk», sitaatti tai tiivistys ja perustelu); koordinaattori lukee sen reposta pushin jälkeen. **⛔ Ei viestejä koordinaattorille eikä muille sessioille** (Marko 16.12.2026): koordinaattori ei ole tavoitettavissa sessioviestillä, ja viestit vain kiertävät sessiolta toiselle.
- **Datan kulku:** `tehtavat.json` + käsikirjoitus → `python3 tyokalut/tarina.py` → `julkinen/joulu/tarina.js`. Sen jälkeen ajetaan aina `python3 tyokalut/kaannos.py --pohja en` ja `python3 tyokalut/komponentit.py`.
- **Äänet (P128):** äänet leikataan ja käsitellään kalenterikansion `aanet/00_Aanitysohje_ja_jaot.md`:n ohjeen mukaan (luku «Leikkaus ja käsittely vaihe vaiheelta»); Code ei käsittele valmiita ääniä uudelleen. Kalenterikansio on tällä koneella `~/Downloads/Pizza_Love_Pizzatehtaan_kadonnut_sydan_Claude/`, ja `leikkaa.py` olettaa polun `~/mnt/…`, joten aseta `leikkaa.A` ennen ajoa.
- **Ennen committia:**
  - `python3 tyokalut/joulukoe.py`: kaikki viisi osaa, myös puhelinleveydet.
  - `--ankkurit`
  - `--mutaatiot --vain=<nimi>` niille kohdille, joihin koskit.
  - Uusi sääntö saa aina sekä väitteen kävelyyn (`kalenteri.js`) että mutaation (`joulukoe.py`), joka todistaa, että väite huomaa rikkoutumisen.
- **`?v=`-leimat:** kerran tarjoiltua leimaa ei käytetä uudelleen, vaan leima nostetaan uuteen (`YYYYMMDDNN`). Nosta jokaisen muuttuneen tiedoston leima kaikilla sivuilla, joilla se on (`index.html`, `oma.html`, `varityskuvat.html`). Tarkista ennen latausta, mikä leima on livenä (`git show origin/main:julkinen/joulu/index.html`).
- **P47:** luukkuihin ei tehdä Coden piirtämää grafiikkaa ilman Markon erillistä lupaa. Kuvat ovat Markon.
- **Kokeissa ei mutatoida oikeaa tiedostoa.** Kansio on Google Driven peilaama, joten mutaatiot tehdään hiekkakopioon (`joulukoe.py`:n `hiekka()`).
- **Commit vain nimetyillä tiedostoilla, ei `git add -A`.** Samassa repossa työskentelee useampi sessio.
- **Push on Markon.** Push julkaisee muutoksen heti pizzalove.fi:hin.
