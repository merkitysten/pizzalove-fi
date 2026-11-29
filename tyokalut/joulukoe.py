# -*- coding: utf-8 -*-
"""Toimiiko joulukalenteri — ja huomaisiko sen jos ei toimisi?

Kaksi osaa, ja ne kysyvat eri asiaa:

  1 DATA     `tyokalut/joulukalenteri.py --vain-tarkista` sisaltoa vasten
  2 SIVU     sivun oma `?koe=1` OIKEASSA SELAIMESSA, paattomana

⚠️ OSA 2 ON AINOA JOKA NAKEE NAKYMAN. Osa 1 lukee JSONia; se ei kerro
avautuuko luukku, kelpaako lapsen vastaus tai onko luukkuja laudalla 24.

⚠️ MUTAATIOT TEHDAAN KOPIOON `$TMPDIR`:ssa, EI TYOPUUHUN. `Merkitysten
kansio` on Google Driven kaksisuuntaisesti peilaama, ja mitattuna
(11.11.2026) Drive on palauttanut mutaation takaisin tiedostoon sekunteja
palautuksen jalkeen — jolloin koe on vihrea ja repo rikki.

⚠️ SELAIN AJETAAN HTTP:N YLI, EI `file://`:n. Sivu kayttaa localStoragea,
ja `file://`-alkuperassa se voi heittaa. Silloin koe mittaisi eri
ymparistoa kuin kayttaja.

Ajo:
    python3 tyokalut/joulukoe.py
    python3 tyokalut/joulukoe.py --mutaatiot     todista etta koe osaa pettaa
"""
import http.server
import os
import re
import shutil
import socket
import socketserver
import subprocess
import sys
import tempfile
import threading

