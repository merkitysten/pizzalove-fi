# P86 tehty — luukun 9 sienitehtävä kahdeksi vaiheeksi · Code 9.12.2026

Lyhyesti: **uusi sienitehtävä on olemassa, mutta vain esikatselulipun takana.**
Julkinen luukku 9 on bitilleen entinen, ja se on **mitattu** eikä luvattu (§4).

Markon linkit puhelimeen:

```
https://pizzalove.fi/joulu/?sienet=1&ruudut=0     vieritettävä näkymä
https://pizzalove.fi/joulu/?sienet=1&ruudut=1     ruututila
```

⚠️ `ruudut` on mukana molemmissa tahallaan: `?ruudut=1` tarttuu laitteeseen
(localStorage), joten ilman `ruudut=0`:aa vieritettävään näkymään ei pääsisi takaisin
sen jälkeen kun ruututilan linkki on kerran avattu. `sienet` **ei** tartu (§4).

Leimat: `kalenteri.css?v=2026120902` · `tarina.js?v=2026120902` ·
`tehtavat.js?v=2026120902` · `kalenteri.js?v=2026120902`.

---

## 1 · Mitä ruudulla tapahtuu

| vaihe | ohje | lapsen teko | laskurivi |
|---|---|---|---|
| 0 | «Mitä luulet, riittävätkö sienet kaikille?» (P85) | Kyllä / Ei | — |
| 1 | «Kokki tarkistaa sienet. Napauta kuivuneet sienet pois hyllyltä.» | napauttaa 5 kuivunutta pois | `20` → `20 − 1` → … → `20 − 5 = 15` |
| 2 | «Ohjeen mukaan jokaiseen pizzaan kolme sientä.» | valitsee sienen, sitten pizzan (tai vetää) | `15 : 3 = 5` **vasta** viidennen pizzan täyttyessä |

- **Ei automaattista pizzanvaihtoa eikä «vuorossa»-korostusta.** Lapsi päättää
  järjestyksen. Neljäs sieni samalle pizzalle ei mene: kokki tiuskaisee
  «Ohjeen mukaan!», ja sieni jää hyllylle **ja valituksi** — sääntö ei saa tuntua
  rangaistukselta, vaan ohjeelta.
- **Kaksi riviä, ei sulkulauseketta** (P86 kohta 4). Rivit johdetaan tilasta joka
  kerta, ei koota tekstiä lisäämällä — kaksi kirjanpitoa samasta luvusta ajautuu
  erilleen (sama oppi kuin luukussa 6, P66).
- **Laskurivit jäävät kuittaukseen vasta kun ne ovat valmiita lauseita.**
  `sailyta` tulee riveille siinä hetkessä, kun viides kuivunut on poistettu — jos
  lapsi ohittaa tehtävän kesken vaiheen 1, kuittaukseen ei jää «20 − 2».
- **Kuittaukseen jäävät** valmiit pizzat ja molemmat laskurivit, ja lapsen oma
  vastaus: «Ne riittivät! Jokainen pizza sai kolme sientä. Vastasit kyllä.»
  ⛔ Ei oikein/väärin-arviota (P78).
- **Kuvia ei ole piirretty koodilla** (P47): kuivunut on `luukku-09-kuivunut.webp`,
  tuore `tayte-08`. Samat kuvat kuin julkisessa luukussa.

## 2 · Yksi kumottu sääntö, ja miksi

Vanha tehtävä sanoo kommentissaan: **«KUIVUNUT SIENI JÄÄ HYLLYYN.»** Perustelu oli
oikea: kuivuneet sienet olivat ainoa jälki siitä, mikä ei riittänyt, koska ruudulla ei
ollut laskua. Nyt rivi `20 − 5 = 15` kertoo sen, ja se jää näkyviin myös kuittaukseen.
**Jälki ei katoa, se vaihtoi paikkaa kuvasta tekstiin.**

