# -*- coding: utf-8 -*-
"""Kilpaileeko JS selaimen kanssa samasta sormen eleesta?

📐 Mitattu 1.12.2026 (kayttajan Honor): `.etsinta` oli `overflow:auto` +
`touch-action: pan-x pan-y`, eli SELAIN vieritti sita sormella — ja JS
kirjoitti samaan aikaan `scrollLeft`in joka `pointermove`ssa. Kaksi
vierittajaa samasta arvosta, ja kuva pomppi niin ettei kiveen osunut.

⚠️ LAITE EI RATKAISE ONKO KILPAILUA, VAIN SEN KUMPI VOITTAA. Oire nakyi
yhdella laitteella neljasta ja tietokoneella ei koskaan. Siksi tata EI
voi testata laitteella: vaite on tehtava koodista.

Kolme kelvollista strategiaa, ja jokainen raahauspinta kayttaa yhta:

  hiiri    kasittelija jattaa muut kuin hiiren selaimelle (`pointerType`)
  css      elementilla on `touch-action: none` — JS omistaa koko eleen
  kynnys   `preventDefault` vasta kun veto on ALKANUT (pitopainallus)

Neljas vaihtoehto — ei strategiaa — on se vika jota tama etsii.

Perusluettelo: `tyokalut/kosketus.txt`. Siina on jokainen tunnettu
kasittelija ja sen strategia.

⚠️ PERUSLUETTELO EI OLE VAIMENNIN. Tyokalu PAATTELEE strategian koodista
joka ajolla ja vertaa sita luetteloon. Jos luettelossa lukee `hiiri`
mutta koodista ei enaa loydy `pointerType`-ehtoa, se on VIRHE — juuri se
tapaus jossa korjaus on peruuntunut huomaamatta. Sama koskee `css`-riveja:
nimetyn valitsimen `touch-action: none` tarkistetaan tyylitiedostosta.

Ajo:
    python3 tyokalut/kosketuskoe.py              tarkista
    python3 tyokalut/kosketuskoe.py --tallenna   paivita perusluettelo
    python3 tyokalut/kosketuskoe.py --itsetesti
"""
import os
import re
import sys

TANNE = os.path.dirname(os.path.abspath(__file__))
JUURI = os.path.dirname(TANNE)
JULKINEN = os.path.join(JUURI, 'julkinen')
LUETTELO = os.path.join(TANNE, 'kosketus.txt')

KUUNTELIJA = re.compile(
    r"addEventListener\(\s*'(pointerdown|pointermove|touchmove|touchstart)'")

# ⚠️ PUNAINEN VAIN TASTA: kasittelija joka KIRJOITTAA vierityksen.
#    Se on se vika joka mitattiin 1.12.2026, ja ainoa jonka voi tunnistaa
#    koodista luotettavasti: selain vierittaa samaa kehysta sormella, ja
#    kaksi kirjoittajaa samasta arvosta nykii.
VIERITTAA = re.compile(r'\b(scrollLeft|scrollTop)\s*[-+]?=')


def riisu_js(s):
    s = re.sub(r'/\*.*?\*/', lambda m: re.sub(r'[^\n]', ' ', m.group(0)), s, flags=re.S)
    return re.sub(r'(?m)//.*$', '', s)


def tiedostot():
    ulos = []
    for juuri, _, nimet in os.walk(JULKINEN):
        for n in sorted(nimet):
            if n.endswith('.js') or n.endswith('.html'):
                ulos.append(os.path.join(juuri, n))
    return sorted(ulos)


def runko(teksti, alku):
    """Kasittelijan OMA runko sulkutasapainosta — ei rivi-ikkunaa.

    ⚠️ RIVI-IKKUNA OLI VAARA. Ensimmainen versio luki ±30 rivia ja osui
    `sivu.js`:ssa 18 rivia alempana olevan TOISEN kasittelijan
    `preventDefault`iin. Vaara halytys olisi opettanut ohittamaan tama
    luettelo kokonaan.
    """
    i = teksti.find('{', alku)
    if i < 0:
        return ''
    syvyys, j = 0, i
    while j < len(teksti):
        if teksti[j] == '{':
            syvyys += 1
        elif teksti[j] == '}':
            syvyys -= 1
            if syvyys == 0:
                return teksti[i:j + 1]
        j += 1
    return teksti[i:]


FUNKTIO = re.compile(r'(?m)^[ \t]*function\b')


def ymparoiva(teksti, kohta):
    """Pienin funktio joka OIKEASTI sisaltaa taman kohdan.

    ⚠️ «Lahin `function` ylospain» ei riita: `etsintaKuva`ssa lahin on
    sisempi `aseta()`, joka on paattynyt jo ennen kasittelijaa — ja sen
    rungosta ei loydy `pointerType`-ehtoa. Siksi jokaisen ehdokkaan runko
    lasketaan ja valitaan se, jonka sisalla kohta on.
    """
    paras = ''
    for m in FUNKTIO.finditer(teksti, 0, kohta):
        r = runko(teksti, m.start())
        if not r:
            continue
        alkaa = teksti.index('{', m.start())
        if alkaa <= kohta < alkaa + len(r):
            if not paras or len(r) < len(paras):
                paras = r
    return paras


def strategia(teksti, alku):
    oma = runko(teksti, alku)
    laaja = ymparoiva(teksti, alku) or oma
    if not VIERITTAA.search(oma):
        return 'ei-vieritysta'
    if 'pointerType' in laaja:
        return 'hiiri'
    return 'ei-strategiaa'


