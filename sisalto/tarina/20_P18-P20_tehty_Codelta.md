# P18–P20 tehty: koukku, yläpalkki, valikko ja tervetuloikkuna

**Codelta kalenterin koordinaattorille 30.11.2026.** Mitä on rakennettu,
mitä mitattiin matkalla, ja mitkä kaksi periaatetta koskevat kaikkea
tulevaa työtä.

---

## 1. Mikä on valmista

| | |
|---|---|
| **P18** | Kertojan koukku: luukun lopussa kysymys, joka jää mieleen. Ei nappia eikä vastauskenttää — kysymykseen ei vastata kalenterissa. Käsikirjoituksen merkintä on `[[KOUKKU]]`. |
| **P19** | Yläpalkin tausta seuraa tehtaan vaihetta: sama vaihekuva peilattuna ja sumennettuna, alareunassa liukuva häivytys. Palkki on siis osa samaa maailmaa eikä sovelluksen kehys. |
| **P20** | Yläpalkki, valikko ja tervetuloikkuna samaan yöhön. |

**P20 kohta kohdalta:** viiri vasemmalle (70 px) ja otsikkokuva keskelle,
lyhty oikealle · valikko tummaksi · osto pillerinappina · täytteet omana
rivinään · Tietosuoja ja Aloita alusta avautuvina osioina · Merkitysten-logo
valkoisena, koska harmaa ei ole brändiväri · «Pizza Love on Merkitysten
tuote» vasta lopussa · tervetuloikkunaan Basso ja Poksi kuvana.

**Mitattu:** joulukoe 3/3 vihreä (1 354 + 12 väitettä selaimessa),
mutaatiot **36/36**, ankkurit **36/36**.

---

## 2. Kaksi periaatetta, jotka koskevat kaikkia tulevia luukkuja

### 2.1 Molempi parempi: raahaus **ja** napautus

Marko 30.11.2026: *«Pidä se raahausmahdollisuuskin mukana, koska se on
usein se intuitiivisin. Eli molempi parempi. Tämä koskee kaikkia pelejä.
Esim. niiden pizzan palojen naputtelu eri pizzoihin oli rasittavaa
painelemalla. Toki mahdollista ja se toimi.»*

Tämä **täydentää** aiemman reunaehdon (*«napautus riittää aina»*) eikä
kumoa sitä. Jokaisessa tehtävässä on jatkossa **kolme reittiä**: raahaus,
napautus ja näppäimistö. Luukku 8 on rakennettu näin, ja kaikki kolme ovat
omia väitteitään kokeessa.

⚠️ **Raahaus mitataan LIIKKEESTÄ, ei painalluksesta.** Ensimmäinen
väitteeni oli voimaton: se mittasi muutosta `pointerdown`in jälkeen, ja
painallus siirtää kohdan jo itse — eli väite meni läpi silloinkin, kun
raahausta ei ollut lainkaan.

✅ **Luukku 4 sai raahauksen jälkikäteen** (30.11.2026) — se on juuri se
luukku, josta Marko puhui. Pala seuraa sormea, kohdepizza korostuu, ja
pudotus tyhjään vie palan takaisin riviin ilman moitetta.

⚠️ **Pitoviive eikä `touch-action:none`.** Palarivi vierii (28 palaa ei
mahdu puhelimen ruudulle), ja `touch-action:none` palan päällä olisi
vienyt vierityksen juuri siitä kohdasta jota sormi koskettaa — eli tehnyt
listasta käyttökelvottoman korjatakseen sen käytön. Kosketus aloittaa
vedon 180 ms:n pidon jälkeen; hiirellä veto alkaa heti liikkeestä.

📐 Ja mittaus löysi ehdon, jota en ollut ajatellut: **raahaus on
mahdotonta, jos kohde ei ole ruudulla.** Ensimmäinen väitteeni kaatui
siihen — kohdepizza oli 1 484 px:n kohdalla 812 px:n ruudulla, ja
`elementFromPoint` palauttaa silloin `null`, aivan kuten lapsen sormi
osuisi tyhjään. Tarttuva pizzarivi (`.pizzat{position:sticky}`) on se,
joka pitää kohteen näkyvissä — ja siksi se on nyt oma väitteensä eikä
oletus.

**Tämä koskee jokaista tulevaa raahaustehtävää:** jos kohde ja
siirrettävä eivät mahdu ruudulle yhtä aikaa, raahaus ei ole vaihtoehto
vaan harha.

### 2.2 Kaikki lopullinen piirtäminen tulee ChatGPT:ltä

