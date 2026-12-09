# -*- coding: utf-8 -*-
"""Osuuko luukun 1 lyhdyn jokainen kolo oikeaan paikkaan — ja onko kuva olemassa?

Lyhdyn rikkoutuminen on HILJAISTA, ja siksi tama koe on olemassa:

  · puuttuva kuvatiedosto ei kaada mitaan, se jattaa kohdan tyhjaksi
  · vaara prosenttiluku vie kiven lyhdyn ulkopuolelle, eika kukaan kirjaa mitaan
  · sytytys jolle ei ole kutsua jattaa lyhdyn sammuneeksi, ja tarina silti
    sanoo «Lyhty syttyi.»

Kuusi vaitetta, ja ne kysyvat eri asiaa:

  1 TAULUKKO  `LYHDYN_KOLOT` (tehtavat.js) == `kivien_paikat.json`
  2 TIEDOSTOT jokainen lyhtykuva on SEKA julkisessa ETTA docsissa
  3 JOHTO     tehtava paattyy sytytykseen (`tehtavanLyhty.syty(valmis)`)
  4 KUVA      kolon keskipiste osuu palavassa lyhtykuvassa OIKEAN VARISEEN
              kiveen (savy taytteen varista, ±35°)
  5 NIMET     tehtavan lyhty ei kayta ylapalkin lyhdyn luokkanimia
  6 LISA      P32: kymmenen kivea, omat paikat, ei paallekkain

⚠️ VAITE 4 ON AINOA JOKA MITTAA KUVAA. Kolme ensimmaista vertaavat lukuja
toisiinsa, eli ne huomaavat vain eroon ajautumisen. Jos koordinaattori
piirtaa lyhdyn uudelleen niin, etta kolot siirtyvat, VAIN vaite 4 huomaa
sen — ja se tarvitsee `dwebp`:n. Ilman sita tulos on *EI MITATTAVISSA*,
ei vihrea: mittaamaton ei ole kunnossa.

⚠️ TAULUKKO ON TAHALLAAN KAHDESSA PAIKASSA. Selain ei hae JSONia ajossa,
koska epaonnistunut haku jattaisi luukun 1 lapaisemattomaksi. Tama koe on
se hinta, joka siita maksetaan.

Ajo:
    python3 tyokalut/lyhtykoe.py
    python3 tyokalut/lyhtykoe.py --itsetesti     todista etta koe osaa pettaa
"""
import json
import os
import re
import shutil
import struct
import subprocess
import sys
import tempfile
import zlib

TANNE = os.path.dirname(os.path.abspath(__file__))
JUURI = os.path.dirname(TANNE)
KANSIO = os.path.join('kuvat', 'lyhty-tehtava')
SIETO_PAIKKA = 0.02          # prosenttiyksikkoa
SIETO_SAVY = 35.0            # astetta


# ------------------------------------------------------------------ lukeminen

def lue(polku):
    with open(polku, encoding='utf-8') as f:
        return f.read()


def js_kolot(js):
    """`LYHDYN_KOLOT` ja `LYHDYN_KOLO_KOKO` tehtavat.js:sta."""
    lohko = re.search(r'var LYHDYN_KOLOT = \{(.*?)\};', js, re.S)
    koko = re.search(r'var LYHDYN_KOLO_KOKO = ([\d.]+);', js)
    kolot = {}
    if lohko:
        for nro, x, y in re.findall(r'(\d+):\s*\[\s*([\d.]+)\s*,\s*([\d.]+)\s*\]',
                                    lohko.group(1)):
            kolot[int(nro)] = (float(x), float(y))
    return kolot, (float(koko.group(1)) if koko else None)


def json_kolot(teksti):
    d = json.loads(teksti)['kivet']
    kolot = {}
    koko = None
    for nro, k in d.items():
        kolot[int(nro)] = (k['keski_x_prosenttia'], k['keski_y_prosenttia'])
        koko = k['halkaisija_prosenttia_leveydesta']
    return kolot, koko


# ------------------------------------------------------------------ vaitteet

