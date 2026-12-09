# -*- coding: utf-8 -*-
"""Lautapelin KOEVASTAUS ilman API-kutsua — koko ketju ajettavaksi maksutta.

🔵 Toimeksianto 9.12.2026, «Testaus ennen julkaisua»: ketju on testattava
paikallisesti ilman maksullista ajoa, yksi latinalainen ja yksi muu kirjoitus.

⚠️ TAMA EI OLE KAANNOS EIKA SITA SAA JULKAISTA. Teksti on tayteta oikean
kirjoitusjarjestelman merkeilla; se nayttaa kielelta muttei tarkoita mitaan.
Tarkoitus on mitata se mika ei riipu merkitykssta:
  · lapaiseeko rakenteellisesti oikea vastaus tarkistuksen (positiivinen
    kontrolli — ilman sita ei tieda, hylkaako tarkistin kaiken)
  · syntyvatko nelja PDF:aa, mahtuvatko ne sivukattoon ja kokokattoon
  · latoontuuko kirjoitusjarjestelma (CJK, kyrillinen, arabia) ja kaantyyko
    tekstin suunta ilman etta asettelu peilautuu

⚠️ MITA SE SAILYTTAA SELLAISENAAN, koska tarkistus mittaa juuri naita:
  HTML-tagit · luvut ja kaavat («3 = (2 + 7) − 6») · kirjainkoko · nimet
  (Pizza Love®, Merkitysten®, Basso) · osoitteet · kaantamattomat arvot
  (kuva, kuvat, kirjain, lasku, esimerkki_palat, n)

Ajo:
    python3 tyokalut/lautakoevastaus.py pl          → kaksi JSONia stdoutin sijaan
                                                       tiedostoiksi $TMPDIR:iin
    python3 tyokalut/lautakoevastaus.py pl --kansio /polku
"""
import json
import os
import re
import sys
import tempfile

TANNE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, TANNE)
sys.path.insert(0, os.path.join(TANNE, 'tyokalut'))
import kaannalauta as kl              # noqa: E402

# Tavupankit. Ei sanoja vaan tavuja: tulos on oikeaa merkistoa muttei kielta,
# jotta kukaan ei voi luulla sita kaannokseksi.
TAVUT = {
    'pl': ['pa', 'ło', 'sze', 'ni', 'kra', 'dzy', 'że', 'mu', 'ty', 'ąc', 'bie',
           'gro', 'świ', 'ler', 'naj', 'któ', 'ząd', 'wie', 'cza', 'stu'],
    'ja': ['あ', 'か', 'さ', 'た', 'な', 'は', 'ま', 'や', 'ら', 'わ', 'ぴ', 'ざ',
           'ゆ', 'げ', 'ど', 'ほ', 'みん', 'きょ', 'しゅ', 'つ'],
    'ru': ['ра', 'не', 'ко', 'ли', 'ту', 'ся', 'мо', 'жи', 'бы', 'чё', 'про',
           'ста', 'шка', 'вер', 'дай', 'юсь'],
    'ar': ['ال', 'مر', 'سا', 'كت', 'نو', 'بي', 'حد', 'طا', 'يع', 'فه', 'قل'],
}
# Sailyvat sellaisenaan (nimet ja tuotemerkit).
NIMET = ('Pizza Love®', 'Pizza Love', 'Merkitysten®', 'Merkitysten Oy',
         'Merkitysten', 'Basso', 'PIZZALOVE')
KIRJAIN = re.compile(r'[A-Za-zÀ-ÖØ-öø-ÿĀ-ž]+')


def _taytetta(pituus, tavut, siemen):
    """Noin `pituus` merkkia tavuja, vakaasti samasta siemenesta."""
    ulos = ''
    i = siemen
    while len(ulos) < max(2, pituus):
        ulos += tavut[i % len(tavut)]
        i += 7
    return ulos[:max(2, pituus)]


def _teksti(s, kieli, laskuri):
    """Kirjainjaksot tayteeksi; kaikki muu sellaisenaan."""
    tavut = TAVUT[kieli]
    # nimet suojaan paikkamerkeilla
    suojat = {}
    for n, nimi in enumerate(NIMET):
        if nimi in s:
            avain = '\x00%d\x00' % n
            s = s.replace(nimi, avain)
            suojat[avain] = nimi

    def korvaa(m):
        laskuri[0] += 1
        sana = m.group(0)
        uusi = _taytetta(len(sana), tavut, laskuri[0])
        if sana.isupper():
            uusi = uusi.upper()
        elif sana[:1].isupper():
            uusi = uusi[:1].upper() + uusi[1:]
        return uusi

    # tagit ja osoitteet pois kasittelysta
    osat = re.split(r'(<[^>]+>|https?://\S+)', s)
    for i, osa in enumerate(osat):
        if i % 2 == 0:
            osat[i] = KIRJAIN.sub(korvaa, osa)
    s = ''.join(osat)
    for avain, nimi in suojat.items():
        s = s.replace(avain, nimi)
    return s


def muunna(o, kieli, laskuri, avain=None):
    if avain in kl.EI_KAANNETA:
        return o
    if isinstance(o, dict):
        return {a: muunna(v, kieli, laskuri, a) for a, v in o.items()}
    if isinstance(o, list):
        return [muunna(v, kieli, laskuri, avain) for v in o]
    if isinstance(o, str):
        return _teksti(o, kieli, laskuri) if o.strip() else o
    return o


def tee(kieli, kansio=None):
    if kieli not in TAVUT:
        raise SystemExit('Koevastausta ei ole kirjoitusjarjestelmalle %r — '
                         'tunnetut: %s' % (kieli, ', '.join(sorted(TAVUT))))
    kansio = kansio or tempfile.mkdtemp(prefix='lautakoevastaus-%s-' % kieli)
    os.makedirs(kansio, exist_ok=True)
    polut = []
    for osa in ('saannot', 'kortit'):
        laskuri = [0]
        d = muunna(kl.lahteet()['fi'][osa], kieli, laskuri)
        polku = os.path.join(kansio, '%s-%s.json' % (osa, kieli))
        with open(polku, 'w', encoding='utf-8') as f:
            json.dump(d, f, ensure_ascii=False, indent=1)
            f.write('\n')
        print('%s (%d kirjainjaksoa korvattu)' % (polku, laskuri[0]))
        polut.append(polku)
    return polut


if __name__ == '__main__':
    argit = [a for a in sys.argv[1:] if not a.startswith('--')]
    if not argit:
        raise SystemExit(__doc__.strip().splitlines()[-3].strip())
    kansio = sys.argv[sys.argv.index('--kansio') + 1] if '--kansio' in sys.argv else None
    tee(argit[0], kansio)
