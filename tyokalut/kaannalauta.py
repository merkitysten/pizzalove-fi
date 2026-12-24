# -*- coding: utf-8 -*-
"""Lautapelin saannot ja aloitusopas konekaannoksena — kaannoksen VAIHE 2.

🔵 Marko 9.12.2026 (toimeksianto): «Asiakkaan kielipyynto tuottaa tallа hetkella
vain korttipelin saannot. Jatkossa saman ajon pitaa tuottaa myos lautapelin
nelja PDF:aa ja oma sivu — niin, ettei lautapelin epaonnistuminen estä
korttipelin julkaisua.»

⚠️ TAMA ON OMA MODUULI JUURI SEN TAKIA. `kaanna.py` lataa taman vasta kun
korttipeli on jo tallennettu, joten korttipelin vaihe ei lataa tasta riviakaan:
vaiheiden riippumattomuus ei ole lupaus vaan rakenne.

MITA TAMA TEKEE
  kaanna(koodi)  kaksi API-kutsua: saannot (lautasaannot-xx) ja apinakortit.
                 Kumpikin tarkistetaan, ja malli saa korjata kerran — sama
                 kuvio kuin korttipelissa (kaanna.kaanna_kerran).
  tallenna(...)  kirjoittaa avaimen `lauta` SAMAAN tiedostoon
                 sisalto/konekaannos/xx.json.

⚠️ SAMA TIEDOSTO, EI UUTTA. 📐 Mitattu 9.12.2026: `rakenna.lue_konekaannokset`,
`korttisaannot._lataa_konekaannokset` ja haaran talletusskripti lukevat kaikki
`sisalto/konekaannos/*.json`. Uusi tiedostonimi olisi pitanyt lisata kolmeen
paikkaan, ja yksi unohtunut paikka ei kaadu vaan jattaa lautapelin hiljaa pois.
Lukko on siksi myos yksi: `'lauta' in d` = talle kielelle on jo tehty.

⚠️ KIINTIO JA PAIVAKATTO OVAT KIELEN, EIVAT ASIAKIRJAN. Lautapeli ei kuluta
omaa kattoaan (kaanna.main laskee katon vain uusista kielista) — se tulee saman
pyynnon mukana. Kulu kirjautuu `KAANNOS_KULUKIRJA`an kutsu kerrallaan, koska
kysy() tekee sen; lautapelin teksti on noin kolme kertaa korttipelin, joten
kulu on mitattava eika arvattava.

LAHTEET
  sisalto/lautasaannot-fi.json  suomi: peruskentat PAINETUN pitkan ohjeen
                                suomenkielisilta sivuilta (2-8, 9.12.2026),
                                guide lukitusta pikaohjeesta, kirjaset
                                painetuista vihkosista (Nalkaiset apinat
                                s. 2-6, Salatut pizzat s. 2-8, 9.12.2026).
                                ⚠️ Vihkosten jaetut lohkot otetaan PITKASTA
                                ohjeesta, jotta kolmatta sanamuotoa ei synny;
                                secretes perii tarinan perussaannoista
  sisalto/lautasaannot-en.json  englanti painetun pitkan ohjeen sivuilta 16-22
                                ja vihkosten englanninkielisilta sivuilta
                                (12-16 ja 16-22)
  sisalto/lautasaannot-{sk,fr,de}.json  kohdekielet. ⚠️ EIVAT OLE LAHTEITA
                                vaan kaannoksia, ja 9.12.2026 asti ne kaikki
                                nojasivat TAKAISINKAANNOKSEEN. Marko 9.12.:
                                «Ranska ei ole alkuperainen lahde. Se on tehty
                                englannin, ruotsin ja suomen avulla.» — ja
                                saksa oli kaksi askelta kauempana (suomen
                                tarkistusversio + ranskan rakenne). Kaikkien
                                kolmen 69 kenttaa kirjoitettiin 9.12.2026
                                uudelleen painettuun lahteeseen nojaavasta
                                suomesta; samat kaksi vinoumaa korjattiin
                                jokaisesta (lapsikehys ja «tuo linjastolle»
                                painetun «ota varastosta» tilalla).
                                ⛔ ennen[0..2] ja guide.valmistelut[0] ovat
                                PIKA-ALOITUS (Marko 9.12.) kaikissa kielissa,
                                23.12.2026 alkaen myos lahteissa fi/en. Ne ovat
                                TARKOITUKSELLA eri kuin painetussa ohjeessa.
                                Vanhat konekaannokset: koneteksti.TARRAT.
                                ✓ guide on muuten lukitun pikaohjeen
                                sanamuodossa, lapsikehys mukaan lukien.
  sisalto/apinakortit-{fi,en}.json  samat kortit kuin sivulla ja laatikon lapulla
  sisalto/SANASTO.md            «Lautapelin sanasto» (en-sarake) + kieltolista

⚠️ RAKENNEVERTAILU TEHDAAN SUOMEEN, EI ENGLANTIIN. Englannin korttilistassa on
kortissa 30 kentta `virhe` («In the printed English rules, this card is numbered
31 by mistake») — se on ENGLANNIN painotuotteen huomio eika kuulu muihin
kieliin. Suomi on alkuperainen eika sisalla sita.
"""
import datetime
import json
import os
import re