def vaite1(js_k, js_koko, js_k2, js_koko2):
    """Taulukko vs. JSON."""
    virheet = []
    if len(js_k) != 10:
        virheet.append('LYHDYN_KOLOT: %d koloa, ei kymmenta' % len(js_k))
    if len(js_k2) != 10:
        virheet.append('kivien_paikat.json: %d koloa, ei kymmenta' % len(js_k2))
    if js_koko is None or js_koko2 is None:
        virheet.append('kiven halkaisija puuttuu (%s / %s)' % (js_koko, js_koko2))
    elif abs(js_koko - js_koko2) > SIETO_PAIKKA:
        virheet.append('kiven halkaisija eroaa: JS %.2f, JSON %.2f'
                       % (js_koko, js_koko2))
    for nro in sorted(set(js_k) | set(js_k2)):
        a, b = js_k.get(nro), js_k2.get(nro)
        if a is None or b is None:
            virheet.append('kolo %d on vain toisessa lahteessa' % nro)
            continue
        if abs(a[0] - b[0]) > SIETO_PAIKKA or abs(a[1] - b[1]) > SIETO_PAIKKA:
            virheet.append('kolo %d: JS (%.2f, %.2f) mutta JSON (%.2f, %.2f)'
                           % (nro, a[0], a[1], b[0], b[1]))
    # Kivi ei saa valua kuvan ulkopuolelle. Halkaisija on prosenttia
    # LEVEYDESTA, joten pystysuunnassa se on sama osuus kuvan korkeudesta
    # vain kuvasuhteen kautta (362 x 600).
    if js_koko:
        sade_x = js_koko / 2.0
        sade_y = sade_x * 362.0 / 600.0
        for nro, (x, y) in sorted(js_k.items()):
            if x - sade_x < 0 or x + sade_x > 100 or y - sade_y < 0 or y + sade_y > 100:
                virheet.append('kolo %d (%.2f, %.2f) valuu kuvan ulkopuolelle' % (nro, x, y))
    return virheet


def lyhtykuvat():
    nimet = ['lyhty-tehtava.webp', 'lyhty-tehtava-palava.webp',
             'lyhty-tehtava-sammunut.webp', 'lyhty-tyhja.webp',
             'kivien_paikat.json']
    for nro in range(1, 11):
        nimet.append('kivi-%02d-sammunut.webp' % nro)
        nimet.append('kivi-%02d-palava.webp' % nro)
    return nimet


def vaite2(juuri):
    """Tiedostot molemmissa puissa."""
    virheet = []
    for puu in ('julkinen', 'docs'):
        kansio = os.path.join(juuri, puu, 'joulu', KANSIO)
        for nimi in lyhtykuvat():
            if not os.path.isfile(os.path.join(kansio, nimi)):
                virheet.append('%s/joulu/%s/%s puuttuu' % (puu, KANSIO, nimi))
    return virheet


def vaite3(js):
    """Paattyyko tehtava sytytykseen?"""
    virheet = []
    # ⚠️ SYTYTYS JA LOPETUS ERIKSEEN (P57 kohta 2, 9.12.2026). Tassa luki
    # `tehtavanLyhty.syty(valmis)`, eli lyhdyn syttyminen PAATTI vuoron
    # itse. Nyt syttyminen on animaatio ja `lopeta()` antaa lapselle
    # napin sen jalkeen, joten kutsu on `syty(function () { lopeta(...) })`
    # — ankkuri osuu enaa kutsuun, ei sen argumenttiin.
    if 'tehtavanLyhty.syty(' not in js:
        virheet.append('tehtava ei kutsu sytytysta: `tehtavanLyhty.syty(` '
                       'puuttuu — lyhty jaa sammuneeksi, mutta tarina sanoo '
                       'etta se syttyi')
    elif 'valmis' not in js.split('tehtavanLyhty.syty(', 1)[1][:160]:
        virheet.append('sytytys ei johda vuoron loppuun: `syty(`:n jalkeen ei '
                       'nay `valmis`ia 160 merkissa — lyhty syttyy, mutta '
                       'luukku ei etene')
    if 'lyhtyKuva(' not in js:
        virheet.append('`lyhtyKuva(` puuttuu: luukku 1 ei piirra lyhtya lainkaan')
    return virheet


