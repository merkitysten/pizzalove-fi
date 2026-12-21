#!/usr/bin/env python3
"""Kuvakirjan PDF värityskuvineen (P10, Marko 21.12.2026).

    python3 tyokalut/kirjapdf.py              tekee julkisen PDF:n
    python3 tyokalut/kirjapdf.py --ulos=P.pdf  koe-PDF muualle; julkiseen ei kosketa

Marko 21.12.2026: «se kuvakirja saisi olla ihan omansa selattava kirja,
jonka voisi myös halutessaan tulostaa. Lisäksi tulostettava pdf, jossa
värityskuvat olisi kiva lisä.»

PDF on selaimen oma tuloste sivusta `kirja.html?pdf=1&kaikki=1`: sama
kirja kuin ruudulla, kaikki 24 luukkua, ja jokaisen luukun perässä sen
värityskuva omalla A4-arkillaan. Ei lapsen tietoja (toive, kuittaukset):
PDF on sama kaikille, ja kuittaus on tarinan oma jatko.

⚠️ KIRJA TEHDÄÄN OSINA JA LIITETÄÄN YHTEEN. 📐 Mitattu 21.12.2026: yhtenä
selaintulosteena PDF oli 166 Mt. Chrome teki jokaisesta webp-kuvasta
häviöttömän kuvan (päiväkuva 3,25 Mt), ja värityskuva vei 330 kt, vaikka
valmis 1-bittinen arkki `varityskuvat/luukku-NN.pdf` on 44 kt. Siksi:
  1. päivä-, jälkeen- ja kansikuvat JPEG-kopioiksi (`magick`), sillä
     JPEG kulkee PDF:ään sellaisenaan;
  2. kansi, jokainen luukku ja Tekijät omaksi PDF:kseen (`&osa=`);
  3. `pdfunite` liittää osat ja valmiit värityskuva-arkit järjestykseen.
`magick` ja `pdfunite` ovat Homebrew'sta (imagemagick, poppler). Työkalu
pysähtyy selvään virheeseen, jos niitä ei ole.

Julkinen ajo kirjoittaa kolme asiaa:
  julkinen/joulu/kirja/joulupizzan-salaisuus.pdf   itse kirja
  julkinen/joulu/kirja/lahde.json                  minkä sisällön kirja kertoo
  kirja.html:n `data-leima`                        PDF:n tiiviste osoitteen leimaksi

⚠️ `data-leima` ON MYÖS «PDF ON OLEMASSA» -MERKKI. Kirjasivu näyttää
latauslinkin vain, kun leima on (ja luukku 24 on auennut). Ilman leimaa
sivun pitäisi kysyä palvelimelta, onko tiedosto olemassa, ja puuttuva
tiedosto näkyisi jokaisen lukijan konsolissa 404-virheenä.

⚠️ `lahde.json` ON VANHENEMISEN VARTIJA. Joulukoe laskee saman leiman
nykyisestä tarinasta ja kuvista; jos ne eroavat, PDF kertoo vanhaa
tarinaa. Ennen jouluaattoa se on 🟡 (linkki ei vielä näy), aatosta alkaen 🔴.
Asettelu (CSS) ei kuulu leimaan: tyylin hienosäätö ei saa vaatia 20 Mt:n
uutta PDF:ää repoon.
"""
import concurrent.futures
import hashlib
import http.server
import json
import os
import re
import shutil
import socketserver
import subprocess
import sys
import tempfile
import threading

import chromeprofiilit

