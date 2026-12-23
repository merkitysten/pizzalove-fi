# -*- coding: utf-8 -*-
"""Lautapelin saannot ja aloitusopas PDF:na, kieli kerrallaan (fi, en, fr, sk, de).

🔵 Marko 9.12.2026: slovakki ja saksa (sk ennen de:ta). Sama runko ja samat
avaimet kuin ranskassa; teksti kaannetty suomen tarkistusversiosta
(lautasaannot-fi.json) peilaten painetun ohjeen ruotsiin ja englantiin.
Termit: sisalto/SANASTO.md, osio «Lautapelin sanasto»; sanastokoe()
kaataa ajon, jos kielletty termi on tekstissa.

🔵 Marko 13.11.2026: «Tee lautapeliin ranskankieliset ohjeet. — — Pidä
mielessä brändin ulkoasu. Käytä lähteenä alkuperäisiä suomen- ja
englanninkielisiä tiedostoja. Tee huolella ja muista kaikki pohdintamme
korttipelin sääntöjä tehdessämme.» Valinta: säännöt + aloitusopas;
Philibertin liitteeksi (alle 2 Mt) ja pizzalove.fi/fr:n lautapelisivulle.

TEKEE KAKSI PDF:AA (julkinen/pdf/):
  regles  A4, koko peli: osat, valmistelut, vuoro, siirrot A–C kuvin,
          lasten apinavaaka, pizzan valmistus, erityistilanteet,
          valinnaiset saannot, Nälkäiset apinat, Salatut pizzat ja
          apinakortit 01–33.
  guide   210 x 210 mm aloitusopas (painetun pikaohjeen ranskankielinen
          sisar). Kuvasarake on PAINETUSTA pikaohjeesta (paperi/lauta/
          guide-kuvat.webp, rajattu tiedostosta «Pizza Love lautapeli
          pikaohje_printti.pdf» 300 dpi:lla); sen kolmikieliset leimat
          peitetaan uusilla ranskankielisilla samoille paikoille.

⚠️ LAHTEET JA NIIDEN JARJESTYS (Lauta- ja korttipelin ohjeet/CLAUDE.md):
  1. painettu pitka ohje on TERMINOLOGIAN auktoriteetti, mutta
  2. pikaohjeen hyvaksytyt poikkeamat voittavat sen: nappula/taeyte/torni
     -kehykset, «Pinoa», apinavaaka EI pelivalmisteluissa vaan lapsille
     omana laatikkonaan, «Niitä ei ole pakko käyttää» lihavoituna,
     kirjainviittaus kerran per osio (aloitusopas).
  3. Markon apinakorttipaatokset 25.10.2026 (Verkkosivut/
     APINAKORTIT_TARKENNUKSET.md) ja niista «Ilman siirtoa ei valmisteta
     pizzaa» — Marko: «se vois lukee säännöissä».
  4. Sanasto on sivuston ranskan sanasto (sisalto/fr.json,
     apinakortit-fr.json): réserve, chaîne, pion, ingrédient, tour, part,
     boîte, balance des singes, poids, carte singe, pizza cœur.
Korttipelin saannoista periytyvat: lyhyet ja yksinkertaiset tekstit, ei
omia perusteluja eika rajoituksia joita Marko ei ole sanonut, yksi
esimerkki per asia, musta/oranssi/valkoinen, oranssilla aina valkoinen
teksti, pyoristetyt suorakaiteet (ei kapseleita), ©-rivi yhdella rivilla.

SISALTO: sisalto/lautasaannot-fr.json (arkin oma teksti) ja
sisalto/apinakortit-fr.json (sama lahde kuin sivulla ja laatikon lapulla —
kopio ajautuisi erilleen).

AJO: python3 lautasaannot.py [fr]
  Macilla kaytetaan Chromea kuten korttisaannot.py; muualla Playwrightin
  Chromiumia. QR piirretaan sivulla repon omalla qr.js:lla, joten sama
  HTML toimii molemmissa.

⚠️ KOKO: Philibert ottaa liitteeksi enintaan 2 Mt. Chromen PDF upottaa
kuvat raskaina, joten valmis tiedosto pakataan (pymupdf, jos saatavilla)
ja koko tarkistetaan. Rajan ylitys kaataa ajon.
"""

import html
import json
import hashlib
import os
import re
import shutil
import subprocess
import sys
import unicodedata

TANNE = os.path.dirname(os.path.abspath(__file__))

# ⚠️ Paaton Chrome jattaa profiilin joka kaynnistyksesta (4.12.2026: 19 Gt,
# levy tayttyi). Yksi lahde: tyokalut/chromeprofiilit.py.
sys.path.insert(0, os.path.join(TANNE, 'tyokalut'))
import chromeprofiilit                    # noqa: E402
import koneteksti                         # noqa: E402
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
PELIVALINTA = os.path.join(TANNE, 'julkinen', 'play', 'pelivalinta.js')

MAC = sys.platform == 'darwin'

ORANSSI = '#EE7203'
MUSTA = '#1A1A1A'
LEIMA = '#F36717'      # painetun pikaohjeen leimojen vari (mitattu 300 dpi:sta)
OTSAKE_TAUSTA = '#110E0F'  # painetun pikaohjeen otsakepalkki (logo on rajattu siita)
VIIVA = '#7A7A7A'
ISKULAUSE_KIRJASIN = "Otsikko,'DIN Condensed',sans-serif"
QR_MM = 22.0
SIVU_KATTO = 5
KOKO_KATTO = 2 * 1000 * 1000   # Philibertin liiteraja
# Konekielen PDF ladataan sivulta eikä lähetetä Philibertille. Japanin kirjasin vie yksin ~1 Mt.
KOKO_KATTO_KONE = 4 * 1000 * 1000

# 🔵 Marko 23.12.2026 «Korjaa kaikki neljä». Käännöksen pituutta ei voi ennustaa, ja sisäiset
# viittaukset («sivu 4», «sivu 5») vaativat, että jokainen osa pysyy omalla sivullaan. Siksi
# konekielen sivu, joka ei mahdu A4:lle, pienennetään – vain se sivu, ja enintään 80 %:iin.
# Jos sekään ei riitä, sivuja tulee liikaa ja ajo on punainen.
SOVITUS = '''<style>
  .sivu + .sivu { break-before: page }
  .sivu > section:first-child { margin-top: 0 }
</style>
<script>
function sovita() {
  const mm = 96 / 25.4;
  for (const s of document.querySelectorAll('.sivu')) {
    for (let z = 100; z >= 80; z -= 2) {
      s.style.zoom = z / 100;
      s.style.width = 196 * 100 / z + 'mm';
      if (s.getBoundingClientRect().height <= 284 * mm) break;
    }
  }
}
// Uudelleen kirjasinten latauduttua: varakirjasimen korkeus on eri.
addEventListener('load', sovita);
document.fonts.ready.then(sovita);
</script>'''

KIELET = {
    'fr': {
        'lahde': 'lautasaannot-fr.json',
        'kortit': 'apinakortit-fr.json',
        'regles': 'pizza-love-jeu-de-plateau-regles-fr.pdf',
        'guide': 'pizza-love-jeu-de-plateau-guide-fr.pdf',
        'singes': 'pizza-love-jeu-de-plateau-singes-affames-fr.pdf',
        'secretes': 'pizza-love-jeu-de-plateau-pizzas-secretes-fr.pdf',
        'lippu': ('#002654', '#FFFFFF', '#CE1126'),
    },
    # 🔵 Marko 9.12.2026: «saksa ja slovakia ovat kiireellisimmät. Jopa
    # slovakia ennen saksaa.» Lippu sivuston omasta lipputiedostosta
    # (julkinen/kuvat/liput/<kieli>.svg), ei uutta piirrosta.
    'sk': {
        'lahde': 'lautasaannot-sk.json',
        'kortit': 'apinakortit-sk.json',
        'regles': 'pizza-love-stolova-hra-pravidla-sk.pdf',
        'guide': 'pizza-love-stolova-hra-uvodny-navod-sk.pdf',
        'singes': 'pizza-love-stolova-hra-hladne-opice-sk.pdf',
        'secretes': 'pizza-love-stolova-hra-tajne-pizze-sk.pdf',
    },
    'de': {
        'lahde': 'lautasaannot-de.json',
        'kortit': 'apinakortit-de.json',
        'regles': 'pizza-love-brettspiel-regeln-de.pdf',
        'guide': 'pizza-love-brettspiel-startanleitung-de.pdf',
        'singes': 'pizza-love-brettspiel-hungrige-affen-de.pdf',
        'secretes': 'pizza-love-brettspiel-geheime-pizzas-de.pdf',
    },
    # 🔵 Marko 23.12.2026: «Olisiko netissä kätevin olla ne selkeät pdf:t myös
    # suomeksi, ruotsiksi ja englanniksi?» → «Tee PDF:t». Laatikon InDesign-ohjeet
    # (pizza-love-lautapeli-*.pdf) jäävät latauslistan loppuun.
    'fi': {
        'lahde': 'lautasaannot-fi.json',
        'kortit': 'apinakortit-fi.json',
        'regles': 'pizza-love-lautapeli-saannot-fi.pdf',
        'guide': 'pizza-love-lautapeli-aloitusopas-fi.pdf',
        'singes': 'pizza-love-lautapeli-nalkaiset-apinat-fi.pdf',
        'secretes': 'pizza-love-lautapeli-salatut-pizzat-fi.pdf',
    },
    'en': {
        'lahde': 'lautasaannot-en.json',
        'kortit': 'apinakortit-en.json',
        'regles': 'pizza-love-board-game-rules-en.pdf',
        'guide': 'pizza-love-board-game-getting-started-en.pdf',
        'singes': 'pizza-love-board-game-hungry-monkeys-en.pdf',
        'secretes': 'pizza-love-board-game-secret-pizzas-en.pdf',
    },
    'sv': {
        'lahde': 'lautasaannot-sv.json',
        'kortit': 'apinakortit-sv.json',
        'regles': 'pizza-love-bradspel-regler-sv.pdf',
        'guide': 'pizza-love-bradspel-startguide-sv.pdf',
        'singes': 'pizza-love-bradspel-hungriga-apor-sv.pdf',
        'secretes': 'pizza-love-bradspel-hemliga-pizzor-sv.pdf',
    },
}

