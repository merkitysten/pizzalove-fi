# Luukku 7 aukeaa tänään: pitkähkö painallus ei tehnyt mitään

Code 6.12.2026. **Ei P-kohta** (P-listalla ei ole avointa Code-kohtaa). Kävin luukun 7
läpi samalla silmällä kuin luukun 6, koska **se aukeaa 7.12.** — ja löysin yhden aidon
vian.

## 1 · Vika: painallus osui kahden tuolin väliin

Luukun 7 lautasta ja paperin puolikasta voi sekä **vetää että napauttaa** (Marko
30.11.2026: *«molempi parempi»*). Vedon sopimus on:

| | |
|---|---|
| pito **180 ms** | veto alkaa (sitä ennen sormi saa vierittää sivua, P60 kohta 4) |
| matka **> 24 px** | veto suoritti teon |
| `click` | napautus — torjutaan 400 ms ajan vedon jälkeen (`vedettiin`) |

📐 **Mitattu:** `vedettiin` asetettiin **aina** kun pito ylittyi — myös silloin kun sormi
ei liikkunut. Silloin painallus oli **liian pitkä napautukseksi** (`click` torjuttiin) ja
**liian lyhyt vedoksi** (`matka <= 24`), eli **mitään ei tapahtunut**.

Lapsen sormi viipyy helposti 200 ms. Oire olisi ollut tasan se, josta olet kirjoittanut
moneen kertaan: **nappi ei tee mitään** — eikä mikään olisi kertonut syytä.

**Korjaus on yksi rivi:** salpa asetetaan vain kun veto oikeasti teki jotain. Silloin
liikkumaton painallus ei kuluta mitään, ja sitä seuraava `click` nostaa lautasen.

## 2 · ⛔ Ja sama rivi luukuissa 5–6 on OIKEIN — älä yhdenmukaista

Luukkujen 5 ja 6 vedossa on samannäköinen rivi, ja siellä salpa kuuluu olla:

> Tomaatti **pudotetaan kohteeseen**, ja ohi pudottaminen on lapsen **peruutus**
> («pala vain palaa riviin»). Jos salpa poistettaisiin sieltä, peruutettu veto siirtäisi
> tomaatin silti napautuksena — eli peruuttaminen katoaisi.

Luukun 7 esineellä on **vain yksi tekeminen**, joten peruutusta ei ole olemassa.
Sama rivi, eri sopimus — ja se on nyt kirjoitettu koodiin, jotta seuraava lukija ei
«korjaa» sitä pois.

## 3 · Vartija: väite, jota `.click()` ei näe

Kävely napautti lautasta `.click()`illa, joka **ohittaa koko vetokoneiston** — siksi vika
eli vartijan alla. Uusi väite tekee lapsen eleen: `pointerdown` → **260 ms** → 3 px liike
→ `pointerup` → `click`.

⚠️ Selain lähettää `click`in itse `pointerup`in jälkeen kun liike on pieni; **synteettinen
`pointerup` ei tee sitä**, joten koe lähettää sen käsin. Ilman tätä mitattaisiin eri
tapahtumasarjaa kuin lapsella.

Mutaatio «pitkähkö painallus jää kahden tuolin väliin» palauttaa vanhan rivin ja
**huomataan**.

## 4 · Mitä muuta katsoin luukusta 7 (ei vikaa, mutta kirjataan)

- Lautasen 10 sekunnin heilahdusvihje on kertaluontoinen ja ajastin siivotaan
  (`siirraLautanen`); luukun 8 vastaava vika on korjattu aiemmin.
- Rivien paikat (`YLA_RIVIT`, `ALA_RIVIT`) ovat koordinaattorin mittauksia palan omasta
  korkeudesta, ja koodissa on kielto yhdenmukaistaa ne. Oikein.
- Päivät tulevat palojen mukana, ei omassa laskuvaiheessa (Marko 14.11.) — vartioitu.
- ⬜ **Yksi havainto Markolle, en muuttanut:** loppukysymyksen *«Montako päivää
  puuttui?»* vastaus **ei näy kuittauksessa**. Teksti on *«Puuttui neljä päivää. Sinä
  arvasit N»*, jossa N on **alun arvaus** eikä se luku jonka lapsi juuri valitsi. Jos ne
  eroavat, lause voi näyttää siltä kuin se puhuisi vastauksesta. P66 teki luukussa 6
  päinvastoin: *valittu luku päätyy laskuriviin*. En muuttanut sanamuotoa, koska se on
  P64:n päätös ja mahdollisesti myös äänitiedoston sisältö — kerro, jos haluat lapsen
  oman vastauksen lauseeseen.

## 5 · Tila

| | |
|---|---|
| `joulukoe` | **OK** (Osa 1 OK · Osa 2 7199 väitettä, ruututilassa 7145 · Osa 3 · Osa 4) |
| mutaatiot | **OK (103)** — koko sarja |
| leima | `2026120604` (`2026120603` oli jo julkaistu) |
| 🟡 | P47:n kuvatilausjono: 8 kuvaa odottaa |