Poistettu sieni **jättää paikkansa hyllyyn** (`visibility:hidden`, ei `display:none`).
Jos ruudukko valuisi uudelleen, loput sienet liikkuisivat lapsen sormen alla ja
seuraava napautus osuisi toiseen sieneen kuin siihen jota hän katsoi.

## 3 · Oma funktio, ei vanhan haara

`TEHTAVAT.sienetVaiheet` on erillinen `TEHTAVAT.sienet`istä. Syy ei ole siisteys:
tehtävien pedagogiikka on päinvastainen (kuivunut jää / kuivunut lähtee), ja yksi
funktio kahdella lipulla olisi kaksi tehtävää samassa kirjanpidossa — sellaisessa
toisen korjaus rikkoo toisen ilman että kukaan huomaa.

## 4 · Esikatselu on mitattu, ei luvattu

`esikatselu('sienet')` lukee `JOULUPAIVA.par`ista (sama olio jonka kävelijä korvaa).

⛔ **Lippu ei tartu laitteeseen**, toisin kuin `?ruudut=1`. Jos se muistettaisiin,
kerran linkkiä avannut puhelin saisi uuden tehtävän myös ilman lippua — ja «julkinen
luukku on yhä vanha» ei olisi enää totta sillä laitteella.

Vartijalla on **kaksi kattavuuslippua**, `sienetVanhaMitattu` ja `sienetVaiheetMitattu`,
ja lopussa vaaditaan se, jonka osoite lupaa:

```js
vaite(ESIKATSELU9 ? sienetVaiheetMitattu : sienetVanhaMitattu, …)
```

Ilman lippua ajettu kävely **vaatii vanhan tehtävän**. Mutaatio `if (true)` portin
tilalle on punainen juuri siitä. Ehto ei ole koodin haara vaan osoitteen lippu, joten
tämä ei ole se «hiljainen ohitus», jota päätösloki varoittaa.

## 5 · Mitattu

| mittaus | tulos |
|---|---|
| `joulukoe.py --ankkurit` | OK (158) |
| `joulukoe.py` | OK · osa 2: 7 365 / 7 821 / **7 888** (esikatselu) |
| osa 5 puhelinleveys | OK · 390 ja 360 px, **esikatselu molemmissa näkymissä** |
| `joulukoe.py --vain=P86/9 --mutaatiot` | **8/8 huomattu** |
| selaimella 360 × 640 ja 390 × 664 | vaiheet, lasku, «Ohjeen mukaan!», veto, kuittaus |

Osaan 2 tuli **kolmas kävely** (`koe=1&ruudut=1&sienet=1`) ja osaan 5 **kolme uutta
kehystä** (esikatselu 390 ja 360 px ruututilassa, 360 px vieritettävässä). Ilman niitä
uusi tehtävä olisi ollut esikatselu **ilman vartijaa** — sama kuvio kuin ruututilalla
aikanaan.

### Mutaatiot (P86/9)

1. kuivuneen poisto ei kasvata laskua
2. tuore sieni poistuu hyllyltä vaiheessa 1
3. neljäs sieni menee samalle pizzalle
4. jakolasku syntyy ennen viidettä pizzaa
5. veto alkaa vasta pidon jälkeen
6. **veto peruu jo tehdyn valinnan** (§6)
7. laskurivit eivät jää kuittaukseen
8. esikatselu vuotaa julkiseen luukkuun ilman lippua

🔴 **Kolme ensimmäistä olivat aluksi vihreitä väärästä syystä:** ne eivät laukaisseet
väitettä vaan **kaatoivat kävelyn** (`odottajatV()[0].click()` puuttuvaan pizzaan),
jolloin `#koetulos` jäi kirjoittamatta ja sarja luki «sivu kaatui — huomattiin». Vika
huomattiin, mutta **kukaan ei olisi nähnyt kumpi väite sen huomasi.** Kävelijään
lisättiin vartiot, ja nyt jokainen kahdeksasta kertoo oman lauseensa.

