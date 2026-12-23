# -*- coding: utf-8 -*-
"""Lautapelin linjaukset jo tehtyihin konekaannoksiin (Marko 23.12.2026: «Vie kaikkiin kieliin»).

Saannot tarkentuivat:
  1. Apinakortti 30: pizzoja saa valmistaa KAKSI KERTAA vuoron aikana, ennen heittoa ja sen jalkeen.
  2. Sama tayte riittaa yhteen pizzaan, mutta kaytetyn taytteen saa kayttaa uudelleen, kun se on
     taas linjastolla. Vanha teksti rajasi sen koko vuoroon.
  3. Apinakortti 15: uuden apinakortin nostaminen sanotaan vain kerran.
  4. Yleisohje: vuoro paattyy apinakorttiin vain peruspelissa; Salatuissa pizzoissa heitetaan viela noppaa.

⚠️ Tekstit ovat tassa eivatka JSONissa: julkaisu ja kaannosajo kirjoittavat haaran `konekaannokset`
tiedostot main-haaran paalle. Uusi kaannos saa saannon lahteesta (lautasaannot-en.json), joten
paikkaus tehdaan vain, jos kortissa 30 on viela vanha `tarkennus`.
⚠️ Konekaannoksia, ei tarkastettu. Sanat samat kuin kielen omassa kaannoksessa.
Kaytto: rakenna.py (sivut) ja lautasaannot.py (PDF:t).
"""
import re

# kieli: (kortti 30, taytesaanto, taytesaanto pikaohjeessa)
TEKSTIT = {
    'ar': ('يمكنك صنع البيتزا مرتين في دورك: قبل رمي النرد وبعده.',
           'المكوّن نفسه يكفي <b>لبيتزا واحدة</b> فقط. يعود المكوّن المستخدَم إلى المخزن، ويمكن استخدامه من جديد عندما يعود إلى خط الإنتاج.',
           'المكوّن نفسه يكفي لبيتزا واحدة فقط في كل مرة.'),
    'et': ('Võid oma korra jooksul valmistada pitsasid kaks korda: enne täringu veeretamist ja pärast seda.',
           'Samast kattest piisab ainult <b>ühe pitsa</b> jaoks. Kasutatud kate läheb tagasi lattu ja seda saab uuesti kasutada, kui see on jälle liinil.',
           'Samast kattest piisab korraga ainult ühe pitsa jaoks.'),
    'hi': ('आप अपनी बारी में दो बार पिज़्ज़ा बना सकते हैं: पासा फेंकने से पहले और उसके बाद।',
           'एक टॉपिंग सिर्फ़ <b>एक पिज़्ज़ा</b> के लिए काफ़ी है। इस्तेमाल हुई टॉपिंग भंडार में लौटती है और लाइन पर वापस आने पर फिर इस्तेमाल हो सकती है।',
           'एक टॉपिंग एक समय में सिर्फ़ एक पिज़्ज़ा पर इस्तेमाल हो सकती है।'),
    'ja': ('自分の番に、サイコロをふる前とふった後の二回、ピザを作れます。',
           '同じトッピングで作れるのは<b>一つのピザ</b>だけです。使ったトッピングは倉庫にもどり、またラインにのったら、もう一度使えます。',
           'トッピングは一度に一つのピザにしか使えません。'),
    'ko': ('자기 차례에 피자를 두 번 만들 수 있습니다: 주사위를 굴리기 전과 굴린 후.',
           '같은 토핑으로는 <b>피자 하나</b>만 만들 수 있습니다. 사용한 토핑은 창고로 돌아가며, 다시 라인에 오르면 또 쓸 수 있습니다.',
           '토핑은 한 번에 피자 하나에만 쓸 수 있습니다.'),
    'pl': ('W swojej turze możesz robić pizze dwa razy: przed rzutem kostką i po nim.',
           'Ten sam dodatek wystarcza tylko na <b>jedną pizzę</b>. Użyty dodatek wraca do magazynu i można go użyć ponownie, gdy znów będzie na linii.',
           'Dodatku można użyć naraz tylko do jednej pizzy.'),
    'ru': ('За свой ход вы можете готовить пиццы дважды: до броска кубика и после него.',
           'Одной начинки хватает только на <b>одну пиццу</b>. Использованная начинка возвращается на склад, и её можно использовать снова, когда она опять окажется на линии.',
           'Одной начинки хватает только на одну пиццу за раз.'),
    'se': ('Beasat ráhkadit pizzaid guovtte geardde vuorustat: ovdal go bálkestat terdnega ja dan maŋŋá.',
           'Seamma deavdima sáhttá geavahit dušše <b>ovtta pizzii</b> hávális. Geavahuvvon deavdima sáhttá geavahit ođđasit, go dat lea fas linjás.',
           'Deavdima sáhttá geavahit hávális dušše ovtta pizzii.'),
    'tr': ('Sıranda iki kez pizza yapabilirsin: zarı atmadan önce ve attıktan sonra.',
           'Aynı malzeme yalnızca <b>bir pizzaya</b> yeter. Kullanılan malzeme depoya döner ve yeniden hatta geldiğinde tekrar kullanılabilir.',
           'Bir malzeme aynı anda yalnızca bir pizza için kullanılabilir.'),
    'vi': ('Trong lượt của mình, bạn được làm pizza hai lần: trước và sau khi tung xúc xắc.',
           'Mỗi nhân chỉ đủ cho <b>một pizza</b>. Nhân đã dùng trở về kho và có thể dùng lại khi nó lại ở trên dây chuyền.',
           'Mỗi lần, một nhân chỉ dùng được cho một pizza.'),
}


