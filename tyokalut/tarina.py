# -*- coding: utf-8 -*-
"""Kasikirjoitus -> joulukalenterin data. Yhtaan tarinarivia ei kirjoiteta koodiin.

LAHTEET
    sisalto/tarina/kasikirjoitus.md   tarinan AINOA lahde (Marko 29.11.2026)
    sisalto/tarina/tehtavat.json      mita lapsi tekee [[LAPSEN VUORO]] -kohdassa
    kuvitukset/                       vaihekuvat ja paivakuvat, Markon kansiosta

KOHDE
    julkinen/joulu-testi/tarina.js    selaimen muoto
    julkinen/joulu-testi/kuvat/       webp-muunnokset

⚠️ MERKINNAN SISALTO ON OHJE MINULLE, EI NAYTETTAVAA TEKSTIA. `[[LAPSEN
VUORO: ...]]` kertoo mita lapsi tekee; selaimeen menee tehtavan tunnus
`tehtavat.json`ista. Jos merkinnan teksti vuotaisi sivulle, lapsi lukisi
vastauksen ennen kuin ehtii ajatella — ja se on koko rakenteen vastakohta.

⚠️ VUOROJEN MAARAN ON TASMATTAVA. Kasikirjoituksessa on 26 merkintaa 24
paivalle (luukuissa 2 ja 24 kaksi, luukussa 23 ei yhtaan). Jos Marko lisaa
tai poistaa merkinnan, `tehtavat.json`in lista on paivitettava samalla —
muuten vuoro jaisi ilman tehtavaa tai tehtava ilman paikkaa. Siksi se on
virhe eika varoitus.

⚠️ PUUTTUVA KUVA EI OLE VIRHE. Paivakuvat tulevat sita mukaa kuin ne
valmistuvat; ilman kuvaa luukku nayttaa rajauksen vaihekuvasta. Mutta
«kuvaa ei ole» ja «muunnos epaonnistui» pidetaan erillaan.

Ajo:
    python3 tyokalut/tarina.py                 tarkista + rakenna
    python3 tyokalut/tarina.py --vain-tarkista ei kirjoita mitaan
    python3 tyokalut/tarina.py --vertaa        vastaako tarina.js kasikirjoitusta
                                               (ei kirjoita mitään, ei kuviakaan)
    python3 tyokalut/tarina.py --itsetesti      kuvan_tila, 8 vaitetta
    python3 tyokalut/tarina.py --pakota        muunna kuvat uudelleen
"""
import json
import os
import re
import subprocess
import sys

TANNE = os.path.dirname(os.path.abspath(__file__))
JUURI = os.path.dirname(TANNE)
KASIKIRJOITUS = os.path.join(JUURI, 'sisalto', 'tarina', 'kasikirjoitus.md')
TEHTAVAT = os.path.join(JUURI, 'sisalto', 'tarina', 'tehtavat.json')
SIVU = os.path.join(JUURI, 'julkinen', 'joulu')
KUVAKOHDE = os.path.join(SIVU, 'kuvat')
KOHDE = os.path.join(SIVU, 'tarina.js')

KUVALAHTEET = [
    os.path.expanduser('~/Merkitysten kansio/Kuvat/PIZZALOVE/joulukalenteri-tarina'),
    os.path.expanduser('~/Downloads/Pizza_Love_Pizzatehtaan_kadonnut_sydan_Claude/kuvitukset'),
]

VAIHELEVEYS = 1100     # tausta taytetaan ruudulle, joten se tarvitsee enemman
PAIVALEVEYS = 900      # paivakuva nakyy arkissa, enintaan noin 640 px
ESINELEVEYS = 384      # tehtavan esine (sieni, venttiili, lukko): nakyy 48-160 px

# ⚠️ LEVEYS ON MITATTU NAYTTOKOOSTA, EI ARVATTU — eika tehtavarivin kuva ole
#    enaa aina «48-160 px:n esine». 📐 Mitattu elavalta sivulta 3.12.2026,
#    DPR 2 (eli laitepikselia = 2 x CSS-pikselia):
#      luukku-07-paperi   170 CSS px → 340   (384 riittaa)
#      luukku-08-pala     260        → 520   (384 EI riita, oli sumea)
#      luukku-06-kansi    542        → 1084  (384 EI riita)
#    Poikkeus kirjataan tanne nimella, jotta oletus pysyy pienena: iso kuva
#    on paatos eika vahinko. Muutos ei muunna vanhaa kuvaa itsestaan — aja
#    `--pakota` tai poista webp, muuten leveys jaa entiselleen.
OMA_LEVEYS = {
    'luukku-08-pala.webp': 560,
    'luukku-06-kansi.webp': 1100,
}
LAATU = 80

PAIVA = re.compile(r'^##\s+(\d+)\.\s*joulukuuta\s*[–—-]\s*(.+?)\s*$', re.M)
OSA = re.compile(r'^#\s+(OSA\s+.+?)\s*$', re.M)
MERKINTA = re.compile(r'\[\[(LAPSEN VUORO|VARAPOLKU|KOUKKU)\s*:?(.*?)\]\]', re.S)
# ⚠️ OSAN OTSIKKO JA TUNNETILA EIVAT KUULU LAPSELLE. Ne ovat
# kasikirjoituksen keskella, siis paivan tekstin seassa: «# OSA II – PIENI
# IHME» ja «*Tunnetila: epaily, seikkailunhalu...*» ovat tyoryhman
# ohjausmerkintoja. Ilman tata luukun 7 loppuun tuli naytolle osan otsikko
# ja tunnetilaluettelo (mitattu 29.11.2026).
OHJAUSRIVI = re.compile(r'^(#\s+OSA\s+.*|\*Tunnetila:.*\*)\s*$', re.M)


# ------------------------------------------------------------------ teksti

def rivi(s):
    """Markdown-korostukset HTML:ksi. Escape ENSIN, muuten teksti voi
    muodostaa tagin. `{TOIVEPIZZA}` ja `{LAPSEN_LAUSEKE}` sailyvat."""
    s = s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
    s = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', s)
    s = re.sub(r'\*(.+?)\*', r'<em>\1</em>', s)
    return s


