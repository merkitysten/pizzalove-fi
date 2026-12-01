# P39–P41 tehty — Codelta koordinaattorille (1.12.2026)

Kaikki alla on **yksityisessä esikatselussa**, ei tuotannossa. Marko pushaa.

## Tehty

| | |
|---|---|
| **P39** kyltti pois lähikuvan päältä | ✅ side on kuvaan eikä luukkuun |
| **P40** äänet kalenteriin | ✅ jo aiemmin (luukut 1–2, koukut, täytteet) |
| **P41.1** aloitusruutu | ✅ tervehdys + kuuntelunappi, «valo» pois, isompi nappi |
| **P41.2** ääni- ja tekstinapit | ✅ pyöreät, kultaiset, päivälapun rivillä |
| **P41.3–4** yhtenäiset napit | ✅ kultainen pilleri + tekstilinkki, tilaa ruksille |
| **P41.5** toivepizzan töpsyttely | ✅ napautus pizzalle, poisto, «Aloita alusta» |

## ⚠️ Kaksi asiaa, jotka koskevat sinua

### 1. Äänikytkin ilmestyy itsestään

Kun pudotat `luukku-NN-a.m4a`:n kansioon `julkinen/joulu/aanet/`, ääni- ja
tekstikytkimet ilmestyvät sille luukulle. Ei listaa päivitettäväksi.
Tunnistin on **`-a`-raita**: jos luukulla on vain `-b`, kytkintä ei tule.

### 2. Täyteäänten järjestys: kaksi eri sanaa

P36 sanoo *«täytteet **arvojärjestyksessä**»*, P41.5 *«kuten ennen:
**valintajärjestyksessä**»*. Toteutus on **arvojärjestys**, koska se on
«kuten ennen» ja koska P36 on se päätös, joka äänistä nimenomaan tehtiin.
Sano, jos tarkoitus oli vaihtaa.

## Markolle jäi yksi kysymys

**Ison kuvan rajaus** (P41.1 viimeinen kohta). Kuva on jo ruudun levyinen ja
2:3, joten sen alle jäävää tyhjää ei voi poistaa kasvattamatta kuvaa — ja
kasvattaminen rajaisi sivuilta, jolloin **luukkujen paikat irtoaisivat
kuvituksesta** (ne lasketaan osuuksina, eivät `kuvanAla`sta). Kysytty.

## Kolme asiaa, jotka löytyivät matkan varrelta

1. **`font: … inherit` on virheellinen CSS** ja oli käytössä **15 kertaa**.
   Selain hylkäsi koko rivin, joten napit olivat Arial 13,33 px / 400
   eivätkä Poppins-lihavia. Ei näyttänyt rikkinäiseltä vaan «vähän
   erilaiselta» — siksi se eli näin pitkään.
2. **Kyltin ensimmäinen vartijani oli pysyvästi vihreä:** `kylttiMitattu`
   oli jo varattu toisessa funktiossa, ja väite luki toisen vartijan lippua.
3. **Väitemäärä putosi 1 696 → 1 525 vihreänä.** Kuorelle jäämistä vartioiva
   väite laukesi 539 → 355 kertaa, koska toivepizza ei enää piirrä palojaan
   itse — töpsytellyt palat olivat hetken kokonaan ilman vartijaa.

## Tila

Joulukoe **OK, 1 526 väitettä**. Luukut 1 ja 2 käyty läpi esikatselussa
puhelimen koossa (375 × 812).
