# -*- coding: utf-8 -*-
"""Joulukalenterin 24 luukkua: tarina, kuva ja pieni lasku.

🔵 Marko 29.11.2026: «Uusi korvaa vanhan /joulu/-sivun.» Sita ennen samassa
osoitteessa oli kalenteri, jonka jokainen luukku antoi kortti- tai
lautapelin oikean pulman. Se koneisto EI ole poistettu:

    tyokalut/joulupulmat.py        28 pulmaa, vaikeusarvioituna
    sisalto/joulupulmat-fi.json    sama data
    julkinen/joulu/pulmat.js       selaimen muodossa, ei enaa ladattuna

Minipeliluukut (11, 16, 19, 20, 24) ovat sen luonteva paikka, kun ne
rakennetaan. Siksi tiedostoja ei heitetty pois.

LAHDE on `sisalto/joulukalenteri-fi.json` — Markon kasin suunnittelema
tarina (28.11.2026). Tama tyokalu EI keksi sisaltoa: se tarkistaa sen,
muuntaa kuvat ja kirjoittaa selaimen muodon.

⚠️ KUVIEN ALKUPERAISKOOT EIVAT KUULU REPOON. Kymmenen PNG:ta on 27,3 Mt;
samat webp:na 1000 pikselin levyisina ovat noin 3 Mt. Alkuperaiset sailyvat
`--kuvat`-hakemistossa Markon omassa kansiossa.

⚠️ TEKSTI ON POLTETTU KUVIIN. Jokaisessa valmiissa kuvassa lukee luukun
otsikko suomeksi. pizzalove.fi on 17-kielinen ja kaantyy koneellisesti joka
yo, joten naita kuvia EI voi kaantaa. Kalenteri on siksi suomenkielinen
eika se ole kielivalikossa. Jos kuvat joskus tehdaan tekstittomina, sivu ei
muutu lainkaan — otsikko tulee jo nyt HTML:sta.

Ajo:
    python3 tyokalut/joulukalenteri.py                 tarkista + rakenna
    python3 tyokalut/joulukalenteri.py --vain-tarkista ei kirjoita mitaan
    python3 tyokalut/joulukalenteri.py --pakota        muunna kuvat uudelleen
"""
import json
import os
import subprocess
import sys

TANNE = os.path.dirname(os.path.abspath(__file__))
JUURI = os.path.dirname(TANNE)
LAHDE = os.path.join(JUURI, 'sisalto', 'joulukalenteri-fi.json')
KUVAKOHDE = os.path.join(JUURI, 'julkinen', 'arkisto', 'joulu-pulmakalenteri', 'kuvat')
KOHDE = os.path.join(JUURI, 'julkinen', 'arkisto', 'joulu-pulmakalenteri', 'luukut.js')

# Mista alkuperaiset PNG:t loytyvat. Ensimmainen olemassa oleva voittaa.
KUVALAHTEET = [
    os.path.expanduser('~/Merkitysten kansio/Kuvat/PIZZALOVE/joulukalenteri'),
    os.path.expanduser('~/Downloads/Pizza_Love_Claude_Paketti/assets'),
]

LEVEYS = 1000          # mitattu: 1254 px alkuperainen, naytolla enintaan ~700
LAATU = 80             # mitattu 29.11.: q80 = 258–289 kt, q88 = 329–364 kt
MINIPELIT = [11, 16, 19, 20, 24]


def virhe(lista, teksti):
    lista.append(teksti)


def tarkista(data):
    """Palauttaa listan virheita. Tyhja lista = kelpaa.

    ⚠️ Jokainen tarkistus vastaa yhteen kysymykseen, ja niiden on oltava
    erillisia: «kentta puuttuu» ja «kentta on tyhja» nayttavat sivulla
    samalta (tyhja kohta), mutta ensimmainen on datavirhe ja toinen
    voi olla tarkoitus."""
    v = []
    luukut = data.get('doors')
    if not isinstance(luukut, list):
        virhe(v, 'doors puuttuu tai ei ole lista')
        return v
    if len(luukut) != 24:
        virhe(v, 'luukkuja on %d, pitaa olla 24' % len(luukut))

    paivat = []
    for o in luukut:
        n = o.get('door')
        paivat.append(n)
        tunnus = 'luukku %s' % n
        for kentta in ('title', 'story_text', 'math_problem', 'math_answer',
                       'math_explanation', 'unlock_clue', 'reveal_type'):
            if not str(o.get(kentta, '')).strip():
                virhe(v, '%s: %s puuttuu' % (tunnus, kentta))
        # Vastaus on kokonaisluku. Jos se joskus ei ole, sivun tarkistus on
        # muutettava samalla — siksi tama on virhe eika varoitus.
        try:
            int(str(o.get('math_answer', '')).strip())
        except ValueError:
            virhe(v, '%s: math_answer %r ei ole kokonaisluku'
                  % (tunnus, o.get('math_answer')))
        if o.get('reveal_type') not in ('image', 'minigame'):
            virhe(v, '%s: reveal_type %r' % (tunnus, o.get('reveal_type')))

    if sorted(x for x in paivat if isinstance(x, int)) != list(range(1, 25)):
        virhe(v, 'paivat eivat ole 1–24 tasan kerran: %r' % (paivat,))

    minipelit = sorted(o['door'] for o in luukut
                       if o.get('reveal_type') == 'minigame')
    if minipelit != MINIPELIT:
        virhe(v, 'minipeliluukut ovat %r, odotettiin %r' % (minipelit, MINIPELIT))
    return v