TANNE = os.path.dirname(os.path.abspath(__file__))
JUURI = os.path.dirname(TANNE)
JOULU = os.path.join(JUURI, 'julkinen', 'joulu')
CHROME = os.environ.get(
    'CHROME', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome')


# ---------------------------------------------------------------- palvelin

class Hiljainen(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def palvele(kansio):
    """Palauttaa (portti, sulje). Portti 0 = kayttojarjestelma valitsee —
    ⚠️ kiintea portti osuisi toisen istunnon palvelimeen."""
    kasittelija = lambda *a, **k: Hiljainen(*a, directory=kansio, **k)
    palvelin = socketserver.TCPServer(('127.0.0.1', 0), kasittelija)
    palvelin.allow_reuse_address = True
    saie = threading.Thread(target=palvelin.serve_forever, daemon=True)
    saie.start()
    return palvelin.server_address[1], palvelin.shutdown


def aja_sivu(kansio, kysely=''):
    """Avaa sivun paattomassa Chromessa ja palauttaa #koetulos-tekstin.

    Kolme tilaa, ei kahta: teksti · None (koetta ei ajettu) · poikkeus."""
    portti, sulje = palvele(kansio)
    try:
        url = 'http://127.0.0.1:%d/index.html?koe=1%s' % (portti, kysely)
        komento = [CHROME, '--headless=new', '--disable-gpu', '--no-sandbox',
                   '--virtual-time-budget=4000', '--dump-dom', url]
        tulos = subprocess.run(komento, capture_output=True, text=True, timeout=90)
    finally:
        sulje()
    osuma = re.search(r'<pre id="koetulos"[^>]*>(.*?)</pre>', tulos.stdout, re.S)
    if not osuma:
        return None
    teksti = re.sub(r'<[^>]+>', '', osuma.group(1))
    return (teksti.replace('&amp;', '&').replace('&lt;', '<')
                  .replace('&gt;', '>').replace('&quot;', '"'))


def hiekka():
    """Kopio sivusta, jota saa rikkoa."""
    kansio = tempfile.mkdtemp(prefix='joulukoe-')
    kohde = os.path.join(kansio, 'joulu')
    shutil.copytree(JOULU, kohde)
    return kansio, kohde


def vaitteita(teksti):
    osuma = re.search(r'Ajettuja väitteitä:\s*(\d+)', teksti or '')
    return int(osuma.group(1)) if osuma else 0


# ---------------------------------------------------------------- osa 1

def osa1():
    virheet = []
    aja = [sys.executable, os.path.join(TANNE, 'joulukalenteri.py'),
           '--vain-tarkista']
    tulos = subprocess.run(aja, capture_output=True, text=True)
    if tulos.returncode != 0:
        virheet.append('sisalto ei lapaise tarkistusta:\n' + tulos.stdout.strip())
    print('Osa 1 · data: %s' % ('🔴' if virheet else 'OK'))
    for v in virheet:
        print('   ' + v)
    return virheet


# ---------------------------------------------------------------- osa 2

def osa2():
    virheet = []
    if not os.path.exists(CHROME):
        print('Osa 2 · sivu: EI MITATTAVISSA (Chromea ei loydy: %s)' % CHROME)
        return virheet, None
    teksti = aja_sivu(JOULU)
    if teksti is None:
        virheet.append('sivun itsetesti ei ajautunut lainkaan (#koetulos puuttuu)')
        print('Osa 2 · sivu: 🔴 itsetesti ei ajautunut')
        return virheet, None
    n = vaitteita(teksti)
    # ⚠️ Nolla vaitetta nayttaa lapimenolta. Se on oma virheensa.
    if n == 0:
        virheet.append('itsetesti ajoi 0 vaitetta — tyhja sarja ei ole lapimeno')
    if '✅' not in teksti:
        virheet.append('sivun itsetesti punainen:\n' + teksti.strip())
    print('Osa 2 · sivu: %s (%d vaitetta selaimessa)'
          % ('🔴' if virheet else 'OK', n))
    for v in virheet:
        print('   ' + v)
    return virheet, n


# ---------------------------------------------------------------- mutaatiot

MUTAATIOT = [
    # (nimi, tiedosto, vanha, uusi)
    ('vastauksen luku ottaa ENSIMMAISEN luvun viimeisen sijaan',
     'kalenteri.js',
     "return { tila: 'luku', arvo: parseInt(luvut[luvut.length - 1], 10) };",
     "return { tila: 'luku', arvo: parseInt(luvut[0], 10) };"),
    ('tyhja kentta luetaan samaksi kuin sanavastaus',
     'kalenteri.js',
     "if (!s) return { tila: 'tyhja' };",
     "if (!s) return { tila: 'ei-lukua' };"),
    ('luukkujen paikkoja on 23',
     'kalenteri.js',
     "[41.2, 50], [50.4, 47], [59.8, 50.5], [69.0, 47.5]",
     "[41.2, 50], [50.4, 47], [59.8, 50.5]"),
    ('yhden luukun vastaus ei ole luku',
     'luukut.js',
     '"vastaus": 4,',
     '"vastaus": "4",'),
    ('lukossa oleva luukku avautuu liian aikaisin',
     'kalenteri.js',
     "return n.getMonth() === 11 && n.getDate() >= paiva;",
     "return true;"),
]


def mutaatiot():
    if not os.path.exists(CHROME):
        print('Mutaatiot: EI MITATTAVISSA (Chromea ei loydy)')
        return []
    virheet = []
    for nimi, tiedosto, vanha, uusi in MUTAATIOT:
        kansio, kohde = hiekka()
        try:
            polku = os.path.join(kohde, tiedosto)
            with open(polku, encoding='utf-8') as f:
                s = f.read()
            # ⚠️ Mutaatio joka ei muuta mitaan lapaisee aina. Ankkurin on
            # osuttava TASAN KERRAN, tai koe mittaa omaa hakuaan.
            if s.count(vanha) != 1:
                virheet.append('%s: ankkuri osuu %d kertaa, ei kerran'
                               % (nimi, s.count(vanha)))
                continue
            with open(polku, 'w', encoding='utf-8') as f:
                f.write(s.replace(vanha, uusi, 1))
            teksti = aja_sivu(kohde)
            if teksti is None:
                print('   ✓ %s (sivu kaatui — huomattiin)' % nimi)
                continue
            if '✅' in teksti:
                virheet.append('MUTAATIO EI HUOMATTU: ' + nimi)
                print('   🔴 %s' % nimi)
            else:
                print('   ✓ %s' % nimi)
        finally:
            shutil.rmtree(kansio, ignore_errors=True)
    print('Mutaatiot: %s (%d)'
          % ('🔴 %d' % len(virheet) if virheet else 'OK', len(MUTAATIOT)))
    return virheet


def main():
    virheet = list(osa1())
    v2, _ = osa2()
    virheet += v2
    if '--mutaatiot' in sys.argv:
        virheet += mutaatiot()
    print('\nJoulukoe: %s' % ('🔴 %d virhetta' % len(virheet) if virheet else 'OK'))
    return 1 if virheet else 0


if __name__ == '__main__':
    sys.exit(main())
