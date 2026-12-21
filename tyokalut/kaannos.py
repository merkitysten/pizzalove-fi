# -*- coding: utf-8 -*-
"""Mita joulukalenterissa on kaannettavaa — ja onko kaannos ajan tasalla?

Kaksi tyota yhdessa tyokalussa, koska ne lukevat samaa listaa:

  INVENTAARIO  mita lahteissa on kaannettavaa, tarkkana lukuna
  VARTIJA      onko jokin kaannettava kohta jaanyt kaantamatta

⚠️ SULJETTU AVAINLISTA, EI KIELENTUNNISTINTA. Ensimmainen versioni
tunnisti kaannettavan tekstin etsimalla a- ja o-kirjaimia ja yleisia
suomen sanoja. Se antoi `tehtavat.json`ista **393 sanaa**, ja oikea luku
on suurempi: `taytteet[].nimi` (oliivi), `varinimi` (musta) ja luukun 7
viikonpaivat (maanantai) menivat lapi ilman osumaa. Liian kapea
tunnistus ei tuota melua vaan **hiljaisuutta** — ja hiljaisuus luetaan
tassa projektissa onnistumiseksi.

Siksi jokainen merkkijonoarvo luokitellaan **avaimen nimen** perusteella
kahteen suljettuun joukkoon, ja tuntematon avain on VIRHE eika varoitus.
Uusi kentta `tehtavat.json`issa ei siis voi livahtaa kaantamatta.

⚠️ KOLME TILAA EIKA KAHTA. Kayttoliittyman tekstit ovat yha kovakoodattuna
`kalenteri.js`:aan, joten niita ei voi laskea tarkasti ennen kuin ne on
kaaritty. Tama tyokalu sanoo sen aaneen (EI MITATTAVISSA) eika anna
heuristiikan lukua tarkkana lukuna.

Ajo:
    python3 tyokalut/kaannos.py                inventaario
    python3 tyokalut/kaannos.py --pohja en     kirjoita kaantajalle pohja
    python3 tyokalut/kaannos.py --kieli en     vartija: mita en:sta puuttuu
    python3 tyokalut/kaannos.py --itsetesti    laukeaako tama omasta viastaan
"""
import json
import os
import re
import sys

TANNE = os.path.dirname(os.path.abspath(__file__))
JUURI = os.path.dirname(TANNE)
KASIKIRJOITUS = os.path.join(JUURI, 'sisalto', 'tarina', 'kasikirjoitus.md')
TEHTAVAT = os.path.join(JUURI, 'sisalto', 'tarina', 'tehtavat.json')
SIVU = os.path.join(JUURI, 'julkinen', 'joulu')

# ------------------------------------------------------------ avainlistat
#
# TEKSTI = arvo nakyy lapselle, siis kaannetaan.
# EI     = tunnus, tiedostonimi, varikoodi tai ohje meille. Ei kaanneta.
#
# ⚠️ ALA LISAA AVAINTA TANNE PAASTAKSESI ETEENPAIN. Jos et tieda kumpaan
#    joukkoon uusi kentta kuuluu, avaa se kalenterissa ja katso nakyyko
#    se. Vaarin luokiteltu avain on pysyvasti vaiennettu halytys — sama
#    ansa kuin `SALLITUT_AUKI` norsu-sitessa.

TEKSTI = {
    'nimi',            # taytteen ja vaiheen nimi, molemmat nakyvat
    'osittain',        # «oliivia» — SUOMEN PARTITIIVI, ks. sopimus §4
    'varinimi',        # «musta»
    'varinimi_gen',    # «mustan» — SUOMEN GENETIIVI, ks. sopimus §4
    'ohje',            # tehtavan ohjerivi
    'vihje',           # piilotetun esineen vihje
    'kuittaus',        # mita tapahtui kun lapsi teki sen itse
    'kuittausApu',     # ... ja kun Poksi auttoi
    'teksti',          # valinnan, napautuksen, kyltin ja puolikkaan teksti
    'oliivikysymys',
    'poksinTapa',
    # P48 (luukku 5): kaikki nelja nakyvat lapselle — kolme palautekentassa
    # ja neljas vuoron kuittauksena. Tarkistettu kalenterista, ei paatelty.
    'tuplaPalaute',    # «Tama pizza on jo tehty.»
    'kaikkiPalaute',   # «Kymmenen tapaa tehda kymmenen!»
    'poksiKaikki',     # Poksin repliikki, kun lapselle jai kaikki
    'kuittausKaikki',  # kuittaus, kun kaikki kymmenen loytyi
    'nappi',           # lisatehtavan tarjousnappi (P32)
    # P57 (4.12.2026): lisatehtavan kortti. Molemmat nakyvat lapselle —
    # lause kortissa ja nappi sen alla. Tarkistettu kalenterista.
    'korttiLause',     # kertojan houkuttelulause kortissa
    'korttiNappi',     # kortin paanapin teksti
    # Luukku 11 (P91/P92/P93). Tarkistettu kalenterista, ei paatelty:
    # jokainen nakyy ruudulla robotin repliikkina tai yhtalossa.
    'toive',           # «TOIVE PAINAA KYMMENEN. KAKSI TAYTETTA. …»
    'plus',            # «PLUS» yhtalossa
    'yhtaSuuri',       # «YHTA SUURI KUIN» yhtalossa
    'robotti',         # kehys «– {YHTALO}, robotti ilmoitti.»
    # Luukku 12 (P95): Poksin apu kolmannen epaonnistuneen yrityksen
    # jalkeen. Nakyy ruudulla hahmon repliikkina ja kuuluu aanena.
    'apuTeksti',
    # Luukku 18 (P131): pizzanleikkuun nayton rivi «Kaksi apinaa».
    # Tarkistettu kalenterista 17.12.: nakyy isona tekstina laudan
    # ylapuolella, ja valmiit rivit jaavat pienina.
    'rivi',
}