def kuvahakemisto():
    for p in KUVALAHTEET:
        if os.path.isdir(p):
            return p
    return None


def muunna_kuvat(data, lahdekansio, pakota=False):
    """PNG → webp. Palauttaa {paiva: tiedostonimi} niille jotka ovat valmiina.

    ⚠️ Puuttuva kuva EI ole virhe: 14 luukkua on viela placeholder-tilassa,
    ja sivun on toimittava ilman niita. Mutta «kuva puuttuu» ja «muunnos
    epaonnistui» pidetaan erillaan — jalkimmainen on virhe."""
    os.makedirs(KUVAKOHDE, exist_ok=True)
    kuvat, virheet, tehty, ohitettu = {}, [], 0, 0
    for o in data['doors']:
        if o.get('asset_status') != 'ready':
            continue
        paiva = o['door']
        nimi = 'luukku-%02d.webp' % paiva
        ulos = os.path.join(KUVAKOHDE, nimi)
        sisaan = None
        if lahdekansio:
            ehdokas = os.path.join(lahdekansio, 'door_%02d.png' % paiva)
            if os.path.isfile(ehdokas):
                sisaan = ehdokas
        if os.path.isfile(ulos) and not pakota:
            if sisaan is None or os.path.getmtime(ulos) >= os.path.getmtime(sisaan):
                kuvat[paiva] = nimi
                ohitettu += 1
                continue
        if sisaan is None:
            virheet.append('luukku %d: asset_status on ready, mutta '
                           'door_%02d.png puuttuu (%s)'
                           % (paiva, paiva, lahdekansio or 'ei kuvakansiota'))
            continue
        aja = ['cwebp', '-quiet', '-q', str(LAATU),
               '-resize', str(LEVEYS), '0', sisaan, '-o', ulos]
        try:
            subprocess.run(aja, check=True)
        except (OSError, subprocess.CalledProcessError) as e:
            virheet.append('luukku %d: cwebp epaonnistui: %s' % (paiva, e))
            continue
        kuvat[paiva] = nimi
        tehty += 1
    return kuvat, virheet, tehty, ohitettu


def kirjoita(data, kuvat):
    luukut = []
    for o in sorted(data['doors'], key=lambda x: x['door']):
        luukut.append({
            'paiva': o['door'],
            'otsikko': o['title'],
            'laji': o['reveal_type'],
            'kuva': kuvat.get(o['door']),          # None = ei viela kuvaa
            'hahmot': o.get('characters', []),
            'tarina': o['story_text'],
            'kysymys': o['math_problem'],
            'vastaus': int(str(o['math_answer']).strip()),
            'selitys': o['math_explanation'],
            'vihje': o['unlock_clue'],
            # ⚠️ `game_idea` on minipelin sisalto, `ui_hint` on muistiinpano
            # toteuttajalle («sopii canvas-pohjaiseen peliin»). Vain
            # edellinen kuuluu selaimeen.
            'peliajatus': o.get('game_idea') or None,
        })
    teksti = ('/* Generoitu: tyokalut/joulukalenteri.py. Ala muokkaa.\n'
              '   Lahde: sisalto/joulukalenteri-fi.json */\n'
              'window.LUUKUT = ' +
              json.dumps(luukut, ensure_ascii=False, indent=1) + ';\n')
    with open(KOHDE, 'w', encoding='utf-8') as f:
        f.write(teksti)
    return len(teksti)


def main():
    pakota = '--pakota' in sys.argv
    vain = '--vain-tarkista' in sys.argv

    with open(LAHDE, encoding='utf-8') as f:
        data = json.load(f)

    virheet = tarkista(data)
    for x in virheet:
        print('🔴 ' + x)
    print('Tarkistus: %s (24 luukkua, 8 kenttaa kussakin)'
          % ('🔴 %d virhetta' % len(virheet) if virheet else 'OK'))
    if virheet:
        return 1
    if vain:
        return 0

    kansio = kuvahakemisto()
    if kansio is None:
        print('⚠️  Kuvakansiota ei loytynyt. Etsitty:')
        for p in KUVALAHTEET:
            print('     ' + p)
    kuvat, kuvavirheet, tehty, ohitettu = muunna_kuvat(data, kansio, pakota)
    for x in kuvavirheet:
        print('🔴 ' + x)
    print('Kuvat: %d valmiina (%d muunnettu, %d ennallaan) · %d viela ilman kuvaa'
          % (len(kuvat), tehty, ohitettu, 24 - len(kuvat)))

    koko = kirjoita(data, kuvat)
    print('Kirjoitettu: %s (%.1f kt)'
          % (os.path.relpath(KOHDE, JUURI), koko / 1024.0))
    return 1 if kuvavirheet else 0


if __name__ == '__main__':
    sys.exit(main())