# Tiivistykset, joilla Salatut pizzat -vihkon etusivu mahtuu. Säännöt ovat JSONissa.
# Konekielillä ei ole tiivistyksiä: niiden sivut sovitetaan (SOVITUS).
VERKKO = {
    'fi': {'salatut': ['Pinoa kunkin värin nappulat torneiksi paikoilleen varastoon.',
                       'Jokainen ottaa boksin ja tyhjentää sen. Laita kaikki palat kasaan helposti ulottuville.',
                       'Sekoita pizzakortit, vie 4 pelilaudalle ja jaa jokaiselle 2 salaista pizzaa. Saat katsoa omiasi, mutta älä näytä niitä muille. Muut kortit jäävät pakaksi.',
                       'Sekoita apinakortit ja aseta ne pakaksi pöydälle.']},
    'en': {'salatut_ingressi': 'The others don’t know which pizzas you are going to make. Be the first to fill your box with 10 different slices!',
           'sisalto': 'Game board · 10 toppings (55 pieces) · 10 weights · Merkitysten® dice · 42 pizza cards · 33 monkey cards · 4 boxes · rules · stickers',
           'salatut': ['Stack each colour into a tower in the storage.',
                       'Each player takes an empty box. Put the slices in a pile.',
                       'Shuffle the pizza cards, place 4 on the board and deal 2 secret pizzas to each player. You may look at your own, but do not show them to others. The rest form the deck.',
                       'Shuffle the monkey cards and place them as a deck on the table.']},
    'sv': {'salatut_ingressi': 'De andra vet inte vilka pizzor du tänker tillaga. Bli först med att fylla din box med 10 olika bitar, så vinner du!',
           'sisalto': 'Spelbräde · 10 fyllningar (55 brickor) · 10 vikter · Merkitysten®-tärning · 42 pizzakort · 33 apakort · 4 boxar · regler · klistermärken',
           'salatut': ['Stapla varje färg till ett torn i lagret.',
                       'Varje spelare tar en tom box. Lägg bitarna i en hög.',
                       'Blanda pizzakorten, lägg 4 på spelbrädet och dela ut 2 hemliga pizzor till varje spelare. Du får titta på dina egna, men visa dem inte för de andra. Resten av korten är kortleken.',
                       'Blanda apakorten och lägg dem i en kortlek på bordet.']},
}


KONEKAANNOS = os.path.join(TANNE, 'sisalto', 'konekaannos')


def _lataa_konekaannokset():
    """Konekaannetyt kielet samaan KIELET-taulukkoon (toimeksianto 9.12.2026 A.5).

    ⚠️ Sisalto on kielen OMASSA tiedostossa `sisalto/konekaannos/xx.json`
    avaimen `lauta` alla, ei omassa lautasaannot-xx.json:issa — yksi tiedosto
    kielta kohden, yksi lukko (ks. tyokalut/kaannalauta.py).
    ⚠️ Ihmisen tarkastama kieli voittaa aina: jos koodi on jo KIELET:ssa,
    konekaannos ohitetaan. Sama sopimus kuin korttisaannot.py:ssa.
    ⚠️ `lauta`-avaimen puuttuminen EI ole virhe: kieli on kaannetty ennen
    9.12.2026 ja odottaa taydennysajoa (kaanna.py --lauta-taydenna)."""
    if not os.path.isdir(KONEKAANNOS):
        return
    for nimi in sorted(os.listdir(KONEKAANNOS)):
        if not nimi.endswith('.json'):
            continue
        try:
            d = json.load(open(os.path.join(KONEKAANNOS, nimi), encoding='utf-8'))
        except (ValueError, OSError) as v:
            print('⚠️  %s ei auennut (%s) — ohitetaan' % (nimi, v))
            continue
        koodi, lauta = d.get('kieli'), d.get('lauta')
        if not koodi or not isinstance(lauta, dict) or koodi in KIELET:
            continue
        KIELET[koodi] = dict(lauta.get('tiedostot') or {}, kone=True)


def sisalto(kieli):
    """(saannot, apinakortit) kielelle, ihmisen tarkastamalle tai konekaannetylle."""
    k = KIELET[kieli]
    if k.get('kone'):
        d = json.load(open(os.path.join(KONEKAANNOS, kieli + '.json'), encoding='utf-8'))
        koneteksti.paikkaa(d)
        s, a = d['lauta']['saannot'], d['lauta']['kortit']
    else:
        s = json.load(open(os.path.join(TANNE, 'sisalto', k['lahde']), encoding='utf-8'))
        a = json.load(open(os.path.join(TANNE, 'sisalto', k['kortit']), encoding='utf-8'))
    v = VERKKO.get(kieli)
    if v:
        s['sisalto'] = v.get('sisalto', s['sisalto'])
        s['kirjaset']['secretes']['valmistelut'] = v['salatut']      # vihkosen etusivu mahtuu
        if 'salatut_ingressi' in v:
            s['kirjaset']['secretes']['ingressi'] = v['salatut_ingressi']
    if s.get('pizzakortit_loppu'):
        vali = '' if kieli.split('-')[0] in ('ja', 'zh') else ' '
        for osa in (s, s['kirjaset']['secretes']):     # Nälkäisissä apinoissa 10 korttia riittää
            osa['pizza_vaiheet'][3] += vali + s['pizzakortit_loppu']
    return s, a


def tekstisuunta(kieli):
    """'rtl' tai 'ltr' SAMASTA lahteesta kuin sivusto ja korttiarkki
    (rakenna.suunta_tiedoista) — ei omaa kielilistaa, joka ajautuisi erilleen.
    Marko 18.11.2026: vain tekstin suunta, asettelua ei peilata."""
    if not KIELET[kieli].get('kone'):
        return 'ltr'
    sys.path.insert(0, TANNE)
    import rakenna as rk
    d = json.load(open(os.path.join(KONEKAANNOS, kieli + '.json'), encoding='utf-8'))
    return rk.suunta_tiedoista(d)


def lippu_html(kieli):
    """Pyorea lippu, tai pelkka kielikoodi jos lippua ei ole.

    ⚠️ PUUTTUVA LIPPU EI SAA KAATAA EIKA RIKKOA SIVUA. Lippua ei ole, jos kieli
    ei ole yhden maan kieli (ar) tai jos flag-icons-lahdetta ei ollut ajossa
    (kaanna.lippu kertoo sen lokiin). Ennen tata puuttuva tiedosto jai
    `<img>`-tagiksi, joka latoi rikkinaisen kuvan otsakkeeseen."""
    k = KIELET[kieli]
    if 'lippu' in k:
        sin, val, pun = k['lippu']
        return ('<svg viewBox="0 0 30 30"><clipPath id="ympyra"><circle cx="15" cy="15" r="15"/></clipPath>'
                '<g clip-path="url(#ympyra)"><rect width="10" height="30" fill="%s"/>'
                '<rect x="10" width="10" height="30" fill="%s"/><rect x="20" width="10" height="30" fill="%s"/>'
                '</g></svg>' % (sin, val, pun))
    if os.path.exists(os.path.join(TANNE, 'julkinen', 'kuvat', 'liput', kieli + '.svg')):
        return ('<img src="julkinen/kuvat/liput/%s.svg" alt="" style="width:6mm;height:6mm;'
                'border-radius:50%%;display:block">' % kieli)
    return '<span class="lippukoodi">%s</span>' % kieli.upper()



# 🔵 Marko 13.11.2026: «Käännä myös lisäpelimuotojen ohjeet» → omat PDF:t
# Nälkäisille apinoille ja Salatuille pizzoille, kuten laatikon erilliset
# vihkoset (PIZZALOVE_Nälkäiset apinat_kaikki kielet_2.12.2025.pdf ja
# PIZZA LOVE_Salatut pizzat_kaikki kielet_4.12.2025.pdf). Sama runko ja samat
# lohkot kuin koko saannoissa; pelimuodon omat tekstit ovat JSONissa
# avaimessa `kirjaset.<laji>` ja korvaavat perussaantojen tekstit.
#   singes:  ei apinakortteja, ei erityistilanteita (ei vihkosessakaan),
#            vuoro = heitto + yhdessa valmistaminen, loppu pisteytetaan.
#   secretes: vuoron jarjestys 1 pizza · 2 apinakortti · 3 noppa, salaisen
#            pizzan vaihto ja variantti; apinakorttien yleissaannosta vain
#            saastettavan kortin omistus (muu koskee peruspelin jarjestysta).
RAKENTEET = {
    'regles': [('otsake', 0), ('tarina', 0), ('materiel', 0), ('valmistelu', 0),
               ('vuoro', 1), ('siirto', 0), ('vaaka', 0),
               ('pizza', 1), ('apina', 0), ('erityis', 0), ('koti', 0),
               ('muodot', 1), ('kortit', 1), ('alatunniste', 0)],
    'singes': [('otsake', 0), ('tarina', 0), ('materiel', 0), ('valmistelu', 0),
               ('vuoro', 1), ('siirto', 0), ('vaaka', 0),
               ('pizza', 1), ('nalka_loppu', 0), ('alatunniste', 0)],
    'secretes': [('otsake', 0), ('tarina', 0), ('materiel_tasattu', 0), ('valmistelu', 0),
                 ('vuoro', 1), ('pizza', 0), ('salaiset_vaihto', 0), ('apina', 0),
                 ('siirto', 1), ('vaaka', 0),
                 ('erityis', 1), ('koti', 0), ('kortit', 1), ('alatunniste', 0)],
}


_lataa_konekaannokset()


def e(s):
    return html.escape(str(s), quote=False)


KAAVA = re.compile(r'\(?\d+\)?(?: [=+−<>–-] \(?\d+\)?)+')


def kaavat(s):
    """«3 = (2 + 7) − 6» ei katkea rivilta toiselle (mitattu 13.11.2026:
    «3 +» / «2 = 5»). Vain tekstisolmuihin, ei tageihin."""
    return re.sub(r'>([^<]+)<', lambda m: '>' + KAAVA.sub(
        lambda k: '<span class="kaava">%s</span>' % k.group(0), m.group(1)) + '<', s)


def ei_katkea(s):
    """«-pelimuodossa» ja «1–10» eivät katkea väliviivasta. Vain tyylien jälkeiseen tekstiin."""
    alku, loppu = s.rsplit('</style>', 1)
    return alku + '</style>' + re.sub(r'>([^<]+)<', lambda m: '>' + re.sub(
        r'(?<= )-\w+|\b\d+–\d+\b', lambda k: '<span class="kaava">%s</span>' % k.group(0),
        m.group(1)) + '<', loppu)


def ranska(s):
    """Ranskan valimerkit: sitova valilyonti ennen : ; ! ? » ja jalkeen «.
    Vain tekstiin, ei tageihin (tageissa ei ole valilyontia ennen naita)."""
    s = re.sub(r' ([:;!?»])', ' \\1', s)
    return s.replace('« ', '« ')


def viiri(iskulause):
    """Pizza Love -viiri pelin omasta lahteesta — EI uutta piirrosta."""
    teksti = open(PELIVALINTA, encoding='utf-8').read()
    m = re.search(r'const VIIRI_SVG = "(.*?)";\n', teksti, re.S)
    if not m:
        raise SystemExit('VIIRI_SVG ei loytynyt %s:sta' % PELIVALINTA)
    svg = m.group(1).replace('\\"', '"').replace(
        '<text class="viiri-iskulause"',
        '<text font-family="%s" font-size="5.6" font-weight="700" '
        'letter-spacing="0.1" fill="#fff"' % ISKULAUSE_KIRJASIN)
    return re.sub(r'(<text[^>]*>)[^<]*(</text>)',
                  lambda t: t.group(1) + e(iskulause) + t.group(2), svg)


# ⚠️ KIRJASIMET YHDESTA LAHTEESTA (korttisaannot.py). 📐 Mitattu 9.12.2026:
# tassa oli sama kahdeksan @font-face -saannon lohko kuin korttisaannoissa,
# MERKKI MERKILTA sama — ja sen lisaksi korttisaannoissa on arabian Tajawal
# (Marko 19.11.2026), jota tassa ei ollut. Konekaannetyt kielet latovat siis
# arabian laitteen varafontista, ja sama teksti tuli kahdella koneella 13-15 %
# eri levyisena. Kopion poisto ei ole siistimista: se on se korjaus.
from korttisaannot import ARAB, DDIN, KIRJASIMET, LATIN, LATIN_EXT   # noqa: E402,F401

