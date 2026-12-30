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

KOE_EN = {
    'lauta': {
        'what happens if the pizza cards run out': '!l-loppu', 'what is food waste': '!l-havikki',
        'what if the storage is empty': 'l-havikki', 'what is a pizza party': '!l-pizzapartyt',
        'do I get another turn': 'l-pizzapartyt', 'can I play alone': '!pelaajat',
        'can I make more than one pizza per turn': 'l-sama', 'how do secret pizzas work': '!l-salatut',
        'how do I swap a secret pizza': 'l-salatut', 'rules for hungry monkeys': 'l-apinat',
        'can I combine moves': '!l-siirto', 'what are the white pieces for': 'l-vaaka',
        'when does the game end': 'l-tavoite', 'who goes first': '!l-aloittaja',
        'what if I already have the slice': '!l-pala', 'I lost a piece': 'osa',
        'how do I put the box together': '!l-boksi', 'where is the video': '!videot',
        'what does monkey card 12 do': 'l-apinakortit', 'can I keep a monkey card for later': '!l-saasto',
        'why are the pieces not attached': 'l-irto', 'why are there numbers on the slices': '!l-numerot',
        'extra sizzle': '!l-hoyry', 'how to start': 'l-valmistelut', 'where do used toppings go': 'l-varasto', 'difference move': '!l-erotus', 'what does the dice mean': '!l-siirto',
        'do we need the scales': '!l-vaaka', 'what is a heart pizza': '!l-sydan', 'how do we set up the game': 'l-valmistelut',
        'do I need all the stickers': '!l-tarrat', 'how do you play': 'l-vuoro', "I can't find a move": '!l-eisiirtoa',
    },
    'kortti': {
        'how many cards does each player get': 'k-jako', 'who starts': '!k-aloittaja',
        'what if we run out of topping cards': '!k-loppu', 'how does storage work': '!k-varasto',
        'how do I trade cards with a friend': 'k-vaihto', 'what is the exchange pizza': '!k-vaihtopizza',
        'can the other player refuse': '!k-vaihto', 'can I lock a card': '!k-lukko',
        'how do you play pizza love': 'k-love', 'how do you play pizza party': 'k-ensin',
        'can I use two of the same card': 'k-kortit', "what is basso's way": 'k-kortit', 'fair play': '!k-fair',
        'can I use square roots': '!k-laskut', 'is multiplication allowed': '!k-laskut',
        'what is the x card': '!k-x', 'joker': '!k-x', 'how do you play pizza basso': 'k-tavoite', 'can I look at my cards': '!k-jako', 'how does scoring work': 'k-pisteet',
        'what do I shout': '!k-pizzaa', 'nobody can make the pizza': '!k-ei', 'heart pizza': '!k-sydan',
    },
    'yleinen': {
        'how much does it cost': '!osta', 'do you ship to germany': 'osta', 'missing piece': '!osa', 'how-to videos': '!videot',
        'who made the game': '!tekija', 'is it good for a 4 year old': '!ika', 'is the game finnish': '!tekija',
        'where can I print the rules': '!kielet', 'how long does it take': '!kesto', 'who is bruno': '!bruno',
        'what is the weather tomorrow': None, 'can my dog eat the pieces': None,
    },
}
KOE_SV = {
    'lauta': {
        'vad händer om pizzakorten tar slut': '!l-loppu', 'vad är svinn': '!l-havikki',
        'vad händer om lagret är tomt': 'l-havikki', 'vad är pizzaparty': '!l-pizzapartyt',
        'får jag en ny tur': 'l-pizzapartyt', 'kan man spela ensam': '!pelaajat',
        'får jag tillaga flera pizzor på en tur': 'l-sama', 'hur fungerar hemliga pizzor': '!l-salatut',
        'hur byter jag en hemlig pizza': 'l-salatut', 'regler för hungriga apor': 'l-apinat',
        'kan man kombinera flyttar': '!l-siirto', 'vad är de vita brickorna till': 'l-vaaka',
        'när slutar spelet': 'l-tavoite', 'vem börjar': '!l-aloittaja',
        'jag har redan biten': '!l-pala', 'jag har tappat en bricka': 'osa',
        'hur bygger man boxen': '!l-boksi', 'var finns videon': '!videot',
        'vad gör apakort 12': 'l-apinakortit', 'kan jag spara ett apakort till senare': '!l-saasto',
        'varför är brickorna lösa': '!l-irto', 'varför har bitarna siffror': '!l-numerot',
        'extra rykande': '!l-hoyry', 'hur börjar vi': 'l-valmistelut', 'vart går använda fyllningar': 'l-varasto', 'skillnadsflytt': '!l-erotus', 'vad betyder tärningen': '!l-siirto',
        'behöver vi vågen': '!l-vaaka', 'vad är en hjärtpizza': '!l-sydan', 'hur förbereder man spelet': 'l-valmistelut',
        'behövs alla klistermärken': '!l-tarrat', 'hur spelar man': 'l-vuoro', 'jag hittar ingen flytt': '!l-eisiirtoa',
    },
    'kortti': {
        'hur många kort får man': 'k-jako', 'vem börjar': '!k-aloittaja',
        'vad händer när fyllningskorten är slut': '!k-loppu', 'hur fungerar lagret': '!k-varasto',
        'hur byter man kort med en kompis': 'k-vaihto', 'vad är bytespizzan': '!k-vaihtopizza',
        'får den andra vägra bytet': '!k-vaihto', 'kan jag låsa ett kort': '!k-lukko',
        'hur spelar man pizza love': 'k-love', 'hur spelar man pizza party': 'k-ensin',
        'får man använda två likadana kort': 'k-kortit', 'vad är bassos sätt': 'k-kortit', 'fair play': '!k-fair',
        'får man använda kvadratrot': '!k-laskut', 'är multiplikation tillåtet': 'k-laskut',
        'vad är x-kortet': '!k-x', 'joker': '!k-x', 'hur spelar man pizza basso': 'k-tavoite', 'får jag titta på mina kort': '!k-jako', 'hur räknar man poäng': 'k-pisteet',
        'vad ska jag ropa': '!k-pizzaa', 'ingen kan tillaga pizzan': '!k-ei', 'hjärtpizza': '!k-sydan',
    },
    'yleinen': {
        'vad kostar spelet': '!osta', 'reservdel': '!osa', 'instruktionsvideor': '!videot',
        'vem har gjort spelet': '!tekija', 'passar det en 4-åring': '!ika', 'är spelet finskt': '!tekija',
        'var kan jag skriva ut reglerna': '!kielet', 'hur lång tid tar det': '!kesto', 'vem är bruno': '!bruno',
        'hur blir vädret i morgon': None, 'kan min hund äta brickorna': None,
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

KIELIKOE_EN = {
    'Are there Korean rules?': 'ko', 'is it available in Korean': 'ko', 'Korean': 'ko', 'rules in German please': 'de',
    'do you have instructions in Finnish and Swedish': 'fi sv', 'Czech language': 'cs', 'in Chinese?': '-zh-hans',
    'is the game Finnish': '', 'video in English': '', 'which languages are the rules in': '', 'who starts': '',
    'Northern Sami rules': 'se',
}
KIELIKOE_SV = {
    'finns reglerna på koreanska': 'ko', 'koreanska regler': 'ko', 'koreanskspråkiga regler': 'ko', 'på tyska?': 'de',
    'finns det på finska och engelska': 'fi en', 'på kinesiska': '-zh-hans', 'är spelet finskt': '',
    'video på engelska': '', 'på vilka språk finns reglerna': '', 'vem börjar': '', 'nordsamiska regler': 'se',
}


def bassodata(kieli):
    """Sama data kuin sivulla. Konekielet ovat GitHubissa omassa haarassaan, joten
    kokeeseen lisätään ne kielet, joita työpuussa ei ole (nimi riittää)."""
    sys.path.insert(0, JUURI)
    import rakenna
    rakenna.KONEKIELET.update(rakenna.lue_konekaannokset())
    for k in ('ko', 'cs', 'ru', 'se'):
        rakenna.KONEKIELET.setdefault(k, {'nimi': k, 'lauta': {}, 'kieli': k})['lauta'] = {'x': 1}
    rakenna.KONEKIELET['xx'] = {'nimi': 'Uusikieli', 'kieli': 'xx'}      # nimeä ei ole, silti listalle
    return rakenna.basso_tiedot(kieli)


def hakukoodi():
    s = open(os.path.join(JUURI, 'julkinen/kysy-basso.js'), encoding='utf-8').read()
    return s[s.index('  function normaali('):s.index('  function sivunRyhma(')]


def koe(kieli, KOE, KIELIKOE, koreaksi):
    """(kysymysten määrä, virheet) yhdelle kielelle."""
    data = bassodata(kieli)
    idt = [k['id'] for k in data['kysymykset']]
    virheet = [] if len(idt) == len(set(idt)) else ['sama tunnus kahdesti']
    with open(os.path.join(JUURI, 'sisalto/basso-fi.json'), encoding='utf-8') as f:
        if idt != [k['id'] for k in json.load(f)['kysymykset']]:
            virheet.append('eri kysymykset kuin suomessa')
    kysy = [(r, q, o) for r, qs in KOE.items() for q, o in qs.items()]
    kysy += [(k['ryhma'], k['k'], k['id']) for k in data['kysymykset']]
    kielet = list(KIELIKOE)
    js = ('var data=%s,RY="",lang=%s;function sivunRyhma(){return RY;}\n%s\nJSON.stringify([%s.map(function(x){RY=x[0];'
          'var t=hae(x[1]);return [t.osumat.map(function(k){return k.id;}),t.varma,kieletKysymyksessa(x[1]).length];}),'
          '%s.map(function(q){return kieletKysymyksessa(q).map(function(x){return (x.t?"":"-")+x.koodi;}).join(" ");})])'
          % (json.dumps(data), json.dumps(kieli), hakukoodi(), json.dumps([[r, q] for r, q, _ in kysy]), json.dumps(kielet)))
    a = subprocess.run(['osascript', '-l', 'JavaScript', '-'], input=js, capture_output=True, text=True)
    if a.returncode:
        sys.exit(a.stderr)
    haut, kielisaadut = json.loads(a.stdout)
    for q, saatu in zip(kielet, kielisaadut):
        if saatu != KIELIKOE[q]:
            virheet.append('kieli: «%s» → «%s», piti olla «%s»' % (q, saatu, KIELIKOE[q]))
    kv = next(k for k in data['kysymykset'] if k['id'] == 'kielet')
    if '{' in kv['v'] + kv['lisa'] or koreaksi not in kv['lisa'] or 'Uusikieli' not in kv['lisa']:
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
    import rakenna
    s = {'kokoaminen_opas': 'x'}
    if not rakenna.opasnappi(s, kieli) or rakenna.opasnappi(s, 'ko'):
        virheet.append('aloitusnappi: kuuluu vain kielille, joilla on oma Basso')
    return len(kysy) + len(kielet), virheet


def main():
    yht = 0
    for kieli, a, b, c in (('fi', KOE, KIELIKOE, 'koreaksi'), ('en', KOE_EN, KIELIKOE_EN, 'Korean'),
                           ('sv', KOE_SV, KIELIKOE_SV, 'koreanska')):
        n, virheet = koe(kieli, a, b, c)
        print('%s: %d kysymystä, %d virhettä' % (kieli, n, len(virheet)))
        for v in virheet:
            print('  ' + v)
        yht += len(virheet)
    return 1 if yht else 0


if __name__ == '__main__':
    sys.exit(main())
