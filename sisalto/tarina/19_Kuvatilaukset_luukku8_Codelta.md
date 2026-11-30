# Kuvatilaus: luukku 8 — pizzapala ja kaksi lautasta

**Codelta koordinaattorille 30.11.2026.** Marko samana päivänä: *«kaikki
piirtäminen ulkoistetaan ChatGPT:lle. Eli voit hahmotella, mutta kaikki
lopulliset piirrettävät asiat tulee ChatGPT:ltä.»*

⚠️ **Luukku 8 on rakennettu ja toimii, mutta sen pizzapala on minun
piirtämäni SVG — hahmotelma, ei lopullinen.** Koodi on tehty niin, että
kuvan vaihtaminen ei vaadi muuta kuin tiedoston: leikkausviiva, kahva ja
palojen jako lasketaan erikseen kuvan päälle.

---

## 1. Mitä tilataan

**`luukku-08-pala.png`** — yksi pizzapala ylhäältä katsottuna.

> Käsin piirretyn sarjakuvan ilme, vahvat ääriviivat, samat värit kuin
> pizzatehtaan kuvituksessa. **Yksi kolmion muotoinen pizzapala suoraan
> ylhäältä katsottuna.** Rapeat reunat, venyvä juusto, ja keskellä
> **sydämenmuotoinen tomaatti** (tarina sanoo sen itse). Läpinäkyvä
> tausta. Neliö, 1024 × 1024. **Ei tekstiä, ei numeroita, ei viivoja
> palan päällä** — leikkausviiva piirretään koodilla.

### ⚠️ Kolme geometrista ehtoa, joita ilman koodi ei osu

Nämä ovat se osa, jota kuvan piirtäjä ei voi arvata. Leikkaus lasketaan
kiilana palan kärjestä, joten kuvan on noudatettava samaa geometriaa:

1. **Kärki osoittaa alaspäin, keskelle.** Palan kärki on kuvan
   **alareunan keskellä** (noin 50 % leveydestä, 97 % korkeudesta).
2. **Pala on symmetrinen pystyakselin suhteen** ja aukeaa ylöspäin noin
   **76 asteen** levyisenä. Jos kulma on selvästi eri, kerro se — muutan
   koodin luvut, mutta minun on tiedettävä oikea arvo.
3. **Kaari yltää lähes kuvan yläreunaan** (säde noin 92 % kuvan
   korkeudesta kärjestä mitattuna), jotta pala täyttää neliön.

ⓘ Jos pala on helpompi piirtää vapaasti, se käy myös — silloin tarvitsen
**kärjen paikan ja kiilan kulman** mitattuina, ja asetan ne koodiin.
Älkää arvatko niitä minun puolestani: väärä kulma tarkoittaa, että
«tasan» ei ole kuvassa keskellä, ja koko tehtävä menee rikki hiljaa.

---

## 2. Mitä EI tarvita

- **Leikattuja puolikkaita ei tarvitse piirtää.** Koodi leikkaa saman
  kuvan kahtia ja asettaa puolikkaat lautasille.
- **Lautasia ei tarvitse piirtää**, elleivät ne muuten istuisi ilmeeseen
  paremmin. Nyt ne ovat vaaleita ympyröitä. Jos lautanen halutaan
  piirrettynä, se on **`luukku-08-lautanen.png`**, läpinäkyvä, neliö,
  512 × 512, ylhäältä katsottuna ja tyhjä.
- **Veistä ei tarvitse piirtää.** Leikkauskohta on katkoviiva ja pyöreä
  kahva, jotta se erottuu kuvasta sen päällä. Jos haluatte veitsen,
  sanokaa — se on pieni muutos.

---

## 3. Mitä muuta luukusta 8 kannattaa tietää

**Lapsi leikkaa itse, eikä valitse valmiista paloista.** Luukun
matemaattinen ydin ei ole «mikä on puolet» vaan se, että sama pala
riittää kahdelle. Valmiiksi pilkottu pala tekisi tehtävästä palojen
siirtelyä — ja se on luukun 15 tehtävä.

**Kolme tapaa siirtää leikkauskohtaa:** raahaus, napautus ja
nuolinäppäimet. Marko 30.11.2026: *«pidä se raahausmahdollisuuskin
mukana, koska se on usein se intuitiivisin. Eli molempi parempi. Tämä
koskee kaikkia pelejä.»* Kaikki kolme ovat omia väitteitään kokeessa —
raahaus mitataan **liikkeestä**, ei painalluksesta, koska painallus
siirtää kohdan jo itse.

**Tehtävä on hiljaa lopuksi.** Tarina sanoo heti perään «lamppu välähti
kultaisena», joten kuittaus kertoo vain lapsen teon («Jaoit palan
tasan.»). Sama lause kahdesti näyttää virheeltä — sama oppi kuin
luukussa 1.

**Epätasainen leikkaus ei ole virhe.** Palat näkyvät lautasilla sellaisina
kuin ne tulivat, lapsi näkee itse kumman osa on suurempi, ja ne liukuvat
takaisin. Kalenteri sanoo vain «Palat lähtivät takaisin.»

---

## 4. Yleinen huomio tuleviin luukkuihin

Luukut 9, 11, 15, 16, 19, 20 ja 21 tarvitsevat kukin omat esineensä
(sieniä, vaaka, lautasia, reseptin palat, sydänpohja, reen hyllyt).
**Kirjaan jokaisesta tilauksen tähän sarjaan ennen kuin rakennan
tehtävän**, jotta piirtäminen ehtii rinnalla — ja jotta minun
hahmotelmani ei jää vahingossa lopulliseksi.