# Kirjoitusjarjestelmat joita repo ei pakkaa mukaan (CJK, devanagari, kyrillinen,
# hangul, thai...): nimetaan Noton perheet, jotta CI:n `fonts-noto-core` ja
# `fonts-noto-cjk` valitaan AINA samoin eika laitteen oman listan mukaan.
# ⚠️ Macilla naita ei ole asennettuna, joten paikallinen tuloste eroaa CI:n
# tulosteesta naiden kielten osalta — sivumaara mitataan siksi CI:ssa.
VARAKIRJASIMET = ("'Noto Sans', 'Noto Sans CJK JP', 'Noto Sans CJK KR', "
                  "'Noto Sans CJK SC', 'Noto Sans Devanagari', 'Noto Sans Thai', "
                  "'Noto Sans Hebrew', 'Noto Sans Arabic'")

# QR piirretaan sivulla repon omalla koodaajalla (julkinen/play/qr.js).
QR_SKRIPTI = '''<script src="julkinen/play/qr.js"></script>
<script>document.getElementById('qr').innerHTML = norsuQrSvg(%s, { reunus: 4 });
document.querySelectorAll('[data-qr]').forEach(function (el) {
  el.innerHTML = norsuQrSvg(el.getAttribute('data-qr'), { reunus: 4 }); });</script>'''


def lista(kohdat, tagi='ul'):
    return '<%s class="lista">%s</%s>' % (
        tagi, ''.join('<li>%s</li>' % x for x in kohdat), tagi)


def pala(n):
    return '<img class="pala" src="julkinen/play/kuvat/pala/%d.webp" alt="%d">' % (n, n)


def palalasku(lasku):
    """«1 + 9 = 10» paloiksi: luvut palakuvina, merkit mustina."""
    osat = []
    for o in lasku.split():
        osat.append(pala(int(o)) if o.isdigit() else '<b>%s</b>' % {'-': '−'}.get(o, o))
    return '<div class="palat">%s</div>' % ''.join(osat)


# Pelin omat taytevarit (julkinen/play/apinavaaka/apinavaaka.js, VARIT).
TAYTEVARIT = ['#090A0D', '#E62448', '#FFDF00', '#1072B9', '#EF7925',
              '#824292', '#16A74F', '#7F3B1E', '#E473AA', '#6AC0B2']


def torni(n):
    """Taytetorni kuten verkkopelin varastossa: n samanvarista nappulaa
    pinossa ja paalla taytteen tarra. 🔵 Marko 13.11.2026: esimerkissa
    linjastolla on TORNEJA, ei paloja — kuvan ja tekstin on tasmattava."""
    vari = TAYTEVARIT[n - 1]
    # 🔵 Marko 13.11.2026: pyöreät tarrat eivät näytä oikeilta — pelkkä pino
    # kertoo, että täytteet liikkuvat pinoina. Luku alla.
    return ('<span class="torni-kuva">%s<span class="torni-luku">%d</span></span>'
            % ('<i style="background:%s"></i>' % vari * n, n))


# 🔵 Marko 13.11.2026: «Mikset käytä niitä oikeita pizzakortin kuvia?» →
# esimerkin pizzat ovat painetun ohjeen OIKEAT kortit (sivu 6, rasteroitu
# 400 dpi:lla, nuolen viiva korvattu kortin peilikuvalla):
# paperi/lauta/pizzakortti-<taytteet>.webp. Koottu kortti on vain varalla.
OIKEAT_KORTIT = {(9,): 'pizzakortti-9', (1, 3, 5): 'pizzakortti-1-3-5'}


def pizzakortti(taytteet):
    if tuple(taytteet) in OIKEAT_KORTIT:
        return ('<span class="pizzakortti"><img src="paperi/lauta/%s.webp" alt=""></span>'
                % OIKEAT_KORTIT[tuple(taytteet)])
    return koottu_pizzakortti(taytteet)


def koottu_pizzakortti(taytteet):
    """Lautapelin pizzakortti painetun kortin tapaan: oranssireunainen
    pizzalaatikko (paperi/lauta/pizzakortti-pohja.webp, painetusta ohjeesta)
    ja taytteiden tarrat pizzan paalla. 🔵 Marko 13.11.2026: esimerkissa on
    nayttava PIZZAT, muuten tornien ja pizzojen yhteys ei aukea."""
    paikat = {1: [(50, 50)], 2: [(37, 50), (63, 50)], 3: [(37, 39), (63, 39), (50, 63)],
              4: [(37, 37), (63, 37), (37, 63), (63, 63)]}[len(taytteet)]
    koko = 40 if len(taytteet) == 1 else 28
    tarrat = ''.join(
        '<span class="kortti-tarra" style="left:%d%%;top:%d%%;width:%d%%;background:%s">'
        '<img src="julkinen/play/apinavaaka/tayte/%d.webp" alt=""></span>'
        % (x, y, koko, TAYTEVARIT[n - 1], n) for n, (x, y) in zip(taytteet, paikat))
    return ('<span class="pizzakortti"><img src="paperi/lauta/pizzakortti-pohja.webp" alt="">%s</span>'
            % tarrat)


def kuva(nimi, luokka=''):
    return '<img class="%s" src="paperi/lauta/%s.webp" alt="">' % (luokka, nimi)


def leima(teksti, luokka):
    return '<div class="leima %s"><span>%s</span></div>' % (luokka, teksti)


def kortit_html(a, kieli='fr'):
    """Apinakortit 01–33 samasta lahteesta kuin sivu ja laatikon lappu."""
    if len(a['kortit']) != 33:
        raise SystemExit('Odotettiin 33 apinakorttia, loytyi %d' % len(a['kortit']))
    osat = []
    for k in a['kortit']:
        lisa = ''
        if k.get('huom'):
            lisa += '<span class="huom"><b>%s</b> %s</span>' % (e(a['huom']), e(k['huom']))
        if k.get('tarkennus'):
            # «Tarkennus :» valilyonnilla vain ranskaksi (9.12.2026: sk/de-lapussa
            # luki «Spresnenie :» / «Genauer :»).
            lisa += '<span class="huom"><b>%s%s</b> %s</span>' % (
                e(a['tarkennus']), ' :' if kieli == 'fr' else ':', e(k['tarkennus']))
        if k.get('virhe'):
            lisa += '<span class="huom">%s</span>' % e(k['virhe'])
        osat.append('<li class="apinakortti"><span class="nro">%02d</span>'
                    '<span class="teksti"><b>%s</b> %s%s</span></li>'
                    % (k['n'], e(k['nimi']), e(k['ohje']), lisa))
    return ''.join(osat)


YHTEINEN_CSS = '''
{kirjasimet}
  * {{ box-sizing: border-box; margin: 0; padding: 0 }}
  body {{ font-family: Teksti, {varat}, 'Helvetica Neue', Arial, sans-serif; color: {musta};
          background: #fff; -webkit-print-color-adjust: exact; print-color-adjust: exact }}
  b {{ font-weight: 700 }}
  img {{ display: block }}
  .kaava {{ white-space: nowrap }}
  .leima {{ position: absolute; border-radius: 50%; background: {leima}; color: #fff;
            display: flex; align-items: center; justify-content: center; text-align: center;
            font: 700 9pt/1.18 Otsikko, sans-serif; letter-spacing: .02em }}
'''


