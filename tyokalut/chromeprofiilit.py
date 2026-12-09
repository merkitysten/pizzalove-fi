#!/usr/bin/env python3
"""Paattoman Chromen valiaikaiset profiilit — eristys ja siivous (4.12.2026).

    python3 tyokalut/chromeprofiilit.py            itsetesti (tilapaishakemistossa)
    python3 tyokalut/chromeprofiilit.py --siivoa    poista yli 10 min vanhat oikeasta hakemistosta

Sisaltaa myos `tulosta_pdf()`, koska PDF:n tulostus on sama kaynnistys.

🔴 MITATTU 9.12.2026, Chrome 158.0.8127.108 tamalla Macilla: `--print-to-pdf`
kirjoittaa PDF:n oikein ja **poistuu silti aina rc=2**
(«Teardown watchdog expired; recording dump and terminating»). Kolme ajoa samasta
sivusta: rc=2, 13 385 tavua, `%PDF-` … `%%EOF` joka kerta — tiedosto on ehja.
⚠️ Ja rc=2 tulee MYOS silloin kun mitaan ei synny (puuttuva sivu, kirjoituskielto),
joten **paluuarvo ei erota onnistumista epaonnistumisesta tassa Chromessa.**
Erottava signaali on tiedosto itse: olemassa, alkaa `%PDF-`, paattyy `%%EOF`.
Epaonnistuessa tiedostoa ei ole lainkaan.

⛔ ALA KAYTA `check=True`a suoraan: silloin jokainen ajo kaatuu Macilla. ⛔ Ala myoskaan
jata paluuarvoa kokonaan huomiotta: silloin tyhja tai katkennut PDF menisi lapi hiljaa.

📐 MITATTU 4.12.2026: `~/Library/Caches/Google/Chrome-headless/` oli **19 Gt ja 1 697**
`scoped_dir*`-hakemistoa 30.11. alkaen, ja **levy tayttyi** (vapaana 264 Mt) kesken P57:n —
Bash ei enaa kaynnistanyt komentoja. Jokainen paaton kaynnistys jattaa yhden profiilin eika
Chrome poista sita. Mitattu kolmella kaynnistystavalla, Chrome 158:
`--headless --dump-dom` · `--headless --print-to-pdf` · `--headless=new --dump-dom`
— **jokainen jattaa tasan yhden.** Vanha `--headless` ei siis ole turvallisempi kuin uusi.

⚠️ KORJAUS ON ERISTYS, EI VAIN SIIVOUS — ja se mitattiin, koska norsu-siten
`tools/chromeprofiilit.py` kieltaa `--user-data-dir`in (⛔, mitattu 31.8.2026:
*ensikaynnistys ylitti 45 s budjetin*). **Tanaan se ei toistu.** Sama sivu, puhdas
hakemisto, kolme ajoa kumpaakin:

    ilman --user-data-dir     3,45 s · 4,04 s · 3,59 s   → +1 profiili joka ajo
    oma profiilihakemisto     0,49 s · 1,08 s · 0,52 s   → 0 profiilia, oma 2,8 Mt

⚠️ SISARKOPIOT: sama tiedosto on `pizzaparty/` ja `norsu-site/tools/` -kansioissa.
Ne ovat ERI REPOJA eika yhteista asennusta ole, joten kopio per repo on
tarkoituksellinen — mutta **kopio per tiedosto saman repon sisalla ei ole.**
Jos korjaat taman, korjaa kaikki kolme.

Oma profiili on siis **noin viisi kertaa nopeampi** eika jata jalkea, ja `--dump-dom` antaa
tavun tarkkuudella saman DOMin (`cmp`, 3/3). Alla oleva `ajo()` tekee molemmat.

⛔ SIIVOUS EI RIITA YKSINAAN, vaikka se jaa: se ajetaan kaynnistyksen EDELLA, joten
**viimeisen ajon profiilit jaavat seuraavaan ajoon asti.** Mitattu samana paivana P57:n
mutaatiosarjan jalkeen: 78 kpl, 1,3 Gt, 1–6 h vanhoja, odottamassa seuraavaa koetta.

⚠️ SIIVOUS VAIN YLI 10 MIN VANHOILLE. Toinen istunto voi ajaa koetta samaan aikaan, ja sen
kaynnissa olevan Chromen profiili on tuore. Oman profiilin poisto ei tarvitse ikarajaa:
se poistetaan vasta kun Chrome on jo paattynyt, eika kukaan muu tieda sen nimea.
"""
import contextlib
import os
import subprocess
import shutil
import sys
import tempfile
import time