TANNE = os.path.dirname(os.path.abspath(__file__))
JUURI = os.path.dirname(TANNE)
JULKINEN = os.path.join(JUURI, 'julkinen')
SIVU = os.path.join(JULKINEN, 'joulu')
KANSIO = os.path.join(SIVU, 'kirja')
PDF = os.path.join(KANSIO, 'joulupizzan-salaisuus.pdf')
LAHDE = os.path.join(KANSIO, 'lahde.json')
KIRJA_HTML = os.path.join(SIVU, 'kirja.html')
CHROME = os.environ.get(
    'CHROME', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome')
MAGICK = shutil.which('magick') or '/opt/homebrew/bin/magick'
PDFUNITE = shutil.which('pdfunite') or '/opt/homebrew/bin/pdfunite'
# Päiväkuva tulostuu 72 mm leveänä (kirja.html): 720 px = 254 dpi.
# 📐 Luukun 5 kuva: 900 px q72 369 kt, 720 px q80 307 kt, 600 px q80 232 kt.
JPG_LEVEYS = 720
JPG_LAATU = 80


def tarina(sivu=SIVU):
    with open(os.path.join(sivu, 'tarina.js'), encoding='utf-8') as f:
        s = f.read()
    return json.loads(s[s.index('{'):s.rindex('}') + 1])


def _tiiviste(polku):
    try:
        with open(polku, 'rb') as f:
            return hashlib.sha256(f.read()).hexdigest()[:12]
    except OSError:
        return None


def kirjan_kuvat(t):
    """Luukkujen kuvakehysten kuvat kirjan järjestyksessä: päiväkuva,
    jälkeen-kuva ja P142:n toinen jälkeen-kuva (luukku 22). ⚠️ Yksi lista
    kahdelle käyttäjälle: puuttuva JPEG-kopio olisi PDF:ssä tyhjä kehys."""
    kuvat = []
    for l in t['luukut']:
        vaihto = l.get('kuvanvaihto') or {}
        kuvat += [k for k in (l.get('kuva'), l.get('kuvaJalkeen'), vaihto.get('kuva')) if k]
    return kuvat


def lahdeleima(sivu=SIVU):
    """Minkä sisällön PDF kertoo: tarina, paikkamerkkien oletukset ja kirjan
    kuvat. Sama funktio laskee leiman PDF:ää tehdessä ja joulukokeessa."""
    t = tarina(sivu)
    kuvat = {}
    for nimi in ['otsikko.webp', 'vaihe-1.webp'] + kirjan_kuvat(t):
        kuvat[nimi] = _tiiviste(os.path.join(sivu, 'kuvat', nimi))
    sisalto = {
        'luukut': t['luukut'],
        'paikkamerkit': t['paikkamerkit'],
        'taytteet': t['taytteet'],
        'varitysleimat': {k: v for k, v in t.get('varitysleimat', {}).items()
                          if k.startswith('iso-')},
        'kuvat': kuvat,
    }
    raaka = json.dumps(sisalto, sort_keys=True, ensure_ascii=False).encode('utf-8')
    return hashlib.sha256(raaka).hexdigest()[:12]


def pdf_leima(polku=PDF):
    return _tiiviste(polku)


def html_leima(polku=KIRJA_HTML):
    """kirja.html:n `data-leima` (tyhjä = PDF:ää ei ole julkaistu)."""
    with open(polku, encoding='utf-8') as f:
        osuma = re.search(r'id="pdf"[^>]*data-leima="([^"]*)"', f.read(), re.S)
    return osuma.group(1) if osuma else None


def kirjoita_html_leima(leima, polku=KIRJA_HTML):
    with open(polku, encoding='utf-8') as f:
        s = f.read()
    uusi, maara = re.subn(r'(id="pdf"[^>]*data-leima=")[^"]*(")',
                          lambda m: m.group(1) + leima + m.group(2), s, flags=re.S)
    if maara != 1:
        raise SystemExit('🔴 kirja.html: data-leima-kohtaa ei löydy tasan kerran (%d)' % maara)
    with open(polku, 'w', encoding='utf-8') as f:
        f.write(uusi)


class _Hiljainen(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


class _Palvelin(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True


def rakenne(polku):
    """Sivut, kuvat ja täysikokoiset värityskuvat PDF:stä (karkea luku)."""
    with open(polku, 'rb') as f:
        raaka = f.read()
    return {
        'tavuja': len(raaka),
        'sivuja': len(re.findall(rb'/Type\s*/Page[^s]', raaka)),
        'kuvia': len(re.findall(rb'/Subtype\s*/Image', raaka)),
        'varityskuvia': len(re.findall(rb'/Width\s+2480\b', raaka)),
    }


def _jpg(lahde, kohde, leveys):
    subprocess.run([MAGICK, lahde, '-resize', '%dx>' % leveys, '-strip',
                    '-sampling-factor', '4:2:0', '-quality', str(JPG_LAATU), kohde],
                   check=True, capture_output=True, timeout=120)


def palvelujuuri(t):
    """Väliaikainen palvelujuuri: `julkinen/` linkkeinä + `joulu/pdfkuvat/`.
    ⚠️ Oikeaan kansioon ei kirjoiteta mitään: se on Driven peilaama ja
    useamman istunnon yhteinen."""
    juuri = tempfile.mkdtemp(prefix='kirjapdf-')
    for nimi in os.listdir(JULKINEN):
        if nimi != 'joulu':
            os.symlink(os.path.join(JULKINEN, nimi), os.path.join(juuri, nimi))
    joulu = os.path.join(juuri, 'joulu')
    os.mkdir(joulu)
    for nimi in os.listdir(SIVU):
        os.symlink(os.path.join(SIVU, nimi), os.path.join(joulu, nimi))
    kuvat = os.path.join(joulu, 'pdfkuvat')
    os.mkdir(kuvat)
    tyot = [('vaihe-1.webp', 1100)] + [(k, JPG_LEVEYS) for k in kirjan_kuvat(t)]
    with concurrent.futures.ThreadPoolExecutor(4) as pool:
        list(pool.map(lambda x: _jpg(os.path.join(SIVU, 'kuvat', x[0]),
                                     os.path.join(kuvat, x[0][:-5] + '.jpg'), x[1]), tyot))
    return juuri


def tee(ulos, budjetti=30000):
    """Tekee kirjan PDF:ksi. Palauttaa `rakenne()`n."""
    for ohjelma, paketti in ((MAGICK, 'imagemagick'), (PDFUNITE, 'poppler')):
        if not os.path.exists(ohjelma):
            raise SystemExit('🔴 %s puuttuu: brew install %s' % (ohjelma, paketti))
    os.makedirs(os.path.dirname(os.path.abspath(ulos)), exist_ok=True)
    t = tarina()
    juuri = palvelujuuri(t)
    osat = os.path.join(juuri, '_osat')
    os.mkdir(osat)
    # ⚠️ Palvellaan juurta, ei `joulu/`a: kirjasin on `../fontit/`issa.
    kasittelija = lambda *a, **k: _Hiljainen(*a, directory=juuri, **k)
    palvelin = _Palvelin(('127.0.0.1', 0), kasittelija)
    threading.Thread(target=palvelin.serve_forever, daemon=True).start()
    try:
        portti = palvelin.server_address[1]

        def osa(nimi):
            kohde = os.path.join(osat, nimi + '.pdf')
            url = ('http://127.0.0.1:%d/joulu/kirja.html?pdf=1&jpg=1&kaikki=1&osa=%s'
                   % (portti, nimi))
            # 📐 21.12.2026: yksi osa tulostuu noin 1,5 sekunnissa, mutta
            # neljän rinnakkaisen Chromen ajossa yksi (luukku 13) jäi
            # jumiin koko 300 s:n aikarajaksi; yksinään sama osa meni läpi
            # kolmesti peräkkäin. Siksi lyhyt aikaraja ja yksi uusinta.
            for yritys in (1, 2):
                try:
                    chromeprofiilit.tulosta_pdf(
                        CHROME, ['--no-pdf-header-footer',
                                 '--virtual-time-budget=%d' % budjetti, url],
                        kohde, aikakatko=60)
                    return kohde
                except SystemExit as e:
                    if yritys == 2:
                        raise
                    print('   🟡 osa %s: %s — uusitaan' % (nimi, e))

        nimet = ['kansi'] + [str(l['paiva']) for l in t['luukut']] + ['tekijat']
        with concurrent.futures.ThreadPoolExecutor(3) as pool:
            valmiit = dict(zip(nimet, pool.map(osa, nimet)))
        jarjestys = [valmiit['kansi']]
        for l in t['luukut']:
            jarjestys.append(valmiit[str(l['paiva'])])
            arkki = os.path.join(SIVU, 'varityskuvat', 'luukku-%02d.pdf' % l['paiva'])
            if not os.path.exists(arkki):
                raise SystemExit('🔴 värityskuva puuttuu: %s' % arkki)
            jarjestys.append(arkki)
        jarjestys.append(valmiit['tekijat'])
        if os.path.exists(ulos):
            os.unlink(ulos)
        subprocess.run([PDFUNITE] + jarjestys + [ulos], check=True,
                       capture_output=True, timeout=300)
    finally:
        palvelin.shutdown()
        palvelin.server_close()
        shutil.rmtree(juuri, ignore_errors=True)
    puute = chromeprofiilit.pdf_puute(ulos)
    if puute:
        raise SystemExit('🔴 yhdistetty PDF ei ole ehjä: %s' % puute)
    return rakenne(ulos)


def tarkista(r, luukkuja):
    virheet = []
    if r['varityskuvia'] != luukkuja:
        virheet.append('värityskuvia %d, odotus %d' % (r['varityskuvia'], luukkuja))
    # Kansi + vähintään sivu luukkua kohden + värityskuvat + Tekijät.
    if r['sivuja'] < 2 + 2 * luukkuja:
        virheet.append('sivuja vain %d' % r['sivuja'])
    return virheet


def main():
    ulos = None
    for a in sys.argv[1:]:
        if a.startswith('--ulos='):
            ulos = os.path.abspath(a.split('=', 1)[1])
    if not os.path.exists(CHROME):
        raise SystemExit('🔴 Chromea ei löydy: %s' % CHROME)
    luukkuja = len(tarina()['luukut'])
    kohde = ulos or PDF
    r = tee(kohde)
    print('PDF: %s\n   %d sivua, %d kuvaa (%d värityskuvaa), %.1f Mt'
          % (kohde, r['sivuja'], r['kuvia'], r['varityskuvia'], r['tavuja'] / 1e6))
    virheet = tarkista(r, luukkuja)
    if virheet:
        for v in virheet:
            print('   🔴 ' + v)
        raise SystemExit(1)
    if ulos:
        print('   Koe-PDF: julkiseen kirjaan ei koskettu.')
        return
    with open(LAHDE, 'w', encoding='utf-8') as f:
        json.dump({'lahde': lahdeleima(), 'pdf': pdf_leima(),
                   'sivuja': r['sivuja'], 'tavuja': r['tavuja']},
                  f, ensure_ascii=False, indent=2)
        f.write('\n')
    kirjoita_html_leima(pdf_leima())
    print('   lahde.json ja kirja.html:n data-leima päivitetty (%s).' % pdf_leima())


if __name__ == '__main__':
    main()