# kieli: (yleisohjeen uusi ensimmainen virke, uusi virke Salatuista pizzoista)
YLEISOHJE = {
    'ar': ('في اللعبة الأساسية ينتهي دورك عند سحب بطاقة القرد، إلا إذا سمحت لك البطاقة بالمتابعة.',
           'في «البيتزا السرية» ترمي النرد أيضًا بعد البطاقة.'),
    'et': ('Põhimängus lõpeb sinu kord ahvikaardi tõmbamisega, kui kaart ei luba korda jätkata.',
           'Salapitsades veeretad pärast kaarti veel täringut.'),
    'hi': ('मूल खेल में बंदर कार्ड उठाने पर आपकी बारी खत्म हो जाती है, जब तक कार्ड बारी जारी रखने न दे।',
           'गुप्त पिज़्ज़ा में आप कार्ड के बाद पासा भी फेंकते हैं।'),
    'ja': ('基本ゲームでは、カードで番を続けられるとき以外、おさるカードを引いたら自分の番は終わりです。',
           '「ひみつのピザ」では、カードのあとにサイコロをふります。'),
    'ko': ('기본 게임에서는 카드가 차례를 계속하게 해 주지 않는 한, 원숭이 카드를 뽑으면 차례가 끝납니다.',
           '비밀 피자에서는 카드를 뽑은 뒤 주사위도 굴립니다.'),
    'pl': ('W grze podstawowej twoja tura kończy się, gdy dobierasz kartę małpy, chyba że karta pozwala ją kontynuować.',
           'W Tajnych pizzach po karcie rzucasz jeszcze kostką.'),
    'ru': ('В базовой игре ваш ход заканчивается, когда вы берёте карту обезьяны, если карта не позволяет его продолжить.',
           'В «Тайных пиццах» после карты вы ещё бросаете кубик.'),
    'se': ('Vuođđospealus du vuorru nohká go válddát ápekoartta, jus koarta ii divtte du joatkit.',
           'Čiegus pizzain bálkestat koartta maŋŋá vel terdnega.'),
    'tr': ('Temel oyunda, kart devam etmene izin vermiyorsa, maymun kartını çektiğinde sıran biter.',
           'Gizli Pizzalar oyununda karttan sonra bir de zar atarsın.'),
    'vi': ('Trong trò chơi cơ bản, lượt của bạn kết thúc khi bạn rút thẻ khỉ, trừ khi thẻ cho bạn chơi tiếp.',
           'Trong Pizza bí mật, bạn còn tung xúc xắc sau khi rút thẻ.'),
}


# Animaation napit kielille, joiden käännös tehtiin ennen kuin napit olivat käännettävissä.
NAPIT = {'ja': ('表示', '隠す'), 'ko': ('보기', '숨기기'), 'pl': ('Pokaż', 'Ukryj')}


def _virkkeet(teksti):
    return [v.strip() for v in re.findall(r'[^.。।]+[.。।]', teksti)]


def paikkaa(d):
    """Muuttaa konekaannoksen `lauta`-osan tekstit muistissa. Ei kirjoita tiedostoon."""
    lauta, tekstit = d.get('lauta'), TEKSTIT.get(d.get('kieli'))
    if not lauta or not tekstit:
        return d
    if d['kieli'] in NAPIT and not d.get('ui', {}).get('apinakortti_nayta'):
        nayta, piilota = NAPIT[d['kieli']]
        d['ui'] = dict(d.get('ui', {}), apinakortti_nayta=nayta, apinakortti_piilota=piilota)
    kortti = next((k for k in lauta['kortit']['kortit'] if k['n'] == 30), None)
    if not kortti or 'tarkennus' not in kortti:
        return d
    kortti['ohje'] = tekstit[0]
    del kortti['tarkennus']
    vali = '' if d['kieli'] == 'ja' else ' '
    k15 = next(k for k in lauta['kortit']['kortit'] if k['n'] == 15)
    if 'tarkennus' in k15:
        k15['huom'] = _virkkeet(k15['huom'])[0] + vali + k15.pop('tarkennus')
    vanha = _virkkeet(lauta['kortit']['yleista'])
    if len(vanha) == 3:
        alku, salatut = YLEISOHJE[d['kieli']]
        lauta['kortit']['yleista'] = vali.join([alku, vanha[1], salatut, vanha[2]])
    s = lauta['saannot']
    s['pizza_saannot'][1] = tekstit[1]
    s['kirjaset']['singes']['pizza_saannot'][1] = tekstit[1]
    s['guide']['vaiheet'][1]['kohdat'][2] = tekstit[2]
    return d