TANNE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KONEKAANNOS = os.path.join(TANNE, 'sisalto', 'konekaannos')
# Claude Code -istunnossa tehty valmis kaannos: <koodi>-saannot.json ja
# <koodi>-kortit.json (Marko 24.12.2026, tsekki: API:n kuukausiraja oli taynna).
# Ajo kayttaa ne API-kutsun sijaan. ⚠️ Oma kansio: `konekaannos/`:ssa jokainen
# *.json on yksi kieli.
VALMIIT = os.path.join(TANNE, 'sisalto', 'lautavastaus')
VALMIIN_MALLI = 'claude-opus-5-6'

LAHDEKIELET = ('fi', 'en')

# Koodi asettaa nama; mallilta ei kysyta eika niita vertailla.
#   lahde              lahdemerkinta, ei sisaltoa
#   osoite             kielen oma lautapelisivu (rakenna.py tekee sen)
#   kortit_osoite      kielen apinakorttisivu
#   vaaka_peli_osoite  apinavaaka-peli oikealla kielella
KOODIN_ASETTAMAT = ('lahde', 'osoite', 'kortit_osoite', 'vaaka_peli_osoite')

# Arvot joita EI kaanneta: kuvatunnisteet, kirjaintunnus, kaava, palaluvut,
# kortin numero. `vertaa` vaatii naille lahteen arvon sellaisenaan.
EI_KAANNETA = ('kuva', 'kuvat', 'kirjain', 'lasku', 'esimerkki_palat', 'n')

# PDF:ien nimet konekaannetylla kielella: englannin nimi + kielikoodi, kuten
# korttipelissa (kaanna.tallenna: pizza-love-card-game-rules-xx.pdf).
TIEDOSTOT = {
    'regles': 'pizza-love-board-game-rules-%s.pdf',
    'guide': 'pizza-love-board-game-getting-started-%s.pdf',
    'singes': 'pizza-love-board-game-hungry-monkeys-%s.pdf',
    'secretes': 'pizza-love-board-game-secret-pizzas-%s.pdf',
}


def _lue(nimi):
    return json.load(open(os.path.join(TANNE, 'sisalto', nimi), encoding='utf-8'))


def saannot_lahde(kieli):
    """lautasaannot-<kieli>.json ilman koodin asettamia kenttia."""
    d = _lue('lautasaannot-%s.json' % kieli)
    return {a: v for a, v in d.items() if a not in KOODIN_ASETTAMAT}


def kortit_lahde(kieli):
    return _lue('apinakortit-%s.json' % kieli)


def lahteet():
    return {k: {'saannot': saannot_lahde(k), 'kortit': kortit_lahde(k)}
            for k in LAHDEKIELET}


def sanasto():
    """SANASTO.md:n lautapeliosio + kieltolista. Koko tiedosto on korttipelin
    kaannoksessa jo mukana; tassa riittaa lautapelin osuus ja sen kieltolista,
    jotta kehote pysyy luettavana."""
    teksti = open(os.path.join(TANNE, 'sisalto', 'SANASTO.md'), encoding='utf-8').read()
    osat = []
    m = re.search(r'# Lautapelin sanasto.*?(?=\n# |\Z)', teksti, re.S)
    if m:
        osat.append(m.group(0).strip())
    m = re.search(r'## Ei käytetä lautapelin säännöissä.*?(?=\n## |\n# |\Z)', teksti, re.S)
    if m:
        osat.append(m.group(0).strip())
    return '\n\n'.join(osat) or teksti


