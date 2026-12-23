# -*- coding: utf-8 -*-
"""Lautapelin linjaukset jo tehtyihin konekaannoksiin (Marko 23.12.2026: «Vie kaikkiin kieliin»).

Saannot tarkentuivat:
  1. Apinakortti 30: pizzoja saa valmistaa KAKSI KERTAA vuoron aikana, ennen heittoa ja sen jalkeen.
  2. Sama tayte riittaa yhteen pizzaan, mutta kaytetyn taytteen saa kayttaa uudelleen, kun se on
     taas linjastolla. Vanha teksti rajasi sen koko vuoroon.
  3. Apinakortti 15: uuden apinakortin nostaminen sanotaan vain kerran.
  4. Yleisohje: vuoro paattyy apinakorttiin vain peruspelissa; Salatuissa pizzoissa heitetaan viela noppaa.
  5. Tarrat: ennen ensimmaista pelia riittaa tarra tornin ylimpaan nappulaan.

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


# Tarrojen helppo aloitus (Marko 23.12.2026: «Vaihda»). Vanhoissa kaannoksissa on painetun ohjeen
# teksti: kaikki tarrat ennen ensimmaista pelia.
# kieli: (tarra ylimpaan nappulaan, muihin ei heti, myohemmin, pikaohjeen kohta)
TARRAT = {
    'ar': ('ألصق ملصق مكوّن على القطعة العلوية في كل برج.',
           'لا حاجة إلى لصق الملصقات على القطع الأخرى فورًا.',
           'لاحقًا، إن أردتم: باقي ملصقات المكوّنات، والملصقات 1–10 على الأثقال البيضاء، والملصق الأبيض على القطعة الاحتياطية.',
           'قبل اللعبة الأولى: ألصق ملصقًا على القطعة العلوية في كل برج وجهّز الصناديق (انظر التعليمات).'),
    'et': ('Kinnita kattekleeps iga torni kõige ülemisele nupule.',
           'Teistele nuppudele ei pea kleepse kohe panema.',
           'Hiljem, kui soovite: ülejäänud kattekleepsud, kleepsud 1–10 valgetele vihinuppudele ja valge kleeps varunupule.',
           'Enne esimest mängu: kinnita kleeps iga torni kõige ülemisele nupule ja valmista karbid ette (vt juhendit).'),
    'hi': ('हर मीनार के सबसे ऊपर वाले मोहरे पर टॉपिंग स्टिकर लगाएँ।',
           'बाकी मोहरों पर तुरंत स्टिकर लगाना ज़रूरी नहीं है।',
           'बाद में, अगर आप चाहें: बाकी टॉपिंग स्टिकर, सफ़ेद बाट मोहरों पर 1–10 स्टिकर और अतिरिक्त मोहरे पर सफ़ेद स्टिकर।',
           'पहले खेल से पहले: हर मीनार के सबसे ऊपर वाले मोहरे पर स्टिकर लगाएँ और बॉक्स तैयार करें (निर्देश देखें)।'),
    'ja': ('それぞれのタワーのいちばん上のコマに、トッピングのシールをはります。',
           'ほかのコマには、すぐにシールをはらなくてもかまいません。',
           'あとで、よければ：残りのトッピングのシール、白いおもりのコマに1–10のシール、予備のコマに白いシールをはります。',
           'はじめて遊ぶ前に：それぞれのタワーのいちばん上のコマにシールをはり、ボックスを準備します（説明書を参照）。'),
    'ko': ('각 탑의 맨 위 말에 토핑 스티커를 붙이세요.',
           '다른 말에는 스티커를 바로 붙이지 않아도 됩니다.',
           '나중에 원하면: 나머지 토핑 스티커, 흰색 추에 1–10 스티커, 여분의 말에 흰색 스티커를 붙이세요.',
           '첫 게임 전에: 각 탑의 맨 위 말에 스티커를 붙이고 박스를 준비하세요 (설명서 참고).'),
    'pl': ('Przyklej naklejkę dodatku na górny pionek każdej wieży.',
           'Na pozostałe pionki nie trzeba od razu przyklejać naklejek.',
           'Później, jeśli chcecie: pozostałe naklejki dodatków, naklejki 1–10 na białe odważniki i biała naklejka na zapasowy pionek.',
           'Przed pierwszą grą: przyklej naklejkę na górny pionek każdej wieży i przygotuj pudełka (zob. instrukcja).'),
    'ru': ('Наклейте наклейку начинки на верхнюю фишку каждой башни.',
           'На остальные фишки не обязательно сразу клеить наклейки.',
           'Позже, если захотите: остальные наклейки начинок, наклейки 1–10 на белые гири и белая наклейка на запасную фишку.',
           'Перед первой игрой: наклейте наклейку на верхнюю фишку каждой башни и подготовьте коробки (см. правила).'),
    'se': ('Bija deavdintárra juohke toarnna bajimuš bollui.',
           'Eará boaluide ii dárbbaš bidjat tárraid dalán.',
           'Maŋŋá, jus háliidehpet: eará deavdintárraid, 1–10-tárraid vilges deaddoboaluide ja vilges tárra várrebollui.',
           'Ovdal vuosttaš spealu: bija tárra juohke toarnna bajimuš bollui ja ráhkkanahte boksaid (geahča rávvagiid).'),
    'tr': ('Her kulenin en üstteki taşına bir malzeme çıkartması yapıştır.',
           'Diğer taşlara hemen çıkartma yapıştırmak gerekmez.',
           'Daha sonra, isterseniz: kalan malzeme çıkartmaları, beyaz ağırlık taşlarına 1–10 çıkartmaları ve yedek taşa beyaz çıkartma.',
           'İlk oyundan önce: Her kulenin en üstteki taşına bir çıkartma yapıştır ve kutuları hazırla (bkz. kurallar).'),
    'vi': ('Dán một nhãn nhân lên quân trên cùng của mỗi tháp.',
           'Chưa cần dán nhãn lên các quân khác ngay.',
           'Sau này, nếu muốn: các nhãn nhân còn lại, các nhãn 1–10 lên các quả cân màu trắng và nhãn trắng lên quân dự phòng.',
           'Trước ván đầu tiên: dán nhãn lên quân trên cùng của mỗi tháp và chuẩn bị hộp (xem hướng dẫn).'),
}


# Pizzakorttien loppuminen (Marko 23.12.2026) käännöksille, jotka tehtiin ennen kuin kohta oli
# lähteessä (`pizzakortit_loppu`, lautasaannot-fi/en.json). Uusi käännös saa sen lähteestä.
LOPPU = {
    'ar': 'إذا نفدت بطاقات البيتزا، اخلط بطاقات البيتزا المحضّرة لتصنع رزمة جديدة.',
    'et': 'Kui pitsakaardid saavad otsa, sega valmistatud pitsade kaardid uueks pakiks.',
    'hi': 'अगर पिज़्ज़ा कार्ड ख़त्म हो जाएँ, तो बन चुके पिज़्ज़ा के कार्ड फेंटकर नई गड्डी बनाएँ।',
    'ja': 'ピザカードがなくなったら、作り終えたピザカードをシャッフルして新しい山札にします。',
    'ko': '피자 카드가 다 떨어지면 이미 만든 피자 카드를 섞어 새 더미를 만드세요.',
    'pl': 'Gdy skończą się karty pizzy, potasuj karty zrobionych pizz i utwórz z nich nową talię.',
    'ru': 'Если карты пицц закончились, перемешайте карты приготовленных пицц в новую колоду.',
    'se': 'Jos pizzakoarttat nohket, seagut ráhkaduvvon pizzaid koarttaid ođđa báhkkan.',
    'tr': 'Pizza kartları biterse, yapılan pizzaların kartlarını karıştırıp yeni bir deste yap.',
    'vi': 'Nếu hết thẻ pizza, xáo các thẻ pizza đã làm thành chồng thẻ mới.',
}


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
    s = lauta['saannot']
    if 'pizzakortit_loppu' not in s and d['kieli'] in LOPPU:
        s['pizzakortit_loppu'] = LOPPU[d['kieli']]
    if len(s['ennen']) == 4:                    # uudessa kaannoksessa kohtia on 3, ks. lautasaannot-en.json
        ylin, muut, myohemmin, opas = TARRAT[d['kieli']]
        vali = '' if d['kieli'] == 'ja' else ' '
        s['ennen'] = [ylin + vali + muut, s['ennen'][0], myohemmin]
        s['guide']['valmistelut'][0] = opas + vali + muut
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
    s['pizza_saannot'][1] = tekstit[1]
    s['kirjaset']['singes']['pizza_saannot'][1] = tekstit[1]
    s['guide']['vaiheet'][1]['kohdat'][2] = tekstit[2]
    return d
