# -*- coding: utf-8 -*-
"""Lautapelin linjaukset jo tehtyihin konekaannoksiin (Marko 23.12.2026: «Vie kaikkiin kieliin»).

Saanto muuttui kahdessa kohdassa:
  1. Apinakortti 30: pizzoja saa valmistaa KAKSI KERTAA vuoron aikana, ennen heittoa ja sen jalkeen.
  2. Sama tayte riittaa yhteen pizzaan, mutta kaytetyn taytteen saa kayttaa uudelleen, kun se on
     taas linjastolla. Vanha teksti rajasi sen koko vuoroon.

⚠️ Tekstit ovat tassa eivatka JSONissa: julkaisu ja kaannosajo kirjoittavat haaran `konekaannokset`
tiedostot main-haaran paalle. Uusi kaannos saa saannon lahteesta (lautasaannot-en.json), joten
paikkaus tehdaan vain, jos kortissa 30 on viela vanha `tarkennus`.
⚠️ Konekaannoksia, ei tarkastettu. Sanat samat kuin kielen omassa kaannoksessa.
Kaytto: rakenna.py (sivut) ja lautasaannot.py (PDF:t).
"""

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


def paikkaa(d):
    """Muuttaa konekaannoksen `lauta`-osan tekstit muistissa. Ei kirjoita tiedostoon."""
    lauta, tekstit = d.get('lauta'), TEKSTIT.get(d.get('kieli'))
    if not lauta or not tekstit:
        return d
    kortti = next((k for k in lauta['kortit']['kortit'] if k['n'] == 30), None)
    if not kortti or 'tarkennus' not in kortti:
        return d
    kortti['ohje'] = tekstit[0]
    del kortti['tarkennus']
    s = lauta['saannot']
    s['pizza_saannot'][1] = tekstit[1]
    s['kirjaset']['singes']['pizza_saannot'][1] = tekstit[1]
    s['guide']['vaiheet'][1]['kohdat'][2] = tekstit[2]
    return d
