#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Kalenterissa ei kayteta valmiita kuvakkeita (P42, Marko 1.12.2026).

⚠️ TAMA ON SAANTO JOKA UNOHTUU HILJAA. Emoji tai fontin symbolimerkki on
yhden merkin mittainen korjaus kiireessa, eika mikaan kaadu — nappi nayttaa
ihan hyvalta, ja vasta Marko huomaa sen. Siksi saannolla on vartija.

Tarkistetaan NAKYVA sisalto, ei kommentteja: kommenteissa ⚠️ ja 📐 ovat
tarkoituksellisia merkintoja, eika niita lue kukaan lapsi.

Kaksi paikkaa, joista kuvake voi livahtaa ruudulle:
  1. CSS:n `content:'…'`
  2. HTML:n tekstisolmut (kommenttien ja <script>in ulkopuolella)

⛔ Ei tarkisteta JS:n merkkijonoja: siella on kuvauksia ja lokitekstia,
   ja liian leveä tarkistin tuottaisi vaaria halytyksia — ja sellainen
   opettaa ohittamaan halytykset. JS:n kuvakkeet ovat SVG-funktioita
   (`kuvakeAani`, `kuvakeTeksti`), ja ne tarkistetaan erikseen alla.
"""
import html
import io
import os
import re
import sys
import unicodedata

TANNE = os.path.dirname(os.path.abspath(__file__))
JUURI = os.path.dirname(TANNE)
JOULU = os.path.join(JUURI, 'julkinen', 'joulu')

# Sallitut ei-ASCII-merkit nakyvassa tekstissa: valimerkit ja kirjaimet.
SALLITUT = set('‘’“”„–—…  ×°€')


def kuvakemerkki(ch):
    """Onko merkki sellainen, joka ruudulla luetaan KUVAKKEEKSI?"""
    if ch in SALLITUT:
        return False
    if ord(ch) < 0x2000:
        return False
    if unicodedata.category(ch) in ('Ll', 'Lu', 'Lo', 'Nd', 'Mn'):
        return False
    return True


def poista_kommentit_css(s):
    return re.sub(r'/\*.*?\*/', ' ', s, flags=re.S)


def nakyva_html(s):
    s = re.sub(r'<!--.*?-->', ' ', s, flags=re.S)
    s = re.sub(r'<(script|style)\b.*?</\1>', ' ', s, flags=re.S | re.I)
    s = re.sub(r'<[^>]*>', ' ', s)
    # ⚠️ ENTITEETTI ON SAMA MERKKI RUUDULLA. 📐 Mitattu 3.12.2026:
    # `varityskuvat.html` sai `&minus;`, `&larr;` ja `&rarr;` eika tarkistin
    # nahnyt niita lainkaan — se luki lahdetta, ja lahteessa ne ovat ASCII:ta.
    # Samaan aikaan se halytti SAMAN sivun kirjaimellisesta U+2212:sta, eli
    # kirjoitustapa ratkaisi halytyksen eika merkki. Purku tekee niista yhden.
    return html.unescape(s)


def tarkista():
    virheet = []

    for nimi in sorted(os.listdir(JOULU)):
        polku = os.path.join(JOULU, nimi)
        if not os.path.isfile(polku):
            continue
        if nimi.endswith('.css'):
            teksti = poista_kommentit_css(io.open(polku, encoding='utf-8').read())
            for m in re.finditer(r"content\s*:\s*(['\"])(.*?)\1", teksti):
                for ch in m.group(2):
                    if kuvakemerkki(ch):
                        virheet.append(
                            '%s: content:\'%s\' on fontin symbolimerkki '
                            '(U+%04X %s) — piirra oma SVG'
                            % (nimi, ch, ord(ch), unicodedata.name(ch, '?')))
        elif nimi.endswith('.html'):
            teksti = nakyva_html(io.open(polku, encoding='utf-8').read())
            nahty = set()
            for ch in teksti:
                if kuvakemerkki(ch) and ch not in nahty:
                    nahty.add(ch)
                    virheet.append(
                        '%s: nakyvassa tekstissa on merkki \'%s\' '
                        '(U+%04X %s) — piirra oma SVG tai poista'
                        % (nimi, ch, ord(ch), unicodedata.name(ch, '?')))

    # Kuvakefunktiot piirtavat SVG:n, eivat palauta merkkia.
    js = os.path.join(JOULU, 'kalenteri.js')
    if os.path.isfile(js):
        lahde = io.open(js, encoding='utf-8').read()
        for fn in ('kuvakeAani', 'kuvakeTeksti'):
            m = re.search(r'function %s\(\)\s*\{(.*?)\n\}' % fn, lahde, re.S)
            if not m:
                virheet.append('kuvakefunktio %s puuttuu' % fn)
            elif '<svg' not in m.group(1):
                virheet.append('%s ei piirra SVG:ta' % fn)

    return virheet


def itsetesti():
    """Loytaako tarkistin vian, jota vastaan se on?"""
    huonot = []
    if not kuvakemerkki('✕'):
        huonot.append('✕ ei tunnistu kuvakemerkiksi')
    if not kuvakemerkki('🍅'):
        huonot.append('emoji ei tunnistu kuvakemerkiksi')
    if kuvakemerkki('ä') or kuvakemerkki('–') or kuvakemerkki('…'):
        huonot.append('tavallinen merkki tunnistuu kuvakkeeksi')
    if 'x' in poista_kommentit_css('/* x */'):
        huonot.append('css-kommentti ei poistu')
    if 'x' in nakyva_html('<!-- x --><script>var x</script>'):
        huonot.append('html-kommentti tai skripti ei poistu')
    if 'y' not in nakyva_html('<p>y</p>'):
        huonot.append('nakyva teksti katosi')
    # ⚠️ ENTITEETTIAUKKO (3.12.2026). Tarkistin luki lähdettä, ja
    # lähteessä `&rarr;` on pelkkää ASCII:ta — ruudulla se on nuoli.
    # Sama sivu sai siis halytyksen kirjaimellisesta U+2212:sta ja
    # hiljaisuuden entiteetistä: kirjoitustapa ratkaisi, ei merkki.
    if '→' not in nakyva_html('<p>&rarr;</p>'):
        huonot.append('html-entiteetti ei purkaudu merkiksi')
    if ' ' not in nakyva_html('<p>&nbsp;</p>'):
        huonot.append('&nbsp; ei purkaudu')
    return huonot


if __name__ == '__main__':
    if '--itsetesti' in sys.argv:
        huonot = itsetesti()
        print('Kuvakekokeen itsetesti: %s' % ('🔴' if huonot else 'OK'))
        for h in huonot:
            print('   ' + h)
        sys.exit(1 if huonot else 0)
    virheet = tarkista()
    print('Kuvakkeet (P42): %s' % ('🔴 %d' % len(virheet) if virheet else 'OK'))
    for v in virheet:
        print('   ' + v)
    sys.exit(1 if virheet else 0)