## 6 · Mitattu vika: veto perui valinnan

📐 **Selaimesta 9.12.2026.** Veto kutsui `valitse`a, joka on kaksisuuntainen (saman
sienen napautus peruu valinnan). Kun lapsi **valitsi sienen ja veti sitten sen saman
sienen** pizzalle, valinta purkautui, sieni jäi hyllylle ja ruudulle tuli «Valitse
ensin sieni hyllyltä.» — juuri kun hän teki täsmälleen oikein. Korjattu: veto käyttää
`aseta`a, napautus `valitse`a.

Vartija mittaa nyt **kaksi eri vetoa**: valitsemattomasta ja jo valitusta sienestä.
Pelkkä ensimmäinen ei olisi nähnyt tätä.

⚠️ Ja **valitun vedon on oltava ensin**: veto asettaa `vedettiin`-leiman, ja napautus
on sen jälkeen 400 ms kuuroa (suoja vedon jälkeistä haamunapautusta vastaan). Toisin
päin kävelijä ei saisi sientä valituksi ja väite kertoisi väärästä viasta.

## 7 · Toinen mitattu vika: veto ruututilassa

📐 Pizza oli kohdassa `x = 491` kun ruutu on 390 px leveä: ruututilassa tehtävä on
radalla sivussa, jos lapsi (tai kävelijä) katsoo toista ruutua. `elementFromPoint`
palautti `null`, eikä veto osunut mihinkään — **ja se olisi näyttänyt vedon vialta
eikä mittauksen vialta.** Sama vikaluokka kuin luukun 6 pudotuksessa 8.12.

Kävelijä siirtää nyt sen ruudun näkyviin, jossa hylly on, ja näkyvyysväite katsoo
**molempia akseleita keskipisteestä** — pystysuora väite ei olisi nähnyt tätä.

## 8 · Äänet

Uusi tehtävä **ei soita** `tehtava-09-2`:ta (P86 kohta 6): sen sisältö («Napauta
sientä, niin se menee odottavalle pizzalle») ei enää pidä paikkaansa. Vaiheiden nimet
ovat `tehtava-09-vaihe1` ja `tehtava-09-vaihe2`, ja ne on kirjattu tiedostoon
`julkinen/joulu/aanet/00_Aanitettavat_korjaukset.md`. Siihen asti vaiheet ovat
hiljaisia (P36). Alun ennuste `tehtava-09-1` säilyy ennallaan.

## 9 · Mikä jäi auki

- ~~**Lippua ei poisteta tässä.**~~ **Tehty 9.12.2026** (Marko: «Ota esikatselulippu
  pois, sienitehtävä kaikille»). Uusi tehtävä on luukku 9, vanha runko ja koko lippu on
  poistettu, samoin osan 2 kolmas kävely ja osan 5 kaksi kehystä. Kaksi väitettä
  siirrettiin poistetusta haarasta uuteen — ilman siirtoa yksi mutaatio olisi muuttunut
  vihreäksi. Koko työ: `65_P86_lippu_pois_Codelta.md`.
- **Aito sormi puuttuu.** Veto on mitattu `pointerType: 'touch'`
  -tapahtumilla päättömässä selaimessa ja asettelu oikeilla leveyksillä, mutta oikeaa
  kosketusnäyttöä ei ole ollut käytössä. Tämä on juuri se, mitä Marko testaa.
- **`tyokalut/kosketus.txt` on vanhentunut** (28 käsittelijää, perusluettelon rivinumerot
  eivät osu enää yhteenkään). Tämä on ennestään, ei P86:n aiheuttama — `kosketuskoe.py`
  on silti vihreä. Luettelo kannattaa päivittää omana työnään (`--tallenna`).