def teksti_htmlksi(teksti):
    palat = []
    for kappale in re.split(r'\n\s*\n', teksti.strip()):
        kappale = kappale.strip()
        if not kappale:
            continue
        if kappale.startswith('### '):
            palat.append('<h3>' + rivi(kappale[4:].strip()) + '</h3>')
        else:
            palat.append('<p>' + rivi(kappale).replace('\n', '<br>') + '</p>')
    return ''.join(palat)


# ------------------------------------------------------------------ jasennys

def jasenna(lahde):
    """Kasikirjoitus -> lista paivia. Jokaisella osat-lista, jossa
    vuorottelevat tarinapalat ja vuorot."""
    osat_rajat = [(m.start(), m.group(1)) for m in OSA.finditer(lahde)]

    def osa_kohdassa(i):
        nimi = ''
        for alku, n in osat_rajat:
            if alku < i:
                nimi = n
        return nimi

    paivat = []
    osumat = list(PAIVA.finditer(lahde))
    for n, m in enumerate(osumat):
        loppu = osumat[n + 1].start() if n + 1 < len(osumat) else len(lahde)
        runko = OHJAUSRIVI.sub('', lahde[m.end():loppu])
        osat, vuoroja, varapolku = [], 0, None
        kohta = 0
        for merkinta in MERKINTA.finditer(runko):
            edella = runko[kohta:merkinta.start()]
            if merkinta.group(1) == 'KOUKKU':
                # ⚠️ KOUKKU VIE LUUKUN LOPUN (P18). Kaikki merkinnan
                # jalkeen seuraavaan luukkuun asti on kertojan koukku, ei
                # tarinaa — siksi se otetaan kokonaisena tassa eika
                # jateta `loput`-haaralle, joka tekisi siita tarinaa.
                if edella.strip():
                    osat.append({'laji': 'tarina', 'html': teksti_htmlksi(edella)})
                koukku = runko[merkinta.end():].strip()
                if koukku:
                    osat.append({'laji': 'koukku', 'html': teksti_htmlksi(koukku)})
                kohta = len(runko)
                break
            if merkinta.group(1) == 'VARAPOLKU':
                # Ohje minulle: ei oma vuoronsa, vaan luukun 24 varareitti.
                varapolku = merkinta.group(2).strip()
                if edella.strip():
                    osat.append({'laji': 'tarina', 'html': teksti_htmlksi(edella)})
                kohta = merkinta.end()
                continue
            if edella.strip():
                osat.append({'laji': 'tarina', 'html': teksti_htmlksi(edella)})
            osat.append({'laji': 'vuoro'})
            vuoroja += 1
            kohta = merkinta.end()
        loput = runko[kohta:]
        if loput.strip():
            osat.append({'laji': 'tarina', 'html': teksti_htmlksi(loput)})
        # VARAPOLKU jakaa luukun 24 lopun kahtia. Ne nakyvat yhta aikaa,
        # joten perakkaiset tarinapalat yhdistetaan takaisin yhdeksi.
        yhdistetty = []
        for o in osat:
            if (o['laji'] == 'tarina' and yhdistetty
                    and yhdistetty[-1]['laji'] == 'tarina'):
                yhdistetty[-1]['html'] += o['html']
            else:
                yhdistetty.append(o)
        osat = yhdistetty
        paivat.append({
            'paiva': int(m.group(1)),
            'otsikko': m.group(2),
            'osa': osa_kohdassa(m.start()),
            'osat': osat,
            'vuoroja': vuoroja,
            'varapolku': bool(varapolku),
        })
    return paivat


# ------------------------------------------------------------------ tarkistus