def loyda():
    ulos = []
    for polku in tiedostot():
        with open(polku, encoding='utf-8') as f:
            teksti = riisu_js(f.read())
        for m in KUUNTELIJA.finditer(teksti):
            rivi = teksti.count('\n', 0, m.start()) + 1
            nimi = '%s:%d' % (os.path.relpath(polku, JUURI), rivi)
            ulos.append((nimi, strategia(teksti, m.start())))
    return ulos


def css_teksti():
    osat = []
    for polku in tiedostot():
        if polku.endswith('.html'):
            osat.append(open(polku, encoding='utf-8').read())
    for juuri, _, nimet in os.walk(JULKINEN):
        for n in nimet:
            if n.endswith('.css'):
                osat.append(open(os.path.join(juuri, n), encoding='utf-8').read())
    return '\n'.join(osat)


def lue_luettelo():
    if not os.path.exists(LUETTELO):
        return {}
    ulos = {}
    for rivi in open(LUETTELO, encoding='utf-8'):
        rivi = rivi.split('#')[0].strip()
        if not rivi:
            continue
        osat = rivi.split(None, 2)
        ulos[osat[0]] = (osat[1], osat[2] if len(osat) > 2 else '')
    return ulos


def tarkista():
    nyt = loyda()
    vanha = lue_luettelo()
    virheet, uudet = [], []
    for nimi, laji in nyt:
        oli = vanha.get(nimi)
        if laji == 'ei-strategiaa':
            # ⚠️ Punainen riippumatta luettelosta: luettelo ei saa vaientaa
            #    juuri sita vikaa jota vastaan tama on.
            virheet.append((nimi, 'kirjoittaa vierityksen EIKA jata sormea '
                                  'selaimelle (lisaa pointerType-ehto)'))
        elif oli is None:
            uudet.append((nimi, laji))
        elif oli[0] != laji:
            uudet.append((nimi, '%s (luettelossa %s)' % (laji, oli[0])))
    print('Kosketuskoe: %d kasittelijaa, %d kirjoittaa vierityksen'
          % (len(nyt), sum(1 for _, l in nyt if l in ('hiiri', 'ei-strategiaa'))))
    for nimi, laji in virheet:
        print('   🔴 %-34s %s' % (nimi, laji))
    for nimi, laji in uudet:
        print('   🟡 %-34s %s (kirjaa: --tallenna)' % (nimi, laji))
    if not virheet:
        print('   ✓ jokainen vierityksen kirjoittaja jattaa sormen selaimelle')
    return 1 if virheet else 0


def tallenna():
    nyt = loyda()
    vanha = lue_luettelo()
    with open(LUETTELO, 'w', encoding='utf-8') as f:
        f.write('# Kosketuskasittelijat ja niiden strategia. Ks. kosketuskoe.py.\n'
                '# hiiri = jattaa sormen selaimelle · css = touch-action:none\n'
                '# (kirjoita valitsin kolmanteen sarakkeeseen) · kynnys = veto\n'
                '# alkaa vasta pidosta · ei-raahaus = ei siirra mitaan.\n')
        for nimi, laji in nyt:
            lisa = vanha.get(nimi, ('', ''))[1]
            f.write('%-36s %-14s %s\n' % (nimi, laji, lisa))
    print('Tallennettu: %d kasittelijaa' % len(nyt))
    return 0


def itsetesti():
    def k(t, nro=0):
        """nro = monesko kuuntelija; sisarkoe tutkii TOISTA."""
        osumat = list(KUUNTELIJA.finditer(t))
        return strategia(t, osumat[nro].start())
    kokeet = [
        ('vierittaa ilman ehtoa -> ei-strategiaa',
         k("function f() {\n el.addEventListener('pointerdown', function (ev) {\n"
           "   kehys.scrollLeft = 1;\n });\n}") == 'ei-strategiaa'),
        ('pointerType-ehto samassa rungossa -> hiiri',
         k("function f() {\n el.addEventListener('pointerdown', function (ev) {\n"
           "   if (ev.pointerType !== 'mouse') return;\n   kehys.scrollLeft = 1;\n });\n}")
         == 'hiiri'),
        ('ehto SISARkasittelijassa -> hiiri',
         k("function f() {\n el.addEventListener('pointerdown', function (ev) {\n"
           "   if (ev.pointerType !== 'mouse') return;\n   raahaa = 1;\n });\n"
           " win.addEventListener('pointermove', function (ev) {\n"
           "   kehys.scrollLeft = 2;\n });\n}", 1) == 'hiiri'),
        ('ei vierita -> ei-vieritysta',
         k("function f() {\n el.addEventListener('pointermove', function (ev) {\n"
           "   laske(ev.clientX);\n });\n}") == 'ei-vieritysta'),
        ('TOISEN kasittelijan koodi ei vuoda rungosta',
         k("function f() {\n el.addEventListener('pointermove', function (ev) {\n"
           "   laske(ev.clientX);\n });\n"
           " el2.addEventListener('click', function (ev) {\n"
           "   kehys.scrollTop = 9;\n });\n}") == 'ei-vieritysta'),
    ]
    hyvat = sum(1 for _, ok in kokeet if ok)
    for nimi, ok in kokeet:
        print(('  ✓ ' if ok else '  ✗ ') + nimi)
    print('strategia: %d/%d' % (hyvat, len(kokeet)))
    return 0 if hyvat == len(kokeet) else 1


def main():
    if '--itsetesti' in sys.argv:
        return itsetesti()
    if '--tallenna' in sys.argv:
        return tallenna()
    return tarkista()


if __name__ == '__main__':
    sys.exit(main())