def vaite5(js, css):
    """Nimitormays ylapalkin lyhdyn kanssa.

    ⚠️ TAMA OLI ELAVA VIKA, EI TEORIA (1.12.2026). Kirjoitin tehtavan
    lyhdylle luokat `.lyhty`, `.lyhty__kuva` ja `.lyhty__kuva--palava` —
    samat jotka ylapalkin lyhty jo omistaa. Koska tehtavan lohko on
    `kalenteri.css`:ssa jaljempana, se voitti yhta tarkkana: ylapalkin
    lyhdysta olisi tullut 132 px levea ja sen palavasta kuvasta
    lapinakyva. Mikaan ei olisi kaatunut. */"""
    virheet = []
    for luokka in ('lyhty__kuva', 'lyhty__kolo', 'lyhty__kivi', 'lyhty--palaa'):
        # Tehtava saa kirjoittaa vain `tehtavalyhty`-alkuisia nimia.
        for osuma in re.finditer(r"'([^']*\b" + luokka + r"[^']*)'", js):
            if 'tehtavalyhty' not in osuma.group(1):
                virheet.append('tehtavat.js kirjoittaa luokan «%s»: se kuuluu '
                               'ylapalkin lyhdylle' % osuma.group(1))
    if '.tehtavalyhty{' not in css:
        virheet.append('kalenteri.css: `.tehtavalyhty` puuttuu — tehtavan '
                       'lyhdylla ei ole omaa saantoa')
    # Ylapalkin saannot on jatettava rauhaan.
    if '.lyhty__kuva--palava{opacity:max' not in css.replace(' ', ''):
        virheet.append('kalenteri.css: ylapalkin lyhdyn `--valo`-saanto on '
                       'kadonnut tai kirjoitettu yli')
    return virheet


def vaite6(tehtavat, kolot, koko):
    """P32: lisatehtavan kymmenen kivea.

    ⚠️ KIVI JOTA EI VOI NAPAUTTAA EI KAADA MITAAN. Jos paikka valuu kuvan
    ulkopuolelle tai kaksi kivea on paallekkain, lapsi etsii loputtomiin
    eika mikaan kerro siita."""
    virheet = []
    t = tehtavat['luukut']['1'][0]
    lisa = t.get('lisatehtava')
    if not lisa:
        return ['luukun 1 tehtavalla ei ole `lisatehtava`-kenttaa (P32)']
    kivet = lisa.get('piilossa') or []
    arvot = sorted(k['arvo'] for k in kivet)
    if arvot != list(range(1, 11)):
        virheet.append('lisatehtavan kivet eivat ole 1-10: %s' % arvot)
    for k in kivet:
        if not (0.02 <= k['x'] <= 0.98 and 0.02 <= k['y'] <= 0.98):
            virheet.append('kivi %d (%.3f, %.3f) on kuvan reunan ulkopuolella'
                           % (k['arvo'], k['x'], k['y']))
        if not (k.get('vihje') or '').strip():
            virheet.append('kivella %d ei ole vihjetta' % k['arvo'])
    # Paallekkaisyys: kivi on 4,4 % kuvan leveydesta, kuva 900 x 1350.
    for i, a_ in enumerate(kivet):
        for b_ in kivet[i + 1:]:
            dx = (a_['x'] - b_['x'])
            dy = (a_['y'] - b_['y']) * 1350.0 / 900.0
            if (dx * dx + dy * dy) ** 0.5 < 0.05:
                virheet.append('kivet %d ja %d ovat paallekkain'
                               % (a_['arvo'], b_['arvo']))
    if not (lisa.get('nappi') or '').strip():
        virheet.append('lisatehtavalla ei ole nappitekstia')
    if len(kolot) != 10 or koko is None:
        virheet.append('lisatehtava tarvitsee kaikki kymmenen koloa')
    return virheet


# ------------------------------------------------------------------ kuvamittaus