def tarkista(paivat, tehtavat):
    v = []
    numerot = [p['paiva'] for p in paivat]
    if sorted(numerot) != list(range(1, 25)):
        v.append('paivat eivat ole 1-24 tasan kerran: %r' % (numerot,))

    luukut = tehtavat.get('luukut', {})
    for p in paivat:
        avain = str(p['paiva'])
        lista = luukut.get(avain)
        if lista is None:
            v.append('luukku %s: tehtavat.json ei tunne paivaa' % avain)
            continue
        if len(lista) != p['vuoroja']:
            v.append('luukku %s: kasikirjoituksessa %d vuoroa, tehtavia %d'
                     % (avain, p['vuoroja'], len(lista)))
        for t in lista:
            if not t.get('laji'):
                v.append('luukku %s: tehtavalta puuttuu laji' % avain)
        if not p['otsikko']:
            v.append('luukku %s: otsikko puuttuu' % avain)
        if not any(o['laji'] == 'tarina' for o in p['osat']):
            v.append('luukku %s: ei yhtaan tarinaosaa' % avain)

    # ⚠️ Merkinnan teksti ei saa vuotaa nayttoon. Tama on sen vartija.
    for p in paivat:
        for o in p['osat']:
            if o['laji'] in ('tarina', 'koukku') and ('LAPSEN VUORO' in o['html']
                                          or 'KOUKKU' in o['html']
                                          or 'VARAPOLKU' in o['html']
                                          # Koordinaattori 30.11.: [[KOUKKU]]
                                          # odottaa jasenninta (P18). Ennen
                                          # sita se kaataa ajon eika vuoda.
                                          or 'KOUKKU' in o['html']
                                          or 'Tunnetila:' in o['html']
                                          or 'OSA I' in o['html']
                                          or 'OSA V' in o['html']):
                v.append('luukku %d: ohjemerkinta vuotaa nakyvaan tekstiin'
                         % p['paiva'])

    # ⚠️ Tuntematon paikkamerkki ei kaada mitaan: se NAKYY lapselle
    # sellaisenaan. Siksi tunnettujen joukko on suljettu ja uusi on virhe.
    tunnetut = {'TOIVEPIZZA', 'LAPSEN_LAUSEKE'}
    for p in paivat:
        for o in p['osat']:
            if o['laji'] != 'tarina':
                continue
            for merkki in set(re.findall(r'\{([A-Z_]+)\}', o['html'])):
                if merkki not in tunnetut:
                    v.append('luukku %d: tuntematon paikkamerkki {%s} — selain '
                             'ei osaa korvata sita' % (p['paiva'], merkki))

    taytteet = tehtavat.get('taytteet', [])
    if [t['arvo'] for t in taytteet] != list(range(1, 11)):
        v.append('taytteiden arvot eivat ole 1-10 jarjestyksessa')
    for t in taytteet:
        if not t.get('tiedosto'):
            v.append('tayte %s: `tiedosto` puuttuu, kuvaa ei voi tehda' % t.get('nimi'))

    # Pizzapohja on CSS:n taustakuva, joten selain ei kerro puuttuvasta
    # asetuksesta mitaan — se vain nayttaa tyhjan laatikon.
    pohja = tehtavat.get('pohjakuva')
    if not pohja:
        v.append('pohjakuva puuttuu tehtavat.json:ista')
    else:
        for tila in ('tyhja', 'paistettu'):
            if not pohja.get(tila):
                v.append('pohjakuva: `%s` puuttuu' % tila)
        if not pohja.get('leveys'):
            v.append('pohjakuva: `leveys` puuttuu')

    paikat = tehtavat.get('luukkupaikat', [])
    if sorted(x['paiva'] for x in paikat) != list(range(1, 25)):
        v.append('luukkupaikkoja ei ole tasan 24 (1-24)')
    for x in paikat:
        if not (0.035 <= x['x'] <= 0.965 and 0.035 <= x['y'] <= 0.965):
            v.append('luukku %s: paikka liian lahella reunaa (%.3f, %.3f)'
                     % (x['paiva'], x['x'], x['y']))
    # ⚠️ Kaksi luukkua paallekkain nayttaa yhdelta: toinen on lapselle
    # loytymaton. Kuva on 2:3, joten pystysuunnan ero painotetaan 0,667:lla.
    for i, a in enumerate(paikat):
        for b in paikat[i + 1:]:
            d = ((a['x'] - b['x']) ** 2 + ((a['y'] - b['y']) * 0.667) ** 2) ** 0.5
            if d < 0.105:
                v.append('luukut %s ja %s ovat paallekkain (etaisyys %.3f)'
                         % (a['paiva'], b['paiva'], d))

    # P142: kuvanvaihto kesken tarinaosan. ⚠️ Rikkinainen merkinta ei kaada
    # selainta: vaarasta kuvasta tulee tyhja ruutu ja vaarasta aanesta
    # vaihto, jota ei tapahdu koskaan. Siksi se tarkistetaan tassa.
    for avain, vaihto in tehtavat.get('kuvanvaihto', {}).items():
        if avain.startswith('_'):
            continue
        paiva = int(avain) if avain.isdigit() else 0
        if paiva not in numerot:
            v.append('kuvanvaihto %s: luukkua ei ole' % avain)
            continue
        kuva = vaihto.get('kuva') or ''
        if not os.path.isfile(os.path.join(KUVAKOHDE, kuva)):
            v.append('kuvanvaihto %s: kuvaa %r ei ole kuvat-kansiossa' % (avain, kuva))
        aani = vaihto.get('aani') or ''
        if not aani.startswith('luukku-%02d-' % paiva):
            v.append('kuvanvaihto %s: aani %r ei ole taman luukun tarinaosa'
                     % (avain, aani))
        elif not os.path.isfile(os.path.join(SIVU, 'aanet', aani + '.m4a')):
            v.append('kuvanvaihto %s: aanta %s.m4a ei ole' % (avain, aani))
        sekunti = vaihto.get('sekunti')
        if isinstance(sekunti, bool) or not isinstance(sekunti, (int, float)) \
                or sekunti <= 0:
            v.append('kuvanvaihto %s: `sekunti` ei ole positiivinen luku (%r)'
                     % (avain, sekunti))

    vaiheet = tehtavat.get('vaiheet', [])
    if [x['nro'] for x in vaiheet] != [1, 2, 3, 4, 5]:
        v.append('vaiheita ei ole viitta')
    if [x['alkaen'] for x in vaiheet] != sorted(x['alkaen'] for x in vaiheet):
        v.append('vaiheiden alkamispaivat eivat ole kasvavia')
    return v


# ------------------------------------------------------------------ kuvat

def kuvahakemisto():
    for p in KUVALAHTEET:
        if os.path.isdir(p):
            return p
    return None


def kuvan_tila(sisaan, ulos, pakota):
    """Muunnetaanko lahde, kelpaako valmis webp, vai puuttuuko kuva?

    ⚠️ KOLME TILAA, EI KAHTA. Ennen 1.12.2026 taytteilla ja pizzapohjilla
    oli vain kaksi: lahdekuva on tai ei ole. Koordinaattorin koneella
    lahdekansiota ei ole lainkaan, joten `tarina.js` sai kaikille
    kymmenelle taytteelle `"kuva": null` — vaikka muunnetut webpit olivat
    koko ajan repossa. Vaihe- ja paivakuvilla kolmas haara oli jo
    olemassa (`kuvat_kuntoon`), ja juuri siksi ne sailyivat. Ero oli
    vahinko eika paatos, ja se maksoi sen, etta `tarina.js`:aa korjattiin
    kasin — generoitua tiedostoa, joka voi ajautua lahteestaan erilleen.

    ⚠️ «PUUTTUU» PYSYY VIRHEENA. Valmis kuva ei vaienna mitaan: se
    kelpaa vain, jos sellainen on olemassa. Jos kumpaakaan ei ole, se on
    yha virhe eika hiljaisuutta — sama saanto kuin pohjakuvissa ennenkin.
    """
    valmis = os.path.isfile(ulos)
    if not sisaan or not os.path.isfile(sisaan):
        return 'valmis' if valmis else 'puuttuu'
    if valmis and not pakota and os.path.getmtime(ulos) >= os.path.getmtime(sisaan):
        return 'valmis'
    return 'muunna'