HAKEMISTO = os.path.expanduser('~/Library/Caches/Google/Chrome-headless')
IKA_S = 600

_kerrottu = False
_poistettu_tavut = 0


def siivoa(hakemisto=HAKEMISTO, ika_s=IKA_S, nyt=None):
    """Poistaa yli `ika_s` sekuntia vanhat `scoped_dir*`-hakemistot. → (kpl, tavut).

    Ei kaada koetta: puuttuva hakemisto tai poistumaton profiili ohitetaan.
    """
    global _kerrottu, _poistettu_tavut
    nyt = time.time() if nyt is None else nyt
    try:
        nimet = os.listdir(hakemisto)
    except OSError:
        return 0, 0
    kpl = 0
    tavut = 0
    for nimi in nimet:
        if not nimi.startswith('scoped_dir'):
            continue
        polku = os.path.join(hakemisto, nimi)
        try:
            if nyt - os.path.getmtime(polku) < ika_s:
                continue
        except OSError:
            continue
        koko = _koko(polku)
        shutil.rmtree(polku, ignore_errors=True)
        if not os.path.exists(polku):
            kpl += 1
            tavut += koko
    if hakemisto == HAKEMISTO:
        _poistettu_tavut += tavut
        if _poistettu_tavut > 1e9 and not _kerrottu:
            _kerrottu = True
            print('Chrome-profiilit: siivottu %.1f Gt hylattyja paattoman '
                  'selaimen profiileja' % (_poistettu_tavut / 1e9))
    return kpl, tavut


def _koko(polku):
    tavut = 0
    for juuri, _, tiedostot in os.walk(polku):
        for t in tiedostot:
            try:
                tavut += os.path.getsize(os.path.join(juuri, t))
            except OSError:
                pass
    return tavut


@contextlib.contextmanager
def ajo(siivoa_ensin=True):
    """Yksi paaton Chrome-kaynnistys ilman jalkea. → lisattavat liput.

        with chromeprofiilit.ajo() as liput:
            subprocess.run([CHROME, '--headless', *liput, '--dump-dom', url])

    Siivoaa ensin muiden ajojen hylkaamat (ikarajan takana) ja antaa taman ajon
    omaksi profiiliksi tuoreen hakemiston, joka poistetaan lopussa — myos silloin
    kun Chrome kaatuu tai aikakatkaistaan.
    """
    if siivoa_ensin:
        siivoa()
    oma = tempfile.mkdtemp(prefix='chrome-profiili-')
    try:
        yield ['--user-data-dir=' + oma]
    finally:
        shutil.rmtree(oma, ignore_errors=True)


def tulosta_pdf(chrome, liput, pdf, aikakatko=300):
    """Yksi paaton Chrome-ajo, joka tulostaa PDF:n. Palauttaa PDF:n polun.

        chromeprofiilit.tulosta_pdf(CHROME, ['--no-pdf-header-footer', url], kohde)

    `liput` ovat Chromen omat liput ja URL; `--headless`, `--disable-gpu`,
    profiili ja `--print-to-pdf` tulevat tasta. Ks. moduulin alun mittaus:
    paluuarvo ei kerro tassa Chromessa mitaan, joten tulos luetaan tiedostosta.
    """
    if os.path.exists(pdf):
        os.unlink(pdf)
    with ajo() as profiili:
        try:
            t = subprocess.run([chrome, '--headless', '--disable-gpu', *profiili,
                                '--print-to-pdf=' + pdf, *liput],
                               capture_output=True, timeout=aikakatko)
        except subprocess.TimeoutExpired:
            raise SystemExit('🔴 Chrome ei valmistunut %d sekunnissa: %s' % (aikakatko, pdf))
    syy = pdf_puute(pdf)
    if syy:
        virhe = (t.stderr or b'').decode('utf-8', 'replace').strip().splitlines()
        raise SystemExit('🔴 PDF ei syntynyt (%s, Chrome rc=%d): %s\n   %s'
                         % (syy, t.returncode, pdf, '\n   '.join(virhe[-3:])))
    return pdf


