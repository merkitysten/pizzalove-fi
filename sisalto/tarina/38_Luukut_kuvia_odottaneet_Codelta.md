# Luukut, jotka odottivat kuvia — 9, 11, 12, 15, 16, 18, 19, 21, 23 ja 14 (Code 2.12.2026)

Kun `36_Luukut_13_17_20_24_Codelta.md` oli valmis, jäljellä olivat ne luukut,
joiden tehtävä tarvitsee kuvan. Ne on nyt kaikki rakennettu. **Jokainen toimii
ilman kuvaansa**, koska muuten tilauksen odottaminen olisi pysäyttänyt työn —
ja koska kuvan puuttuminen ei saa näyttää rikkinäiseltä koneistolta.

Rakentamatta on enää **luukku 22**, ja se odottaa Markon päätöstä luvuista.

| luukku | tehtävä | uutta koodia |
|---|---|---|
| 9 | riittävätkö sienet | `TEHTAVAT.sienet` |
| 11 | pizzavaaka tasapainoon | `TEHTAVAT.vaaka` |
| 12 | avaa lämpöventtiilejä | `TEHTAVAT.avaa` |
| 14 | neljä valokuvaa: järjestä ja löydä | `TEHTAVAT.valokuvat` |
| 15 | palat ystäville | `TEHTAVAT.lautaset` |
| 16 | revennyt resepti | `TEHTAVAT.resepti` |
| 18 | avaa täytesäkkejä | `TEHTAVAT.avaa` (sama kuin 12) |
| 19 | Pahvin toivepizza | `TEHTAVAT.sydan` |
| 21 | reen hyllyt | `TEHTAVAT.hyllyt` |
| 23 | kuka on tänä vuonna joulupukki | `TEHTAVAT.todisteet` |

---

## 1. Kolme asiaa, jotka ratkaistiin kerran ja koskevat kaikkia

### 1.1 Tilattu mutta saapumaton kuva ei saa näyttää vialta

Kolme eri tapaa, ja ne valittiin sen mukaan, **mitä ilman kuvaa jää jäljelle**:

| tapa | missä | miksi |
|---|---|---|
| tahallaan **väärä** varakuva | 18, 19 | koneisto on mitattavissa, ja väärä kuva kertoo itse olevansa väärä |
| **«kuva tulossa»** -paikanpitäjä | 14 | selaimen rikkinäisen kuvan merkki näyttää koodivialta |
| **muoto ilman kuvaa** | 16 | palapelin voi koota muodoista, joten kuva ei ole mekaniikan ehto |

⚠️ Luukussa 18 varakuvia piti olla **kaksi eri** (`pizzapohja.webp` ja
`pizzapohja-tyhja.webp`): yksi kuva molemmille tiloille olisi saanut väitteen
*«avatun kuva on sama kuin suljetun»* näyttämään koodiviasta, vaikka vika oli
kuvan puuttumisessa.

### 1.2 Yksi ohjerivi, ei kahta

Kehys luo `.vuoro__ohje`n `o.ohje`sta (`lisaaVuoro`). Luukut 14 ja 16 loivat
oman kappaleensa samalla luokalla, ja ruudulla luki sama käsky kahdesti.
📐 Mitattu ruudulta 2.12. **Monivaiheinen tehtävä VAIHTAA tuon yhden rivin
tekstin** (luukku 14: «Järjestä kuvat…» → «Etsi jokaisesta kuvasta…»), koska
ruudulla saa olla yksi tavoite kerrallaan (tyylisääntö 6).

### 1.3 Tehdyssä vuorossa ei saa olla nappeja

`tiivistaVuoro` säilytti `.sailyta`-osat mutta vain **poisti napit käytöstä**,
kun kävelijä vaatii niitä nollaa. Korjattu keskitetysti: nappi korvataan
`<span>`illä, joka kantaa samat luokat ja `aria-label`in. Kolme luukkua
(15, 21, 23) olisi muuten vaatinut saman korjauksen erikseen.

---

## 2. Luukkukohtaiset ratkaisut ja niiden mittaukset

### Luukku 9 — kolmas tapa levittää täytteitä

`levitaPohjalle` osasi kaksi tapaa, ja kumpikaan ei kelvannut: `'luku'` piirtää
kahdeksan palaa sientä kohden, `'tiheys'` kaksitoista. **Pizzan täytteet piti
voida LASKEA**, joten lisättiin `'kappale'`: yksi pala riviä kohden.

### Luukku 11 — vaa'an asento on ainoa palaute

📐 Ensimmäinen kallistus oli `(s − tavoite) × 2,2` rajattuna ±11 asteeseen, ja
silloin **kaikki summat nollasta viiteen antoivat saman −11 astetta**: lapsi
lisäsi täytteen eikä vaaka liikahtanut. Nyt kulma on suhteellinen
(`(s − tavoite) / tavoite × 11`), ja kävelijä vaatii, että kulma kasvaa heti
ensimmäisestä täytteestä.

📐 Ja kun kuva saapui, **kuppien paikat mitattiin kuvasta** (alfakanava, pure
Python): 17,8 % / 82,0 % leveydestä ja 80 % korkeudesta. Arvio oli 70 %, ja
sillä kala roikkui ketjussa kupin yläpuolella. Ks. muistio 37.

### Luukut 12 ja 18 — yksi koneisto, kaksi luukkua

