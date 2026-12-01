# Luukun 1 etsintäkuva pomppi yhdellä puhelimella — Codelta 1.12.2026

**Käyttäjän ilmoitus:** *«kalenterin ekan luukun tehtävä pompsahtelee siten,
ettei timantteja saa napattua (ellei kuvaa loitonna minimiin). Se ei tehny
sitä eilen.»* Honor, pari vuotta vanha. Kolme muuta käyttäjää: ei ongelmaa.
Saman käyttäjän työpuhelin ja tietokone: ei ongelmaa.

## Syy on koodissa, vaikka oire on yhdellä laitteella

Etsintäkehystä vierittää **kaksi eri asiaa yhtä aikaa**:

| | |
|---|---|
| selain | `.etsinta` on `overflow:auto` ja `touch-action: pan-x pan-y` — sormi vierittää sitä natiivisti |
| JS | `pointermove` kirjoitti `kehys.scrollLeft`in ja `scrollTop`in joka liikkeellä |

Molemmat kirjoittavat samaa arvoa, ja JS laskee sen **vedon alusta** — joten
kun selain on jo ehtinyt vierittää, laskelma on väärä ja kuva nykäistään
takaisin. Siitä syntyy pomppiminen.

> **Laite ei ratkaise sitä onko kilpailua, vain sen kumpi voittaa.** Siksi
> kolme laitetta neljästä näyttää toimivalta. Tietokoneella kilpailua ei ole
> lainkaan, koska hiirellä selaimella ei ole omaa raahausvieritystä.

📐 **Oire sopii syyhyn tarkasti.** Käyttäjä sanoi, että kivet saa napattua, kun
kuvan loitontaa minimiin. Pienin suurennus on 0,7, jolloin kuva mahtuu
kehykseen kokonaan: **vieritettävää ei ole, selain ei vieritä, kilpailua ei
synny.** Juuri se haara katoaa.

## Miksi vasta eilisen jälkeen

📐 Mitattu: luukun 1 teksti kasvoi tänään **1 692 → 1 930 merkkiin** (P28,
neljä lisättyä riviä). Arkki on sitä korkeampi, ja sitä herkemmin sormen veto
kuvan päällä tarttuu myös arkin omaan vieritykseen. Vika on vanhempi kuin
tämä aamu; P28 todennäköisesti tönäisi sen näkyviin juuri sillä laitteella.
⚠️ Tätä en pysty todentamaan ilman sitä puhelinta — se on paras selitys, ei
mitattu tosiasia.

## Korjaus

Yksi rivi: **JS raahaa vain hiirellä.**

```js
if (ev.pointerType && ev.pointerType !== 'mouse') return;
```

Sormella vierittäminen jää selaimen tehtäväksi, jonka se jo tekee — ja tekee
paremmin (vauhti ja reunapehmennys). Tietokoneella mikään ei muutu.

⚠️ **`ev.preventDefault()` ei olisi auttanut.** Kun `touch-action` sallii
panoroinnin, selain on jo ottanut eleen eikä `pointermove` ole peruttavissa.
Sama oppi on kalenterissa jo kerran kirjoitettu — `.jako__pala` (luukku 8)
käyttää `touch-action: none`ia juuri tästä syystä. Etsintäkuva jäi ilman sitä,
ja se oli vahinko eikä päätös.

## Vartija

`?koe=1` lähettää nyt kehykseen sekä hiiri- että kosketus-`pointerdown`in ja
vaatii, että **hiiri aloittaa raahauksen ja sormi ei**. Kolme väitettä lisää
(1 371 → 1 374), mukana *«ei mitattu kertaakaan»* -vahti.

Todistin mutaatiolla: kun korjausrivi poistetaan, koe menee punaiseksi
tekstillä *«etsintakuvan raahaus alkaa SORMELLA»*.

## Mitä käyttäjälle voi sanoa heti

Ennen kuin korjaus on verkossa, kivet saa napattua loitontamalla kuvan **−**
-napilla pienimmilleen. Korjauksen jälkeen kalenteri on **suljettava ja
avattava uudelleen** — auki ollut välilehti ajaa yhä vanhaa koodia.