PAA = '''<!doctype html>
<html lang="{kieli}" data-suunta="{suunta}"><meta charset="utf-8"><title>{title}</title>
<style>
{yhteinen}
  @page {{ size: A4; margin: 6mm 7mm 5mm }}
  body {{ font-size: 8.7pt; line-height: 1.36 }}
  .kehys {{ border: .35mm solid {musta} }}
  section {{ margin-top: 2.6mm; padding: 3mm 5mm 2.4mm; position: relative }}
  .sivunvaihto {{ break-before: page; height: 0 }}
  .sivunvaihto + section {{ margin-top: 0 }}
  .vaihto {{ grid-template-columns: 1.4fr 1fr }}
  .loppu {{ display: grid; grid-template-columns: 1fr 1fr 30mm; column-gap: 6mm; align-items: start }}
  .loppu .apina-syo {{ width: 100%; margin: 0 }}
  .viiri svg, .qr svg {{ width: 100%; height: auto; display: block }}
  header {{ display: flex; align-items: flex-start; gap: 4.5mm; padding: 0 3.5mm 3mm 3mm }}
  .viiri {{ width: 31mm; flex: none }}
  .otsikko {{ flex: 1; padding-top: 3.2mm }}
  h1 {{ font: 700 22pt/1 Otsikko, sans-serif; text-transform: uppercase; color: {oranssi} }}
  .ala {{ font-weight: 700; font-size: 9.4pt; margin-top: 1.2mm }}
  .ingressi {{ font-size: 9pt; margin-top: 1.4mm }}
  .tiedot {{ list-style: none; display: flex; flex-wrap: wrap; gap: 1.8mm; margin-top: 2.2mm }}
  .tiedot li {{ background: {musta}; color: #fff; border-radius: 1.2mm; padding: 1.3mm 3mm 1.1mm;
                font: 700 9pt/1 Otsikko, sans-serif; text-transform: uppercase; letter-spacing: .02em }}
  .qr {{ flex: none; width: {qrmm}mm; text-align: center; padding-top: 3.2mm }}
  .qr span {{ display: block; margin-top: .8mm; font: 700 7pt/1.15 Otsikko, sans-serif;
              text-transform: uppercase; letter-spacing: .02em }}
  h2 {{ font: 700 17pt/1 Otsikko, sans-serif; text-transform: uppercase; color: {oranssi};
        margin-bottom: 2mm; break-after: avoid }}
  h3 {{ font: 700 10pt/1.1 Otsikko, sans-serif; text-transform: uppercase; letter-spacing: .015em;
        margin: 2.6mm 0 .9mm; break-after: avoid }}
  .palkki {{ background: {musta}; color: #fff; margin: 0 0 1.6mm; padding: 1.1mm 2.2mm .8mm }}
  p {{ margin-bottom: 1.3mm }}
  ul.lista, ol.lista {{ margin: 0 0 1.2mm; margin-inline-start: 4.2mm }}
  ul.lista li, ol.lista li {{ margin-bottom: .6mm }}
  .pieni {{ font-size: 7.6pt; opacity: .8 }}
  .ruudukko {{ display: grid; column-gap: 6mm }}
  .r2 {{ grid-template-columns: 1fr 1fr }}
  .r3 {{ grid-template-columns: 1fr 1fr 1fr }}
  .ruudukko > div > h3:first-child, .ruudukko > div > .palkki:first-child {{ margin-top: 0 }}

  /* sivu 1 */
  .tarina {{ display: flex; gap: 5mm; align-items: center }}
  .tarina > div {{ flex: 1 }}
  .tarina img {{ width: 31mm; flex: none }}
  .tarina h3 {{ margin-top: 0 }}
  .tarina .tavoite {{ border-top: .35mm solid {musta}; margin-top: 1.8mm; padding-top: 1.6mm }}
  .materiel .sisalto {{ font-weight: 700; margin-bottom: 2.4mm }}
  .materiel .ruudukko {{ grid-template-columns: 1fr 1fr 1fr }}
  .plateau {{ width: 100%; border: .2mm solid {viiva}; margin-bottom: 2.4mm }}
  .osa h3 {{ margin-top: 0 }}
  .osa {{ margin-bottom: 2mm }}
  .osa-kuva {{ width: 100%; margin-bottom: 1mm }}
  .pieni-kuva {{ width: 19mm; float: inline-end; margin: 0 0 .5mm;
                 margin-inline-start: 2mm }}
  .kuvapaikka {{ position: relative; margin: 0 0 1mm }}
  .kuvapaikka .osa-kuva {{ width: 78%; margin-top: 3mm }}
  .leima.torni {{ width: 21mm; height: 21mm; right: 0; top: -1mm }}
  .taytteet {{ display: grid; grid-template-columns: repeat(10, 1fr); gap: 1.5mm; margin-top: 1.4mm;
               border-top: .35mm solid {musta}; padding-top: 2mm }}
  .taytteet h3 {{ grid-column: 1 / -1; margin: 0 }}
  .taytteet figure {{ text-align: center }}
  .taytteet .pala {{ width: 7.6mm; margin: 0 auto .5mm }}
  .taytteet figcaption {{ font: 700 8pt/1.05 Otsikko, sans-serif; text-transform: uppercase }}

  /* sivu 2 */
  .vaiheet {{ list-style: none; display: grid; grid-template-columns: repeat(3, 1fr); gap: 3mm; margin: 1mm 0 2mm }}
  .vaiheet li {{ background: {musta}; color: #fff; border-radius: 1.2mm; padding: 2mm 3mm;
                 display: flex; align-items: center; gap: 2.4mm;
                 font: 700 10.5pt/1.1 Otsikko, sans-serif; text-transform: uppercase }}
  .vaiheet .nro {{ flex: none; width: 7mm; height: 7mm; border-radius: 50%; background: {oranssi};
                   color: #fff; display: flex; align-items: center; justify-content: center;
                   font: 900 12pt/1 Viiri, sans-serif }}
  .tapa figure {{ margin-bottom: 1.6mm; break-inside: avoid }}
  .tapa .kuva {{ width: 100%; border-radius: 1mm; aspect-ratio: 640 / 300; object-fit: cover }}
  figcaption {{ font-size: 7.8pt; line-height: 1.25; margin-top: .6mm; font-weight: 700 }}
  .tapa h3.palkki {{ min-height: 9.4mm; display: flex; align-items: center }}
  .huomiot {{ margin-top: 1mm }}
  .vinkki {{ background: {musta}; color: #fff; border-radius: 1.2mm; padding: 2mm 3mm; margin-top: 2mm }}
  .vinkki h3 {{ color: {oranssi}; margin: 0 0 .6mm }}
  .vinkki p {{ margin: 0 }}
  .vaaka {{ border: .45mm dashed {musta}; display: grid; grid-template-columns: 54mm 1fr 28mm; column-gap: 5mm; align-items: center;
            align-items: start }}
  .vaaka-peli {{ position: relative }}
  .vaaka-apina {{ width: 100%; margin-top: 1mm }}
  /* noppa vasempaan ylakulmaan: pelissa nopan luku = punnukset vasemmalla */
  .vaaka-noppa {{ position: absolute; left: 0; top: 1mm; width: 12mm }}
  .vaaka-kuvateksti {{ text-align: center; font-weight: 700; font-size: 7.8pt; margin: .6mm 0 0 }}
  .vaaka {{ font-size: 8.4pt; line-height: 1.32; padding-top: 2.6mm; padding-bottom: 2mm }}
  .vaaka ol.lista li {{ margin-bottom: .3mm }}
  .vaaka-linkki {{ padding-top: 21mm }}
  .vaaka-qr {{ width: 25mm; margin: 0 auto 1.2mm }}
  .vaaka-qr svg {{ width: 100%; height: auto; display: block }}
  .vaaka-linkki p {{ margin: 0; font-size: 8pt; line-height: 1.28; text-align: center }}

  .leima.lapset {{ width: 22mm; height: 22mm; right: 4mm; top: -4mm }}

  /* sivu 3 */
  .esim-pizzat {{ display: flex; gap: 6mm; margin: 1mm 0 1.6mm }}
  .linjasto-esim {{ position: relative; margin: 1.4mm 0 1.6mm; break-inside: avoid }}
  .linjasto-kuva {{ width: 46mm; display: block; margin: 0 auto }}
  .nimi-linjasto, .nimi-varasto {{ position: absolute; font: 700 7pt/1 Otsikko, sans-serif;
                                   text-transform: uppercase; letter-spacing: .04em; color: #555 }}
  .nimi-linjasto {{ left: 57%; top: 50%; transform: translate(-50%, -50%) }}
  .nimi-varasto {{ right: 2mm; top: -2.6mm }}
  .linjasto-esim figcaption {{ font-weight: 700; font-size: 8pt; text-align: center; margin-top: 1.2mm }}
  .palat {{ display: flex; align-items: center; gap: 1mm }}
  .palat .pala {{ width: 8mm }}
  .palat b {{ font: 900 13pt/1 Viiri, sans-serif }}
  .sydan {{ display: flex; gap: 2.4mm; align-items: center; margin-top: 1.6mm }}
  .sydan img {{ width: 15mm; flex: none }}
  .sydan p {{ margin: 0 }}
  .apina {{ display: flex; gap: 4mm; align-items: center }}
  .apina img {{ width: 20mm; flex: none; border-radius: 1.4mm }}
  .apina p {{ margin: 0 }}
  .koti {{ display: grid; grid-template-columns: 1fr 1.25fr; column-gap: 6mm; align-items: start }}
  .koti h2 {{ grid-column: 1 / -1; grid-row: 1 }}
  .koti > div {{ grid-row: 2 }}
  .koti > div img {{ width: 30mm; margin: 1.5mm auto 0 }}
  .hoyry-esim {{ display: flex; align-items: center; gap: 3mm; margin-top: 1mm }}
  .hoyry-esim p {{ margin: 0; font-size: 8.2pt }}

  /* sivu 4 */
  .johdanto {{ font-size: 9.6pt; margin-bottom: 0 }}
  .muoto {{ break-inside: avoid; padding-top: 0 }}
  .muoto-yla {{ display: flex; align-items: center; gap: 6mm; margin-bottom: 2.4mm }}
  .banneri {{ flex: 0 0 62mm; background: {musta}; color: #fff; text-align: center;
              padding: 1.8mm 0 4mm; margin: 0; font: 900 14pt/1 Viiri, sans-serif; text-transform: uppercase;
              clip-path: polygon(0 0, 100% 0, 100% 70%, 50% 100%, 0 70%) }}
  .banneri .oranssi {{ color: {oranssi} }}
  .muoto .kuvaus {{ flex: 1; font-weight: 700; margin: 0 }}
  .m-ingressi {{ font-size: 9.4pt }}
  .m-palstat {{ display: grid; grid-template-columns: 1fr 1fr 1fr; column-gap: 6mm }}
  .m-osa {{ margin-bottom: 1.6mm }}
  .m-lisa {{ margin-top: 3mm }}
  .pisteet table {{ border-collapse: collapse; width: 100%; font-size: 8.4pt; margin-bottom: 1.6mm }}
  .pisteet th {{ text-align: start; white-space: nowrap; padding: .9mm 0; vertical-align: top;
                 padding-inline-end: 2mm;
                 font: 700 9pt/1.2 Otsikko, sans-serif; text-transform: uppercase; color: {oranssi} }}
  .pisteet td {{ padding: .9mm 0; vertical-align: top }}
  .pisteet tr + tr {{ border-top: .2mm solid #d6d6d6 }}
  .apina-syo {{ width: 26mm; margin: 1mm auto 0 }}
  .apina-koko {{ width: 34mm; margin: 4mm auto 0 }}

  /* sivu 5: apinakortit */
  .kortit-otsake {{ display: flex; gap: 5mm; align-items: center }}
  .kortit-otsake img {{ width: 22mm; border-radius: 1.4mm; flex: none }}
  .kortit-otsake p {{ margin: 0 0 .8mm }}
  ol.kortit {{ list-style: none; columns: 3; column-gap: 5mm; margin-top: 2.6mm }}
  .apinakortti {{ display: flex; gap: 1.6mm; break-inside: avoid; margin-bottom: 1.4mm;
                  font-size: 7.4pt; line-height: 1.26 }}
  .apinakortti .nro {{ flex: none; width: 5mm; height: 5mm; border-radius: 50%; background: {oranssi};
                       color: #fff; font: 900 6.4pt/1 Viiri, sans-serif; display: flex;
                       align-items: center; justify-content: center }}
  .apinakortti .huom {{ display: block; font-size: 6.8pt; opacity: .78; margin-top: .2mm }}

  footer {{ margin-top: 2.6mm; padding-top: 1.4mm; border-top: .35mm solid {musta}; font-size: 7pt;
            display: flex; flex-direction: column; gap: .6mm }}
  footer .oikeudet {{ white-space: nowrap }}
  footer b {{ color: {oranssi} }}
  /* ---- oikealta vasemmalle kirjoitettavat kielet (Marko 18.11.2026) ----------
     «Älä käännä koko asettelua, vain tekstin suunta.» SAMA SOPIMUS kuin
     sivustolla (julkinen/tyyli.css) ja korttiarkissa (koteloarkki.py): ensin
     teksti rtl:ksi, sitten takaisin ltr:ksi ne kohdat joiden JARJESTYS on
     sisaltoa eika kielta. Toinen saanto voittaa TARKKUUDELLA ([lang]) eika
     jarjestyksella — tassa repossa jarjestykseen nojaava saanto on kaatanut
     viisi korjausta yhdessa paivassa (ks. CLAUDE.md, css-jarjestys).
     ⚠️ direction PERIYTYY, joten rtl:n saava li vie mukanaan flex-lastensa
     jarjestyksen. Siksi .apinakortti ja .palat ovat listassa.
     ⚠️ Laskut on pakko lukita: UAX #9:n saanto N1 kohtelee numeroita oikealta
     vasemmalle, joten «3 = 5 − 2» kaantyisi rtl-kappaleessa — ja tama on
     matikkapeli, jossa kaava on SISALTOA.
     ⛔ Numerovaleja («2–4 pelaajaa») EI eristeta: niiden kuuluu kaantya
     arabiassa (W3C i18n, strings-and-bidi). */
  html[data-suunta="rtl"] :is(h1, h2, h3, p, li, ul, ol, td, th, figcaption) {{ direction: rtl }}
  html[data-suunta="rtl"][lang] :is(.kaava, .palat, .palat *, .apinakortti,
      .taytteet, .vaiheet, .tiedot, a) {{ direction: ltr }}
  html[data-suunta="rtl"][lang] .apinakortti .teksti {{ direction: rtl }}
</style>
'''

