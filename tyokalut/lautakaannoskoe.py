# -*- coding: utf-8 -*-
"""Huomaako lautapelin kaannostarkistus sen, mita vastaan se on? (9.12.2026)

Vartioi `tyokalut/kaannalauta.py`:n tarkistusta ja tallennusta. Vaitteet eivat
ole yksikkotestausta vaan niiden vikojen vartijoita, joiden lapimeno tarkoittaa
rikkinaista PDF:aa tai vaaraa vaitetta lapselle:

  1. OIKEA LAHDE KELPAA. Suomen oma sisalto lapaisee tarkistuksen. Ilman tata
     vaitetta ei tieda, erottaako tarkistin mitaan vai hylkaako se kaiken.
  2. ENGLANNIN `virhe`-KENTTA EI KELPAA. Kortissa 30 on englannin painotuotteen
     oma huomio, jota muissa kielissa ei ole — ja juuri siksi rakennevertailu
     tehdaan suomeen. Jos tama vaite muuttuu vihreaksi, vertailukieli on
     vaihtunut huomaamatta.
  3. KAHDEKSAN MUTAATIOTA, joista jokainen on oikea vika:
     luku, kaava, tagi, kuvatunniste, kortin numero, iskulause, tyhja kentta,
     ylimaarainen avain.
  4. LUKKO JA TALLENNUS. `on_jo` tunnistaa tehdyn, `tallenna` ei havita
     korttipelia samasta tiedostosta, ja kirjoitus on atominen.
  4b. VALMIS KAANNOS (sisalto/lautavastaus/) kaytetaan ilman API-kutsua, ja
     viallinen hylataan.
  5. KOLME TILAA, EI KAHTA. Jos lahdetiedosto puuttuu, koe sanoo
     EI MITATTAVISSA eika teeskentele vihreaa.

Ajo:  python3 tyokalut/lautakaannoskoe.py
"""
import copy
import functools
import json
import os
import shutil
import sys
import tempfile

TANNE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, TANNE)
sys.path.insert(0, os.path.join(TANNE, 'tyokalut'))
import kaanna as ka                       # noqa: E402
import kaannalauta as kl                  # noqa: E402

VERTAA = functools.partial(ka.vertaa, ei_kaanneta=kl.EI_KAANNETA)


def tarkista(osa, tulos):
    return kl.tarkista(osa, tulos, VERTAA)


def _aseta(o, polku, arvo):
    """polku kuten 'tavat[0].kuvat[0]'."""
    import re
    osat = [(int(a) if a else b) for a, b in re.findall(r'\[(\d+)\]|([^.\[\]]+)', polku)]
    for x in osat[:-1]:
        o = o[x]
    o[osat[-1]] = arvo


MUTAATIOT = [
    # (osa, polku, uusi arvo, mita vastaan)
    ('saannot', 'huomautukset[2]', 'Esimerkki: 4 = (2 + 7) − 6', 'luku muuttui'),
    ('saannot', 'tavat[2].kuvateksti[2]',
     'Katkarapu linjastolle, tomaatti varastoon: 2 = 5 − 3', 'kaava kaantyi vaaraksi'),
    ('saannot', 'osat[1].html', 'Viisikymmentaviisi varikasta nappulaa, 10 taytetta. '
     'Nappuloiden lukumaara on tayteen arvo.', 'lihavointi (<b>) katosi'),
    ('saannot', 'tavat[0].kuvat[0]', 'siirto-a', 'kuvatunniste kaannettiin'),
    ('saannot', 'iskulause', 'Jokainen pizza lasketaan', 'iskulause ei ole isoin kirjaimin'),
    ('saannot', 'vinkki', '', 'kentta jai tyhjaksi'),
    ('kortit', 'kortit[4].n', 99, 'kortin numero muuttui'),
    ('kortit', 'linkki', 'Apinakortit', 'korttivali 01-33 katosi'),
]