# ------------------------------------------------------------------- kehotteet
YHTEINEN = """You translate the printed rules of the Pizza Love® board game (a family maths board game, ages 6+) into {en_nimi} ({oma}).

The source is given in two human-reviewed languages: Finnish (the original) and English (from the printed long rules). Use both to understand the meaning; translate the meaning, not word by word.

Rules (all are checked automatically; a violation rejects the translation):
1. Keep every key, every list and every list length exactly as in the source. Do not add or remove keys.
2. Copy these values from the source unchanged, do not translate them: {ei_kaanneta}. They are image names, letter labels, formulas and card numbers.
3. HTML: keep every tag, class and attribute exactly (<p>, <b>, <br>, <ul class="lista">, <ol class="lista">, <li>, <h3> …). Same number of each tag, same classes, same order. Translate only the text between tags.
4. Numbers and formulas: copy every number, formula and symbol exactly (3 = 1 + 2, 3 = 5 − 2, 3 = (2 + 7) − 6, 1–10, 01–33, ·, −, –). Every number in a source string must appear in the translated string, in the same form.
5. Bold is a decision, not decoration: keep <b>…</b> on exactly the same piece of meaning as the source. Do not add bold anywhere.
6. Names are never translated: Pizza Love®, Merkitysten®, Merkitysten Oy, Basso.
7. Do not add explanations, reasons, examples or restrictions that are not in the source. Do not leave anything out. Short, simple sentences that a child and a parent understand.
8. Address the player the way published board-game rules in {en_nimi} normally do, and keep it consistent in the whole text. Use the plural/group form where the source addresses the whole group.
9. Use ONE term for one thing everywhere, and use the terms in the glossary below (column «en» gives the English term each Finnish term means). The same physical piece has a different name in a different frame, and that is deliberate: piece (moving it), topping (a pizza's ingredient), tower (stacked, its height is the number).
10. Where a value is an empty string in the source, return an empty string.

Glossary and the list of terms that must NOT be used:
{sanasto}
"""

OHJE_SAANNOT = YHTEINEN + """
Output: ONE JSON object and nothing else, with exactly the same keys and shape as the source object "saannot".

Extra rules for this object:
11. "leima_torni" and "leima_lapsille" are stamps printed in capital letters inside an orange circle. Keep them as short as the source and in capital letters; "leima_torni" keeps its two <br> tags.
12. "taytteet" is the list of the 10 topping names, in the same order; they are the names printed on the game board.
13. "iskulause" is the slogan EVERY PIZZA COUNTS, in capital letters.
14. "guide" is the one-page getting-started guide. Its bullets are printed in a narrow column: keep them as short as the English ones. The letters (A), (B) … (I) point at pictures and must stay exactly where the source has them.
15. "kirjaset" holds the two other game modes (Hungry Monkeys, Secret Pizzas) as their own booklets. Their texts repeat the main rules in a shorter form; translate them consistently with the main text.
"""

OHJE_KORTIT = YHTEINEN + """
Output: ONE JSON object and nothing else, with exactly the same keys and shape as the source object "kortit".

Extra rules for this object:
11. "kortit" is the list of the 33 monkey cards, in order. Each card keeps its number "n" unchanged.
12. A card's "nimi" is what a player reads out loud: it is the monkey's line, short and funny. "ohje" is what the player then does.
13. "huom" and "tarkennus" are short labels printed on the card page (NOTE!, Clarification).
14. "linkki" contains the card range 01–33 and keeps it exactly.
15. Keep each card's "nimi" about as long as the source: it is printed on one card.
"""


def viesti(koodi, osa, en_nimi):
    """Molemmat lahdekielet, mutta vain pyydetty osa — tuloste pysyy katossa."""
    lahde = {k: lahteet()[k][osa] for k in LAHDEKIELET}
    return ('Source (JSON, languages fi/en), object "%s":\n' % osa
            + json.dumps(lahde, ensure_ascii=False, indent=1)
            + '\n\nTranslate into %s. Return only the JSON object, '
              'with the same shape as one language\'s "%s".' % (en_nimi, osa))