def png_pikselit(polku):
    d = open(polku, 'rb').read()
    i, idat, muoto = 8, b'', None
    while i < len(d):
        pit = int.from_bytes(d[i:i + 4], 'big')
        typ = d[i + 4:i + 8]
        if typ == b'IHDR':
            muoto = struct.unpack('>IIBB', d[i + 8:i + 18])
        elif typ == b'IDAT':
            idat += d[i + 8:i + 8 + pit]
        i += 12 + pit
    w, h, _syvyys, vari = muoto
    kan = {0: 1, 2: 3, 3: 1, 4: 2, 6: 4}[vari]
    raaka = zlib.decompress(idat)
    rivi_pit = w * kan
    ulos = bytearray()
    edel = bytearray(rivi_pit)
    kohta = 0
    for _y in range(h):
        suodin = raaka[kohta]
        kohta += 1
        rivi = bytearray(raaka[kohta:kohta + rivi_pit])
        kohta += rivi_pit
        for x in range(rivi_pit):
            a = rivi[x - kan] if x >= kan else 0
            b = edel[x]
            c = edel[x - kan] if x >= kan else 0
            if suodin == 1:
                rivi[x] = (rivi[x] + a) & 255
            elif suodin == 2:
                rivi[x] = (rivi[x] + b) & 255
            elif suodin == 3:
                rivi[x] = (rivi[x] + (a + b) // 2) & 255
            elif suodin == 4:
                p = a + b - c
                pa, pb, pc = abs(p - a), abs(p - b), abs(p - c)
                ennuste = a if (pa <= pb and pa <= pc) else (b if pb <= pc else c)
                rivi[x] = (rivi[x] + ennuste) & 255
        ulos += rivi
        edel = rivi
    return w, h, kan, bytes(ulos)


def savy(r, g, b):
    """Savy asteina ja kylläisyys 0..1."""
    suurin, pienin = max(r, g, b), min(r, g, b)
    ero = suurin - pienin
    if suurin == 0 or ero == 0:
        return None, 0.0
    if suurin == r:
        h = 60 * (((g - b) / ero) % 6)
    elif suurin == g:
        h = 60 * ((b - r) / ero + 2)
    else:
        h = 60 * ((r - g) / ero + 4)
    return h % 360, ero / float(suurin)


def savyero(a, b):
    d = abs(a - b) % 360
    return min(d, 360 - d)


def tyhja_lyhty(juuri, kolot):
    """Onko `lyhty-tyhja.webp`:n jokainen kolo TYHJA?

    Kymmenen samanvarista tummaa kuoppaa. Jos kolot eivat osu kuoppiin tai
    kuvassa on kivia, varit eroavat toisistaan."""
    png = webp_pngksi(juuri, 'lyhty-tyhja.webp')
    if png is None:
        return None
    w, h, kan, px = png
    varit = []
    for nro in sorted(kolot):
        kx, ky = kolot[nro]
        varit.append(nayte(px, w, h, kan, kx, ky))
    virheet = []
    for nro, (r, g, b, a) in zip(sorted(kolot), varit):
        if a < 128:
            virheet.append('tyhja lyhty: kolo %d osuu lapinakyvaan kohtaan' % nro)
        elif (r + g + b) / 3.0 > 110:
            virheet.append('tyhja lyhty: kolo %d ei ole tyhja kuoppa '
                           '(rgb(%d,%d,%d))' % (nro, r, g, b))
    for i in range(len(varit)):
        for j in range(i + 1, len(varit)):
            ero = max(abs(varit[i][k] - varit[j][k]) for k in range(3))
            if ero > 70:
                virheet.append('tyhja lyhty: kolot %d ja %d nayttavat eri '
                               'varisilta (ero %d)' % (i + 1, j + 1, ero))
    return virheet


def nayte(px, w, h, kan, kx, ky):
    x = int(round(kx / 100.0 * w))
    y = int(round(ky / 100.0 * h))
    sr = sg = sb = sa = n = 0
    for dy in range(-3, 4):
        for dx in range(-3, 4):
            xx = min(w - 1, max(0, x + dx))
            yy = min(h - 1, max(0, y + dy))
            o = (yy * w + xx) * kan
            sr += px[o]
            sg += px[o + 1]
            sb += px[o + 2]
            sa += px[o + kan - 1]
            n += 1
    return sr // n, sg // n, sb // n, sa // n


def webp_pngksi(juuri, nimi):
    """-> (w, h, kanavia, pikselit) tai None jos ei mitattavissa."""
    if not shutil.which('dwebp'):
        return None
    webp = os.path.join(juuri, 'julkinen', 'joulu', KANSIO, nimi)
    if not os.path.isfile(webp):
        return None
    tmp = tempfile.mkdtemp(prefix='lyhtykoe-')
    try:
        png = os.path.join(tmp, 'kuva.png')
        aja = subprocess.run(['dwebp', webp, '-o', png],
                             capture_output=True, text=True)
        if aja.returncode != 0 or not os.path.isfile(png):
            return None
        return png_pikselit(png)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def vaite4(juuri, kolot, varit):
    """Osuuko kolo palavassa kuvassa oikean variseen kiveen?

    Kolme tilaa: lista virheita, [] = kunnossa, None = EI MITATTAVISSA."""
    if not shutil.which('dwebp'):
        return None
    webp = os.path.join(juuri, 'julkinen', 'joulu', KANSIO,
                        'lyhty-tehtava-palava.webp')
    if not os.path.isfile(webp):
        return ['lyhty-tehtava-palava.webp puuttuu, kuvaa ei voi mitata']
    tmp = tempfile.mkdtemp(prefix='lyhtykoe-')
    try:
        png = os.path.join(tmp, 'palava.png')
        aja = subprocess.run(['dwebp', webp, '-o', png],
                             capture_output=True, text=True)
        if aja.returncode != 0 or not os.path.isfile(png):
            return None
        w, h, kan, px = png_pikselit(png)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)

    virheet = []
    for nro in sorted(kolot):
        kx, ky = kolot[nro]
        x = int(round(kx / 100.0 * w))
        y = int(round(ky / 100.0 * h))
        sr = sg = sb = sa = n = 0
        for dy in range(-3, 4):
            for dx in range(-3, 4):
                xx = min(w - 1, max(0, x + dx))
                yy = min(h - 1, max(0, y + dy))
                o = (yy * w + xx) * kan
                sr += px[o]
                sg += px[o + 1]
                sb += px[o + 2]
                sa += px[o + kan - 1]
                n += 1
        r, g, b, a = sr // n, sg // n, sb // n, sa // n
        if a < 128:
            virheet.append('kolo %d (%.2f, %.2f): kuva on siina lapinakyva — '
                           'kolo ei osu lyhtyyn' % (nro, kx, ky))
            continue
        odotus = varit[nro]
        oh, os_ = savy(int(odotus[1:3], 16), int(odotus[3:5], 16), int(odotus[5:7], 16))
        mh, ms = savy(r, g, b)
        if os_ < 0.25:
            # Musta kivi: savya ei ole, joten mitataan kyllaisyys.
            if ms > 0.35:
                virheet.append('kolo %d: odotettiin varitonta kivea (%s), mitattiin '
                               'rgb(%d,%d,%d)' % (nro, odotus, r, g, b))
            continue
        if mh is None or savyero(mh, oh) > SIETO_SAVY:
            virheet.append('kolo %d: odotettiin savya %.0f° (%s), mitattiin %s '
                           '(rgb(%d,%d,%d)) — kolo ei osu oikeaan kiveen'
                           % (nro, oh, odotus,
                              'ei savya' if mh is None else '%.0f°' % mh, r, g, b))
    return virheet