def aja():
    tulos = {}

    # 1. oikea lahde kelpaa (positiivinen kontrolli)
    for osa in ('saannot', 'kortit'):
        virheet = tarkista(osa, kl.lahteet()['fi'][osa])
        tulos['oikea fi-lahde kelpaa (%s)' % osa] = not virheet
        if virheet:
            print('     ', virheet[:3])

    # 2. englannin oma virhe-kentta ei kelpaa
    virheet = tarkista('kortit', kl.lahteet()['en']['kortit'])
    tulos['englannin virhe-kentta huomataan'] = any('virhe' in v for v in virheet)

    # 3. mutaatiot
    for osa, polku, arvo, mita in MUTAATIOT:
        d = copy.deepcopy(kl.lahteet()['fi'][osa])
        ennen = tarkista(osa, d)
        if ennen:
            tulos['MUTAATIO %s: pohja oli jo punainen' % mita] = False
            continue
        try:
            _aseta(d, polku, arvo)
        except (KeyError, IndexError, TypeError) as v:
            tulos['MUTAATIO %s: ankkuri ei osunut (%s)' % (mita, v)] = False
            continue
        tulos['mutaatio huomataan: %s' % mita] = bool(tarkista(osa, d))

    # ylimaarainen avain
    d = copy.deepcopy(kl.lahteet()['fi']['saannot'])
    d['uusi_avain'] = 'jotain'
    tulos['mutaatio huomataan: ylimaarainen avain'] = bool(tarkista('saannot', d))

    # 4. lukko ja tallennus hiekkalaatikossa
    hiekka = tempfile.mkdtemp(prefix='lautakaannoskoe-')
    oma_kk = kl.KONEKAANNOS
    try:
        kl.KONEKAANNOS = hiekka
        polku = os.path.join(hiekka, 'xx.json')
        with open(polku, 'w', encoding='utf-8') as f:
            json.dump({'kieli': 'xx', 'konekaannos': True,
                       'korttipeli': {'tarkeaa': 'ei saa havita'}}, f)
        tulos['lukko: ilman lautaa -> ei tehty'] = kl.on_jo('xx') is False
        tulos['lukko: tuntematon kieli -> ei tehty'] = kl.on_jo('zz') is False
        kl.tallenna('xx', kl.lahteet()['fi']['saannot'], kl.lahteet()['fi']['kortit'], 'koe')
        d = json.load(open(polku, encoding='utf-8'))
        tulos['lukko: tallennuksen jalkeen tehty'] = kl.on_jo('xx') is True
        tulos['korttipeli sailyi samassa tiedostossa'] = d['korttipeli']['tarkeaa'] == 'ei saa havita'
        tulos['tiedostonimet kielikoodilla'] = (
            d['lauta']['tiedostot']['regles'] == 'pizza-love-board-game-rules-xx.pdf')
        tulos['osoite on kielen oma lautapelisivu'] = (
            d['lauta']['saannot']['osoite'] == 'https://pizzalove.fi/xx/board-game.html')
        # 23.12.2026: vanhojen kielten taulukko kaatoi uuden kielen (KeyError)
        import koneteksti
        try:
            koneteksti.paikkaa(d)
            tulos['uusi kieli: korttien loppuminen tulee lahteesta'] = (
                d['lauta']['saannot'].get('pizzakortit_loppu') == kl.lahteet()['fi']['saannot']['pizzakortit_loppu'])
        except KeyError as v:
            tulos['uusi kieli: paikkaa kaatui (%s)' % v] = False
        tulos['ei tmp-tiedostoa jaljella'] = not os.path.exists(polku + '.tmp')
    finally:
        kl.KONEKAANNOS = oma_kk
        shutil.rmtree(hiekka, ignore_errors=True)

    # 4b. valmis kaannos repossa (24.12.2026, tsekki): ei API-kutsua, sama tarkistus
    hiekka = tempfile.mkdtemp(prefix='lautakaannoskoe-')
    omat = kl.KONEKAANNOS, kl.VALMIIT, ka.kysy, ka.kieli
    kutsut = []

    def ei_kutsuta(*_a, **_k):
        kutsut.append(1)
        raise RuntimeError('API-kutsu')
    try:
        kl.KONEKAANNOS = kl.VALMIIT = hiekka
        ka.kysy = ei_kutsuta
        ka.kieli = lambda k: (k, k, 'Japanese', '日本語', 'Jpan', 'JP')   # ei vaadi langcodesia

        def kirjoita(nimi, o):
            with open(os.path.join(hiekka, nimi), 'w', encoding='utf-8') as f:
                json.dump(o, f, ensure_ascii=False)
        hyva = kl.lahteet()['fi']
        huono = dict(copy.deepcopy(hyva['saannot']), iskulause='pienella')
        for koodi, saannot in (('pl', hyva['saannot']), ('cs', huono)):
            kirjoita(koodi + '.json', {'kieli': koodi, 'korttipeli': {}})
            kirjoita(koodi + '-saannot.json', saannot)
            kirjoita(koodi + '-kortit.json', hyva['kortit'])
        kirjoita('ja.json', {'kieli': 'ja', 'korttipeli': {}})
        tulos['valmis kaannos tallentuu'] = ka.lautavaihe('pl')[0] == 1 and kl.on_jo('pl')
        uusi, viesti = ka.lautavaihe('cs')
        tulos['viallinen valmis kaannos hylataan'] = (
            uusi == 0 and 'hylattiin' in viesti and not kl.on_jo('cs'))
        tulos['valmis kaannos ei kutsu API:a'] = not kutsut
        ka.lautavaihe('ja')
        tulos['ilman valmista kysytaan API:lta'] = len(kutsut) == 1
    finally:
        kl.KONEKAANNOS, kl.VALMIIT, ka.kysy, ka.kieli = omat
        shutil.rmtree(hiekka, ignore_errors=True)
    for nimi in sorted(os.listdir(kl.VALMIIT)) if os.path.isdir(kl.VALMIIT) else []:
        osa = nimi[:-5].rsplit('-', 1)[-1]
        with open(os.path.join(kl.VALMIIT, nimi), encoding='utf-8') as f:
            tulos['repon valmis kaannos kelpaa: ' + nimi] = not tarkista(osa, json.load(f))

    # 5. kolme tilaa
    puuttuu = [n for n in ('lautasaannot-fi.json', 'lautasaannot-en.json',
                           'apinakortit-fi.json', 'apinakortit-en.json')
               if not os.path.exists(os.path.join(TANNE, 'sisalto', n))]
    if puuttuu:
        print('EI MITATTAVISSA: lahdetiedostoja puuttuu: %s' % ', '.join(puuttuu))
        return 2

    for nimi, ok in tulos.items():
        print('  %s %s' % ('OK  ' if ok else 'VIRHE', nimi))
    huonot = [n for n, ok in tulos.items() if not ok]
    print('%d vaitetta, %d virhetta' % (len(tulos), len(huonot)))
    return 1 if huonot else 0


if __name__ == '__main__':
    sys.exit(aja())