# ------------------------------------------------------------------- tarkistus
def tarkista(osa, tulos, vertaa):
    """Rakenne, luvut ja tagit SUOMEA vasten (ks. moduulin alun varoitus).
    `vertaa` tulee kaanna.py:sta — yksi lahde vertailulle."""
    fi = lahteet()['fi'][osa]
    virheet = []
    if not isinstance(tulos, dict):
        return ['%s: vastaus ei ole objekti' % osa]
    vertaa(fi, tulos, osa, virheet)
    if osa == 'saannot':
        virheet += _saannot_lisat(fi, tulos)
    else:
        virheet += _kortit_lisat(fi, tulos)
    return virheet


def _saannot_lisat(fi, t):
    virheet = []
    for a in ('iskulause', 'leima_torni', 'leima_lapsille'):
        arvo = t.get(a, '')
        # ⚠️ Tagit pois ensin: `leima_torni` on «TORNI<br>=<br>LUKU», ja
        # upper() tekisi siita «<BR>» — sama merkkijono ei siis olisi
        # koskaan oma isokirjainversionsa. Kirjainkoko koskee TEKSTIA.
        teksti_ = re.sub(r'<[^>]+>', '', arvo) if isinstance(arvo, str) else ''
        if teksti_ != teksti_.upper():
            virheet.append('%s: pitaa olla isoin kirjaimin' % a)
    # ⚠️ Kaavat ovat SISALTOA: «3 = 5 − 2» kaannettyna on vaara vaite, ja tama
    # on matikkapeli. Lukuvertailu nakee luvut muttei jarjestysta, joten kaava
    # tarkistetaan kokonaisena. 📐 Lahde: rtlkoe.py:n sama havainto ar-sivulta.
    for polku, odotus in _kaavat(fi):
        oma = _polusta(t, polku)
        if isinstance(oma, str) and odotus not in oma:
            virheet.append('%s: kaava %r puuttuu (se on sisaltoa, ei kaanneta)'
                           % (polku, odotus))
    return virheet


def _kortit_lisat(fi, t):
    virheet = []
    kortit = t.get('kortit')
    if not isinstance(kortit, list) or len(kortit) != len(fi['kortit']):
        return ['kortit: pitaa olla %d korttia' % len(fi['kortit'])]
    numerot = [k.get('n') for k in kortit if isinstance(k, dict)]
    if numerot != [k['n'] for k in fi['kortit']]:
        virheet.append('kortit: numerot n pitaa olla 1-%d samassa jarjestyksessa'
                       % len(fi['kortit']))
    if '01' not in t.get('linkki', '') or '33' not in t.get('linkki', ''):
        virheet.append('linkki: korttivali «01–33» puuttuu')
    return virheet


KAAVA = re.compile(r'\d+\s*=\s*\(?\d+(?:\s*[+−–\-]\s*\(?\d*\)?\d*)+\)?(?:\s*[+−–\-]\s*\d+)?')


def _kaavat(o, polku=''):
    """(polku, kaava) jokaisesta lahteen merkkijonosta, jossa on lasku."""
    ulos = []
    if isinstance(o, dict):
        for a, v in o.items():
            ulos += _kaavat(v, '%s.%s' % (polku, a) if polku else a)
    elif isinstance(o, list):
        for i, v in enumerate(o):
            ulos += _kaavat(v, '%s[%d]' % (polku, i))
    elif isinstance(o, str):
        for m in KAAVA.finditer(re.sub(r'<[^>]+>', ' ', o)):
            ulos.append((polku, m.group(0).strip()))
    return ulos


def _polusta(o, polku):
    for osa in re.findall(r'\[(\d+)\]|([^.\[\]]+)', polku):
        try:
            o = o[int(osa[0])] if osa[0] else o[osa[1]]
        except (KeyError, IndexError, TypeError):
            return None
    return o


# ------------------------------------------------------------------ tallennus
def on_jo(koodi):
    """Onko talle kielelle jo tehty lautapeli? Lukko on yksi: avain `lauta`."""
    polku = os.path.join(KONEKAANNOS, koodi + '.json')
    if not os.path.exists(polku):
        return False
    return 'lauta' in json.load(open(polku, encoding='utf-8'))


