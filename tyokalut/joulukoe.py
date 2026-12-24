# -*- coding: utf-8 -*-
"""Toimiiko joulukalenteri — ja huomaisiko sen jos ei toimisi?

Kolme osaa, ja ne kysyvat eri asiaa:

  1 DATA     `tyokalut/tarina.py --vain-tarkista` kasikirjoitusta vasten
  2 SIVU     sivun oma `?koe=1` OIKEASSA SELAIMESSA, paattomana
  3 VARASTO  jattaako kehittajatila jaljen lapsen kalenteriin (A2)

⚠️ OSA 2 ON AINOA JOKA NAKEE NAKYMAN. Osa 1 lukee tekstia; se ei kerro
avautuuko luukku, piirtyyko tehtava tai paaseeko lapsi tarinan loppuun.
Ja osa 2:n tarkein vaite on LAPIKAVELY: se napauttaa luukut 1-7 lapi
niin kuin lapsi tekisi. Kaikki muu tarkistaa rakennetta.

⚠️ MUTAATIOT TEHDAAN KOPIOON `$TMPDIR`:ssa, EI TYOPUUHUN. `Merkitysten
kansio` on Google Driven kaksisuuntaisesti peilaama, ja mitattuna
(11.11.2026) Drive on palauttanut mutaation takaisin tiedostoon sekunteja
palautuksen jalkeen — jolloin koe on vihrea ja repo rikki.

⚠️ SELAIN AJETAAN HTTP:N YLI, EI `file://`:n. Sivu kayttaa localStoragea,
ja `file://`-alkuperassa se voi heittaa.

⚠️ VIRTUAALIAIKA ON PAKOLLINEN. Lapikavely odottaa tehtavien viiveita
(kuvan haivytys, palautteen lukuaika), joten oikeassa ajassa se kestaisi
minuutteja. `--virtual-time-budget` kelaa ne sekunneissa.

Ajo:
    python3 tyokalut/joulukoe.py
    python3 tyokalut/joulukoe.py --mutaatiot     todista etta koe osaa pettaa
"""
import http.server
import io
import json
import os
import re
import shutil
import socketserver
import datetime
import subprocess
import sys
import tempfile
import threading

import chromeprofiilit

TANNE = os.path.dirname(os.path.abspath(__file__))
JUURI = os.path.dirname(TANNE)
SIVU = os.path.join(JUURI, 'julkinen', 'joulu')
CHROME = os.environ.get(
    'CHROME', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome')


# ⚠️ PAATON CHROME JATTAA PROFIILIN JOKA AJOSTA, EIKA MIKAAN SIIVOA SITA.
# 📐 Mitattu 4.12.2026: hakemisto oli **19 Gt ja 1 697 hylattya `scoped_dir`ia**
# 30.11. alkaen, ja koko levy tayttyi (264 Mt vapaana) kesken mutaatiosarjan —
# komennot eivat enaa kaynnistyneet lainkaan.
# ⚠️ TAMA OLI TASSA TIEDOSTOSSA OMANA FUNKTIONAAN 4.12. ASTI, ja samana paivana
# mitattiin etta sama funktio oli kirjoitettu **kolmeen** paikkaan (tama,
# `rtlkoe.py`, Norsun `tools/chromeprofiilit.py`) ja puuttui **kuudesta**
# muusta Chromea kaynnistavasta tyokalusta. Yksi lahde:
#   tyokalut/chromeprofiilit.py — siivous, eristys ja niiden itsetesti.
# ⛔ Ala kirjoita neljatta kopiota. Jokainen kaynnistys menee `ajo()`:n kautta,
# joka antaa taman ajon omaksi profiiliksi tuoreen hakemiston ja poistaa sen.


class Hiljainen(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def kuvajono_itsetesti():
    """Kolme punaista ja yksi keltainen — todistettuna, ei luettuna.

    ⚠️ ILMAN TATA `kuvajono_tuomio` ON PELKKA LUPAUS. Se tekee punaisesta
    keltaisen, eli juuri sen muutoksen jonka vaarin tehtyna kukaan ei
    huomaa: koe menisi lapi vaikka jokainen haara olisi rikki.
    ⛔ Mutaatiosarja ei ulotu tahan: se mutatoi SIVUN tiedostoja
    hiekkalaatikossa, eika `tyokalut/`ia.
    """
    jono = {('14', 'tehtava.aika1kuva'): '14 tehtava.aika1kuva',
            ('19', 'tehtava.pohjakuva'): '19 tehtava.pohjakuva'}
    rivi14 = 'luukku 14 tehtava.aika1kuva: kuva puuttuu: /x/door_14_kuva_1.png'
    rivi19 = 'luukku 19 tehtava.pohjakuva: kuva puuttuu: /x/door_19.png'
    rivi20 = 'luukku 20 tehtava.kuva: kuva puuttuu: /x/door_20.png'
    ennen = datetime.date(2026, 12, 6)
    jalkeen = datetime.date(2026, 12, 20)
    vaitteet = []

    def koe(nimi, tulos, pitaa_sisaltaa):
        yksi = ' '.join(tulos)
        if pitaa_sisaltaa is None:
            vaitteet.append((nimi, not tulos, yksi))
        else:
            vaitteet.append((nimi, pitaa_sisaltaa in yksi, yksi))

    # 1 · jonossa ja luukku ei ole auki -> ei virhetta
    koe('odottava jono ei ole virhe',
        kuvajono_tuomio([rivi14, rivi19], jono, ennen, True), None)
    # 2 · ei jonossa -> UUSI
    koe('tuntematon puute on uusi',
        kuvajono_tuomio([rivi14, rivi19, rivi20], jono, ennen, True), 'UUSI')
    # 3 · luukku jo auki -> myohassa
    koe('auennut luukku ilman kuvaa on punainen',
        kuvajono_tuomio([rivi14, rivi19], jono, jalkeen, True), 'jo auki')
    # 4 · jonossa mutta kuva on olemassa -> vanhentunut
    koe('vanhentunut jonorivi on punainen',
        kuvajono_tuomio([rivi14], jono, ennen, True), 'vanhentunut')
    # 5 · tyhja perusluettelo -> JOKAINEN puute on uusi
    #     (⚠️ ensin odotin tasta 'vanhentunut'ta, ja itsetesti korjasi
    #      odotukseni: tyhja luettelo ei vanhene, se vain ei tunne mitaan)
    koe('tyhja perusluettelo tekee kaikista uusia',
        kuvajono_tuomio([rivi14], {}, ennen, True), 'UUSI')
    # 6 · perusluettelo PUUTTUU levylta -> ei hiljaisuutta
    oikea = globals()['kuvajono_lue']
    globals()['kuvajono_lue'] = lambda: None
    try:
        koe('puuttuva perusluettelo sanotaan aaneen',
            kuvajono_tuomio([rivi14], None, ennen, True), 'kuvajono.txt puuttuu')
    finally:
        globals()['kuvajono_lue'] = oikea

    huonot = [(n, t) for n, ok, t in vaitteet if not ok]
    # Hiljaa kun kaikki on kunnossa; rikki menneet nimetaan.
    if huonot:
        for nimi, ok, _ in vaitteet:
            print(('   ✓ ' if ok else '   🔴 ') + nimi)
    return ['kuvajono_itsetesti: %s (%s)' % (n, t[:120]) for n, t in huonot]


def kuvajono_lue():
    """P47:n kuvatilausjono perusluettelona. Palauttaa {(luukku, kentta): rivi}."""
    polku = os.path.join(TANNE, 'kuvajono.txt')
    jono = {}
    if not os.path.exists(polku):
        return None
    with open(polku, encoding='utf-8') as f:
        for rivi in f:
            teksti = rivi.split('#')[0].strip()
            if not teksti:
                continue
            osat = teksti.split()
            if len(osat) >= 2:
                jono[(osat[0], osat[1])] = teksti
    return jono


def kuvajono_tuomio(kuvapuutteet, jono=None, nyt=None, hiljaa=False):
    """Kolme eri punaista, ja yksi keltainen.

    ⚠️ TAMA EI TEE PUUTTEESTA HYVAKSYTTAVAA, VAAN PAIVATTYA. Ennen
    6.12.2026 `joulukoe` oli punainen JOKA AJOLLA naista kahdeksasta
    kuvasta, eli «menikos koe lapi» ei ollut vastattavissa vihrealla
    valolla lainkaan. Punainen joka on aina punainen ei ole halytys.
    ⛔ Ala lisaa riveja `kuvajono.txt`:hin paastaksesi eteenpain: silloin
    tasta tulee se vaimennin jota se nimenomaan yrittaa olla.
    """
    if jono is None:
        jono = kuvajono_lue()
    if jono is None:
        return ['kuvajono.txt puuttuu — P47:n tilausjonolla ei ole '
                'perusluetteloa, joten uusi puute ja vanha nayttavat samalta']
    virheet = []
    if nyt is None:
        nyt = datetime.date.today()
    nahdyt = set()
    uudet, myohassa, odottaa = [], [], []
    for rivi in kuvapuutteet:
        # muoto: "luukku 14 tehtava.aika1kuva: kuva puuttuu: /polku"
        osat = rivi.split()
        if len(osat) < 3 or osat[0] != 'luukku':
            uudet.append(rivi)
            continue
        paiva, kentta = osat[1], osat[2].rstrip(':')
        nahdyt.add((paiva, kentta))
        if (paiva, kentta) not in jono:
            uudet.append(rivi)
        elif nyt >= datetime.date(nyt.year, 12, int(paiva)):
            myohassa.append(rivi)
        else:
            odottaa.append(paiva + ' ' + kentta)
    if uudet:
        virheet.append('UUSI puuttuva kuva (%d) — ei ole P47:n jonossa '
                       '(tyokalut/kuvajono.txt):\n   ' % len(uudet)
                       + '\n   '.join(uudet[:10]))
    if myohassa:
        virheet.append('kuva puuttuu JA luukku on jo auki (%d):\n   '
                       % len(myohassa) + '\n   '.join(myohassa[:10]))
    # ⚠️ Vanhentunut rivi on vaimennettu halytys: sama ansa kuin
    #    norsu-siten `SALLITUT_AUKI`-listalla.
    vanhat = [r for k, r in sorted(jono.items()) if k not in nahdyt]
    if vanhat:
        virheet.append('kuvajono.txt on vanhentunut (%d): kuva on nyt '
                       'olemassa, poista rivi:\n   ' % len(vanhat)
                       + '\n   '.join(vanhat[:10]))
    if odottaa and not hiljaa:
        print('   🟡 P47:n kuvatilausjono: %d kuvaa odottaa (%s)'
              % (len(odottaa), ', '.join('luukku ' + x for x in odottaa[:8])))
    return virheet


class Palvelin(socketserver.ThreadingTCPServer):
    """⚠️ RINNAKKAINEN JA SULKEUTUVA — kumpikin mitatusta syysta.

    📐 7.12.2026: mutaatiosarja (129) aikakatkaistiin KAHDESTI eri
    kohdassa, molemmat `?koe=1`-sivulla, ja yksin ajettuna sama mutaatio
    lapaisi 12 sekunnissa. Vanha `TCPServer` palveli yhden pyynnon
    kerrallaan, eika `server_close`a kutsuttu lainkaan: jokainen ajo
    jatti kuuntelevan sockettinsa auki, ja 129 ajoa jatti 129.
    ⛔ Ala palauta `TCPServer`ia: Chrome avaa rinnakkaisia yhteyksia, ja
    sarjallinen palvelin tekee yhdesta hidastelusta koko sivun pysahdyksen."""
    daemon_threads = True
    allow_reuse_address = True


def palvele(kansio):
    """Portti 0 = kayttojarjestelma valitsee.
    ⚠️ Kiintea portti osuisi toisen istunnon palvelimeen."""
    kasittelija = lambda *a, **k: Hiljainen(*a, directory=kansio, **k)
    palvelin = Palvelin(('127.0.0.1', 0), kasittelija)
    threading.Thread(target=palvelin.serve_forever, daemon=True).start()

    def sulje():
        palvelin.shutdown()
        palvelin.server_close()

    return palvelin.server_address[1], sulje


AIKAKATKAISU = ['aikakatkaisu']   # oma tuloksensa, ei None eika ''


def aja_kerran(kansio, kysely, sivu='index.html', budjetti=120000):
    """Yksi Chrome-ajo. Palauttaa valmiin DOMin tai None aikakatkaisusta."""
    portti, sulje = palvele(kansio)
    try:
        url = 'http://127.0.0.1:%d/%s?%s' % (portti, sivu, kysely)
        with chromeprofiilit.ajo() as profiili:
            komento = [CHROME, '--headless=new', '--disable-gpu', '--no-sandbox',
                       *profiili, '--window-size=390,844',
                       '--virtual-time-budget=%d' % budjetti, '--dump-dom', url]
            try:
                return subprocess.run(komento, capture_output=True, text=True,
                                      timeout=240).stdout
            except subprocess.TimeoutExpired:
                return None
    finally:
        sulje()


def aja_sivu(kansio, kysely='koe=1', hiljaa=False, sivu='index.html',
             budjetti=120000):
    """#koetulos-teksti · None = sivu ajoi muttei kirjoittanut tulosta
    · AIKAKATKAISU = ajo ei valmistunut, eli koetta EI mitattu.

    ⚠️ KOLME TULOSTA, EI KAHTA. 📐 Aikakatkaisu palautti ennen
    7.12.2026 poikkeuksen, joka kaatoi koko sarjan kesken (kahdesti) —
    ja houkutteleva korjaus olisi palauttaa `None`, jonka
    mutaatiosarja lukee «sivu kaatui, mutaatio huomattiin». Silloin
    ymparistohairio naytaisi vartijalta. Sama saanto kuin
    `sanarivitTila`n kolmessa tuloksessa: *ei mitattavissa* ei ole
    *lapimeno*."""
    dom = aja_kerran(kansio, kysely, sivu, budjetti)
    if dom is None:
        # Yksi uusinta: kone voi olla hetken varattu (rinnakkainen ajo).
        if not hiljaa:
            print('   🟡 sivun ajo aikakatkaistiin (240 s) — '
                  'yritetaan kerran uudelleen')
        dom = aja_kerran(kansio, kysely, sivu, budjetti)
        if dom is None:
            return AIKAKATKAISU
    osuma = re.search(r'<pre id="koetulos"[^>]*>(.*?)</pre>', dom, re.S)
    if not osuma:
        return None
    teksti = re.sub(r'<[^>]+>', '', osuma.group(1))
    return (teksti.replace('&amp;', '&').replace('&lt;', '<')
                  .replace('&gt;', '>').replace('&quot;', '"'))


def aikakatkaisu_itsetesti():
    """Kolme tulosta todistettuna, ei luettuna.

    ⚠️ ILMAN TATA `aja_sivu`n kolmijako on pelkka lupaus. 📐 Vanha koodi
    heitti aikakatkaisusta poikkeuksen, ja houkutteleva korjaus olisi
    ollut palauttaa None — jonka mutaatiosarja lukee «huomattiin». Tama
    ajaa kaikki kolme haaraa oikealla funktiolla, Chromea kayttamatta.
    """
    virheet = []
    oikea = globals()['aja_kerran']
    ajot = []
    try:
        def valesivu(_kansio, _kysely, _sivu='index.html', _budjetti=0):
            ajot.append(1)
            return vastaukset.pop(0)

        globals()['aja_kerran'] = valesivu
        hyva = '<pre id="koetulos">Ajettuja vaitteita: 7\n✅ OK</pre>'

        vastaukset = [None, None]
        if aja_sivu('x', hiljaa=True) is not AIKAKATKAISU:
            virheet.append('itsetesti: kaksi aikakatkaisua ei tuottanut '
                           'AIKAKATKAISU-tulosta')
        if len(ajot) != 2:
            virheet.append('itsetesti: uusintaa ei yritetty kertaalleen (%d ajoa)'
                           % len(ajot))

        del ajot[:]
        vastaukset = [None, hyva]
        tulos = aja_sivu('x', hiljaa=True)
        if tulos is AIKAKATKAISU or tulos is None or '✅' not in tulos:
            virheet.append('itsetesti: uusinta ei palauttanut onnistunutta ajoa')

        vastaukset = ['<html>ei tulosta</html>']
        if aja_sivu('x', hiljaa=True) is not None:
            virheet.append('itsetesti: tulokseton sivu ei palauttanut Nonea')
    finally:
        globals()['aja_kerran'] = oikea
    return virheet


def hiekka():
    kansio = tempfile.mkdtemp(prefix='joulukoe-')
    kohde = os.path.join(kansio, 'joulu')
    shutil.copytree(SIVU, kohde)
    return kansio, kohde


def vaitteita(teksti):
    osuma = re.search(r'Ajettuja väitteitä:\s*(\d+)', teksti or '')
    return int(osuma.group(1)) if osuma else 0


# ---------------------------------------------------------------- osa 1

ARKKI_LEVEYS, ARKKI_KORKEUS = 2480, 3508   # A4 300 dpi:lla


def arkkikoe(t):
    """Onko varityskuvan PDF yha tulostuskelpoinen A4?

    ⚠️ TASSA OLI TAVURAJA 50 000, JA SE VANHENI TARKOITUKSELLISESTA
    MUUTOKSESTA. Kun varityskuvista tehtiin 1-bittisia (fe900bd, 4.12.2026),
    neljan luukun PDF kevisi alle rajan — 44–49 kt — ja koe muuttui
    punaiseksi vaikka jokainen tiedosto oli kunnossa: yksi sivu, yksi kuva,
    2480 x 3508 px, kuvavirta 98 % tiedostosta. Ne ovat pienempia vain
    siksi, etta viivapiirroksessa on vahemman mustaa.

    ⛔ Rajan laskeminen olisi ollut vaimennin: seuraava pakkauksen parannus
    olisi vienyt sen uudelleen. Siksi koe kysyy nyt sita mika merkitsee —
    onko arkki A4 300 dpi:lla ja onko kuva siina — eika sita montako tavua
    se sattuu olemaan. Tavuraja jaa vain tyngan tunnistamiseen (tyhja A4
    on 1-bittisena pari kiloa; pienin aito on 44 kt).
    """
    nimi = os.path.basename(t)
    if not os.path.exists(t):
        return [nimi + ' puuttuu']
    d = open(t, 'rb').read()
    virheet = []
    if len(d) < 15000:
        virheet.append('%s on vain %d tavua — tynka' % (nimi, len(d)))
    sivut = len(re.findall(rb'/Type\s*/Page[^s]', d))
    if sivut != 1:
        virheet.append('%s: %d sivua, pitaisi olla 1' % (nimi, sivut))
    if not re.search(rb'/Subtype\s*/Image', d):
        virheet.append('%s: arkissa ei ole kuvaa lainkaan' % nimi)
    lev = re.search(rb'/Width\s+(\d+)', d)
    kor = re.search(rb'/Height\s+(\d+)', d)
    if not lev or not kor:
        virheet.append('%s: kuvan kokoa ei loydy' % nimi)
    elif int(lev.group(1)) != ARKKI_LEVEYS or int(kor.group(1)) != ARKKI_KORKEUS:
        virheet.append('%s: kuva on %s x %s, pitaisi olla %d x %d (A4 300 dpi)'
                       % (nimi, lev.group(1).decode(), kor.group(1).decode(),
                          ARKKI_LEVEYS, ARKKI_KORKEUS))
    return virheet


_PUUTTUU = object()   # «ei ole» ja «en tieda» eivat saa nayttaa samalta


# ---------------------------------------------- P71 · yksi jono

# ⚠️ MIKAAN OSA EI KUTSU `soita`a JONON OHI (Marko 7.12.2026: «tämän tason
# ongelmia ei kyllä pitäisi pystyä syntymään»). P68 ja P70 olivat sama vika
# kahdesti: kertoja, koukku ja tehtavan ohje kaynnistivat kukin oman
# aanensa, ja `NorsuAani.soita()` katkaisee aina edellisen.
#
# Tama on STAATTINEN tarkistus eika selainvaite, ja se on tarkoituksellista:
# vika ei nay ajossa mitenkaan — se nakyy vasta kun kaksi raitaa osuu samaan
# hetkeen oikealla laitteella oikealla verkolla. Siksi sita ei voi jattaa
# kavelyn varaan.
JONO_OMAT = (
    'kertojaKatkaise',     # jono itse pysayttaa
    'soitaOdottavaOhje',   # jonosta vapautunut ohje
    'apuvalineet',         # `apu.soitaOhje` = jonon ohjehaara
    'lapsiSoitto',         # lapsen napautus, kirjanpito nollattu
)
JONO_SUOJAT = ('kertojaVaraus(', 'lapsiSoitto(')


def jono_lue(rivit):
    """Aanen aloitukset ja niiden ymparoiva funktio. Palauttaa listan
    (rivinumero, funktio, suojattu, teksti)."""
    osumat = []
    for i, r in enumerate(rivit):
        if not re.search(r'NorsuAani\.(soita|jono|uudelleen)\s*\(', r):
            continue
        nimi = '?'
        for j in range(i, -1, -1):
            m = re.match(r'function ([A-Za-z0-9_]+)\s*\(', rivit[j])
            if m:
                nimi = m.group(1)
                break
        # ⚠️ KOLMEN RIVIN IKKUNA, EI KOKO FUNKTIO. `lapsiSoitto(function
        # () { ... })` panee suojan eri riville kuin kutsun, mutta koko
        # funktion selaaminen paastaisi lapi minka tahansa ohituksen joka
        # sattuu olemaan saman funktion jaljempana. Ikkuna on kapea siksi,
        # etta se on mitattu: `jono_itsetesti` ajaa molemmat — suojan
        # kahden rivin paassa (lapi) ja ohituksen kymmenen paassa (kiinni).
        ikkuna = rivit[max(0, i - 3):i + 1]
        suoja = any(x in rr for rr in ikkuna for x in JONO_SUOJAT)
        osumat.append((i + 1, nimi, suoja, r.strip()))
    return osumat


def jono_tuomio(osumat, tiedosto):
    """⚠️ Rivilla oleva `kertojaVaraus(` kelpaa yksin, jotta uusi oikea
    kutsupaikka ei vaadi listan muokkaamista — vain aito ohitus hylataan.
    Sama ansa kuin `SALLITUT_AUKI`-listalla: lista johon lisataan
    paastaksesi eteenpain on vakuuttaja eika valvoja."""
    virheet = []
    for rivi, nimi, suoja, teksti in osumat:
        if suoja or nimi in JONO_OMAT or nimi.startswith('koe'):
            continue
        virheet.append('%s:%d jono ohitettu (%s): %s'
                       % (tiedosto, rivi, nimi, teksti[:70]))
    return virheet


def jono_itsetesti():
    """Hylkaako tarkistin ohituksen, ja paastaako se oikean lapi?"""
    tapaukset = [
        (["function soitaPala() {", "  return kertojaVaraus(NorsuAani.jono(n, 300));"],
         0, 'varattu kutsu'),
        (["function lisaaJotain() {", "  NorsuAani.soita('x');"],
         1, 'suojaamaton kutsu'),
        (["function soitaOdottavaOhje() {", "  NorsuAani.soita(o.nimi);"],
         0, 'jonon oma haara'),
        (["function koeP70() {", "  NorsuAani.soita('x');"],
         0, 'koekoodi'),
        (["function lisaaTervehdysNappi() {", "  lapsiSoitto(function () {",
          "    return NorsuAani.soita('tervehdys');"],
         0, 'lapsiSoitto eri rivilla'),
        # ⚠️ IKKUNAN ULKOPUOLELLA OLEVA SUOJA EI SUOJAA. Ilman tata
        # tapausta ikkunan leveys olisi mielivaltainen luku, jota mikaan
        # ei pidattele — ja levea ikkuna paastaisi aidon ohituksen lapi.
        (["function lisaaJotain() {", "  lapsiSoitto(function () { return 1; });"]
         + ["  // valia"] * 8 + ["  NorsuAani.soita('x');"],
         1, 'suoja kymmenen rivin paassa'),
    ]
    virheet = []
    for rivit, odotus, mita in tapaukset:
        saatu = len(jono_tuomio(jono_lue(rivit), 'koe.js'))
        if saatu != odotus:
            virheet.append('jono_itsetesti: %s antoi %d, odotus %d'
                           % (mita, saatu, odotus))
    return virheet


# ------------------------------------------------------- P74 · yksi kysymys
# ⚠️ TAMA ON STAATTINEN SAANTO, KOSKA AJANHETKEA EI VOI MITATA.
# 📐 Mitattu 7.12.2026: mutaatio, joka palauttaa luukun 7 valintarivin
# nakyviin juuri ennen kuittausta, EI nakynyt kavelyssa. Rivi ilmestyy ja
# vuoro paattyy samalla tikilla, ja valmistuva vuoro tiivistaa tehtavan
# pois DOMista — joten se 300 ms:n askel, jolla rivi olisi nakyvissa, ei
# ole olemassa. Selainvaite oli vihrea mutantilla.
# ⚠️ Saanto on siis «rivia ei palauteta nakyviin», ei «rivi ei nay».
# Ensimmainen on luettavissa koodista; toinen ei ole mitattavissa.
def kysymys_lue(lahde):
    """Rivit, joilla luukun 7 valintarivi palautetaan nakyviin.

    Palauttaa `None` jos tehtavaa ei loydy — ⛔ ei tyhjaa listaa: «ei
    osumia» ja «ei mitattavaa» eivat ole sama asia, ja jalkimmainen
    nayttaa vihrealta."""
    alku = lahde.find('TEHTAVAT.paivat = function')
    if alku < 0:
        return None
    loppu = lahde.find('\nTEHTAVAT.', alku + 10)
    palanen = lahde[alku:loppu if loppu > 0 else len(lahde)]
    osumat = []
    for i, r in enumerate(palanen.split('\n')):
        if re.search(r"valinnat\.style\.display\s*=\s*''", r):
            osumat.append((i + 1, r.strip()))
    return osumat


def kysymys_tuomio(osumat):
    if osumat is None:
        return ['P74: TEHTAVAT.paivat ei loytynyt — saantoa ei mitattu']
    return ['P74: luukku 7 palauttaa valintarivin nakyviin (rivi %d: %s) — '
            'sama kysymys kysyttaisiin kahdesti' % (r, t[:60])
            for r, t in osumat]


def kysymys_itsetesti():
    tapaukset = [
        ("TEHTAVAT.paivat = function (p) {\n  valinnat.style.display = 'none';\n}\n"
         "TEHTAVAT.jako = function () {};", 0, 'rivi vain piilotetaan'),
        ("TEHTAVAT.paivat = function (p) {\n  valinnat.style.display = '';\n}\n"
         "TEHTAVAT.jako = function () {};", 1, 'rivi palautetaan nakyviin'),
        # ⚠️ TOISEN TEHTAVAN OMA RIVI EI OLE LUUKUN 7 VIKA: luukussa 6
        # valintarivi PALAA tarkoituksella (P62 kohta 6).
        ("TEHTAVAT.paivat = function (p) {}\n"
         "TEHTAVAT.imurit = function () {\n  valinnat.style.display = '';\n};",
         0, 'luukun 6 oma rivi'),
        ("TEHTAVAT.imurit = function () {};", None, 'tehtavaa ei ole'),
    ]
    virheet = []
    for lahde, odotus, mita in tapaukset:
        osumat = kysymys_lue(lahde)
        if odotus is None:
            if osumat is not None:
                virheet.append('kysymys_itsetesti: %s ei kertonut puuttumisesta'
                               % mita)
            continue
        saatu = len(kysymys_tuomio(osumat))
        if saatu != odotus:
            virheet.append('kysymys_itsetesti: %s antoi %d, odotus %d'
                           % (mita, saatu, odotus))
    return virheet


# ---------------------------------------------------- P72 kohta 5: osioportti
# ⚠️ OSION AANET ALKAVAT OSIOON TULTAESSA, EIVAT SISALLON SYNTYESSA.
#    Tata ei voi mitata selaimessa ilman aania: `NorsuAani.onko` palauttaa
#    hiljaisuuden, ja koko kutsu ohittuu. Siksi vartija on staattinen —
#    sama ratkaisu kuin P71:n jonosaannossa ja P74:n yhden kysymyksen
#    saannossa. ⛔ Ei «onko osioAani olemassa»: se olisi tosi myos silloin
#    kun yksikaan kutsupaikka ei kayta sita.
PORTIT = [
    ("tarinan aani", "osioAani(ruudut.kohde, function () { return soitaPala(jarjestys); })"),
    ("koukun aani", "osioAani('jatko', koukunSoitto)"),
    ("tehtavan ohje", "osioAani('tehtava', function () { return ohjeNyt(nimi); })"),
]


def portti_lue(lahde):
    """None = saantoa ei voi mitata (osioAani-funktiota ei ole lainkaan)."""
    if 'function osioAani(' not in lahde:
        return None
    return [nimi for nimi, kuvio in PORTIT if lahde.count(kuvio) != 1]


def portti_tuomio(puuttuvat):
    if puuttuvat is None:
        return ['osioportin saantoa ei mitattu: `osioAani` puuttuu kokonaan']
    if puuttuvat:
        return ['osion aani ei kulje osioportin kautta: ' + ', '.join(puuttuvat)
                + ' (P72 kohta 5)']
    return []


def portti_itsetesti():
    virheet = []
    pohja = 'function osioAani(nimi, soita) {}\n' + '\n'.join(k for _, k in PORTIT)
    if portti_tuomio(portti_lue(pohja)):
        virheet.append('portti-itsetesti: ehja lahde hylattiin')
    rikki = pohja.replace("osioAani('jatko', koukunSoitto)",
                          'kertojaVaraus(koukunSoitto())')
    if not portti_tuomio(portti_lue(rikki)):
        virheet.append('portti-itsetesti: puuttuva koukun portti ei huomattu')
    if not portti_tuomio(portti_lue('ei mitaan')):
        virheet.append('portti-itsetesti: puuttuva osioAani ei huomattu')
    return virheet


def _data11(kansio=None):
    """Luukun 11 tehtavaolio `tarina.js`:sta (`luvut` + `yhtaSuuri`).

    `kansio` osoittaa hiekkalaatikkoon mutaatioajossa — ilman sita
    saanto lukisi OIKEAA tiedostoa ja olisi aina vihrea."""
    polku = os.path.join(kansio or SIVU, 'tarina.js')
    if not os.path.exists(polku):
        return None
    with open(polku, encoding='utf-8') as f:
        teksti = f.read()
    m = re.search(r'window\.TARINA\s*=\s*', teksti)
    if not m:
        return None
    try:
        data = json.loads(teksti[m.end():teksti.rindex(';')])
    except ValueError:
        return None

    def etsi(x):
        if isinstance(x, dict):
            if 'luvut' in x and 'yhtaSuuri' in x:
                return x
            for v in x.values():
                o = etsi(v)
                if o:
                    return o
        elif isinstance(x, list):
            for v in x:
                o = etsi(v)
                if o:
                    return o
        return None
    return etsi(data)


def robottisanat_nimet(luvut, plus, yhtasuuri, kartta=None):
    """Samat tiedostonimet jotka `tehtavat.js`:n `aaneksi` johtaa.

    `kartta` on datan `robottiAanet`: sana, jonka tiedosto ei noudata
    johtosaantoa (P92.5: «YHTA SUURI KUIN» -> `yhta-suuri`)."""
    kartta = kartta or {}

    def slug(w):
        if kartta.get(w):
            return kartta[w]
        return (w.lower().replace('\u00e4', 'a').replace('\u00f6', 'o')
                .replace(' ', '-'))
    nimet = {slug(w) for w in luvut}
    nimet.add(slug(plus))
    nimet.add(slug(yhtasuuri))
    nimet.add('robotti-ilmoitti')
    return nimet


def aanisarja_tuomio(nimet, levylla, mika, keltaiset=None):
    """Aanisarja on joko kokonaan tai ei lainkaan aanitetty (P93 A.2).

    🔴 PUOLIKAS SARJA ON SE VAARA. Puuttuva aani on hiljaisuus (P36), joten
    jos `tehtava-11-kierros-1` ja `-2` on aanitetty muttei `-3`, kolmas
    kierros alkaa ilman toivetta eika mikaan kerro siita. ⛔ Ja tyhja
    sarja EI ole virhe: se on odotustila siihen asti kunnes Marko aanittaa.

    ⚠️ YKSI SAANTO KAIKILLE SARJOILLE. Luukun 12 ohje ja Poksin apu (P95)
    ovat sama tapaus: jos vain toinen on aanitetty, toinen on hiljaisuutta
    eika mikaan kerro siita. ⛔ Ala kirjoita toista toisintoa tasta.
    """
    nimet = list(nimet)
    on = [n for n in nimet if n in levylla]
    if not on:
        if keltaiset is not None:
            keltaiset.append(len(nimet))
        return []
    if len(on) == len(nimet):
        return []
    return ['%s: aanitetty %d/%d (puuttuu: %s) — puuttuva aani on '
            'hiljaisuus, eli lapsi ei kuule sita eika mikaan kerro siita'
            % (mika, len(on), len(nimet),
               ', '.join(n for n in nimet if n not in on))]


def kierrosaanet_tuomio(kierroksia, levylla, keltaiset=None):
    return aanisarja_tuomio(
        ['tehtava-11-kierros-' + str(i + 1) for i in range(kierroksia)],
        levylla, 'luukun 11 kierrosaanet', keltaiset)


UUNI_AANET = ['tehtava-12-1', 'tehtava-12-savu', 'tehtava-12-apu']

# 🎤 LUUKUN 13 TEHTAVAAANET (P112). ⚠️ Nimet ovat nauhalta, eivat koodista:
#    koodi soittaa `tehtava-13-<aani>`, ja nimi jota ei ole levylla on
#    hiljaisuus — ei virhetta. Siksi lista on taalla eika vain koodissa.
OHJELMOINTI_AANET = ['tehtava-13-1', 'tehtava-13-liukas',
                     'tehtava-13-tormays', 'tehtava-13-kesken',
                     'tehtava-13-apu']

# 🎤 LUUKUN 19 TEHTAVAAANET (P132): ohje ja kaksi kierrosaanta. Aanitetty
#    nauhalle 100 (18.12.2026, kalenterikansion `aanet/tee_jaot19.py`).
#    Ennen sita sarja oli keltainen; puolikas sarja on punainen.
ARVOPIZZA_AANET = ['tehtava-19-1', 'tehtava-19-kierros-1',
                   'tehtava-19-kierros-2']

# 🎤 LUUKUN 21 TEHTAVAAANET (P135): viisi korttia ja Poksin repliikki,
#    nauhalta 102 (19.12.2026, kalenterikansion `aanet/tee_jaot21.py`).
#    ⚠️ OHJE `tehtava-21-1` ON OMA SARJANSA: se puuttuu nauhalta 102
#    (Marko 19.12.: «Se täytyy nauhottaa myöhemmin»). Kortit ja repliikki
#    ovat yksi kokonaisuus — puuttuva kortti olisi hiljainen kortti — mutta
#    puuttuva ohje on vain hiljaisuus ennen ensimmäistä korttia, joka soi
#    silloin heti. Yhtenä sarjana tunnettu puute punertaisi koko kokeen.
LAMPOMITTARI_AANET = ['tehtava-21-k1', 'tehtava-21-k2', 'tehtava-21-k3',
                      'tehtava-21-k4', 'tehtava-21-k5', 'tehtava-21-vaara']
LAMPOMITTARI_OHJE = ['tehtava-21-1']

# 🎤 LUUKUN 22 TEHTAVAAANET (P141): ohje, nelja korttia ja vaaran maaran
#    repliikki, nauhalta 00047 (21.12.2026, kalenterikansion
#    `aanet/tee_jaot22.py`). Kaikki aanitettiin samalla kertaa, joten ne
#    ovat yksi sarja: puuttuva kortti olisi hiljainen kortti.
KULTASYDAN_AANET = ['tehtava-22-1', 'tehtava-22-k1', 'tehtava-22-k2',
                    'tehtava-22-k3', 'tehtava-22-k4', 'tehtava-22-vaara']

# 🎤 LUUKUN 23 TEHTAVAAANET (P146): ohje ja vaaran maaran repliikki,
#    nauhalta 00105 (22.12.2026, kalenterikansion `aanet/tee_jaot23.py`).
KANNUT_AANET = ['tehtava-23-1', 'tehtava-23-vaara1']

# 🎤 LUUKUN 24 TEHTAVAAANET (P146): nauhat 00106 ja 00108 (23.12.2026,
#    `aanet/tee_jaot24.py`). `luukku-24-loppu` on lopetus koukun paikalla.
LUUKKU24_AANET = (['tehtava-24-1', 'tehtava-24-vaara', 'lahja-24-1', 'lahja-24-2',
                   'luukku-24-a', 'luukku-24-b', 'luukku-24-c', 'luukku-24-loppu']
                  + ['kysymys-24-%d' % n for n in range(1, 4)]
                  + ['todiste-24-%d' % n for n in range(1, 7)])


# ⚠️ AVATTU LUUKKU ILMAN KERTOJAN AANTA ON HILJAINEN PUUTE, JA SE LOYTYI
#    VASTA KIERTOTIETA (12.12.2026). Luukulta 13 puuttui `luukku-13-a`,
#    eika mikaan sanonut siita: lapsi nakee tekstin, kuuntelukytkin on
#    piilossa, ja koe oli vihrea. Puute paljastui siita, etta luukku 13
#    EI ollut kuuntelutilan kattavuuslistalla — eli oireesta, jota kukaan
#    ei ollut etsimassa.
# 🟡 eika 🔴: aanitys on Markon ja koordinaattorin tyota, ja tulevat
#    luukut saavat olla ilman. Rajaus on siksi «luukku on jo auki».
def kolmiot_samat(kansio=None):
    """Onko ▶-kolmio sama tehtavat.js:ssa ja jaettu.js:ssa?

    ⚠️ Kaksoiskappale on tahallinen: kalenteri.js on IIFE eika vie
    `kuvakeJatka`a ulos, joten tehtavat.js ei voi kutsua sita (kokeiltu:
    kaatui). Kaksi kopiota ilman vartijaa ajautuu erilleen — tama on se
    vartija, ja se on halpa: pelkka merkkijonovertailu.
    """
    # ⚠️ `kansio` osoittaa hiekkalaatikkoon mutaatioajossa — ilman sita
    #    saanto lukisi OIKEAA tiedostoa ja olisi aina vihrea.
    juuri = kansio or SIVU
    teh = open(os.path.join(juuri, 'tehtavat.js'), encoding='utf-8').read()
    kal = open(os.path.join(juuri, 'jaettu.js'), encoding='utf-8').read()
    m = re.search(r"var KOLMIO_D = '([^']+)'", teh)
    if not m:
        return 'tehtavat.js: KOLMIO_D puuttuu'
    if m.group(1) not in kal:
        return ('kolmion polku eroaa: tehtavat.js «%s» ei loydy '
                'jaettu.js:sta' % m.group(1))
    return ''


def kertoja_aanet_puuttuu(auki, levylla):
    return ['luukku-%02d-a' % p for p in range(1, auki + 1)
            if 'luukku-%02d-a' % p not in levylla]


def kertoja_aanet_itsetesti():
    virheet = []
    kaikki = {'luukku-%02d-a' % p for p in range(1, 25)}
    if kertoja_aanet_puuttuu(13, kaikki):
        virheet.append('kertoja_aanet_itsetesti: tays sarja halyttaa')
    if kertoja_aanet_puuttuu(13, kaikki - {'luukku-13-a'}) != ['luukku-13-a']:
        virheet.append('kertoja_aanet_itsetesti: puuttuva aani ei halyta')
    # ⚠️ Avaamaton luukku ei ole puute: ilman tata rajausta tarkistin
    #    huutaisi joulukuun alusta asti yhdestatoista luukusta, ja sellainen
    #    halytys opettaa ohittamaan halytykset.
    if kertoja_aanet_puuttuu(2, kaikki - {'luukku-13-a'}):
        virheet.append('kertoja_aanet_itsetesti: avaamaton luukku halyttaa')
    return virheet

# ⚠️ TARINA JA TEHTAVA EIVAT SAA SANOA ERI ASIAA (P95). Mekaniikka vaatii
# TASMALLEEN yhdeksan avointa venttiilia, mutta kasikirjoituksessa luki
# 11.12.2026 viela «vahintaan yhdeksan» — ja kysymys «Montako pitaisi viela
# avata?» ohjaa laskemaan viisi, mika on tasan se mita lapsen EI ole
# tarkoitus tehda (savu vie kaksi). Teksti on Markon ja koordinaattorin,
# joten tama on 🟡 odotustila eika virhe: se muistuttaa, ettei tehtava ole
# valmis ennen kuin tarina sanoo saman.
UUNITARINA_VANHAT = ['vähintään yhdeksän',
                     'Montako pitäisi vielä avata']


def uunitarina_osuma(teksti):
    return [k for k in UUNITARINA_VANHAT if k in teksti]


def uunitarina_itsetesti():
    virheet = []
    if uunitarina_osuma('Uuni tarvitsi täsmälleen yhdeksän.'):
        virheet.append('uunitarina_itsetesti: uusi teksti halyttaa')
    for k in UUNITARINA_VANHAT:
        if not uunitarina_osuma('... %s ...' % k):
            virheet.append('uunitarina_itsetesti: vanha teksti (%s) ei halyta' % k)
    return virheet


# ⛔ TILATTU KUVA, JOTA MIKAAN EI KAYTA. Jokaisella rivilla on syy, ja
#    syy on PAATOS — ei «ei ehditty». 📐 11.12.2026: P90 A2:n kolme
#    pizzalaatikkokuvaa olivat kansiossa vuorokauden ilman etta mikaan
#    viittasi niihin, ja luukku 10 oli koko ajan julkinen. Kukaan ei
#    tehnyt mitaan vaarin: tehtava sanoi «jos kuvaa ei ole, nykyinen
#    toteutus jaa varareitiksi», ja varareitti ei kerro itsestaan.
# ⛔ Ala lisaa rivia paastaksesi eteenpain. Uusi orpo on 🔴 juuri siksi,
#    etta se on tavallisesti tilattu kuva jota ei ole kytketty.
KUVAT_KAYTTAMATTA = {
    'jaa-ystava.webp':
        'P42/P43: jakonapin kuva korvattiin kultaisella viivakuvakkeella',
    'luukku-07-paperi.webp':
        'korvattu kahdella palalla (luukku-07-paperi-yla/-ala.webp)',
    'pizza-love-viiri.webp':
        'korvattu nostetulla rajauksella (pizza-love-viiri-nostettu.webp)',
    # P96: luukun 12 tehtava on yksi kuvitettu nakyma, ja venttiililla on
    # kolme omaa kuvaa (kiinni / auki / jaassa). Paatosloki sanoo saman
    # ⛔-merkilla: «Vanhat luukku-12-runko.webp ja luukku-12-vipu.webp
    # eivat ole enaa kaytossa luukussa 12.»
    'luukku-12-runko.webp': 'P96: korvattu venttiilin kolmella omalla kuvalla',
    'luukku-12-vipu.webp': 'P96: korvattu venttiilin kolmella omalla kuvalla',
}


def orpokuvat(kuvat=None, teksti=None):
    """Kuvat joihin mikaan lahde ei viittaa, ja vanhentuneet merkinnat.

    ⚠️ LAHTEEKSI KELPAA VAIN GENEROITU `tarina.js`, EI `tehtavat.json`.
    Paivakuvien nimet rakennetaan koodissa (`'luukku-%02d.webp' % paiva`),
    joten lahdedatassa niita ei ole merkkijonoina. 📐 Mitattu: ilman
    `tarina.js`:aa tama antoi 43 vaaraa halytysta 87 kuvasta.

    ⚠️ VANHENTUNUT MERKINTA ON VAIMENNETTU HALYTYS (sama ansa kuin
    norsu-siten `SALLITUT_AUKI`-lista): jos listalla oleva kuva otetaan
    kayttoon, rivi jaa vaientamaan juuri sen kuvan tulevan irtoamisen.
    """
    if kuvat is None:
        kansio = os.path.join(JUURI, 'julkinen', 'joulu', 'kuvat')
        kuvat = sorted(f for f in os.listdir(kansio)
                       if os.path.isfile(os.path.join(kansio, f)))
    if teksti is None:
        osat = []
        juuri = os.path.join(JUURI, 'julkinen', 'joulu')
        for nimi in sorted(os.listdir(juuri)):
            if nimi.rsplit('.', 1)[-1] in ('js', 'css', 'html', 'webmanifest'):
                osat.append(open(os.path.join(juuri, nimi),
                                 encoding='utf-8', errors='ignore').read())
        teksti = '\n'.join(osat)
    orvot = [k for k in kuvat if k not in teksti
             and k not in KUVAT_KAYTTAMATTA]
    vanhat = [k for k in KUVAT_KAYTTAMATTA if k in kuvat and k in teksti]
    return orvot, vanhat


def orpokuvat_itsetesti():
    virheet = []
    lista = ['a.webp', 'b.webp', 'jaa-ystava.webp']
    orvot, vanhat = orpokuvat(lista, "src='kuvat/a.webp'")
    if orvot != ['b.webp']:
        virheet.append('orpokuvat_itsetesti: kayttamaton kuva ei loydy (%s)'
                       % orvot)
    if vanhat:
        virheet.append('orpokuvat_itsetesti: tunnettu rivi halyttaa turhaan')
    orvot, vanhat = orpokuvat(lista, "src='kuvat/a.webp' src='kuvat/b.webp'")
    if orvot:
        virheet.append('orpokuvat_itsetesti: kaytossa oleva kuva halyttaa')
    orvot, vanhat = orpokuvat(lista, "kuvat/a.webp kuvat/b.webp jaa-ystava.webp")
    if vanhat != ['jaa-ystava.webp']:
        virheet.append('orpokuvat_itsetesti: vanhentunut merkinta ei halyta')
    return virheet


def orpokuvat_tuomio():
    """🔴 tilattu kuva ilman kayttoa · 🔴 vanhentunut merkinta."""
    virheet = orpokuvat_itsetesti()
    orvot, vanhat = orpokuvat()
    if orvot:
        virheet.append('tilattu kuva ei ole kaytossa (%d) — kytke se tai '
                       'kirjaa syy KUVAT_KAYTTAMATTA-listaan:\n   %s'
                       % (len(orvot), '\n   '.join(orvot)))
    if vanhat:
        virheet.append('KUVAT_KAYTTAMATTA on vanhentunut (%d): kuva on nyt '
                       'kaytossa, poista rivi:\n   %s'
                       % (len(vanhat), '\n   '.join(vanhat)))
    return virheet


def uunitarina_tuomio():
    """Luukun 12 teksti vs. mekaniikka. Palauttaa virheet, tulostaa 🟡."""
    virheet = uunitarina_itsetesti()
    kk = os.path.join(JUURI, 'sisalto', 'tarina', 'kasikirjoitus.md')
    if not os.path.isfile(kk):
        return virheet + ['kasikirjoitus.md puuttuu — luukun 12 tekstia ei '
                          'voi verrata mekaniikkaan (EI MITATTAVISSA)']
    teksti = open(kk, encoding='utf-8').read()
    alku = teksti.find('## 12. joulukuuta')
    loppu = teksti.find('## 13. joulukuuta', alku + 1)
    if alku < 0 or loppu < 0:
        return virheet + ['kasikirjoitus.md: luukun 12 lukua ei loydy — '
                          'EI MITATTAVISSA, ei lapimeno']
    osumat = uunitarina_osuma(teksti[alku:loppu])
    if osumat:
        print('   🟡 P95: luukun 12 teksti sanoo yha «%s», vaikka uuni '
              'vaatii TASMALLEEN yhdeksan — Marko kirjoittaa tekstin, '
              'koordinaattori vie sen kasikirjoitukseen'
              % '» ja «'.join(osumat))
    return virheet


def kierrosaanet_itsetesti():
    virheet = []
    if kierrosaanet_tuomio(3, set()):
        virheet.append('kierrosaanet_itsetesti: tyhja sarja halyttaa')
    if kierrosaanet_tuomio(3, {'tehtava-11-kierros-1', 'tehtava-11-kierros-2',
                               'tehtava-11-kierros-3'}):
        virheet.append('kierrosaanet_itsetesti: tays sarja halyttaa')
    if not kierrosaanet_tuomio(3, {'tehtava-11-kierros-1'}):
        virheet.append('kierrosaanet_itsetesti: puolikas sarja ei halyta')
    _k = []
    kierrosaanet_tuomio(3, set(), _k)
    if not _k:
        virheet.append('kierrosaanet_itsetesti: tyhja sarja ei kerro '
                       'odotustilasta')
    # Sama saanto luukun 12 kahdelle aanelle (P95 kohta 7).
    if aanisarja_tuomio(UUNI_AANET, set(UUNI_AANET), 'uuni'):
        virheet.append('kierrosaanet_itsetesti: tays uunisarja halyttaa')
    if not aanisarja_tuomio(UUNI_AANET, {UUNI_AANET[0]}, 'uuni'):
        virheet.append('kierrosaanet_itsetesti: puolikas uunisarja ei halyta')
    return virheet


def robottisanat_tuomio(nimet, levylla):
    """Puuttuva sana on HILJAISUUS (P36), ei virhe — siksi tama tarkistin.

    ⚠️ MITA TAMA EI KATA: `aaneksi`-saanto on kahdessa paikassa (JS ja
    tassa), ja jos JS:n saanto muuttuu, tama tarkistin vertaa yha vanhalla
    saannolla johdettuja nimia. Se huomaa siis DATAN ja TIEDOSTOJEN
    eriytymisen (uusi lukusana, uudelleennimetty aani) muttei JS:n oman
    saannon muutosta. ⛔ Ala kirjoita tahan etta se kattaa molemmat."""
    virheet = []
    puuttuu = sorted(nimet - levylla)
    if puuttuu:
        virheet.append('luukun 11 robottisanoilta puuttuu aani: %s'
                       % ', '.join(puuttuu))
    yli = sorted(levylla - nimet)
    if yli:
        virheet.append('aanet/robotti/ sisaltaa sanoja joita mikaan ei '
                       'soita: %s' % ', '.join(yli))
    return virheet


def robottisanat_itsetesti():
    n = robottisanat_nimet(['YKSI', 'NELJ\u00c4'], 'PLUS', 'YHT\u00c4 SUURI')
    virheet = []
    if n != {'yksi', 'nelja', 'plus', 'yhta-suuri', 'robotti-ilmoitti'}:
        virheet.append('robottisanat_itsetesti: nimien johto rikki (%s)' % n)
    k = robottisanat_nimet(['YKSI'], 'PLUS', 'YHT\u00c4 SUURI KUIN',
                           {'YHT\u00c4 SUURI KUIN': 'yhta-suuri'})
    if 'yhta-suuri' not in k or 'yhta-suuri-kuin' in k:
        virheet.append('robottisanat_itsetesti: `robottiAanet` ei ohita '
                       'johtosaantoa (%s)' % k)
    if not robottisanat_tuomio({'yksi'}, set()):
        virheet.append('robottisanat_itsetesti: puuttuva aani ei halyta')
    if not robottisanat_tuomio(set(), {'yksi'}):
        virheet.append('robottisanat_itsetesti: ylimaarainen aani ei halyta')
    if robottisanat_tuomio({'yksi'}, {'yksi'}):
        virheet.append('robottisanat_itsetesti: halyttaa oikeasta tilasta')
    return virheet



def varitysleimat_tuomio(leimat, tiedostot):
    """P123: vastaako `TARINA.varitysleimat` levyn varityskuvia?

    `leimat` = tarina.js:n kentta (None = puuttuu), `tiedostot` = {nimi: sha256[:8]}.
    Vanhentunut leima ei kaada mitaan — kuva vain nakyy vanhana ~10 min
    pushin jalkeen. Siksi se on tarkistettava eika luotettava."""
    if leimat is None:
        return ['varityskuvien leimat puuttuvat tarina.js:sta — aja tyokalut/tarina.py (P123)']
    virheet = []
    for nimi in sorted(tiedostot):
        if leimat.get(nimi) != tiedostot[nimi]:
            virheet.append('varityskuvan leima vanhentunut: %s (tarina.js %s, tiedosto %s) '
                           '— aja tyokalut/tarina.py (P123)'
                           % (nimi, leimat.get(nimi), tiedostot[nimi]))
    for nimi in sorted(set(leimat) - set(tiedostot)):
        virheet.append('varityskuvan leima tiedostolle jota ei ole: %s (P123)' % nimi)
    return virheet


def varitysleimat_itsetesti():
    """Osaako tuomio pettaa? Puhdas funktio, joten sen voi ajaa keksityilla arvoilla."""
    t = {'iso-15.webp': 'aaaa1111', 'esikatselu-15.webp': 'bbbb2222'}
    tapaukset = [
        ('sama', dict(t), 0),
        ('vaihdettu kuva', dict(t, **{'iso-15.webp': 'cccc3333'}), 1),
        ('puuttuva leima', {'iso-15.webp': 'aaaa1111'}, 1),
        ('ylimaarainen leima', dict(t, **{'iso-99.webp': 'dddd4444'}), 1),
        ('kentta puuttuu', None, 1),
    ]
    virheet = []
    for nimi, leimat, odotus in tapaukset:
        saatu = len(varitysleimat_tuomio(leimat, t))
        if saatu != odotus:
            virheet.append('varitysleimat_itsetesti: «%s» antoi %d loydosta, odotus %d'
                           % (nimi, saatu, odotus))
    return virheet


def varitysleimat_levylta(kansio=None):
    """(tarina.js:n leimat tai None, {nimi: sha256[:8]} levylta)."""
    import hashlib
    juuri = kansio or SIVU
    leimat = None
    polku = os.path.join(juuri, 'tarina.js')
    if os.path.exists(polku):
        with open(polku, encoding='utf-8') as f:
            teksti = f.read()
        m = re.search(r'window\.TARINA\s*=\s*', teksti)
        if m:
            try:
                leimat = json.loads(teksti[m.end():teksti.rindex(';')]).get('varitysleimat')
            except ValueError:
                leimat = None
    tiedostot = {}
    vk = os.path.join(juuri, 'varityskuvat')
    for nimi in (sorted(os.listdir(vk)) if os.path.isdir(vk) else []):
        if re.match(r'^(esikatselu|iso|luukku)-\d\d\.(webp|pdf)$', nimi):
            with open(os.path.join(vk, nimi), 'rb') as f:
                tiedostot[nimi] = hashlib.sha256(f.read()).hexdigest()[:8]
    return leimat, tiedostot

def osa1():
    virheet = []
    aja = [sys.executable, os.path.join(TANNE, 'tarina.py'), '--vain-tarkista']
    tulos = subprocess.run(aja, capture_output=True, text=True)
    if tulos.returncode != 0:
        virheet.append('kasikirjoitus ei lapaise tarkistusta:\n' + tulos.stdout.strip())
    # ⚠️ VASTAAKO `tarina.js` KASIKIRJOITUSTA? Tiedostoa muokataan kasin,
    # ja 1.12.2026 kolme Markon korjausta oli jaanyt VAIN siihen: kuka
    # tahansa, joka ajaa generaattorin, olisi kumonnut ne — ja generaattori
    # olisi kertonut onnistuneensa. Kumottu ei nay missaan.
    # ⚠️ VERTAILU EI SAA KOSKEA KUVIIN (Marko 20.12.2026: «Korjaa se»).
    # Ennen tätä jokainen koeajo pakkasi uudelleen kuvat, joiden lähde-PNG
    # oli uudempi kuin webp, ja ne näkyivät gitissä muuttuneina, vaikka kuva
    # oli sama. Kuvakansion koko ja aika ennen ja jälkeen.
    def _kuvatila():
        kk = os.path.join(SIVU, 'kuvat')
        t = {}
        for n in os.listdir(kk):
            st = os.stat(os.path.join(kk, n))
            t[n] = (st.st_size, st.st_mtime_ns)
        return t
    _ennen = _kuvatila()
    vert = subprocess.run([sys.executable, os.path.join(TANNE, 'tarina.py'),
                           '--vertaa'], capture_output=True, text=True)
    _jalkeen = _kuvatila()
    _muuttui = sorted(n for n in set(_ennen) | set(_jalkeen) if _ennen.get(n) != _jalkeen.get(n))
    if _muuttui:
        virheet.append('tarina.py --vertaa kirjoitti kuvia, vaikka vertailu ei saa koskea '
                       'niihin (Marko 20.12.2026): ' + ', '.join(_muuttui))
    for _r in vert.stdout.splitlines():
        if _r.startswith('🟡'):
            print('   ' + _r)
    # ⚠️ PALUUARVO 1 TARKOITTI KAHTA ERI ASIAA (korjattu 4.12.2026).
    # `tarina.py --vertaa` palauttaa 1 myos puuttuvista kuvista, joten
    # yhdeksan P47-kuvan puute raportoitiin vaarana syyna: «tarina.js ja
    # kasikirjoitus ovat eri mielta», vaikka vertailu sanoi itse OK.
    # Lue siis TUOMIO, ei paluuarvoa — ja erota kuvapuute omaksi vikanaan,
    # muuten kapeampi luku vaientaisi sen kokonaan.
    rivit = vert.stdout.strip().splitlines()
    tuomiot = [i for i, r in enumerate(rivit) if r.startswith('Vertailu:')]
    kuvapuutteet = [r.lstrip('🔴 ') for r in rivit if r.startswith('🔴')]
    if not tuomiot:
        virheet.append('tarina.py --vertaa ei antanut Vertailu-tuomiota '
                       '(ajo kaatui?):\n' + '\n'.join(rivit[-8:]))
    elif '🔴' in rivit[tuomiot[0]]:
        virheet.append('tarina.js ja kasikirjoitus ovat eri mielta:\n'
                       + '\n'.join(rivit[tuomiot[0]:tuomiot[0] + 13]))
    virheet.extend(varitysleimat_itsetesti())
    _vl, _vt = varitysleimat_levylta()
    if not _vt:
        virheet.append('varityskuvia ei loytynyt — leimoja EI MITATTAVISSA, ei lapimeno')
    virheet.extend(varitysleimat_tuomio(_vl, _vt))
    virheet.extend(jono_itsetesti())
    for _t in ('kalenteri.js', 'tehtavat.js'):
        _polku2 = os.path.join(SIVU, _t)
        if os.path.exists(_polku2):
            with open(_polku2, encoding='utf-8') as _f2:
                _rivit2 = _f2.read().split('\n')
            virheet.extend(jono_tuomio(jono_lue(_rivit2), _t))
    virheet.extend(kysymys_itsetesti())
    with open(os.path.join(SIVU, 'tehtavat.js'), encoding='utf-8') as _f4:
        virheet.extend(kysymys_tuomio(kysymys_lue(_f4.read())))
    virheet.extend(portti_itsetesti())
    virheet.extend(aikakatkaisu_itsetesti())
    with open(os.path.join(SIVU, 'kalenteri.js'), encoding='utf-8') as _f6:
        virheet.extend(portti_tuomio(portti_lue(_f6.read())))
    virheet.extend(robottisanat_itsetesti())
    _rob = os.path.join(SIVU, 'aanet', 'robotti')
    _t11 = _data11()
    if _t11 and os.path.isdir(_rob):
        virheet.extend(robottisanat_tuomio(
            robottisanat_nimet(_t11['luvut'], _t11['plus'], _t11['yhtaSuuri'],
                               _t11.get('robottiAanet')),
            {f[:-4] for f in os.listdir(_rob) if f.endswith('.m4a')}))
    elif not _t11:
        virheet.append('luukun 11 robottisanoja ei loytynyt tarina.js:sta — '
                       'EI MITATTAVISSA, ei lapimeno')
    virheet.extend(kierrosaanet_itsetesti())
    _aanet = os.path.join(SIVU, 'aanet')
    if _t11 and os.path.isdir(_aanet):
        _odottaa = []
        virheet.extend(kierrosaanet_tuomio(
            len(_t11.get('kierrokset') or []),
            {f[:-4] for f in os.listdir(_aanet) if f.endswith('.m4a')},
            _odottaa))
        if _odottaa:
            print('   🟡 P93 A.2: luukun 11 kierrosaanet (%d kpl) odottavat '
                  'aanitysta — kierros alkaa toistaiseksi ilman toivetta'
                  % _odottaa[0])
    _kolmio = kolmiot_samat()
    if _kolmio:
        virheet.append(_kolmio)
    virheet.extend(kertoja_aanet_itsetesti())
    if os.path.isdir(_aanet):
        _levylla = {f[:-4] for f in os.listdir(_aanet) if f.endswith('.m4a')}
        _tanaan = datetime.date.today()
        _auki = min(_tanaan.day, 24) if _tanaan.month == 12 else 24
        _ilman = kertoja_aanet_puuttuu(_auki, _levylla)
        if _ilman:
            print('   🟡 kertojan aani puuttuu jo avatulta luukulta (%s) — '
                  'lapsi nakee tekstin, eika kuuntelukytkinta ole'
                  % ', '.join(_ilman))
        _odottaa13 = []
        virheet.extend(aanisarja_tuomio(OHJELMOINTI_AANET, _levylla,
                                        'luukun 13 tehtavaaanet',
                                        _odottaa13))
        if _odottaa13:
            print('   🟡 P112: luukun 13 tehtavaaanet (%d kpl) odottavat '
                  'aanitysta' % _odottaa13[0])
        _odottaa12 = []
        virheet.extend(aanisarja_tuomio(UUNI_AANET, _levylla,
                                        'luukun 12 ohje ja Poksin apu',
                                        _odottaa12))
        if _odottaa12:
            print('   🟡 P95 kohta 7: luukun 12 aanet (%d kpl: %s) odottavat '
                  'aanitysta' % (_odottaa12[0], ', '.join(UUNI_AANET)))
        _odottaa19 = []
        virheet.extend(aanisarja_tuomio(ARVOPIZZA_AANET, _levylla,
                                        'luukun 19 ohje ja kierrosaanet',
                                        _odottaa19))
        if _odottaa19:
            print('   🟡 P132: luukun 19 aanet (%d kpl: %s) odottavat '
                  'aanitysta — tehtava toimii ilman niita'
                  % (_odottaa19[0], ', '.join(ARVOPIZZA_AANET)))
        _odottaa21 = []
        virheet.extend(aanisarja_tuomio(LAMPOMITTARI_AANET, _levylla,
                                        'luukun 21 kortit ja Poksin repliikki',
                                        _odottaa21))
        if _odottaa21:
            print('   🟡 P135: luukun 21 kortit (%d kpl) odottavat aanitysta'
                  % _odottaa21[0])
        _odottaa21o = []
        virheet.extend(aanisarja_tuomio(LAMPOMITTARI_OHJE, _levylla,
                                        'luukun 21 ohje', _odottaa21o))
        if _odottaa21o:
            print('   🟡 P135: luukun 21 ohje (tehtava-21-1) odottaa '
                  'aanitysta — ensimmainen kortti soi heti')
        _odottaa22 = []
        virheet.extend(aanisarja_tuomio(KULTASYDAN_AANET, _levylla,
                                        'luukun 22 ohje, kortit ja repliikki',
                                        _odottaa22))
        if _odottaa22:
            print('   🟡 P141: luukun 22 aanet (%d kpl) odottavat aanitysta'
                  % _odottaa22[0])
        virheet.extend(aanisarja_tuomio(KANNUT_AANET, _levylla,
                                        'luukun 23 ohje ja repliikki'))
        virheet.extend(aanisarja_tuomio(LUUKKU24_AANET, _levylla,
                                        'luukun 24 aanet'))
    virheet.extend(uunitarina_tuomio())
    virheet.extend(orpokuvat_tuomio())
    virheet.extend(kuvajono_itsetesti())
    virheet.extend(galleria_itsetesti())
    virheet.extend(kuvajono_tuomio(kuvapuutteet))
    # ⚠️ TARKISTIN JOTA EI AJETA EI OLE TARKISTIN. `kuvan_tila`n itsetesti
    # on `tarina.py`:n sisalla, ja ilman tata rivia se olisi komento jota
    # kukaan ei muista antaa — juuri se kerros, jossa taman projektin
    # viat elavat pisimpaan.
    oma = subprocess.run([sys.executable, os.path.join(TANNE, 'tarina.py'),
                          '--itsetesti'], capture_output=True, text=True)
    if oma.returncode != 0:
        virheet.append('tarina.py --itsetesti punainen:\n' + oma.stdout.strip())
    # ⚠️ Kilpaileeko JS selaimen kanssa samasta sormen eleesta? Vika nakyi
    # 1.12.2026 yhdella laitteella neljasta, eli sita EI voi testata
    # laitteella — vaite on tehtava koodista joka ajolla.
    for lippu in ('--itsetesti', None):
        aja2 = [sys.executable, os.path.join(TANNE, 'kosketuskoe.py')]
        if lippu:
            aja2.append(lippu)
        k = subprocess.run(aja2, capture_output=True, text=True)
        if k.returncode != 0:
            virheet.append('kosketuskoe%s punainen:\n%s'
                           % (' ' + lippu if lippu else '', k.stdout.strip()))
    # ⚠️ Lyhdyn rikkoutuminen on hiljaista: puuttuva kuva ei kaada mitaan,
    # ja vaara prosenttiluku vie kiven kuvan ulkopuolelle. Vaitteet ovat
    # `lyhtykoe.py`:ssa, ja ne ovat tarkistin vain jos niita ajetaan.
    for lippu in ('--itsetesti', None):
        aja3 = [sys.executable, os.path.join(TANNE, 'lyhtykoe.py')]
        if lippu:
            aja3.append(lippu)
        l = subprocess.run(aja3, capture_output=True, text=True)
        if l.returncode != 0:
            virheet.append('lyhtykoe%s punainen:\n%s'
                           % (' ' + lippu if lippu else '', l.stdout.strip()))
    # ⚠️ Komponenttilista vanhenee aanettomasti: se on generoitu, joten
    # jokainen tyylimuutos jattaa sen jalkeen ellei sita aja. Lista joka
    # on jaljessa koodista on pahempi kuin ei listaa — sita luetaan.
    kl = subprocess.run([sys.executable, os.path.join(TANNE, 'komponentit.py'),
                         '--tarkista'], capture_output=True, text=True)
    if kl.returncode != 0:
        virheet.append(kl.stdout.strip())
    # ⚠️ Kuvakesaanto (P42) on juuri sellainen, joka unohtuu hiljaa: emoji
    # tai ✕ on yhden merkin korjaus kiireessa, eika mikaan kaadu.
    for lippu in ('--itsetesti', None):
        aja4 = [sys.executable, os.path.join(TANNE, 'kuvakekoe.py')]
        if lippu:
            aja4.append(lippu)
        kv = subprocess.run(aja4, capture_output=True, text=True)
        if kv.returncode != 0:
            virheet.append('kuvakekoe%s punainen:\n%s'
                           % (' ' + lippu if lippu else '', kv.stdout.strip()))
    # ⚠️ VARITYSKUVAT (P46): luukun lopussa on linkki `luukku-NN.pdf`:aan
    # ja varityskuvasivu nayttaa `esikatselu-NN.webp`:n. Kumpikaan ei
    # kaada mitaan jos tiedosto puuttuu — lapsi saa 404:n ja sivulle jaa
    # rikkinainen kuva. Vika on siis taysin hiljainen ilman tata.
    vk = os.path.join(JUURI, 'julkinen', 'joulu', 'varityskuvat')
    puuttuu = []
    for i in range(1, 25):
        n = '%02d' % i
        for nimi, raja in (('esikatselu-%s.webp' % n, 3000),
                           ('iso-%s.webp' % n, 20000)):
            t = os.path.join(vk, nimi)
            if not os.path.exists(t):
                puuttuu.append(nimi + ' puuttuu')
            elif os.path.getsize(t) < raja:
                puuttuu.append('%s on vain %d tavua' % (nimi, os.path.getsize(t)))
        puuttuu += arkkikoe(os.path.join(vk, 'luukku-%s.pdf' % n))
    if puuttuu:
        virheet.append('varityskuvat (P46): ' + ', '.join(puuttuu[:6])
                       + (' (+%d muuta)' % (len(puuttuu) - 6) if len(puuttuu) > 6 else ''))

    # ⚠️ P55 · LUUKUN TUNNISTE VARITYSKUVASIVULLA. Tama on LAHDEKOE eika
    # selainmittaus, ja se on tietoinen valinta: `aja_sivu` lataa aina
    # `index.html`, eika varityskuvasivulla ole omaa itsetestia. Luukun
    # sisalla oleva varityskuvalaatikko mitataan osassa 2; tama sivu on
    # vanhemman sivu, ja staattinen koe on sille oikea taso. ⛔ Ala lue
    # tata todisteeksi siita etta sivu nayttaa oikein.
    vks = os.path.join(SIVU, 'varityskuvat.html')
    if os.path.exists(vks):
        t = open(vks, encoding='utf-8').read()
        if "'. joulukuuta'" in t:
            virheet.append('varityskuvasivu (P55): luukkulistassa on yha '
                            'paivamaara «N. joulukuuta» tunnisteena')
        if "'Luukku ' + l.paiva" not in t:
            virheet.append('varityskuvasivu (P55): luukkulista ei rakenna '
                            'tunnistetta «Luukku N»')
        # ⚠️ VAIN `.vk__nro`-SAANTO, EI KOKO TIEDOSTO. Ensimmainen versio
        # etsi hexia `#a2947c` mista tahansa, ja se halytti sivun kolmesta
        # muusta vaimeasta tekstista (paluulinkki, pdf-huomio, tulossa-rivi)
        # jotka ovat oikein. Vaara halytys opettaa ohittamaan halytykset.
        saanto = re.search(r'\.vk__nro\{([^}]*)\}', t)
        if not saanto:
            virheet.append('varityskuvasivu (P55): `.vk__nro`-saantoa ei loydy')
        elif 'color:#f6c862' not in saanto.group(1).replace(' ', ''):
            virheet.append('varityskuvasivu (P55): tunniste ei ole kultainen: '
                            + saanto.group(1).strip())

    # ⚠️ P57 · YKSIKAAN TEHTAVA EI SAA PAATTYA AJASTIMEEN. Selainvaite
    # nakee, etta «Jatka» on olemassa juuri sina hetkena; se EI nae
    # ajastinta, joka laukeaa sekunnin myohemmin ja vie lopputuloksen
    # silti. Siksi tama on lahdekoe.
    # 📐 9.12.2026 (Marko: «Laita se kaikkiin, niin se on helppo lapsen
    # oppia») tama laajeni kahdesta funktiosta koko tiedostoon. Tassa luki
    # «⛔ Ala laajenna tata koko tiedostoon: 16 muuta `setTimeout(valmis…)`ia
    # ovat oikein» — ja juuri ne 16 olivat se vika, jonka Marko loysi
    # puhelimella luukusta 9. Kielto oli kirjattu, perustelu ei kestanyt.
    th = os.path.join(SIVU, 'tehtavat.js')
    if os.path.exists(th):
        # ⚠️ KOMMENTIT POIS ENSIN. Ensimmainen versio taman kokeen
        # ankkurista osui OMAAN SELITYKSEENI («Tassa luki
        # `setTimeout(valmis, 2200)`»), ja koe oli punainen juuri siita
        # koodista jonka se hyvaksyy. Sama ansa on kirjattu CLAUDE.md:hen
        # kolmesti. Riisuja sailyttaa rivinumerot (valilyonnit tilalle),
        # jotta sulkutase lasketaan samasta tekstista.
        lahde = re.sub(r'/\*.*?\*/',
                       lambda m: re.sub(r'[^\n]', ' ', m.group(0)),
                       open(th, encoding='utf-8').read(), flags=re.S)
        lahde = re.sub(r'(?m)//.*$', '', lahde)
        for nimi, alkuhaku in (('lukko · holvin avautuminen', 'function avaa() {'),
                               ('avaa · sakin avautuminen', 'function avaaOsa(')):
            i = lahde.find(alkuhaku)
            if i < 0:
                virheet.append('lisatehtavat (P57): %s — funktiota ei loydy '
                               '(%s)' % (nimi, alkuhaku))
                continue
            # Runko sulkeiden tasapainolla, ei rivimaaralla: rivit siirtyvat.
            j = lahde.find('{', i)
            syvyys, loppu = 0, None
            for k in range(j, len(lahde)):
                if lahde[k] == '{':
                    syvyys += 1
                elif lahde[k] == '}':
                    syvyys -= 1
                    if syvyys == 0:
                        loppu = k
                        break
            runko = lahde[j:loppu] if loppu else ''
            if not runko:
                virheet.append('lisatehtavat (P57): %s — rungon loppua ei loydy' % nimi)
                continue
            if 'lopeta(' not in runko:
                virheet.append('lisatehtavat (P57): %s ei kutsu `lopeta()`:a — '
                               'lopputulos ei jaa lapsen tahtiin' % nimi)
        # ⚠️ JA SAMA KOKO TIEDOSTOSTA: yksikaan `setTimeout` ei saa paattaa
        # vuoroa. Ankkuri katsoo kutsun jalkeiset 160 merkkia, koska
        # `setTimeout(function () { valmis(...) }, 1200)` on sama vika kuin
        # `setTimeout(valmis, 1200)` — ja juuri se kirjoitusasu piiloutui
        # ensimmaiselta hakemiselta 9.12.2026.
        for m in re.finditer(r'setTimeout\(', lahde):
            pala = lahde[m.end():m.end() + 160]
            if re.search(r'\bvalmis\b', pala):
                rivi = lahde[:m.start()].count('\n') + 1
                virheet.append('P57: tehtavat.js rivi %d paattaa vuoron '
                               'ajastimella (`%s…`) — lopputulos katoaa ennen '
                               'kuin lapsi ehtii katsoa'
                               % (rivi, pala.split('\n')[0].strip()[:40]))

    # ⚠️ KAANNOKSEN LAHDE EI SAA VANHENTUA HILJAA (C25:n sopimus).
    # `tehtavat-en.json` on kaantavan Clauden tyopoyta: `fi` on lahdeteksti
    # ja `en` taytetaan. Kun suomen tekstia muutetaan, lahde jaa vanhaksi
    # eika mikaan kerro siita — ja kaantaja kaantaa tekstin jota ei enaa
    # ole. 📐 Loytyi P62:ssa: yksi vanhentunut rivi, ja se oli oma.
    # ⛔ EI tarkista `en`-kentan sisaltoa: kaannos on kaantajan tyota.
    try:
        import json as _json
        _polut = [os.path.join(TANNE, '..', 'sisalto', 'tarina', n)
                  for n in ('tehtavat-en.json', 'tehtavat.json')]
        with open(_polut[0], encoding='utf-8') as _t:
            _en = _json.load(_t)['tekstit']
        with open(_polut[1], encoding='utf-8') as _t:
            _fi = _json.load(_t)
    except Exception as _virhe:                       # noqa: BLE001
        virheet.append('kaannoksen lahde: tiedostoa ei voi lukea (%s)' % _virhe)
    else:
        def _hae(o, polku):
            for osa in polku.split('.'):
                if isinstance(o, list):
                    try:
                        o = o[int(osa)]
                    except (ValueError, IndexError):
                        return _PUUTTUU
                elif isinstance(o, dict):
                    if osa not in o:
                        return _PUUTTUU
                    o = o[osa]
                else:
                    return _PUUTTUU
            return o
        for _polku, _arvo in _en.items():
            _nyt = _hae(_fi, _polku)
            if _nyt is _PUUTTUU:
                virheet.append('kaannoksen lahde: %s ei ole enaa '
                               'tehtavat.json:issa' % _polku)
            elif _nyt != _arvo.get('fi'):
                virheet.append('kaannoksen lahde vanhentunut: %s\n'
                               '      tehtavat-en.json: %r\n'
                               '      tehtavat.json:    %r'
                               % (_polku, _arvo.get('fi'), _nyt))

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
    # 📐 BUDJETTI MITATTU, EI ARVATTU (10.12.2026): luukun 11 toivevaaka sai
    # kolme kierrosta (P91), ja jokaisen lopussa pizza paistuu 2,2 s. Oletus
    # 120 s riitti 8012 vaitteeseen muttei enaa — ja ylittyessaan se ei nayta
    # punaiselta vaan TYHJALTA: Chrome dumppaa DOMin kesken, `#koetulos` ei
    # ole viela syntynyt, ja tulos on «itsetesti ei ajautunut lainkaan».
    # ⚠️ Mitattu kummallakin: 120 s = ei tulosta, 220 s = 11385 vaitetta ja
    # vihrea. 260 s on sama luku varalla. ⛔ Ala laske tata takaisin
    # nostamatta samalla kavelyn omaa nopeutta.
    teksti = aja_sivu(SIVU, budjetti=260000)
    if teksti is AIKAKATKAISU:
        virheet.append('sivun ajo ei valmistunut kahdesti 240 s:ssa — '
                       'koetta EI mitattu (ei lapimeno)')
        print('Osa 2 · sivu: 🔴 ajo aikakatkaistiin')
        return virheet, None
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
    # ⚠️ SAMA KAVELY RUUTUTILASSA (P60). Ruututila on esikatselu, mutta
    # ilman tata se olisi esikatselu ILMAN VARTIJAA — ja ensimmainen ajo
    # loysi heti kaksi omaa vikaani: jarjestysvaite luki vain yhta
    # sailiota (24 vaaraa halytysta) ja `.arkki--ruudut .pohja` voitti
    # samantarkkuuksisen komponenttisaannon, jolloin luukun 21 reen
    # pizzat kutistuivat ja taytteet valuivat kuorelle (129 % sateesta).
    # ⛔ Ala poista tata ennen kuin ruututila on joko julkaistu tai
    # purettu: silloin vieritettava nakyma olisi vartioitu ja ruututila ei.
    teksti2 = aja_sivu(SIVU, 'koe=1&ruudut=1', budjetti=260000)
    if teksti2 is AIKAKATKAISU:
        virheet.append('ruututilan ajo ei valmistunut kahdesti 240 s:ssa — '
                       'koetta EI mitattu (ei lapimeno)')
        print('Osa 2 · sivu: 🔴 ruututilan ajo aikakatkaistiin')
        return virheet, None
    n2 = vaitteita(teksti2) if teksti2 else 0
    if teksti2 is None:
        virheet.append('ruututilan itsetesti ei ajautunut lainkaan')
    elif n2 == 0:
        virheet.append('ruututilan itsetesti ajoi 0 vaitetta')
    elif '✅' not in teksti2:
        virheet.append('ruututilan itsetesti punainen:\n' + teksti2.strip())
    # 📐 TAALLA OLI KOLMAS KAVELY `?sienet=1`-lipulla 9.12.2026 asti:
    # luukun 9 uusi sienitehtava oli esikatselulipun takana, ja ilman omaa
    # ajoa se olisi ollut esikatselu ILMAN VARTIJAA. Marko poisti lipun
    # («Ota esikatselulippu pois, sienitehtava kaikille»), joten uusi tehtava
    # kavellaan nyt naissa kahdessa ajossa — kolmas olisi mitannut saman
    # kahdesti.
    print('Osa 2 · sivu: %s (%d vaitetta selaimessa, ruututilassa %d)'
          % ('🔴' if virheet else 'OK', n, n2))
    for v in virheet:
        print('   ' + v)
    return virheet, n


# ---------------------------------------------------------------- osa 3

# ⚠️ OMA KYSELY, KOSKA `?koe=1` ESTAA KIRJOITUKSET ITSESSAAN. Kehittajatilan
# kirjoittamattomuutta ei voi mitata itsetestin sisalta: KOE-lippu vaientaisi
# `talleta`n riippumatta siita, onko KEHITYS-portti paikallaan.
OSA3_KYSELY = 'kaikki=1&kirjoituskoe=1'


def osa3():
    """Jattaako kehittajatila jaljen lapsen kalenteriin? (testipalaute 3, A2)"""
    virheet = []
    if not os.path.exists(CHROME):
        print('Osa 3 · varasto: EI MITATTAVISSA (Chromea ei loydy)')
        return virheet
    teksti = aja_sivu(SIVU, OSA3_KYSELY)
    if teksti is AIKAKATKAISU:
        virheet.append('varastovartijan ajo ei valmistunut kahdesti 240 s:ssa — '
                       'koetta EI mitattu (ei lapimeno)')
        print('Osa 3 · varasto: 🔴 ajo aikakatkaistiin')
        return virheet
    if teksti is None:
        virheet.append('varastovartija ei ajautunut lainkaan (#koetulos puuttuu)')
        print('Osa 3 · varasto: 🔴 vartija ei ajautunut')
        return virheet
    n = vaitteita(teksti)
    if n == 0:
        virheet.append('varastovartija ajoi 0 vaitetta — tyhja sarja ei ole lapimeno')
    if '✅' not in teksti:
        virheet.append('varastovartija punainen:\n' + teksti.strip())
    print('Osa 3 · varasto: %s (%d vaitetta selaimessa)'
          % ('🔴' if virheet else 'OK', n))
    for v in virheet:
        print('   ' + v)
    return virheet


# ---------------------------------------------------------------- mutaatiot

MUTAATIOT = [
    # (nimi, tiedosto, vanha, uusi[, kysely])

    # ------------------------------------------------- P87 · luukku 10
    # Lapsi kuuntelee toiveen (kuvina) ja laskee arvon robotin kysyttya.
    # Jokainen naista kaataa tasan yhden vaitteen; ilman niita vaitteet
    # nayttaisivat samalta kuin vaitteet joita mikaan ei voi kaataa.
    ('P87: luukussa 10 vaara tayte menee pizzalle',
     'tehtavat.js',
     '    if (jaljella.indexOf(arvo) < 0) { heilauta(); return; }',
     '    if (false) { heilauta(); return; }'),

    ('P87: luukun 10 kupla ei himmenna saatua taytetta',
     'tehtavat.js',
     "      if (i >= 0) { jaljella.splice(i, 1); "
     "k.classList.add('kupla10__tayte--sai'); }",
     '      if (i >= 0) { jaljella.splice(i, 1); }'),

    ('P87: luukun 10 kuplaan palaa taytteen arvo',
     'tehtavat.js',
     "      if (t) k.appendChild(tayteKuva(t, 38));",
     "      if (t) k.appendChild(tayteKuva(t, 38));\n"
     "      k.appendChild(e('span', null, String(a)));"),

    ('P87: luukun 10 arvonta pudottaa oikean luvun',
     'tehtavat.js',
     '    var lista = [oikea, oikea - 1, oikea + 1];',
     '    var lista = [oikea - 1, oikea - 1, oikea + 1];'),

    ('P87: luukun 10 arvonta kahdentaa oikean luvun',
     'tehtavat.js',
     '    for (i = lista.length - 1; i > 0; i -= 1) {',
     '    lista[2] = lista[0];\n    for (i = lista.length - 1; i > 0; i -= 1) {'),

    ('P87: luukussa 10 vaara luku vie eteenpain',
     'tehtavat.js',
     '        if (luku === oikea) { oikeaLuku(); return; }',
     '        if (true) { oikeaLuku(); return; }'),

    ('P87: luukussa 10 lapsen oma luku ei nay laskussa',
     'tehtavat.js',
     '        piirraLasku(luku);\n        setTimeout(function () {',
     '        piirraLasku(null);\n        setTimeout(function () {'),

    ('P87: luukussa 10 robotti ei kysy pizzan arvoa',
     'tehtavat.js',
     "    if (apu.soitaOhje) apu.soitaOhje('tehtava-10-2');",
     "    if (apu.soitaOhje && false) apu.soitaOhje('tehtava-10-2');",
     # ⚠️ AJETAAN RUUTUTILASSA: soitettu ohje jaa osion `ohjeNimi`-kenttaan
     # vain siella (`soitaOhje` kutsuu `ohjeToisto`a ehdolla `ruudut`).
     # Oletuskyselylla tama mutaatio oli vihrea, koska vaitetta ei ajettu.
     'koe=1&ruudut=1'),

    ('P87: luukun 10 lopun pizzat eivat erotu toisistaan',
     'tehtavat.js',
     "      var valmis10 = e('div', 'vertailu__valmis');",
     "      var valmis10 = e('div', 'vertailu__rivi');"),

    # P87 B.5 (9.12. klo 23.37): robotin kalapizzat poistettiin lopusta.
    # Ilman tata mutaatiota niiden palaaminen ei kaataisi mitaan: arvot
    # olisivat yha oikeat, vain pizzoja olisi kaksinkertainen maara.
    ('P87: robotin kalapizzat palaavat luukun 10 loppuun',
     'tehtavat.js',
     "      valmis10.appendChild(valmisPizza(l.toivotut.slice(), "
     "l.laatikkokuva, l.pizzakuva));",
     "      valmis10.appendChild(valmisPizza(l.toivotut.slice(), "
     "l.laatikkokuva, l.pizzakuva));\n"
     "      valmis10.appendChild(valmisPizza(o.robotti || [10], "
     "l.laatikkokuva, l.pizzakuva));"),

    # ---- P90 A2: laatikko pizzoineen on tilattu kuva ----
    ('P90 A2: loppunakymassa palataan tyhjaan laatikkokuvaan',
     'tehtavat.js',
     "    kuva.src = 'kuvat/' + (pizzaKuvaNimi || laatikkoKuvaNimi);",
     "    kuva.src = 'kuvat/' + laatikkoKuvaNimi;"),

    ('P90 A2: koodin kokoama pizza jaa tilatun kuvan paalle',
     'tehtavat.js',
     "    if (!pizzaKuvaNimi) {\n      var p = pizzaPohja('laatikko10__pizza');",
     "    if (true) {\n      var p = pizzaPohja('laatikko10__pizza');"),

    ('P90 A2: laatikon kuva ei vaihdu hoyryavaan pizzaan',
     'tehtavat.js',
     "      if (l.pizzakuva) {\n        vaihdaKuvaksi(l.pizzakuva,",
     "      if (false) {\n        vaihdaKuvaksi(l.pizzakuva,"),

    ('P87: luukun 10 vertailussa lukee eri arvoja',
     'tehtavat.js',
     "    k.appendChild(e('span', 'valmispizza__lasku', 'arvo ' + summa(arvot)));",
     "    k.appendChild(e('span', 'valmispizza__lasku',\n"
     "                    'arvo ' + arvot.length));"),

    ('P87: luukun 10 laatikko jaa pelkaksi tekstiksi',
     'tehtavat.js',
     '    laatikkokuva.hidden = false;',
     '    laatikkokuva.hidden = true;'),

    ('P90: luukussa 10 pizza ei liu\'u laatikon pohjalle',
     'tehtavat.js',
     "    pohja.classList.add('pohja--laskeutuu');",
     "    pohja.classList.remove('pohja--laskeutuu');"),

    # 🔴 Siirto LASKETAAN kahden suorakulmion erotuksena, koska matka
    #    riippuu ruudun leveydesta. Ilman tata mutaatiota kiintea arvo
    #    nayttaisi oikealta 390 px:lla ja vaaralta 360 px:lla.
    ('P90: luukun 10 pizzan siirtoa ei lasketa',
     'tehtavat.js',
     "      pohja.style.transform = 'translate(' + (sr10.left - pr10.left) "
     "+ 'px,'",
     "      pohja.style.transform = '' || ('x(' + (sr10.left - pr10.left) "
     "+ 'px,'"),

    ('P87: luukun 10 vanha ohje jaa valmiin tyon paalle',
     'tehtavat.js',
     "        luvut.remove();\n        kerro(palaute, '');",
     "        luvut.remove();\n        kerro(palaute, 'Napauta t\u00e4ytett\u00e4.');"),

    ('P87: luukun 10 pizzassa palojen maara ei ole arvo',
     'tehtavat.js',
     '    levitaPohjalle(pohja, apu.taytteet, pizzalla, 17);',
     "    levitaPohjalle(pohja, apu.taytteet, pizzalla, 17, 'tiheys');"),

    ('P87: luukun 10 numeronappi kutistuu kosketuskohteena',
     'kalenteri.css',
     '.luku10{min-width:64px;min-height:56px;font-size:24px;font-weight:800;',
     '.luku10{font-size:24px;font-weight:800;'),

    ('P87: luukussa 10 piilotus ei piilota (edellisen laatikon napit jaavat)',
     'kalenteri.css',
     '.luvut10[hidden],.kupla10[hidden],.taytteet[hidden],\n'
     '.taytteet10[hidden],.lasku10__rivi[hidden]{display:none}',
     '.lasku10__rivi[hidden]{display:none}'),

    # ------------------------------------------------- P91 · luukku 11
    # Toivevaaka, kolme kierrosta. ⚠️ VANHALLA YHDEN KIERROKSEN
    # TEHTAVALLA EI OLLUT YHTAAN MUTAATIOTA, eli sen vaitteita ei ollut
    # koeteltu kertaakaan — ja juuri se tehtava osoittautui vaaraksi
    # (Marko 10.12.2026: «ihan pollo»). Nama kaatavat tasan yhden
    # vaitteen kukin.
    ('P91: luukussa 11 liian painava tayte jaa kuppiin',
     'tehtavat.js',
     '    if (summa(valitut) + arvo > k.arvo) { keikahda(); return; }',
     '    if (false) { keikahda(); return; }'),

    ('P91: luukun 11 kuppiin mahtuu enemman kuin paikkoja',
     'tehtavat.js',
     '    if (valitut.length >= k.paikkoja) { keikahda(); return; }',
     '    if (0 > 1) { keikahda(); return; }'),

    # 🔴 Laatikon oma toive on kupissa alusta asti (P93 C.2), eli saanto
    #    «oikea summa ei riita ilman laatikon omaa taytetta» on nyt
    #    RAKENTEESSA eika vartiossa. ⛔ Tassa oli 11.12.2026 asti mutaatio
    #    joka rikkoi sen vartion — se muuttui tavoittamattomaksi samalla
    #    kun saanto vahvistui, eli mutaatio oli menossa lapi vihreana.
    #    Tama korvaa sen: jos laatikon toive EI ole kupissa, kolme vaitetta
    #    kaatuu (kuppi, nayton taynna oleva paikka, valittu nappi).
    ('P93: luukussa 11 laatikon toive ei ole kupissa kierroksen alussa',
     'tehtavat.js',
     '    valitut = k ? [k.kupla] : [];',
     '    valitut = [];'),

    ('P93: luukun 11 kupla ei kerro montako taytetta toive haluaa',
     'tehtavat.js',
     '    for (var j = 1; j < k.paikkoja; j += 1) {',
     '    for (var j = 1; j < 1; j += 1) {'),

    ('P93: luukun 11 toivetta ei sanota tekstina',
     'tehtavat.js',
     '    if (k.toive) toiverivi.textContent = k.toive;',
     '    if (!k.toive) toiverivi.textContent = k.toive;'),

    ('P93: luukun 11 viimeinen toive jaa ruudulle pyytamaan',
     'tehtavat.js',
     '      toiverivi.remove();',
     '      kupla.remove();'),

    ('P93: luukun 11 napautettu tayte ei nayta valitulta',
     'tehtavat.js',
     "      n.classList.toggle('tayte10--valittu', valittu);",
     "      n.classList.toggle('tayte10--valittu', false);"),

    # 🔴 P93 D.1: Marko 11.12.2026 «se on nyt niin huomaamaton, ettei sita
    #    edes oikein nae». Kolmasosa vaa'an leveydesta on se mitta.
    ('P93: luukun 11 valmis pizza on huomaamattoman pieni',
     'kalenteri.css',
     '  width: 38%;\n  aspect-ratio: 1;',
     '  width: 8%;\n  aspect-ratio: 1;'),

    ('P91: luukussa 11 sama tayte mahtuu kuppiin kahdesti',
     'tehtavat.js',
     '    if (i >= 0) {                       // sama t\u00e4yte uudelleen: ota pois\n'
     '      valitut.splice(i, 1);',
     '    if (i < -1) {\n'
     '      valitut.splice(i, 1);'),

    ('P91: luukun 11 naytto ei kerro paikkojen maaraa',
     'tehtavat.js',
     '      for (var j = 0; j < k.paikkoja; j += 1) {',
     '      for (var j = 0; j < 1; j += 1) {'),

    ('P91: luukun 11 robotti ei lue yhtaloa robottisanoin',
     'tehtavat.js',
     "      .replace('{YHTALO}', yhtalo);",
     "      .replace('{YHTALO}', 'VALMIS');"),

    ('P91: luukun 11 pizzassa palojen maara ei ole toiveen arvo',
     'tehtavat.js',
     '      levitaPohjalle(laatikkoPizza, apu.taytteet, valitut.slice(),\n'
     '                     summa(valitut) * 7 + 3);',
     '      levitaPohjalle(laatikkoPizza, apu.taytteet, valitut.slice(0, 1),\n'
     '                     summa(valitut) * 7 + 3);'),

    # P77 kohta 4: lapsen tuotos on kolme yhtaloa, ja ne jaavat
    # kuittaukseen. ⛔ Vaite johtaisi odotuksensa samasta luokasta, joten
    # `P77_TULOS[11]` on erillinen taulukko kalenteri.js:ssa — tama
    # mutaatio koettelee juuri sita.
    ('P91: luukun 11 yhtalot katoavat kuittauksessa',
     'tehtavat.js',
     "    naytto.classList.add('sailyta');",
     "    naytto.classList.remove('sailyta');"),

    # 🔴 P91 kohta 8: kupla ja naytto yhdessa nakymassa. Vaaka on naista
    #    ainoa jonka voi kasvattaa, ja `aspect-ratio` tarkoittaa etta
    #    leveys ON korkeus — siksi mutaatio kasvattaa korkeutta.
    ('P91: luukun 11 vaaka ei mahdu kuplan ja nayton kanssa ruudulle',
     'kalenteri.css',
     '  aspect-ratio: 5 / 4;\n}',
     '  aspect-ratio: 5 / 14;\n}'),

    # 🔴 Robotin sanat ovat HILJAISUUTTA jos tiedosto puuttuu (P36), joten
    #    ainoa oire vaarasta nimesta on se, ettei robotti sano mitaan.
    #    Tama mutaatio todistaa, etta `robottisanat_tuomio` ajetaan.
    #    ⚠️ Kohde on `tarina.js` eli DATA: sama sana on seka ruudun teksti
    #    etta aanitiedoston nimi, ja juuri sen parin eriytymista mitataan.
    ('P92: luukun 11 lukusanalle ei ole aanta',
     'tarina.js',
     '      "NELJ\u00c4",',
     '      "NELJ\u00c4S",'),

    # ---------------------------------------------------------------- P95
    # Luukku 12: venttiilit ja uuni. Marko 11.12.2026: «Jos mina olisin
    # lapsi, niin varmaan avaisin kaikki, jos se on mahdollista.» Jokainen
    # vaite tassa on yksi niista asioista, jotka tekevat kokeilemisesta
    # mielekasta — ja jokainen niista rikkoutuu hiljaa.
    # ⚠️ Lahde on `tarina.js` siella missa luku on DATAA: savun maara on
    #    `tehtavat.json`issa, ja juuri sen ajautuminen on se vika.
    ('P95: savu jaadyttaa vain yhden venttiilin',
     'tarina.js',
     '"jaatyy": 2',
     '"jaatyy": 1'),

    ('P95: alussa auki olevan venttiilin voi sulkea',
     'tehtavat.js',
     '      n.disabled = kaynnissa || ohi || jaassa || ALUSSA.indexOf(nro) >= 0;',
     '      n.disabled = kaynnissa || ohi || jaassa;'),

    ('P95: uunin voi kaynnistaa ennen yhtaan avattua venttiilia',
     'tehtavat.js',
     '    uuninappi.disabled = kaynnissa || ohi || !omat.length;',
     '    uuninappi.disabled = kaynnissa || ohi;'),

    ('P95: lapsen avaamaa venttiilia ei voi sulkea',
     'tehtavat.js',
     '    if (i >= 0) omat.splice(i, 1);',
     '    if (i >= 0 && false) omat.splice(i, 1);'),

    ('P95: epaonnistunut yritys ei palauta alkutilaa',
     'tehtavat.js',
     '    omat = [];\n    kaynnissa = false;',
     '    kaynnissa = false;'),

    ('P95: uuni kaynnistyy myos vaaralla maaralla',
     'tehtavat.js',
     '    if (auki_ === TARVE) {',
     '    if (auki_ >= TARVE - 3) {'),

    ('P96: mittarin viisaria ei ole — uunin vastaus jaa pelkaksi tekstiksi',
     'tehtavat.js',
     "  var neula = e('img', 'uuni12__neula');",
     "  var neula = e('img', 'uuni12__neula-ei');"),

    # ---- P96: tehtava on yksi kuvitettu nakyma ----
    # ⚠️ Nama kolme vartioivat juuri sita mista Marko huomautti klo 21.26
    #    ja 21.28: venttiilin tilan on erotuttava KUVASTA, ei kahvan
    #    asennosta, ja uunin liekkien on vaihduttava omaksi kuvakseen.
    ('P96: venttiilit nayttavat samalta auki ja kiinni',
     'tehtavat.js',
     "      var tila = jaassa ? 'jaassa' : a ? 'auki' : 'kiinni';",
     "      var tila = jaassa ? 'jaassa' : 'kiinni';"),

    ('P96: jaatynyt venttiili ei nayta jaiselta',
     'tehtavat.js',
     "      var tila = jaassa ? 'jaassa' : a ? 'auki' : 'kiinni';",
     "      var tila = a ? 'auki' : 'kiinni';"),

    ('P96: uunin liekit eivat muutu lampimiksi',
     'tehtavat.js',
     "      taustaksi('lammin');",
     "      taustaksi('kylma');"),

    # ⚠️ TODISTAA ETTA «REUNASTA REUNAAN» -POIKKEUS ON RAJATTU. Luukun 12
    #    nakyma saa ulottua kortin ULKOREUNAAN (P96 kohta 1), muttei sen
    #    yli — ja ilman tata mutaatiota poikkeus olisi vain vaite siita,
    #    etta vartija yha vartioi.
    ('P96: reunasta reunaan paastaa kortin ulkopuolelle',
     'kalenteri.css',
     '.uuni12{position:relative;width:calc(100% + 32px);margin:4px -16px 2px;',
     '.uuni12{position:relative;width:calc(100% + 72px);margin:4px -36px 2px;',
     # ⚠️ RUUTUTILA PAKOLLINEN: `asetteluMahtuu` palaa heti vierittavassa
     #    nakymassa, joten ilman tata rajausta mutaatio ajaisi nakymassa,
     #    jossa vartijaa ei ole olemassa — ja «ei huomattu» tarkoittaisi
     #    «ei mitattu». Mitattu 11.12.2026: ilman tata 2/2 ohi.
     'koe=1&ruudut=1'),

    # ---- P100: luukku 13, robotin ohjelmointi ----
    # ⚠️ Nama vartioivat juuri niita kohtia, joilla Marko hyvaksyi
    #    mekaniikan: kaksi vaihetta, nuoli siirtyy riville, valmiin kaskyn
    #    voi poistaa, este pysayttaa, eika epaonnistuminen pyyhi listaa.
    ('P100: nuoli ei siirry kaskyriville',
     'tehtavat.js',
     "    if (kesken) {\n      var kb = e('button', 'ohjelmointi__kasky ohjelmointi__kasky--kesken');",
     "    if (false) {\n      var kb = e('button', 'ohjelmointi__kasky ohjelmointi__kasky--kesken');"),

    ('P100: suunta ja askelmaara nakyvat yhta aikaa',
     'tehtavat.js',
     "    suuntarivi.hidden = !!kesken;\n    maararivi.hidden = !kesken;",
     "    suuntarivi.hidden = false;\n    maararivi.hidden = false;"),

    ('P100: valmista kaskya ei voi poistaa napauttamalla',
     'tehtavat.js',
     "        ohjelma.splice(i, 1);\n        piirra();",
     "        piirra();"),

    ('P100: este ei pysayta robottia',
     'tehtavat.js',
     "    if (merkki === 'J' || merkki === 'S') {",
     "    if (false) {"),

    ('P100: epaonnistuminen pyyhkii kaskylistan',
     'tehtavat.js',
     "      ajossa = false;\n      korosta(-1);\n      nollaaPolku();",
     "      ajossa = false;\n      ohjelma = [];\n      korosta(-1);\n      nollaaPolku();"),

    ('P100: robotti ei vaihda tormayskuvaan',
     'tehtavat.js',
     "      robo.src = 'kuvat/' + TORMAYSKUVAT[merkki];",
     "      robo.src = 'kuvat/' + ROBOKUVA;"),

    ('P100: tormayskuva jaa paalle paluun jalkeen',
     'tehtavat.js',
     "      robo.src = 'kuvat/' + ROBOKUVA;   // takaisin tavallisena\n",
     ""),

    # ---- P101: lauta pelattavan kokoiseksi (Marko puhelimella 12.12.) ----
    # ⚠️ NAMA AJETAAN KEHYSSIVULLA (`PUHELIN`): P101 on puhelimen vika.
    #    Oletusajossa (500 px leveä, korkea ikkuna) lauta mahtuu ilman
    #    kutistusta ja ohjaimet ruudulle, joten molemmat mutaatiot olivat
    #    vihreita — eli «ei huomattu» tarkoitti «ei mitattu».
    ('P101: lauta jaa puoleen leveyteen',
     'kalenteri.css',
     ".ohjelmointi__lauta{position:relative;width:100%;margin:0 auto;",
     ".ohjelmointi__lauta{position:relative;width:50%;margin:0 auto;",
     'PUHELIN'),

    ('P101: robotin repliikki valuu laudan alle',
     'tehtavat.js',
     "  var kupla = e('div', 'ohjelmointi__kupla');\n  lauta.appendChild(kupla);",
     "  var kupla = e('div', 'ohjelmointi__kupla');\n  kehys.appendChild(kupla);"),

    ('P101: ohjaimet valuvat ruudun alle',
     'tehtavat.js',
     "      var yli = pohja - raja + 4;              // 4 px pelivara",
     "      var yli = pohja - raja - 400;",
     'PUHELIN'),

    # ---- Marko 12.12. klo 21.17: ylimaarainen teksti pois, sydan nakyviin ----
    ('P101b: kysymysrivi palaa ohjainten ylle',
     'tehtavat.js',
     "  var suuntarivi = e('div', 'ohjelmointi__rivi ohjelmointi__rivi--suunnat');",
     "  var kysymys = e('p', 'ohjelmointi__kysymys');\n"
     "  kysymys.textContent = 'Mihin suuntaan robotti menee?';\n"
     "  kehys.appendChild(kysymys);\n"
     "  var suuntarivi = e('div', 'ohjelmointi__rivi ohjelmointi__rivi--suunnat');"),

    ('P101b: ohjeteksti peittaa sydamen heti alussa',
     'tehtavat.js',
     "  soitaJosOn('tehtava-13-1');\n  sovitaPian();",
     "  kerro(palaute, '– ANNA KÄSKYT. SUUNTA JA ASKELMÄÄRÄ.');\n"
     "  soitaJosOn('tehtava-13-1');\n  sovitaPian();"),

    ('P101b: kupla palaa laudan ylareunaan sydamen paalle',
     'kalenteri.css',
     ".ohjelmointi__kupla{position:absolute;left:3%;right:3%;top:50%;z-index:3;\n"
     "  transform:translateY(-50%);pointer-events:none}",
     ".ohjelmointi__kupla{position:absolute;left:3%;right:3%;top:2%;z-index:3;\n"
     "  pointer-events:none}"),

    ('P100: laatat irtoavat kuvan saumoista',
     'tehtavat.js',
     "  var RY = 14.5, RK = 85;",
     "  var RY = 0, RK = 85;"),

    # ---- P123: varityskuvan osoitteessa sisaltotiiviste ----
    # ⚠️ Puuttuva leima ei kaada mitaan: kuva vain nakyy vanhana ~10 min
    #    pushin jalkeen (GitHub Pages max-age=600). Siksi se mitataan.
    ('P123: varityskuvan leima putoaa osoitteesta',
     'tulostus.js',
     "    return 'varityskuvat/' + nimi + (leimat[nimi] ? '?v=' + leimat[nimi] : '');",
     "    return 'varityskuvat/' + nimi;"),
    ('P123: luukun varityskuva ohittaa yhteisen osoitteen',
     'kalenteri.js',
     "  kuva.src = JOULUTULOSTUS.esikatseluPolku(n);",
     "  kuva.src = 'varityskuvat/esikatselu-' + n + '.webp';"),
    ('P123: tarina.js ilman varityskuvien leimoja',
     'tarina.js',
     ' "varitysleimat": {',
     ' "varitysleimatPois": {'),

    ('P123: varityskuvasivu kutsuu funktiota jota ei ole (14.12. vika)',
     'tulostus.js',
     "  return { kuvaPolku: kuvaPolku, esikatseluPolku: esikatseluPolku, pdfPolku: pdfPolku,",
     "  return { kuvaPolku: kuvaPolku, pdfPolku: pdfPolku,"),

    # ---- P124: luukkujen 15 ja 16 ohjeaanet ----
    ('P124: luukun 15 ohjeaani ei soi',
     'tehtavat.js',
     "  piirra();\n  soitaLuukunOhje(luukku, apu);\n};",
     "  piirra();\n};",
     'PUHELIN'),
    ('P124: luukun 16 ohjeaani ei soi',
     'tehtavat.js',
     "  kerro(palaute, o.vastaukset.alku || '');\n  soitaLuukunOhje(luukku, apu);\n};",
     "  kerro(palaute, o.vastaukset.alku || '');\n};",
     'PUHELIN'),
    ('P134: luukun 20 ohjeaani ei soi',
     'tehtavat.js',
     "  kerroKohdassa(taytteet, V.ensin || 'Valitse kaksi erilaista täytettä.');\n  /* P134: luukun 20 oma ohjeääni `tehtava-20-1` (nauha 101, Marko 18.12.). */\n  soitaLuukunOhje(luukku, apu);\n};",
     "  kerroKohdassa(taytteet, V.ensin || 'Valitse kaksi erilaista täytettä.');\n};",
     'PUHELIN'),
    ('P124: ohjeaanen nimi vaaraa muotoa',
     'tehtavat.js',
     "  var nimi = 'tehtava-' + (nro < 10 ? '0' : '') + nro + '-1';",
     "  var nimi = 'tehtava-' + nro + '-01';",
     'PUHELIN'),

    # ---- Luukku 16: jarjestys on koko tehtava (Marko 16.12.2026) ----
    ('L16 (Marko 16.12.): jarjestaminen ei paata tehtavaa',
     'tehtavat.js',
     "    kerro(palaute, o.vastaukset.jarjestyksessa, true);\n    lopeta(paikka, valmis);",
     "    kerro(palaute, o.vastaukset.jarjestyksessa, true);"),
    # 📐 16.12.: pakka rakennettiin datan jarjestyksessa, ja lapsi napautti
    #    kuvat vain vasemmalta oikealle.
    ('L16 (Marko 16.12.): pakka valmiiksi oikeassa jarjestyksessa',
     'tehtavat.js',
     "  pakassa.forEach(function (n) { pakka.appendChild(n); });",
     "  napit.forEach(function (n) { pakka.appendChild(n); });"),

    # ---- P126: luukku 17 «Sammunut robotti», paristot lokeroihin ----
    # Saanto «taynna tai tyhja», kierrokset 5 / 6 / 11 / 15, paristot jaavat
    # lokeroihin, ja nayton rivit jaavat (P77). Jokainen kaataa vaitteen
    # kavelyssa (`kalenteri.js`, haara `.paneeli17`).
    ('P126: luukun 17 haara ei osu (vartija)',
     'kalenteri.js',
     "    else if (sisus.querySelector('.vuoro:not(.vuoro--tehty) .paneeli17')) {",
     "    else if (sisus.querySelector('.vuoro:not(.vuoro--tehty) .paneeli17-ei')) {"),
    ('P126: vajaa lokero antaa virtaa',
     'tehtavat.js',
     "  function taynna(i) { return lokerossa[i] >= LOKEROT[i].koko; }",
     "  function taynna(i) { return lokerossa[i] > 0; }"),
    ('P126: kierros valmistuu vaikka lokero on vajaa',
     'tehtavat.js',
     "    if (!vajaita && v === k.maara) { kierrosValmis(); return; }",
     "    if (v === k.maara) { kierrosValmis(); return; }"),
    ('P126: liika virta kelpaa',
     'tehtavat.js',
     "    if (!vajaita && v === k.maara) { kierrosValmis(); return; }",
     "    if (!vajaita && v >= k.maara) { kierrosValmis(); return; }"),
    ('P126: vajaan lokeron valo ei valkahda',
     'tehtavat.js',
     "    if (muuttui !== undefined && muuttui !== -1 && vajaa(muuttui)) valkahda(muuttui);\n",
     ""),
    ('P126: valinta ei pysy (kahdeksikko vaatisi 16 napautusta)',
     'tehtavat.js',
     "    else if (mista === -1 ? laatikossa() <= 0 : lokerossa[mista] <= 0) valittu = null;",
     "    else valittu = null;"),
    ('P126: tayden lokeron napautus vastaa «taynna» eika valitse',
     'tehtavat.js',
     "      if (taynna(nro)) { valittu = nro; piirra(); return; }\n",
     ""),
    ('P126: tyhja lokero ottaa pariston ilman valintaa',
     'tehtavat.js',
     "        kerro(palaute, V.ensinParisto || V.alku || '');\n        return;",
     "        valittu = -1; siirra(-1, nro, true);\n        return;"),
    ('P126: paristot nollautuvat kierrosten valissa',
     'tehtavat.js',
     "      kierros += 1;\n      liikaa = 0;",
     "      kierros += 1;\n      lokerossa = lokerossa.map(function () { return 0; });\n"
     "      piirra();\n      liikaa = 0;"),
    ('P126: kierroksen vaihdon aikana lokero ottaa paristoja',
     'tehtavat.js',
     "    lukko = true;\n    naytto.classList.add('paristonaytto--valmis');",
     "    lukko = false;\n    naytto.classList.add('paristonaytto--valmis');"),
    ('P126: naytolla vain nykyinen kierros (valmiit rivit katoavat, P77)',
     'tehtavat.js',
     "      if (i > kierros) return;\n      var valmisRivi",
     "      if (i !== kierros) return;\n      var valmisRivi"),
    ('P126: naytolla binaariluku («ykkosia ja nollia ei nayteta»)',
     'tehtavat.js',
     "      rivi.appendChild(e('span', 'paristonaytto__maara', String(k.maara)));",
     "      rivi.appendChild(e('span', 'paristonaytto__maara', String(k.maara)));\n"
     "      rivi.appendChild(e('span', '', ('000' + k.maara.toString(2)).slice(-4)));"),
    ('P126: veto ei pudota paristoa lokeroon',
     'tehtavat.js',
     "    if (lokero && napit.indexOf(lokero) >= 0) minne = napit.indexOf(lokero);",
     "    if (false) minne = napit.indexOf(lokero);"),
    ('P126: vedon haamukuva jaa ruudulle',
     'tehtavat.js',
     "    v.haamu.remove();\n    estaKlikki = true;\n    setTimeout(function () { estaKlikki = false; }, 0);\n"
     "    var alla = document.elementFromPoint(ev.clientX, ev.clientY);\n"
     "    var lokero = alla && alla.closest && alla.closest('.paneeli17__lokero');",
     "    estaKlikki = true;\n    setTimeout(function () { estaKlikki = false; }, 0);\n"
     "    var alla = document.elementFromPoint(ev.clientX, ev.clientY);\n"
     "    var lokero = alla && alla.closest && alla.closest('.paneeli17__lokero');"),
    ('P126: lokerot jaavat painettaviksi valmiin tyon jalkeen',
     'tehtavat.js',
     "      napit.forEach(function (n) { n.disabled = true; n.classList.remove('paneeli17__lokero--kohde'); });",
     "      napit.forEach(function (n) { n.classList.remove('paneeli17__lokero--kohde'); });"),
    ('P126: tyhja paristolaatikko jaa ruudulle',
     'tehtavat.js',
     "      laatikko.remove();\n      document.removeEventListener('pointermove', vetoLiikkuu);",
     "      document.removeEventListener('pointermove', vetoLiikkuu);"),
    ('P126: lokeron kosketusala puolittuu (P62 kohta 9)',
     'tehtavat.js',
     "    n.style.width = l17(l.oikea - l.vasen);",
     "    n.style.width = l17((l.oikea - l.vasen) / 2);"),
    ('P126: palava valo ei nay (luokka on, kuva ei)',
     'kalenteri.css',
     ".paneeli17__lamppu--palaa { opacity: 1;",
     ".paneeli17__lamppu--palaa { opacity: .3;"),
    ('P126: valkahdys peittaa juuri syttyneen valon',
     'tehtavat.js',
     "      if (taynna(nro)) lamput[nro].classList.remove('paneeli17__lamppu--valkahtaa');\n",
     ""),
    # ---- P126 + nauha 97: luukun 17 ohje- ja kierrosaanet ----
    ('P126: luukun 17 ohjeaani ei soi',
     'tehtavat.js',
     "  kerro(palaute, V.alku || '');\n  soitaLuukunOhje(luukku, apu);\n};",
     "  kerro(palaute, V.alku || '');\n};",
     'PUHELIN'),
    ('P126: luukun 17 kierrosaani ei soi',
     'tehtavat.js',
     "    kerroKierros(kierros + 1);\n",
     "",
     'PUHELIN'),
    ('P126: luukun 17 kierrosaanen numero yhden pielessa',
     'tehtavat.js',
     "    kerroKierros(kierros + 1);\n",
     "    kerroKierros(kierros);\n",
     'PUHELIN'),
    # ---- Palaute 17.12.2026 (Mutari): valot riittavat, mutta vajaa lokero
    # estaa, eika lapsi nae mika. Kolme osaa, kukin oma mutaationsa.
    ('P126: valot riittavat, mutta vajaa lokero ei valkahda',
     'tehtavat.js',
     "      LOKEROT.forEach(function (l, i) { if (vajaa(i)) valkahda(i); });\n",
     ""),
    ('P126: valot riittavat, mutta laatikon valinta jaa',
     'tehtavat.js',
     "      if (valittu === -1) { valittu = null; piirra(); }\n",
     ""),
    # Marko 18.12.2026: «Se ylimaarainen paristokin voi alkaa vaikka
    # vilkkua tai hehkua.»
    ('P126: ylimaarainen paristo ei vilku',
     'tehtavat.js',
     "                           este && vajaa(nro) && k < lokerossa[nro]);",
     "                           false);"),
    ('P126: paristo vilkkuu vaikka valot eivat riita',
     'tehtavat.js',
     "    var este = !ohi && !!kk && virta() === kk.maara;",
     "    var este = !ohi && !!kk;"),
    ('P126: vilkunta jaa vajaan lokeron jalkeen',
     'tehtavat.js',
     "        p.classList.toggle('paneeli17__paristo--ylimaara',\n",
     "        if (este && vajaa(nro) && k < lokerossa[nro]) p.classList.toggle('paneeli17__paristo--ylimaara',\n"),
    ('P126: ylimaaraisen pariston hehku ei nay (luokka on, tyyli ei)',
     'kalenteri.css',
     ".paneeli17__paristo--nakyy.paneeli17__paristo--ylimaara {\n  animation:",
     ".paneeli17__paristo--nakyy.paneeli17__paristo--ylimaaraX {\n  animation:"),
    ('P126: valot riittavat, mutta palaute ei kerro vajaasta lokerosta',
     'tehtavat.js',
     "      kerro(palaute, V.vajaaEste || V.kesken || '');\n",
     "      kerro(palaute, V.kesken || '');\n"),
    ('P126: sammunut valo nakyy palavana',
     'kalenteri.css',
     ".paneeli17__lamppu { opacity: 0;",
     ".paneeli17__lamppu { opacity: 1;"),
    ('P126: lokeron paristo ei nay',
     'kalenteri.css',
     ".paneeli17__paristo--nakyy { opacity: 1; }",
     ".paneeli17__paristo--nakyy { opacity: .2; }"),
    ('P126: paneeli vuotaa kortin yli (P76)',
     'kalenteri.css',
     ".paneeli17 { position: relative; width: 100%;",
     ".paneeli17 { position: relative; width: 130%;"),

    # ---- P131: luukku 18 «Violetti sydan», pizzanleikkuu nastoista ----
    # Saanto «tasan = tasavalein», napautus leikkaa ja uusi poistaa,
    # kierrokset 2 / 4 / 3 apinaa, valmiit pizzat jaavat lautasille (P77),
    # ja palat ovat pizzakuvan rajauksia (P47). Jokainen kaataa vaitteen
    # kavelyssa (`kalenteri.js`, haara `.leikkuulauta`).
    ('P131: luukun 18 haara ei osu (vartija)',
     'kalenteri.js',
     "    else if (sisus.querySelector('.vuoro:not(.vuoro--tehty) .leikkuulauta')) {",
     "    else if (sisus.querySelector('.vuoro:not(.vuoro--tehty) .leikkuulauta-ei')) {"),
    ('P131: epatasainen jako kelpaa',
     'tehtavat.js',
     "    if (tasan(n)) { kierrosValmis(); return; }\n    riita();",
     "    kierrosValmis(); return;\n    riita();"),
    ('P131: «tasan» on suunnilleen tasan (kolmelle kelpaa 12, 3 ja 6)',
     'tehtavat.js',
     "      if (seuraava - s[k] !== vali) return false;",
     "      if (seuraava - s[k] > vali * 2) return false;"),
    ('P131: uusi napautus ei poista leikkausta',
     'tehtavat.js',
     "    if (j >= 0) leikattu.splice(j, 1);\n    else leikattu.push(i);",
     "    if (j < 0) leikattu.push(i);"),
    ('P131: liikoja leikkauksia ei kerrota',
     'tehtavat.js',
     "    if (leikattu.length > n) { kerro(palaute, V.liikaa || ''); return; }\n",
     ""),
    ('P131: vajaa leikkaus arvioidaan (laskee lapsen puolesta)',
     'tehtavat.js',
     "    if (leikattu.length < n) { kerro(palaute, V.alku || ''); return; }\n",
     ""),
    ('P131: riitaaani ei soi',
     'tehtavat.js',
     "    soitaRiita();\n  }",
     "  }"),
    ('P131: riita ei sakeuta savua',
     'tehtavat.js',
     "    lauta.classList.add('leikkuulauta--riita');\n",
     ""),
    ('P131: riita sanoo «vaarin»',
     'tarina.js',
     '"riita": "Apina: «Siis ei käy! Mun pala on pienempi!»",',
     '"riita": "Väärin! Apina: «Siis ei käy! Mun pala on pienempi!»",'),
    ('P131: kierroksen vaihdon aikana nasta leikkaa',
     'tehtavat.js',
     "    lukko = true;\n    tehdyt.appendChild(lautanen(k));",
     "    lukko = false;\n    tehdyt.appendChild(lautanen(k));"),
    ('P131: uuteen pizzaan jaa edellisen leikkaukset',
     'tehtavat.js',
     "    kierros += 1;\n    leikattu = [];\n    lukko = false;",
     "    kierros += 1;\n    lukko = false;"),
    ('P131: valmiit pizzat katoavat lautaselta (P77)',
     'tehtavat.js',
     "    kierros += 1;\n    leikattu = [];",
     "    kierros += 1;\n    tehdyt.textContent = '';\n    leikattu = [];"),
    ('P131: naytolla vain nykyinen porukka (P77)',
     'tehtavat.js',
     "      if (i > kierros) return;\n      var jaettu",
     "      if (i !== kierros) return;\n      var jaettu"),
    ('P131: lautasen pala on piirretty eika kuvan rajaus (P47)',
     'tehtavat.js',
     "      var kuva = pizzakuva();\n      kuva.setAttribute('clip-path', 'url(#' + tunnus + ')');\n"
     "      g.appendChild(kuva);",
     "      g.appendChild(svg('path', { d: palanPolku(a1, a2), fill: '#e8a33c' }));"),
    ('P131: nastat jaavat painettaviksi valmiin tyon jalkeen',
     'tehtavat.js',
     "      napit.forEach(function (n) { n.disabled = true; });\n",
     ""),
    ('P131: nastan kosketusala puolittuu (P62 kohta 9)',
     'tehtavat.js',
     "    n.style.width = pros(NK, KL);",
     "    n.style.width = pros(NK / 2, KL);"),
    ('P131: kello 12:n nasta on alhaalla (napit peilikuvana)',
     'tehtavat.js',
     "    var yla = Math.max(0, Math.min(KK - NK, p[1] - NK / 2));",
     "    var yla = Math.max(0, Math.min(KK - NK, KK - p[1] - NK / 2));"),
    ('P131: lauta vuotaa kortin yli (P76)',
     'kalenteri.css',
     ".leikkuulauta { position: relative; width: min(440px, 100%);",
     ".leikkuulauta { position: relative; width: 130%;"),
    ('P131: kierroksen ohje iloisena (katoaa tiivistykseen)',
     'tehtavat.js',
     "    kerro(palaute, (KIERROKSET[kierros + 1] || {}).teksti || '');",
     "    kerro(palaute, (KIERROKSET[kierros + 1] || {}).teksti || '', true);"),
    ('P131: uusi pizza liukuu kortin reunan yli (P76)',
     'kalenteri.css',
     "@keyframes leikkuuUusi { from { transform: scale(.92); opacity: 0; }",
     "@keyframes leikkuuUusi { from { transform: translateX(-18%); opacity: 0; }",
     'PUHELIN'),
    ('P131: kolmas lautanen putoaa omalle rivilleen',
     'kalenteri.css',
     ".leikkuutehdyt { display: flex; flex-wrap: nowrap;",
     ".leikkuutehdyt { display: flex; flex-wrap: wrap;",
     'PUHELIN'),
    # ---- P131 + Marko 18.12.: luukku 18, veto sormella ja nastojen vihje ----
    # «Koitin sormella sitä ensin puolittaa mutta se ei hyväksynyt sitä» ja
    # «Ne pitäisi jotenkin vilkkua tai säikyä». Kavely vetaa kosketuksella
    # (`pointerType: 'touch'`) ja lukee nastan `::before`-valon.
    ('P131 veto: sormen nosto ei leikkaa',
     'tehtavat.js',
     "  lauta.addEventListener('pointerup', function (ev) { lopetaVeto(ev, true); });",
     "  lauta.addEventListener('pointerup', function (ev) { lopetaVeto(ev, false); });"),
    ('P131 veto: lahes suora puolitus ei suoristu (12 ja 7)',
     'tehtavat.js',
     "    if (kulmaero(ka, kb) >= 140) {",
     "    if (kulmaero(ka, kb) >= 999) {"),
    ('P131 veto: reunan siivu leikkaa',
     'tehtavat.js',
     "    if (lahinKeskusta(polku) > KESKUS) return null;\n",
     ""),
    ('P131 veto: ohi mennyt veto ei sytyta nastoja',
     'tehtavat.js',
     "    if (!uudet) { muistuta(); return; }",
     "    if (!uudet) { return; }"),
    ('P131 veto: veto leikkaa kierroksen vaihdon aikana',
     'tehtavat.js',
     "    if (ohi || lukko || (ev.pointerType === 'mouse' && ev.button !== 0)) return;",
     "    if (ohi || (ev.pointerType === 'mouse' && ev.button !== 0)) return;"),
    ('P131 veto: lauta vierittaa sivua (touch-action)',
     'kalenteri.css',
     "  touch-action: none; -webkit-user-select: none; user-select: none; }\n/* ⚠️ `touch-action: none` LAUDALLE",
     "  -webkit-user-select: none; user-select: none; }\n/* ⚠️ `touch-action: none` LAUDALLE"),
    ('P131 vihje: nastat eivat vilku',
     'kalenteri.css',
     "  animation: leikkuuVihje 1.8s ease-in-out infinite;\n",
     ""),
    ('P131 vihje: nastat vilkkuvat leikkauksen jalkeenkin',
     'tehtavat.js',
     "    if (leikattu.length) lauta.classList.add('leikkuulauta--osattu');\n",
     ""),
    ('P131 vihje: reunanastan valo ei ole nastan kohdalla',
     'tehtavat.js',
     "    n.style.setProperty('--nx', pros(p[0] - vasen, NK));\n",
     ""),
    # ---- P131: luukun 18 ohje- ja kierrosaanet (nauha 99) ----
    ('P131: luukun 18 ohjeaani ei soi',
     'tehtavat.js',
     "  soitaLuukunOhje(luukku, apu);\n  kerro(palaute, V.alku || '');\n};",
     "  kerro(palaute, V.alku || '');\n};",
     'PUHELIN'),
    ('P131: luukun 18 kierrosaani ei soi',
     'tehtavat.js',
     "    soitaKierros(kierros + 1);\n",
     "",
     'PUHELIN'),
    ('P131: luukun 18 kierrosaanen numero yhden pielessa',
     'tehtavat.js',
     "    soitaKierros(kierros + 1);\n",
     "    soitaKierros(kierros);\n",
     'PUHELIN'),

    # ---- P132: luukku 19 «Paluu hakkivarastoon», yhta arvokkaat pizzat ----
    # Kolme pizzaa, joissa on kokkiapinan taytteet valmiina (9 | 2 + 3 |
    # 8 + 1). Lapsi lisaa, kunnes arvo on tasan 15; jokainen summa 15
    # kelpaa, yli ei mene (taytettä valahtaa ja palaa), ja valmiit pizzat
    # jaavat riviin laskuineen (P77). Jokainen kaataa vaitteen kavelyssa
    # (`kalenteri.js`, haara `.arvopizza`).
    ('P132: luukun 19 haara ei osu (vartija)',
     'kalenteri.js',
     "    else if (sisus.querySelector('.vuoro:not(.vuoro--tehty) .arvopizza')) {",
     "    else if (sisus.querySelector('.vuoro:not(.vuoro--tehty) .arvopizza-ei')) {"),
    ('P132: kokkiapinan tayte lahtee pizzalta',
     'tehtavat.js',
     "    if (kokin().indexOf(arvo) >= 0) return;\n",
     ""),
    ('P132: yli viidentoista kelpaa',
     'tehtavat.js',
     "    if (summa(pizzalla()) + arvo > TAVOITE) { valahda(arvo); return; }\n",
     ""),
    ('P132: ylitys ei valahda',
     'tehtavat.js',
     "    pohja.classList.add('arvopizza--yli');\n",
     ""),
    ('P132: yli vieva tayte ei palaa nappiinsa',
     'tehtavat.js',
     "    valahdys = setTimeout(palautaTayte, VALAHDYS);",
     "    valahdys = setTimeout(function () {}, VALAHDYS);"),
    ('P132: ylitys kirjoittaa palautteen',
     'tehtavat.js',
     "    arvoRivi.classList.add('arvopizza__arvo--yli');\n",
     "    arvoRivi.classList.add('arvopizza__arvo--yli');\n"
     "    kerro(palaute, 'Liikaa!');\n"),
    ('P132: uusi napautus ei ota taytetta pois',
     'tehtavat.js',
     "    var i = lisatyt.indexOf(arvo);\n    if (i >= 0) {",
     "    var i = lisatyt.indexOf(arvo);\n    if (false) {"),
    ('P132: pizza valmistuu ennen viittatoista',
     'tehtavat.js',
     "    if (summa(pizzalla()) === TAVOITE) { pizzaTehty(); return; }",
     "    if (summa(pizzalla()) >= TAVOITE - 5) { pizzaTehty(); return; }"),
    ('P132: edellisen pizzan taytteet jaavat uudelle',
     'tehtavat.js',
     "    kierros += 1;\n    lisatyt = [];\n",
     "    kierros += 1;\n"),
    ('P132: pizzan vaihdon aikana tayte menee pizzalle',
     'tehtavat.js',
     "    if (ohi || lukko || !nyt()) return;\n    /* ⛔ KOKKIAPINAN",
     "    if (ohi || !nyt()) return;\n    /* ⛔ KOKKIAPINAN"),
    ('P132: valmis pizza ei asetu riviin laskuineen (P77)',
     'tehtavat.js',
     "      p.appendChild(e('span', 'valmispizza__lasku', lasku));\n      p.setAttribute('aria-label', lasku);",
     "      p.setAttribute('aria-label', lasku);"),
    ('P132: laskusta puuttuvat kokkiapinan taytteet',
     'tehtavat.js',
     "      var lasku = arvot.join(' + ') + ' = ' + TAVOITE;",
     "      var lasku = lisatyt.join(' + ') + ' = ' + TAVOITE;"),
    ('P132: valmiiden pizzojen rivi ei jaa kuittaukseen (P77)',
     'tehtavat.js',
     "    tehdyt.classList.add('sailyta');   // nyt rivissä on lapsen omaa\n",
     ""),
    ('P132: kierroksen ohje iloisena (katoaa tiivistykseen)',
     'tehtavat.js',
     "    kerro(palaute, (PIZZAT[kierros + 1] || {}).teksti || '');",
     "    kerro(palaute, (PIZZAT[kierros + 1] || {}).teksti || '', true);"),
    ('P132: taytenapit jaavat valmiin tyon jalkeen',
     'tehtavat.js',
     "      ohi = true;\n      taytteet.remove();\n",
     "      ohi = true;\n"),
    ('P132: kokkiapinan tayte ei nay valittuna',
     'tehtavat.js',
     "      var paalla = kokinOma || lisatyt.indexOf(t.arvo) >= 0;",
     "      var paalla = lisatyt.indexOf(t.arvo) >= 0;"),
    ('P132: luukun 19 kierrosaanta ei kysyta',
     'tehtavat.js',
     "    kierrosAani(kierros + 1);\n",
     ""),
    ('P132: luukun 19 kierrosaanen numero yhden pielessa',
     'tehtavat.js',
     "    kierrosAani(kierros + 1);\n",
     "    kierrosAani(kierros);\n"),
    ('P132: valmiiden pizzojen rivi rivittyy puhelimella',
     'kalenteri.css',
     ".arvopizzat { display: flex; flex-wrap: nowrap;",
     ".arvopizzat { display: flex; flex-wrap: wrap;",
     'PUHELIN'),
    ('P132: valmiiden pizzojen rivi vuotaa kortin yli (P76)',
     'kalenteri.css',
     "  flex: 0 1 92px; min-width: 0; text-align: center; }",
     "  flex: 0 0 160px; min-width: 0; text-align: center; }",
     'PUHELIN'),
    ('P132: kokkiapinan ensimmainen pizza on 9 + 1',
     'tarina.js',
     '"valmiina": [\n        9\n       ]',
     '"valmiina": [\n        9,\n        1\n       ]'),

    # ---- P135: luukku 21 «Pimein päivä», lämpömittari ----
    # Viisi korttia, lukemat 0 -> -3 -> -2 -> -6 -> -4 -> -10. Lapsi siirtää
    # viivaa nuolilla tai vetämällä ja painaa Valmis; väärästä lukemasta
    # Poksin repliikki, mittari heilahtaa ja viiva palaa edelliseen oikeaan.
    # Jokainen kaataa väitteen kävelyssä (`kalenteri.js`, haara
    # `.lampo__mittari`).
    ('P135: luukun 21 haara ei osu (vartija)',
     'kalenteri.js',
     "    else if (sisus.querySelector('.vuoro:not(.vuoro--tehty) .lampo__mittari')) {",
     "    else if (sisus.querySelector('.vuoro:not(.vuoro--tehty) .lampo__mittari-ei')) {"),
    ('P135: hylly-tehtava katoaa seka kalenterista etta koodista',
     'tehtavat.js',
     "TEHTAVAT.hyllyt = function (paikka, o, luukku, valmis, apu) {",
     "TEHTAVAT.hyllytEi = function (paikka, o, luukku, valmis, apu) {"),
    ('P135: vaara lukema kelpaa',
     'tehtavat.js',
     "    if (lukema === k.lukema) { oikein(); return; }",
     "    if (true) { oikein(); return; }"),
    ('P135: vaara lukema ei palaa edelliseen oikeaan',
     'tehtavat.js',
     "    aseta(oikea);\n    soitaVaara();",
     "    soitaVaara();"),
    ('P135: vaara lukema palaa alkuun eika edelliseen oikeaan',
     'tehtavat.js',
     "    oikea = lukema;\n    lukko = true;",
     "    lukko = true;"),
    ('P135: Poksin repliikki ei soi',
     'tehtavat.js',
     "    aseta(oikea);\n    soitaVaara();",
     "    aseta(oikea);"),
    ('P135: Poksin repliikki soi ohjeena (vie kortin napilta)',
     'tehtavat.js',
     "    apu.soitaSanat([aaniNimi('vaara')]);",
     "    apu.soitaOhje(aaniNimi('vaara'));",
     'PUHELIN'),
    ('P135: vaara lukema sanoo «vaarin»',
     'tehtavat.js',
     "    kerro(palaute, VAST.vaara || '');",
     "    kerro(palaute, 'Väärin!');"),
    ('P135: mittari ei heilahda vaarasta lukemasta',
     'tehtavat.js',
     "    mittari.classList.add('lampo__mittari--torju');\n",
     ""),
    ('P135: uusi kortti ei tule esiin',
     'tehtavat.js',
     "    naytaKortti();\n    korttiAani(kierros);",
     "    korttiAani(kierros);"),
    ('P135: kortin aanta ei soiteta',
     'tehtavat.js',
     "    naytaKortti();\n    korttiAani(kierros);",
     "    naytaKortti();",
     'PUHELIN'),
    ('P135: kortin aani yhden pielessa',
     'tehtavat.js',
     "    var nimi = aaniNimi('k' + (n + 1));",
     "    var nimi = aaniNimi('k' + n);",
     'PUHELIN'),
    ('P135: viiva ei pysahdy asteikon paihin',
     'tehtavat.js',
     "  function rajaa(v) { return Math.max(ALIN, Math.min(YLIN, v)); }",
     "  function rajaa(v) { return v; }"),
    ('P135: viiva ei osu asteikkoon',
     'tehtavat.js',
     "    punainen.style.top = korkeus(lukema) + '%';",
     "    punainen.style.top = (korkeus(lukema) + 3) + '%';"),
    ('P135: raahaus ei siirra viivaa',
     'tehtavat.js',
     "    aseta(lukemaKohdasta(ev.clientY));\n    ev.preventDefault();",
     "    ev.preventDefault();"),
    ('P135: raahaus jaa paalle sormen noustua',
     'tehtavat.js',
     "    veto = null;\n    mittari.classList.remove('lampo__mittari--veto');",
     "    veto = null;"),
    ('P135: viiva liikkuu kortin vaihdon aikana',
     'tehtavat.js',
     "    if (ohi || lukko) return;\n    aseta(lukema + askel);",
     "    if (ohi) return;\n    aseta(lukema + askel);"),
    ('P135: viimeinen kortti tulee liian aikaisin',
     'tehtavat.js',
     "    if (kierros >= KORTIT.length - 1) {\n      /* ⚠️ Ei tekstiä: b-osa sanoo heti perään «Lämpömittarin",
     "    if (kierros >= KORTIT.length - 2) {\n      /* ⚠️ Ei tekstiä: b-osa sanoo heti perään «Lämpömittarin"),
    ('P135: ohjaimet jaavat valmiin tyon jalkeen',
     'tehtavat.js',
     "      ohi = true;\n      ohjaimet.remove();\n",
     "      ohi = true;\n"),
    ('P135: valmis mittari ei jaa kuittaukseen (P77)',
     'tehtavat.js',
     "      kehys.classList.add('sailyta');\n",
     ""),
    ('P135: palaute mittarin alle (jaa nakyman alapuolelle)',
     'tehtavat.js',
     "  var palaute = palauteKentta(puoli);",
     "  var palaute = palauteKentta(paikka);",
     'PUHELIN'),
    ('P135: Jatka mittarin alle (jaa nakyman alapuolelle)',
     'tehtavat.js',
     "      lopeta(puoli, valmis, SANAT.jatka || 'Jatka tarinaa');",
     "      lopeta(paikka, valmis, SANAT.jatka || 'Jatka tarinaa');",
     'PUHELIN'),
    ('P135: repliikkia ei vieriteta nakyviin',
     'tehtavat.js',
     "    try { palaute.scrollIntoView({ block: 'nearest' }); } catch (x) {}\n",
     "",
     'PUHELIN'),
    ('P135: vieritys ei huomioi ruututilan alapalkkia',
     'kalenteri.css',
     ".arkki--ruudut .lampo__puoli .palaute { scroll-margin-bottom: 100px; }",
     ".arkki--ruudut .lampo__puoli .palaute { scroll-margin-bottom: 0; }",
     'PUHELIN'),
    ('P135: mittari ja ohjaimet allekkain puhelimella (P90 A.2)',
     'kalenteri.css',
     ".lampo { display: flex; gap: 12px;",
     ".lampo { display: flex; flex-direction: column; gap: 12px;",
     'PUHELIN'),
    ('P135: kortissa on merkki (suunta ei tule sanoista)',
     'tarina.js',
     "Pakkanen lisääntyy 3 astetta.\",",
     "Pakkanen lisääntyy 3 astetta (−3).\","),
    ('P135: ensimmainen lukema on -4 eika -3',
     'tarina.js',
     "Pakkanen lisääntyy 3 astetta.\",\n       \"lukema\": -3",
     "Pakkanen lisääntyy 3 astetta.\",\n       \"lukema\": -4"),

    # Marko 20.12.: «Olisi hyvä, että siinä lämpömittarissa näkyisi se suunta
    # jotenkin konkreettisesti, että kun lähtee jonnekin suuntaan
    # siirtymään, niin tietäisi mistä lähdettiin liikkeelle.»
    ('P135: lahtomerkki ei siirry uuteen korttiin (Marko 20.12.)',
     'tehtavat.js',
     "    korttiTeksti(k ? (k.teksti || '') : '');\n    lahto = lukema;",
     "    korttiTeksti(k ? (k.teksti || '') : '');"),
    ('P135: matka ei nay, lahto seuraa viivaa',
     'tehtavat.js',
     "    lukema = rajaa(arvo);\n    piirraMatka();",
     "    lukema = rajaa(arvo);\n    lahto = lukema;\n    piirraMatka();"),
    ('P135: matka nayttaa vaaran suunnan',
     'tehtavat.js',
     "(suunta < 0 ? 'alas' : 'ylos');",
     "(suunta < 0 ? 'ylos' : 'alas');"),
    ('P135: matkassa pala liikaa',
     'tehtavat.js',
     "    for (var v = lahto; v !== lukema; v += suunta) {",
     "    for (var v = lahto; v !== lukema + suunta; v += suunta) {"),
    ('P135: matka ylos ja alas samanvarinen',
     'kalenteri.css',
     ".lampo__matka--ylos { color: #e2531b; }",
     ".lampo__matka--ylos { color: #1f6fc0; }"),
    ('P135: lahtomerkki piilossa',
     'kalenteri.css',
     ".lampo__lahto { position: absolute;",
     ".lampo__lahto { display: none; position: absolute;"),
    ('P135: viimeisen kortin matka jaa kuittaukseen',
     'tehtavat.js',
     "      lahtoMerkki.remove();\n      matka.remove();\n",
     ""),
    # Marko 20.12.: «se lisää-huuto sekoittuu sen lämmön tai pakkasen
    # lisäämiseen.»
    ('P135: kortti taas yhtena tekstina',
     'tehtavat.js',
     "    if (!m) { kortti.textContent = t; return; }",
     "    kortti.textContent = t; return;"),
    ('P135: muutoslause ei omalla rivillaan',
     'kalenteri.css',
     ".lampo__muutos { display: block;",
     ".lampo__muutos { display: inline;"),
    # Marko 20.12.: «Ehkä "valmis" on väärä sana tarkastusnapille. Olisiko
    # "Jatka" parempi?»
    ('P135: tarkistusnappi taas Valmis',
     'tarina.js',
     '"valmis": "Jatka",',
     '"valmis": "Valmis",'),
    ('P135: lopetusnappi samanniminen kuin tarkistus',
     'tehtavat.js',
     "lopeta(puoli, valmis, SANAT.jatka || 'Jatka tarinaa');",
     "lopeta(puoli, valmis);"),

    # ---- P141: luukku 22 «Kultainen sydän», kultasydän ----
    # 16 palaa (rivit 4, 6, 4, 2), alussa pala 1 kultainen, kortit 2, 4, 8, 16.
    # Lapsi napauttaa sammuneita paloja kultaisiksi ja painaa Jatka; väärästä
    # määrästä repliikki, sydän heilahtaa ja palat palaavat edellisen kortin
    # tilaan. Jokainen kaataa väitteen kävelyssä (`kalenteri.js`, haara
    # `.kulta__sydan`).
    ('P141: luukun 22 haara ei osu (vartija)',
     'kalenteri.js',
     "    else if (sisus.querySelector('.vuoro:not(.vuoro--tehty) .kulta__sydan')) {",
     "    else if (sisus.querySelector('.vuoro:not(.vuoro--tehty) .kulta__sydan-ei')) {"),
    ('P141: vaara maara kelpaa',
     'tehtavat.js',
     "    if (kultaisia() === k.kultaisia) { oikein(); return; }",
     "    if (true) { oikein(); return; }"),
    ('P141: vaara maara ei palauta paloja',
     'tehtavat.js',
     "    palat = palat.map(function (t) { return t === 'uusi' ? '' : t; });\n    piirra();\n    soitaVaara();",
     "    piirra();\n    soitaVaara();"),
    ('P141: vaara maara palaa alkuun eika edellisen kortin tilaan',
     'tehtavat.js',
     "    palat = palat.map(function (t) { return t ? 'lukittu' : ''; });\n    lukko = true;",
     "    lukko = true;"),
    ('P141: vaaran maaran aani ei soi',
     'tehtavat.js',
     "    piirra();\n    soitaVaara();\n    try { viesti.scrollIntoView",
     "    piirra();\n    try { viesti.scrollIntoView"),
    ('P141: vaaran maaran aani soi ohjeena (vie kortin napilta)',
     'tehtavat.js',
     "soittaa yhä kortin. Puuttuva tiedosto on hiljaisuus (P36). */\n  function soitaVaara() {\n    if (!apu || !apu.soitaSanat) return;\n    var vNimi = aaniNimi('vaara');\n    apu.soitaSanat([vNimi]);",
     "soittaa yhä kortin. Puuttuva tiedosto on hiljaisuus (P36). */\n  function soitaVaara() {\n    if (!apu || !apu.soitaSanat) return;\n    var vNimi = aaniNimi('vaara');\n    apu.soitaOhje(vNimi);",
     'PUHELIN'),
    ('P141: vaara maara sanoo «vaarin»',
     'tehtavat.js',
     "  function vaara() {\n    kerro(viesti, VAST.vaara || '');\n    sydan.classList",
     "  function vaara() {\n    kerro(viesti, 'Väärin!');\n    sydan.classList"),
    ('P141: sydan ei heilahda vaarasta maarasta',
     'tehtavat.js',
     "    sydan.classList.add('kulta__sydan--torju');\n",
     ""),
    ('P141: lukittu pala sammuu napautuksesta',
     'tehtavat.js',
     "    if (ohi || lukko || palat[i] === 'lukittu') return;",
     "    if (ohi || lukko) return;"),
    ('P141: juuri sytytetty pala ei sammu',
     'tehtavat.js',
     "    palat[i] = palat[i] === 'uusi' ? '' : 'uusi';",
     "    palat[i] = 'uusi';"),
    ('P141: juuri sytytetylla palalla ei reunaa',
     'kalenteri.css',
     ".kulta__pala--uusi .kulta__valo { box-shadow: inset 0 0 0 2px rgba(255, 255, 255, .92),\n  0 0 6px rgba(255, 214, 92, .9); }",
     ".kulta__pala--uusi .kulta__valo { }"),
    ('P141: pala syttyy kortin vaihdon aikana',
     'tehtavat.js',
     "    if (ohi || lukko || palat[i] === 'lukittu') return;",
     "    if (ohi || palat[i] === 'lukittu') return;"),
    ('P141: uusi kortti ei tule esiin',
     'tehtavat.js',
     "    esitaKortti();\n    soitaKortti(kierros);\n  }\n  function esitaKortti() {\n    var k = nyt();\n    kortti.textContent",
     "    soitaKortti(kierros);\n  }\n  function esitaKortti() {\n    var k = nyt();\n    kortti.textContent"),
    ('P141: kortin aanta ei soiteta',
     'tehtavat.js',
     "    esitaKortti();\n    soitaKortti(kierros);\n  }\n  function esitaKortti() {\n    var k = nyt();\n    kortti.textContent",
     "    esitaKortti();\n  }\n  function esitaKortti() {\n    var k = nyt();\n    kortti.textContent",
     'PUHELIN'),
    ('P141: alussa ei yhtaan kultaista palaa',
     'tarina.js',
     '"alussa": [\n      1\n     ],',
     '"alussa": [],'),
    ('P141: toinen kortti vaatii viisi eika nelja',
     'tarina.js',
     '"kultaisia": 4',
     '"kultaisia": 5'),
    ('P141: palan rajaus eroaa kuvien palakartasta',
     'tarina.js',
     '"x": 0.2087,\n       "y": 0.077,',
     '"x": 0.2187,\n       "y": 0.077,'),
    ('P141: kultainen pala ei ole kultakuvan rajaus',
     'tehtavat.js',
     "    valo.style.backgroundPosition = pros(p.x / (1 - p.w)) + ' ' + pros(p.y / (1 - p.h));",
     "    valo.style.backgroundPosition = pros(p.x) + ' ' + pros(p.y);"),
    ('P141: kultakuva puuttuu (pala ilman kuvaa)',
     'kalenteri.css',
     "  background-image: var(--kulta-kuva); background-repeat: no-repeat;",
     "  background: #f2c230;"),
    ('P141: kosketusala palan kokoinen (alle 36 px puhelimella)',
     'tehtavat.js',
     "  var VARA_X = 1.5, VARA_Y = 2.2;",
     "  var VARA_X = 0, VARA_Y = 0;",
     'PUHELIN'),
    ('P141: maara naytetaan lukuna',
     'tehtavat.js',
     "    tarkistus.disabled = ohi || lukko;\n  }\n  function napauta(i) {",
     "    tarkistus.disabled = ohi || lukko;\n    tarkistus.textContent = (SANAT.tarkista || 'Jatka') + ' (' + kultaisia() + ')';\n  }\n  function napauta(i) {"),
    ('P141: viimeinen kortti tulee liian aikaisin',
     'tehtavat.js',
     "    if (kierros >= KORTIT.length - 1) {\n      /* ⚠️ Ei tekstiä: b-osa alkaa heti «Viimeinenkin pala syttyi».",
     "    if (kierros >= KORTIT.length - 2) {\n      /* ⚠️ Ei tekstiä: b-osa alkaa heti «Viimeinenkin pala syttyi»."),
    ('P141: kultainen sydan ei jaa kuittaukseen (P77)',
     'tehtavat.js',
     "      sydanKehys.classList.add('sailyta');\n      /* Suoraan tarinaan",
     "      /* Suoraan tarinaan"),
    # Marko 21.12.: viimeinen oikea Jatka vie suoraan tarinaan, ei toista
    # painallusta «Jatka tarinaa» -napista.
    ('P141: viimeinen Jatka vaatii viela Jatka tarinaa -painalluksen',
     'tehtavat.js',
     "      valmis();\n      return;\n    }\n    kerro(viesti, '');",
     "      lopeta(ala, valmis, 'Jatka tarinaa');\n      return;\n    }\n    kerro(viesti, '');"),
    # Marko 22.12.: «Tässä on aika paljon tätä selostusta. Onko se kaikki
    # tarpeen?» Alarivi toisti ohjeen, joten se poistettiin.
    ('P141: alarivi toistaa ohjeen',
     'tarina.js',
     '"vastaukset": {\n      "vaara": "Lasketaan uudestaan.',
     '"vastaukset": {\n      "alku": "Napauta paloja kultaisiksi ja paina Jatka.",\n      "vaara": "Lasketaan uudestaan.'),
    ('P141: tarkistusnappi taas Valmis',
     'tarina.js',
     '"taysi": "Robotin sydän hehkuu kokonaan kultaisena",\n      "tarkista": "Jatka"\n',
     '"taysi": "Robotin sydän hehkuu kokonaan kultaisena",\n      "tarkista": "Valmis"\n'),
    ('P141: sydan Jatkan alla (jarjestys sekaisin)',
     'tehtavat.js',
     "  ala.appendChild(ohjaimet);\n  kulta.appendChild(ala);\n  paikka.appendChild(kulta);",
     "  ala.appendChild(ohjaimet);\n  kulta.insertBefore(ala, sydanKehys);\n  paikka.appendChild(kulta);"),
    # Kehys: kun Aani piilottaa tekstin, ruutua korkeampi auki oleva
    # tehtava ei saa pudota ylareunastaan ruudun ylapuolelle (21.12.,
    # mitattu luukussa 22: ohjerivi -75 px). Kaataa kuuntelutilan
    # ohjerivivaitteen.
    ('P141: aanen kytkenta jattaa pitkan tehtavan ohjerivin piiloon',
     'kalenteri.js',
     "    paivitaSaatimet();\n    if (tila.aani && !tila.teksti) pidaVuoroNakyvissa();\n",
     "    paivitaSaatimet();\n"),
    ('P141: repliikkia ei vieriteta nakyviin',
     'tehtavat.js',
     "    soitaVaara();\n    try { viesti.scrollIntoView({ block: 'nearest' }); } catch (x) {}\n  }\n  function oikein() {\n    palat = palat.map",
     "    soitaVaara();\n  }\n  function oikein() {\n    palat = palat.map",
     'PUHELIN'),

    # ---- P142 (21.12.): luukun 22 hologrammi vaihtuu kesken b-osan ----
    # Jalkeen-kuva vaihtuu toiseen kohdassa «Sitten kuva vaihtui.» (vakio
    # `kuvanvaihto.sekunti`), 0,8 s:n ristihaivytyksella. Ohitus, keskeytys
    # ja lukutila nayttavat toisen kuvan, ja se jaa nakyviin. Kaatavat
    # simulaation `koeP142` (kalenteri.js), kavelyn luukun lopun ja kirjan
    # itsetestin vaitteet.
    ('P142: kuva vaihtuu heti b-osan alussa',
     'kalenteri.js',
     "    if (k && k.sijainti >= v.sekunti) vaihdaKuva();",
     "    if (k && k.sijainti >= 0) vaihdaKuva();"),
    ('P142: vaihtohetki osuutena (0,36) eika sekunteina',
     'tarina.js',
     '"sekunti": 35.4',
     '"sekunti": 0.36'),
    ('P142: kuvanvaihto puuttuu luukun 22 datasta',
     'tarina.js',
     '"kuvanvaihto": {',
     '"kuvanvaihtoPOIS": {'),
    ('P142: vahti ei kuuntele soitinta',
     'kalenteri.js',
     "NorsuAani.katso(kuvanvaihtoVahti);\n",
     ""),
    ('P142: tauko vaihtaa kuvan',
     'kalenteri.js',
     "  if (NorsuAani.nimi() === v.aani) {\n",
     "  if (NorsuAani.nimi() === v.aani && !NorsuAani.tauolla()) {\n"),
    ('P142: katkennut aani jattaa ensimmaisen kuvan',
     'kalenteri.js',
     "  if (nyky.vaihto.soi) { vaihdaKuva(); return; }\n",
     ""),
    ('P142: rikkinainen aanitiedosto jattaa ensimmaisen kuvan',
     'kalenteri.js',
     "  return soitaPala(jarjestys).then(vaihtoLopuksi).then(naytaVuoroKuuntelussa);",
     "  return soitaPala(jarjestys).then(naytaVuoroKuuntelussa);"),
    ('P142: lukija (ei aanta) ei saa toista kuvaa',
     'kalenteri.js',
     "  if (nyky.vaihto.pala && !kuunnellaan()) vaihdaKuva();\n",
     ""),
    ('P142: b-osa ei kytke vahtia',
     'kalenteri.js',
     "    nyky.vaihto.pala = true;\n",
     ""),
    ('P142: vaihto ilman ristihaivytysta',
     'kalenteri.js',
     "    function (kuva) { ristihaivyta(kuva, 'kuvat/' + v.kuva, pehmea); });",
     "    function (kuva) { ristihaivyta(kuva, 'kuvat/' + v.kuva, false); });"),
    ('P142: haivytys 0,3 s eika 0,8 s',
     'kalenteri.css',
     "pointer-events:none;opacity:1;transition:opacity .8s ease}",
     "pointer-events:none;opacity:1;transition:opacity .3s ease}"),
    ('P142: ensimmainen kuva ei haivy (kopio peittaa ja katoaa kerralla)',
     'kalenteri.js',
     "    paalle.classList.add('kuvanvaihto--pois');\n",
     ""),
    ('P142: haipynyt kuva jaa ruudulle',
     'kalenteri.js',
     "      if (paalle.parentNode) paalle.parentNode.removeChild(paalle);\n",
     ""),
    ('P142: haipyva kuva kuvan alla eika paalla',
     'kalenteri.js',
     "  paalle.style.marginTop = -(kork + ala) + 'px';\n",
     ""),
    # Ruututilan jatko-osiossa on oma kopio jalkeen-kuvasta (P89 kohta 5).
    ('P142: ruututilan jatkokuva ei vaihdu',
     'kalenteri.js',
     "  Array.prototype.forEach.call(sisus.querySelectorAll('#paivakuva, .jatkokuva'),",
     "  Array.prototype.forEach.call(sisus.querySelectorAll('#paivakuva'),",
     'koe=1&ruudut=1'),
    # Kuvakirja ja tuloste: molemmat kuvat perakkain (P10).
    ('P142: kirjasta puuttuu toinen hologrammikuva',
     'kirja.js',
     "          if (l.kuvanvaihto) {\n            var j2",
     "          if (false) {\n            var j2",
     'KIRJA'),
    ('P142: kirjan toinen hologrammikuva ennen ensimmaista',
     'kirja.js',
     "            a.kuvat.appendChild(j2);",
     "            a.kuvat.insertBefore(j2, j);",
     'KIRJA'),

    # ---- P146: luukku 23 «Joulupizzan salaisuus», kaksi kannua ----
    # 3 ja 5 desin kannu, hana ja kulho. Jokainen kaataa väitteen kävelyssä
    # (`kalenteri.js`, haara `.kannut`).
    ('P146: luukun 23 haara ei osu (vartija)', 'kalenteri.js',
     "    else if (sisus.querySelector('.vuoro:not(.vuoro--tehty) .kannut')) {",
     "    else if (sisus.querySelector('.vuoro:not(.vuoro--tehty) .kannut-ei')) {"),
    ('P146: vaara maara kelpaa', 'tehtavat.js',
     "    if (haaste ? vesi[i] !== o.tavoite : kulhossa + vesi[i] > o.tavoite) {", "    if (false) {"),
    ('P146: vaara maara katoaa kannusta', 'tehtavat.js',
     "      huomauta(VAST.vaara, kulho);\n", "      vesi[i] = 0;\n      huomauta(VAST.vaara, kulho);\n"),
    ('P146: vaaran maaran aani ei soi', 'tehtavat.js',
     "      if (apu && apu.soitaSanat) apu.soitaSanat([kannuAani('vaara1')]);\n", ""),
    ('P146: vaaran maaran aanen nimi vaara', 'tehtavat.js',
     "kannuAani('vaara1')", "kannuAani('vaara')"),
    ('P146: ohjeaani puuttuu', 'tehtavat.js',
     "  if (apu && apu.soitaOhje) apu.soitaOhje(kannuAani('1'));\n", "", 'PUHELIN'),
    ('P146: torjunta ei heilahda', 'tehtavat.js',
     "    n.classList.add('kannut__esine--torju');\n", ""),
    ('P146: kaato valuu yli (kaikki siirtyy)', 'tehtavat.js',
     "    var maara = Math.min(vesi[mista], mahtuu);", "    var maara = vesi[mista];"),
    ('P146: tyhjennys ei tyhjenna', 'tehtavat.js',
     "  function tyhjenna(i) {\n    if (ohi) return;\n    vesi[i] = 0;",
     "  function tyhjenna(i) {\n    if (ohi) return;"),
    ('P146: hana ensin ei tayta', 'tehtavat.js',
     "    if (valittu === 'hana') { tayta(i); return; }", "    if (valittu === 'hana') { valitse(i); return; }"),
    ('P146: valinta jaa paalle teon jalkeen', 'tehtavat.js',
     "    vesi[mihin] += maara;\n    valitse(null);", "    vesi[mihin] += maara;\n    valitse(mihin);"),
    ('P146: valittu kannu ei nay', 'tehtavat.js',
     "      n.nappi.classList.toggle('kannut__esine--valittu', valittu === i);\n", ""),
    ('P146: maara numerona', 'tehtavat.js',
     "      n.tyhjenna.disabled = ohi || !vesi[i];",
     "      n.tyhjenna.disabled = ohi || !vesi[i];\n      n.tyhjenna.textContent = 'Kaada tyhjäksi (' + vesi[i] + ')';"),
    # Marko 23.12.2026: «Mitta-astioiden kokoja ei muista tehtävää tehdessä.»
    ('P146: kannun tilavuus ei nay', 'tehtavat.js',
     "    n.appendChild(luku);\n", ""),
    ('P146: kannussa lukee vesimaara eika tilavuus', 'tehtavat.js',
     "      n.tyhjenna.disabled = ohi || !vesi[i];",
     "      n.tyhjenna.disabled = ohi || !vesi[i];\n      n.nappi.querySelector('.kannut__luku').textContent = desit(vesi[i]);"),
    ('P146: kulhon luku ei muutu', 'tehtavat.js',
     "    kulhoLuku.textContent = desit(kulhossa);\n", "    kulhoLuku.textContent = desit(0);\n"),
    ('P146: luku valuu astian ulkopuolelle', 'kalenteri.css',
     ".kannut__luku { position: absolute;", ".kannut__luku { position: static;"),
    # Marko 23.12.2026: «Laske sitä dl-merkintää alemmas ja ota pois tuo täyttöraja.»
    ('P146: tilavuus kannun ylareunassa', 'tehtavat.js',
     "    luku.style.top = osuus((k.vesi.yla + k.vesi.ala) / 2);", "    luku.style.top = tila.style.top;"),
    ('P146: tilavuudella on tayttoraja', 'kalenteri.css',
     ".kannut__luku { position: absolute;", ".kannut__luku { border-top: 2px solid #2a1a3e; position: absolute;"),
    ('P146: kulhon luku kulhon alapuolella', 'kalenteri.css',
     ".kannut__luku--kulho { left: 50%; top: 62%;", ".kannut__luku--kulho { left: 50%; top: 102%;"),
    ('P146: ruudunlukija ei saa maaraa', 'tehtavat.js',
     "k.nimi + ', ' + ((SANAT.maarat || [])[vesi[i]] || '')", "k.nimi"),
    ('P146: vesi lasin paalla', 'tehtavat.js',
     "    n.insertBefore(tila, n.firstChild);", "    n.appendChild(tila);"),
    ('P146: kannut eri mittakaavassa', 'tehtavat.js',
     "    paikkaK.style.flexGrow = String(k.mitat[0] / leveys);\n", ""),
    ('P146: vesialue vaarassa kohdassa', 'tarina.js', '"yla": 0.21', '"yla": 0.31'),
    ('P146: vesi ei nay', 'kalenteri.css',
     "  background: linear-gradient(#5db8ee, #2f8fd6); border-radius", "  border-radius"),
    ('P146: vesi ei nay kulhossa', 'kalenteri.css',
     ".kannut__kulho--vetta .kannut__kulhovesi { opacity: 1; }", ""),
    ('P146: kulhossa vetta alusta asti', 'kalenteri.css',
     "pointer-events: none; opacity: 0; transition: opacity .5s ease; }\n.kannut__pinta",
     "pointer-events: none; }\n.kannut__pinta"),
    ('P146: kannut toimivat valmiin tyon jalkeen', 'tehtavat.js',
     "    ohi = true;\n    valitse(null);\n    /* Kulho", "    valitse(null);\n    /* Kulho"),
    ('P146: tarina jatkuu ilman lasta (P57)', 'tehtavat.js',
     "    var jatko = lopeta(alue, function () {", "    valmis();\n    var jatko = lopeta(alue, function () {"),
    # Marko 23.12.2026: kulho kerää veden, neljä desiä kerralla on haaste.
    ('P146: osissa kaataminen ei kelpaa', 'tehtavat.js',
     "    if (haaste ? vesi[i] !== o.tavoite : kulhossa + vesi[i] > o.tavoite) {",
     "    if (vesi[i] !== o.tavoite) {"),
    ('P146: haasteessa kelpaa osissa', 'tehtavat.js',
     "    if (haaste ? vesi[i] !== o.tavoite : kulhossa + vesi[i] > o.tavoite) {",
     "    if (kulhossa + vesi[i] > o.tavoite) {"),
    ('P146: haastetta ei tarjota', 'tehtavat.js',
     "    } else if (!kerralla) { naytaHaaste(); }", "    }"),
    ('P146: haaste tarjotaan myos kerralla kaataneelle', 'tehtavat.js',
     "    } else if (!kerralla) { naytaHaaste(); }", "    } else { naytaHaaste(); }"),
    ('P146: kesken jaanyt haaste vie veden', 'tehtavat.js',
     "      ohi = true;\n      kulhossa = o.tavoite;\n", "      ohi = true;\n"),
    ('P146: kulhoa ei voi tyhjentaa', 'tehtavat.js',
     "    if (ohi) return;\n    kulhossa = 0;", "    if (ohi) return;"),
    ('P146: Jatka jaa haasteessa alapalkin alle', 'tehtavat.js',
     "    try { jatko.scrollIntoView({ block: 'nearest' }); } catch (x) {}\n", "", 'PUHELIN'),
    ('P146: haasteen teksti vaittaa kulhossa olevan vetta', 'tehtavat.js',
     "      teksti.textContent = VAST.haaste || '';   // kulho on nyt tyhjä\n", ""),
    ('P146: kulhon pinta ei nouse', 'tehtavat.js',
     "    pinta.style.top = (42 + puuttuu * 11) + '%';", "    pinta.style.top = '42%';"),
    ('P146: ruudunlukija ei saa kulhon maaraa', 'tehtavat.js',
     "      + ((SANAT.maarat || [])[kulhossa] || ''));", "      + '');"),
    ('P146: kulho ei jaa kuittaukseen (P77)', 'tehtavat.js',
     "    kulhoKehys.classList.add('sailyta');\n", ""),
    ('P146: repliikkia ei vieriteta nakyviin', 'tehtavat.js',
     "      try { kannuViesti.scrollIntoView({ block: 'nearest' }); } catch (x) {}\n", "", 'PUHELIN'),

    # ---- P146: luukku 24, todistekortit, lahja ja lyhty ----
    ('P146/24: vaara lokero kelpaa', 'tehtavat.js',
     '    if (valittuKortti.data.kysymys !== kysymys) {',
     '    if (false) {'),
    ('P146/24: vaara lokero ei heilahda', 'tehtavat.js',
     '      torju(lokero);\n',
     ''),
    ('P146/24: kortti ei puhu', 'tehtavat.js',
     "      soitaTodiste('todiste', i + 1);\n",
     ''),
    ('P146/24: kortin aani on edellisen', 'tehtavat.js',
     "      soitaTodiste('todiste', i + 1);",
     "      soitaTodiste('todiste', i);"),
    ('P146/24: kysymys ei puhu', 'tehtavat.js',
     "soitaTodiste('kysymys', i + 1); });",
     '});'),
    ('P146/24: todisteiden ohjeaani puuttuu', 'tehtavat.js',
     "    apu.soitaOhje('tehtava-' + nro2(",
     "    void ('tehtava-' + nro2(", 'koe=1&ruudut=1'),
    ('P146/24: vaara nimi kelpaa joulupukiksi', 'tehtavat.js',
     '      if (!v.oikein) {',
     '      if (false) {'),
    ('P146/24: vaaran nimen aani ei soi', 'tehtavat.js',
     "        soitaTodiste('tehtava', 'vaara');\n",
     ''),
    ('P146/24: nimet nakyvat heti', 'tehtavat.js',
     "  valintarivi.style.display = 'none';\n",
     ''),
    ('P146/24: nimet eivat tule', 'tehtavat.js',
     "    valintarivi.style.display = '';\n",
     ''),
    ('P146/24: ratkaisuun jaa toimivia nappeja', 'tehtavat.js',
     "          function (x) { x.disabled = true; });\n      });\n      n.classList.add('valinta--valittu');",
     "          function (x) { void x; });\n      });\n      n.classList.add('valinta--valittu');"),
    ('P146/24: todisteiden ratkaisu ei jaa kuittaukseen', 'tehtavat.js',
     "e('div', 'todisteet__kysymykset sailyta')",
     "e('div', 'todisteet__kysymykset')"),
    ('P146/24: kortti vaaraan kysymykseen datassa', 'tarina.js',
     '"kysymys": 3,\n       "rajaus": [\n        0,',
     '"kysymys": 2,\n       "rajaus": [\n        0,'),
    ('P146/24: oikea vastaus on Poksi', 'tarina.js',
     '"oikein": true',
     '"oikein": false'),
    ('P146/24: kortin rajaus jattaa tyhjan reunan', 'tehtavat.js',
     "'translate(' + (-r[0] * 100)",
     "'translate(' + (r[0] * 100 + 5)"),
    ('P146/24: jalkeen-kuva vasta lahjan jalkeen', 'tarina.js',
     '"jalkeenKuva": true',
     '"jalkeenKuva": false'),
    ('P146/24: paketti aukeaa kahdella', 'tehtavat.js',
     '    vaihe += 1;\n    kuva.src',
     '    vaihe += 2;\n    kuva.src'),
    ('P146/24: paketin kuva ei vaihdu', 'tehtavat.js',
     "    kuva.src = 'kuvat/' + KUVAT[vaihe];\n",
     ''),
    ('P146/24: toive ei piirry pakettiin', 'tehtavat.js',
     "      levitaPohjalle(pizza, apu.taytteet, apu.toive(), 17, 'lahja');\n",
     ''),
    ('P146/24: lahja ei puhu', 'tehtavat.js',
     "      apu.soitaSanat(['lahja-24-1']",
     "      void (['lahja-24-1']"),
    ('P146/24: lahjan aanesta puuttuvat taytteet', 'tehtavat.js',
     "        .concat(taytteet.length ? taytteet : ['taytteet/pelkka-pohja'],\n",
     "        .concat(\n"),
    ('P146/24: pelkka pohja ei ole toive', 'tehtavat.js',
     '    if (apu.toive()) {\n      var pizza',
     '    if (apu.toive() && apu.toive().length) {\n      var pizza'),
    ('P146/24: puuttuvaa toivetta ei kysyta', 'tehtavat.js',
     '    if (apu.toive()) {\n      var pizza',
     '    if (true) {\n      var pizza'),
    ('P146/24: tarina jatkuu lahjasta ilman lasta', 'tehtavat.js',
     '    lopeta(paikka, valmis, SANAT.jatka);\n  }\n\n  function avattu',
     '    valmis();\n  }\n\n  function avattu'),
    ('P146/24: taytevalitsin jaa nakyviin', 'tehtavat.js',
     '      paikka.removeChild(valitsin);\n',
     "      valitsin.className = 'lahja__valitsin sailyta';\n"),
    ('P146/24: lahja ei jaa kuittaukseen', 'tehtavat.js',
     "e('div', 'lahja sailyta')",
     "e('div', 'lahja')"),
    ('P146/24: pizza paketin ulkopuolella', 'kalenteri.css',
     '  left: 47%;\n  top: 50%;',
     '  left: 95%;\n  top: 50%;'),
    ('P146/24: lopetus soittaa koukun', 'aani.js',
     "    if (paiva === 24) return 'luukku-24-loppu';\n",
     ''),
    ('P146/24: lyhty palaa luukun 24 jalkeen', 'kalenteri.css',
     '.lyhty.lyhty--sammunut .lyhty__kuva--palava,.lyhty.lyhty--sammunut .lyhty__hehku{opacity:0;animation:none}',
     ''),
    ('P146/24: lyhty sammuu liian aikaisin', 'kalenteri.js',
     'tila.koetut.indexOf(24) >= 0;',
     'tila.koetut.indexOf(23) >= 0;'),
    # P147 (Marko 24.12.2026): kortit sekaisin, kaiuttimet, runsas pizza, vaara lause pois.
    ('P147/24: kortit kysymysten jarjestyksessa', 'tehtavat.js',
     "  var jarjestys = o.jarjestys || kortit.map(", "  var jarjestys = kortit.map("),
    ('P147/24: kaiutin puuttuu kysymyksesta', 'tehtavat.js',
     "    rivi.appendChild(kuuntele);\n", ""),
    ('P147/24: kaiutin soittaa vaaran kysymyksen', 'tehtavat.js',
     "|| 24) + '-' + (i + 1));\n      }\n    });\n    rivi.appendChild(kuuntele);",
     "|| 24) + '-' + i);\n      }\n    });\n    rivi.appendChild(kuuntele);"),
    ('P147/24: kaiutin on mykka, kun kertoja on pois', 'kalenteri.js',
     "      return lapsiSoitto(function () { NorsuAani.avaa(); return NorsuAani.soita(nimi); });",
     "      if (!tila.aani) return false;\n      return lapsiSoitto(function () { NorsuAani.avaa(); return NorsuAani.soita(nimi); });"),
    ('P147/24: kaiutin jaa ratkaisuun', 'kalenteri.css',
     ".todisteet__kuuntele:disabled { display: none; }\n", ""),
    ('P147/24: yksi pala taytetta kohti', 'tehtavat.js',
     "var LAHJAN_PALAT = 8;", "var LAHJAN_PALAT = 1;"),
    ('P147/24: paketissa tehty pizza jaa tyhjaksi', 'tehtavat.js',
     "        levitaPohjalle(oma, apu.taytteet, toive, 17, 'lahja');\n", ""),
    ('P147/24: lahjan palat reunan yli', 'tehtavat.js',
     "  if (lahja) maxSade = 37.5 - koko * 1.1 / 2;\n", "  if (lahja) maxSade = 37.5;\n"),
    ('P147/24: lahjan palat samankokoisia', 'tehtavat.js',
     "    var oma = lahja ? koko * (0.9 + 0.2 * arpa(siemen + i * 19)) : koko;", "    var oma = koko;"),
    ('P147/24: vasta tehtya pizzaa «toivoit jo toisena paivana»', 'tehtavat.js',
     "    var toivottu = !vastaTehty && ", "    var toivottu = "),
    ('P147/24: uudelleen avattu luukku vaittaa toivotuksi', 'tehtavat.js',
     "    var toivottu = !vastaTehty && !!apu.toiveLuukusta2 && apu.toiveLuukusta2();", "    var toivottu = !vastaTehty;"),
    ('P147/24: toiveen alkupera aina luukku 2', 'kirja.js',
     "        lapsi.toiveLuukusta2 = !!(oma.l && oma.l.paiva === 2);", "        lapsi.toiveLuukusta2 = true;", 'KIRJA'),
    ('P147/24: kirjan kaiutin ei soi', 'kirja.js',
     "        return NorsuAani.soita(nimi);\n      },", "        return false;\n      },", 'KIRJA'),
    ('P146/24: luukun 24 haarat eivat osu (vartija)', 'kalenteri.js',
     '        todisteMitattu = true;\n',
     ''),

    # ---- P139 (21.12., korjaa P129:n): vaihekuva vaihtuu vasta kaanteen jalkeen ----
    # Vaihe nakyy, kun luukku `alkaen - 1` on koettu. P129:n rajat (22 ja 23)
    # vaihtoivat taustan jo pimeimman paivan (luukku 21) jalkeen. Ne
    # kaatavat itsetestin kohdan 4 (`kalenteri.js`).
    ('P139: Pahvin sydan alkaa taas luukusta 22 (P129)',
     'tarina.js',
     '   "alkaen": 23,',
     '   "alkaen": 22,'),
    ('P139: Sydan heraa alkaa taas luukusta 23 (P129)',
     'tarina.js',
     '   "alkaen": 24,',
     '   "alkaen": 23,'),

    # ---- P-lokin tilakatsaus 21.12.: kolme valiin jaanytta korjausta ----
    # Jokainen naista oli vain lokissa tai HTML-kommentissa, eika mikaan
    # vaite kaatunut, kun korjaus puuttui. Nyt kukin kaataa oman vaitteensa.
    # P46: ruututekstissa ei ajatusviivaa (napit ja palaute joka askeleella).
    ('P46: luukun 1 «En löydä» -napissa taas ajatusviiva',
     'tehtavat.js',
     "raahaamalla.'));\n\n"
     "  var apunappi = e('button', 'nappi nappi--kevyt', "
     "'En löydä, näytä mistä etsiä');",
     "raahaamalla.'));\n\n"
     "  var apunappi = e('button', 'nappi nappi--kevyt', "
     "'En löydä \u2014 näytä mistä etsiä');"),
    ('P46: luukun 4 palautteessa taas ajatusviiva',
     'tehtavat.js',
     "kerro(palaute, 'Vedä pala pizzaan tai napauta ensin palaa ja sitten pizzaa.');",
     "kerro(palaute, 'Vedä pala pizzaan \u2014 tai napauta palaa ja sitten pizzaa.');"),
    # P22: Tekijät-laatikon toinen rivi on kertoja.
    ('P22: Kertoja-rivi puuttuu Tekijöistä',
     'index.html',
     '    <p><strong>Kertoja:</strong> Marko Blomqvist</p>\n',
     ''),
    # P35 kohta 1: Basson kirje joulupukille on kortti, ei pelkka kursiivi.
    ('P35: Basson kirje on taas pelkkää kursiivia',
     'kalenteri.css',
     '.tarina em{display:block;',
     '.tarina em{display:inline;'),
    ('P35: kirjekortti ei ole kallellaan',
     'kalenteri.css',
     'color:#5c5349;font-style:italic;transform:rotate(-1.2deg)}',
     'color:#5c5349;font-style:italic}'),

    # ---- P10: «Lue tarina» -kuvakirja (Marko 21.12.2026) ----
    # Kirja on oma sivu (kirja.html + kirja.js), ja sen itsetesti ajetaan
    # kyselylla KIRJA. Jokainen saanto alla on kirjan oma vaite.
    ('P10: kirja näyttää avaamattomat luukut',
     'kirja.js',
     'return J.avautunut(l.paiva, lapsi.avatut);',
     'return true;', 'KIRJA'),
    ('P10: koettu luukku ei näytä lapsen omaa kuittausta',
     'kirja.js',
     'var t = oma ? o.kuittaus : (o.kuittausApu || o.kuittaus);',
     'var t = o.kuittausApu || o.kuittaus;', 'KIRJA'),
    ('P10: «Tarina jatkuu.» näkyy kirjassa',
     'kirja.js',
     'if (!t || t === J.TYHJA_KUITTAUS) return null;',
     'if (!t) return null;', 'KIRJA'),
    ('P10: jälkeen-kuva jokaisen vuoron perässä',
     'kirja.js',
     'if (i === viimeinen && l.kuvaJalkeen) {',
     'if (l.kuvaJalkeen) {', 'KIRJA'),
    ('P18: kirjan koukku ei ole luukun lopussa',
     'kirja.js',
     "        kirjoita(k, o.html);\n        a.teksti.appendChild(k);",
     "        kirjoita(k, o.html);\n        a.teksti.insertBefore(k, a.teksti.firstChild);",
     'KIRJA'),
    ('P55: kirjan otsikossa ei ole luukkutunnusta',
     'kirja.js',
     "tunnus.textContent = 'Luukku ' + l.paiva + ':';",
     "tunnus.textContent = l.paiva + '.';", 'KIRJA'),
    ('P10: paikkamerkki jää kirjassa korvaamatta',
     'kirja.js',
     'd.innerHTML = J.korvaa(html, lapsi.toive, lapsi.lauseke);',
     'd.innerHTML = html;', 'KIRJA'),
    ('P10: kirjan tuloste näyttää vain yhden sivun',
     'kirja.html',
     '.kirjasivu{display:block !important;break-before:page;',
     '.kirjasivu{break-before:page;', 'KIRJA'),
    ('P10: luukku ei ala tulosteessa omalta sivultaan',
     'kirja.html',
     '.kirjasivu{display:block !important;break-before:page;',
     '.kirjasivu{display:block !important;', 'KIRJA'),
    ('P10: kalenteri.css piilottaa kirjan tulosteesta',
     'kirja.html',
     '    body > main.kirja{display:block !important}\n',
     '', 'KIRJA'),
    ('P10: kirjan selausnapit tulostuvat',
     'kirja.html',
     '    .kirja__paluu,.kirja__selaus,.kirja__toiminnot,',
     '    .kirja__paluu,.kirja__toiminnot,', 'KIRJA'),
    ('P10: kirjan ääni ei katkea sivua vaihdettaessa',
     'kirja.js',
     '    if (i !== nyt) { suljeTehtava(); lopetaAani(); }\n',
     '    if (i !== nyt) suljeTehtava();\n', 'KIRJA'),
    ('P36: kirjan luukun 2 täytteet eivät soi',
     'kirja.js',
     'taytteet.length ? taytteet : null));',
     'null));', 'KIRJA'),
    ('P10: kirja lukee lapsen tiedot kokeessa',
     'kirja.js',
     'if (KOE) return oletus;',
     '', 'KIRJA'),
    # Marko 23.12.2026: luukku on aukeama, ja tehtävän voi tehdä kirjassa.
    ('KIRJA: tehtävä jää auki sivua vaihdettaessa', 'kirja.js',
     '    if (i !== nyt) { suljeTehtava(); lopetaAani(); }\n',
     '    if (i !== nyt) lopetaAani();\n', 'KIRJA'),
    ('KIRJA: kuva ei ole tekstin vieressä', 'kirja.html',
     '.aukeama{display:grid;', '.aukeama{', 'KIRJA'),
    ('KIRJA: kuva ei pysy näkyvissä', 'kirja.html',
     '.aukeama__kuvat{position:sticky;top:16px;', '.aukeama__kuvat{', 'KIRJA'),
    ('KIRJA: kuva ei mahdu ruutuun', 'kirja.html',
     'width:min(100%, calc((var(--kuvakorkeus) - 46px) / 3))}', 'width:100%}', 'KIRJA'),
    ('KIRJA: kuvapalsta ei seuraa ruudun korkeutta', 'kirja.html',
     '--vasen:min(48%, calc(var(--kuvakorkeus) * 2 / 3 + 44px));', '--vasen:60%;', 'KIRJA'),
    ('KIRJA: selausnapit karkaavat aukeaman alle', 'kirja.html',
     '.kirja__selaus{position:sticky;bottom:0;', '.kirja__selaus{', 'KIRJA'),
    ('KIRJA: tehtävät puuttuvat sivulta', 'kirja.html',
     '<script src="tehtavat.js', '<script data-x="tehtavat.js', 'KIRJA'),
    # Marko 23.12.2026: soitin ja kelaus myös kirjaan.
    ('KIRJA: soitin ei näy soiton aikana', 'kirja.js',
     '    soitinEl.hidden = !soi;', '    soitinEl.hidden = true;', 'KIRJA'),
    ('KIRJA: ura kattaa vain soivan raidan', 'kirja.js',
     'if (kaikki && yht > 0) return', 'if (false) return', 'KIRJA'),
    ('KIRJA: kelaus vaihtaa raidan mutta ei kohtaa', 'kirja.js',
     'soitaRaidasta(soitto.l, p.raita, p.kohta);', 'soitaRaidasta(soitto.l, p.raita, 0);', 'KIRJA'),
    ('KIRJA: kelaus aloittaa aina luukun alusta', 'kirja.js',
     'soitaRaidasta(soitto.l, p.raita, p.kohta);', 'soitaRaidasta(soitto.l, 0, p.kohta);', 'KIRJA'),
    ('KIRJA: nuppi ei seuraa sormea', 'kirja.js',
     'var sij = veto !== null ? veto * t.kesto : t.sijainti;', 'var sij = t.sijainti;', 'KIRJA'),
    ('KIRJA: nuoli uralla kääntää sivun', 'kirja.js',
     '    ev.preventDefault();          // muuten nuoli kääntäisi sivun\n', '', 'KIRJA'),
    # Marko 23.12.2026: tehtävien kuvat houkuttelevat tekemään ne.
    ('KIRJA: kannut ovat kortissa samankokoiset', 'kirja.html',
     '.kutsu__pieni{transform:scale(.8);', '.kutsu__pieni{', 'KIRJA'),
    ('KIRJA: tehtävältä puuttuu kutsukuva', 'kirja.js',
     "    jako: ['luukku-08-pala'],\n", '', 'KIRJA'),
    ('KIRJA: kutsukuvan tiedostoa ei ole', 'kirja.js',
     "jako: ['luukku-08-pala']", "jako: ['luukku-08-palat']", 'KIRJA'),
    # Marko 23.12.2026: «mahd vähän tekstiä napeissa».
    ('KIRJA: kuuntelunapissa on teksti', 'kirja.js',
     "    n.innerHTML = J.kuvake(nimi);\n", "    n.textContent = selite;\n", 'KIRJA'),
    ('KIRJA: kuvakenapilla ei ole nimeä', 'kirja.js',
     "    n.setAttribute('aria-label', selite);\n", '', 'KIRJA'),
    ('KIRJA: kuuntelun kuvake ei vaihdu taukoon', 'kirja.js',
     ": (NorsuAani.tauolla() ? 'jatka' : 'tauko')", ": 'kaiutin'", 'KIRJA'),
    ('KIRJA: palaa tarinaan ei sulje tehtävää', 'kirja.js',
     "    a.kohta.lastChild.remove();\n", '', 'KIRJA'),
    ('KIRJA: kertoja puhuu tehtävän päällä', 'kirja.js',
     "kuunteli: soitossa === l.paiva };\n    lopetaAani();\n", "kuunteli: soitossa === l.paiva };\n", 'KIRJA'),
    ('KIRJA: kertoja ei jatka tehtävän jälkeen', 'kirja.js',
     '      if (oma.kuunteli) soitaLuukku(l, i + 1);\n', '', 'KIRJA'),
    ('KIRJA: kertoja aloittaa luukun alusta tehtävän jälkeen', 'kirja.js',
     'soitaRaidasta(l, osa ? luukunAanet(l).alut[osa] : 0, 0);', 'soitaRaidasta(l, 0, 0);', 'KIRJA'),
    ('KIRJA: tehdyn tehtävän jälkeen ei ole kaiutinta', 'kirja.js',
     '      jalki.appendChild(jatkoNappi(l, i));\n', '', 'KIRJA'),
    ('KIRJA: rastin jälkeen ei ole kaiutinta', 'kirja.js',
     "    if (!lepo.querySelector('.kirjavuoro__jatka')) lepo.appendChild(jatkoNappi(a.l, a.i));\n", '', 'KIRJA'),
    ('KIRJA: jatkokaiutin näkyy kertojan puhuessa', 'kirja.js',
     'n.hidden = soitossa === paiva\n        || ', 'n.hidden = ', 'KIRJA'),
    ('KIRJA: nuoli kääntää sivun kesken tehtävän', 'kirja.js',
     "    if (ev.defaultPrevented || (ev.target.closest && ev.target.closest('.kirjavuoro .vuoro'))) return;\n", '', 'KIRJA'),
    ('KIRJA: toive ei päivity tarinaan', 'kirja.js',
     "oma.l.paiva === 2);\n        paivitaTekstit();\n", "oma.l.paiva === 2);\n", 'KIRJA'),
    ('KIRJA: toive tallentuu laitteelle', 'kirja.js',
     "        lapsi.toive = arvot.slice();\n",
     "        lapsi.toive = arvot.slice(); localStorage.setItem(J.AVAIN + '-toivepizza', '[]');\n", 'KIRJA'),
    ('KIRJA: tehtäväpaneeli tulostuu paperille', 'kirja.html',
     '    .kirjavuoro > .vuoro{display:none !important}\n', '', 'KIRJA'),
    ('KIRJA: tehty tehtävä ei tiivisty', 'kirja.js',
     '      J.tiivistaVuoro(kaari, kuittausTeksti, kuvaus);\n', '', 'KIRJA'),
    ('P10: selaus jättää edellisen sivun näkyviin',
     'kirja.js',
     "    sivut[nyt].classList.remove('kirjasivu--nyt');\n",
     '', 'KIRJA'),
    ('P10: kannen osoitteessa on tunniste',
     'kirja.js',
     "history.replaceState(null, '', i === 0\n          ? location.pathname + location.search : '#' + s.id);",
     "history.replaceState(null, '', '#' + s.id);", 'KIRJA'),
    ('P10: kirja kirjoittaa laitteelle',
     'kirja.js',
     '    nyt = i;\n    var s = sivut[i];',
     "    nyt = i;\n    try { localStorage.setItem(J.AVAIN + '-kirja', String(i)); } catch (e) {}\n    var s = sivut[i];",
     'KIRJA'),
    ('E6: kirjan kyltti ei seuraa kuvan kokoa',
     'kirja.html',
     'position:relative;container-type:inline-size;',
     'position:relative;', 'KIRJA'),
    ('P10: tulosteen kuvat jäävät webp:ksi (145 Mt / 22 luukkua)',
     'kirja.js',
     '        jono = jono.then(function () { return jpegiksi(k); });',
     '        jono = jono.then(function () { return null; });', 'KIRJA'),
    ('P10: tulosteen kuva on PNG eikä JPEG',
     'kirja.js',
     "var d = c.toDataURL('image/jpeg', JPEG_LAATU);",
     "var d = c.toDataURL('image/png');", 'KIRJA'),
    ('P10: läpinäkyvä otsikkokuva muuttuu tulosteessa mustaksi',
     'kirja.js',
     "        if (!k.closest('.kirjasivu__kuvakaari')) return null;\n",
     '', 'KIRJA'),
    ('E1: valikosta puuttuu «Lue tarina»',
     'kalenteri.js',
     '    lapsi.appendChild(kirja);\n',
     ''),
    ('E1: «Lue tarina» on alleviivattu tekstilinkki',
     'kalenteri.css',
     'a.valikko__lapsinappi{text-decoration:none}\n',
     ''),

    # ---- Luukku 15: valitse, sitten kohde — tai veda (Marko 15.12.2026) ----
    # 📐 Vanhassa saannossa palan napautus poisti sen, ja 2–3 palaa peitti
    #    lautasen: kolmatta palaa ei saanut juuri millaan.
    ('L15 (Marko 15.12.): palan napautus lautasella poistaa taas',
     'tehtavat.js',
     "      if (jaetut[nro] > 0) { valittu = nro; piirra(); return; }",
     "      if (jaetut[nro] > 0) { jaetut[nro] -= 1; piirra(); return; }"),
    ('L15 (Marko 15.12.): tyhja lautanen tuo palan ilman valintaa (kaksi merkitysta yhdelle napautukselle)',
     'tehtavat.js',
     "      kerro(palaute, o.vastaukset.ensinPala || o.vastaukset.alku || '');",
     "      siirra(-1, nro); piirra();"),
    ('L15 (Marko 15.12.): valittu pala ei liiku napautettuun lautaseen',
     'tehtavat.js',
     "        kohteeseen(nro);\n        return;",
     "        valittu = null; piirra();\n        return;"),
    ('L15 (Marko 15.12.): valittu pala ei erotu',
     'tehtavat.js',
     "      if (tamaValittu) pk.classList.add('kiila--valittu');",
     ""),
    ('L15 (Marko 15.12.): poyta madaltuu kun pala lahtee',
     'kalenteri.css',
     ".poyta--jako { min-height: 91px; align-content: flex-start; }",
     "",
     'PUHELIN'),
    ('L15: palan koko ei seuraa palamaaraa (lautanen venyy soikeaksi)',
     'tehtavat.js',
     "      n.setAttribute('data-n', String(jaetut[nro]));   // palan koko CSS:ssa",
     "",
     'PUHELIN'),
    ('L15: palat kiintean kokoisia lautasella (lautanen venyy soikeaksi)',
     'kalenteri.css',
     ".lautanen .kiila { width: min(36px, calc((100% - 6px) / 2)); height: auto; aspect-ratio: 1; }",
     "",
     'PUHELIN'),
    ('L15 (Marko 15.12.): palaa ei voi vetaa',
     'tehtavat.js',
     "    if (ohi || ev.button > 0) return;\n    veto = {",
     "    return;\n    veto = {"),

    # ---- P117 kohta 1: luukku 15 on seitseman palan jako ----
    # ⚠️ Tasaisuus VAIN tasattavilta: jos sita vaaditaan kaikilta, seitseman
    #    palaa ei mene kolmelle lautaselle ja tehtava on ratkaisematon.
    ('P117: tasaisuutta vaaditaan kaikilta lautasilta',
     'tehtavat.js',
     "    var t = tasattavat();",
     "    var t = jaetut;"),

    # Oivallus on se kolmas lautanen: ilman hehkua mikaan ei kutsu siihen.
    ('P117: Pahvin lautanen ei hehku koskaan',
     'tehtavat.js',
     "      n.classList.toggle('lautanen--hehkuu', !!(vihje && LAUTASET[nro].polyinen));",
     "      n.classList.toggle('lautanen--hehkuu', false);"),

    # Hehku ei saa syttya liian aikaisin: silloin se ei ole oivallus vaan ohje.
    ('P117: Pahvin lautanen hehkuu heti alusta',
     'tehtavat.js',
     "    var vihje = (tasan() && tasattavat()[0] > 0 && jaljella === 1) || apuNaytetty;",
     "    var vihje = true;"),

    ('P117: lautasten nimet katoavat',
     'tehtavat.js',
     "    if (tiedot.nimi) kehys.appendChild(e('span', 'lautaspaikka__nimi', tiedot.nimi));",
     "    if (false) kehys.appendChild(e('span', 'lautaspaikka__nimi', tiedot.nimi));"),

    # ---- P118: nelja kierrosta, alin rivi ennen koko seinaa ----
    ('P118: koko seinan kierros himmentaa rivit',
     'tehtavat.js',
     "      el.classList.toggle('viivat__rivi--himmea', !r.kaikki && i !== kierros);",
     "      el.classList.toggle('viivat__rivi--himmea', i !== kierros);"),

    ('P118: luku karkaa laudan ulkopuolelle',
     'tehtavat.js',
     "    el.style.left = (typeof r.lukuX === 'number' ? r.lukuX : X2 - 14) + '%';",
     "    el.style.left = (typeof r.lukuX === 'number' ? r.lukuX + 60 : X2 - 14) + '%';"),

    # ---- P116: rikkinainen kuva on vika ----
    # ⚠️ TASMALLEEN SE VIKA JONKA MARKO NAKI: pääte liitetään nimeen, joka
    #    kantaa sen jo (`tarina.py` antaa sen) → `.webp.webp` → harmaa
    #    lauta. Mikaan muu vartija ei nay tata: osoite on kelvollinen
    #    merkkijono, mikaan ei kaadu, konsoli on tyhja.
    ('P116: seinakuvan nimeen liitetaan paate toiseen kertaan',
     'tehtavat.js',
     "  seina.src = 'kuvat/' + (/\\.webp$/.test(seinaNimi) ? seinaNimi : seinaNimi + '.webp');",
     "  seina.src = 'kuvat/' + seinaNimi + '.webp';"),

    # Sama luokka toisessa kohdassa: luukun 4 nupin kuva.
    ('P116: luukun 4 nupin kuva osoittaa olemattomaan tiedostoon',
     'tehtavat.js',
     "  nuppi.src = 'kuvat/' + o.nuppikuva;",
     "  nuppi.src = 'kuvat/' + o.nuppikuva + '.webp';"),

    # ---- P115: tarinakuva naytetaan kokonaan ----
    ('P115: paivakuva rajataan coverilla',
     'kalenteri.css',
     "  max-height:62vh;object-fit:contain;cursor:zoom-in}",
     "  max-height:62vh;object-fit:cover;cursor:zoom-in}"),

    ('P115: paivakuva saa min-heightin, joka pakottaa rajauksen',
     'kalenteri.css',
     ".paivakuva{display:block;width:auto;max-width:100%;height:auto;",
     ".paivakuva{display:block;width:100%;height:auto;min-height:54vh;"),

    # ⚠️ `PUHELIN` eika oletus: jatko-ruutu syntyy VAIN ruututilassa, ja
    #    `koe=1` ajaa tavallisen kavelyn. Mutaatio meni lapi kahdesti,
    #    ennen kuin huomasin etten ajanut sita siella missa kuva on.
    ('P115: jatkokuva rajataan nelioksi',
     'kalenteri.css',
     "  max-height:62vh;object-fit:contain}",
     "  max-height:46vh;object-fit:cover}",
     'PUHELIN'),

    # ---- PINOT20: luukun 20 pinot ja kysymys (Marko 20.12.2026) ----
    # «puuttuu rakenne, jonka avulla ratkaisija tietaisi, etta paljonko
    # niita pizzoja on jo tehty ja mika voi olla maksimimaara» · «Lisaa
    # kysymys» · «tuon =10 jattaisin pois». Kavelija ajaa kaikkien 45
    # pizzan tien omassa piilopaikassaan ja vastauksen tien vuorossa.
    ('PINOT20: pizza menee jalkimmaisen taytteen pinoon',
     'tehtavat.js',
     "    var i = Math.min(a, b);\n    var pp = pinoPizza(i, Math.max(a, b));",
     "    var i = Math.max(a, b);\n    var pp = pinoPizza(i, Math.min(a, b));"),
    ('PINOT20: parin pinot vaihtavat paikkaa',
     'tehtavat.js',
     "    for (var i = 0; i < (N - 2) / 2; i++) r.push([i, N - 2 - i]);",
     "    for (var i = 0; i < (N - 2) / 2; i++) r.push([N - 2 - i, i]);"),
    # Marko 20.12.: «Pitäiskö tuo kala ottaa kokonaan pois hämäämästä tuosta
    # rivistä, koska siihen ei tule mitään.»
    ('PINOT20: aina tyhja kalapino palaa',
     'tehtavat.js',
     "    if (N % 2 === 0) r.push([(N - 2) / 2]);",
     "    if (N % 2 === 0) r.push([(N - 2) / 2, N - 1]);"),
    ('PINOT20: yksinainen pino vie parin leveyden',
     'tehtavat.js',
     "    return 'minmax(0,' + g.length + 'fr)';",
     "    return 'minmax(0,2fr)';"),
    ('PINOT20: taytteen nimi pinon alle',
     'tehtavat.js',
     "      sarake.appendChild(luku);\n",
     "      sarake.appendChild(luku);\n      sarake.appendChild(e('span', '', T[i].nimi));\n"),
    ('PINOT20: vaara luku kelpaa',
     'tehtavat.js',
     "    } else if (Number(v) === KAIKKI) {",
     "    } else if (Number(v) >= 40) {"),
    ('PINOT20: oikea vastaus ei lukitse taytteita',
     'tehtavat.js',
     "      vastaa.disabled = true;\n      lukitse();",
     "      vastaa.disabled = true;\n      jatka.style.display = '';"),
    ('PINOT20: liian pienesta luvusta ei kerrota tehtyja',
     'tehtavat.js',
     "    } else if (Number(v) < maara) {",
     "    } else if (Number(v) < 0) {"),
    ('PINOT20: Poksin vastaus jaa taytteiden alle',
     'tehtavat.js',
     "      kerroKohdassa(kysymys, V.toisin || 'Poksi sai eri luvun.');",
     "      kerroKohdassa(taytteet, V.toisin || 'Poksi sai eri luvun.');"),
    ('PINOT20: Enter ei vastaa',
     'tehtavat.js',
     "    if (ev.key === 'Enter') { ev.preventDefault(); tarkista(); }",
     "    if (ev.key === 'Enteri') { ev.preventDefault(); tarkista(); }"),
    ('PINOT20: kaikki 45 eivat vie maaliin',
     'tehtavat.js',
     "    if (maara >= KAIKKI) {",
     "    if (maara > KAIKKI) {"),
    ('PINOT20: kysymys jaa kaikkien pizzojen jalkeen',
     'tehtavat.js',
     "      kysymys.remove();\n",
     ""),
    ('PINOT20: jo tehty pizza ei nayta missa se on',
     'tehtavat.js',
     "      valahda(tehdyt[k], 'pohja--loytyi');\n",
     ""),
    # Marko 20.12.: «Sen näkee kyllä, että niissä on eri täytteitä, mutta
    # mitä, niin sitä ei erota.»
    ('PINOT20: parin kuva pinossa pieni',
     'tehtavat.js',
     "    [[T[i], 28, 36], [T[k], 66, 48]].forEach(function (x) {",
     "    [[T[i], 28, 36], [T[k], 66, 24]].forEach(function (x) {"),
    ('PINOT20: parin kuva jaa seuraavan pizzan alle',
     'tehtavat.js',
     "    [[T[i], 28, 36], [T[k], 66, 48]].forEach(function (x) {",
     "    [[T[k], 28, 36], [T[i], 66, 48]].forEach(function (x) {"),
    ('PINOT20: pinot eivat jaa kuittaukseen (P77)',
     'tehtavat.js',
     "  var tuotos = e('div', 'parit sailyta');",
     "  var tuotos = e('div', 'parit');"),
    ('PINOT20: pinon korkeutta ei varata',
     'kalenteri.css',
     "  display:flex;flex-direction:column-reverse;align-items:center}",
     "  display:flex;flex-direction:column-reverse;align-items:center;aspect-ratio:auto}"),
    ('PINOT20: valmiina vain repliikki naytetaan, Jatka jaa piiloon',
     'tehtavat.js',
     "    try { (ohi ? rivi : palaute).scrollIntoView({ block: 'nearest' }); } catch (x) {}",
     "    try { palaute.scrollIntoView({ block: 'nearest' }); } catch (x) {}",
     'PUHELIN'),
    ('PINOT20: Jatka vieritetaan alapalkin alle',
     'kalenteri.css',
     ".arkki--ruudut .parit ~ .vuoro__apu{scroll-margin-bottom:100px}",
     ".arkki--ruudut .parit ~ .vuoro__apu{scroll-margin-bottom:0}",
     'PUHELIN'),
    # Marko 20.12.: «Pizza voisi vaikka suurentua ja mennä animaatiolla
    # pinoon ja sitten pienentyä sinne kokoon.»
    ('PINOT20: uusi pizza ei lenna',
     'tehtavat.js',
     "    if (!pp.animate || (apu.rauhallinen && apu.rauhallinen())) return;",
     "    return;"),
    ('PINOT20: lento laskeutuu ohi pinon pizzan',
     'tehtavat.js',
     "    var tx = p.left - a.left, ty = p.top - a.top;",
     "    var tx = p.left - a.left, ty = p.top - a.top - 30;"),
    ('PINOT20: lento liian nopea nahda',
     'tehtavat.js',
     "  var LENTO = 1500;",
     "  var LENTO = 500;"),
    ('PINOT20: iso pizza ei pysahdy nakyviin',
     'tehtavat.js',
     "opacity: 1, offset: 0.55, easing",
     "opacity: 1, offset: 0.25, easing"),
    ('PINOT20: pinon pizza nakyy ennen laskeutumista',
     'tehtavat.js',
     "    pp.classList.add('parit__odottaa');\n",
     ""),
    ('PINOT20: pinon pizza ei tule nakyviin laskeutuessa',
     'tehtavat.js',
     "    pp.classList.remove('parit__odottaa');\n",
     ""),
    ('PINOT20: Jatka kesken lennon jattaa pizzan piiloon',
     'tehtavat.js',
     "    lennot.forEach(function (x) { laskeudu(x[0], x[1]); });\n",
     ""),

    # ---- P114: parit korvasi luukun 20 tilaukset ----
    # ⚠️ Tama todistaa, ETTEI kaannetty vartija ole tyhja: `parit` on nyt
    #    kalenterissa, joten sen mittaamatta jaaminen ON virhe. Ilman tata
    #    «!kalenterissa(...) || mitattu» nayttaisi vartijalta myos silloin,
    #    kun se ei vartioi mitaan.
    ('P114: pari-tehtavan vartija on tyhja luukussa 20',
     'kalenteri.js',
     "      paritMitattu = true;",
     "      paritMitattu = false;"),

    # ---- P111: luukun 14 viivatehtava ----
    ('P111: muita rivaja ei himmenneta',
     'tehtavat.js',
     "      el.classList.toggle('viivat__rivi--himmea', !r.kaikki && i !== kierros);",
     "      el.classList.toggle('viivat__rivi--himmea', false);"),

    ('P111: kysyttya rivia ei korosteta',
     'tehtavat.js',
     "      el.classList.toggle('viivat__rivi--valittu', !r.kaikki && i === kierros);",
     "      el.classList.toggle('viivat__rivi--valittu', false);"),

    ('P111: kolmannella kierroksella himmennetaan yha',
     'tehtavat.js',
     "      el.classList.toggle('viivat__rivi--valittu', !r.kaikki && i === kierros);\n"
     "      el.classList.toggle('viivat__rivi--himmea', !r.kaikki && i !== kierros);",
     "      el.classList.toggle('viivat__rivi--valittu', i === kierros);\n"
     "      el.classList.toggle('viivat__rivi--himmea', i !== kierros);"),

    ('P111: palaute kertoo oikean luvun',
     'tehtavat.js',
     "      kerro(palaute, s.vaara || 'Ei ihan. Laske uudelleen.');",
     "      kerro(palaute, 'Oikea luku on ' + r.vastaus + '.');"),

    ('P111: vaara vastaus jaa painettavaksi',
     'tehtavat.js',
     "      vaaria += 1;\n      nappi.disabled = true;",
     "      vaaria += 1;"),

    ('P111: oikea luku ei jaa nakyviin',
     'tehtavat.js',
     "    luvut[kierros].classList.add('viivat__luku--nakyy');",
     "    luvut[kierros].classList.remove('viivat__luku--nakyy');"),

    # ---- P110 (Marko 12.12. klo 22.45): ei emojeita kayttoliittymassa ----
    ('P110: kaynnistysnappi on ▶-merkki eika kuvake',
     'tehtavat.js',
     "  aja.innerHTML = kuvakeKolmio();",
     "  aja.textContent = '▶';"),

    ('P110: «Ohita tehtava» leikkautuu kortin alareunaan',
     'tehtavat.js',
     "    var apuRivi = kortti13 && kortti13.querySelector('.vuoro__apu');",
     "    var apuRivi = null;",
     'PUHELIN'),

    ('P110: kolmio ajautuu erilleen kalenteri.js:n kolmiosta',
     'tehtavat.js',
     "var KOLMIO_D = 'M8.4 5.6 18 12l-9.6 6.4z';",
     "var KOLMIO_D = 'M7 5 19 12l-12 7z';"),

    ('P101e: repliikki jaa laudalle napautuksen jalkeen',
     'tehtavat.js',
     "  kehys.addEventListener('click', function () { vaikene(); }, true);",
     "  kehys.addEventListener('click', function () { /* ei mitaan */ }, true);"),

    ('P101e: ▶-napilta puuttuu nimi',
     'tehtavat.js',
     "  aja.setAttribute('aria-label', s.aja || 'Käynnistä');",
     "  aja.setAttribute('aria-label', '');"),

    ('P101d: tormayskuva jaa laatan kokoiseksi',
     'kalenteri.css',
     ".ohjelmointi__robo--isku{z-index:4;\n"
     "  transform:translate(-50%,-50%) scale(1.8);",
     ".ohjelmointi__robo--isku{z-index:4;\n"
     "  transform:translate(-50%,-50%) scale(1);"),

    ('P113: ruututeksti ajautuu aanitteesta',
     'tehtavat.js',
     "        ? (s.liukastui || '– LIUKASTUIN. PALAAN ALKUUN.')",
     "        ? '– OHO! LIUKASTUIN JÄÄHÄN. ALOITAN ALUSTA.'"),

    ('P101c: nuolinapit venyvat numeroita korkeammiksi',
     'kalenteri.css',
     ".ohjelmointi__ohjaimet > .ohjelmointi__rivi{grid-area:1 / 1;\n"
     "  align-content:start}",
     ".ohjelmointi__ohjaimet > .ohjelmointi__rivi{grid-area:1 / 1}\n"
     ".ohjelmointi__rivi--luvut .ohjelmointi__nappi:last-child{\n"
     "  grid-column:1 / -1}"),

    ('P101c: sydan ei ole maaliruudussa',
     'tehtavat.js',
     "  aseta(sydan, maali[0], maali[1], 0.82);",
     "  aseta(sydan, 0, 0, 0.82);"),

    # ---- P97: savu kuvana ja kertojan repliikki ----
    ('P97: savu ei ole kuva',
     'tehtavat.js',
     "  savu.src = 'kuvat/' + SAVUKUVA;",
     "  savu.src = '';"),

    ('P97: kertoja ei kerro mita savu teki',
     'tehtavat.js',
     "      savuSana(o.savuTeksti || SAVU_LAUSE);",
     "      savuSana('');"),

    ('P96: taustakuva puuttuu — nakyma on taas kooste paloista',
     'tehtavat.js',
     "  tausta.src = 'kuvat/' + TAUSTAT.kylma;",
     "  tausta.src = 'kuvat/pizzapohja.webp';"),

    # ⚠️ TOISEEN SUUNTAAN: apu joka tulee heti ensimmaisesta
    #    epaonnistumisesta vie lapselta sen mita han oli juuri
    #    hoksaamassa. Kolmannen jalkeen tuleva apu ei mahdu kavelijan
    #    askelkattoon, joten tata vartioidaan vain tasta suunnasta.
    ('P95: Poksin apu tulee jo ensimmaisesta epaonnistumisesta',
     'tehtavat.js',
     '    if (epaonnistumisia >= APU_KUN) vihje();',
     '    if (epaonnistumisia >= 1) vihje();'),

    # ---------------------------------------------------------------- P73
    # Soitin ja Aani/Teksti yhdella rivilla. Marko 7.12.2026 klo 7.48:
    # «Tassa on minusta nyt hukattu tilaa.» ⚠️ Nama mitataan molemmissa
    # nakymissa, joten oletuskysely (`koe=1`) riittaa.
    ('P73: soitin omalle rivilleen (kytkinrivi palaa)',
     'kalenteri.js',
     '  palkki.appendChild(soitinOsa());\n  palkki.appendChild(saatimetOsa());'
     '\n  return palkki;',
     "  var oma = document.createElement('div');\n  oma.style.width = '100%';"
     '\n  oma.appendChild(soitinOsa());\n  palkki.appendChild(oma);'
     '\n  palkki.appendChild(saatimetOsa());\n  return palkki;'),

    ('P73: ylapalkin nappi kutistuu tilan saastamiseksi',
     'kalenteri.css',
     '.saadin{display:inline-flex;align-items:center;justify-content:center;'
     '\n  width:44px;height:44px;',
     '.saadin{display:inline-flex;align-items:center;justify-content:center;'
     '\n  width:36px;height:36px;'),

    ('P73: aika isolla fontilla tyontaa palkin yli reunan',
     'kalenteri.css',
     '  color:rgba(246,200,98,.85);white-space:nowrap}',
     '  color:rgba(246,200,98,.85);white-space:nowrap;font-size:2.4rem;'
     'min-width:190px}'),

    ('P73: kuvan alareunasta otsikkoon kasvaa kahden rivin mitta',
     'kalenteri.css',
     '  .sisus{padding:6px 16px 0}',
     '  .sisus{padding:46px 16px 0}'),
    # ---------------------------------------------------------------- P72
    # Luukun ruututila uusiksi: nelja osiota, ei yhden ruudun pakkoa,
    # Jatka-nappi. Marko 7.12.2026 klo 7.16-7.46. ⚠️ JOKAINEN NAISTA
    # AJETAAN `koe=1&ruudut=1`, koska vieritettava nakyma ei tunne osioita
    # lainkaan — oletuskyselylla mutaatio menisi lapi aina.
    # ⚠️ NAMA KAKSI ANKKUROITIIN UUDELLEEN 9.12.2026: `ruutuUusi`n haara
    #    jakautui kahtia, kun lapsen oma napautus alkoi vieda suoraan
    #    eteenpain. Vanha ankkuri `if (i > 0) lisaaJatkaNappi(...)` ei ole
    #    enaa olemassa, ja ilman uudelleenankkurointia molemmat mutaatiot
    #    olisivat kaatuneet «ankkuri ei osu» -virheeseen — eli vartija olisi
    #    ollut hiljaa juuri siita kohdasta jota muutin.
    ('P72: osion «Jatka»-nappi puuttuu',
     'kalenteri.js',
     '      lisaaJatkaNappi(ruudut.lista[i - 1]);',
     '      void 0;  // nappi pois',
     'koe=1&ruudut=1'),

    # Automaattinen siirto on yha kielletty (P72 kohta 4). Ero vanhaan on,
    # etta kielto koskee nyt siirtoa JOTA LAPSI EI PYYTANYT: `if (true)`
    # siirtaa myos Alku -> Tehtava, joka syntyy luukun avautuessa.
    ('P72: nakyma siirtyy itsestaan, vaikka lapsi ei painanut',
     'kalenteri.js',
     '    if (ruudut.lapsiPainoi) {',
     '    if (true) {',
     'koe=1&ruudut=1'),

    # 🔴 TAMA ON SE VIKA JONKA MARKO NAKI 9.12.2026: tehtavan oma «Jatka»
    #    kuittasi tuloksen, ja perassa oli toinen «Jatka» joka vasta siirsi
    #    karusellia. `if (false)` palauttaa tasan sen tilan.
    ('9.12.2026: Tehtava-osioon jaa toinen «Jatka»-nappi',
     'kalenteri.js',
     '    if (ruudut.lapsiPainoi) {',
     '    if (false) {',
     'koe=1&ruudut=1'),

    # 🔴 JA TOINEN MARKON VIKA: palkki jai ruutuun 1, eli 23 ruudussa
    #    24:sta ei ollut soitinta eika kytkimia. Kuuntelutilassa osio oli
    #    84 px korkea ja sisalsi pelkan «Jatka»-napin.
    ('9.12.2026: soitinpalkki jaa ruutuun 1, ei karusellin kehykseen',
     'kalenteri.js',
     "  alaosa.appendChild(palkkiOsa(true));",
     "  void 0;  // palkkia ei synny kehykseen",
     'koe=1&ruudut=1'),

    # P89 (9.12. klo 23.31): palkki on kehyksen ALAREUNASSA, pisterivin
    # ylapuolella. Kolme eri tapaa rikkoa se, kolme eri vaitetta.
    # 🔴 TAMA MUTAATIO KANTAA MYOS P89 KOHDAN 2 (X-vaitteen). 📐 Mitattu
    #    ajamalla se kasin: alaosa radan ylapuolella tuottaa 494 osumaa
    #    jarjestysvaitteeseen JA 270 osumaa «nappi «Tekstit» on sulkemisen
    #    X:n alla» -vaitteeseen — eli tasan se mita Marko naki iPhonella.
    #    ⚠️ Kokeilin ensin `position:sticky;top:0` -mutaatiota olettaen,
    #    etta se painaa palkin X:n alle; se EI tee sita vaan pudottaa
    #    palkin taitteen alle (nakyvyysvaite). Siksi tama on kirjattu:
    #    X-vaite ei ole koriste, mutta sen kaataa vain jarjestys.
    ('P89: alaosa palaa radan ylapuolelle',
     'kalenteri.js',
     '  sisus.appendChild(alaosa);',
     '  sisus.insertBefore(alaosa, ruudut.rata);',
     'koe=1&ruudut=1'),

    ('P89: soitinpalkki valahtaa pisterivin alle',
     'kalenteri.js',
     "  alaosa.appendChild(palkkiOsa(true));",
     "  setTimeout(function () { alaosa.appendChild(palkkiOsa(true)); }, 0);",
     'koe=1&ruudut=1'),

    # 🔴 Tama on se puolikas jota jarjestys ei kata: ilman kiinnitysta
    #    palkki on radan perassa mutta taitteen alla — olemassa, nakymatta.
    ('P89: kehyksen alaosa ei pysy nakyvissa',
     'kalenteri.css',
     '  position:sticky;bottom:0;z-index:3;background:#fffdf8;',
     '  position:static;z-index:3;background:#fffdf8;',
     'koe=1&ruudut=1'),

    # ⛔ Kahta palkkia ei saa olla yhta aikaa (P73): kahden kappaleen
    #    pitaminen samassa tahdissa on vika jota kukaan ei huomaa ruudulta.
    ('9.12.2026: palkki syntyy kahteen paikkaan yhta aikaa',
     'kalenteri.js',
     '  if (!ruututila()) s.appendChild(palkkiOsa(false));',
     '  s.appendChild(palkkiOsa(false));',
     'koe=1&ruudut=1'),

    # Kehyksen palkki tarvitsee oman pehmusteensa, koska se on
    # `#arkkiSisus`in lapsi (`0 0 4px`) eika ruudun `.sisus`in (`6px 22px`).
    ('9.12.2026: kehyksen palkki venyy reunasta reunaan',
     'kalenteri.css',
     '.ylapalkki--kehys{padding:0 22px 6px}',
     '.ylapalkki--kehys{padding:0}',
     'koe=1&ruudut=1'),

    # P89 kohta 5 (9.12. klo 23.38): jatko-ruutu oli tyhja Tekstit pois
    # -tilassa. Kolme tapaa rikkoa: kuva pois, varareitti poikki, kuva
    # tekstin alle.
    ('P89: jatko-ruudusta katoaa kuva',
     'kalenteri.js',
     "    s.appendChild(jk);",
     "    void 0;  // kuvaa ei lisata",
     'koe=1&ruudut=1'),

    # 🔴 Varareitti on kaytossa HETI: `kuvaJalkeen` puuttuu luukuista 3 ja
    #    11-24. Ilman sita ne nayttaisivat `kuvat/undefined`.
    ('P89: jatko-ruudun varareitti katkeaa (ei paivakuvaa)',
     'kalenteri.js',
     "    jk.src = 'kuvat/' + (nyky.luukku.kuvaJalkeen || nyky.luukku.kuva);",
     "    jk.src = 'kuvat/' + nyky.luukku.kuvaJalkeen;",
     'koe=1&ruudut=1'),

    ('P89: jatko-ruudun kuva ei ole ruudun ylin asia',
     'kalenteri.js',
     "    s.appendChild(jk);\n  }\n  r.appendChild(s);",
     "    setTimeout(function () { s.appendChild(jk); }, 0);\n  }\n"
     "  r.appendChild(s);",
     'koe=1&ruudut=1'),

    ('P72: tulevat pisteet eivat ole lukossa',
     'kalenteri.js',
     '    p.disabled = i > ruudut.auki;',
     '    p.disabled = false;',
     'koe=1&ruudut=1'),

    ('P72: pisterivi lupaa vain syntyneet osiot',
     'kalenteri.js',
     '  var kaikki = Math.max(ruudut.suunnitelma.length, ruudut.lista.length);',
     '  var kaikki = ruudut.lista.length;',
     'koe=1&ruudut=1'),

    ('P72: tehtavaruudussa pyyhkaisy vaihtaa osiota',
     'kalenteri.js',
     "    if (ruutu && ruutu.el.classList.contains('ruutu--tehtava')) return;",
     '    if (ruutu && false) return;',
     'koe=1&ruudut=1'),

    # 🔴 TAMA ON SE VIKA JOKA MARKO NAKI 7.12.2026 («Nyt ei audio
    #    kuulunut»): `soitaNykyinen` etsi tarinapalaa KIRJOITUSkohdasta
    #    (`virta()`) eika siita osiosta jossa lapsi on, ja kertoja ei
    #    kaynnistynyt ruututilassa kertaakaan.
    #    ⛔ Ensin kirjoitin tahan mutaation joka pakotti `osioAani`n
    #    jonottamaan kaiken — se EI LAUENNUT, koska `ruutuSiirry` tyhjentaa
    #    jonon myos avaushetkella. Se oli muutos joka ei muuta mitaan, ja
    #    sellainen lapaisee aina.
    ('P72: kertoja etsitaan kirjoituskohdasta, ei nakyvasta osiosta',
     'kalenteri.js',
     "  var v = (ruudut && ruutuNakyva()) || virta();",
     "  var v = virta();",
     'koe=1&ruudut=1'),

    ('P72: osion aanet alkavat heti sisallon syntyessa',
     'kalenteri.js',
     '  if (osio === tassa) { osio.soitettu = true; return soita(); }',
     '  if (true) { osio.soitettu = true; return soita(); }',
     'koe=1&ruudut=1'),

    ('P72: tehtavan ohje ei kulje osioportin kautta',
     'kalenteri.js',
     "        return osioAani('tehtava', function () { return ohjeNyt(nimi); });",
     '        return ohjeNyt(nimi);  // portti pois',
     'koe=1&ruudut=1'),

    ('P72: «Jatka» ei siirry osion peraan',
     'kalenteri.js',
     '    jatkaPeraan(ruudut.osiot[nimi]);',
     '    void 0;',
     'koe=1&ruudut=1'),

    # 📐 Mitattu 7.12.2026: `overflow-x:clip` nayttaa oikealta (se ei
    # pakota toista akselia `auto`ksi) mutta `elementFromPoint` palauttaa
    # sen sisalta **null**, ja raahaus rikkoutuu. Lapsen sormi osuu samaan.
    ('P72: rata leikkaa `clip`illa ja raahaus rikkoutuu',
     'kalenteri.css',
     '.arkki--ruudut .rata{overflow:hidden;position:relative}',
     '.arkki--ruudut .rata{overflow-x:clip;overflow-y:visible;position:relative}',
     'koe=1&ruudut=1'),

    ('P72: sisakkainen vieritysalue palaa ruudun sisukseen',
     'kalenteri.css',
     '.arkki--ruudut .ruutu__sisus{padding:0 22px\n'
     '  calc(135px + env(safe-area-inset-bottom, 0px))}',
     '.arkki--ruudut .ruutu__sisus{padding:0 22px 10px;max-height:50dvh;'
     'overflow-y:auto}',
     'koe=1&ruudut=1'),

    # 🔴 P90 A.7: ilman alapehmustetta ruudun viimeinen asia jaa pysyvasti
    #    kiinnittyvan alaosan alle (luukussa 10 koko taytenappirivi).
    ('P90: ruudun alapehmuste katoaa kehyksen alaosan alta',
     'kalenteri.css',
     '.arkki--ruudut .ruutu__sisus{padding:0 22px\n'
     '  calc(135px + env(safe-area-inset-bottom, 0px))}',
     '.arkki--ruudut .ruutu__sisus{padding:0 22px 10px}',
     'koe=1&ruudut=1'),

    # P74 · luukku 7 kysyy kerran, ja paperi testaa vastauksen. Marko
    # 7.12.2026: «ei puhuta arvaamisesta… Se on tavallaan hypoteesi, jota
    # sitten lahdetaan testaamaan.»
    ('kuittaus sanoo «Vastasit», ei «Arvasit»',
     'tehtavat.js',
     "      kerro(palaute, 'Vastasit ' + luku + '. Tarkistetaan!');",
     "      kerro(palaute, 'Arvasit ' + luku + '. Tarkistetaan!');"),

    ('valintarivi ei palaa nakyviin lopussa',
     'tehtavat.js',
     "    lopeta(paikka, function () {\n      valmis('Vastasit ' + vastaus",
     "    lopeta(paikka, function () {\n      valinnat.style.display = '';\n"
     "      valmis('Vastasit ' + vastaus"),

    ('kuittaus kertoo lapsen oman vastauksen',
     'tehtavat.js',
     "      valmis('Vastasit ' + vastaus + '. Paperista puuttui '",
     "      valmis('Paperista puuttui '"),

    # P75 · sormella liu'uttaminen toimii heti, ilman 180 ms:n pitoa.
    # Testaajapalaute 7.12.2026: «Kesti hiukan, miten ymmarran yhdistaa
    # paperit», ja Marko: lapsi «koitti liu'uttaa». Hiirella veto alkoi
    # heti, joten vika ei nakynyt tietokoneella — siksi jokainen naista
    # mitataan `pointerType: 'touch'` -tapahtumilla.
    ('luukku 7: veto alkaa ensimmaisesta liikkeesta',
     'tehtavat.js',
     "        if (matka > KYNNYS) { v.alkoi = true; el.classList.add('vedossa'); }",
     "        if (matka > 9999) { v.alkoi = true; el.classList.add('vedossa'); }"),

    ('luukku 6: veto alkaa ensimmaisesta liikkeesta',
     'tehtavat.js',
     "        if (matka > KYNNYS) aloitaVeto();     // sormi ja hiiri samalla ehdolla",
     "        if (matka > 9999) aloitaVeto();     // sormi ja hiiri samalla ehdolla"),

    # ⚠️ KOLME KOSKETUSSAANTOA OVAT CSS:SSA, EIVAT JS:SSA. Ilman niita
    # selain ottaa eleen panorointina eika `pointermove` tule lainkaan:
    # JS nayttaisi oikealta ja puhelin kayttaytyisi vaarin.
    ('luukun 7 esineet eivat panoroi',
     'kalenteri.css',
     "  cursor:pointer;touch-action:none;\n  transition:filter .2s ease",
     "  cursor:pointer;touch-action:manipulation;\n  transition:filter .2s ease"),

    ('tomaatti ei panoroi',
     'kalenteri.css',
     "  background:transparent;touch-action:none;",
     "  background:transparent;touch-action:manipulation;"),

    ('luukun 4 akselilukitus on pan-y',
     'kalenteri.css',
     "  scroll-snap-align:start;touch-action:pan-y;",
     "  scroll-snap-align:start;touch-action:pan-x;"),

    # P71 · kaikki aanet kulkevat yhden jonon kautta. Marko 7.12.2026:
    # «tämän tason ongelmia ei kyllä pitäisi pystyä syntymään.»
    ('lapsen napautus kulkee jonon kautta',
     'kalenteri.js',
     "      lapsiSoitto(function () {\n        return NorsuAani.soita('tervehdys');",
     "      (function () {\n        return NorsuAani.soita('tervehdys');"),

    ('lapsen napautus nollaa kirjanpidon',
     'kalenteri.js',
     "function lapsiSoitto(aloita) {\n  kertojaVapaa(true);",
     "function lapsiSoitto(aloita) {\n  if (false) kertojaVapaa(true);"),

    ('estetyn kertojan jatko varaa kertojan',
     'kalenteri.js',
     "    kertojaVaraus(NorsuAani.uudelleen());",
     "    NorsuAani.uudelleen();"),

    # P70 · ohjeaani ei katkaise kertojaa. Marko 7.12.2026: «luukku 7
    # menee suoraan siihen tehtavaan. Eli luukun alkutarinaa ei kuule».
    # Kilpailu: kumpi olemassaolotarkistus valmistuu ensin, se soi — ja
    # `soita()` aloittaa `seis()`:lla, joten myohempi katkaisee toisen.
    ('ohje jaa jonoon kun kertojalla on varaus',
     'kalenteri.js',
     "        if (kertojaKaynnissa > 0) {",
     "        if (false) {"),

    ('kertojan soitto ottaa varauksen',
     'kalenteri.js',
     "function kertojaVaraus(lupaus) {\n  kertojaKaynnissa++;",
     "function kertojaVaraus(lupaus) {\n  kertojaKaynnissa += 0;"),

    ('luukun avautuminen varaa kertojan ennen tarkistusta',
     'kalenteri.js',
     "  if (tila.aani) kertojaKaynnissa++; else varausPaastetty = true;",
     "  varausPaastetty = true;"),

    # P68 kohta 2 · estetty toisto nayttaa puuttuvalta tiedostolta.
    # Marko 6.12.2026: «tehtavan jalkeen tarina ei jatku». iOS torjuu
    # `play()`n ilman kayttajan eletta, ja ilman naita kolmea rivia
    # jono etenee aanettomana — teksti on piilossa, eika kukaan huomaa.
    ('estetty toisto luetaan puuttuvaksi tiedostoksi',
     'aani.js',
     "          if (err && err.name === 'NotAllowedError') estettyNimi = nimi;",
     "          if (false) estettyNimi = nimi;"),

    ('estetty jono etenee silti seuraavaan raitaan',
     'aani.js',
     "        if (estettyNimi) return;",
     "        if (false) return;"),

    # Marko 6.12.2026: «6 luukussa aluksi soitinta ei nay». Soitin nakyy
    # kun `kohta()` on olemassa, ja se on olemassa heti kun `nyt` on
    # asetettu — mutta ilman tata rivia siita kerrottiin vasta kun selain
    # lahetti `play`in tai ensimmaisen `timeupdate`n.
    ('soitin odottaa ensimmaista tapahtumaa ennen kuin nakyy',
     'aani.js',
     "      ilmoita();\n      try {\n        var p = a.play();",
     "      try {\n        var p = a.play();"),

    # 📐 Mitattu 6.12.2026 luukun 7 lautasesta: `vedettiin`-salpa asetettiin
    # aina kun pito (180 ms) ylittyi, myos ilman liiketta. Pitkahko
    # painallus oli silloin liian pitka napautukseksi ja liian lyhyt
    # vedoksi, eika mitaan tapahtunut. Luukku 7 aukeaa 7.12.
    ('pitkahko painallus jaa kahden tuolin valiin',
     'tehtavat.js',
     "      if (matka > 24) { vedettiin = Date.now(); teko(); }",
     "      vedettiin = Date.now();\n      if (matka > 24) teko();"),

    # Kuuntelutilan asettelu mitattiin ennen 6.12.2026 TASAN YHDESTA
    # luukusta kuudesta, ja «mitattiin kertaakaan» oli silti tosi. Tama
    # mutaatio palauttaa vanhan rajauksen: kattavuusvaite on se joka
    # huomaa sen.
    ('kuuntelutila mitataan vain yhdesta luukusta',
     'kalenteri.js',
     "  var KUUNTELU_OHI = [1, 3, 4, 5, 6];",
     "  var KUUNTELU_OHI = [1, 3, 4, 5, 6, 7];"),

    # P68 kohta 2 · «Kuuntele»-nappi ja teksti ovat se mita lapsi NAKEE.
    # Ylla olevat mutaatiot rikkovat moduulin tilan; nama rikkovat
    # nakyman. Ilman naita napin koko varaverkko oli yhden CSS-saannon
    # varassa jota mikaan ei vartioinut.
    ('«Kuuntele» jaa piiloon estetyssa tilassa',
     'kalenteri.css',
     ".soitin--estetty .soitin__kuuntele{display:inline-flex;align-items:center;",
     ".soitin--estetty .soitin__kuuntele{display:none;align-items:center;"),

    ('soittimen kytkin jaa nakyviin estetyssa tilassa',
     'kalenteri.css',
     ".soitin--estetty .soitin__kytkin,\n.soitin--estetty .soitin__ura,",
     ".soitin--estetty .soitin__ura,"),

    ('estetty toisto ei tuo tekstia nakyviin',
     'kalenteri.css',
     ".arkki--aani-estetty.arkki--ei-tekstia .koukku{display:block}",
     ".arkki--aani-estetty.arkki--ei-tekstia .koukku{display:none}"),

    # 📐 Mitattu 6.12.2026: paaton Chrome heittaa `play()`sta
    # SYNKRONISESTI `NotAllowedError`in. Selain joka tekee niin jaa ilman
    # varaverkkoa, jos vain luvan torjunta tunnistetaan.
    ('synkronista torjuntaa ei tunnisteta estoksi',
     'aani.js',
     "        if (e && e.name === 'NotAllowedError') estettyNimi = nimi;",
     "        if (false) estettyNimi = nimi;"),

    # Esto on luukun mittainen (P68: «taman luukun ajaksi»).
    ('esto jaa paalle kun luukku vaihtuu',
     'aani.js',
     "    jono.kaynnissa = null; estettyNimi = null; valmisNimi = null;",
     "    jono.kaynnissa = null; valmisNimi = null;"),

    # Pizza ei tayttynyt, vaikka lapsi lisasi taytteita: palan koko oli
    # `46/√N`, jolloin varin maara `N · (koko/2)²` on VAKIO. Mitattu
    # selaimesta 1.12.2026: peitto 0,74 yhdella taytteella ja 0,77
    # kymmenella — kuva ei muuttunut lapsen valinnoista lainkaan.
    ('toivepizza ei tayty, kun taytteita lisataan',
     'tehtavat.js',
     "    : Math.max(9, Math.min(12.5, 30 / Math.pow(palat.length, 0.22)));",
     "    : Math.max(7, Math.min(16, 46 / Math.sqrt(palat.length)));"),

    # Tama on se oikea vika, joka loytyi lapikavelylla 29.11.2026: `close`
    # tulee omana tehtavanaan, ja ilman ehtoa se nollaa juuri avatun luukun.
    ('arkin sulkeminen nollaa myos juuri avatun luukun',
     'kalenteri.js',
     '  if (!arkki.open) nyky = null;',
     '  nyky = null;'),

    ('lukossa oleva luukku avautuu liian aikaisin',
     'paivat.js',
     '    return n.getMonth() === 11 && n.getDate() >= paiva;',
     '  return true;'),

    # ⚠️ Saanto siirtyi 21.12.2026 `jaettu.js`:aan (P10: kuvakirja kayttaa
    #    samaa). Kalenterin kavelija huomaa sen yha, koska kalenteri kutsuu sita.
    ('toivepizzan paikkamerkkia ei korvata',
     'jaettu.js',
     "    html = html.replace(/\\{TOIVEPIZZA\\}/g, function (osuma, kohta) {",
     "    html = html.replace(/\\{EI_OSU\\}/g, function (osuma, kohta) {"),

    ('avustettu eteneminen katoaa',
     'kalenteri.js',
     "  nappi.textContent = 'Ohita tehtävä';",
     "  nappi.textContent = 'Jatka';"),

    ('tehtavan nimi ei vastaa yhtaan tehtavaa',
     'tarina.js',
     '"tehtava": "kivet"',
     '"tehtava": "kivia"'),

    ('kalenteri sanoo lapselle «vaarin»',
     'tehtavat.js',
     "        ? 'Pala liukui takaisin.'",
     "        ? 'Väärin!'"),

    ('luukku 1 ei paase loppuun: lyhty vaatii yhden kiven liikaa',
     'tehtavat.js',
     # ⚠️ KOLME RIVIA, KOSKA YKSI EI RIITA. Sama `if` on myos luukun 1
     # lisatehtavassa (`kaikkiKivet`, P32), joten yhden rivin ankkuri osui
     # kahteen paikkaan — ja `--ankkurit` loysi sen 1.12.2026. Ero on
     # `n.remove()`: lisatehtavassa loydetty kivi katoaa kuvasta.
     '      lenna(n, kolo, lentava, function () {\n'
     '        tehtavanLyhty.tayta(k.arvo);\n'
     '        if (loydetyt.length === o.piilossa.length) {',
     '      lenna(n, kolo, lentava, function () {\n'
     '        tehtavanLyhty.tayta(k.arvo);\n'
     '        if (loydetyt.length === o.piilossa.length + 1) {'),

    # Tyoryhman ohjausmerkinnat (osan otsikko, tunnetila) eivat kuulu
    # lapselle. Nain luukun 7 loppuun oli paassyt «# OSA II – PIENI IHME»
    # ja tunnetilaluettelo (mitattu 29.11.2026).
    # Itsetesti avaa luukut ja kirjoittaa toiveen. Ilman tata porttia se
    # kirjoitti lapsen omaan kalenteriin — mitattu livena 29.11.2026:
    # selaimeen jai `avatut: [1..24]`, eli koko tarina auki kerralla.
    ('itsetesti kirjoittaa lapsen kalenteriin',
     'kalenteri.js',
     '  if (KOE || KEHITYS) return;\n  try { localStorage.setItem(',
     '  try { localStorage.setItem('),

    # Kehittajatila kirjoitti avatun luukun levylle, ja kalenteri siirtyi
    # SAMAAN originiin osoitteeseen /joulu/ — jokaisella testatulla
    # puhelimella olisi ollut 24 luukkua auki 1.12. (testipalaute 3, A2).
    # ⚠️ Nama kaksi ajetaan osan 3 kyselylla: `?koe=1` estaa kirjoitukset
    # jo itsessaan, joten se ei naita naita vikoja lainkaan.
    ('kehittajatila kirjoittaa lapsen kalenteriin',
     'kalenteri.js',
     '  if (KOE || KEHITYS) return;\n  try { localStorage.setItem(',
     '  if (KOE) return;\n  try { localStorage.setItem(',
     OSA3_KYSELY),

    ('vanhaa testijaannetta ei siivota',
     'kalenteri.js',
     "var VANHAT_AVAIMET = ['pl-joulu-2026-v2'];",
     'var VANHAT_AVAIMET = [];',
     OSA3_KYSELY),

    # Nimeton laskuri (Marko 30.11.2026). ⚠️ Ilman porttia joulukoe itse
    # kirjoittaisi lukuihin satoja olemattomia lapsia: koe kavelee kaikki
    # 24 luukkua lapi joka ajolla.
    ('laskuri laukeaa kehittajatilassa',
     'laskuri.js',
     '    if (vaiti()) return;\n    try {\n      var kuva = new Image();',
     '    try {\n      var kuva = new Image();',
     OSA3_KYSELY),

    # Lupaus valikossa sanoo, ettei mukana ole tunnistetta eika kellonaikaa.
    # P12 (Marko 30.11. klo 10.12): laskuri ei saa tallentaa laitteelle
    # mitaan. Mittausta varten tallennettu tieto voidaan katsoa
    # «evasteen kaltaiseksi tekniikaksi» (SVPL 205 §).
    ('laskuri tallentaa laitteelle',
     'laskuri.js',
     "  function laske(tapahtuma) {\n    if (vaiti()) return;",
     "  function laske(tapahtuma) {\n"
     "    try { localStorage.setItem('pl-joulu-laskuPvm', '1'); } catch (e) {}\n"
     "    if (vaiti()) return;",
     OSA3_KYSELY),

    ('laskuri lahettaa ylimaaraisen kentan',
     'laskuri.js',
     "        + '&c=' + Math.floor(Math.random() * 1e9);",
     "        + '&c=' + Math.floor(Math.random() * 1e9) + '&aika=' + Date.now();",
     OSA3_KYSELY),

    # Jouluaaton loppukortti on ainoa paikka, jossa kalenteri puhuu kaupasta,
    # ja se tulee vasta koko tarinan jalkeen (Marko 29.11.2026).
    # Pohja on oikea kuva 30.11.2026 alkaen, ja juusto loppuu aiemmin kuin
    # vanha liukuvari: vanha kaava jatti suurimmat palat kuorelle.
    ('taytteet makaavat pohjan kuorella',
     'tehtavat.js',
     'var maxSade = Math.max(10, luku ? 35 - koko / 2 : 40 - koko * 0.70);',
     'var maxSade = Math.max(10, luku ? 48 - koko / 2 : 48 - koko * 0.70);'),

    # Kyltin teksti kirjoitetaan koodilla kuvan paalle, ja sen koko seuraa
    # kyltin leveytta. Liian suuri kirjasin valuu paneelilta puulle — se ei
    # kaada mitaan, vaan nayttaa silta kuin kyltti olisi vaaran kokoinen.
    ('kyltin teksti valuu paneelin yli',
     'kalenteri.js',
     "(v[2] - v[0]) * a.leveys / 10) + 'px';",
     "(v[2] - v[0]) * a.leveys / 5) + 'px';"),


    # Kyltti ei ole kuvassa suorassa (mitattu luukusta 2: noin 7 astetta),
    # joten vaakasuora teksti sen paalla nayttaa liimatulta.
    ('kyltin teksti jaa suoraan vinolle kyltille',
     'kalenteri.js',
     "    laatikko.style.transform = kyltti.kallistus\n      ? 'rotate(' + kyltti.kallistus + 'deg)' : '';",
     "    laatikko.style.transform = '';"),

    # Tyhja taikina ei saa nayttaa paistetulta eika paistettu tyhjalta.
    ('pohjakuva ei vaihdu taytteiden mukana',
     'tehtavat.js',
     "pohja.classList.toggle('pohja--paistettu', arvot.length > 0);",
     "pohja.classList.remove('pohja--paistettu');"),

    ('loppukortti tulee ennen jouluaattoa',
     'kalenteri.js',
     '  if (paiva === 24) {\n    var kortti = document.createElement',
     '  if (paiva >= 1) {\n    var kortti = document.createElement'),

    # Tiivistys pyyhki paneelin, ja hahmon vastaus lapsen omaan valintaan
    # katosi sen mukana — luukun 2 pedagoginen ydin (mitattu 29.11.2026).
    ('hahmon repliikki katoaa tiivistykseen',
     'jaettu.js',
     "  var repliikki = kaari.querySelector('.palaute--iloinen');",
     "  var repliikki = kaari.querySelector('.ei-mitaan');"),

    # Lapsen oma toivepizza ja kympit katosivat kuittaukseen.
    ('lapsen tuotos katoaa kuittaukseen',
     'tehtavat.js',
     "'lahja__pizza pohja--toive' : 'sailyta pohja--toive');",
     "'lahja__pizza pohja--toive' : '');"),

    # Kuva sanoi eri luvun kuin lasku: «1 + 9 = 10» piirtyi kuutena palana,
    # koska jokaisesta taytteesta piirrettiin kolme (mitattu 29.11.2026).
    ('kymppipizzan palat eivat vastaa laskua',
     'tehtavat.js',
     '    var maara = kappale ? 1 : (luku ? t.arvo : perTayte);',
     '    var maara = 3;'),

    # «En loyda — nayta mista etsia» merkitsi kohdan, joka oli kehyksen
    # ulkopuolella: nappi ei lapsen silmissa tehnyt mitaan (mitattu 29.11.2026
    # luukussa 7, jossa paperinkulma on 91 % / 78,5 %).
    ('vihje ei vierita kohtaa nakyviin',
     'tehtavat.js',
     '    kehys.scrollLeft += (p.left + p.width / 2) - (k.left + k.width / 2);',
     '    kehys.scrollLeft += 0;'),

    # E5 (30.11.2026): muutoshetki odottaa lasta eika ajastinta, ja sen
    # jalkeen nakyma on kuittauksessa. Mitattu vika: luukku 2:n lahikuva
    # kasvatti sisaltoa vasta kohdistuksen jalkeen.
    ('muutoshetken jalkeen nakyma jaa luukun ylareunaan',
     'kalenteri.js',
     '      arkki.scrollTop = arkki.scrollTop + (r.top - a.top) - 12;',
     '      arkki.scrollTop = arkki.scrollTop;'),

    ('muutoshetki katoaa itsestaan ilman lapsen napautusta',
     'kalenteri.js',
     "  hetki.addEventListener('click', sulje);",
     "  hetki.addEventListener('click', sulje); setTimeout(sulje, 300);"),

    # Tuhoava toiminto kahden napautuksen takana (Marko 30.11.2026:
    # «ei voi vahingossa painaa»). Osio auki valmiiksi = nappi suoraan
    # kauppalinkkien vieressa.
    # P16 (Marko 30.11.2026): ensikaynnin opastus nakyy KERRAN. Jos
    # merkinta jaa tekematta, se aukeaa joka latauksella.
    # P17 (30.11.2026): ulkoinen linkki ei saa viedä kalenteria pois
    # kesken tarinan, ja tilauslupaus katoaa 15.12.
    # ⚠️ ANKKURI SIIRTYI P20:SSA (30.11.2026): valikon linkkilista poistui ja
    #    tilalle tulivat nappilinkit. Ankkuri ei osunut mihinkaan, eli vaite
    #    ulkoisista linkeista oli ilman vartijaa — koe sanoi «2 virhetta»
    #    kertomatta kumpaa. Vartija tarvitsee ankkurin joka on olemassa.
    ('ulkoinen linkki vie kalenterin pois',
     'index.html',
     '<a class="valikko__osta" target="_blank" rel="noopener"',
     '<a class="valikko__osta"'),

    ('tilausrivi jaa nakyviin joulun jalkeenkin',
     'kalenteri.js',
     "  rivi.hidden = !((n.getMonth() === 10) || (n.getMonth() === 11 && n.getDate() <= 14));",
     '  rivi.hidden = false;'),

    # Luukku 8 (30.11.2026): lapsi leikkaa palan kahtia. Raahaus, napautus
    # ja nappaimisto ovat kaikki omia reittejaan — Marko: «molempi parempi».
    # ⚠️ Luukku 4 sai raahauksen jalkikateen (Marko 30.11.2026), ja se on
    #    juuri se luukku josta han puhui. Kaksi mutaatiota: veto ei ala
    #    liikkeesta, ja veto alkaa jo painalluksesta — jalkimmainen olisi
    #    korjaus joka rikkoo palarivin vierityksen.
    # ⚠️ ANKKURIT OVAT TEHTAVAKOHTAISIA, KOSKA RAAHAUKSEN YDIN ON NYT
    # KAHDESSA TEHTAVASSA (luukku 4: palat, luukku 6: tomaatit). Pelkka
    # `if (veto.hiiri && matka > KYNNYS)` osuu molempiin, ja ankkurivahti
    # huusi siita heti kun luukku 6 syntyi — se teki tyonsa. Toteutukset
    # EIVAT ole samat (eri haamu, eri pudotus, luukku 4 valttaa
    # uudelleenpiirron kesken vedon), joten niita ei yhdenmukaistettu;
    # sen sijaan kummallakin on oma vartijansa.
    ('luukussa 4 ei voi raahata',
     'tehtavat.js',
     '        // Hiiri: liike riittaa. Sormi: vaaka on veto, pysty on vieritys.\n'
     '        if (veto.hiiri || dx > dy) aloitaVeto();',
     '        // Hiiri: liike riittaa. Sormi: vaaka on veto, pysty on vieritys.\n'
     '        if (false) aloitaVeto();'),

    ('luukussa 4 painallus aloittaa vedon',
     'tehtavat.js',
     '      try { nappi.setPointerCapture(ev.pointerId); } catch (x) {}\n'
     '      if (!veto.hiiri) {',
     '      try { nappi.setPointerCapture(ev.pointerId); } catch (x) {}\n'
     '      aloitaVeto();\n      if (!veto.hiiri) {'),

    # ⚠️ «luukussa 6 ei voi raahata» POISTETTU 7.12.2026: P75 korvasi sen
    # («luukku 6: veto alkaa ensimmaisesta liikkeesta»), joka rikkoo saman
    # rivin tiukemmin — `matka > 9999` estaa vedon sormella JA hiirella.
    ('luukussa 6 painallus aloittaa vedon',
     'tehtavat.js',
     '      try { n.setPointerCapture(ev.pointerId); } catch (x) {}\n'
     '    });',
     '      try { n.setPointerCapture(ev.pointerId); } catch (x) {}\n'
     '      aloitaVeto();\n    });'),

    # P47 (3.12.2026): luukkujen 7 ja 8 kuvat kytkettiin, ja ilman naita
    # mutaatioita uudet vaitteet olisivat vaitteita joita ei ole koeteltu.
    # ⚠️ Kaksi suuntaa: kuva katoaa, ja piirros palaa sen tilalle.
    ('luukussa 8 pala piirretaan taas koodilla',
     'tehtavat.js',
     "    lava.appendChild(palakuva(null, null));",
     "    lava.appendChild(svg('path', { d: kiilanPolku(ALKU, LOPPU, SADE),\n"
     "                                   fill: '#f0c069' }));"),

    # ⚠️ PEILAUS PALAISI SIINA HETKESSA, kun joku yhdistaa kaksi
    #    `.paperi__pinta`-saantoa yhdeksi — ja se nayttaisi oikealta, koska
    #    paperi on yha kuva. Vain vaakarepeama erottaa ne (P53).
    # P51 (Marko 3.12.2026): tehtävän ohitus ei ole tekstilinkki vaan
    # toissijainen nappi, ja nimi kertoo mita nappi tekee.
    ('ohitus on taas alleviivattu tekstilinkki',
     'kalenteri.js',
     "  nappi.className = 'nappi nappi--toinen';",
     "  nappi.className = 'nappi nappi--kevyt';"),

    # P52: ohitus vie lapselta sen mita han oli juuri tekemassa, ja se on
    # yhden napautuksen paassa keskella tehtavaa.
    ('ohitus ei kysy varmistusta',
     'kalenteri.js',
     "nappi.addEventListener('click', function () { ohitusVarmistus(nappi, ohita); });",
     "nappi.addEventListener('click', ohita);"),

    # Paanappi vie TAKAISIN tehtavaan; jos jarjestys kaantyy, helpoin teko
    # on ohittaa.
    ('varmistuksen napit vaarin pain',
     'kalenteri.js',
     "  napit.appendChild(jatkoNappi);\n  napit.appendChild(ohi);",
     "  napit.appendChild(ohi);\n  napit.appendChild(jatkoNappi);"),

    # P61 (Marko 4.12.2026): «numeroita on valilla tosi vaikea loytaa», ja
    # keltaisen luukun musta numero mustalla varjolla «on epaselva».
    # ⚠️ KOLME MUTAATIOTA, KOSKA VAITTEITA ON KOLME ERI ASIASTA. Yksi
    # mutaatio olisi todistanut vain yhden niista.
    ('luukun numero on taas kiintean pieni',
     'kalenteri.css',
     '  font-weight:700;font-size:max(13px, calc(var(--luukku) * .44));',
     '  font-weight:700;font-size:10px;'),

    ('lukossa oleva luukku saa oman pienemman numeronsa takaisin',
     'kalenteri.css',
     '.luukku--lukossa .luukku__nro{opacity:.45}',
     '.luukku--lukossa .luukku__nro{opacity:.45;font-size:9px}'),

    ('koetun luukun numero saa varjon takaisin',
     'kalenteri.css',
     '.luukku--koettu .luukku__nro{color:#3a2204;text-shadow:none}',
     '.luukku--koettu .luukku__nro{color:#3a2204}'),

    # Ympyra kutistuu takaisin: numero ei enaa mahdu kokonaan sen paalle.
    ('koetun luukun keltainen ympyra kutistuu numeron alta',
     'kalenteri.css',
     '.luukku--koettu::before{inset:12%;background:rgba(255,198,92,.9);',
     '.luukku--koettu::before{inset:26%;background:rgba(255,198,92,.9);'),

    # P62 (Marko 4.12.2026): luukku 6 oli muistitehtava — sailio suljettiin
    # ja lapselta kysyttiin mita sinne jai. Nyt lapsi siirtaa tomaatit itse
    # ja vastaus on laskettavissa ruudulta.
    # ⚠️ NELJA MUTAATIOTA, KOSKA VAITTEITA ON NELJA ERI ASIASTA.
    # P66 (Marko 4.12.2026 klo 22.53): kiintio poistui, «Valmis» paattaa.
    # ⛔ Vanha mutaatio «luukun 6 keltaiseen mahtuu neljas tomaatti»
    # vartioi saantoa jota ei enaa ole — ankkurivahti huusi siita heti.
    ('luukun 6 Valmis hyvaksyy vaaran maaran',
     'tehtavat.js',
     "    if (maaraSailiossa(k) !== IMUT[vaihe]) { kerro(palaute, VIELA[vaihe]); return; }",
     "    if (false) { kerro(palaute, VIELA[vaihe]); return; }"),

    ('luukun 6 tomaattia ei saa siirtaa takaisin',
     'tehtavat.js',
     "    if (mihin === 0) { siirra(t, 0); return true; }     // takaisin punaiseen",
     "    if (mihin === 0) { return false; }"),

    ('luukun 6 hyvaksytty sailio sulaa taas',
     'tehtavat.js',
     '      var jaassa = t.sailio > 0 && hyvaksytty[t.sailio - 1];',
     '      var jaassa = false;'),

    ('luukun 6 laskurivi ei kasva siirroista',
     'tehtavat.js',
     "    for (var i = 0; i < 2; i++) if (hyvaksytty[i]) teksti += ' − ' + IMUT[i];",
     "    for (var i = 0; i < 2; i++) if (false) teksti += ' − ' + IMUT[i];"),

    # P66 kohta 6: kuva, laskurivi, «Valmis» ja «Ohita» mahtuvat ruutuun.
    # ⚠️ VIIDES KENTTA ON PAKKO: vaite ajaa VAIN ruututilassa, ja
    # mutaatioajon oletuskysely on `koe=1` eli vieritettava nakyma.
    # 📐 Mitattu 4.12.2026: ilman tata kaksi eri mutaatiota (kymmenkertainen
    # laskurivi ja 900 px:n marginaali) menivat molemmat lapi, ja luin sita
    # ensin vaitteen viaksi. Vaite oli kunnossa — sita ei vain ajettu.
    # 🔴 TAMA MUTAATIO VAIHTUI 7.12.2026, KOSKA SEN VAITTEEN PERUSTA
    #    KUMOUTUI. Vanha muoto kasvatti marginaalin 900 px:iin ja mittasi
    #    «tehtava mahtuu ruutuun» (P66 kohta 6) — P72 kohta 3 poisti yhden
    #    ruudun pakon, joten 900 px:n valikin on vierittamalla
    #    saavutettavissa ja mutaatio MENI LAPI. ⛔ Ala palauta sita: se
    #    vaatisi oikeasta koodista jotain mita Marko ei enaa halua.
    #    Nyt mitataan se saanto joka on voimassa: `position:fixed`
    #    -kontrollia EI saa vieritettya nakyviin.
    # ---- P76 ja P77 (7.12.2026): asettelu ja kuittauksen tuotos ----
    # ⚠️ Nama viisi vartioivat sita mita Marko naki PUHELIMEN ruudulta,
    #    eika yksikaan vanha vaite nahnyt niita: kortti on arkin sisalla,
    #    joten 32 px kortin yli ei vierita arkkia lainkaan.
    ('P76: tehtavan laatikko ylittaa kortin sisareunan',
     'kalenteri.css',
     '.laatikko{position:relative;margin:12px 0 0;line-height:0;',
     '.laatikko{position:relative;margin:12px -32px 0;line-height:0;',
     'koe=1&ruudut=1'),

    # ⚠️ NAMA KAKSI AJETAAN KEHYSSIVULLA (`PUHELIN`): ne ovat tasmalleen
    #    ne viat jotka 500 px:n paaton ajo EI nae. 📐 Molemmat mitattiin
    #    7.12.2026 oikeina vikoina julkaistuista luukuista.
    ('P76: luukun 5 kymppirivi ei rivity puhelimella',
     'kalenteri.css',
     '.kympit__rivi{display:flex;flex-wrap:wrap;gap:7px;justify-content:center;',
     '.kympit__rivi{display:flex;gap:7px;justify-content:center;',
     'PUHELIN'),

    ('P76: luukun 8 pala mitataan nakymasta eika kortista',
     'kalenteri.css',
     '.jako__pala{width:min(260px,100%);height:auto;aspect-ratio:1/1;',
     '.jako__pala{width:min(260px,74vw);height:auto;aspect-ratio:1/1;',
     'PUHELIN'),

    # ⚠️ `PUHELIN` eika `koe=1&ruudut=1`: ylivuoto syntyy vasta puhelimen
    #    levyisella ruudulla. 📐 Luukun 15 muututtua (P117: 3 lautasta ja
    #    7 palaa 6:n ja 12:n sijaan) mutaatio meni lapi 500 px:n ikkunassa,
    #    jossa rivi mahtuu venyneenakin — sama ansa kuin P110:ssa.
    ('P76: luukun 15 lautanen venyy sisallon mukaan',
     'kalenteri.css',
     'grid-template-columns: repeat(3, minmax(0, 1fr));',
     'grid-template-columns: repeat(3, 1fr);',
     'PUHELIN'),

    ('P76: toistonappi osion loppuun eika ohjeen viereen',
     'kalenteri.js',
     '    rivi.appendChild(ruutuToistoNappi(function () { ohjeNyt(osio.ohjeNimi); }));',
     '    osio.sisus.appendChild(ruutuToistoNappi(function () { ohjeNyt(osio.ohjeNimi); }));',
     'koe=1&ruudut=1'),

    # ⚠️ Marko 7.12.2026: tarinassa ei «Kuuntele uudelleen» -nappia lainkaan,
    # vaan soitin jaa osan loputtua alkuun kelattuna. Nama kaksi vartioivat
    # sita mita paaton selain VOI mitata; itse kolmas soitintila ei lauetu
    # ilman `ended`-tapahtumaa, joka vaatii aanilaitteen.
    ('Marko 7.12.: tarinan pilleri palautetaan tekstin eteen',
     'kalenteri.js',
     '  if (ruudut) ruutuToistoKirjaa(function () { return soitaPala(jarjestys); });',
     '  if (ruudut) { ruutuToistoKirjaa(function () { return soitaPala(jarjestys); });'
     ' d.parentNode.insertBefore(ruutuToistoNappi(function () {'
     ' return soitaPala(jarjestys); }), d); }',
     'koe=1&ruudut=1'),

    ('Marko 7.12.: osan uudelleensoitto vain viimeisesta raidasta',
     'kalenteri.js',
     '  var lista = osio && osio.toistot;',
     '  var lista = osio && osio.toistot && osio.toistot.slice(-1);',
     'koe=1&ruudut=1'),

    # ⚠️ Luukku 8 (P77 7.12.2026): tasan = palan NAKYVAN pinta-alan
    # puolittaja, ei kulmien keskikohta; hylkays kysyy eika pyyhi itseaan.
    ('P77/8: tasan luetaan kulmien keskikohdasta',
     'tehtavat.js',
     'var JAKO_TASAN = 0.5196;',
     'var JAKO_TASAN = 0.5;',
     'koe=1&ruudut=1'),

    ('P77/8: sallittu poikkeama kapenee takaisin',
     'tehtavat.js',
     'var JAKO_POIKKEAMA = 0.095;',
     'var JAKO_POIKKEAMA = 0.055;',
     'koe=1&ruudut=1'),

    ('P77/8: hylkays kertoo koneen teon eika kysy',
     'tehtavat.js',
     "      kerro(palaute, 'Ovatko palat yhta suuret?');".replace('yhta', 'yht\u00e4'),
     "      kerro(palaute, 'Palat l\u00e4htiv\u00e4t takaisin.');",
     'koe=1&ruudut=1'),

    ('P77/8: hylatyt lautaset pyyhkiytyvat ajastimella',
     'tehtavat.js',
     '      odottaaKosketusta = true;',
     '      setTimeout(function () { lautaset.innerHTML = \'\';'
     " lautaset.classList.remove('jako__lautaset--nakyy'); }, 1500);",
     'koe=1&ruudut=1'),

    # ⚠️ Luukku 9 (P78 kohta 3, 7.12.2026): kysymys ENNEN jakamista, hylly
    # viidessa sarakkeessa, loppukuittaus toistaa lapsen vastauksen.
    ('P78/9: kysymys poistetaan datasta',
     'tarina.js',
     '     "valinnat": [\n      "Kyll\u00e4",\n      "Ei"\n     ],\n',
     '',
     'koe=1&ruudut=1'),

    ('P78/9: sienihylly kuuteen sarakkeeseen',
     'kalenteri.css',
     'grid-template-columns:repeat(5, 36px)',
     'grid-template-columns:repeat(6, 36px)',
     'koe=1&ruudut=1'),

    # 📐 NAMA KAKSI ANKKURIA SIIRTYIVAT 9.12.2026 poistetun vanhan
    # sienitehtavan rungosta uuteen. Vaite on sama, rivi eri.
    ('P78/9: vastauksesta annetaan arvosana',
     'tehtavat.js',
     "        kerro(palaute, 'Vastasit ' + vastaus + '. Nyt katsotaan.');",
     "        kerro(palaute, 'Oikein! Nyt katsotaan.');",
     'koe=1&ruudut=1'),

    ('P78/9: loppukuittaus ei toista lapsen vastausta',
     'tehtavat.js',
     "    if (vastaus) loppu += ' Vastasit ' + vastaus + '.';",
     '    if (false) { loppu += 0; }',
     'koe=1&ruudut=1'),

    # ⚠️ Luukku 9 (P86, 9.12.2026): kaksi vaihetta, kaksi laskurivia
    # jotka syntyvat lapsen teoista. 📐 Nama ajettiin 9.12.2026 asti
    # `?sienet=1`-lipulla, ja seitsemas mittasi ettei esikatselu vuoda
    # julkiseen luukkuun. Lippu on purettu, uusi tehtava on luukku 9, joten
    # lippu laheni kyselysta ja vuotomutaatio kokonaan.
    ('P86/9: kuivuneen poisto ei kasvata laskua',
     'tehtavat.js',
     '    poistettu += 1;',
     '    poistettu += 0;',
     'koe=1&ruudut=1'),

    ('P86/9: tuore sieni poistuu hyllylta vaiheessa 1',
     'tehtavat.js',
     "        if (vaihe === 1) { kerro(palaute, V.tuore || ''); return; }",
     '        if (vaihe === 1) { poista(n); return; }',
     'koe=1&ruudut=1'),

    ('P86/9: neljas sieni menee samalle pizzalle',
     'tehtavat.js',
     "    if (kohde.maara >= PER) { kerro(palaute, V.liikaa || ''); return; }",
     "    if (kohde.maara > 99) { kerro(palaute, V.liikaa || ''); return; }",
     'koe=1&ruudut=1'),

    ('P86/9: jakolasku syntyy ennen viidetta pizzaa',
     'tehtavat.js',
     '    rivi2.textContent = tayttyneet === pizzoja',
     '    rivi2.textContent = tayttyneet >= 1',
     'koe=1&ruudut=1'),

    ('P86/9: veto alkaa vasta pidon jalkeen',
     'tehtavat.js',
     '        if (matka > KYNNYS) aloitaVeto();   // sormi ja hiiri samalla ehdolla',
     '        if (matka > 9999) aloitaVeto();   // sormi ja hiiri samalla ehdolla',
     'koe=1&ruudut=1'),

    ('P86/9: laskurivit eivat jaa kuittaukseen',
     'tehtavat.js',
     "    lasku.classList.add('sailyta');     // rivi on nyt valmis lause, ks. ylla",
     "    lasku.classList.add('sailytaXX');",
     'koe=1&ruudut=1'),

    # 🔴 MITATTU VIKA, EI KUVITELTU (9.12.2026, selaimesta): veto kutsui
    # `valitse`a, joka on kaksisuuntainen — jo valitun sienen vetaminen
    # perui valinnan, sieni jai hyllylle ja ruudulle tuli «Valitse ensin
    # sieni hyllylta.» juuri kun lapsi teki taysin oikein.
    ('P86/9: veto peruu jo tehdyn valinnan',
     'tehtavat.js',
     '      aseta(oma, omaNro);',
     '      valitse(oma, omaNro);',
     'koe=1&ruudut=1'),

    # P57 kohta 2 (Marko 9.12.2026 puhelimella): lopputulos jaa, kunnes lapsi
    # jatkaa. Mutaatio palauttaa tasmalleen sen ajastimen joka tassa oli.
    ('P57/9: lopputulos katoaa ajastimella, ei lapsen tahdissa',
     'tehtavat.js',
     '    kerro(palaute, loppu, true);',
     '    kerro(palaute, loppu, true); setTimeout(valmis, 1600);',
     'koe=1&ruudut=1'),

    # P57 kohta 2 · YHTEINEN LOPETUS (Marko 9.12.2026: «Laita se kaikkiin»).
    # Yksi apuri, yksi mutaatio: tama rikkoo lopetuksen KAIKISSA luukuissa
    # yhdella rivilla — juuri se on jaetun komponentin arvo vartijalle.
    ('P57: lopetusnappi jatkaa itsestaan, lapsi ei ehdi katsoa',
     'tehtavat.js',
     '  paikka.appendChild(n);',
     '  paikka.appendChild(n); valmis();',
     'koe=1'),
    # Marko 9.12.2026: «Ei ainakaan vasempaan laitaan tasattuna.»
    ('P57: lopetusnappi valuu vasempaan laitaan',
     'kalenteri.css',
     'margin:18px auto 0',
     'margin:18px 0 0',
     'koe=1'),
    # Luukun 1 kivet lentavat omilla animaatioillaan, ja useampi
    # takaisinkutsu nakee «kaikki loytyneet». Ilman tata vartiota ruudulle
    # tulee kaksi Jatkaa allekkain (mitattu 9.12.2026).
    ('P57: sama tehtava saa kaksi lopetusnappia',
     'tehtavat.js',
     "  var vanha = paikka.querySelector('.nappi--lopeta');",
     '  var vanha = null;',
     'koe=1'),

    # P76 kohta 5: galleria on vartioitava, koska se ajetaan kasin.
    # Tyhja galleria nayttaa samalta kuin «ei vikoja».
    ('P76/5: kavelya ei voi pysayttaa kuvakaappausta varten',
     'kalenteri.js',
     "    var v = par.get('pysayta');",
     "    var v = null;"),

    ('P76/5: pysahdys ei kirjoita kuittausta gallerialle',
     'kalenteri.js',
     "      pys.textContent = 'PYSAYTETTY luukku ' + paiva",
     "      pys.textContent = 'luukku ' + paiva"),

    # P74 kohta 3: luukun 7 loppukuittaus. ⚠️ Tama mutaatio on olemassa
    # koska vartija oli LAKANNUT AJAMASTA luukussa 7 (mitattu 8.12.2026)
    # ja kattavuuslippu nousi luukussa 13 — vihrea ilman mittausta.
    ('P74/7: loppukuittaus ei kerro lapsen omaa vastausta',
     'tehtavat.js',
     "      valmis('Vastasit ' + vastaus + '. Paperista puuttui '",
     "      valmis('Paperista puuttui '"),

    ('P77: luukun 7 yhdistetty paperi katoaa kuittauksessa',
     'tehtavat.js',
     "  var paperi = e('div', 'paperi sailyta');",
     "  var paperi = e('div', 'paperi');",
     'koe=1&ruudut=1'),

    ('P77: luukun 1 syttynyt lyhty katoaa kuittauksessa',
     'tehtavat.js',
     "e('div', 'kivikehys sailyta')",
     "e('div', 'kivikehys')",
     'koe=1&ruudut=1'),

    ('P77: luukun 4 koottu pizza katoaa kuittauksessa',
     'tehtavat.js',
     "e('div', 'pizzat sailyta')",
     "e('div', 'pizzat')",
     'koe=1&ruudut=1'),

    ('P77: kuittauslause tulee tuotoksen ylle',
     'jaettu.js',
     '    kaari.insertBefore(laatikko, merkki);',
     '    kaari.appendChild(laatikko);',
     'koe=1&ruudut=1'),

    ('luukun 6 «Valmis» ei ole saavutettavissa vierittamalla',
     'kalenteri.css',
     '.imurit__valmis{display:block;margin:10px auto 0}',
     '.imurit__valmis{display:block;margin:10px auto 0;position:fixed;top:-900px}',
     'koe=1&ruudut=1'),

    ('luukun 6 valittu luku ei paady laskuriviin',
     'tehtavat.js',
     '      vastaus = luku;\n      piirraLasku();',
     '      vastaus = luku;'),

    ('luukun 6 tomaatti menee siniseen keltaisen vuorolla',
     'tehtavat.js',
     '    if (mihin !== kohde()) {                     // oikea sailio, vaara vuoro',
     '    if (false) {'),

    ('luukun 6 vastausvalinnat nakyvat jo ennen siirtoja',
     'tehtavat.js',
     "  var valinnat = e('div', 'valinnat');\n  valinnat.style.display = 'none';",
     "  var valinnat = e('div', 'valinnat');"),

    # 📐 Mitattu vika 4.12.2026 (luukut 8-24 -katselmus): epaonnistuneen
    # leikkauksen ajastin pyyhki ONNISTUNEEN leikkauksen puolikkaat, jos
    # lapsi korjasi leikkauksensa 1,5 s:n sisalla.
    # ⚠️ Tassa oli 7.12.2026 asti mutaatio «luukun 8 vanha ajastin pyyhkii
    # korjatun leikkauksen» (`if (leikattu) return;` pois). Se vartioi
    # AJASTIMEN sisalla olevaa salpaa, ja P77 kohta 2 poisti koko ajastimen:
    # hylatyt lautaset jaavat nakyviin kunnes lapsi koskee palaan. Mutaatiolla
    # ei ole enaa ankkuria, ja sen tilalla on «hylatyt lautaset pyyhkiytyvat
    # ajastimella», joka vartioi samaa saantoa oikeasta suunnasta: kello ei
    # pyyhi tulosta. ⛔ Ala palauta vanhaa riviä.

    # P47: luukun 15 pala on kuva eika piirros (sama korjaus kuin
    # luukussa 8 3.12., joka ei osunut tanne).
    ('luukun 15 pala piirretaan taas koodilla',
     'tehtavat.js',
     "    var kuva = e('img', 'kiila');",
     "    var kuva = svg('svg', { viewBox: '0 0 100 100', class: 'kiila' });"),

    # P62 kohta 9 kaikille luukuille: kosketuskohde on 36 px.
    # 15.12.2026: lautasen pala on KUVAA ja kohde on lautanen. Jos pala
    # muuttuu taas napattavaksi, sen pienuus (5–7 palaa: ~21 px) on vika.
    ('luukun 15 pala lautasella muuttuu taas pieneksi kosketuskohteeksi',
     'kalenteri.css',
     '.lautanen .kiila { pointer-events: none; }',
     ''),
    ('luukun 15 poydan pala kutistuu alle 36 px:n',
     'kalenteri.css',
     '.kiila-nappi {',
     '.kiila-nappi { width: 28px !important; height: 28px !important; min-width: 0 !important; min-height: 0 !important;'),

    # Kalenterin eniten napautettu kontrolli. Kaksi eri mutaatiota:
    # ala kutistuu (vaite a) ja ala kasvaa naapurin paalle (vaite b).
    ('luukun kosketusala kutistuu alle 36 px:n',
     'kalenteri.css',
     '  width:36px;height:36px;transform:translate(-50%,-50%);border-radius:50%}',
     '  width:30px;height:30px;transform:translate(-50%,-50%);border-radius:50%}'),

    ('luukun kosketusala kasvaa naapurin paalle',
     'kalenteri.css',
     '  width:36px;height:36px;transform:translate(-50%,-50%);border-radius:50%}',
     '  width:52px;height:52px;transform:translate(-50%,-50%);border-radius:50%}'),

    # 📐 4.12.2026: tassa oli mutaatio «luukun 6 tomaatti hyppaa
    # keltaisesta siniseen», ja se EI MENNYT LAPI — rivi, jota se
    # mutatoi, oli kuollutta koodia (P66:n jaadytys hoitaa saman
    # aiemmin). Rivi poistettiin, ja alkuperaista 4.12.:n vikaa vartioi
    # nyt «luukun 6 hyvaksytty sailio sulaa taas». ⛔ Ala lisaa mutaatiota
    # takaisin ilman rivia, jota se mutatoi.

    # ⛔ Torjuttu tomaatti ei saa moittia: sailio on taynna, lapsi ei
    # tehnyt virhetta. Palautteen on toistettava voimassa oleva ohje.
    ('luukun 6 vaara vuoro moittii lasta',
     'tehtavat.js',
     '      torju(t, OHJEET[vaihe]);',
     "      torju(t, 'Vaarin!');"),

    # P64 (Marko 4.12.2026): luukun 7 tehtava uusiksi — arvaus, etsiminen
    # kannelta, palat yhteen ja paivien laskeminen yksi kerrallaan.
    # ⚠️ ENSIMMAINEN NAISTA VARTIOI VARTIJAA: `vierita` ei ole olemassa
    # `tehtavat.js`:n nakyvyysalueessa, ja sama kutsu oli jo luukussa 6
    # funktion viimeisena lauseena — mikaan nakyva ei rikkoutunut, ja
    # kavely oli vihrea. Nyt kavely kaataa itsensa kiinni jaaneesta
    # heitosta, ja tama mutaatio todistaa sen.
    ('luukun 7 vieritys kutsuu toisen tiedoston funktiota',
     'tehtavat.js',
     "        vieritaNakyviin(laatikko, 'nearest');",
     "        vierita(laatikko, 'nearest');"),

    ('luukun 7 lautanen peittaa paperin revityn reunan',
     'kalenteri.css',
     '.laatikko__lautanen{position:absolute;left:30%;top:43%;width:25%;',
     '.laatikko__lautanen{position:absolute;left:27%;top:36%;width:31%;'),

    # ⚠️ Marko poisti erillisen laskuvaiheen kesken tyon (14.11.2026):
    # paivat tulevat palojen mukana. Vanhat kaksi mutaatiota koskivat
    # laskuvaihetta, ja ne vaihtuivat naihin.
    ('luukun 7 palat liittyvat ilman paivia',
     'tehtavat.js',
     "    var ala = pala(puuttuvat, ALA_KUVA, ALA_RIVIT, 'ala');",
     "    var ala = pala([], ALA_KUVA, ALA_RIVIT, 'ala');"),

    # ⚠️ KAKSI MUTAATIOTA POISTETTU 7.12.2026 (P74): «luukun 7
    # loppukysymys jaa esittamatta» ja «kuittaus ei kerro arvausta»
    # koskivat NELJATTA VAIHETTA, jota ei enaa ole — luukku kysyy kerran.
    # Tilalla ovat listan karjen kolme P74-mutaatiota.
    ('luukun 7 lautanen heilahtaa heti',
     'tehtavat.js',
     '    }, 10000);',
     '    }, 0);'),

    ('luukussa 7 painallus aloittaa vedon',
     'tehtavat.js',
     "      v = { x: ev.clientX, y: ev.clientY, alkoi: false };",
     "      v = { x: ev.clientX, y: ev.clientY, alkoi: true };\n"
     "      el.classList.add('vedossa');"),

    # P50 kohta 2 (Marko 3.12.2026): koottu pizza oli yhtenainen kuva,
    # eika lapsi nahnyt mista paloista han sen kokosi.
    ('luukun 4 pizzan palat sulautuvat taas yhteen',
     'tehtavat.js',
     'var PALOJEN_RAKO = 0.55;',
     'var PALOJEN_RAKO = 0;'),

    ('luukun 4 palalta katoaa oma reuna',
     'kalenteri.css',
     '  line-height:0;cursor:pointer;filter:var(--pala-reuna)}',
     '  line-height:0;cursor:pointer}'),

    # P50 (Marko 3.12.2026, kuvakaappaus puhelimesta): valitun palan alla
    # oli NAPIN muotoinen kerman nelio, vaikka pala on kolmio.
    ('luukun 4 valittu pala istuu taas neliolla',
     'kalenteri.css',
     '.pala--valittu{transform:translateY(-8px) scale(1.18) rotate(var(--pala-kierto, 0deg));\n'
     '  filter:drop-shadow(0 10px 8px rgba(60,30,5,.35)) var(--pala-reuna)}',
     '.pala--valittu{transform:scale(1.22) !important;\n'
     '  box-shadow:0 8px 18px rgba(0,0,0,.3);background:#fff4e2}'),

    # Sama vika toisesta suunnasta: kierto katoaa, jos se kirjoitetaan
    # sisatyyliin ja valinta ylikirjoittaa koko `transform`-ominaisuuden.
    ('luukun 4 valinta pyyhkii palan kierron',
     'kalenteri.css',
     '.pala--valittu{transform:translateY(-8px) scale(1.18) rotate(var(--pala-kierto, 0deg));',
     '.pala--valittu{transform:translateY(-8px) scale(1.18);'),

    # ⛔ P126: RESEPTI ODOTTAA LUUKKUA (muistio 70). Yksikaan luukku ei
    # kayta `TEHTAVAT.resepti`a, joten kavelija ei mittaa sita, ja nama
    # kaksi jaisivat hengiin. Palauta ne, kun resepti saa luukun.
    # # P54 (3.12.2026): koordinaattori mittasi ruudulta «iso harmaanbeige
    # # suorakulmio ohuin vaalein viivoin». Se oli `.resepti`n oma taustavari.
    # ('luukun 16 kaaro on taas koodilla piirretty laatikko',
    #  'kalenteri.css',
    #  '     nayttaa koodilla piirretylta. Pohja on nyt reseptikuva itse. */\n}',
    #  '     nayttaa koodilla piirretylta. Pohja on nyt reseptikuva itse. */\n'
    #  '  background: rgba(120, 85, 50, .18);\n}'),
    #
    # # Himmea pohja taydella peitolla olisi valmis resepti: tehtavaa ei olisi.
    # ('luukun 16 reseptipohja ei ole himmea',
    #  'kalenteri.css',
    #  '  opacity: .22;',
    #  '  opacity: 1;'),

    ('luukussa 7 paperin pala peilataan',
     'kalenteri.css',
     '.paperi__pinta{position:absolute;inset:0;background-size:100% 100%;\n'
     '  background-repeat:no-repeat}',
     '.paperi__pinta{position:absolute;inset:0;background-size:100% 100%;\n'
     '  background-repeat:no-repeat;transform:scaleX(-1)}'),

    # Alapala kapeammaksi: repeamat eivat enaa kohtaa, mutta mikaan ei kaadu.
    ('luukussa 7 alapala on eri levyinen',
     'kalenteri.css',
     '.paperi__arkki--ala{aspect-ratio:700/556;animation:paperiLiukuu .5s ease}',
     '.paperi__arkki--ala{aspect-ratio:700/556;animation:paperiLiukuu .5s ease;width:70%}'),

    ('luukussa 7 paperi on taas CSS-laatikko',
     'tehtavat.js',
     "    pinta.style.backgroundImage = 'url(\"' + kuva + '\")';",
     "    pinta.style.background = '#fdf8ec';"),

    ('luukussa 8 ei voi raahata',
     'tehtavat.js',
     "  lava.addEventListener('pointermove', function (ev) { if (raahaa) aseta(ev); });",
     "  lava.addEventListener('pointermove', function (ev) { if (false) aseta(ev); });"),

    ('luukussa 8 nuolinappaimet eivat toimi',
     'tehtavat.js',
     "    kulma = Math.max(ALKU + 4, Math.min(LOPPU - 4, kulma + askel));",
     '    kulma = kulma;'),

    # Jos poikkeama on liian salliva, mika tahansa leikkaus kelpaa — ja
    # «jaa tasan» lakkaa olemasta tehtava.
    ('luukussa 8 mika tahansa leikkaus kelpaa',
     'tehtavat.js',
     '    var tasan = jakoTasan(osuus, o.poikkeama);',
     '    var tasan = true;'),

    # P19 (30.11.2026): viiri roikkuu kuvan paalle, mutta luukut 15, 3 ja
    # 10 ovat kuvan ylareunassa eivatka saa jaada sen alle.
    ('viiri peittaa ylareunan luukut',
     'kalenteri.css',
     '.palkki__pl img{width:70px;height:auto;display:block;',
     '.palkki__pl img{width:260px;height:auto;display:block;'),

    # ⚠️ P21 (30.11.2026): taysleveassa palkissa taustan ylivenytys toi
    #    vaakavierityksen. Mutaatio palauttaa venytyksen ulompaan kerrokseen.
    ('ylapalkin tausta vierittaa sivua vaakasuunnassa',
     'kalenteri.css',
     '.palkki__tausta{position:absolute;inset:0;z-index:-1;overflow:hidden}',
     '.palkki__tausta{position:absolute;inset:0;z-index:-1;transform:scaleX(1.04)}'),

    # ⚠️ Ankkuri vaihtui P21:ssa (30.11.2026): kuva tulee nyt muuttujasta,
    #    jota SEKA ylapalkki etta sivun tausta lukevat.
    ('ylapalkin tausta ei seuraa vaihekuvaa',
     'kalenteri.js',
     "  document.documentElement.style.setProperty('--vaihekuva', 'url(\"' + uusi + '\")');",
     "  document.documentElement.style.setProperty('--vaihekuva', 'none');"),

    # P18 (30.11.2026): kertojan koukku on luukun viimeinen asia ja oma
    # aanensa. Tavallisena tarinana se sulautuu kohtaukseen.
    ('koukku renderoityy tavallisena tarinana',
     'kalenteri.js',
     "    if (o.laji === 'koukku') { lisaaKoukku(o.html); nyky.kohta++; continue; }",
     "    if (o.laji === 'koukku') { lisaaTarina(o.html); nyky.kohta++; continue; }"),

    # ⚠️ LIPPUJA ON KAKSI, JA VAIN TOINEN PITAA OPASTUKSEN KIINNI
    #    (3.12.2026). Ankkuri oli `merkitseOpastus('tervetuloa')` eli VANHA
    #    lippu, jonka ainoa lukija on `opastusNahty`in toinen haara. Sen
    #    poistaminen ei avaa opastusta uudelleen, koska `tervetuloa2` on yha
    #    kirjattu — mutaatio meni lapi ilman etta mikaan oli rikki.
    #    📐 Mitattu koko 44:n sarjassa: 2 lapimenoa 44:sta, tama toinen.
    ('opastus aukeaa joka kerta',
     'kalenteri.js',
     '  merkitseOpastus(TERVEHDYS_LIPPU);',
     '  /* merkinta pois */;'),

    ('paivan luukku sykkii avaamisen jalkeenkin',
     'kalenteri.js',
     "      if (p.paiva === tanaan && tila.avatut.indexOf(p.paiva) < 0) {",
     "      if (p.paiva === tanaan) {"),

    # Paivan luukun syke on apu sille joka ei loyda — ei vastaus kaikille.
    ('paivan luukku paljastaa itsensa heti',
     'kalenteri.css',
     '.luukku--tanaan::before{animation:kimalla 2.5s ease-in-out 8s infinite}',
     '.luukku--tanaan::before{animation:kimalla 2.5s ease-in-out infinite}'),

    ('Aloita alusta on suoraan napautettavissa',
     'index.html',
     '<details class="valikko__laatikko valikko__laatikko--vakava">',
     '<details class="valikko__laatikko valikko__laatikko--vakava" open>'),

    # ⚠️ ANKKURI OLI 4.12.2026 ASTI luukun 7 lause «Sen kainalossa naytti
    # olevan paperikaaro.», ja se katosi kasikirjoituksesta aanitysten
    # mukana (ed03119) — eli vaite oli ilman vartijaa siihen asti kun
    # `--ankkurit` sanoi sen. Luukku 1 on aanitetty ja vakiintunut.
    ('osan tunnetila vuotaa lapsen naytolle',
     'tarina.js',
     'Kaikkialla tehtaassa oli pimeää ja kylmää.',
     'Kaikkialla tehtaassa oli pimeää ja kylmää.</p><p><em>Tunnetila: koe</em>'),

    # P55 · luukun tunniste. Kolme eri vikaa: tunniste katoaa, paivamaara
    # palaa otsikkoon, ja tunniste on luettavissa vain tummalla pohjalla.
    ('luukun tunniste katoaa otsikosta',
     'kalenteri.js',
     "tunnus.className = 'luukkutunnus';",
     "tunnus.className = 'luukkutunnus-ei';"),

    ('paivamaara palaa luukun otsikkoon',
     'kalenteri.js',
     "tunnus.textContent = 'Luukku ' + l.paiva + ':';",
     "tunnus.textContent = l.paiva + '. joulukuuta:';"),

    # ⚠️ Tama on se mutaatio, jonka takia kontrastiväite on olemassa: kirkas
    # kulta on taysin kelvollista CSS:aa ja nayttaa koodissa oikealta.
    ('tunniste maalataan kirkkaalla kullalla vaalealle arkille',
     'kalenteri.css',
     '.luukkutunnus{color:var(--kulta-tumma);font-weight:800}',
     '.luukkutunnus{color:var(--kulta);font-weight:800}'),

    ('tunnisteelle palaa taustalaatikko',
     'kalenteri.css',
     '.luukkutunnus{color:var(--kulta-tumma);font-weight:800}',
     '.luukkutunnus{color:var(--kulta-tumma);font-weight:800;background:#efe6d8}'),

    # ⚠️ TAMA ON SE VIKA, JONKA P55 ITSE TEKI. Palkissa oli kaksi lasta, ja
    # `space-between` tyonsi kytkimet oikeaan reunaan. Kun paivalappu
    # poistui, ainoa lapsi jai rivin alkuun — mitattuna x=28 ja x=78.
    ('kytkimet valuvat ylapalkin vasempaan reunaan',
     'kalenteri.css',
     '.ylapalkki{display:flex;align-items:center;justify-content:flex-end;',
     '.ylapalkki{display:flex;align-items:center;justify-content:space-between;'),

    # P57 · lisatehtava korttina ja lopputuloksen «Jatka». Viisi vikaa,
    # ja ne ovat eri vikoja: kortti katoaa, kehys katoaa, nappi kevenee
    # linkiksi, kortin kuva on vaarasta luukusta, ja kortti kutistuu
    # takaisin pilleriksi. ⛔ Ajastimen paluuta EI mutatoida taalla: se
    # on lahdekoe osassa 1, ja sen mutaatiot ajetaan siella sekunnissa.
    ('lisatehtavan kortti katoaa',
     'kalenteri.js',
     "kortti.className = 'lisakortti';",
     "kortti.className = 'lisakortti-ei';"),

    ('lisatehtavakortilta katoaa kehys',
     'kalenteri.css',
     'border:2px solid #d9a441;border-radius:14px;',
     'border:0;border-radius:14px;'),

    # ⚠️ Tama on se vika, jota vastaan paanappivertailu on: `nappi--vaalea`
    # on taysin kelvollinen luokka ja nayttaa koodissa oikealta.
    ('kortin nappi kevenee vaaleaksi',
     'kalenteri.js',
     "  n.className = 'nappi';\n  n.textContent = lisa.korttiNappi",
     "  n.className = 'nappi nappi--vaalea';\n  n.textContent = lisa.korttiNappi"),

    ('kortin kuva haetaan vaarasta kansiosta',
     'kalenteri.js',
     "kuva.src = 'kuvat/' + lisa.korttiKuva;",
     "kuva.src = 'varityskuvat/' + lisa.korttiKuva;"),

    ('kortti kutistuu pilleriksi',
     'kalenteri.css',
     '.lisakortti__kuva{flex:0 0 auto;height:clamp(72px,22vw,96px);',
     '.lisakortti__kuva{flex:0 0 auto;height:clamp(8px,1vw,10px);'),

    # ⛔ P131: AVAUS ODOTTAA LUUKKUA (17.12.2026). Luukku 18 on nyt
    # pizzanleikkuu, eika yksikaan luukku kayta `TEHTAVAT.avaa`a, joten
    # kavelija ei mittaa sita, ja tama jaisi hengiin. Palauta se, kun
    # avaus saa luukun.
    # # ⚠️ AJASTIMEN PALUUTA EI MUTATOIDA TAALLA, vaikka se on P57:n ydin:
    # # osan 1 lahdekoe nappaa sen sekunnissa ilman Chromea, ja se on siella
    # # todistettu kolmella mutaatiolla. Tama mutaatio mittaa sen, mita
    # # lahdekoe EI nae: lopputulos katoaa ruudulta vaikka nappi jaa.
    # ('avatut sakit eivat jaa nakyviin «Jatka»-napin ajaksi',
    #  'tehtavat.js',
    #  "    ruudukko.classList.add('avaus--valmis');",
    #  "    ruudukko.classList.add('avaus--valmis-ei');"),
]

# ⚠️ ÄÄNITTÄMÄTÖN NIMI EI SAA OLLA «KUUNTELE UUDELLEEN» -NAPIN OHJE (P93 A.2),
#    ja luukun 19 kavelija vaittaa sen kaksipuolisesti. Mutta saanto on
#    mitattavissa VAIN NIIN KAUAN KUIN AANTA EI OLE: aanitetylla aanella
#    «ilmoita aina» on sama kuin oikea koodi. Siksi nama kaksi mutaatiota
#    ovat sarjassa vain silloin, kun luukun 19 aani puuttuu levylta (P132:
#    aanite tulee myohemmin). ⛔ Ala siirra niita listaan ehdottomina: ne
#    olisivat aikapommi, joka punertaa sinä paivana kun Marko aanittaa.
if not os.path.exists(os.path.join(SIVU, 'aanet', 'tehtava-19-1.m4a')):
    MUTAATIOT.append(
        ('P132: aanittamaton ohje ilmoitetaan ohjeeksi',
         'tehtavat.js',
         "  apu.onkoAani(nimi).then(function (on) { if (on) apu.soitaOhje(nimi); });",
         "  apu.onkoAani(nimi).then(function () { apu.soitaOhje(nimi); });",
         'PUHELIN'))
if not os.path.exists(os.path.join(SIVU, 'aanet', 'tehtava-19-kierros-1.m4a')):
    MUTAATIOT.append(
        ('P132: aanittamaton kierrosaani ilmoitetaan ohjeeksi',
         'tehtavat.js',
         "    apu.onkoAani(nimi).then(function (on) { if (on && !ohi) apu.soitaOhje(nimi); });\n"
         "  }\n\n  piirra();\n  kerro(palaute, VAST.alku || '');",
         "    apu.onkoAani(nimi).then(function () { if (!ohi) apu.soitaOhje(nimi); });\n"
         "  }\n\n  piirra();\n  kerro(palaute, VAST.alku || '');",
         'PUHELIN'))


# 🔴 MUTAATIOAJON AIKABUDJETTI ON SAMA KUIN OSASSA 2, EIKA `aja_sivu`n
#    OLETUS. 📐 Mitattu 11.12.2026: luukun 12 uusi tehtava (P95) pidensi
#    lapikavelya noin seitsemalla sekunnilla, ja 120 s:n oletus EI enaa
#    riittanyt — sivu jai kesken, `#koetulos` jai kirjoittamatta, ja
#    mutaatiosarja luki jokaisen rivin «sivu kaatui — huomattiin».
#    Kaikki 215 mutaatiota olivat siis vihreita ILMAN ETTA YKSIKAAN NIISTA
#    OLI MITATTU. Sama vikaluokka kuin tyhja rajaus, mutta hiljaisempi:
#    tama ei edes tulosta nollaa.
MUTAATIO_BUDJETTI = 260000


def mutaatioperustila():
    """Positiivinen kontrolli: mutatoimaton kopio samalla budjetilla.

    ⛔ ILMAN TATA MUTAATIOSARJA EI MITTAA MITAAN SILLA HETKELLA, JONA
    LAPIKAVELY LAKKAA MAHTUMASTA BUDJETTIIN — ja oire on «kaikki
    huomattiin», eli tasan silta kuin sarja olisi tayden terva. Tama ajaa
    perustilan kerran ja vaatii, etta se on vihrea: vasta sen jalkeen
    mutaation punainen tulos tarkoittaa mutaatiota.
    """
    kansio, kohde = hiekka()
    try:
        teksti = aja_sivu(kohde, 'koe=1', budjetti=MUTAATIO_BUDJETTI)
        if teksti is AIKAKATKAISU:
            return ['MUTAATIOSARJAA EI VOI MITATA: perustilan ajo '
                    'aikakatkaistiin']
        if not teksti:
            return ['MUTAATIOSARJAA EI VOI MITATA: mutatoimaton sivu ei '
                    'kirjoita tulosta %d ms:n budjetilla — jokainen mutaatio '
                    'nayttaisi «huomatulta» ilman etta mitaan mitataan'
                    % MUTAATIO_BUDJETTI]
        if '✅' not in teksti:
            return ['MUTAATIOSARJAA EI VOI MITATA: perustila on punainen '
                    '(%s)' % teksti.strip().splitlines()[0][:90]]
        return []
    finally:
        shutil.rmtree(kansio, ignore_errors=True)


def mutaatiot():
    if not os.path.exists(CHROME):
        print('Mutaatiot: EI MITATTAVISSA (Chromea ei loydy)')
        return []
    # `--vain=teksti` ajaa vain ne mutaatiot joiden nimessa teksti esiintyy.
    # ⚠️ TYHJA RAJAUS ON VIRHE EIKA TAYSI SARJA. Norsu-projektissa mitattu
    #    3.12.2026: suodatin joka ei osunut mihinkaan tulosti «jokainen
    #    mutaatio huomattiin» — nolla ajoa nayttaa talta kuin 44 vihreaa.
    #    Siksi osumien maara tulostetaan ja nolla palauttaa virheen.
    rajaus = None
    for a in sys.argv:
        if a.startswith('--vain='):
            rajaus = a.split('=', 1)[1]
    sarja = MUTAATIOT
    if rajaus is not None:
        sarja = [r for r in MUTAATIOT if rajaus in r[0]]
        print('Mutaatiot: rajaus %r osuu %d/%d'
              % (rajaus, len(sarja), len(MUTAATIOT)))
        if not sarja:
            return ['mutaatiorajaus %r ei osu yhteenkaan nimeen' % rajaus]
    perus = mutaatioperustila()
    # ⚠️ KIRJALLA ON OMA PERUSTILANSA. Kalenterin vihrea perustila ei kerro,
    #    kirjoittaako kirjan itsetesti tuloksen lainkaan: ilman tata
    #    rikkinainen kirjakoe nayttaisi jokaisen KIRJA-mutaation huomatulta.
    if not perus and any(len(m) > 4 and m[4] == 'KIRJA' for m in sarja):
        _kk, _kh = hiekka()
        try:
            _kt = aja_sivu(_kh, 'koe=1&kaikki=1', sivu='kirja.html', budjetti=30000)
            if _kt is AIKAKATKAISU or not _kt or '✅' not in _kt:
                perus = ['MUTAATIOSARJAA EI VOI MITATA: kuvakirjan perustila ei ole '
                         'vihreä (%s)' % (_kt if isinstance(_kt, str) else _kt)]
        finally:
            shutil.rmtree(_kk, ignore_errors=True)
    if perus:
        for rivi_ in perus:
            print('   🔴 ' + rivi_)
        return perus
    virheet = []
    hailyvat = []    # vartija lauekesi vasta uusinnalla
    for rivi in sarja:
        nimi, tiedosto, vanha, uusi = rivi[:4]
        kysely = rivi[4] if len(rivi) > 4 else 'koe=1'
        # ⚠️ `PUHELIN` AJAA KEHYSSIVUN (osa 5): mutaatio joka nakyy VAIN
        #    puhelimen leveydella ei ole mitattavissa 500 px:n ajossa.
        #    📐 Mitattu 7.12.2026: `74vw` vuoti kortin yli 360 px:lla ja oli
        #    taysin nakymaton tavallisessa ajossa.
        puhelin = (kysely == 'PUHELIN')
        # `KIRJA` ajaa kuvakirjan itsetestin (kirja.html, P10).
        kirja = (kysely == 'KIRJA')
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
            # ⚠️ STAATTINEN SAANTO ON VARTIJA SIINA MISSA SELAINVAITE, JA
            # SITA ON AJETTAVA MUTANTILLA. Ilman tata kaksi P71-mutaatiota
            # oli «ei huomattu», vaikka `osa1` hylkaa ne heti: mutaation
            # tuomio luettiin pelkasta kavelysta, joten jonon ohitus EI
            # ollut vartioitu — se vain nayttaytyi vartioituna.
            jonovirheet = []
            for _t3 in ('kalenteri.js', 'tehtavat.js'):
                _p3 = os.path.join(kohde, _t3)
                if os.path.exists(_p3):
                    with open(_p3, encoding='utf-8') as _f3:
                        jonovirheet += jono_tuomio(
                            jono_lue(_f3.read().split('\n')), _t3)
            if jonovirheet:
                print('   ✓ %s (jono-saanto huomasi)' % nimi)
                continue
            # Sama sääntö kolmiovartijalle (P110): staattinen tarkistus on
            # ajettava mutantilla, tai se näyttäytyy vartioituna.
            if kolmiot_samat(kohde):
                print('   ✓ %s (kolmio-saanto huomasi)' % nimi)
                continue
            # Sama sääntö P74:n staattiselle vartijalle (ks. `kysymys_lue`).
            with open(os.path.join(kohde, 'tehtavat.js'), encoding='utf-8') as _f5:
                if kysymys_tuomio(kysymys_lue(_f5.read())):
                    print('   ✓ %s (yksi-kysymys-saanto huomasi)' % nimi)
                    continue
            # Sama P72 kohdan 5 osioportille (ks. `portti_lue`).
            with open(os.path.join(kohde, 'kalenteri.js'), encoding='utf-8') as _f7:
                if portti_tuomio(portti_lue(_f7.read())):
                    print('   ✓ %s (osioportti-saanto huomasi)' % nimi)
                    continue
            # Sama P76 kohdan 5 gallerian pysahdykselle.
            with open(os.path.join(kohde, 'kalenteri.js'), encoding='utf-8') as _f8:
                if galleria_tuomio(_f8.read()):
                    print('   ✓ %s (galleria-saanto huomasi)' % nimi)
                    continue
            # Sama luukun 11 robottisanoille (P92). ⚠️ Puuttuva aani on
            # HILJAISUUTTA, joten selainkavely ei voi huomata sita — vain
            # tama saanto voi. 📐 Ensimmainen versioni luki oikeaa kansiota
            # eika hiekkalaatikkoa, ja mutaatio oli «ei huomattu».
            _rob3 = os.path.join(kohde, 'aanet', 'robotti')
            _t113 = _data11(kohde)
            if _t113 and os.path.isdir(_rob3) and robottisanat_tuomio(
                    robottisanat_nimet(_t113['luvut'], _t113['plus'],
                                       _t113['yhtaSuuri'],
                                       _t113.get('robottiAanet')),
                    {f[:-4] for f in os.listdir(_rob3) if f.endswith('.m4a')}):
                print('   ✓ %s (robottisanat-saanto huomasi)' % nimi)
                continue
            # ⚠️ KEHYSSIVU KOKOAA KAKSI LAPIKAVELYA, JOTEN «VIHREA» ON ERI
            #    EHTO: molempien on oltava ✅. ⛔ Ala lue `'✅' in teksti`a
            #    kehyssivulta — jos toinen leveys on punainen ja toinen
            #    vihrea, teksti sisaltaa yhden ✅:n ja mutaatio nayttaisi
            #    huomaamattomalta juuri silloin kun se huomattiin.
            def _vihrea(t):
                if not t or t is AIKAKATKAISU:
                    return False
                if puhelin:
                    return t.count('✅') == 2 and 'luukku ' not in t
                return '✅' in t

            def _aja():
                if kirja:
                    return aja_sivu(kohde, 'koe=1&kaikki=1', sivu='kirja.html',
                                    budjetti=30000)
                if not puhelin:
                    return aja_sivu(kohde, kysely, budjetti=MUTAATIO_BUDJETTI)
                with open(os.path.join(kohde, 'koe-puhelin.html'), 'w',
                          encoding='utf-8') as _fp:
                    _fp.write(PUHELINSIVU)
                return aja_sivu(kohde, 'x=1', sivu='koe-puhelin.html',
                                budjetti=300000)
            teksti = _aja()
            # ⛔ AIKAKATKAISU EI OLE «HUOMATTU». Ks. `aja_sivu`n kolme tulosta:
            #    ymparistohairio naytaisi muuten vartijalta.
            if teksti is AIKAKATKAISU:
                virheet.append('MUTAATIOTA EI VOITU MITATA (aikakatkaisu): ' + nimi)
                print('   🟡 %s — ajo ei valmistunut, mutaatio jai mittaamatta' % nimi)
                continue
            if teksti is None:
                print('   ✓ %s (sivu kaatui — huomattiin)' % nimi)
                continue
            if _vihrea(teksti):
                # 🔴 YKSI UUSINTA, JA HAILY NAKYY OMANA TULOKSENAAN.
                # 📐 Mitattu 7.12.2026: «luukun 6 tomaatti menee siniseen
                # keltaisen vuorolla» jai huomaamatta 4/6 rinnakkaisessa
                # ajossa ja 1/5 perakkaisessa — ja vaitemaara oli
                # KUMMASSAKIN tapauksessa sama (7256), eli lohko ajettiin.
                # Syy: pudotus on animoitu, joten kuorman alla vaite
                # luetaan ennen kuin siirto on DOMissa. Vartija on siis
                # olemassa muttei ajoituksesta riippumaton.
                # ⛔ Tama ei ole lupa vaientaa: haily listataan nimella ja
                # lasketaan erikseen, jotta sen voi korjata. Mutaatio joka
                # EI lauennut kahdesti on yha punainen.
                toinen = _aja()
                if toinen is AIKAKATKAISU:
                    virheet.append('MUTAATIOTA EI VOITU MITATA (aikakatkaisu): '
                                   + nimi)
                    print('   🟡 %s — uusinta ei valmistunut' % nimi)
                elif not _vihrea(toinen):
                    hailyvat.append(nimi)
                    print('   🟡 %s — hailyva vartija (lauekesi vasta '
                          'uusinnalla)' % nimi)
                else:
                    virheet.append('MUTAATIO EI HUOMATTU: ' + nimi)
                    print('   🔴 %s (kahdesti)' % nimi)
            else:
                print('   ✓ %s' % nimi)
        finally:
            shutil.rmtree(kansio, ignore_errors=True)
    if hailyvat:
        print('   🟡 hailyvia vartijoita: %d (%s)'
              % (len(hailyvat), ', '.join(hailyvat)))
    print('Mutaatiot: %s (%d)'
          % ('🔴 %d' % len(virheet) if virheet else 'OK', len(sarja)))
    return virheet


def nimitormaykset():
    """Peittaako paikallinen `var` ylatason funktion nimen?

    ⚠️ TAMA KAATOI ITSETESTIN 30.11.2026. `var virta = <elementti>`
    kirjoitettiin funktioon, jossa myohemmin kutsuttiin ylatason
    `function virta()`:a — `var` hoistataan koko funktioon, joten kutsu
    sai elementin ja heitti «virta is not a function». Koko itsetesti
    jai ajamatta, eika yksikaan vaite kertonut siita: tulos oli vain
    «#koetulos puuttuu».

    ⛔ Ei poikkeuslistaa. Kun tama kirjoitettiin, osumia oli kaksi
    (`nro`, `jatka`), ja ne nimettiin uudelleen — lista olisi
    vaimentanut juuri sen mita vartioidaan.
    ⓘ Shadowing on laillista JavaScriptia, ja osa osumista voi olla
    taysin harmittomia. Se ei ole peruste paastaa niita lapi: nimen
    vaihtaminen on halvempaa kuin sen todistaminen, ettei kutsua tule.
    """
    virheet = []
    for tiedosto in ('kalenteri.js', 'tehtavat.js'):
        polku = os.path.join(SIVU, tiedosto)
        if not os.path.isfile(polku):
            continue
        with open(polku, encoding='utf-8') as f:
            s = f.read()
        puhdas = re.sub(r'/\*.*?\*/', '', s, flags=re.S)
        puhdas = re.sub(r'//[^\n]*', '', puhdas)
        ylataso = set(re.findall(r'^function\s+([A-Za-z_$][\w$]*)', puhdas, re.M))
        for m in re.finditer(r'\bvar\s+([A-Za-z_$][\w$]*)', puhdas):
            if m.group(1) in ylataso:
                rivi = puhdas[:m.start()].count('\n') + 1
                virheet.append('%s: `var %s` peittaa ylatason funktion (noin rivi %d)'
                               % (tiedosto, m.group(1), rivi))
    print('Nimitormaykset: %s'
          % ('\U0001f534 %d' % len(virheet) if virheet else 'OK'))
    return virheet


def ankkurit():
    """Osuuko jokainen mutaatio koodiin — ILMAN Chromea, sekunnissa.

    ⚠️ AJAUTUNUT ANKKURI ON VAITE ILMAN VARTIJAA, eika se nay mitenkaan
    tavallisessa ajossa: mutaatio ohitetaan ja koe nayttaa vihrealta sen
    osalta. 30.11.2026 kaksi ankkuria oli ajautunut P20:n mukana, ja ne
    loytyivat vasta kun koko mutaatiosarja oli ajettu loppuun.

    ⛔ Tama EI korvaa mutaatiosarjaa. Se kertoo vain, etta ankkuri osuu —
    ei sita, huomaako koe muutoksen. """
    virheet = []
    for rivi in MUTAATIOT:
        nimi, tiedosto, vanha = rivi[0], rivi[1], rivi[2]
        polku = os.path.join(SIVU, tiedosto)
        if not os.path.isfile(polku):
            virheet.append('%s: tiedostoa %s ei ole' % (nimi, tiedosto))
            continue
        with open(polku, encoding='utf-8') as f:
            n = f.read().count(vanha)
        if n != 1:
            virheet.append('%s: ankkuri osuu %s %d kertaa, ei kerran'
                           % (nimi, tiedosto, n))
    print('Ankkurit: %s (%d)'
          % ('\U0001f534 %d' % len(virheet) if virheet else 'OK', len(MUTAATIOT)))
    return virheet


# ---------------------------------------------------------------- osa 4

def varityssivu_tuomio(dom, odotus=24):
    """Rakentuuko varityskuvasivu SELAIMESSA? (P123, 14.12.2026)

    🔴 Tama sivu oli 14.12. livena rikki: HTML kutsui `tulostus.js`:n
    funktiota, jota palvelimen versiossa ei viela ollut, ja sivu naytti
    0 korttia. Mikaan ei huomannut, koska sivua mitattiin vain lahteesta
    (P55). Kortit, leimat ja PDF-linkit luetaan valmiista DOMista."""
    if dom is None:
        return ['varityskuvasivu: selain ei vastannut (aikakatkaisu) — EI MITATTAVISSA']
    kortit = len(re.findall(r'class="vk__kortti"', dom))
    kuvat = re.findall(r'src="(varityskuvat/esikatselu-[^"]+)"', dom)
    pdf = re.findall(r'href="(varityskuvat/luukku-[^"]+)"', dom)
    virheet = []
    if kortit != odotus:
        virheet.append('varityskuvasivu: %d korttia, odotus %d (?kaikki=1) — '
                       'sivu ei rakennu selaimessa' % (kortit, odotus))
    ilman = [k for k in kuvat + pdf if '?v=' not in k]
    if ilman:
        virheet.append('varityskuvasivu: %d osoitetta ilman leimaa, esim. %s (P123)'
                       % (len(ilman), ilman[0]))
    return virheet


# ---------------------------------------------------------------- kuvakirja (P10)

# 📐 21.12.2026 itsetesti ajoi 440 vaitetta. Raja on alempana, jotta
# luukkujen 22–24 korjaus ei kaada koetta, mutta niin korkealla, etta
# kesken kaatunut kavely (kymmenia vaitteita) ei mene lapi vihreana.
KIRJA_VAITTEET_MIN = 500


def tekijat_kappaleet(html, kirja=False):
    """Tekijat-kappaleet tekstina: kalenterin valikosta tai kirjan sivulta."""
    if kirja:
        m = re.search(r'<section[^>]*id="tekijat"[^>]*>(.*?)</section>', html, re.S)
    else:
        m = re.search(r'<summary><span>Tekijät</span>.*?</summary>(.*?)</details>', html, re.S)
    if not m:
        return None
    return [re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', p)).strip()
            for p in re.findall(r'<p\b[^>]*>(.*?)</p>', m.group(1), re.S)]


def tekijat_tuomio(index_html, kirja_html):
    """Kuvakirjan Tekijat-sivu = kalenterin Tekijat-laatikko (P22).

    Teksti on kirjoitettu kahteen paikkaan, koska kirja ei lataa kalenteria.
    Tama vartija tekee kopiosta turvallisen: kumpaakaan ei voi muuttaa yksin."""
    a = tekijat_kappaleet(index_html)
    b = tekijat_kappaleet(kirja_html, kirja=True)
    if not a:
        return ['Tekijät-laatikkoa ei löydy index.html:stä']
    if not b:
        return ['kuvakirjan Tekijät-sivua ei löydy kirja.html:stä']
    if a != b:
        ero = next((i for i in range(max(len(a), len(b)))
                    if (a[i:i + 1] or [''])[0] != (b[i:i + 1] or [''])[0]), 0)
        return ['kuvakirjan Tekijät eroaa kalenterista kappaleessa %d: «%s» vs. «%s» (P22)'
                % (ero + 1, ((a[ero:ero + 1] or [''])[0])[:50], ((b[ero:ero + 1] or [''])[0])[:50])]
    return []


def tekijat_itsetesti():
    kal = ('<summary><span>Tekijät</span><span>X</span></summary>'
           '<p><strong>A:</strong> yksi</p><p>kaksi</p></details>')
    kir = '<section class="kirjasivu" id="tekijat"><h2>T</h2><p><strong>A:</strong>\n yksi</p><p>kaksi</p></section>'
    tapaukset = [('sama', kal, kir, 0),
                 ('muutettu', kal, kir.replace('kaksi', 'kolme'), 1),
                 ('puuttuva kappale', kal, kir.replace('<p>kaksi</p>', ''), 1),
                 ('ei kirjan sivua', kal, '<p>yksi</p>', 1)]
    virheet = []
    for nimi, a, b, odotus in tapaukset:
        saatu = len(tekijat_tuomio(a, b))
        if saatu != odotus:
            virheet.append('tekijat_itsetesti: «%s» antoi %d loydosta, odotus %d'
                           % (nimi, saatu, odotus))
    return virheet


def kirja_osa():
    """Kuvakirja (P10): itsetesti selaimessa, Tekijat ja selaimen oma
    tuloste. → virheet."""
    virheet = []
    kansio, kohde = hiekka()
    try:
        tulos = aja_sivu(kohde, 'koe=1&kaikki=1', hiljaa=True, sivu='kirja.html',
                         budjetti=30000)
        if tulos is AIKAKATKAISU:
            virheet.append('kuvakirjan itsetesti: EI MITATTAVISSA (aikakatkaisu)')
        elif not tulos:
            virheet.append('kuvakirjan itsetesti ei kirjoittanut tulosta (sivu kaatui?)')
        else:
            if '✅' not in tulos:
                virheet.extend('kuvakirja: ' + x for x in tulos.strip().splitlines()[:12])
            if vaitteita(tulos) < KIRJA_VAITTEET_MIN:
                virheet.append('kuvakirjan itsetesti ajoi vain %d väitettä (raja %d)'
                               % (vaitteita(tulos), KIRJA_VAITTEET_MIN))
        # ⚠️ SELAIMEN OMA TULOSTE, kaikki 24 luukkua. Itsetesti lukee
        #    tulostussaannot tyylipuusta; tama tulostaa sivun ja laskee arkit.
        #    📐 Mitattu 21.12.2026: kalenteri.css:n `body > *` -saanto teki
        #    kirjasta yhden tyhjan sivun, eika ruudulla nakynyt mitaan.
        #    📐 Samana paivana: webp-kuvin 22 luukkua = 145 Mt / 17,5 s ja 24
        #    luukkua ei valmistunut 300 s:ssa; JPEG-muunnoksen kanssa 24
        #    luukkua = 69 sivua / 24 Mt / 4 s. Siksi koesivu tekee saman kuin
        #    «Tulosta kirja» -nappi ennen `print()`ia (`valmisteleTuloste`).
        #    Sivu kirjoitetaan vain hiekkaan, ei sivustolle.
        with open(os.path.join(kohde, 'kirja.html'), encoding='utf-8') as f:
            koesivu = f.read().replace(
                '</body>', '<script>addEventListener("load", function () '
                '{ KIRJA.valmisteleTuloste(); });</script>\n</body>')
        with open(os.path.join(kohde, '_kirjatuloste.html'), 'w', encoding='utf-8') as f:
            f.write(koesivu)
        portti, sulje = palvele(kansio)
        ulos = os.path.join(kansio, 'kirja.pdf')
        try:
            chromeprofiilit.tulosta_pdf(
                CHROME, ['--no-pdf-header-footer', '--virtual-time-budget=30000',
                         'http://127.0.0.1:%d/joulu/_kirjatuloste.html?kaikki=1' % portti],
                ulos, aikakatko=90)
            with open(ulos, 'rb') as f:
                raaka = f.read()
            sivuja = len(re.findall(rb'/Type\s*/Page[^s]', raaka))
            with open(os.path.join(kohde, 'tarina.js'), encoding='utf-8') as f:
                _t = f.read()
            luukkuja = len(json.loads(_t[_t.index('{'):_t.rindex('}') + 1])['luukut'])
            if sivuja < luukkuja + 2:
                virheet.append('kuvakirjan tuloste on %d sivua, odotus vähintään %d '
                               '(kansi, luukut, Tekijät)' % (sivuja, luukkuja + 2))
            haviottomat = [m for m in re.finditer(rb'<<([^>]*?/Subtype\s*/Image[^>]*?)>>', raaka)
                           if int((re.search(rb'/Width\s+(\d+)', m.group(1)) or [0, b'0'])[1]) >= 900
                           and b'DCTDecode' not in m.group(1)]
            if haviottomat:
                virheet.append('kuvakirjan tulosteessa %d luukkukuvaa häviöttömänä '
                               '(JPEG-muunnos ei toimi, ks. kirja.js jpegiksi)' % len(haviottomat))
            if len(raaka) > 40e6:
                virheet.append('kuvakirjan tuloste on %.0f Mt (mitattu 24 Mt, raja 40 Mt)'
                               % (len(raaka) / 1e6))
        except SystemExit as e:
            virheet.append('kuvakirjan tuloste ei syntynyt: %s' % e)
        finally:
            sulje()
    finally:
        shutil.rmtree(kansio, ignore_errors=True)
    with open(os.path.join(SIVU, 'index.html'), encoding='utf-8') as f:
        index_html = f.read()
    with open(os.path.join(SIVU, 'kirja.html'), encoding='utf-8') as f:
        kirja_html = f.read()
    virheet.extend(tekijat_itsetesti())
    virheet.extend(tekijat_tuomio(index_html, kirja_html))
    return virheet


def osa4():
    """Mita varityskuvan tulostuksesta tulee PAPERILLE? (P46, 3.12.2026)

    ⚠️ TAMA ON SE OSA, JOTA RUUDULTA EI NAE. Tulostustyyli piilottaa
    koko sivun ja jattaa nakyviin vain arkin; jos saanto katoaa, nappi
    tulostaa kalenterin nakyman eika varityskuvaa — eika mikaan kaadu.
    📐 Ensimmainen mittaus loysi aidon vian: sivun tumma tausta tulostui
    kaistana arkin alle.

    Mitataan ajamalla selaimen OMA tulostus PDF:ksi."""
    virheet = []
    if not os.path.exists(CHROME):
        print('Osa 4 · tulostus: EI MITATTAVISSA (Chromea ei loydy)')
        return virheet
    # ⚠️ `hiekka()` palauttaa (juuri, joulu-kansio): sivu on jalkimmaisessa.
    #    Ensimmainen versio antoi juuren ja mittasi 404-sivua («0 korttia»).
    _, _vk_kohde = hiekka()
    virheet.extend(varityssivu_tuomio(
        aja_kerran(_vk_kohde, 'kaikki=1', 'varityskuvat.html', 8000)))
    # P10 · kuvakirja (21.12.2026): oma sivu, oma tuloste ja PDF.
    virheet.extend(kirja_osa())
    koe = os.path.join(SIVU, '_tulostuskoe.html')
    if not os.path.exists(koe):
        print('Osa 4 · tulostus: 🔴 koesivu _tulostuskoe.html puuttuu')
        return ['tulostuskokeen sivu puuttuu (_tulostuskoe.html)']
    kansio, _ = hiekka()
    portti, sulje = palvele(kansio)
    ulos = os.path.join(kansio, 'tulostus.pdf')
    try:
        with chromeprofiilit.ajo() as profiili:
            subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--no-sandbox',
                            *profiili,
                            '--no-pdf-header-footer', '--print-to-pdf=%s' % ulos,
                            '--virtual-time-budget=20000',
                            'http://127.0.0.1:%d/joulu/_tulostuskoe.html' % portti],
                           capture_output=True, text=True, timeout=180)
    except Exception as e:
        virheet.append('tulostus ei ajautunut: %s' % e)
    finally:
        sulje()
    if not virheet:
        if not os.path.exists(ulos):
            virheet.append('tulostus ei tuottanut PDF:aa')
        else:
            raaka = open(ulos, 'rb').read()
            sivut = len(re.findall(rb'/Type\s*/Page[^s]', raaka))
            kuvia = len(re.findall(rb'/Subtype\s*/Image', raaka))
            if sivut != 1:
                virheet.append('varityskuva tulostuu %d sivulle, ei yhdelle' % sivut)
            if kuvia != 1:
                virheet.append('tulostetussa arkissa on %d kuvaa, pitaisi olla 1'
                               % kuvia)
            # ⚠️ TASSA OLI RAJA 300 kt, JA SE VANHENI SAMASTA SYYSTA KUIN
            # `arkkikoe`n 50 000: varityskuvista tehtiin 1-bittisia
            # (fe900bd), ja tulostettu arkki keveni 260 kt:hon. Tiedosto oli
            # joka mitalla kunnossa. Tavuraja jaa vain tyngan tunnistamiseen,
            # ja se mita raja oikeasti yritti sanoa — «kuva upottui» — on nyt
            # omana vaitteenaan alempana.
            if len(raaka) < 50 * 1024:
                virheet.append('tulostettu arkki on vain %d kt — tynka'
                               % (len(raaka) // 1024))
            lev = re.search(rb'/Width\s+(\d+)', raaka)
            kor = re.search(rb'/Height\s+(\d+)', raaka)
            if not lev or not kor:
                virheet.append('tulostetun arkin kuvan kokoa ei loydy')
            elif (int(lev.group(1)) != ARKKI_LEVEYS
                  or int(kor.group(1)) != ARKKI_KORKEUS):
                virheet.append('tulostettu kuva on %s x %s, pitaisi olla %d x %d '
                               '(A4 300 dpi)'
                               % (lev.group(1).decode(), kor.group(1).decode(),
                                  ARKKI_LEVEYS, ARKKI_KORKEUS))
            mb = re.search(rb'/MediaBox\s*\[([^\]]*)\]', raaka)
            if not mb:
                virheet.append('tulostetulla sivulla ei ole MediaBoxia')
            else:
                luvut = [float(x) for x in mb.group(1).split()]
                if (len(luvut) != 4 or abs(luvut[2] - 595) > 2
                        or abs(luvut[3] - 842) > 2):
                    virheet.append('tulostettu sivu ei ole A4: MediaBox %s'
                                   % mb.group(1).decode().strip())
            # ⚠️ TAMA ON SE VAITE, JOKA TARKOITTAA «KUVA UPOTTUI». Arkin oma
            # kuvavirta on kunnossa ollessaan lahes koko tiedosto (mitattu
            # 4.12.2026: 265 102 / 266 844 = 99,3 %). Jos tulostuu jotain
            # muuta — kalenterin nakyma — kuva on pieni osa isompaa PDF:aa.
            virrat = [int(x) for x in re.findall(rb'/Length\s+(\d+)', raaka)]
            osuus = (max(virrat) / float(len(raaka))) if virrat else 0
            if osuus < 0.9:
                virheet.append('arkin kuva on vain %.0f %% tulostetusta '
                               'tiedostosta — sivulta tulostui muutakin'
                               % (osuus * 100))
    shutil.rmtree(kansio, ignore_errors=True)
    print('Osa 4 · tulostus: %s' % ('🔴' if virheet else 'OK'))
    for v in virheet:
        print('   ' + v)
    return virheet


# ---------------------------------------------------------------- osa 5

# ⚠️ KEHYSSIVU EI MENE REPOON JULKISEKSI: se kirjoitetaan hiekkalaatikkoon
#    ajon ajaksi. Julkisessa kansiossa se olisi neljas sivu jota kukaan ei
#    tarvitse — ja jonka leima jaisi nostamatta.
PUHELINSIVU = """<!doctype html><html lang="fi"><head><meta charset="utf-8">
<title>puhelinleveys</title><style>html,body{margin:0;background:#111}
iframe{border:0;display:block}pre{color:#eee;font:12px/1.4 monospace}</style>
</head><body><pre id="koetulos">kesken</pre><script>
/* Lapikavely OIKEASSA puhelinleveydessa: kehys on oma asettelunakyma, joten
   media-ehdot, `vw` ja `dvh` ratkeavat 390 px:iin eika 500 px:iin.
   Tama EI emuloi kosketusta — se on `kosketuskoe.py`:n tyo. */
/* ⚠️ KOLMAS KEHYS ON VIERITETTAVA NAKYMA, EI RUUTUTILA (P86 kohta 7,
   Marko 9.12.2026: «kosketuksella 360 x 640 ja 390 x 664»). Luukun 9 hylly,
   kaksi laskuriviä ja viisi pizzaa ovat se kokonaisuus, jonka mahtuminen
   puhelimeen on epavarmaa, ja Marko katsoo sita nimenomaan vieritettavassa
   versiossa («Pitaydytaan toistaiseksi siinä vieritettävässä versiossa»).
   Kapeampi (360) on se, joka ratkaisee: jos siihen mahtuu, 390:aan mahtuu.
   📐 Tassa oli 9.12.2026 asti VIISI kehysta, koska luukun 9 uusi
   tehtava oli `?sienet=1`-lipun takana ja piti kavella omilla kehyksillaan.
   Lipun purkauduttua kehykset 3 ja 4 olivat sanasta sanaan samat kuin 1 ja 2. */
/* ⚠️ NELJAS KEHYS 390 x 844 (P89 kohta 4, Marko 9.12.2026 klo 23.31).
   Se on Markon oman iPhonen korkeus, ja se on tassa eri syysta kuin
   leveydet: KORKEUS ratkaisee, mahtuuko kehyksen alaosa (soitinpalkki +
   pisterivi) nakyviin ilman vieritysta. 📐 Mitattu: 664 px:n ruudulla
   palkki asettui 539-589 px:iin; lyhyemmalla ruudulla se olisi
   ensimmainen asia joka jaa taitteen alle. */
var KOOT = [[390, 664, 'index.html?koe=1&ruudut=1'],
            [360, 640, 'index.html?koe=1&ruudut=1'],
            [390, 844, 'index.html?koe=1&ruudut=1'],
            [360, 640, 'index.html?koe=1']];
var ulos = [];
function seuraava(i) {
  if (i >= KOOT.length) {
    document.getElementById('koetulos').textContent = ulos.join('\\n');
    return;
  }
  var k = KOOT[i];
  var f = document.createElement('iframe');
  f.style.width = k[0] + 'px';
  f.style.height = k[1] + 'px';
  f.src = k[2];
  document.body.appendChild(f);
  var kierros = 0;
  var kello = setInterval(function () {
    kierros++;
    var d = null;
    try { d = f.contentDocument; } catch (e) { d = null; }
    var pre = d && d.getElementById('koetulos');
    var t = (pre && pre.textContent) || '';
    var leveys = 0, korkeus = 0;
    try {
      leveys = f.contentWindow.innerWidth;
      korkeus = f.contentWindow.innerHeight;
    } catch (e) { leveys = 0; korkeus = 0; }
    if (/Ajettuja/.test(t)) {
      clearInterval(kello);
      ulos.push('--- ' + k[0] + ' x ' + k[1] + ' px · ' + k[2]
                + ' · kehyksen innerWidth ' + leveys
                + ' innerHeight ' + korkeus + ' ---');
      ulos.push(t);
      f.parentNode.removeChild(f);
      seuraava(i + 1);
    } else if (kierros > 4000) {
      clearInterval(kello);
      ulos.push('--- ' + k[0] + ' x ' + k[1] + ' px · ' + k[2]
                + ' --- EI MITATTAVISSA: kehys ei kirjoittanut tulosta '
                + '(innerWidth ' + leveys + ')');
      f.parentNode.removeChild(f);
      seuraava(i + 1);
    }
  }, 100);
}
seuraava(0);
</script></body></html>
"""


def osa5():
    """Ajetaanko asettelukokeet TODELLA puhelimen leveydella? (P76 kohta 4)

    🔴 EI AJETTU 7.12.2026 ASTI. Paaton Chrome ei mene puhelimen
    leveyteen: `--window-size=390,844` antaa `innerWidth`in 500 px (macOS:n
    ikkunan vahimmaisleveys), ja P73 kiersi sen KAVENTAMALLA ARKKIA. Se
    riittaa yhden rivin mittaan muttei media-ehtoihin: `.laatikko`n
    negatiivinen marginaali oli `@media (min-width:560px)`-ehdon takana, eli
    juuri se ehto joka paattaa onko vika olemassa, luettiin vaaralla
    leveydella. Marko naki vian puhelimesta; koe ei voinut nahda sita.

    Tassa koko lapikavely ajetaan KEHYKSESSA, jonka leveys on 390 ja 360 px.
    Kehys on selaimen oma asettelunakyma, joten media-ehdot ovat aidot eika
    mitaan kavenneta kasin.

    ⚠️ KOLME TULOSTA, EI KAHTA: kehys joka ei kirjoita tulosta on
    EI MITATTAVISSA eika lapimeno — sama saanto kuin `aja_sivu`ssa."""
    virheet = []
    if not os.path.exists(CHROME):
        print('Osa 5 · puhelinleveys: EI MITATTAVISSA (Chromea ei loydy)')
        return virheet
    kansio, kohde = hiekka()
    try:
        with open(os.path.join(kohde, 'koe-puhelin.html'), 'w',
                  encoding='utf-8') as f:
            f.write(PUHELINSIVU)
        # Nelja lapikavelya samassa ajossa: budjetti sen mukaan.
        # 📐 MITATTU 18.12.2026 (P132): kehysten virtuaaliaika oli 726 s
        #    ennen luukun 19 uutta tehtavaa ja 756 s sen jalkeen, eli 750 s:n
        #    budjetti loppui kesken neljannen kavelyn. Kehyssivu jai
        #    «kesken», ja osa 5 luki sen tyhjiksi leveyksiksi, vaikka
        #    jokainen kehys oli vihrea. Nyt 4 x 250 s, sama mittakaava kuin
        #    osan 2 yhden kavelyn 260 s.
        t = aja_sivu(kohde, 'x=1', sivu='koe-puhelin.html', budjetti=1000000)
    finally:
        shutil.rmtree(kansio, ignore_errors=True)
    if t is AIKAKATKAISU:
        print('Osa 5 · puhelinleveys: EI MITATTAVISSA (ajo aikakatkaistiin)')
        return ['osa 5: puhelinleveytta ei mitattu (aikakatkaisu)']
    if not t:
        print('Osa 5 · puhelinleveys: 🔴 kehyssivu ei kirjoittanut tulosta')
        return ['osa 5: kehyssivu ei kirjoittanut tulosta']
    if 'EI MITATTAVISSA' in t:
        print('Osa 5 · puhelinleveys: 🔴 EI MITATTAVISSA')
        print(t)
        return ['osa 5: lapikavely ei valmistunut kehyksessa']
    # Leveys luetaan kehyksesta eika oleteta: 500 px tarkoittaisi etta
    # kehys ei rajannut mitaan ja koko osa olisi tyhja mittaus.
    levyydet = [int(x) for x in re.findall(r'innerWidth (\d+)', t)]
    # ⚠️ KORKEUS ON MUKANA (P89 kohta 4): nelja kehysta, joista yksi on
    # 390 x 844. Pelkka leveyslista ei erottaisi sita kolmannesta.
    korkeudet = [int(x) for x in re.findall(r'innerHeight (\d+)', t)]
    if sorted(levyydet) != [360, 360, 390, 390]:
        print('Osa 5 · puhelinleveys: 🔴 kehysten leveydet %s (odotettiin '
              '390, 360, 390 ja 360)' % levyydet)
        virheet.append('osa 5: kehyksen leveys ei ollut puhelimen leveys (%s)'
                       % levyydet)
    if korkeudet and 844 not in korkeudet:
        virheet.append('osa 5: 390 x 844 -kehys puuttuu — P89 kohta 4 '
                       'vaatii myos Markon oman puhelimen korkeuden (%s)'
                       % korkeudet)
    # ⚠️ NELJA KEHYSTA, EI KOLMEA (P86 kohta 7 + P89 kohta 4): kalenteri
    # kaydaan lapi molemmilla leveyksilla ruututilassa, Markon oman
    # puhelimen korkeudella JA kapeimmalla vieritettavassa nakymassa.
    # Tyhja kehys on EI MITATTAVISSA eika lapimeno, joten maara
    # tarkistetaan.
    maarat = [vaitteita(o) for o in t.split('--- ') if 'Ajettuja' in o]
    if any(m == 0 for m in maarat) or len(maarat) != 4:
        virheet.append('osa 5: lapikavely ei ajanut vaitteita kaikissa '
                       'leveyksissa (%s)' % maarat)
    for rivi in t.split('\n'):
        r = rivi.strip()
        if r.startswith('luukku ') or r.startswith('EI MITATTAVISSA'):
            virheet.append('osa 5 (puhelinleveys): %s' % r)
    print('Osa 5 · puhelinleveys: %s (ruututilassa 390x664: %s, 360x640: %s, '
          '390x844: %s · vieritettavassa 360 px: %s vaitetta)'
          % ('🔴' if virheet else 'OK',
             *[(maarat[i] if len(maarat) > i else '?') for i in range(4)]))
    return virheet


# ------------------------------------------------------- galleria (P76/5)

# ⚠️ KEHYSSIVU EI MENE REPOON, kuten osan 5:n `PUHELINSIVU`. Galleria on
#    katsottava, ei julkaistava.
GALLERIAKEHYS = """<!doctype html><html lang="fi"><head><meta charset="utf-8">
<title>galleria</title><style>html,body{margin:0;background:#1b1b1b}
iframe{border:0;display:block;width:390px;height:664px}</style></head><body>
<pre id="koetulos" style="display:none">kesken</pre><script>
/* Kuvakaappaus OIKEASSA puhelinleveydessa (sama syy kuin osassa 5: paaton
   Chrome antaa `--window-size=390` -lipulla innerWidth 500). Kehys ei tee
   omaa kavelya — se vain avaa saman `?koe=1&ruudut=1` -kavelyn, joka on
   pysaytetty `pysayta`-kohdassa. */
var kohta = new URLSearchParams(location.search).get('pysayta') || '';
var f = document.createElement('iframe');
f.src = 'index.html?koe=1&ruudut=1&pysayta=' + encodeURIComponent(kohta);
document.body.appendChild(f);
var n = 0;
var kello = setInterval(function () {
  n++;
  var d = null;
  try { d = f.contentDocument; } catch (e) { d = null; }
  var pre = d && d.getElementById('koetulos');
  var t = (pre && pre.textContent) || '';
  /* KOLME TULOSTA, EI KAHTA: pysahdys · kavely loppui (askelta ei ole) ·
     ei mitattavissa. Keskimmainen on gallerian lopetusehto, eika sita saa
     lukea viaksi. */
  if (/PYSAYTETTY/.test(t)) {
    clearInterval(kello);
    document.getElementById('koetulos').textContent = t.split('\\n')[0];
  } else if (/Ajettuja/.test(t)) {
    clearInterval(kello);
    document.getElementById('koetulos').textContent = 'LOPPUI';
  } else if (n > 6000) {
    clearInterval(kello);
    document.getElementById('koetulos').textContent = 'EI MITATTAVISSA';
  }
}, 100);
</script></body></html>
"""


def galleria_itsetesti():
    """Gallerian omat saannot — ajettuina, ei luettuina (P76 kohta 5).

    ⚠️ TYOKALU JOTA KUKAAN EI AJA EI OLE TYOKALU, ja galleria ajetaan
    kasin. Siksi sen PURE-osat kaydaan lapi joka ajolla: jos
    `pysayta`-lippu haviaa `kalenteri.js`:sta tai luukkujen jasennys
    rikkoutuu, galleria tuottaisi tyhjan kansion — ja tyhja kansio
    nayttaa samalta kuin «ei vikoja».
    """
    virheet = []
    odotus = [('9', [9]), ('1-9', list(range(1, 10))), ('9-1', list(range(1, 10))),
              ('kaikki', list(range(1, 25))), ('99', []), ('roska', None)]
    for arvo, odotettu in odotus:
        saatu = galleria_luukut(arvo)
        if odotettu is None:
            # Tuntematon arvo → paivan oletus, ei tyhjaa listaa.
            if not saatu:
                virheet.append('galleria_luukut(%r) palautti tyhjan listan — '
                               'tyhja galleria nayttaa onnistumiselta' % arvo)
        elif saatu != odotettu:
            virheet.append('galleria_luukut(%r) = %r, odotettiin %r'
                           % (arvo, saatu, odotettu))
    with open(os.path.join(SIVU, 'kalenteri.js'), encoding='utf-8') as f:
        virheet += galleria_tuomio(f.read())
    if 'pysayta' not in GALLERIAKEHYS:
        virheet.append('galleriakehys ei valita pysayta-kohtaa sivulle')
    # ⚠️ Ja sama tuomio ajetaan MUTANTILLE mutaatiosarjassa — staattinen
    #    saanto jota ei ajeta mutantilla ei ole vartija (P71:n oppi).
    if not galleria_tuomio("var x = 1;"):
        virheet.append('galleria_tuomio ei hylkaa koodia jossa ei ole '
                       'pysayta-lippua lainkaan — tuomio ei mittaa mitaan')
    return virheet


def galleria_tuomio(koodi):
    """Onko kavely pysaytettavissa? (P76 kohta 5) Puhdas: saa koodin."""
    virheet = []
    if "par.get('pysayta')" not in koodi:
        virheet.append('kalenteri.js: `pysayta`-lippu puuttuu — galleria ei '
                       'voi pysayttaa kavelya (P76 kohta 5)')
    if 'PYSAYTETTY luukku ' not in koodi:
        virheet.append('kalenteri.js: pysahdys ei kirjoita kuittausta, joten '
                       'galleria ei erota pysahdysta kavelyn lopusta')
    return virheet


def galleria_kuva(portti, paiva, askel, png):
    """Yksi pysaytetty ruutu kuvaksi. Palauttaa 'PYSAYTETTY' | 'LOPPUI'
    | 'EI MITATTAVISSA' — kolme tulosta, ei kahta."""
    url = ('http://127.0.0.1:%d/galleria-kehys.html?pysayta=%d-%d'
           % (portti, paiva, askel))
    with chromeprofiilit.ajo() as profiili:
        komento = [CHROME, '--headless=new', '--disable-gpu', '--no-sandbox',
                   *profiili, '--window-size=420,700',
                   '--force-device-scale-factor=1', '--hide-scrollbars',
                   '--virtual-time-budget=120000',
                   '--screenshot=' + png, '--dump-dom', url]
        try:
            dom = subprocess.run(komento, capture_output=True, text=True,
                                 timeout=240).stdout
        except subprocess.TimeoutExpired:
            return 'EI MITATTAVISSA'
    osuma = re.search(r'<pre id="koetulos"[^>]*>(.*?)</pre>', dom or '', re.S)
    teksti = re.sub(r'<[^>]+>', '', osuma.group(1)) if osuma else ''
    if 'PYSAYTETTY' in teksti:
        return 'PYSAYTETTY'
    if 'LOPPUI' in teksti:
        return 'LOPPUI'
    return 'EI MITATTAVISSA'


def galleria(luukut):
    """Kuvakaappausgalleria ihmissilmalle (P76 kohta 5).

    Jokaisesta luukusta jokainen askel 390 px:n leveydella yhdeksi
    katsottavaksi sivuksi. ⛔ EI OMAA KAVELIJAA eika omaa asettelua:
    kuva otetaan samasta kavelysta jota vartija ajaa, muuten galleria
    nayttaisi ruutua jota kukaan ei mittaa.

    ⚠️ ASKELMAARAA EI ARVATA: askeleita otetaan kunnes kavely loppuu
    ennen pyydettya askelta ('LOPPUI'). Kasin kirjoitettu luku
    vanhenisi heti kun luukkuun lisataan vaihe — ja juuri silloin
    galleriaa katsottaisiin.
    """
    if not os.path.exists(CHROME):
        print('Galleria: EI MITATTAVISSA (Chromea ei loydy)')
        return 1
    ulos = os.path.join(JUURI, '_tyotiedostot', 'galleria')
    # `_tyotiedostot/` on .gitignoressa: galleria on katsottava, ei julkaistava.
    if os.path.isdir(ulos):
        shutil.rmtree(ulos)
    os.makedirs(ulos)
    kansio, kohde = hiekka()
    io.open(os.path.join(kohde, 'galleria-kehys.html'), 'w',
            encoding='utf-8').write(GALLERIAKEHYS)
    portti, sulje = palvele(kohde)
    rivit = []
    virheita = 0
    try:
        for paiva in luukut:
            askel = 0
            otettu = 0
            while askel <= 40:
                nimi = 'luukku-%02d-askel-%02d.png' % (paiva, askel)
                png = os.path.join(ulos, nimi)
                tulos = galleria_kuva(portti, paiva, askel, png)
                if tulos == 'LOPPUI':
                    if os.path.exists(png):
                        os.remove(png)
                    break
                if tulos == 'EI MITATTAVISSA':
                    virheita += 1
                    rivit.append((paiva, askel, nimi, True))
                    print('   🟡 luukku %d askel %d: EI MITATTAVISSA'
                          % (paiva, askel))
                else:
                    rivit.append((paiva, askel, nimi, False))
                    otettu += 1
                askel += 1
            print('   luukku %2d: %d kuvaa' % (paiva, otettu))
    finally:
        sulje()
        shutil.rmtree(kansio, ignore_errors=True)
    sivu = [
        '<!doctype html><html lang="fi"><head><meta charset="utf-8">',
        '<title>Joulukalenteri · kuvakaappaukset 390 px</title>',
        '<style>body{margin:0;background:#141414;color:#eee;'
        'font:14px/1.5 -apple-system,sans-serif}h1{font-size:18px;'
        'padding:16px}h2{padding:8px 16px;font-size:16px;color:#f0c674}'
        '.rivi{display:flex;flex-wrap:wrap;gap:16px;padding:0 16px 24px}'
        'figure{margin:0}figcaption{font-size:12px;color:#aaa;padding:4px 0}'
        'img{display:block;width:420px;border:1px solid #333}'
        '.ohje{padding:0 16px 16px;color:#bbb;max-width:860px}</style>',
        '</head><body><h1>Joulukalenteri · jokainen askel 390 px:n '
        'leveydella</h1>',
        '<p class="ohje">Protokolla D8: katso jokaisesta kaksi asiaa — '
        '<b>ulottuuko jokin kortin reunan yli</b>, ja <b>onko jokainen '
        'nappi sen asian vieressa jota se ohjaa</b>. Kuvat ovat samasta '
        'kavelysta jota joulukokeen osa 2 ajaa; tumma reunus on kehys, '
        'vaalea alue on puhelimen 390 x 664 px.</p>',
    ]
    nyt = None
    for paiva, askel, nimi, pieleen in rivit:
        if paiva != nyt:
            if nyt is not None:
                sivu.append('</div>')
            sivu.append('<h2>Luukku %d</h2><div class="rivi">' % paiva)
            nyt = paiva
        if pieleen:
            sivu.append('<figure><figcaption>askel %d — EI MITATTAVISSA'
                        '</figcaption></figure>' % askel)
        else:
            sivu.append('<figure><img src="%s" alt=""><figcaption>askel %d'
                        '</figcaption></figure>' % (nimi, askel))
    if nyt is not None:
        sivu.append('</div>')
    sivu.append('</body></html>')
    polku = os.path.join(ulos, 'galleria.html')
    io.open(polku, 'w', encoding='utf-8').write('\n'.join(sivu))
    print('Galleria: %d kuvaa · %s' % (len(rivit) - virheita, polku))
    return 1 if virheita else 0


def galleria_luukut(arvo):
    """'9' · '1-9' · 'kaikki' → lista luukkuja. Oletus: tama ja kaksi
    seuraavaa paivaa, eli se mita koordinaattori juuri nyt katsoo."""
    arvo = (arvo or '').strip()
    if arvo == 'kaikki':
        return list(range(1, 25))
    if re.match(r'^\d+-\d+$', arvo):
        a, b = (int(x) for x in arvo.split('-'))
        return [n for n in range(min(a, b), max(a, b) + 1) if 1 <= n <= 24]
    if arvo.isdigit():
        return [int(arvo)] if 1 <= int(arvo) <= 24 else []
    tanaan = datetime.date.today()
    # Joulukuun ulkopuolella oletus on luukut 1-3: jokin on aina
    # katsottavissa, eika tyhja lista nayta onnistumiselta.
    paiva = tanaan.day if tanaan.month == 12 else 1
    return [n for n in (paiva, paiva + 1, paiva + 2) if 1 <= n <= 24]


def main():
    if '--nimet' in sys.argv:
        virheet = nimitormaykset()
        for v in virheet:
            print('   \U0001f534 %s' % v)
        return 1 if virheet else 0
    if '--ankkurit' in sys.argv:
        virheet = ankkurit()
        for v in virheet:
            print('   \U0001f534 %s' % v)
        return 1 if virheet else 0
    for a in sys.argv[1:]:
        if a == '--galleria' or a.startswith('--galleria='):
            return galleria(galleria_luukut(a.partition('=')[2]))
    virheet = nimitormaykset()
    # ⚠️ ANKKURIT KUULUVAT HALPAAN AJOON, EI VAIN MUTAATIOSARJAAN.
    #    📐 Mitattu 8.12.2026: `--ankkurit` kestaa 0,13 s, kun koko
    #    mutaatiosarja kestaa 9 min 4 s (151 mutaatiota). Ajautunut ankkuri
    #    on vaite ilman vartijaa, ja se LOYTYI aiemmin vasta sen yhdeksan
    #    minuutin ajon alusta — eli kaytannossa vain silloin kun joku
    #    paatti ajaa raskaan sarjan. Nyt se loytyy joka ajolla.
    #    ⛔ Tama EI korvaa mutaatiosarjaa: ankkuri voi osua koodiin eika
    #    koe silti huomaa muutosta. Ks. `ankkurit`in oma varoitus.
    virheet += ankkurit()
    virheet += list(osa1())
    v2, _ = osa2()
    virheet += v2
    virheet += osa3()
    virheet += osa4()
    virheet += osa5()
    if '--mutaatiot' in sys.argv:
        virheet += mutaatiot()
    # ⚠️ PUNAINEN ILMAN SYYTA EI OLE MITTAUS. Virhetekstit jaivat 30.11.2026
    #    asti tulostamatta: koe sanoi «🔴 2 virhetta» eika kertonut kumpaa,
    #    ja kaksi ankkuria oli ajautunut huomaamatta.
    if virheet:
        print()
        for v in virheet:
            print('   🔴 %s' % v)
    print('\nJoulukoe: %s' % ('🔴 %d virhetta' % len(virheet) if virheet else 'OK'))
    return 1 if virheet else 0


if __name__ == '__main__':
    sys.exit(main())