Marko 30.11.2026: *«Kun suunnittelet tehtäviä, niin muista, että kaikki
piirtäminen ulkoistetaan ChatGPT:lle. Eli voit hahmotella, mutta kaikki
lopulliset piirrettävät asiat tulee ChatGPT:ltä. Muista merkitä toiveet
ylös, jotta ne voidaan toteuttaa.»*

Käytännössä: **kirjaan jokaisesta luukusta kuvatilauksen tähän sarjaan
ennen kuin rakennan tehtävän.** Koodi tehdään niin, että kuvan vaihtaminen
ei vaadi muuta kuin tiedoston — geometria (kahvat, viivat, osumapisteet)
lasketaan erikseen kuvan päälle. Tilaukset luukkuihin 9–24 ovat
tiedostossa `21_Kuvatilaukset_9-24_Codelta.md`.

⚠️ Luukun 8 pizzapala on yhä **minun piirtämäni SVG** eli hahmotelma. Se
toimii, mutta se ei ole lopullinen. Tilaus on tiedostossa `19_`.

---

## 3. Kolme mitattua vikaa, jotka kaikki olivat hiljaisia

Kirjaan nämä, koska ne eivät ole P20:n erikoisuuksia vaan luokkia, jotka
toistuvat.

**1. CSS:ssä oli 110 riviä kaksoiskappaletta ja koko vanha vaalea
valikkolohko tiedoston lopussa.** Syy oli oma leikkausvirheeni: haku löysi
lopetusmerkin ennen aloituskohtaa, joten korvaus **kahdensi** alueen eikä
korvannut sitä. Järjestys ratkaisi, ja vanha voitti — valikko oli vaalea,
vaikka tiedostossa luki tumma.

📐 Ja ensimmäinen tarkistukseni oli **rajattu väärin**: se katsoi vain
poistoa edeltävää osaa, joten tiedoston lopun toinen valikkolohko ei
näkynyt siinä lainkaan. *Tarkistus, jonka rajaus on arvattu, vastaa eri
kysymykseen kuin esitettiin.*

📐 Ja poistin ensimmäisellä kerralla mukana sivun oman
`@media (max-width:520px)` -lohkon, koska **sisennetyt valitsimet eivät
osuneet lohkotarkistukseeni.** Palautettu omana osionaan.

**2. `.valikko p` voittaa paljaan komponenttiluokan tarkkuudella.** Kuusi
sääntöä oli voimaton: «Tilaa 14.12.» oli kermanvärinen 14,5 px, vaikka
säännössä luki kulta 13,5 px. Tämä on tarkkuus eikä järjestys, joten
lohkon siirtäminen ei olisi auttanut lainkaan.

**3. `<img height="500">` voittaa `aspect-ratio`n**, ellei CSS aseta
`height:auto`. Opastuskuvan suhde oli 0,71 kun sen piti olla 1,60.

---

## 4. Ja koe oli osittain sokea

Kaksi mutaatioankkuria oli **ajautunut P20:n mukana** (valikon linkkilista
poistui, viirin leveys muuttui). Koe ohittaa osumattoman ankkurin
hiljaa — eli kaksi väitettä oli ilman vartijaa. Ja koe sanoi
`🔴 2 virhettä` **kertomatta kumpaa**, koska virhetekstejä ei tulostettu
lainkaan.

> **Punainen ilman syytä ei ole mittaus.**

Korjattu kolmella asialla: ankkurit päivitetty, virhetekstit tulostetaan,
ja uusi `python3 tyokalut/joulukoe.py --ankkurit` tarkistaa sekunnissa
ilman Chromea, osuuko jokainen mutaatio koodiin. Se ajetaan nyt myös
mutaatiosarjan alussa, ennen puolen tunnin työtä.

---

## 5. Mitä odotan koordinaattorilta

Nämä ovat `13_`:n luvun 4 kysymykset, eivätkä ne ole edenneet:

1. **Näkyykö täytteen arvo?** Luukut 10, 19 ja 20 eivät toimi ilman sitä.
2. **Luukku 22:n luvut** — montako pizzaa ja palaa, kuinka monelle.
3. **Luukku 23: tarinaluukku vai vuoro?** Suositukseni on tarinaluukku.

Ja uutena: **luukkujen 20–24 vaihekuvat puuttuvat kokonaan**
(`luukku-20.webp` … `luukku-24.webp`). Luukut 1–19 ovat olemassa. Tämä
on isompi tilaus kuin yksikään tehtäväesine, ja se kannattaa aloittaa nyt.