EI = {
    'laji',            # tehtavan tunnus: ohjaa koodia
    'tunnus',          # valinnan tunnus: `vastaukset` ja `paattaa` viittaavat
    'tiedosto',        # lahdekuvan nimi
    'vari',            # #141414
    'merkki',          # emoji
    'tyyli',           # kyltin piirtotyyli
    'mika',            # luukkupaikan kuvaus meille, ei selaimeen
    'lyhty',           # lyhtykuvan tiedostonimi (P31/P32)
    'korttiKuva',      # lisatehtavakortin kuvan tiedostonimi (P57)
    # Luukku 13 (P100): ruudukko ja Poksin vihjeen kasky ovat MEKANIIKKAA.
    # ⛔ `kartta` ei saa kaantya: merkit J, S, M ja A ohjaavat koodia, ja
    #    kaannetty rivi rikkoisi laudan hiljaa.
    'apuSuunta',       # vihjeen suunta: y a v o
}

# Listat ja sanakirjat joiden ARVOT ovat tekstia tai eivat, riippumatta
# siita mika avain niissa on.
# `luvut` (luukku 11): robotin lukusanat YKSI…KYMMENEN. Ne ovat ruudun
# tekstia yhtalossa — ja samalla aanitiedoston nimen lahde, joten
# kaannoksen on tultava yhdessa aanten kanssa (ks. `robottiAanet`).
LISTA_TEKSTI = {'nakyvat', 'kaikki', 'luvut'}  # viikonpaivat luukussa 7
LISTA_EI = {'paattaa', 'paikalla',            # tunnuksia ja numeroita
            # Luukku 13 (P100): ruudukon rivit. ⛔ Ei saa kaantya —
            # merkit . J S M A ohjaavat koodia, ja kaannetty rivi
            # rikkoisi laudan hiljaa.
            'kartta'}
# `sanat` (luukut 12 ja 18): venttiilin ja sakin tilat ruudunlukijalle
# («Lampoventtiili, auki»). ⚠️ Jokainen arvo on jotain mita lapsi KUULEE,
# joten kaantamatta jaanyt arvo olisi suomea englanninkielisessa
# kalenterissa — ja nakymatta, koska ruudulla sita ei lue.
SANAKIRJA_TEKSTI = {'vastaukset', 'paikkamerkit', 'sanat'}
# `robottiAanet` (luukku 11): sana -> AANITIEDOSTON NIMI. ⛔ Ei kaanneta:
# arvo on tiedostonimi, ja kaannetty nimi osoittaisi tiedostoon jota ei ole
# — eika puuttuva aani kaada mitaan, se on hiljaisuutta (P36).
# `kuvanvaihto` (P142, luukku 22): kuvan ja aanen tiedostonimet seka
# vaihtohetki sekunteina. Mikaan niista ei nay lapselle.
SANAKIRJA_EI = {'muutoshetki', 'taytekuva', 'pohjakuva', 'robottiAanet',
                'kuvanvaihto'}
OHITA = {'_lue'}                              # kommentit meille


