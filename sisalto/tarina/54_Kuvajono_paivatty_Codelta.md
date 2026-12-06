# Punainen joka on aina punainen ei ole hälytys — P47:n kuvajono on nyt päivätty

Code 6.12.2026. **Ei P-kohta** (P-listalla ei ole avointa Code-kohtaa; tarkistin myös
koordinaattorin oman kopion kalenterikansiosta: sekin päättyy P69:ään).

## 1 · Ongelma: `joulukoe` ei voinut olla vihreä

`joulukoe` Osa 1 oli **punainen joka ajolla** kahdeksasta puuttuvasta kuvasta (luukut
14 ×4, 16, 18 ×2, 19). Ne ovat P47:n tilausjono, eli koordinaattorin tilaamia — Code ei
voi tehdä niille mitään, eikä niiden pitäisi estää kokeen vihreää valoa.

Siitä seurasi, että kysymykseen *«menikö koe läpi»* ei voinut vastata valon väristä.
Ja silloin seuraava **aito** datavirhe tulee samaan punaiseen lohkoon, jonka lukija on
oppinut ohittamaan. Sama kuvio kuin vanhentuneessa `SALLITUT_AUKI`-merkinnässä
norsu-sitellä: hälytys, joka on aina päällä, lakkaa olemasta hälytys.

## 2 · Ratkaisu ei ole vaimennin vaan **päivämäärä**

`tyokalut/kuvajono.txt` on perusluettelo, ja tuomio on nelijakoinen:

| tilanne | tulos |
|---|---|
| puuttuu, on jonossa, **luukku ei ole vielä auennut** | 🟡 odottaa (ei virhe) |
| puuttuu, **ei ole jonossa** | 🔴 uusi puute |
| puuttuu, **ja luukku on jo auki** | 🔴 myöhässä |
| on jonossa, mutta **kuva on olemassa** | 🔴 jono vanhentunut |

Jono saa siis odottaa, muttei **luukun oman päivän yli**: 14.12. aamuna koe on punainen,
jos luukun 14 kuvat yhä puuttuvat. Punainen ei katoa — se siirtyy siihen päivään, jossa
se tarkoittaa jotain.

Neljäs rivi on se joka tekee tästä tarkistimen eikä vaimentimen: **jonorivi, jonka kuva
on jo tehty, on virhe** — muuten merkintä jäisi pysyvästi vaimentamaan juuri sitä kohtaa,
joka on kerran ollut rikki.

## 3 · Todistettu, ei luettu: kuusi väitettä

⚠️ Tämä muutos tekee punaisesta keltaisen, eli se on **tasan se muutos, jonka väärin
tehtynä kukaan ei huomaa**: koe menisi läpi vaikka jokainen haara olisi rikki.
Mutaatiosarja ei ulotu tänne (se mutatoi sivun tiedostoja hiekkalaatikossa, ei
`tyokalut/`ia), joten tuomiolla on oma itsetesti, joka **ajetaan Osa 1:n sisällä** —
tarkistin jota ei ajeta ei ole tarkistin.

```
✓ odottava jono ei ole virhe
✓ tuntematon puute on uusi
✓ auennut luukku ilman kuvaa on punainen
✓ vanhentunut jonorivi on punainen
✓ tyhjä perusluettelo tekee kaikista uusia
✓ puuttuva perusluettelo sanotaan ääneen
```

ⓘ **Itsetesti korjasi oman odotukseni.** Kirjoitin viidenneksi tapaukseksi *«puuttuva
perusluettelo»* ja odotin siitä «vanhentunut»-virhettä, mutta annoin sille **tyhjän**
luettelon. Tyhjä luettelo ei vanhene — se vain ei tunne mitään, joten oikea vastaus on
«UUSI». Tapaukset ovat nyt erikseen: tyhjä luettelo ja puuttuva tiedosto ovat eri asia.

## 4 · Tila

| | |
|---|---|
| `joulukoe` | **OK** — Osa 1 OK · Osa 2 OK (7198 väitettä, ruututilassa 7144) · Osa 3 OK · Osa 4 OK |
| 🟡 | P47:n kuvatilausjono: 8 kuvaa odottaa (luukut 14, 16, 18, 19) |
| mutaatiot | OK (102), ajettu edellisessä commitissa; tämä muutos ei koske sivun koodia |

⛔ **Ja kielto on kirjoitettu tiedostoon itseensä:** `kuvajono.txt`:hin ei lisätä rivejä
päästäkseen eteenpäin. Jokainen rivi on tilaus, jolla on päivämäärä — ja se päivämäärä
on luukun oma päivä.