BLOKIT = {
    'otsake': '''<header class="kehys">
  <div class="viiri">{viiri}</div>
  <div class="otsikko">
    <h1>{h1}</h1>
    <div class="ala">{alaotsikko}</div>
    <p class="ingressi">{ingressi}</p>
    <ul class="tiedot">{tiedot}</ul>
  </div>
  <div class="qr"><div id="qr"></div><span>{qr_teksti}</span></div>
</header>''',
    'tarina': '''<section class="kehys tarina">
  <div><h3>{tarina_otsikko}</h3><p>{tarina}</p></div>
  {kuva_singe}
</section>''',
    'materiel': '''<section class="kehys materiel">
  <h2>{osat_otsikko}</h2>
  <p class="sisalto">{sisalto}</p>
  <div class="ruudukko">
    <div>{kuva_plateau}{osat_a}</div>
    <div>{osat_b}</div>
    <div>{osat_c}</div>
  </div>
  <div class="taytteet"><h3>{taytteet_otsikko}</h3>{taytteet}</div>
</section>''',
    'valmistelu': '''<section class="kehys">
  <div class="ruudukko r2">
    <div><h2>{ennen_otsikko}</h2>{ennen}<p class="pieni">{ennen_video}</p></div>
    <div><h2>{valmistelut_otsikko}</h2>{valmistelut}</div>
  </div>
</section>''',
    'vuoro': '''<section class="kehys">
  <h2>{vuoro_otsikko}</h2>
  <p>{vuoro}</p>
  <ol class="vaiheet">{vaiheet}</ol>
  {perusmuoto_p}
</section>''',
    'siirto': '''<section class="kehys">
  <h2>{siirto_otsikko}</h2>
  <p>{siirto}</p>
  <div class="ruudukko r3">
    <div>{tapa_a}<div class="huomiot"><h3>{huomautukset_otsikko}</h3>{huomautukset}</div></div>
    <div>{tapa_b}<div class="vinkki"><h3>{vinkki_otsikko}</h3><p>{vinkki}</p></div>
      <h3>{ei_siirtoa_otsikko}</h3><p>{ei_siirtoa}</p></div>
    <div>{tapa_c}</div>
  </div>
</section>''',
    # 🔵 Marko 13.11.2026: kuvana pelin SUMMASIIRTO tasapainossa (3 = 1 + 2,
    # lamppu palaa) ja oikea 3D-noppa, ei 3 = 3 -tilannetta eika nopan tahkoa.
    # Kuvat otettu pelista (avPulma {d:3, lin:[], pizzat:[[1,2]]}).
    # 🔵 Marko 13.11.2026: painetun ohjeen nuolikaavio on «mallia insinööreille»;
    # lapsille on verkon apinavaaka (sama apina, punnitus, lamppu syttyy), joten
    # kaavion tilalla on pelin apina ja suora linkki «Apinavaaka tutuksi»
    # -harjoitukseen (?tila=harjoitus).
    'vaaka': '''<section class="vaaka">
  {leima_lapset}
  <div class="vaaka-peli"><img class="vaaka-apina" src="paperi/lauta/balance-jeu.webp" alt="">
    <img class="vaaka-noppa" src="paperi/lauta/noppa-3.webp" alt="3"><p class="vaaka-kuvateksti">{vaaka_kuvateksti}</p></div>
  <div><h2>{vaaka_otsikko}</h2><p>{vaaka}</p><p><b>{vaaka_valmistelu}</b></p>{vaaka_vaiheet}</div>
  <div class="vaaka-linkki"><div class="vaaka-qr" data-qr="{vaaka_peli_osoite}"></div>
    <p><b>{vaaka_peli_otsikko}</b><br>{vaaka_peli}</p></div>
</section>''',
    'pizza': '''<section class="kehys">
  <h2>{pizza_otsikko}</h2>
  <div class="ruudukko r3">
    <div><p>{pizza}</p>{pizza_vaiheet}</div>
    <div>{pizza_saannot}
      <div class="sydan"><img src="julkinen/play/kuvat/halaus.webp" alt=""><div>
        <h3 style="margin-top:0">{sydan_otsikko}</h3><p>{sydan}</p></div></div></div>
    <div><h3 style="margin-top:0">{esimerkki_otsikko}</h3><p>{esimerkki}</p>{esim}
      <p class="pieni">{ei_pizzaa}</p></div>
  </div>
</section>''',
    'apina': '''<section class="kehys apina">
  <img src="julkinen/play/apinavaaka/apinakortti.webp" alt="">
  <div><h2>{apina_otsikko}</h2><p>{apina}</p></div>
</section>''',
    'erityis': '''<section class="kehys">
  <h2>{erityis_otsikko}</h2>
  <p>{erityis}</p>
  <div class="ruudukko r2">
    <div><h3>{havikki_otsikko}</h3><p>{havikki}</p>{havikki_lista}</div>
    <div><h3>{juhla_otsikko}</h3><p>{juhla}</p></div>
  </div>
</section>''',
    # 🔵 Marko 13.11.2026: pizzalaatikko tekstin alle, ei vasempaan reunaan.
    'koti': '''<section class="kehys koti">
  <h2>{valinnaiset_otsikko}</h2>
  <div><h3 style="margin-top:0">{kaikille_otsikko}</h3><p>{kaikille}</p>{kuva_amour}</div>
  <div><h3 style="margin-top:0">{hoyry_otsikko}</h3><p>{hoyry}</p>{hoyry_esim}</div>
</section>''',
    'muodot': '''<section class="kehys">
  <h2>{muodot_otsikko}</h2>
  <p class="johdanto">{muodot_ingressi}</p>
</section>
{apinat}
{salatut}''',
    'kortit': '''<section class="kehys">
  <div class="kortit-otsake">
    <img src="julkinen/play/apinavaaka/apinakortti.webp" alt="">
    <div><h2>{kortit_otsikko}</h2><p>{kortit_ingressi}</p><p>{kortit_kaytto}</p>
      {kortit_yleinen_p}{kortit_verkossa_p}</div>
  </div>
  <ol class="kortit">{kortit}</ol>
</section>''',
    'alatunniste': '''<footer>
  <span>{videot} <b>{nakyva}</b></span>
  <span class="oikeudet">{oikeudet} © Merkitysten Oy 2026</span>
</footer>''',
    'nalka_loppu': '''<section class="kehys loppu">
  <div><h2>{loppu_otsikko}</h2>{loppu_html}<p class="pieni">{loppu_huom}</p></div>
  <div class="pisteet"><table>{pisteet}</table></div>
  {kuva_syo}
</section>''',
    'salaiset_vaihto': '''<section class="kehys">
  <div class="ruudukko vaihto">
    <div><h2>{vaihto_otsikko}</h2>{vaihto_html}</div>
    <div><h2>{variante_otsikko}</h2>{variante_html}</div>
  </div>
</section>''',
}
# 🔵 Marko 17.12.2026 («Tee se»): Salattujen pizzojen etusivulla osat
# tasataan palstoihin. Vakiojaossa oikea palsta (laatikot, pizzakortit,
# apinakortit, apinavaaka) oli saksaksi 80–120 pt muita pidempi ja
# valmistelut valuivat sivulle 2 (6 sivua, katto 5). Apinavaaka siirtyy
# keskipalstaan täytteiden alle: vaaka punnitsee täytteitä. Vain tämä
# vihko; koko säännöt ja Nälkäiset apinat pysyvät vakiojaossa.
BLOKIT['materiel_tasattu'] = (BLOKIT['materiel'].replace('{osat_b}', '{osat_b_tasattu}')
                              .replace('{osat_c}', '{osat_c_tasattu}'))


# 🔵 Marko 13.11.2026: sydänpizzojen (arvo 10) kuvake on halaava pizzalaatikko
# sydämineen (julkinen/play/kuvat/halaus.webp), ei pelkkä sydän.
def eristykset(html):
    """Tunnisteet ja laskut <bdi>:hin — RUNGOSSA, ei <title>:ssa.

    🔵 Toimeksianto 9.12.2026 (A.5, rtl). ⚠️ SAMA KEINO JA SAMA RAJAUS KUIN
    MUUALLA: `rakenna.eristatunnisteet` (verkkosivut) ja `koteloarkki.py`
    (painettu arkki) — ei kolmatta toteutusta, joka ajautuisi erilleen.
    ⛔ EI <title>:een: siella markup nakyisi merkkeina.

    📐 Miksi tama tarvitaan vaikka CSS lukitsee `.kaava`n ja `.palat`in
    ltr:ksi: lukitus kattaa vain ne lohkot joilla on luokka. `Pizza Love®`,
    `01–33` ja leipatekstin sisaiset laskut (`3 = 3`) ovat tavallisessa
    kappaleessa, ja UAX #9:n saanto N1 kaantaisi ne arabiankielisessa
    virkkeessa. Mitattu 9.12.2026: 9 eristamatonta regles-HTML:ssa, 8 singes,
    9 secretes — vartija `tyokalut/rtlkoe.py` (lautakoe)."""
    sys.path.insert(0, TANNE)
    import rakenna as rk
    paa, erotin, runko = html.partition('</title>')
    if not erotin:
        return rk.eristatunnisteet(html)
    return paa + erotin + rk.eristatunnisteet(runko)


