# Kuvatilaukset ChatGPT:lle — luukut 1–7

Kirjoittanut Code 29.11.2026 testipalautteen `09_Testipalaute_luukut_1-7.md` pohjalta.
**Marko hyväksyy jokaisen kuvan.** Nämä ovat valmiita kehotteita: kopioi yksi kerrallaan.

## Mitä kalenteri jo osaa

- **Jälkeen-kuva on yleinen mekanismi.** Heti kun `kuvitukset/door_XX_jalkeen.png`
  on olemassa ja `python3 tyokalut/tarina.py` on ajettu, kalenteri näyttää sen
  lapsen teon jälkeen ristihäivytyksellä ja vierittää siihen — **ilman
  koodimuutosta**. `prefers-reduced-motion` korvaa animaation suoralla vaihdolla.
- **Jälkeen-kuva näytetään vain luukun viimeisen vuoron jälkeen.** Luukussa 2 on
  kaksi vuoroa, ja kuva kuuluu jälkimmäiseen (pahvinpalan nosto).
- Valmiina ovat `door_01_jalkeen` (lyhty palaa) ja `door_02_jalkeen` (kahdeksan jälkeä).

## Yhteinen tyyliohje jokaiseen kehotteeseen

> Käsin piirretyn sarjakuvan ilme, vahvat ääriviivat, runsaat yksityiskohdat,
> humoristisia sivutapahtumia. Sama pizzatehdas ja samat hahmot kuin
> `01_ahneuden_varjo.png`-kuvassa. Pystykuva 2:3 (1024 × 1536).
> **Ei tekstiä, ei numeroita, ei puhekuplia.**
> Basso: ruskea apina, punainen matematiikkapaita (< = >), turkoosivalkoiset
> raidalliset housut, pinkit kengät. Poksi: elävä pizzalaatikko, suuret silmät,
> sydän kyljessä, punaiset kengät.

---

## 1 · `door_04_jalkeen.png` (kiireellinen — luukku aukeaa 4.12.)

Pizzamiljonääri-apina tuijottaa kolmea **kokonaista** pizzaa pöydällä. Pizzat ovat
keskenään yhtä suuria; yksi on leikattu neljään, yksi kahdeksaan ja yksi
kuuteentoista palaan, mutta kaikki ovat kasassa pyöreinä. Apinan ilme on järkytys
ja oivallus yhtä aikaa — hän luuli omistavansa 28 pizzaa. Taustalla hänen valtava
pizzakassakaappinsa ja violettia savua, joka alkaa ohentua. Basso ja Poksi
katsovat vierestä tyytyväisinä.

## 2 · `door_05_jalkeen.png` (luukku aukeaa 5.12.)

Täytevarasto. Ananas istuu hyllyllä **kaksi kruunua päässään** ja näyttää hyvin
tyytyväiseltä. Kala on kääntänyt selkänsä muille ja sen ympärillä tuprahtaa
violettia savua. Pieni musta oliivi on noussut pöydälle keskelle, ja sen ympärillä
on muita täytteitä kuin se olisi yhtäkkiä tärkeä. Basso pitelee oliivia kämmenellään.

## 3 · `door_06_jalkeen.png` (luukku aukeaa 6.12.)

Kansi (pizzalaatikon kansi, oma hahmonsa) on lentänyt täyteimuriputkesta ulos ja
laskeutunut **pizzapohjalle täytteiden paikalle**, suu auki huutaen. Ympärillä
leijuu sakeaa violettia savua. Yksi apina pitelee imuriaan, hattu ja vasen saapas
kateissa. Basso ja Poksi hätäjarrun vierellä. Tehtaan suuri lämpömittari
taustalla osoittaa alaspäin.

## 4 · `door_07.png` — **korjaus olemassa olevaan**

Nykyisessä kuvassa Basson taskusta pilkistää paperi, mutta käsikirjoituksessa
paperin toinen puolikas on **Basson pizzalautasen alla**. Kuva ja tarina ovat
ristiriidassa, ja kalenterin napautuskohta on nyt taskussa.

> Säilytä nykyinen kohtaus (Basso epäiltynä, Poksi pitelee revennyttä
> paperinpuolikasta, kolmas laatikkohahmo salapoliisin hatussa ja suurennuslasin
> kanssa). **Lisää kuvaan Basson pizzalautanen** — tyhjä lautanen, jolla on
> muutama murunen — ja sen alta pilkistää selvästi **revitty paperinkulma**.
> Lautanen on lattialla tai matalalla tasolla Basson vieressä, niin että
> paperinkulma on helppo huomata, kun sitä etsii. Älä muuta muuta.

Kun kuva on vaihdettu: napautuskohta `sisalto/tarina/tehtavat.json`issa
(`luukut → "7" → puolikas → x, y`) on säädettävä lautasen kohdalle, ja
`python3 tyokalut/tarina.py` ajettava.

## 5 · Täytteiden ikonit (ei kiireellinen)

Kalenteri käyttää nyt **rajauksia pääkuvan alarivin täytesäiliöistä**
(`kuvat/tayte-01.webp` … `tayte-10.webp`), koska tyylin on tasattava taustaan.
Ne toimivat, mutta mukaan tulee hieman säiliön reunaa.

> Kymmenen täytettä erillisinä ikoneina **läpinäkyvällä taustalla**, 512 × 512,
> samassa sarjakuvatyylissä kuin pizzatehtaan kuvitus: oliivi (musta),
> tomaatti (punainen), ananas (keltainen), sinihomejuusto (sininen),
> katkarapu (oranssi), munakoiso (violetti), rucola (vihreä),
> herkkusieni (ruskea), kinkku (pinkki), kala (turkoosi).
> Jokainen ikoni on yksi täyte ylhäältä katsottuna, sellaisena kuin se näyttäisi
> pizzan päällä. Ei lautasta, ei säiliötä, ei varjoa taustalla.