# ⚠️ VERTAILU EI KIRJOITA KUVIA (Marko 20.12.2026: «Korjaa se»).
#    `joulukoe.py` ajaa `--vertaa`n joka ajolla, ja ennen tätä se muunsi
#    kuvat ennen vertailua aina, kun lähde-PNG oli uudempi kuin repon
#    webp. 📐 20.12.2026: `door_19_jalkeen.png` ja `door_21.png`
#    tallentuivat klo 10.01, kaksi tuntia kuvasession commitin jälkeen,
#    joten JOKAINEN koeajo pakkasi ne uudelleen — sama kuva, eri tavut —
#    ja ne näkyivät gitissä muuttuneina. Toinen sessio commitoi yhden
#    turhan uudelleenpakkauksen (042ca46). Vertailussa kuva vain kirjataan
#    odottavaksi; muunnos kuuluu varsinaiselle ajolle.
#    ⛔ ÄLÄ KUTSU cwebp:tä SUORAAN: `cwebp()` on ainoa kirjoituspaikka, ja
#    itsetesti laskee sen lähdekoodista.
KUIVA = False
ODOTTAA = []


def cwebp(aja):
    """Ainoa paikka, jossa kuva kirjoitetaan. Vertailussa (`KUIVA`) vain
    kirjataan, mikä kuva muunnettaisiin."""
    if KUIVA:
        ODOTTAA.append(os.path.basename(aja[aja.index('-o') + 1]))
        return
    subprocess.run(aja, check=True)


def muunna(sisaan, ulos, leveys, pakota):
    """Palauttaa True jos muunnettiin, False jos oli jo ajan tasalla."""
    if os.path.isfile(ulos) and not pakota:
        if os.path.getmtime(ulos) >= os.path.getmtime(sisaan):
            return False
    aja = ['cwebp', '-quiet', '-q', str(LAATU),
           '-resize', str(leveys), '0', sisaan, '-o', ulos]
    cwebp(aja)
    return True


def taytekuvat(tehtavat, lahde, pakota):
    """Kymmenen taytetta omina lapinakyvina ikoneina.

    ⚠️ TASSA OLI 29.11.2026 ASTI RAJAUS VAIHEKUVASTA 1, ja perustelu oli
    tyylin tasmaaminen taustaan. Marko paatti samana paivana kalenterin
    tyylisiksi ikoneiksi, joten rajaus poistettiin — se toi mukaan saation
    reunan, eika kahta tapaa pideta rinnalla.

    ⚠️ `-exact` on pakollinen: ilman sita cwebp siivoaa lapinakyvien
    pikselien varit, ja ikonin reunaan jaa harmaa haivy."""
    asetus = tehtavat.get('taytekuva')
    if not asetus:
        return {}, [], 0
    kansio = os.path.join(lahde, asetus.get('kansio', '')) if lahde else None
    kuvat, virheet, valmiina = {}, [], 0
    for t in tehtavat['taytteet']:
        tiedosto = t.get('tiedosto')
        if not tiedosto:
            virheet.append('tayte %d (%s): `tiedosto` puuttuu tehtavat.json:ista'
                           % (t['arvo'], t.get('nimi', '?')))
            continue
        nimi = 'tayte-%02d.webp' % t['arvo']
        ulos = os.path.join(KUVAKOHDE, nimi)
        sisaan = os.path.join(kansio, tiedosto + '.png') if kansio else None
        tila = kuvan_tila(sisaan, ulos, pakota)
        if tila == 'puuttuu':
            virheet.append('tayte %d: kuva puuttuu: %s'
                           % (t['arvo'], sisaan or ulos))
            continue
        if tila == 'valmis':
            kuvat[t['arvo']] = nimi
            if not (sisaan and os.path.isfile(sisaan)):
                valmiina += 1
            continue
        aja = ['cwebp', '-quiet', '-q', '90', '-exact',
               '-resize', str(asetus['leveys']), '0', sisaan, '-o', ulos]
        try:
            cwebp(aja)
            kuvat[t['arvo']] = nimi
        except (OSError, subprocess.CalledProcessError) as e:
            virheet.append('tayte %d: cwebp epaonnistui: %s' % (t['arvo'], e))
    return kuvat, virheet, valmiina


def pohjakuvat(tehtavat, lahde, pakota):
    """Pizzapohja kahdessa tilassa: tyhja taikina ja paistettu pohja.

    Nama ovat CSS:n taustakuvia (`.pohja`, `.pohja--paistettu`) eivatka
    tarina.js:n dataa, joten nimet ovat kiinteat — mutta muunnos tehdaan
    taalla, jotta PUUTTUVA LAHDEKUVA ON VIRHE EIKA HILJAISUUTTA. Ilman
    tata pohja naytti selaimessa tyhjalta laatikolta eika mikaan kertonut
    miksi.

    ⚠️ `-exact` kuten taytteissa: lapinakyvien pikselien varit sailyvat.
    Ilman sita pizzan reunaan jaa harmaa haivy."""
    asetus = tehtavat.get('pohjakuva')
    if not asetus:
        return {}, [], 0
    kuvat, virheet, valmiina = {}, [], 0
    for nimi, kohde in (('tyhja', 'pizzapohja-tyhja.webp'),
                        ('paistettu', 'pizzapohja.webp')):
        tiedosto = asetus.get(nimi)
        if not tiedosto:
            virheet.append('pohjakuva: `%s` puuttuu tehtavat.json:ista' % nimi)
            continue
        ulos = os.path.join(KUVAKOHDE, kohde)
        sisaan = os.path.join(lahde, tiedosto + '.png') if lahde else None
        tila = kuvan_tila(sisaan, ulos, pakota)
        if tila == 'puuttuu':
            virheet.append('pohjakuva %s: kuva puuttuu: %s' % (nimi, sisaan or ulos))
            continue
        if tila == 'valmis':
            kuvat[nimi] = kohde
            if not (sisaan and os.path.isfile(sisaan)):
                valmiina += 1
            continue
        aja = ['cwebp', '-quiet', '-q', '90', '-exact',
               '-resize', str(asetus['leveys']), '0', sisaan, '-o', ulos]
        try:
            cwebp(aja)
            kuvat[nimi] = kohde
        except (OSError, subprocess.CalledProcessError) as e:
            virheet.append('pohjakuva %s: cwebp epaonnistui: %s' % (nimi, e))
    return kuvat, virheet, valmiina