def valmis_vastaus(koodi):
    """(saannot, kortit) valmiista kaannoksesta, tai None jos sita ei ole."""
    polut = [os.path.join(VALMIIT, '%s-%s.json' % (koodi, osa)) for osa in ('saannot', 'kortit')]
    if not all(os.path.exists(p) for p in polut):
        return None
    return tuple(json.load(open(p, encoding='utf-8')) for p in polut)


def tallenna(koodi, saannot, kortit, malli):
    """Kirjoittaa `lauta`-avaimen kielen omaan tiedostoon.

    ⚠️ LUE–MUOKKAA–KIRJOITA JA ATOMINEN VAIHTO. Korttipeli on jo samassa
    tiedostossa, ja keskeytynyt kirjoitus veisi senkin."""
    polku = os.path.join(KONEKAANNOS, koodi + '.json')
    d = json.load(open(polku, encoding='utf-8'))
    s = dict(saannot)
    s['lahde'] = 'Konekaannos suomesta ja englannista (tyokalut/kaannalauta.py).'
    s['osoite'] = 'https://pizzalove.fi/%s/board-game.html' % koodi
    s['kortit_osoite'] = 'https://pizzalove.fi/%s/monkey-cards' % koodi
    s['vaaka_peli_osoite'] = ('https://pizzalove.fi/play/apinavaaka.html'
                              '?kieli=%s&tila=harjoitus' % koodi)
    d['lauta'] = {
        'saannot': s,
        'kortit': kortit,
        'tiedostot': {laji: nimi % koodi for laji, nimi in TIEDOSTOT.items()},
        'malli': malli,
        'luotu': datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'),
    }
    tmp = polku + '.tmp'
    with open(tmp, 'w', encoding='utf-8') as f:
        json.dump(d, f, ensure_ascii=False, indent=1)
        f.write('\n')
    os.replace(tmp, polku)
    return polku


# --------------------------------------------------------------------- kaannos
def kaanna(koodi, kysy, json_vastauksesta, vertaa, kieli, malli, tuloste=''):
    """Kaksi kutsua (saannot, kortit), kumpikin yhdella korjauskierroksella.
    → (saannot, kortit, virheet). Virheet tyhja = kaikki kelpaa.

    ⚠️ Kaksi kutsua yhden sijaan on MITATTU valinta: yhdessa vastauksessa olisi
    noin 36 kt tekstia, ja japanissa se on noin 15 000 tulostokenia — sama
    pyynto korjauskierroksineen kaksi kertaa. Kahtena osana kumpikin vastaus on
    puolet pienempi, eika kumpikaan ole lahella MAKS_TOKENIT-kattoa.
    ⚠️ Molempien on kelvattava ennen tallennusta: `regles` ja `secretes`
    sisaltavat apinakortit, joten pelkka saantojen kaannos ei tuota PDF:ia."""
    _, _, en_nimi, oma, _, _ = kieli(koodi)
    valmis = {}
    for osa, ohje in (('saannot', OHJE_SAANNOT), ('kortit', OHJE_KORTIT)):
        jarjestelma = ohje.format(en_nimi=en_nimi, oma=oma, sanasto=sanasto(),
                                  ei_kaanneta=', '.join(EI_KAANNETA))
        viestit = [{'role': 'user', 'content': viesti(koodi, osa, en_nimi)}]
        tulos, virheet = None, ['ei tehty']
        for yritys in (1, 2):
            vastaus = kysy(viestit, jarjestelma)
            try:
                tulos = json_vastauksesta(vastaus)
                virheet = tarkista(osa, tulos, vertaa)
            except (ValueError, KeyError, TypeError) as v:
                tulos, virheet = None, ['vastaus ei ole kelvollista JSONia: %s' % v]
            print('%slautapeli/%s yritys %d: %d virhetta' % (tuloste, osa, yritys, len(virheet)))
            if not virheet:
                break
            viestit += [{'role': 'assistant', 'content': vastaus},
                        {'role': 'user', 'content': 'The automatic check found these '
                         'problems. Fix them and return the complete corrected JSON '
                         'object only:\n- ' + '\n- '.join(virheet[:60])}]
        if virheet:
            return None, None, ['%s: %s' % (osa, v) for v in virheet]
        valmis[osa] = tulos
    return valmis['saannot'], valmis['kortit'], []
