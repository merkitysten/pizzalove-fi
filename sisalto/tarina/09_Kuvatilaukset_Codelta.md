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