Vaihto on yhden lohkon muutos `tehtavat.json`issa (`taytekuva`), ei koodimuutos.

---

## Tilanne (Claude, 29.11. klo 20)

Kaikki alla olevat kuvat ovat Markon kuvitukset-kansiossa.

**Valmiit ja hyväksytyt:**

- `door_01_jalkeen.png`: lyhty palaa, kaikki 10 kiveä paikallaan ja kivet poissa säkkien luota.
- `door_07.png` (korjattu): Kansi etsivän hatussa, ja Basson vieressä oikealla on laatikon päällä lautanen, jonka alta pilkistää paperinkulma. Paperinkulma on suunnilleen kohdassa **x 91 %, y 78,5 %** (1024 × 1536 -kuvassa noin 935, 1205). Säädä napautuskohta tähän. Vanha versio on talletettu nimellä `vanhat_versiot/door_07_ilman_lautasta.png`.
- `door_07_jalkeen.png`: Poksi yhdistää paperin, siivousvuorolistassa on 7 luutariviä, Basso nolona.
- `door_15.png`, `door_18.png` ja `door_19.png`.

**Päivitys klo 20.20: kaikki alla oleva on valmiina kuvitukset-kansiossa.**

- `door_04_jalkeen.png`: kolme yhtä suurta kokonaista pizzaa (4, 8 ja 16 palaa), miljonääri järkyttynyt.
- `door_05_jalkeen.png`: ananas kahdessa kruunussa, kala ilman kruunua selkä käännettynä, Basso pitelee oliivia.
- `door_06_jalkeen.png`: Kansi pizzapohjalla, Basso ja Poksi hätäjarrulla.
- `door_16.png` ja `door_17.png`.
- **Täyteikonit:** `kuvitukset/taytteet/tayte_01_oliivi.png` … `tayte_10_kala.png` (512 × 512, RGBA, läpinäkyvä tausta, kalenterin tyyli). **Marko päätti:** käytetään näitä, ei pelien täytekuvia. Vaihda `taytekuva` osoittamaan näihin (toivepizza, L5 ja myöhemmät).

**Kuvat 20–24:** ChatGPT:n generointi lähti väärään tyyliin, joten ne tehdään myöhemmin.

**Täyteikonit:** repossa on jo Pizza Loven omat täytekuvat (`1_oliivi_tayte_1.png` … `10_kala_tayte_10.png`). Ne ovat pelien tyyliä eivätkä kalenterin. Marko päättää, käytetäänkö niitä vai tilataanko kalenterin tyyliset ikonit.

---

## 6 · Pizzapohja (Markon tilaus 29.11.2026 klo 21.5x)

Marko: *«Nämä täytteiden laittamiset pizzan päälle on jotenkin vähän kökön näköistä.»*

**Koodipuoli on jo korjattu** (ks. `PAATOSLOKI.md` 29.11., ilta 4): palojen määrä
vastaa nyt täytteen arvoa lukutehtävissä ja täyttää pizzan toivepizzassa, ja palat
asettuvat tasaisesti kultaisella kulmalla. Jäljelle jää **pohja itse**: se on
CSS-liukuväri eikä kuva, ja siksi se näyttää levyltä.

Nämä kaksi kuvaa ovat se, mikä nostaa eniten. Kun ne ovat `kuvitukset/`-kansiossa,
kytken ne — yksi lohko, ei uutta mekaniikkaa.

### 6a · `pizzapohja.png`

> Pizza suoraan ylhäältä katsottuna, **ilman täytteitä**: tomaattikastike ja
> sulanut juusto, ympärillä paistunut kuorireunus. Käsin piirretyn sarjakuvan
> ilme, vahvat ääriviivat, sama tyyli kuin pizzatehtaan kuvituksessa.
> **Läpinäkyvä tausta**, neliö 1024 × 1024, pizza täyttää kuvan reunoihin asti.
> Ei lautasta, ei varjoa taustalla, ei tekstiä.

### 6b · `pizzapohja_tyhja.png`

> Sama pizza paistamattomana: vaalea taikinapohja ilman kastiketta ja juustoa,
> kohonnut kuorireunus. Muuten täsmälleen samat ohjeet ja sama koko kuin edellä —
> saman kokoinen ja samassa kohdassa kuvaa, jotta ne voi vaihtaa keskenään.

Tämä on «Tyhjä pohja» -tila, josta lapsi aloittaa.

**Valmis 30.11. klo 0.10 (Claude):** `kuvitukset/pizzapohja.png` ja `kuvitukset/pizzapohja_tyhja.png`. Molemmat ovat 1024 × 1024 RGBA, läpinäkyvä tausta, ja pizza täyttää kuvan noin 6 px:n marginaalilla. Kuvat on kohdistettu samaan ympyrään ±2 px:n tarkkuudella, joten ne voi vaihtaa keskenään.

**Kytketty käyttöön 30.11. (Code):** `.pohja` on nyt CSS:n taustakuva, ja
`.pohja--paistettu` vaihtuu vasta kun pohjalla on täytteitä. Täytteiden säde
laskettiin uudelleen pohjakuvasta mitattuna (juusto loppuu 72 %:iin säteestä),
koska vanha kaava oli mitattu liukuväristä ja olisi jättänyt suurimmat palat
kuorelle. Vartijat: sivun itsetestin `pohjakuvaOikein` ja kaksi mutaatiota.