# ------------------------------------------------------------------ ajo

def taytteiden_varit(juuri):
    d = json.loads(lue(os.path.join(juuri, 'sisalto', 'tarina', 'tehtavat.json')))
    return dict((t['arvo'], t['vari']) for t in d['taytteet'])


def aja(juuri):
    js = lue(os.path.join(juuri, 'julkinen', 'joulu', 'tehtavat.js'))
    jso = lue(os.path.join(juuri, 'julkinen', 'joulu', KANSIO, 'kivien_paikat.json'))
    js_k, js_koko = js_kolot(js)
    jk, jkoko = json_kolot(jso)

    css = lue(os.path.join(juuri, 'julkinen', 'joulu', 'kalenteri.css'))
    osat = [('taulukko', vaite1(js_k, js_koko, jk, jkoko)),
            ('tiedostot', vaite2(juuri)),
            ('johto', vaite3(js)),
            ('nimet', vaite5(js, css))]
    osat.append(('lisatehtava', vaite6(
        json.loads(lue(os.path.join(juuri, 'sisalto', 'tarina', 'tehtavat.json'))),
        js_k, js_koko)))
    kuva = vaite4(juuri, js_k, taytteiden_varit(juuri))
    tyhja = tyhja_lyhty(juuri, js_k)
    if kuva is None or tyhja is None:
        kuva = None
    else:
        kuva = kuva + tyhja
    osat.append(('kuva', kuva))

    virheet = []
    for nimi, tulos in osat:
        if tulos is None:
            print('   %-10s EI MITATTAVISSA (dwebp puuttuu)' % nimi)
            continue
        print('   %-10s %s' % (nimi, '🔴 %d' % len(tulos) if tulos else 'OK'))
        for v in tulos:
            print('      · ' + v)
        virheet += tulos
    print('Lyhtykoe: %s' % ('🔴 %d vikaa' % len(virheet) if virheet else 'OK'))
    return virheet