def lisakuvat(tehtavat, lahde, pakota):
    """Tehtavan ja lisatehtavan omat kuvat (sieni, venttiili, lukko, nuppi...).

    ⚠️ ARVO KORVATAAN PAIKALLAAN. `rakenna` kopioi tehtavarivin
    sellaisenaan, joten muunnettu tiedostonimi kulkee selaimeen asti ilman
    omaa kenttaa — ja lahdenimi (`door_04_lisatehtava_nuppi`) ei paady
    selaimeen, jossa sita nimea ei ole olemassa.

    ⚠️ KOLME TILAA kuten taytteilla: muunna / valmis webp / puuttuu.
    Koordinaattorin koneella lahdekansiota ei ole, eika generointi saa
    pyyhkia valmista kuvaa pois datasta.

    ⚠️ AVAIMEN LOPPU RATKAISEE, EI LUETTELO. Mika tahansa `...kuva`-avain
    tehtavarivissa tai sen lisatehtavassa muunnetaan, joten uusi tehtava ei
    tarvitse omaa haaraa tanne — ja unohtunut haara olisi juuri se vika, joka
    ei kaada mitaan vaan jattaa kuvan puuttumaan hiljaa.

    ⚠️ KAKSI LEVEYTTA: lisatehtavan kuva on nakyma (nuppi, kaappi) ja saa
    PAIVALEVEYDEN; tehtavarivin kuva on ESINE (sieni, venttiili, lukko) ja
    nakyy 48-160 px levyisena, joten ESINELEVEYS riittaa ja saastaa tavut.
    """
    kuvat, virheet = [], []
    valmiina = [0]

    def kasittele(paiva, lohko, mista, leveys):
        """Yksi lohko (tehtavarivi tai sen lisatehtava) avain kerrallaan."""
        for avain in sorted(lohko):
            arvo = lohko[avain]
            if not avain.endswith('kuva') or not isinstance(arvo, str):
                continue
            if arvo.endswith('.webp'):
                continue
            nimi = 'luukku-%02d-%s.webp' % (int(paiva), avain[:-4] or mista)
            ulos = os.path.join(KUVAKOHDE, nimi)
            oma = OMA_LEVEYS.get(nimi, leveys)
            sisaan = os.path.join(lahde, arvo + '.png') if lahde else None
            tila = kuvan_tila(sisaan, ulos, pakota)
            if tila == 'puuttuu':
                virheet.append('luukku %s %s.%s: kuva puuttuu: %s'
                               % (paiva, mista, avain, sisaan or ulos))
                continue
            if tila == 'valmis':
                lohko[avain] = nimi
                kuvat.append(nimi)
                if not (sisaan and os.path.isfile(sisaan)):
                    valmiina[0] += 1
                continue
            aja = ['cwebp', '-quiet', '-q', '90', '-exact',
                   '-resize', str(oma), '0', sisaan, '-o', ulos]
            try:
                cwebp(aja)
                lohko[avain] = nimi
                kuvat.append(nimi)
            except (OSError, subprocess.CalledProcessError) as e:
                virheet.append('luukku %s %s.%s: cwebp epaonnistui: %s'
                               % (paiva, mista, avain, e))

    for paiva, rivit in sorted(tehtavat['luukut'].items(),
                               key=lambda x: int(x[0])):
        for rivi in rivit:
            # Tehtavarivin omat esineet: sieni, venttiili, lukko, lautanen...
            kasittele(paiva, rivi, 'tehtava', ESINELEVEYS)
            lisa = rivi.get('lisatehtava')
            if isinstance(lisa, dict):
                kasittele(paiva, lisa, 'lisatehtava', PAIVALEVEYS)
    return kuvat, virheet, valmiina[0]


def kuvat_kuntoon(paivat, tehtavat, lahde, pakota):
    os.makedirs(KUVAKOHDE, exist_ok=True)
    virheet, tehty, ohi = [], 0, 0
    vaihekuvat, paivakuvat, jalkeenkuvat = {}, {}, {}

    for vaihe in tehtavat['vaiheet']:
        nimi = 'vaihe-%d.webp' % vaihe['nro']
        sisaan = os.path.join(lahde, vaihe['tiedosto'] + '.png') if lahde else None
        ulos = os.path.join(KUVAKOHDE, nimi)
        if sisaan and os.path.isfile(sisaan):
            try:
                if muunna(sisaan, ulos, VAIHELEVEYS, pakota):
                    tehty += 1
                else:
                    ohi += 1
                vaihekuvat[vaihe['nro']] = nimi
            except (OSError, subprocess.CalledProcessError) as e:
                virheet.append('vaihe %d: cwebp epaonnistui: %s' % (vaihe['nro'], e))
        elif os.path.isfile(ulos):
            vaihekuvat[vaihe['nro']] = nimi
            ohi += 1

    for p in paivat:
        for tunnus, kohde, tallenne in (
                ('door_%02d' % p['paiva'], 'luukku-%02d.webp' % p['paiva'], paivakuvat),
                ('door_%02d_jalkeen' % p['paiva'],
                 'luukku-%02d-jalkeen.webp' % p['paiva'], jalkeenkuvat)):
            sisaan = os.path.join(lahde, tunnus + '.png') if lahde else None
            ulos = os.path.join(KUVAKOHDE, kohde)
            if sisaan and os.path.isfile(sisaan):
                try:
                    if muunna(sisaan, ulos, PAIVALEVEYS, pakota):
                        tehty += 1
                    else:
                        ohi += 1
                    tallenne[p['paiva']] = kohde
                except (OSError, subprocess.CalledProcessError) as e:
                    virheet.append('%s: cwebp epaonnistui: %s' % (tunnus, e))
            elif os.path.isfile(ulos):
                tallenne[p['paiva']] = kohde
                ohi += 1
    return vaihekuvat, paivakuvat, jalkeenkuvat, virheet, tehty, ohi


# ------------------------------------------------------------------ kirjoitus

