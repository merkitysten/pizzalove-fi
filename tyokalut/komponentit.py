#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Kalenterin komponenttilista — GENEROITU, ei kirjoitettu.

Marko 2.12.2026: «Listaa ja määrittele kaikki kalenterin komponentit ja
niiden tyylit. Tämän idea on tehdä näkyväksi tietyt elementit ja niiden
ominaisuudet, jotta ne ei elä eri luukuissa tai versioissa.»

⚠️ KÄSIN KIRJOITETTU LISTA VANHENEE ENSIMMÄISESSÄ MUUTOKSESSA, eikä
kukaan huomaa sitä — se on tässä projektissa toistuvin vikaluokka. Siksi
tämä luetaan joka ajolla `kalenteri.css`:stä, `index.html`:stä ja
JS-tiedostoista, ja `--tarkista` kertoo jos tallennettu lista on jäljessä.

⛔ Ei arvioi kauneutta. Se listaa mitä on ja merkitsee ne kohdat, jotka
eivät ole tyylisääntöjen (32_Kalenterin_tyylisaannot.md) kolmessa
nappityypissä tai käyttävät väriä tokenien ulkopuolelta.
"""
import io
import os
import re
import sys

TANNE = os.path.dirname(os.path.abspath(__file__))
JUURI = os.path.dirname(TANNE)
JOULU = os.path.join(JUURI, 'julkinen', 'joulu')
ULOS = os.path.join(JUURI, 'sisalto', 'tarina', '34_Kalenterin_komponentit.md')

CSS = os.path.join(JOULU, 'kalenteri.css')
HTML = os.path.join(JOULU, 'index.html')
JS = ['kalenteri.js', 'tehtavat.js', 'aani.js']

# Ominaisuudet, jotka kuvaavat komponentin ULKOASUN. Muut (sijoittelu,
# siirtymat) jaavat pois, jotta lista pysyy luettavana.
NAYTA = ['background', 'background-color', 'background-image', 'color',
         'border', 'border-color', 'border-radius', 'box-shadow',
         'font-size', 'font-weight', 'line-height', 'padding',
         'min-height', 'width', 'height', 'letter-spacing', 'opacity']


def lue(polku):
    return io.open(polku, encoding='utf-8').read()


def ilman_kommentteja(css):
    return re.sub(r'/\*.*?\*/', '', css, flags=re.S)


def saannot(css):
    """[(valitsin, {ominaisuus: arvo}, media)] lahdejarjestyksessa.

    ⚠️ SULKULASKENTA, EI `re.split('@media')`. Ensimmainen versio pilkkoi
    tekstin @media-sanasta, jolloin KAIKKI viimeisen media-lohkon jalkeen
    tuleva leimautui sen sisalle — ja `.otsikko` «katosi» listalta. Vika
    naytti silta, etta jasennin ei loyda saantoa; oikeasti se loysi sen
    vaarasta kerroksesta. Siksi tassa luetaan merkki kerrallaan.
    """
    css = ilman_kommentteja(css)
    ulos = []
    pino = []          # avoimet @-lohkot
    puskuri = ''
    i = 0
    while i < len(css):
        ch = css[i]
        if ch == '{':
            otsikko = ' '.join(puskuri.split())
            puskuri = ''
            if otsikko.startswith('@'):
                pino.append(otsikko)
                i += 1
                continue
            # Tavallinen saanto: luetaan sen runko sulkuun asti.
            j = css.index('}', i) if '}' in css[i:] else len(css)
            omin = {}
            for rivi in css[i + 1:j].split(';'):
                if ':' not in rivi:
                    continue
                k, _, v = rivi.partition(':')
                omin[k.strip()] = ' '.join(v.split())
            media = ' '.join(x for x in pino if x.startswith('@media'))
            if any(x.startswith('@keyframes') for x in pino):
                media = (media + ' @keyframes').strip()
            if otsikko:
                ulos.append((otsikko, omin, media))
            i = j + 1
            continue
        if ch == '}':
            if pino:
                pino.pop()
            puskuri = ''
            i += 1
            continue
        puskuri += ch
        i += 1
    return ulos


def tyyli(kaikki, valitsin):
    """Yhdistaa kaikki samaa valitsinta koskevat saannot jarjestyksessa."""
    yhdessa = {}
    for val, omin, media in kaikki:
        if media:
            continue
        if valitsin in [v.strip() for v in val.split(',')]:
            yhdessa.update(omin)
    return yhdessa


def kuvaa(omin):
    osat = []
    for k in NAYTA:
        if k in omin:
            osat.append('`%s: %s`' % (k, omin[k]))
    return ' · '.join(osat) if osat else '—'


def tokenit(css):
    m = re.search(r':root\s*\{(.*?)\}', ilman_kommentteja(css), re.S)
    if not m:
        return []
    ulos = []
    for rivi in m.group(1).split(';'):
        if '--' not in rivi:
            continue
        k, _, v = rivi.partition(':')
        if k.strip().startswith('--'):
            ulos.append((k.strip(), ' '.join(v.split())))
    return ulos


def napit(css, kaikki):
    """Jokainen nappiluokka: mista se syntyy ja milta se nayttaa."""
    lahteet = {}
    for nimi in JS:
        polku = os.path.join(JOULU, nimi)
        if not os.path.isfile(polku):
            continue
        s = lue(polku)
        for m in re.finditer(r"""className\s*=\s*['"]([^'"]*)['"]""", s):
            for lk in m.group(1).split():
                lahteet.setdefault(lk, set()).add(nimi)
        for m in re.finditer(r"""e\(\s*['"]button['"]\s*,\s*['"]([^'"]*)['"]""", s):
            for lk in m.group(1).split():
                lahteet.setdefault(lk, set()).add(nimi)
    h = lue(HTML)
    for m in re.finditer(r'<button[^>]*class="([^"]*)"', h):
        for lk in m.group(1).split():
            lahteet.setdefault(lk, set()).add('index.html')
    # Vain ne, joille CSS tuntee saannon.
    nimet = set()
    for val, omin, media in kaikki:
        for v in val.split(','):
            for osa in re.findall(r'\.([a-zA-Z0-9_-]+)', v):
                if 'nappi' in osa or 'saadin' in osa or 'kuuntele' in osa \
                        or 'tayte' == osa or 'valinta' == osa:
                    nimet.add(osa)
    return sorted(nimet), lahteet


def poikkeamat(css, kaikki):
    """Tyylisaantojen vastaiset kohdat — EI makuasiat."""
    ulos = []
    riisuttu = ilman_kommentteja(css)
    # 1. Mustat/harmaat nappitaustat (saanto 1).
    for val, omin, media in kaikki:
        if 'nappi' not in val and 'saadin' not in val:
            continue
        tausta = omin.get('background') or omin.get('background-color') or ''
        if re.search(r'var\(--musta\)|#000|#111|#222|#333', tausta):
            ulos.append('`%s` käyttää mustaa tai harmaata taustaa (`%s`) '
                        '— tyylisäännöt kohta 1' % (val, tausta))
    # 1b. Pillerit ovat samankokoisia eika niissa ole 3D-varjoa (P43).
    #     ⚠️ Juuri tama ajautuu: uusi nappi tehdaan kopioimalla vanha ja
    #     saadetaan «vahan isommaksi», eika mikaan kaadu.
    for val, omin, media in kaikki:
        if media or omin.get('border-radius') != '999px':
            continue
        if 'padding' not in omin and 'min-height' not in omin:
            continue          # muoto, ei nappi (esim. merkkipallo)
        varjo = omin.get('box-shadow', 'none')
        if varjo != 'none' and not varjo.startswith('0 0 0'):
            ulos.append('`%s` on pilleri, jolla on alavarjo (`%s`) '
                        '— tyylisaannot kohta 2' % (val, varjo))
        kork = omin.get('min-height')
        if kork:
            m = re.match(r'(\d+)px', kork)
            if m and not (48 <= int(m.group(1)) <= 52):
                ulos.append('`%s` on pilleri, jonka korkeus on %s '
                            '(saanto: 48-52 px)' % (val, kork))

    # 2. Sama valitsin maaritelty kahdesti ilman media-ehtoa.
    # ⛔ @keyframes-askeleet (`0%`, `from`) EIVAT ole kahdennuksia: ne ovat
    #    eri animaatioissa, ja `media` kantaa sen tiedon. Tarkistin joka
    #    halyttaa oikeasta koodista opettaa ohittamaan halytykset.
    nahty = {}
    for val, omin, media in kaikki:
        if media:
            continue
        nahty[val] = nahty.get(val, 0) + 1
    for val, n in sorted(nahty.items()):
        if n > 1 and not val.startswith(':') and '*' not in val:
            ulos.append('`%s` on määritelty %d kertaa ilman media-ehtoa '
                        '— jälkimmäinen voittaa hiljaa' % (val, n))
    # 3. Kovakoodattu brandivari tokenin sijaan.
    for tok, arvo in tokenit(css):
        if not re.match(r'^#[0-9a-fA-F]{3,8}$', arvo):
            continue
        osumat = len(re.findall(re.escape(arvo), riisuttu, re.I)) - 1
        if osumat > 0:
            ulos.append('`%s` (%s) on kirjoitettu %d kertaa suoraan, '
                        'vaikka tokeni on olemassa' % (tok, arvo, osumat))
    return ulos


def fontit(css, kaikki):
    perheet = set()
    koot = {}
    for val, omin, media in kaikki:
        if 'font-family' in omin:
            perheet.add(omin['font-family'])
        if 'font-size' in omin:
            koot.setdefault(omin['font-size'], []).append(val)
    return sorted(perheet), koot


def ruudut():
    h = lue(HTML)
    ulos = []
    for m in re.finditer(r'<dialog[^>]*id="([^"]*)"[^>]*class="([^"]*)"', h):
        ulos.append((m.group(1), m.group(2)))
    return ulos


def kuvakkeet():
    s = lue(os.path.join(JOULU, 'kalenteri.js'))
    ulos = []
    for m in re.finditer(r'function (kuvake[A-Za-zÄÖäö]+)\(\)', s):
        ulos.append(m.group(1))
    css = lue(CSS)
    maskit = re.findall(r'--([a-z-]+):\s*url\("data:image/svg\+xml', css)
    return ulos, maskit


def rakenna():
    css = lue(CSS)
    kaikki = saannot(css)
    r = []
    r.append('# Kalenterin komponentit ja tyylit')
    r.append('')
    r.append('> ⚠️ **GENEROITU TIEDOSTO — älä muokkaa käsin.**')
    r.append('> `python3 tyokalut/komponentit.py` kirjoittaa tämän uudelleen')
    r.append('> `kalenteri.css`:stä, `index.html`:stä ja JS-tiedostoista.')
    r.append('> `--tarkista` kertoo, jos lista on jäljessä koodista.')
    r.append('')
    r.append('Säännöt, joita vasten tätä luetaan: '
             '[32_Kalenterin_tyylisaannot.md](32_Kalenterin_tyylisaannot.md).')
    r.append('')

    r.append('## 1 · Värit ja mitat (tokenit)')
    r.append('')
    r.append('| tokeni | arvo |')
    r.append('|---|---|')
    for tok, arvo in tokenit(css):
        r.append('| `%s` | `%s` |' % (tok, arvo))
    r.append('')

    perheet, koot = fontit(css, kaikki)
    r.append('## 2 · Kirjasimet')
    r.append('')
    for p in perheet:
        r.append('- `%s`' % p)
    r.append('')
    r.append('Käytössä olevat koot (montako sääntöä käyttää kutakin):')
    r.append('')
    r.append('| koko | sääntöjä | esimerkkejä |')
    r.append('|---|---|---|')
    def avain(x):
        m = re.match(r'([\d.]+)', x)
        return float(m.group(1)) if m else 999
    for koko in sorted(koot, key=avain):
        val = koot[koko]
        r.append('| `%s` | %d | %s |'
                 % (koko, len(val), ', '.join('`%s`' % v for v in val[:3])))
    r.append('')

    nimet, lahteet = napit(css, kaikki)
    r.append('## 3 · Napit ja kytkimet')
    r.append('')
    r.append('| luokka | tyyli | mistä syntyy |')
    r.append('|---|---|---|')
    for n in nimet:
        t = tyyli(kaikki, '.' + n)
        mista = ', '.join(sorted(lahteet.get(n, []))) or '—'
        r.append('| `.%s` | %s | %s |' % (n, kuvaa(t), mista))
    r.append('')

    r.append('## 4 · Pinnat, kehykset ja ruudut')
    r.append('')
    r.append('| valitsin | tyyli |')
    r.append('|---|---|')
    for val in ['.arkki', '.arkki__sisus', '.opastus__sisus', '.valikko__sisus',
                '.muutos', '.muutos__kuvat', '.vuoro', '.tarina', '.koukku',
                '.pohja', '.kyltti', '.paivamerkki', '.otsikko', '.tehdas__kuva',
                '.luukku', '.lyhty']:
        t = tyyli(kaikki, val)
        if t:
            r.append('| `%s` | %s |' % (val, kuvaa(t)))
    r.append('')

    r.append('### Ponnahdusruudut (dialogit)')
    r.append('')
    r.append('| id | luokka |')
    r.append('|---|---|')
    for i, lk in ruudut():
        r.append('| `#%s` | `%s` |' % (i, lk))
    r.append('')

    fn, maskit = kuvakkeet()
    r.append('## 5 · Kuvakkeet')
    r.append('')
    r.append('⚠️ Kalenterissa ei käytetä valmiita kuvia eikä fontin '
             'symbolimerkkejä (tyylisäännöt kohta 3). Vartija: '
             '`tyokalut/kuvakekoe.py`.')
    r.append('')
    for f in fn:
        r.append('- `%s()` — SVG koodissa' % f)
    for m in maskit:
        r.append('- `--%s` — SVG CSS-maskina' % m)
    r.append('')

    p = poikkeamat(css, kaikki)
    r.append('## 6 · Poikkeamat säännöistä')
    r.append('')
    if not p:
        r.append('Ei poikkeamia.')
    else:
        r.append('⚠️ %d kohtaa, jotka eivät ole tyylisääntöjen mukaisia tai '
                 'ovat kahdessa paikassa:' % len(p))
        r.append('')
        for x in p:
            r.append('- %s' % x)
    r.append('')
    return '\n'.join(r) + '\n'


if __name__ == '__main__':
    teksti = rakenna()
    if '--tarkista' in sys.argv:
        vanha = lue(ULOS) if os.path.isfile(ULOS) else ''
        if vanha != teksti:
            print('Komponenttilista: 🔴 vanhentunut — aja '
                  '`python3 tyokalut/komponentit.py`')
            sys.exit(1)
        print('Komponenttilista: OK')
        sys.exit(0)
    io.open(ULOS, 'w', encoding='utf-8').write(teksti)
    print('Kirjoitettu: %s' % os.path.relpath(ULOS, JUURI))
    p = poikkeamat(lue(CSS), saannot(lue(CSS)))
    print('Poikkeamia: %d' % len(p))
    for x in p:
        print('   ' + re.sub(r'`', '', x))