# ------------------------------------------------------------------ itsetesti

def itsetesti():
    """⚠️ MUTAATIOT TEHDAAN PUHTAISIIN FUNKTIOIHIN, EI TIEDOSTOIHIN.
    `Merkitysten kansio` on Driven peilaama, ja palautettu mutaatio on
    palannut takaisin sekunteja myohemmin (11.11.2026)."""
    kokeet = []
    # ⚠️ KOEAINEISTON ON ITSE OLTAVA KELVOLLINEN. Ensimmainen versio
    # asetti kolot kohtaan x = 1..10, ja ne valuivat kuvan ulkopuolelle:
    # koe oli punainen omasta aineistostaan eika koodista.
    hyva = dict((n, (15.0 + n * 6, 15.0 + n * 5)) for n in range(1, 11))

    kokeet.append(('taulukko: sama data on kunnossa',
                   vaite1(hyva, 18.46, dict(hyva), 18.46) == []))
    siirto = dict(hyva)
    siirto[7] = (hyva[7][0] + 5, hyva[7][1])
    kokeet.append(('taulukko: siirretty kolo huomataan',
                   any('kolo 7' in v for v in vaite1(siirto, 18.46, hyva, 18.46))))
    kokeet.append(('taulukko: eri halkaisija huomataan',
                   any('halkaisija' in v for v in vaite1(hyva, 18.46, hyva, 20.0))))
    vajaa = dict((n, hyva[n]) for n in range(1, 10))
    kokeet.append(('taulukko: puuttuva kolo huomataan',
                   any('kolo 10' in v or 'koloa' in v
                       for v in vaite1(vajaa, 18.46, hyva, 18.46))))
    ulos = dict(hyva)
    ulos[3] = (98.0, 50.0)
    kokeet.append(('taulukko: kuvan ulkopuolelle valuva kolo huomataan',
                   any('ulkopuolelle' in v for v in vaite1(ulos, 18.46, ulos, 18.46))))

    kokeet.append(('johto: kunnossa oleva kutsu lapaisee',
                   vaite3('x = lyhtyKuva("a", 7); '
                          'tehtavanLyhty.syty(function () { lopeta(paikka, valmis); });')
                   == []))
    kokeet.append(('johto: poistettu sytytys huomataan',
                   any('syty' in v for v in
                       vaite3('x = lyhtyKuva("a", 7); lopeta(paikka, valmis);'))))
    kokeet.append(('johto: sytytys joka ei paata vuoroa huomataan',
                   any('etene' in v for v in
                       vaite3('x = lyhtyKuva("a", 7); tehtavanLyhty.syty();'))))
    kokeet.append(('johto: poistettu lyhty huomataan',
                   any('lyhtyKuva' in v for v in
                       vaite3('tehtavanLyhty.syty(function () { lopeta(p, valmis); });'))))

    hyvaCss = ('.lyhty__kuva--palava{opacity:max(.85, var(--valo, 0))}'
               '.tehtavalyhty{position:relative}')
    kokeet.append(('nimet: oma nimiavaruus lapaisee',
                   vaite5("e('div', 'tehtavalyhty__kuva')", hyvaCss) == []))
    kokeet.append(('nimet: ylapalkin luokka tehtavassa huomataan',
                   any('ylapalkin' in v for v in
                       vaite5("e('img', 'lyhty__kuva')", hyvaCss))))
    kokeet.append(('nimet: puuttuva oma saanto huomataan',
                   any('tehtavalyhty' in v for v in
                       vaite5("e('div', 'tehtavalyhty__kuva')",
                              '.lyhty__kuva--palava{opacity:max(.85, var(--valo, 0))}'))))
    kokeet.append(('nimet: ylikirjoitettu ylapalkin saanto huomataan',
                   any('--valo' in v for v in
                       vaite5("e('div', 'tehtavalyhty__kuva')",
                              '.tehtavalyhty{position:relative}'))))

    def lisa(muutos=None):
        d = {'luukut': {'1': [{'laji': 'kivet', 'lisatehtava': {
            'nappi': 'Lisatehtava',
            'piilossa': [{'arvo': n, 'x': 0.1 + n * 0.08, 'y': 0.2 + n * 0.06,
                          'vihje': 'Jotain kimaltaa.'} for n in range(1, 11)]}}]}}
        if muutos:
            muutos(d['luukut']['1'][0]['lisatehtava'])
        return d
    kymmenen = dict((n, (15.0 + n * 6, 15.0 + n * 5)) for n in range(1, 11))
    kokeet.append(('lisa: kelvollinen aineisto lapaisee',
                   vaite6(lisa(), kymmenen, 18.46) == []))
    kokeet.append(('lisa: puuttuva lisatehtava huomataan',
                   any('lisatehtava' in v for v in
                       vaite6({'luukut': {'1': [{'laji': 'kivet'}]}},
                              kymmenen, 18.46))))
    kokeet.append(('lisa: yhdeksan kivea huomataan',
                   any('1-10' in v for v in
                       vaite6(lisa(lambda x: x['piilossa'].pop()), kymmenen, 18.46))))
    kokeet.append(('lisa: kuvan ulkopuolinen kivi huomataan',
                   any('reunan' in v for v in
                       vaite6(lisa(lambda x: x['piilossa'][0].update(x=1.4)),
                              kymmenen, 18.46))))
    kokeet.append(('lisa: paallekkaiset kivet huomataan',
                   any('paallekkain' in v for v in
                       vaite6(lisa(lambda x: x['piilossa'][1].update(
                           x=x['piilossa'][0]['x'], y=x['piilossa'][0]['y'])),
                           kymmenen, 18.46))))
    kokeet.append(('lisa: puuttuva vihje huomataan',
                   any('vihjetta' in v for v in
                       vaite6(lisa(lambda x: x['piilossa'][2].update(vihje='')),
                              kymmenen, 18.46))))

    # Taulukon poiminta: rikki kirjoitettu JS ei saa nayttaa tyhjalta JA vihrealta.
    k, koko = js_kolot('var LYHDYN_KOLOT = {\n  1: [1.0, 2.0], 2: [3.0, 4.0]\n};\n'
                       'var LYHDYN_KOLO_KOKO = 18.46;')
    kokeet.append(('poiminta: lukee kolot ja koon',
                   k == {1: (1.0, 2.0), 2: (3.0, 4.0)} and koko == 18.46))
    kokeet.append(('poiminta: puuttuva taulukko ei nayta kymmenelta',
                   js_kolot('var jotain = 1;') == ({}, None)))

    # Savymittauksen oma kelpoisuus.
    kokeet.append(('savy: punainen tunnistuu', abs(savy(224, 49, 39)[0] - 4) < 8))
    kokeet.append(('savy: musta ei anna savya', savy(20, 20, 20)[0] is None))
    kokeet.append(('savyero: 350 ja 10 ovat lahella', savyero(350, 10) == 20))

    virheita = 0
    for nimi, ok in kokeet:
        print('   %s %s' % ('OK  ' if ok else '🔴  ', nimi))
        if not ok:
            virheita += 1
    print('Lyhtykoe --itsetesti: %s (%d vaitetta)'
          % ('🔴 %d' % virheita if virheita else 'OK', len(kokeet)))
    return virheita


if __name__ == '__main__':
    if '--itsetesti' in sys.argv:
        sys.exit(1 if itsetesti() else 0)
    sys.exit(1 if aja(JUURI) else 0)