def rakenna(paivat, tehtavat, vaihekuvat, paivakuvat, jalkeenkuvat, tkuvat):
    luukut = []
    for p in sorted(paivat, key=lambda x: x['paiva']):
        tehtava_lista = list(tehtavat['luukut'][str(p['paiva'])])
        osat, i = [], 0
        for o in p['osat']:
            if o['laji'] == 'tarina':
                osat.append({'laji': 'tarina', 'html': o['html']})
            elif o['laji'] == 'koukku':
                # ⚠️ KOUKKU EI OLE VUORO. Ilman tata haaraa se putosi
                # `else`en ja yritti kuluttaa tehtavalistaa, joka on jo
                # tyhja — IndexError, ja koko tarina jai kirjoittamatta.
                osat.append({'laji': 'koukku', 'html': o['html']})
            else:
                # ⚠️ `laji` on selaimessa 'vuoro'; tehtavan nimi siirtyy
                # omaan kenttaansa. Jos se kirjoitetaan `laji`n paalle,
                # selain ei loyda yhtaan tehtavaa — ja se nakyy vasta
                # ajossa, koska data on muuten taysin kelvollista.
                t = dict(tehtava_lista[i])
                t['tehtava'] = t.pop('laji')
                t['laji'] = 'vuoro'
                osat.append(t)
                i += 1
        luukut.append({
            'paiva': p['paiva'],
            'otsikko': p['otsikko'],
            'osa': p['osa'],
            'kuva': paivakuvat.get(p['paiva']),
            'kuvaJalkeen': jalkeenkuvat.get(p['paiva']),
            # E6: kuvan paalle koodilla kirjoitettava kyltti (tai None).
            'kyltti': tehtavat.get('kyltit', {}).get(str(p['paiva'])),
            # E5: 'haivytys' (oletus) tai 'zoom'. Ks. tehtavat.json/muutoshetki.
            'muutos': tehtavat.get('muutoshetki', {}).get(str(p['paiva']), 'haivytys'),
            # P142: jalkeen-kuva vaihtuu toiseen kesken tarinaosan (tai None).
            # Ks. tehtavat.json/kuvanvaihto; vaihtohetki on `sekunti`.
            'kuvanvaihto': tehtavat.get('kuvanvaihto', {}).get(str(p['paiva'])),
            'varapolku': p['varapolku'],
            'osat': osat,
        })

    # ⚠️ KYLTIN TEKSTI ON KOPIO KASIKIRJOITUKSESTA, JA KOPIO TARVITSEE
    # VARTIJAN. Jos kasikirjoituksen rivi muuttuu eika kyltti, kuvassa
    # lukee eri asia kuin tarinassa — eika mikaan kaadu.
    for p2 in paivat:
        kyltti = tehtavat.get('kyltit', {}).get(str(p2['paiva']))
        if not kyltti:
            continue
        teksti = ' '.join(o['html'] for o in p2['osat'] if o['laji'] != 'vuoro')
        if not kyltin_teksti_loytyy(kyltti['rivit'], teksti):
            virheet.append('luukku %d: kyltin teksti ei ole kasikirjoituksessa: %s'
                           % (p2['paiva'], ' / '.join(r['teksti'] for r in kyltti['rivit'])))

    vaiheet = []
    for v in tehtavat['vaiheet']:
        vaiheet.append({'nro': v['nro'], 'nimi': v['nimi'], 'alkaen': v['alkaen'],
                        'kuva': vaihekuvat.get(v['nro'])})

    data = {
        'versio': 2,
        'paikkamerkit': {k: v for k, v in tehtavat['paikkamerkit'].items()
                         if not k.startswith('_')},
        # `tiedosto` on lahteen nimi eika selaimen asia: se jaa pois.
        'taytteet': [{k: v for k, v in dict(t, kuva=tkuvat.get(t['arvo'])).items()
                      if k != 'tiedosto'} for t in tehtavat['taytteet']],
        'vaiheet': vaiheet,
        'paikat': tehtavat['luukkupaikat'],
        'luukut': luukut,
        'varitysleimat': varitysleimat(),
    }
    return ('/* Generoitu: tyokalut/tarina.py. Ala muokkaa kasin.\n'
            '   Lahde: sisalto/tarina/kasikirjoitus.md + tehtavat.json */\n'
            'window.TARINA = ' + json.dumps(data, ensure_ascii=False, indent=1) + ';\n')


def varitysleimat():
    """Jokaisen varityskuvan (esikatselu, iso, pdf) sisaltotiiviste osoitteen leimaksi.

    📐 P123 (14.12.2026): varityskuvilla ei ollut `?v=`-leimaa. GitHub Pages
    lahettaa `max-age=600` (mitattu 14.12.), joten selain ja CDN tarjoilevat
    vaihdettua kuvaa vanhana enintaan ~10 min — juuri silloin kun kuva
    tarkistetaan heti pushin jalkeen. Leima on tiedoston oman sha256:n alku:
    se ei voi unohtua, koska kuvan vaihto muuttaa sen itsestaan, ja
    `joulukoe.py` vertaa sita levyn tiedostoihin.
    ⛔ Ala kirjoita leimaa kasin tehtavat.jsoniin: se olisi vaite sisallosta
    jota mikaan ei pida totena.
    """
    import hashlib
    kansio = os.path.join(SIVU, 'varityskuvat')
    leimat = {}
    if not os.path.isdir(kansio):
        return leimat
    for nimi in sorted(os.listdir(kansio)):
        if not re.match(r'^(esikatselu|iso|luukku)-\d\d\.(webp|pdf)$', nimi):
            continue
        with open(os.path.join(kansio, nimi), 'rb') as f:
            leimat[nimi] = hashlib.sha256(f.read()).hexdigest()[:8]
    return leimat


def kirjoita(paivat, tehtavat, vaihekuvat, paivakuvat, jalkeenkuvat, tkuvat):
    teksti = rakenna(paivat, tehtavat, vaihekuvat, paivakuvat, jalkeenkuvat, tkuvat)
    os.makedirs(SIVU, exist_ok=True)
    with open(KOHDE, 'w', encoding='utf-8') as f:
        f.write(teksti)
    return len(teksti)


