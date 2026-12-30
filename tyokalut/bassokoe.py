#!/usr/bin/env python3
"""Kysy Bassolta -haun koe: python3 tyokalut/bassokoe.py

Ajaa julkinen/kysy-basso.js:n oikean hakukoodin macOS:n omalla JavaScriptillä
(osascript, ei Nodea) ja tarkistaa, että tavallinen kysymys löytää oikean
vastauksen. '!' tunnuksen edessä = pitää vastata suoraan, ei vain ehdottaa.
None = mitään ei saa vastata suoraan (vastausta ei ole).
Lisäksi: tunnukset ainutkertaisia ja jokainen kysymys löytää itsensä."""
import json, os, subprocess, sys

JUURI = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

KOE = {
    'lauta': {
        'mitä jos pizzakortit loppuvat': '!l-loppu',
        'mikä on hävikki': '!l-havikki', 'mitä jos varasto on tyhjä': 'l-havikki',
        'mitä tapahtuu kun linjasto on täynnä': 'l-pizzapartyt', 'mitkä ovat pizzapartyt': '!l-pizzapartyt',
        'saanko uuden vuoron': 'l-pizzapartyt', 'voiko peliä pelata yksin': '!pelaajat',
        'montako pizzaa saa tehdä vuorolla': 'l-sama', 'mitä salatut pizzat on': '!l-salatut',
        'miten salainen pizza vaihdetaan': 'l-salatut', 'miten nälkäisiä apinoita pelataan': '!l-apinat',
        'voiko siirtotapoja yhdistää': '!l-siirto', 'mitä teen valkoisilla nappuloilla': 'l-vaaka',
        'milloin peli loppuu': 'l-tavoite', 'kuka aloittaa': '!l-aloittaja',
        'saako jonkun muun palan jos on jo sama': 'l-pala', 'kadonnut nappula': 'osa',
        'mihin varanappula': '!osa', 'miten boksi kootaan': '!l-boksi', 'missä on video': '!videot',
        'mitä apinakortti 12 tekee': 'l-apinakortit', 'voiko apinakortin säästää': '!l-saasto',
        'miksi nappulat ovat irtonaisia': '!l-irto', 'miksi paloissa on numerot': '!l-numerot',
        'mikä on lisähöyry': '!l-hoyry', 'mikä on erotussiirto': '!l-erotus', 'mitä noppa tekee': '!l-siirto',
        'onko pakko käyttää vaakaa': 'l-vaaka', 'mikä on sydänpizza': '!l-sydan',
    },
    'kortti': {
        'montako korttia jaetaan': 'k-jako', 'kuka aloittaa': '!k-aloittaja',
        'mitä jos täytekortit loppuvat': '!k-loppu', 'miten varasto toimii': '!k-varasto',
        'miten vaihdan kortteja kaverin kanssa': 'k-vaihto', 'mikä on vaihtopizza': '!k-vaihtopizza',
        'saako kaverin kortin ottaa': 'k-vaihto', 'pitääkö vaihtoon suostua': '!k-vaihto',
        'miten kortin voi lukita': '!k-lukko', 'saako varaston kortteja siirtää': 'k-varasto',
        'miten pizza love pelataan': 'k-love', 'miten pizza party pelataan': 'k-ensin',
        'kaksi samaa korttia': 'k-kortit', 'mikä on basson tapa': 'k-kortit', 'fair play': '!k-fair',
        'mikä on potenssi': '!k-laskut', 'voiko pelata vuoroissa': 'k-ensin',
        'kymppipizza': '!k-sydan', 'mikä on x kortti': '!k-x', 'mikä on jokeri': '!k-x',
        'miten pisteet lasketaan': 'k-pisteet', 'mitä pitää huutaa': '!k-pizzaa',
    },
    'yleinen': {
        'paljonko peli maksaa': '!osta', 'onko peli saatavilla englanniksi': 'kielet',
        'puuttuva osa': '!osa', 'missä ohjevideot': '!videot', 'kuka on kehittänyt pelin': '!tekija',
        'sopiiko 4-vuotiaalle': '!ika', 'onko peli suomalainen': '!tekija',
        'mistä säännöt voi tulostaa': '!kielet', 'kauanko peli kestää': '!kesto', 'kuka on bruno': '!bruno',
        'millainen sää huomenna on': None, 'saako koira syödä nappulan': None,
    },
}

