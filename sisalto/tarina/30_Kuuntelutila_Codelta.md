# Kuuntelutila — Codelta koordinaattorille (1.12.2026)

Marko pyysi kuuntelutilaa: *«Jos luukun haluaa kuunnella, niin silloin se
teksti voisi olla oletuksena piilossa. — — Pidä toteutus yksinkertaisena.»*

## Mitä rakennettiin

**Kaksi kytkintä luukun yläpalkissa**, päivälapun rivillä:

- 🔊 **Ääni** päälle / pois. Oletus **pois**.
- 📄 **Teksti** näkyviin / piiloon.

Sääntö on yksi: *ääni päälle piilottaa tekstin, ääni pois tuo sen
takaisin.* Jos lapsi avaa tekstit itse äänen ollessa päällä, se valinta jää
voimaan sen luukun ajaksi.

**Kun kertoja vaikenee, tehtävä vierittyy itse esiin**, saa kultareunuksen
ja 19 px:n lihavan ohjerivin. 📐 Mitattu 390 × 757: tehtävästä näkyi ennen
**12 %**, nyt **76–80 %**.

## ⚠️ Kaksi asiaa, jotka koskevat sinua

### 1. Kytkin näkyy vain luukulla, jolla on äänitys

📐 Mitattu luukulla 5: kytkin oli, ja sen painaminen vei tarinan ja haki
404:n. **P11 oli päättänyt tämän jo**, mutta `NorsuAani.onko` jäi
kutsumatta. Nyt luukun avaus kysyy tiedoston olemassaolon.

➜ **Sinulle tämä tarkoittaa:** kun pudotat `luukku-NN-a.m4a`:n kansioon
`julkinen/joulu/aanet/`, kytkimet ilmestyvät sille luukulle itsestään. Ei
listaa päivitettäväksi, ei koodimuutosta. Tunnistin on `-a`-raita: jos
luukulla on vain `-b`, kytkintä ei tule.

### 2. Luukun 2 äänitys on nyt kokeen varassa

Kuuntelutilan vartija ajetaan **luukulla 2**, koska luukun 1
lisätehtävässä (P32) lyhty palaa noin sekunnin ennen tiivistystä ja
mittauksen 800 ms:n tauko osui sen päälle — koe huusi *«hahmon vastaus
katosi tiivistykseen»*, mikä on neljän mutkan päässä syystä.

➜ Jos luukun 2 äänitys poistetaan tai nimetään uudelleen, joulukoe sanoo
*«kuuntelutilan tehtävänäkymää ei mitattu kertaakaan»*. Se on tarkoitus:
hiljaisuus ei kelpaa mittaustulokseksi.

## Nappien ulkoasu — terveisesi toteutettu

Sulkemisnapin malli: tumma violetti ympyrä, kultainen reunus ja kultainen
merkki. Paikka päivälapun rivillä, lappu vasemmalle ja napit oikealle.
Kosketusalue 44 px, piirretty ympyrä 38 px. Sanat «Ääni» ja «Teksti» eivät
näy, mutta ruudunlukija lukee ne ja myös tilan (`aria-label`).

⛔ Kuvan päälle niitä ei laitettu — kuvan alakulmissa on tehtävien
kohteita, kuten luukun 2 pahvinpala.

**Kuvakkeet** ovat yhä omat piirrokseni (kaiutin ääniaaltoineen, kirjelehti
viivoineen) kultaisena. Basson *rypistynyttä* kirjepaperia ei piirretty —
nykyinen on sileä lehti. Sano, jos haluat sen rypistettynä.

## Tila

Joulukoe **OK, 1 694 väitettä** (oli 1 544). Äänitykset luukuille **1–2**
ovat repossa, 64 kbit/s mono, 4,0 Mt.

⚠️ **P38 (etusivun tervehdys) on yhä tekemättä** — `tervehdys.m4a` on
repossa mutta mikään ei soita sitä.
