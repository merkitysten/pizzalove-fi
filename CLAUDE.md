# pizzalove-fi – ohjeet agentille

- Päätökset: `../Verkkosivut/PAATOSLOKI.md` (Markon kansio). Lue ennen muutoksia, kirjaa päätökset sinne tarkasti.
- Claude tekee commitit valmiiksi; Marko vain puskee GitHub Desktopilla.
- **Konekäännökset (Marko 16.11.2026): kaiken pitää tapahtua automaattisesti ilman Markolta vaadittavia toimintoja.** Käännös, kielen sivu ja sääntöarkki syntyvät ja julkaistaan yhdellä ajolla (`.github/workflows/konekaannos.yml`, `tyokalut/kaanna.py`). Markon katselmointi on vapaaehtoinen, ei julkaisun ehto. Suunnitelma: `../Verkkosivut/ASIAKASKAANNOS.md`.
- **Jokainen päätön Chrome-käynnistys menee `chromeprofiilit.ajo()`:n kautta** (`tyokalut/chromeprofiilit.py`). Ilman sitä Chrome jättää joka ajosta ~11–18 Mt:n profiilin, jota mikään ei poista: 📐 4.12.2026 niitä oli **19 Gt / 1 697 kpl** ja **levy täyttyi kesken ajon** (264 Mt vapaana), jolloin komennot eivät enää käynnistyneet. Oma profiilihakemisto on mitattuna myös **~4× nopeampi** (koko sääntöarkki 21,9 s → 5,7 s). ⛔ Älä kirjoita uutta `siivoa_profiilit`-funktiota — se oli kolmessa paikassa ja puuttui kuudesta.
- Ei API-avaimia repoon (Claude API: Workload Identity Federation). Lisensoidut aineistot (VAG Rounded, Adobe Stock) eivät kuulu tähän julkiseen repoon.