- **Ohjeteksti «Anna sienet pizzoille.»** (`tehtavat.json`, luukku 9 `ohje`) on edelleen
  vanhasta tehtävästä ja näkyy kortin otsikkorivinä molemmissa vaiheissa. Jätettiin
  ennalleen, koska P86 ei sitä mainitse ja se on julkisen luukun kanssa yhteinen.

---

## 10 · Markon puhelintesti 9.12.2026 klo 9.13–9.14 ja sen korjaus

Marko testasi molemmat linkit puhelimella. Tehtävä itsessään toimi — *«Sienitehtävä
itsessään toimi nyt paremmin, jopa ihan hyvin»* — mutta yksi vika löytyi:

> «Tulosruutu meni liian nopeasti sen jälkeen kun oli sienet laitettu pizzojen päälle
> (molemmissa versioissa).»

**Syy oli `setTimeout(valmis, 1600)` `pizzalle()`:n lopussa.** Lapsen oma lasku
`15 : 3 = 5` syntyy ruudulle juuri sillä sekunnilla, jona vuoro tiivistyy
kuittaukseksi. Teon tulos ehti näkyä vilaukselta — eli täsmälleen se vika, jonka
**P57 kohta 2** on jo kerran ratkaissut holvissa: *«lopputulos jää, kunnes lapsi itse
jatkaa»*, ja saman päätöksen lopussa lukee *«Tarkista sama kaikista tehtävistä, joissa
lopputulos näytetään ja sitten jatketaan ajastimella»*. Tämä tehtävä oli uusi eikä siis
ollut tuossa tarkistuksessa mukana.

Korjaus on sama kuin holvissa ja säkeissä: **ajastin pois, «Jatka»-nappi lopputuloksen
alle.** P86 kohta 5 («loppu ennallaan») ei ole ristiriidassa: se koskee kuittauksen
sanoja, ei sitä kuka päättää milloin jatketaan.

### Miksi väite ei kelvannut sellaisenaan

Ensimmäinen versio vartijan väitteestä napautti napin samalla hetkellä kun se tarkisti
sen olemassaolon. **Se ei olisi voinut epäonnistua:** jos ajastin palaisi, nappi olisi
olemassa juuri sillä sekunnilla ja katoaisi vasta 1,6 s myöhemmin. Mutaatio olisi mennyt
läpi vihreänä. Kävelijän askelväli on 260 ms, joten pelkkä «palaa seuraavassa askelessa»
ei riitä sekään.

Nyt kävely odottaa **2 200 ms** ja tarkistaa vasta sitten, että nappi ja rivi
`15 : 3 = 5` ovat yhä ruudulla. Ja koska palannut ajastin veisi koko `.hylly--vaiheet`
-haaran DOMista ennen kuin kävelijä palaa — jolloin yksikään haaran sisäinen väite ei
ehtisi puhua — kysymys kysytään myös **kävelyn lopussa kattavuuslippuna**: tuliko
luukun 9 «Jatka»-nappia koskaan painettua? Mutaatio `P57/9` palauttaa tasan sen
ajastimen joka tässä oli, ja se huomataan.

Samalla lisättiin väite siitä, että **lopputulos mahtuu yhteen näkymään**: laskun
yläreunasta napin alareunaan mitattu korkeus on enintään ruudun korkeus. Nappi ei auta,
jos lapsen oma lasku on sillä hetkellä ruudun yläpuolella. Väite on vihreä kaikissa
osan 5 puhelinkehyksissä.

**Mitattu:** ankkurit OK (160) · joulukoe OK · mutaatiot 13/13 luukussa 9
(`--vain='/9:'`), uusi `P57/9` mukana.

### Ruututilasta

Marko: *«Näissä ruutuversioissa ei ole kuvia vaan pelkät pop-upit. Pitäydytään
toistaiseksi siinä vieritettävässä versiossa.»* Tätä **ei korjattu tässä** — se koskee
ruututilaa (P60) yleisesti eikä luukun 9 sienitehtävää, ja Marko rajasi testin
vieritettävään näkymään. Jää omaksi työkseen.