def luokittele(data):
    """-> (teksti, eiteksti, tuntemattomat); jokainen (polku, arvo)."""
    teksti, eiteksti, tuntematon = [], [], []

    def kavele(o, polku, periytyva=None):
        avain = polku[-1] if polku else ''
        if avain in OHITA:
            return
        if isinstance(o, dict):
            for k, v in o.items():
                if k in OHITA:
                    continue
                p = (SANAKIRJA_TEKSTI & {avain}) and 'teksti' or \
                    (SANAKIRJA_EI & {avain}) and 'ei' or periytyva
                kavele(v, polku + [k], p)
        elif isinstance(o, list):
            p = 'teksti' if avain in LISTA_TEKSTI else \
                'ei' if avain in LISTA_EI else periytyva
            for i, v in enumerate(o):
                kavele(v, polku + [str(i)], p)
        elif isinstance(o, str):
            nimi = '.'.join(polku)
            if avain in TEKSTI:
                teksti.append((nimi, o))
            elif avain in EI:
                eiteksti.append((nimi, o))
            elif periytyva == 'teksti':
                teksti.append((nimi, o))
            elif periytyva == 'ei':
                eiteksti.append((nimi, o))
            elif avain.endswith('kuva'):
                # ⚠️ SAANTO EIKA LUETTELO (3.12.2026). `...kuva` on aina
                # tiedostonimi (`door_08_pala`, `luukku-09-kuivunut.webp`),
                # eika tiedostonimea kaanneta. Luettelo vanhenisi joka
                # kerta kun uusi tehtava saa kuvan — ja koska `--pohja en`
                # pudottaa tuntemattomat avaimet SANOMATTA MITAAN, se
                # vanhentuminen ei nay mitenkaan.
                # 📐 Mitattu: 17 tuntematonta 78:sta oli tata lajia.
                eiteksti.append((nimi, o))
            else:
                tuntematon.append((nimi, o))
        # numerot, boolit ja None eivat ole kaannettavia

    kavele(data, [])
    return teksti, eiteksti, tuntematon


# ------------------------------------------------------------ kasikirjoitus

VUORO = re.compile(r'\[\[(?:LAPSEN VUORO|VARAPOLKU)\s*:?.*?\]\]', re.S)
MERKINTA = re.compile(r'\[\[[A-ZÄÖ ]+\]\]')
OHJAUSRIVI = re.compile(r'^(#\s+OSA\s+.*|\*Tunnetila:.*\*)\s*$', re.M)
PAIVA = re.compile(r'^##\s+(\d+)\.\s*joulukuuta\s*[–—-]\s*(.+?)\s*$', re.M)


def kasikirjoituksen_sanat(lahde):
    """Vain se mika paatyy lapsen ruudulle: ohjausmerkinnat pois."""
    paivat = list(PAIVA.finditer(lahde))
    if not paivat:
        return 0, 0, []
    runko = lahde[paivat[0].start():]
    runko = VUORO.sub(' ', runko)         # ohje minulle, ei lapselle
    runko = MERKINTA.sub(' ', runko)      # [[KOUKKU]] on merkki, ei tekstia
    runko = OHJAUSRIVI.sub(' ', runko)    # osan otsikko ja tunnetila
    # ⚠️ LUUKUN OTSIKKO ON KAANNETTAVA, MUTTA «1. joulukuuta» EI OLE
    #    kasikirjoituksessa vaan koodissa (`kalenteri.js` kokoaa rivin).
    #    Siksi otsikkorivista jaa jaljelle vain nimi.
    runko = PAIVA.sub(lambda m: ' ' + m.group(2) + ' ', runko)
    sanoja = len(runko.split())
    return len(paivat), sanoja, [(int(m.group(1)), m.group(2)) for m in paivat]


# ------------------------------------------------------------ kayttoliittyma

KAARITTY = re.compile(r"\bt\(\s*'((?:[^'\\]|\\.)*)'")
LIT = re.compile(r"'((?:[^'\\]|\\.)*)'|\"((?:[^\"\\]|\\.)*)\"")


def riisu_js(s):
    s = re.sub(r'/\*.*?\*/', '', s, flags=re.S)
    return re.sub(r'(?m)^\s*//.*$', '', s)


def ui_tila(tiedostot):
    """Kaaritty tarkasti, kaarimaton arviona. Kolme tilaa, ei kaksi."""
    kaaritty, ehdokkaat = set(), 0
    for f in tiedostot:
        if not os.path.exists(f):
            continue
        s = riisu_js(open(f, encoding='utf-8').read())
        kaaritty |= set(KAARITTY.findall(s))
        for m in LIT.finditer(s):
            teksti = m.group(1) if m.group(1) is not None else m.group(2)
            if teksti and len(teksti) > 2 and ' ' in teksti and not teksti.startswith('#'):
                ehdokkaat += 1
    return kaaritty, ehdokkaat


# ------------------------------------------------------------ raportti

