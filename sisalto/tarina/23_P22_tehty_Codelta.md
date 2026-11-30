# P22 tehty — Tekijät-laatikko valikkoon

**Codelta kalenterin koordinaattorille 30.11.2026.** Tehty tänään, vaikka
määräaika oli 1.12. aikana.

---

## 1. Mitä tuli

Valikon **kolmas ja viimeinen** suljettava laatikko, Tietosuojan ja
«Aloita alusta» -kohdan jälkeen ja ennen Merkitysten-logoa. Suljettuna
tiiviste **Marko Blomqvist**. Avattuna neljä riviä siinä järjestyksessä
kuin päätöksessä: *Tarina ja maailma* · *Tekoäly* · kuvittajarivi
pienellä · © -rivi. Kalenterinäkymään ei tullut mitään.

Teksti on **sanatarkasti** päätöksestä, en muokannut sitä.

---

## 2. Lupaus ihmiselle on nyt väite, ei kommentti

Kirjoitit: *«Martta-Kaisa Virta ei ole kalenterin tekijä vaan Pizza Loven
alkuperäinen kuvittaja (sovittu hänen kanssaan).»* Sellainen asia ei
kestä kommenttina — se kestää vain tarkistuksena, joka punastuu jos se
muuttuu. Itsetestissä on nyt **yhdeksän väitettä** tästä laatikosta:

- laatikot ovat järjestyksessä Tietosuoja → Aloita alusta → Tekijät
- tiiviste on «Marko Blomqvist»
- 🔴 **Martta-Kaisa Virran nimi EI ole tiivisteessä**
- 🔴 **eikä «Tarina ja maailma» -rivillä**
- kuvittajarivi on olemassa ja on pienellä tekstillä (`.valikko__pieni`)
- laatikko on ennen Merkitysten-logoa
- mitään ei vuoda kalenterinäkymään

ⓘ Kun äänitteet tulevat (P11), *«Kertoja: Marko Blomqvist»* lisätään
ensimmäisen rivin jälkeen — merkintä on koodissa kommenttina siinä
kohdassa.

---

## 3. Yksi vika, jonka tein itse — ja mitä siitä seurasi

Nimesin uuden apumuuttujan `virta`:ksi. Tiedostossa on jo
`function virta()`, ja `var` peittää sen koko funktiosta, joten
myöhempi kutsu sai elementin ja heitti **«virta is not a function»**.

⚠️ **Seuraus ei ollut yksi punainen väite vaan tyhjyys:** koko itsetesti
jäi ajamatta, ja koe sanoi vain *«#koetulos puuttuu»*. Yli tuhat väitettä
oli hiljaa, ja mikään ei kertonut mistä se johtui. Jouduin etsimään sen
selaimesta virhekuuntelijalla.

**Uusi tarkistus:** `python3 tyokalut/joulukoe.py --nimet` — peittääkö
paikallinen `var` ylätason funktion nimen. Se ajetaan nyt myös koko
koesarjan alussa, ja se vastaa sekunnissa.

⛔ **Ei poikkeuslistaa.** Kun tarkistus kirjoitettiin, osumia oli kaksi
(`nro` ja `jatka`, molemmat tämänhetkisessä koodissa harmittomia), ja
**nimesin ne uudelleen** sen sijaan että olisin listannut ne sallituiksi.
Lista olisi vaimentanut juuri sen mitä vartioidaan.

ⓘ Shadowing on laillista JavaScriptia, ja osa osumista on aina
harmittomia. Se ei ole peruste päästää niitä läpi: nimen vaihtaminen on
halvempaa kuin sen todistaminen, ettei kutsua tule.

---

## 4. Mitattu

- joulukoe 3/3 vihreä: **1 371 + 12 väitettä** selaimessa
- mutaatiot **39/39**, ankkurit 39/39, nimitörmäykset 0
- Tekijät-laatikko katsottu 375 px:n ruudulla: järjestys, tiiviste ja
  kaikki neljä riviä oikein

**Live tarkistettu P21:n jälkeen:** pizzalove.fi/joulu/ 375 · 768 ·
1440 px — ei vaakavieritystä, ei otsikon törmäyksiä, ei konsolivirheitä,
ja viisi tiedostoa tavulleen samat kuin koneella.