def vertaa(teksti):
    """Vastaako levylla oleva `tarina.js` kasikirjoitusta?

    ⚠️ TAMA OLI ELAVA VIKA (1.12.2026). `tarina.js`:aa on muokattu kasin —
    se on tyonjako, ei vahinko — mutta kolme Markon korjausta oli jaanyt
    VAIN siihen: luukun 6 repliikki ja luukkujen 11 ja 18 otsikot. Kuka
    tahansa, joka ajaa taman generaattorin, olisi kumonnut ne, ja
    generaattori olisi raportoinut onnistuneensa. Kirjoitettu nakyy,
    kumottu ei.

    Ei kirjoita mitaan. Palauttaa listan eroavista riveista."""
    if not os.path.isfile(KOHDE):
        return ['%s puuttuu kokonaan' % os.path.relpath(KOHDE, JUURI)]
    with open(KOHDE, encoding='utf-8') as f:
        levylla = f.read()
    if levylla == teksti:
        return []
    import difflib
    erot = []
    for rivi in difflib.unified_diff(levylla.splitlines(), teksti.splitlines(),
                                     'tarina.js (levylla)', 'kasikirjoitus.md',
                                     n=0, lineterm=''):
        if rivi.startswith(('---', '+++', '@@')):
            continue
        suunta = 'levylla  ' if rivi.startswith('-') else 'lahteessa'
        erot.append('%s %s' % (suunta, rivi[1:].strip()[:150]))
    return erot


def kyltin_teksti_loytyy(rivit, teksti):
    """Onko kyltin teksti kasikirjoituksessa — KOKONAISENA ja jarjestyksessa?

    Kyltti kirjoitetaan koodilla kuvan paalle (E6), ja sen rivijako on
    datassa, koska vino kyltti on kapeampi kuin sen leveys. Siita seuraa
    ansa: rivi kerrallaan tehty tarkistus hyvaksyisi myos VAARAN
    JARJESTYKSEN ja puuttuvan valirivin, koska jokainen pala loytyy
    tekstista erikseenkin. Siksi rivit liitetaan yhteen ennen vertailua.

    Valilyonnit ja valimerkit poistetaan, jotta rivijako ei itse ole ero.
    """
    def siisti(x):
        return re.sub(r'[^a-z0-9aao]', '', x.lower())
    return siisti(''.join(r['teksti'] for r in rivit)) in siisti(teksti)


def itsetesti():
    """Tunteeko `kuvan_tila` kaikki nelja tapausta?

    ⚠️ TAMA ON SE KOE, JOKA OLISI ESTANYT KOKO VIAN. Vanha logiikka oli
    oikein kahdessa tapauksessa neljasta, ja vaarin juuri silla koneella
    jolla sita ajetaan ilman lahdekuvia. Nelja tapausta nimetaan tassa
    erikseen, jotta kolmas ei voi kadota uudelleen vahingossa.
    """
    import tempfile
    kokeet = []
    with tempfile.TemporaryDirectory() as d:
        lahde = os.path.join(d, 'lahde.png')
        valmis = os.path.join(d, 'valmis.webp')
        puuttuu = os.path.join(d, 'ei-ole.webp')
        open(valmis, 'w').close()
        kokeet.append(('ei lahdetta, valmis on -> valmis',
                       kuvan_tila(None, valmis, False) == 'valmis'))
        kokeet.append(('ei lahdetta eika valmista -> puuttuu',
                       kuvan_tila(None, puuttuu, False) == 'puuttuu'))
        kokeet.append(('lahdetta ei ole levylla -> puuttuu',
                       kuvan_tila(lahde, puuttuu, False) == 'puuttuu'))
        open(lahde, 'w').close()
        kokeet.append(('lahde on, valmista ei -> muunna',
                       kuvan_tila(lahde, puuttuu, False) == 'muunna'))
        os.utime(valmis, (0, 0))
        kokeet.append(('valmis vanhempi kuin lahde -> muunna',
                       kuvan_tila(lahde, valmis, False) == 'muunna'))
        os.utime(valmis, None)
        kokeet.append(('valmis tuoreempi -> valmis',
                       kuvan_tila(lahde, valmis, False) == 'valmis'))
        kokeet.append(('--pakota ohittaa tuoreuden -> muunna',
                       kuvan_tila(lahde, valmis, True) == 'muunna'))
        kokeet.append(('--pakota EI keksi lahdetta tyhjasta -> valmis',
                       kuvan_tila(None, valmis, True) == 'valmis'))
    # Vertailu ei kirjoita kuvia (Marko 20.12.2026): vanhempi webp jää
    # koskematta ja kirjataan odottavaksi. ⚠️ Lähde on tahallaan rikki:
    # jos cwebp ajettaisiin, se kaatuisi, ja kaatuminen on hylkäys.
    global KUIVA
    with tempfile.TemporaryDirectory() as d:
        lahde = os.path.join(d, 'door_99.png')
        ulos = os.path.join(d, 'luukku-99.webp')
        with open(lahde, 'wb') as f:
            f.write(b'ei kuva')
        with open(ulos, 'wb') as f:
            f.write(b'vanha')
        os.utime(ulos, (0, 0))
        oli, KUIVA = KUIVA, True
        del ODOTTAA[:]
        try:
            muunna(lahde, ulos, 100, False)
            kaatui = False
        except Exception:
            kaatui = True
        finally:
            KUIVA = oli
        with open(ulos, 'rb') as f:
            ennallaan = f.read() == b'vanha' and os.path.getmtime(ulos) == 0
        kokeet.append(('vertailu ei kirjoita kuvaa', not kaatui and ennallaan))
        kokeet.append(('vertailu kirjaa odottavan kuvan', ODOTTAA == ['luukku-99.webp']))
        del ODOTTAA[:]
    with open(os.path.abspath(__file__), encoding='utf-8') as f:
        oma = f.read()
    kokeet.append(('kuva kirjoitetaan vain cwebp()-funktiossa',
                   oma.count('subprocess' + '.run(') == 1))
    _k = oma.find('KUIVA = ' + 'vain_vertaa')
    kokeet.append(('--vertaa kytkee kuivan tilan ennen kuvia',
                   _k != -1 and _k < oma.find('kuvat_kuntoon(paivat, tehtavat, ' + 'lahdekansio')))
    # Kyltin rivit: kokonaisuus ja jarjestys, ei pala kerrallaan.
    lause = '<p><strong>JOULUPIZZAA EI VOIDA VALMISTAA.</strong></p>'
    def R(*osat):
        return [{'teksti': t} for t in osat]
    kokeet.append(('yksi rivi lapi',
                   kyltin_teksti_loytyy(R('JOULUPIZZAA EI VOIDA VALMISTAA.'), lause)))
    kokeet.append(('kolme riviä oikeassa järjestyksessä läpi',
                   kyltin_teksti_loytyy(R('JOULUPIZZAA', 'EI VOIDA', 'VALMISTAA.'), lause)))
    kokeet.append(('väärä järjestys torjutaan',
                   not kyltin_teksti_loytyy(R('EI VOIDA', 'JOULUPIZZAA', 'VALMISTAA.'), lause)))
    kokeet.append(('puuttuva välirivi torjutaan',
                   not kyltin_teksti_loytyy(R('JOULUPIZZAA', 'VALMISTAA.'), lause)))
    kokeet.append(('käsikirjoituksessa oleva eri lause torjutaan',
                   not kyltin_teksti_loytyy(R('PIZZAA SAA'), lause)))

    hyvat = sum(1 for _, ok in kokeet if ok)
    for nimi, ok in kokeet:
        print(('  ✓ ' if ok else '  ✗ ') + nimi)
    print('tarina.py itsetesti: %d/%d' % (hyvat, len(kokeet)))
    return 0 if hyvat == len(kokeet) else 1