def inventaario():
    virheet = []
    print('KAANNOSINVENTAARIO — Joulupizzan salaisuus\n')

    paivia, sanoja, otsikot = kasikirjoituksen_sanat(
        open(KASIKIRJOITUS, encoding='utf-8').read())
    print('1 KASIKIRJOITUS  %s' % os.path.relpath(KASIKIRJOITUS, JUURI))
    print('   %d luukkua, ~%d sanaa lapsen ruudulle' % (paivia, sanoja))
    if paivia != 24:
        virheet.append('kasikirjoituksessa on %d luukkua, ei 24' % paivia)

    data = json.load(open(TEHTAVAT, encoding='utf-8'))
    teksti, eiteksti, tuntematon = luokittele(data)
    tsanoja = sum(len(a.split()) for _, a in teksti)
    print('\n2 TEHTAVAT       %s' % os.path.relpath(TEHTAVAT, JUURI))
    print('   %d kaannettavaa merkkijonoa, ~%d sanaa' % (len(teksti), tsanoja))
    print('   %d merkkijonoa jotka EIVAT ole tekstia (tunnuksia, nimia)'
          % len(eiteksti))
    for polku, arvo in tuntematon:
        virheet.append('tuntematon avain `%s` (arvo: %s) — lisaa se '
                       'TEKSTI- tai EI-joukkoon kaannos.py:ssa'
                       % (polku, (arvo[:40] + '…') if len(arvo) > 40 else arvo))

    kaaritty, ehdokkaat = ui_tila([os.path.join(SIVU, 'kalenteri.js'),
                                   os.path.join(SIVU, 'tehtavat.js')])
    print('\n3 KAYTTOLIITTYMA kalenteri.js + tehtavat.js')
    if kaaritty:
        print('   %d kaarittya merkkijonoa (tarkka luku)' % len(kaaritty))
    else:
        print('   EI MITATTAVISSA: yhtaan merkkijonoa ei ole kaaritty t():hen.')
        print('   Arvio heuristiikalla: ~%d ehdokasta. Arvio, ei mittaus.'
              % ehdokkaat)

    print('\n4 SIVUN KUORI    julkinen/joulu/index.html')
    print('   title, description, og:* — kaannetaan kielisivun mukana')

    print('\nKUVAT            0 sanaa: kuvabrief kieltaa tekstin kuvissa.')
    print('                 Kyltit piirretaan koodilla kuvan paalle (kyltit).')

    if virheet:
        print('\n🔴 %d virhetta:' % len(virheet))
        for v in virheet:
            print('   - ' + v)
        return 1
    print('\n✓ Jokainen merkkijono on luokiteltu.')
    return 0


def kaannostiedosto(kieli):
    return os.path.join(JUURI, 'sisalto', 'tarina', 'tehtavat-%s.json' % kieli)


def pohja(kieli):
    """Kirjoita kaantajalle tyhja pohja, jossa suomi on vieressa.

    ⚠️ VAIN KAANNETTAVAT POLUT, EI KOPIOTA `tehtavat.json`ista.
    Koordinaatit, tunnukset ja kuvatiedostot jaavat YHTEEN paikkaan;
    jos ne kopioitaisiin, suomen puolen korjaus ei osuisi englantiin —
    ja se on taman projektin toistuvin vikaluokka.
    """
    kohde = kaannostiedosto(kieli)
    teksti = luokittele(json.load(open(TEHTAVAT, encoding='utf-8')))[0]
    vanhat = {}
    if os.path.exists(kohde):
        vanhat = json.load(open(kohde, encoding='utf-8')).get('tekstit', {})
    ulos = {}
    for polku, fi in teksti:
        oli = vanhat.get(polku, {})
        ulos[polku] = {'fi': fi, kieli: oli.get(kieli, '') if oli.get('fi') == fi else ''}
    data = {
        '_lue': [
            'Joulukalenterin tehtavatekstit. Tayta vain `%s`-kentat.' % kieli,
            'Kentta `fi` on lahde: ala muokkaa sita taalla, vaan',
            'sisalto/tarina/tehtavat.json:issa.',
            'Pohjan kirjoittaa uudelleen: python3 tyokalut/kaannos.py --pohja ' + kieli,
            'Tarkistus: python3 tyokalut/kaannos.py --kieli ' + kieli,
        ],
        'kieli': kieli,
        'tekstit': ulos,
    }
    with open(kohde, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=1)
        f.write('\n')
    tyhjia = sum(1 for v in ulos.values() if not v[kieli].strip())
    print('%s: %d kohtaa, joista %d odottaa kaannosta'
          % (os.path.relpath(kohde, JUURI), len(ulos), tyhjia))
    return 0