def pdf_puute(pdf):
    """None, jos PDF on ehja; muuten lyhyt syy. Erotteluperuste, ks. moduulin alku."""
    try:
        with open(pdf, 'rb') as f:
            alku = f.read(5)
            f.seek(0, os.SEEK_END)
            koko = f.tell()
            f.seek(max(0, koko - 1024))
            loppu = f.read()
    except OSError:
        return 'ei tiedostoa'
    if alku != b'%PDF-':
        return 'ei ala %PDF-'
    if b'%%EOF' not in loppu:
        return 'ei paaty %%EOF:iin'
    return None


def itsetesti():
    """Vanha lahtee, tuore jaa, muu kuin profiili jaa, oma profiili ei jata jalkea."""
    juuri = tempfile.mkdtemp(prefix='pl-chromeprofiilit-')
    tulos = {}
    try:
        vanha = os.path.join(juuri, 'scoped_dirVANHA')
        tuore = os.path.join(juuri, 'scoped_dirTUORE')
        muu = os.path.join(juuri, 'Default')
        for d in (vanha, tuore, muu):
            os.makedirs(os.path.join(d, 'sisalla'))
            with open(os.path.join(d, 'sisalla', 'x'), 'wb') as f:
                f.write(b'0' * 1000)
        hetki = time.time()
        for d in (vanha, muu):
            os.utime(d, (hetki - IKA_S - 60, hetki - IKA_S - 60))
        kpl, tavut = siivoa(juuri, nyt=hetki)
        tulos['vanha poistui'] = not os.path.exists(vanha)
        tulos['tuore jai (kaynnissa oleva ajo)'] = os.path.isdir(tuore)
        tulos['muu kuin profiili jai'] = os.path.isdir(muu)
        tulos['maara 1'] = kpl == 1
        tulos['koko mitattiin'] = tavut >= 1000
        tulos['puuttuva hakemisto -> 0'] = siivoa(os.path.join(juuri, 'ei-ole')) == (0, 0)

        # ajo(): oma profiili syntyy, nakyy lipussa ja katoaa lopussa
        with ajo(siivoa_ensin=False) as liput:
            tulos['yksi lippu'] = len(liput) == 1
            polku = liput[0].split('=', 1)[1]
            tulos['oma profiili on olemassa'] = os.path.isdir(polku)
        tulos['oma profiili poistui'] = not os.path.exists(polku)

        # ja poistuu myos poikkeuksen kautta
        try:
            with ajo(siivoa_ensin=False) as liput:
                polku2 = liput[0].split('=', 1)[1]
                raise RuntimeError('koe')
        except RuntimeError:
            pass
        tulos['poistuu myos poikkeuksessa'] = not os.path.exists(polku2)

        # pdf_puute(): ehja lapi, kolme vikaa kiinni (tulosta_pdf nojaa tahan)
        ehja = os.path.join(juuri, 'ehja.pdf')
        with open(ehja, 'wb') as f:
            f.write(b'%PDF-1.4\n' + b'x' * 2000 + b'\n%%EOF\n')
        tulos['ehja pdf lapi'] = pdf_puute(ehja) is None
        katkennut = os.path.join(juuri, 'katkennut.pdf')
        with open(katkennut, 'wb') as f:
            f.write(b'%PDF-1.4\n' + b'x' * 2000)
        tulos['katkennut pdf kiinni'] = pdf_puute(katkennut) == 'ei paaty %%EOF:iin'
        vaara = os.path.join(juuri, 'vaara.pdf')
        with open(vaara, 'wb') as f:
            f.write(b'<html>virhesivu</html>')
        tulos['html pdf:n nimella kiinni'] = pdf_puute(vaara) == 'ei ala %PDF-'
        tulos['puuttuva pdf kiinni'] = pdf_puute(os.path.join(juuri, 'ei.pdf')) == 'ei tiedostoa'
        tyhja = os.path.join(juuri, 'tyhja.pdf')
        open(tyhja, 'wb').close()
        tulos['tyhja pdf kiinni'] = pdf_puute(tyhja) == 'ei ala %PDF-'
    finally:
        shutil.rmtree(juuri, ignore_errors=True)
    for nimi, ok in tulos.items():
        print('  %s %s' % ('OK' if ok else 'VIRHE', nimi))
    return 0 if all(tulos.values()) else 1


if __name__ == '__main__':
    if '--siivoa' in sys.argv:
        kpl, tavut = siivoa()
        print('  poistettu %d vanhaa profiilia (%.0f Mt) — %s'
              % (kpl, tavut / 1e6, HAKEMISTO))
        sys.exit(0)
    sys.exit(itsetesti())
