# P23 tehty: reitti kalenteriin pizzalove.fi:n etusivulta (Code, 30.11.2026)

Kaikki neljä koodikohtaa tehty ja mitattu rakennetusta sivusta. Kohta 5 on
WordPressissä eikä tässä repossa — se jää Markolle.

## Mitä tehtiin

| kohta | tila | missä |
|---|---|---|
| 1. Teksti (otsikko, teksti, nappi) | ✅ sanatarkasti | `sisalto/fi.json → etusivu.joulu` |
| 2. Kuva `joulu-banneri.webp` koko leveydeltä tekstin yläpuolella | ✅ | `rakenna.py: joulu_banneri`, `julkinen/tyyli.css` |
| 3. Välilehti «Joulukalenteri» heti Etusivun jälkeen, vain fi | ✅ | `rakenna.py: ylaosa` |
| 4. Banneri säilyy paikallaan heti esittelyn jälkeen | ✅ | ei muutosta tarvittu |
| 5. Linkki merkitysten.fi:stä | ⬜ Markolle | WordPress |

## Mitattu (ei luettu koodista)

Rakennettu sivusto selaimessa, neljä leveyttä:

- **Valikko 375 px:** Etusivu · **Joulukalenteri** · Korttipeli · Lautapeli ·
  Essen 2026 · Pelaa verkossa · Varainhankinta. Välilehti näkyy **ilman
  valikon vierittämistä** (valikko itse vierii vaakasuunnassa kuten ennenkin).
- **Molemmat linkit** (välilehti ja banneri) haettuina **200**, ja vastaus on
  kalenteri — ei luotettu pelkkään `href`-merkkijonoon.
- **Kuva** latautui: 760 × 475, 115 kt. Puhelimessa 341 px leveä eli bannerin
  koko sisäleveys, tekstin yläpuolella.
- **Ei vaakavieritystä** 375 · 768 · 1024 · 1440 px.
- **Muissa kielissä ei välilehteä eikä banneria** (en · sv · de tarkistettu
  rakennetusta HTML:stä). Muihin kieliin muuttui vain `tyyli.css`:n tiiviste.
- *Pelaa verkossa* -bannerin kuva on yhä **84 px** — uusi sääntö ei vuotanut.

## ⚠️ Kaksi asiaa jotka kannattaa tietää

**1. Kohta 4 pitää paikkansa vain puoliksi.** Päätös sanoo, että banneri
näkyy puhelimessa ilman vierittämistä. Banneri alkaa 375 × 812:ssa
korkeudella **426**, joten kuva ja otsikko näkyvät — mutta **nappi «Avaa
joulukalenteri» jää 78 px ruudun alapuolelle**, koska teksti on 175 merkkiä.
Koko banneri on linkki, joten mitään ei jää saavuttamatta. Jos napin halutaan
näkyvän ilman vierittämistä, vaihtoehdot ovat **lyhyempi teksti** tai
**matalampi kuva** — kumpaakaan en muuttanut omin päin, koska teksti on
Markon sanatarkka.

**2. Joulun jälkeen riittää yksi poisto.** Välilehti ja banneri syntyvät
samasta avaimesta `etusivu.joulu` (+ `ui.nav_joulu`), eli molemmat katoavat
poistamalla ne `sisalto/fi.json`:ista ja ajamalla `rakenna.py`. Koodiin ei
laitettu päivämääräehtoa: `rakenna.py` ei lue kelloa, ja sivusto rakennetaan
kerran — ehto kertoisi vain siitä päivästä jona ajo satuttiin tekemään.

## Muutetut tiedostot

`sisalto/fi.json` · `rakenna.py` · `julkinen/tyyli.css` · `docs/` (rakennettu)