def regles_html(kieli, s, a, rakenne):
    k = KIELET[kieli]
    taytteet = ''.join(
        '<figure>%s<figcaption>%s</figcaption></figure>' % (pala(i + 1), e(n))
        for i, n in enumerate(s['taytteet']))
    vaiheet = ''.join('<li><span class="nro">%d</span>%s</li>' % (i + 1, e(v))
                      for i, v in enumerate(s['vaiheet']))
    tavat = []
    for t in s['tavat']:
        kuvat = ''.join('<figure>%s<figcaption>%s</figcaption></figure>'
                        % (kuva(n, 'kuva'), e(c)) for n, c in zip(t['kuvat'], t['kuvateksti']))
        tavat.append('<div class="tapa"><h3 class="palkki">%s) %s</h3><p>%s</p>%s</div>'
                     % (t['kirjain'], e(t['otsikko']), e(t['html']), kuvat))
    # 🔵 Marko 13.11.2026: «Mikset käytä sitä peliohjeen kuvaa, jossa linjasto
    # on pyöreänä ja siinä on jopa ne oikeat täytteet kuvattuna?» → painetun
    # ohjeen esimerkkikuva (sivu 6; Nälkäisille apinoille sen oma vihko),
    # vektorista 300 dpi:lla: paperi/lauta/linjasto-<tornit>.webp.
    # Pizzakortit ja ympyröinnit ovat kuvassa valmiina.
    palat = s.get('esimerkki_palat', [[9], [1, 3, 5]])
    tornit = sorted(n for pizza in palat for n in pizza)
    esim = ('<figure class="linjasto-esim"><img class="linjasto-kuva" src="paperi/lauta/linjasto-%s.webp" alt="">'
            '<span class="nimi-linjasto">%s</span><span class="nimi-varasto">%s</span>'
            '<figcaption>%s</figcaption></figure>'
            % ('-'.join(map(str, tornit)), e(s['linjasto_nimi']), e(s['varasto_nimi']),
               e(s['linjasto_teksti'])))
    hoyry = ''.join('<div class="hoyry-esim">%s<p>%s</p></div>'
                    % (palalasku(x['lasku']), e(x['teksti'])) for x in s['hoyry_esimerkit'])
    pisteet = ''.join('<tr><th>%s</th><td>%s</td></tr>' % (e(p), e(t))
                      for p, t in s['apinat']['pisteet'])

    def muoto(m, kuvaosa=''):
        """Kolme palstaa: kolme ensimmaista osaa rinnakkain; neljas osa
        (Salatut pizzat: Variante) ensimmaisen palstan alle ja lisaosa
        (Nalkaiset apinat: pisteet) viimeisen palstan loppuun — sinne minne
        se sisallossa kuuluu, ei uudelle riville."""
        sanat = m['nimi'].split(' ', 1)
        osa = ['<h3 class="palkki">%s</h3>%s' % (e(o['otsikko']), o['html'])
               for o in m['osat']]
        sarakkeet = osa[:3]
        for x in osa[3:]:
            sarakkeet[0] += '<div class="m-lisa">%s</div>' % x
        sarakkeet[-1] += kuvaosa
        sarakkeet[0] += m.get('kuva_alle', '')
        palstat = ''.join('<div class="m-osa">%s</div>' % x for x in sarakkeet)
        return ('<section class="muoto kehys"><div class="muoto-yla">'
                '<h2 class="banneri"><span class="oranssi">%s</span> %s</h2>'
                '<p class="kuvaus">%s</p></div><p class="m-ingressi">%s</p>'
                '<div class="m-palstat">%s</div></section>'
                % (e(sanat[0]), e(sanat[1] if len(sanat) > 1 else ''), e(m['kuvaus']),
                   e(m['ingressi']), palstat))

    # 🔵 Marko 13.11.2026: apina vasempaan palstaan, jossa on tilaa, eika
    # sita leikata: kokonainen syova apina (julkinen/kuvat/basso-syo.webp).
    apinat_lisa = ('<div class="pisteet"><table>%s</table><p class="pieni">%s</p></div>'
                   % (pisteet, e(s['apinat']['huom'])))
    s = dict(s, apinat=dict(s['apinat'], kuva_alle='<img class="apina-koko" src="julkinen/kuvat/basso-syo.webp" alt="">'))

    v = dict(
        kieli=kieli, suunta=tekstisuunta(kieli), title=e(s['title']), musta=MUSTA, oranssi=ORANSSI, viiva=VIIVA,
        qrmm=QR_MM,
        yhteinen=YHTEINEN_CSS.format(kirjasimet=KIRJASIMET, musta=MUSTA, leima=LEIMA,
                                      varat=VARAKIRJASIMET),
        viiri=viiri(s['iskulause']), h1=e(s['h1']), alaotsikko=e(s['alaotsikko']),
        ingressi=e(s['ingressi']),
        tiedot=''.join('<li>%s</li>' % e(x) for x in s['tiedot']),
        qr_teksti=s['qr_teksti'],
        tarina_otsikko=e(s['tarina_otsikko']), tarina=e(s['tarina']),
        kuva_singe=kuva('singe-pense', 'tarina-kuva'),
        osat_otsikko=e(s['osat_otsikko']), sisalto=e(s['sisalto']),
        kuva_plateau=kuva('plateau', 'plateau'),
        osat_a=osat_html([s['osat'][2]], s), osat_b=osat_html([s['osat'][1]], s),
        osat_c=osat_html([s['osat'][0]] + s['osat'][3:], s),
        osat_b_tasattu=osat_html([s['osat'][1]] + s['osat'][5:], s),
        osat_c_tasattu=osat_html([s['osat'][0]] + s['osat'][3:5], s),
        taytteet_otsikko=e(s['taytteet_otsikko']), taytteet=taytteet,
        ennen_otsikko=e(s['ennen_otsikko']), ennen=lista(s['ennen']),
        ennen_video=e(s['ennen_video']),
        valmistelut_otsikko=e(s['valmistelut_otsikko']), valmistelut=lista(s['valmistelut']),
        vuoro_otsikko=e(s['vuoro_otsikko']), vuoro=e(s['vuoro']), vaiheet=vaiheet,
        perusmuoto=e(s['perusmuoto']),
        siirto_otsikko=e(s['siirto_otsikko']), siirto=s['siirto'],
        tapa_a=tavat[0], tapa_b=tavat[1], tapa_c=tavat[2],
        huomautukset_otsikko=e(s['huomautukset_otsikko']), huomautukset=lista(s['huomautukset']),
        vinkki_otsikko=e(s['vinkki_otsikko']), vinkki=e(s['vinkki']),
        ei_siirtoa_otsikko=e(s['ei_siirtoa_otsikko']), ei_siirtoa=e(s['ei_siirtoa']),
        leima_lapset=leima(s['leima_lapsille'], 'lapset'),
        vaaka_peli_otsikko=e(s['vaaka_peli_otsikko']), vaaka_peli=e(s['vaaka_peli']),
        vaaka_peli_osoite=s['vaaka_peli_osoite'], vaaka_kuvateksti=e(s['vaaka_kuvateksti']),
        vaaka_otsikko=e(s['vaaka_otsikko']), vaaka=e(s['vaaka']),
        vaaka_valmistelu=e(s['vaaka_valmistelu']), vaaka_vaiheet=lista(s['vaaka_vaiheet'], 'ol'),
        pizza_otsikko=e(s['pizza_otsikko']), pizza=e(s['pizza']),
        pizza_vaiheet=lista(s['pizza_vaiheet'], 'ol'), pizza_saannot=lista(s['pizza_saannot']),
        sydan_otsikko=e(s['sydan_otsikko']), sydan=e(s['sydan']),
        esimerkki_otsikko=e(s['esimerkki_otsikko']), esimerkki=e(s['esimerkki']), esim=esim,
        ei_pizzaa=e(s['ei_pizzaa']),
        apina_otsikko=e(s['apina_otsikko']), apina=e(s['apina']),
        erityis_otsikko=e(s['erityis_otsikko']), erityis=e(s['erityis']),
        havikki_otsikko=e(s['havikki_otsikko']), havikki=e(s['havikki']),
        havikki_lista=lista(s['havikki_lista']),
        juhla_otsikko=e(s['juhla_otsikko']), juhla=e(s['juhla']),
        kuva_amour=kuva('boite-amour'),
        valinnaiset_otsikko=e(s['valinnaiset_otsikko']),
        kaikille_otsikko=e(s['kaikille_otsikko']), kaikille=e(s['kaikille']),
        hoyry_otsikko=e(s['hoyry_otsikko']), hoyry=e(s['hoyry']), hoyry_esim=hoyry,
        muodot_otsikko=e(s['muodot_otsikko']), muodot_ingressi=e(s['muodot_ingressi']),
        apinat=muoto(s['apinat'], apinat_lisa), salatut=muoto(s['salatut']),
        kortit_otsikko=e(s['kortit_otsikko']), kortit_ingressi=e(s.get('kortit_ingressi', a['ingressi'])),
        kortit_kaytto=e(a['kaytto']), kortit_huom=e(a['huom']), kortit_yleista=e(a['yleista']),
        kortit=kortit_html(a, kieli),
        # 🔵 Marko 9.12.2026: maininta verkon animoiduista apinakorteista.
        kortit_verkossa_p=('<p>%s <a href="%s" style="color:%s;text-decoration:none"><b>%s</b></a></p>' % (
            e(s['kortit_verkossa']), s['kortit_osoite'], ORANSSI, s['kortit_osoite'].replace('https://', '')))
        if s.get('kortit_verkossa') else '',
        videot=e(s['videot']), nakyva=s['osoite'].replace('https://', ''),
        oikeudet=e(s['oikeudet']),
        qr_skripti=QR_SKRIPTI % json.dumps(s['osoite']),
        perusmuoto_p=('<p class="pieni">%s</p>' % e(s['perusmuoto'])) if s.get('perusmuoto') else '',
        kortit_yleinen_p=('<p><b>%s</b> %s</p>' % (e(a['huom']), e(s.get('kortit_yleista', a['yleista']))))
                         if s.get('kortit_yleista', a['yleista']) else '',
        loppu_otsikko=e(s['apinat']['osat'][2]['otsikko']), loppu_html=s['apinat']['osat'][2]['html'],
        loppu_huom=e(s['apinat']['huom']), pisteet=pisteet, kuva_syo='<img class="apina-syo" src="julkinen/kuvat/basso-syo.webp" alt="">',
        vaihto_otsikko=e(s['salatut']['osat'][2]['otsikko']), vaihto_html=s['salatut']['osat'][2]['html'],
        variante_otsikko=e(s['salatut']['osat'][3]['otsikko']), variante_html=s['salatut']['osat'][3]['html'])
    osat, vaihtaja, alku, loppu = [], '<div class="sivunvaihto"></div>', '', ''
    if k.get('kone'):
        vaihtaja, alku, loppu = '</div><div class="sivu">', '<div class="sivu">', '</div>' + SOVITUS
    for nimi, vaihto in rakenne:
        osat.append((vaihtaja if vaihto else '') + BLOKIT[nimi].format(**v))
    return eristykset(PAA.format(**v) + alku + '\n'.join(osat) + loppu + '\n'
                       + v['qr_skripti'] + '\n</html>')


def osat_html(osat, s):
    h = ''
    for o in osat:
        img = ''
        if o['kuva'] == 'tours':
            img = ('<div class="kuvapaikka">%s%s</div>'
                   % (kuva('tours', 'osa-kuva'), leima(s['leima_torni'], 'torni')))
        elif o['kuva']:
            img = kuva(o['kuva'], 'pieni-kuva')
        h += '<div class="osa">%s<h3>%s</h3><p>%s</p></div>' % (img, e(o['otsikko']), o['html'])
    return h