# Kysymys → tunnistetut kielet ('' = ei kielikysymys). '-' edessä = kieltä ei ole sivustolla.
KIELIKOE = {
    'Onko pelissä korean kielisiä ohjeita?': 'ko', 'onko ohjeita koreaksi': 'ko',
    'koreankieliset säännöt': 'ko', 'korea': 'ko', 'Löytyykö korean kielellä': 'ko',
    'onko peli saatavilla englanniksi': 'en', 'säännöt ruotsiksi ja suomeksi': 'fi sv',
    'tsekinkieliset ohjeet': 'cs', 'onko tšekiksi': 'cs', 'venäjän kieliset säännöt': 'ru',
    'pohjoissaameksi': 'se', 'onko ohjeita kiinaksi': '-zh-hans', 'italiankieliset ohjeet': '-it',
    'onko peli suomalainen': '', 'video englanniksi': '', 'lähetättekö Koreaan': '',
    'millä kielillä säännöt saa': '', 'kuka aloittaa': '', 'mitä jos pizzakortit loppuvat': '',
}


def bassodata():
    """Sama data kuin sivulla. Konekielet ovat GitHubissa omassa haarassaan, joten
    kokeeseen lisätään ne kielet, joita työpuussa ei ole (nimi riittää)."""
    sys.path.insert(0, JUURI)
    import rakenna
    rakenna.KONEKIELET.update(rakenna.lue_konekaannokset())
    for k in ('ko', 'cs', 'ru', 'se'):
        rakenna.KONEKIELET.setdefault(k, {'nimi': k, 'lauta': {}, 'kieli': k})['lauta'] = {'x': 1}
    rakenna.KONEKIELET['xx'] = {'nimi': 'Uusikieli', 'kieli': 'xx'}      # nimeä ei ole, silti listalle
    return rakenna.basso_tiedot('fi')


def hakukoodi():
    s = open(os.path.join(JUURI, 'julkinen/kysy-basso.js'), encoding='utf-8').read()
    return s[s.index('  function normaali('):s.index('  function sivunRyhma(')]


def main():
    data = bassodata()
    idt = [k['id'] for k in data['kysymykset']]
    virheet = [] if len(idt) == len(set(idt)) else ['sama tunnus kahdesti']
    kysy = [(r, q, o) for r, qs in KOE.items() for q, o in qs.items()]
    kysy += [(k['ryhma'], k['k'], k['id']) for k in data['kysymykset']]
    kielet = list(KIELIKOE)
    js = ('var data=%s,RY="";function sivunRyhma(){return RY;}\n%s\nJSON.stringify([%s.map(function(x){RY=x[0];'
          'var t=hae(x[1]);return [t.osumat.map(function(k){return k.id;}),t.varma,kieletKysymyksessa(x[1]).length];}),'
          '%s.map(function(q){return kieletKysymyksessa(q).map(function(x){return (x.t?"":"-")+x.koodi;}).join(" ");})])'
          % (json.dumps(data), hakukoodi(), json.dumps([[r, q] for r, q, _ in kysy]), json.dumps(kielet)))
    a = subprocess.run(['osascript', '-l', 'JavaScript', '-'], input=js, capture_output=True, text=True)
    if a.returncode:
        sys.exit(a.stderr)
    haut, kielisaadut = json.loads(a.stdout)
    for q, saatu in zip(kielet, kielisaadut):
        if saatu != KIELIKOE[q]:
            virheet.append('kieli: «%s» → «%s», piti olla «%s»' % (q, saatu, KIELIKOE[q]))
    kv = next(k for k in data['kysymykset'] if k['id'] == 'kielet')
    if '{' in kv['v'] + kv['lisa'] or 'koreaksi' not in kv['lisa'] or 'Uusikieli' not in kv['lisa']:
        virheet.append('kielilista: %s | %s' % (kv['v'], kv['lisa']))
    for (r, q, o), (saatu, varma, kielia) in zip(kysy, haut):
        if kielia and o != 'kielet':
            virheet.append('%s: «%s» luultiin kielikysymykseksi' % (r, q))
        if o is None:
            ok = not varma
        elif o.startswith('!'):
            ok = varma and saatu == [o[1:]]
        else:
            ok = o in saatu
        if not ok:
            virheet.append('%s: «%s» → %s%s, piti olla %s' % (r, q, saatu, ' (suora)' if varma else '', o))
    print('\n'.join(virheet))
    print('%d kysymystä, %d virhettä' % (len(kysy) + len(kielet), len(virheet)))
    return 1 if virheet else 0


if __name__ == '__main__':
    sys.exit(main())