Molemmissa avataan osia yksi kerrallaan, ja ero on vain siinä, kiertyykö vipu
(venttiili) vai vaihtuuko runko (säkki). Kävelijän odotustaulukko on
**tahallaan kovakoodattu** (12: 12 osaa, 4 auki, tarve 9 · 18: 10, 3, 10):
datasta luettu odotus hyväksyisi minkä tahansa datan, eikä silloin mitattaisi
mitään.

### Luukku 14 — kaksi vaihetta, yksi oivallus

Käsikirjoitus kysyy järjestyksen JA sen, mikä toistuu. Ne eivät ole kaksi
tehtävää: **vasta järjestetyistä kuvista näkee, että yksi pieni asia ei
muuttunut.** Siksi kulmia ei voi etsiä ennen kuin kuvat ovat järjestyksessä, ja
kävelijä vaatii sen (`kulmia voi etsia ennen jarjestamista`).

Väärä kuva ei vie yritystä eikä sano «väärin»: *«Kuva palasi takaisin.»*
Neljästä kuvasta kokeileminen **on** tapa katsoa tarkemmin.

### Luukku 15 — lautanen, joka ei tyhjennyt

📐 Ensimmäinen versio poisti palan, kun lapsi napautti ei-tyhjää lautasta —
eli lautaselle ei voinut saada kahta palaa, ja **tehtävä oli ratkaisematon**.
Nyt lautasen pinta lisää ja palan napauttaminen poistaa. Kävelijä vaatii, että
kaksi napautusta antaa kaksi palaa.

### Luukku 16 — yksi kuva, jonka koodi repii

Erillisinä palakuvina repeämien reunat eivät osuisi yhteen pikselilleen. Nyt
palat ovat saman kuvan `clip-path`-rajauksia, ja koska prosentit lasketaan
elementin omasta koosta, **sama muoto kelpaa pienoiskuvassa ja täydessä
koossa**.

📐 Kaksi mitattua vikaa omasta ensimmäisestä versiostani:
1. **Pala kertoi paikkansa.** Pikkukuva oli koko käärö, jossa näkyi vain yksi
   pala — eli palan sijainti laatikossa oli vastaus. Nyt jokaisesta palasta
   rajataan sen oma laatikko ja laatikko siirretään nollaan; mittakaava on
   kaikilla sama, joten **kokoerot säilyvät mutta paikka ei**.
2. **Tyhjä käärö oli yksi harmaa suorakaide.** Datan muodot peittävät käärön
   tasan, joten lapsi ei nähnyt, montako palaa siihen kuuluu. Jokaista muotoa
   kutistetaan nyt 3 % sen omaa keskipistettä kohti, jolloin väliin jää sauma.

⚠️ **Reunaviiva on `drop-shadow`, ei `border`:** `clip-path` leikkaa reunan
pois, joten tavallinen viiva näkyisi vain siellä, missä muoto osuu laatikon
reunaan.

⛔ Ja palojen järjestys sekoitetaan: järjestyksessä oleva pakka tekisi
ensimmäisestä palasta aina ensimmäisen paikan.

### Luukku 19 — oma pohjakuva, oma poikkeus

`pohjakuvaOikein` vaatii tyhjältä pizzapohjalta `pizzapohja-tyhja.webp`:n.
Sydänpohja kantaa oman kuvansa, joten `.pohja--sydan` on rajattu säännöstä
ulos — tyhjä/paistettu-pari kuuluu yhteiselle pizzapohjalle.

### Luukku 21 — kävelijä, joka napautti omaa nappiaan

📐 Väite *«Jatka tarinaa» ei ilmesty täydestä hyllystä* oli punainen, ja syy
jäljitettiin `new Error().stack`illä: napautus tuli **kävelijältä itseltään**.
Haara ajautui uudelleen ennen kuin vuoro valmistui (700 ms vs. askeleen
420 ms), ja nappi oli silloin jo poissa käytöstä. Oma vaihe napautuksen jälkeen
korjasi sen.

### Luukku 23 — kortti, joka ei ole enää nappi

Sijoitettu kortti muuttuu `<span>`iksi: nappi napin sisällä on kelvotonta
HTML:ää ja näyttää lapselle yhä painettavalta.

⚠️ Kortit ovat **joulukuun omia päiväkuvia rajattuina**, eivät uusia kuvia
(tyylisääntö 7b). Mitattuna 62 px:n rajaukset erottuvat toisistaan huonosti ja
kortin merkitys tulee käytännössä sen alla olevasta lauseesta — ks. muistio 37
luku 4.

---

## 3. Mitä näistä EI ole mitattu

- **Yhtäkään näistä ei ole koeteltu oikealla lapsella.** Kävelijä osaa ratkaista
  jokaisen, mutta se tietää vastauksen (`data-ika`, `data-pala`). Se mittaa
  koneiston, ei ymmärrettävyyttä.
- **Luukun 16 palojen määrää ei ole koeteltu muuna kuin neljänä.** Muodot ovat
  dataa, joten määrän voi vaihtaa — mutta viiden palan asettelua 390 px:n
  ruudulla ei ole mitattu.
- **Luukun 14 kulmapisteiden paikat ovat arvauksia**, koska kuvia ei ole.
  Ne on mitattava kuvista samalla tavalla kuin luukun 11 kupit.
- **Kuvien saapumista ei ole kokeiltu kesken päivän.** Kuvan ilmestyminen
  kansioon vaatii `tarina.py`-ajon; sitä, mitä selain näyttää vanhalla leimalla
  uuden kuvan kanssa, ei ole mitattu.