def main():
    if '--itsetesti' in sys.argv:
        return itsetesti()

    pakota = '--pakota' in sys.argv
    vain = '--vain-tarkista' in sys.argv
    vain_vertaa = '--vertaa' in sys.argv

    with open(KASIKIRJOITUS, encoding='utf-8') as f:
        lahde = f.read()
    with open(TEHTAVAT, encoding='utf-8') as f:
        tehtavat = json.load(f)

    paivat = jasenna(lahde)
    virheet = tarkista(paivat, tehtavat)
    for x in virheet:
        print('🔴 ' + x)
    vuoroja = sum(p['vuoroja'] for p in paivat)
    print('Tarkistus: %s (%d luukkua, %d lapsen vuoroa)'
          % ('🔴 %d virhetta' % len(virheet) if virheet else 'OK',
             len(paivat), vuoroja))
    if virheet:
        return 1
    if vain:
        return 0

    global KUIVA
    KUIVA = vain_vertaa
    lahdekansio = kuvahakemisto()
    if lahdekansio is None:
        print('⚠️  Kuvakansiota ei loytynyt. Etsitty:')
        for p in KUVALAHTEET:
            print('     ' + p)
        print('    Valmiit webpit kaytetaan sellaisenaan; teksti on sama.')
    vaihekuvat, paivakuvat, jalkeenkuvat, kuvavirheet, tehty, ohi = \
        kuvat_kuntoon(paivat, tehtavat, lahdekansio, pakota)
    tkuvat, tvirheet, tvalmiina = taytekuvat(tehtavat, lahdekansio, pakota)
    kuvavirheet += tvirheet
    pkuvat, pvirheet, pvalmiina = pohjakuvat(tehtavat, lahdekansio, pakota)
    kuvavirheet += pvirheet
    lkuvat, lvirheet, lvalmiina = lisakuvat(tehtavat, lahdekansio, pakota)
    kuvavirheet += lvirheet
    for x in kuvavirheet:
        print('🔴 ' + x)
    puuttuu = [p['paiva'] for p in paivat if p['paiva'] not in paivakuvat]
    print('Kuvat: %d vaihetta, %d paivakuvaa (+%d jalkeen-kuvaa), %d taytetta, '
          '%d pizzapohjaa · %d %s, %d ennallaan'
          % (len(vaihekuvat), len(paivakuvat), len(jalkeenkuvat), len(tkuvat),
             len(pkuvat), len(ODOTTAA) if KUIVA else tehty,
             'odottaa muunnosta' if KUIVA else 'muunnettu', ohi))
    if ODOTTAA:
        print('🟡 Muunnosta odottaa (lähde uudempi kuin webp): %s — '
              'vertailu ei kirjoita kuvia, varsinainen `tarina.py`-ajo muuntaa ne'
              % ', '.join(ODOTTAA))
    if lkuvat:
        print('       lisatehtavien kuvat: %s' % ', '.join(lkuvat))
    if tvalmiina or pvalmiina:
        print('       ilman lahdekuvaa, valmiista webpista: %d taytetta, '
              '%d pizzapohjaa' % (tvalmiina, pvalmiina))
    if puuttuu:
        print('       ilman omaa kuvaa: %s (naytetaan rajaus vaihekuvasta)'
              % ', '.join(str(x) for x in puuttuu))

    if vain_vertaa:
        erot = vertaa(rakenna(paivat, tehtavat, vaihekuvat, paivakuvat,
                              jalkeenkuvat, tkuvat))
        print('Vertailu: %s'
              % ('🔴 %d eroavaa rivia — kasin tehty muutos on VAIN '
                 'tarina.js:ssa, ja seuraava ajo kumoaa sen' % len(erot)
                 if erot else 'OK (tarina.js vastaa kasikirjoitusta)'))
        for x in erot[:12]:
            print('   ' + x)
        return 1 if (erot or kuvavirheet) else 0

    koko = kirjoita(paivat, tehtavat, vaihekuvat, paivakuvat, jalkeenkuvat, tkuvat)
    print('Kirjoitettu: %s (%.1f kt)' % (os.path.relpath(KOHDE, JUURI), koko / 1024.0))
    return 1 if kuvavirheet else 0


if __name__ == '__main__':
    sys.exit(main())