def guide_html(kieli, s):
    """Aloitusopas painetun pikaohjeen taitolla: musta otsakepalkki, vasemmalla
    painetun ohjeen kuvasarake A–I, oikealla teksti; vaiheet 1–3 mustassa
    paneelissa oranssein otsikoin. Leimat samoille paikoille kuin painetussa
    (keskipisteet ja halkaisijat mitattu 300 dpi:n rasterista)."""
    k = KIELET[kieli]
    g = s['guide']
    px = 25.4 / 300  # mm / pikseli (300 dpi)
    # leimat kuvasarakkeen koordinaateissa (sarake rajattu y = 170 px alkaen)
    leimat = [(s['leima_torni'], 1075.5, 388.5 - 170, 373), (s['leima_lapsille'], 1090.5, 2138.5 - 170, 309)]
    leimat_html = ''.join(
        '<div class="leima" style="left:%.2fmm;top:%.2fmm;width:%.2fmm;height:%.2fmm"><span>%s</span></div>'
        % ((x - (d + 8) / 2) * px, (y - (d + 8) / 2) * px, (d + 8) * px, (d + 8) * px, t)
        for t, x, y, d in leimat)
    vaiheet = ''.join('<h3>%s</h3>%s' % (e(v['otsikko']), lista(v['kohdat'])) for v in g['vaiheet'])
    lippu = lippu_html(kieli)
    return eristykset('''<!doctype html>
<html lang="{kieli}" data-suunta="{suunta}"><meta charset="utf-8"><title>{title}</title>
<style>
{yhteinen}
  @page {{ size: 210mm 210mm; margin: 0 }}
  html, body {{ width: 210mm; height: 210mm; overflow: hidden }}
  body {{ position: relative; font-size: 8.7pt; line-height: 1.3 }}
  .otsake {{ position: absolute; left: 0; top: 0; width: 210mm; height: {otsake_mm:.2f}mm;
             background: {otsake_tausta}; display: flex; align-items: center; padding: 0 6.1mm }}
  .lisez {{ font: 700 19pt/1 Otsikko, sans-serif; color: {leima}; letter-spacing: .01em }}
  .nimi {{ margin-left: auto; display: flex; align-items: center; gap: 2.6mm;
           font: 700 15pt/1 Otsikko, sans-serif; color: #fff; letter-spacing: .01em }}
  .nimi svg {{ width: 6mm; height: 6mm; display: block }}
  .lippukoodi {{ font: 700 11pt/1 Otsikko, sans-serif; letter-spacing: .04em;
                 opacity: .85 }}
  .logo {{ height: 6.8mm; margin-left: 12mm }}
  .kuvat {{ position: absolute; left: 0; top: {otsake_mm:.2f}mm; width: {sarake_mm:.2f}mm }}
  .kuvat > img {{ width: 100% }}
  .leima {{ font-size: 11.5pt; line-height: 1.12 }}
  .teksti {{ position: absolute; left: 108.5mm; right: 6mm; top: 19mm; bottom: 6mm;
             display: flex; flex-direction: column }}
  h3 {{ font: 700 12.4pt/1 Otsikko, sans-serif; text-transform: uppercase; margin: 0 0 1.3mm;
        letter-spacing: .01em }}
  .teksti > h3 + ul + h3 {{ margin-top: 3mm }}
  ul.lista {{ list-style: none; margin: 0 }}
  ul.lista li {{ position: relative; padding-left: 3mm; margin-bottom: .55mm }}
  ul.lista li::before {{ content: ''; position: absolute; left: .4mm; top: 1.45mm; width: 1.3mm;
                         height: 1.3mm; border-radius: 50%; background: {leima} }}
  .paneeli {{ margin-top: auto; background: {otsake_tausta}; color: #fff; border-radius: 2mm;
              padding: 3.4mm 4mm 2.6mm }}
  .paneeli h3 {{ color: {leima}; margin-top: 2.6mm }}
  .paneeli h3:first-child {{ margin-top: 0 }}
  .paneeli ul.lista li::before {{ background: #fff }}
  /* rtl: sama sopimus kuin saannoissa — teksti kaantyy, asettelu ei.
     Kuvasarake pysyy vasemmalla ja otsakepalkki ennallaan: ne ovat PAINETUN
     pikaohjeen asettelu, eivat kielta. */
  html[data-suunta="rtl"] :is(h3, p, li, ul) {{ direction: rtl }}
  html[data-suunta="rtl"][lang] :is(.otsake, .otsake *, .leima, .leima *) {{ direction: ltr }}
  html[data-suunta="rtl"] ul.lista li {{ padding-inline-start: 3mm; padding-left: 0 }}
  html[data-suunta="rtl"] ul.lista li::before {{ inset-inline-start: .4mm; left: auto }}
</style>
<div class="otsake"><span class="lisez">{lisez}</span>
  <span class="nimi">{lippu}{nimi}</span><img class="logo" src="paperi/lauta/logo-pizzalove.webp" alt="Pizza Love"></div>
<div class="kuvat"><img src="paperi/lauta/guide-kuvat.webp" alt="">{leimat}</div>
<div class="teksti">
  <h3>{voitto_otsikko}</h3>{voitto}
  <h3>{valmistelut_otsikko}</h3>{valmistelut}
  <div class="paneeli">{vaiheet}</div>
</div>
</html>'''.format(
        kieli=kieli, suunta=tekstisuunta(kieli), title=e(s['title']),
        yhteinen=YHTEINEN_CSS.format(kirjasimet=KIRJASIMET, musta=MUSTA, leima=LEIMA,
                                      varat=VARAKIRJASIMET),
        otsake_mm=170 * px, sarake_mm=1270 * px, otsake_tausta=OTSAKE_TAUSTA, leima=LEIMA,
        lisez=e(g['lisez']), nimi=e(g['nimi']), lippu=lippu, leimat=leimat_html,
        voitto_otsikko=e(g['voitto_otsikko']), voitto=lista(g['voitto']),
        valmistelut_otsikko=e(g['valmistelut_otsikko']), valmistelut=lista(g['valmistelut']),
        vaiheet=vaiheet))


def tulosta(html_polku, pdf_polku):
    """Macilla Chrome kuten muut generaattorit, muualla Playwright."""
    if os.path.exists(CHROME):
        # 🔴 EI `check=True`: Chrome 158 poistuu Macilla rc=2 myos onnistuessaan
        # (mitattu 9.12.2026). Tulos luetaan PDF:sta — ks. chromeprofiilit.py.
        chromeprofiilit.tulosta_pdf(CHROME, ['--no-pdf-header-footer',
                                             '--allow-file-access-from-files',
                                             'file://' + html_polku], pdf_polku)
        return
    from playwright.sync_api import sync_playwright
    from korttisaannot import avaa_selain   # yksi lahde selaimen valinnalle
    with sync_playwright() as p:
        b = avaa_selain(p)
        sivu = b.new_page()
        sivu.goto('file://' + html_polku, wait_until='load')
        sivu.evaluate('document.fonts.ready')
        sivu.pdf(path=pdf_polku, prefer_css_page_size=True, print_background=True)
        b.close()


def pakkaa(pdf):
    """Kuvat JPEGiksi kohtuulliseen tarkkuuteen (Philibertin 2 Mt raja).
    → True jos pakattiin, False jos pymupdf puuttuu.

    ⚠️ PALUUARVO ON PAKKO LUKEA. 📐 Mitattu 9.12.2026: ilman pymupdf:aa saksan
    neljaa PDF:aa oli 2,6–8,1 Mt ja kokokoe sanoi nelja kertaa «🔴 YLI 2 Mt»,
    vaikka samat tiedostot ovat pakattuina 0,6–1,6 Mt. Punainen tarkoitti siis
    «ei mitattavissa», ei «liian suuri» — ja ne nayttavat rivilla samalta.
    """
    try:
        import pymupdf
    except ImportError:
        return False
    d = pymupdf.open(pdf)
    d.rewrite_images(dpi_threshold=320, dpi_target=260, quality=84, lossy=True,
                     lossless=True, bitonal=False, color=True, gray=True)
    tmp = pdf + '.tmp'
    d.save(tmp, garbage=4, deflate=True)
    d.close()
    os.replace(tmp, pdf)
    return True


PURKAJA = ['']          # mika purkaja tuotti viimeisen tekstin
# Purkajat jotka sailyttavat LUKUJARJESTYKSEN. Quartz ei kuulu joukkoon:
# 📐 mitattu 9.12.2026 puolankielisesta regles-PDF:sta. Kaksirivinen otsikko
# «B) LERPAMUNAJŁ – ”NAJŁOTYK KTÓSZE / ZĄDNIBIEW”» luettiin niin, etta toisen
# palstan A)-otsikko tuli rivien VALIIN — pymupdf ja pdftotext lukevat saman
# PDF:n oikein (A/B/C kaikki loytyvat). Sisalto oli siis kunnossa ja vain
# havaitsija liian karkea.
TARKAT_PURKAJAT = ('pdftotext', 'pymupdf')


def teksti(pdf):
    """PDF:n teksti kokeille. Tarkin purkaja ensin; `PURKAJA[0]` kertoo kumpi.

    ⚠️ JARJESTYS ON MITATTU EIKA ARVATTU (9.12.2026). Tassa oli Quartz ensin
    Macilla, ja se tuotti VAARAN 🔴:n kaksirivisesta otsikosta (ks.
    TARKAT_PURKAJAT). Nyt Quartz on viimeinen: se on yha ainoa joka toimii
    talla koneella ilman asennuksia, mutta sen tulos on merkitty epatarkaksi,
    jotta koe osaa erottaa «puuttuu» ja «ei mitattavissa».

    ⚠️ Macin purkaja on sama kuin korttisaannot.py:ssa (PDF_TEKSTI) — EI kopio,
    koska kaksi toteutusta ajautuisi erilleen.
    ⚠️ Purkajat EIVAT anna samaa tekstia (ligatuurit, diakriitit, rtl-jarjestys).
    """
    PURKAJA[0] = ''
    try:
        t = subprocess.run(['pdftotext', pdf, '-'], capture_output=True, text=True).stdout
        if t.strip():
            PURKAJA[0] = 'pdftotext'
            return t
    except FileNotFoundError:
        pass
    try:
        import pymupdf
    except ImportError:
        pass
    else:
        PURKAJA[0] = 'pymupdf'
        return ''.join(p.get_text() for p in pymupdf.open(pdf))
    if MAC:
        from korttisaannot import PDF_TEKSTI       # yksi lahde purkajalle
        ajuri = os.path.join(TANNE, '.lautasaannot-pdfteksti.js')
        with open(ajuri, 'w', encoding='utf-8') as f:
            f.write(PDF_TEKSTI % pdf)
        ulos = subprocess.run(['osascript', '-l', 'JavaScript', ajuri],
                              capture_output=True, text=True)
        os.unlink(ajuri)
        PURKAJA[0] = 'quartz'
        # osascript kirjoittaa console.login stderriin
        return ulos.stderr if len(ulos.stderr) > len(ulos.stdout) else ulos.stdout
    return ''


def norm(s):
    s = re.sub(r'<[^>]+>', '', s).replace('\u00a0', ' ')
    for a, b in {'ﬀ': 'ff', 'ﬁ': 'fi', 'ﬂ': 'fl', 'ﬃ': 'ffi', 'ﬄ': 'ffl'}.items():
        s = s.replace(a, b)
    # Suuntamerkit pois, ja turkin İ/ı samaksi kuin i: otsikot ovat PDF:ssa versaalina.
    s = ''.join(c for c in unicodedata.normalize('NFKC', html.unescape(s)) if unicodedata.category(c) != 'Cf')
    return re.sub(r'\s+', '', s).lower().replace('i\u0307', 'i').replace('ı', 'i')


def ilman_merkkeja(s):
    """Arabian vokaali- ja välimerkit pois: purkaja siirtää ne väärään kohtaan. Alif pois,
    koska purkaja kääntää lam-alif-yhdysmerkin (لا → ال)."""
    return ''.join(c for c in unicodedata.normalize('NFKD', s) if unicodedata.category(c)[0] in 'L' and c != 'ا')