def vartija(kieli):
    """Onko kielen kaannos ajan tasalla lahteeseen nahden?

    Kolme eri vikaa, ja ne pidetaan erillaan:
      PUUTTUU   lahteessa on kohta jota kaannoksessa ei ole (tai se on tyhja)
      ORPO      kaannoksessa on kohta jota lahteessa ei enaa ole
      AJAUTUNUT suomen teksti on muuttunut kaannoksen kirjoittamisen jalkeen
    """
    kohde = kaannostiedosto(kieli)
    if not os.path.exists(kohde):
        print('EI MITATTAVISSA: %s puuttuu. Kaannosta ei ole aloitettu.'
              % os.path.relpath(kohde, JUURI))
        print('Pohjan saa komennolla: python3 tyokalut/kaannos.py --pohja ' + kieli)
        return 0
    lahde = dict(luokittele(json.load(open(TEHTAVAT, encoding='utf-8')))[0])
    muu = json.load(open(kohde, encoding='utf-8')).get('tekstit', {})
    puuttuu = [p for p in lahde if not muu.get(p, {}).get(kieli, '').strip()]
    orpo = [p for p in muu if p not in lahde]
    ajautunut = [p for p in lahde if p in muu and muu[p].get('fi') != lahde[p]]
    print('%s: %d kaannettavaa · %d puuttuu · %d orpoa · %d ajautunut'
          % (kieli, len(lahde), len(puuttuu), len(orpo), len(ajautunut)))
    for nimi, lista in (('puuttuu', puuttuu), ('orpo', orpo),
                        ('ajautunut', ajautunut)):
        for x in lista[:15]:
            print('   %-9s %s' % (nimi, x))
        if len(lista) > 15:
            print('   %-9s ... ja %d muuta' % (nimi, len(lista) - 15))
    return 1 if (puuttuu or orpo or ajautunut) else 0


def itsetesti():
    """Laukeaako luokitin siita viasta jota vastaan se on?"""
    kokeet = []
    t, e, tu = luokittele({'luukut': [{'ohje': 'Valitse.', 'laji': 'kivet'}]})
    kokeet.append(('ohje on tekstia', len(t) == 1 and t[0][1] == 'Valitse.'))
    kokeet.append(('laji ei ole tekstia', len(e) == 1))
    kokeet.append(('ei tuntemattomia', not tu))

    t, e, tu = luokittele({'luukut': [{'uusiKentta': 'Hei lapsi!'}]})
    kokeet.append(('TUNTEMATON AVAIN ON VIRHE', len(tu) == 1))

    t, _, _ = luokittele({'luukut': [{'nakyvat': ['maanantai']}]})
    kokeet.append(('viikonpaiva on tekstia', len(t) == 1))

    t, e, _ = luokittele({'luukut': [{'paattaa': ['ei']}]})
    kokeet.append(('paattaa on tunnus eika tekstia', len(e) == 1 and not t))

    t, _, _ = luokittele({'luukut': [{'vastaukset': {'ei': '– Niin.'}}]})
    kokeet.append(('vastauksen ARVO on tekstia, avain ei', len(t) == 1))

    _, e, _ = luokittele({'_lue': ['ohje meille']})
    kokeet.append(('_lue ohitetaan', not e))

    _, _, tu = luokittele({'taytteet': [{'arvo': 1, 'x': 0.5}]})
    kokeet.append(('numero ei ole kaannettava', not tu))

    n, s, _ = kasikirjoituksen_sanat(
        '## 1. joulukuuta – Testi\n\nYksi kaksi.\n'
        '[[LAPSEN VUORO: tama ei nay lapselle lainkaan]]\n')
    # «Testi» + «Yksi kaksi.» = 3. Paivamaara ja vuoron ohje eivat kuulu.
    kokeet.append(('vuoron ohje ei ole kaannettavaa', n == 1 and s == 3))

    hyvat = sum(1 for _, ok in kokeet if ok)
    for nimi, ok in kokeet:
        print(('  ✓ ' if ok else '  ✗ ') + nimi)
    print('%d/%d' % (hyvat, len(kokeet)))
    return 0 if hyvat == len(kokeet) else 1


def main():
    if '--itsetesti' in sys.argv:
        return itsetesti()
    if '--pohja' in sys.argv:
        return pohja(sys.argv[sys.argv.index('--pohja') + 1])
    if '--kieli' in sys.argv:
        return vartija(sys.argv[sys.argv.index('--kieli') + 1])
    return inventaario()


if __name__ == '__main__':
    sys.exit(main())