def rivityksen_takana(o, t, vahintaan=4):
    """Tosi, jos otsikko `o` on tekstissa `t` KAHTENA osana muttei yhtena.

    📐 MIKSI TAMA EI KATSO PURKAJAA (mitattu 9.12.2026). Ensimmainen versio
    salli taman vain «epatarkalle» purkajalle, koska puolan kaksirivinen
    otsikko luettiin Quartzilla sekaisin mutta pymupdf:lla oikein. Japanin ajo
    kumosi sen: pymupdf ei loytanyt 44 otsikkoa 75:sta, ja syy oli sama —
    Chrome katkaisee CJK-rivin MISTA TAHANSA kohdasta, joten otsikko rivittyy
    paljon useammin, ja kahden palstan sivulla toisen palstan rivi tulee
    puoliskojen valiin. Kyse ei siis ole purkajasta vaan PDF:n rivityksesta.

    ⚠️ Siksi jakokohtaa EI rajata valilyonteihin: japanissa katkos osuu sanan
    sisaan. Molempien puoliskojen on oltava vahintaan `vahintaan` merkkia,
    jottei lyhyt otsikko loydy sattumalta kahtena tavuna."""
    n = norm(o)
    # Numero ja otsikko eri riveillä: japanin «2. ピザを作る» on vain 7 merkkiä, «1–3枚» neljä.
    m = re.match(r'(\d+\.)(.{4,})$', n) or re.match(r'(\d+–\d+)(.+)$', n)
    if m and m.group(1) in t and m.group(2) in t:
        return True
    # Oikealta vasemmalle: purkaja vaihtaa sanojen ja numeroiden järjestyksen, joten
    # todettavissa on vain, että otsikon jokainen sana on PDF:ssä.
    if any(unicodedata.bidirectional(c) in ('R', 'AL') for c in o):
        sanat, pelkka = [ilman_merkkeja(x) for x in o.split()], ilman_merkkeja(t)
        return any(sanat) and all(x.lower() in pelkka for x in sanat)
    if len(n) < 2 * vahintaan:
        return False          # liian lyhyt: kahtena osana loytyminen ei todista mitaan
    for i in range(vahintaan, len(n) - vahintaan + 1):
        if n[:i] in t and n[i:] in t:
            return True
    return False


def puuttuvat(otsikot, t, nimi=''):
    """Puuttuvat otsikot ja TUOMIO: 🔴 puuttuu · 🟡 ei mitattavissa · [] OK.

    ⚠️ KOLME TILAA EIKA KAKSI (CLAUDE.md, «tuntematon ei ole nolla»): otsikko
    jonka purkaja nakee kahtena osana EI ole puuttuva otsikko — mutta sita ei
    saa myoskaan kirjata lapimenoksi, koska jarjestysta ei voi todeta."""
    etu = (nimi + ': ') if nimi else ''
    puuttuu = [o for o in otsikot if norm(o) not in t]
    if not puuttuu:
        return []
    rivitys = [o for o in puuttuu if rivityksen_takana(o, t)]
    puuttuu = [o for o in puuttuu if o not in rivitys]
    if rivitys:
        print('🟡 %s%d otsikkoa EI MITATTAVISSA: ne ovat PDF:ssa kahdessa '
              'osassa (rivitys + palstat, purkaja %s). Sisalto on, jarjestys ei '
              'todettavissa.' % (etu, len(rivitys), PURKAJA[0] or 'ei purkajaa'))
        print('   Ensimmainen: %r' % rivitys[0])
    if puuttuu:
        print('🔴 %sPUUTTUU PDF:STA: %s' % (etu, puuttuu))
    return puuttuu


def sisaltokoe(pdf, s, a):
    """Jokainen otsikko ja apinakortti on oltava VALMIISSA PDF:ssa (luettu
    lahteesta, ei kasin kirjoitetusta listasta)."""
    t = norm(teksti(pdf))
    otsikot = [s[x] for x in s if x.endswith('_otsikko')]
    otsikot += [o['otsikko'] for o in s['osat']] + [x['otsikko'] for x in s['tavat']]
    for m in ('apinat', 'salatut'):
        otsikot += [s[m]['nimi']] + [o['otsikko'] for o in s[m]['osat']]
    otsikot += [k['nimi'] for k in a['kortit']]
    if puuttuvat(otsikot, t):
        return False
    print('Sisaltokoe: %d otsikkoa ja korttia loytyi — OK' % len(otsikot))
    return True


def kirjaskoe(pdf, s, a, laji):
    """Pelimuodon vihkosen omat luvut loytyvat valmiista PDF:sta."""
    t = norm(teksti(pdf))
    otsikot = [s['h1'], s['pizza_otsikko'], s['siirto_otsikko'], s['vaaka_otsikko']] + s['vaiheet']
    otsikot += [x['otsikko'] for x in s['osat']] + [x['otsikko'] for x in s['tavat']]
    if laji == 'singes':
        otsikot += [s['apinat']['osat'][2]['otsikko']] + [p for p, _ in s['apinat']['pisteet']]
    if laji == 'secretes':
        otsikot += [o['otsikko'] for o in s['salatut']['osat'][2:]] + [s['apina_otsikko'],
                    s['erityis_otsikko'], s['hoyry_otsikko']] + [k['nimi'] for k in a['kortit']]
    if puuttuvat(otsikot, t, laji):
        return False
    print('Sisaltokoe %s: %d lukua loytyi — OK' % (laji, len(otsikot)))
    return True


def sanastokoe(kieli, s):
    """Kielletyt termit (sisalto/SANASTO.md, «Ei käytetä lautapelin säännöissä»)
    eivat saa esiintya kielen saantoteksteissa — yksi termi yhdelle asialle."""
    polku = os.path.join(TANNE, 'sisalto', 'SANASTO.md')
    rivit = open(polku, encoding='utf-8').read().split('## Ei käytetä lautapelin säännöissä', 1)
    if len(rivit) < 2:
        return True
    kielletyt = []
    for r in rivit[1].splitlines():
        m = re.match(r'^- \*\*(\w+):\*\* (.+)$', r.strip())
        if m and m.group(1) == kieli:
            kielletyt = [x.strip() for x in m.group(2).split(',') if x.strip()]
    teksti_ = re.sub(r'<[^>]+>', ' ', json.dumps(s, ensure_ascii=False))
    loydot = [t for t in kielletyt if re.search(r'(?<!\w)' + re.escape(t), teksti_, re.I)]
    if loydot:
        print('🔴 SANASTO: kielletty termi tekstissa:', loydot)
        return False
    print('Sanastokoe: %d kiellettya termia, ei yhtaan tekstissa — OK' % len(kielletyt))
    return True


def sivuja(pdf):
    return len(re.findall(rb'/Type\s*/Page[^s]', open(pdf, 'rb').read()))


def asiakirjat(kieli):
    """→ (saannot, kortit, [(laji, tekstit, html)]): kielen nelja PDF:aa ennen tulostusta."""
    s, a = sisalto(kieli)
    korjaa = {'fr': ranska, 'fi': ei_katkea, 'en': ei_katkea, 'sv': ei_katkea}.get(kieli, lambda x: x)
    # Salatuissa pizzoissa pizzat valmistetaan ENNEN heittoa, joten peruspelin «ilman siirtoa ei
    # valmisteta pizzaa» ei päde. Nälkäisten apinoiden teksti päättyy «vuoro päättyy» (23.12.2026).
    s['kirjaset']['secretes'].setdefault('ei_siirtoa', s['kirjaset']['singes']['ei_siirtoa'])
    ulos = [(x, sx, regles_html(kieli, sx, a, RAKENTEET[x]))
            for x, sx in [('regles', s)] + [(x, dict(s, **s['kirjaset'][x])) for x in ('singes', 'secretes')]]
    ulos.append(('guide', s, guide_html(kieli, s)))
    return s, a, [(x, sx, kaavat(korjaa(h))) for x, sx, h in ulos]


def sisaltoleima(kieli):
    """Tiiviste PDF:ien sisällöstä. Vain muuttunut sisältö tehdään uudelleen (tyokalut/jono.py):
    kielen PDF:t ovat yhdessä ~6 Mt, ja jokainen uusi versio jää haaran historiaan."""
    return hashlib.sha1(''.join(h for _, _, h in asiakirjat(kieli)[2]).encode('utf-8')).hexdigest()[:12]


def tee(kieli):
    k = KIELET[kieli]
    s, a, kaikki = asiakirjat(kieli)
    virhe = 0 if sanastokoe(kieli, s) else 1
    kone = bool(k.get('kone'))
    koko_katto = KOKO_KATTO_KONE if kone else KOKO_KATTO
    for laji, sx, html_ in kaikki:
        ennen, virhe = virhe, 0            # tämän PDF:n oma tuomio, ks. silmukan loppu
        # Konekielen jokainen osa omalla sivullaan (SOVITUS), muilla vanha katto.
        katto = 1 + sum(x for _, x in RAKENTEET[laji]) if kone and laji != 'guide' else SIVU_KATTO
        sivu = os.path.join(TANNE, '.lautasaannot-%s-%s.html' % (kieli, laji))
        kohde = os.path.join(TANNE, 'julkinen', 'pdf', k[laji])
        with open(sivu, 'w', encoding='utf-8') as f:
            f.write(html_)
        tulosta(sivu, kohde)
        os.unlink(sivu)
        pakattu = pakkaa(kohde)
        n, koko = sivuja(kohde), os.path.getsize(kohde)
        print('%s  (%.0f kt, %d sivua)' % (kohde, koko / 1024, n))
        if koko > koko_katto:
            if pakattu:
                print('🔴 YLI %d Mt%s.' % (koko_katto / 1e6, '' if kone else ': Philibert ei ota liitetta vastaan'))
                virhe = 1
            else:
                print('⚠️  KOKOA EI MITATTU: pymupdf puuttuu, joten PDF on pakkaamaton '
                      '(%.1f Mt). Pakattuna se on noin viidennes.' % (koko / 1e6))
        if not pakattu and os.environ.get('CI'):
            # CI:ssa pakkaamaton PDF on vika: sita ei voi lahettaa Philibertille
            # eika julkaista. Paikallisesti riittaa yllaoleva varoitus.
            print('🔴 pymupdf puuttuu ajoympariston asennuksesta — PDF jai pakkaamatta.')
            virhe = 1
        if laji == 'regles':
            if n > katto:
                print('🔴 SAANNOT KASVOIVAT: %d sivua, katto %d.' % (n, katto))
                virhe = 1
            if sisaltokoe(kohde, s, a) is False:
                virhe = 1
        elif laji in RAKENTEET:
            if n > katto:
                print('🔴 %s KASVOI: %d sivua, katto %d.' % (laji, n, katto))
                virhe = 1
            if kirjaskoe(kohde, sx, a, laji) is False:
                virhe = 1
        elif n != 1:
            print('🔴 ALOITUSOPAS EI MAHDU YHDELLE SIVULLE (%d).' % n)
            virhe = 1
        # ⚠️ Punainen konekielen PDF ei saa lahtea haaraan eika sivulle: puuttuva tiedosto on
        # oikea signaali, vaara sisalto ei ole. Haaraan jaa edellinen ehja versio.
        if virhe and kone and os.path.exists(kohde):
            os.unlink(kohde)
            print('   Poistettu: %s' % os.path.basename(kohde))
        virhe = virhe or ennen
    return virhe


def main():
    pyydetyt = [x for x in sys.argv[1:] if not x.startswith('-')]
    for kieli in (pyydetyt or sorted(KIELET)):
        if kieli not in KIELET:
            raise SystemExit('Tuntematon kieli %r — tunnetut: %s' % (kieli, ', '.join(sorted(KIELET))))
        print('— %s —' % kieli)
        if tee(kieli):
            return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
