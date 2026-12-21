"""Turkish texts of the 15 airport pages (namespace Airports of messages/tr.json).

The pages share one Turkish template; each airport has its own facts (distance, terminals,
airlines, tip…), taken from the English pages. Turkish case suffixes are only added to
fixed names written here (city names, "… Havalimanı"), never next to an ICU variable
(the English Airports texts have no variables, so neither do these).
Usage alone: python3 airports_tr.py > airports.json
"""
import json

# --- Turkish suffixes after a fixed proper name (apostrophe + vowel harmony) -------------
BACK, FRONT = "aıou", "eiöü"
VOICELESS = "fstkçşhp"


def _last_vowel(word):
    for ch in reversed(word.lower().replace("İ", "i")):
        if ch in BACK + FRONT:
            return ch
    return "e"


def ek(name, case):
    """name + case suffix: loc (Paris'te), abl (Roma'dan), dat (Londra'ya),
    gen (Milano'nun), acc (Barselona'yı)."""
    v = _last_vowel(name)
    last = name[-1].lower()
    ends_vowel = last in BACK + FRONT
    a = "a" if v in BACK else "e"                      # 2-way harmony
    i = {"a": "ı", "ı": "ı", "o": "u", "u": "u",
         "e": "i", "i": "i", "ö": "ü", "ü": "ü"}[v]   # 4-way harmony
    d = "t" if last in VOICELESS else "d"
    if case == "loc":
        return f"{name}'{d}{a}"
    if case == "abl":
        return f"{name}'{d}{a}n"
    if case == "dat":
        return f"{name}'{'y' if ends_vowel else ''}{a}"
    if case == "gen":
        return f"{name}'{'n' if ends_vowel else ''}{i}n"
    if case == "acc":
        return f"{name}'{'y' if ends_vowel else ''}{i}"
    raise ValueError(case)


# "X Havalimanı" carries the possessive -ı, so the suffixes take the buffer n.
HAV = {"": "", "loc": "'nda", "abl": "'ndan", "dat": "'na", "gen": "'nın", "acc": "'nı"}


def hav(name, case=""):
    return f"{name} Havalimanı{HAV[case]}"


CITIES = {
    # nom, nickname, event (before "için"), landmark in the ablative, spirit (possessed, accusative)
    "paris": dict(nom="Paris", nick="Işık Şehri", event="Paris Moda Haftası",
                  landmark_abl="<strong>Eiffel Kulesi'nden</strong>", spirit="zamansız zarafetini"),
    "london": dict(nom="Londra", nick="Geleneğin ve Modernliğin Kalbi", event="Wimbledon Tenis Turnuvası",
                   landmark_abl="<strong>Buckingham Sarayı'ndan</strong>", spirit="kozmopolit inceliğini"),
    "rome": dict(nom="Roma", nick="Ebedi Şehir", event="Kolezyum'u keşfetmek",
                 landmark_abl="<strong>Kolezyum'dan</strong>", spirit="klasik ihtişamını"),
    "milan": dict(nom="Milano", nick="Stilin Başkenti", event="Milano Moda Haftası",
                  landmark_abl="<strong>Milano Katedrali'nden (Duomo)</strong>", spirit="modaya yön veren şıklığını"),
    "barcelona": dict(nom="Barselona", nick="Gaudí'nin Şehri", event="MWC Barselona fuarı",
                      landmark_abl="<strong>Sagrada Família'dan</strong>", spirit="modernist canlılığını"),
}

A = {
    "CharlesDeGaulle": dict(city="paris", full="Paris Charles de Gaulle", short="Charles de Gaulle", code="CDG",
        km=25, mins="45–60",
        role="Avrupa'nın en yoğun ikinci uluslararası havalimanı",
        serves="iş seyahatindeki yolcular ve lüks turizm misafirleri",
        ensure="tüm terminallerde belirli buluşma noktalarıyla kusursuz koordinasyon",
        terminals=3, tnames="Terminal 1, Terminal 2 (A-G), Terminal 3",
        airlines="Air France, Turkish Airlines, AZAL, Delta, Emirates, Qatar Airways", pax="67 milyon",
        tip="Sabah erken saatlerdeki (07.00'den önce) yolculuklar A1 otoyolundaki yoğun trafiğe takılmaz",
        vip="Talep üzerine özel VIP terminallerine erişim"),
    "Orly": dict(city="paris", full="Paris Orly", short="Orly", code="ORY", km=14, mins="25–40",
        role="Paris merkezine en yakın büyük havalimanı",
        serves="Avrupa'dan gelen yolcular ve iç hat iş seyahatleri",
        ensure="güzergâhları iyi bilen şoförlerle Paris merkezine daha hızlı transferler",
        terminals=4, tnames="Orly 1, Orly 2, Orly 3, Orly 4",
        airlines="Transavia, Vueling, EasyJet, TAP Portugal", pax="33 milyon",
        tip="Orly, Sol Yaka (Rive Gauche) semtlerine Charles de Gaulle Havalimanı'na göre daha hızlı ulaşım sunar",
        vip="Orly 1 ve Orly 4'te VIP hizmetleri"),
    "LeBourget": dict(city="paris", full="Paris Le Bourget", short="Le Bourget", code="LBG", km=11, mins="20–35",
        role="Avrupa'nın en yoğun iş havacılığı havalimanı",
        serves="özel jet yolcuları, üst düzey yöneticiler ve VIP misafirler",
        ensure="özel havacılığa ayrılmış bir hizmet ve talep üzerine apronda karşılama",
        terminals=1, tnames="Özel Havacılık Terminali", airlines=None, pax=None,
        private="<strong>Özel jetlere ve iş havacılığına</strong> ayrılmış Le Bourget, {city_gen} <strong>özel havacılık merkezidir</strong>.",
        tip="Le Bourget, Paris merkezine en gizli ve en hızlı ulaşımı sunar",
        vip="Dassault ve Universal Aviation dahil tüm FBO'larla doğrudan koordinasyon"),
    "Heathrow": dict(city="london", full="Londra Heathrow", short="Heathrow", code="LHR", km=24, mins="45–75",
        role="Avrupa'nın en yoğun havalimanı ve Birleşik Krallık'ın ana uluslararası kapısı",
        serves="uluslararası iş yolcuları ve lüks turizm misafirleri",
        ensure="trafiği anlık takip eden deneyimli Londra şoförleri",
        terminals=4, tnames="Terminal 2, Terminal 3, Terminal 4, Terminal 5",
        airlines="British Airways, Turkish Airlines, AZAL, Virgin Atlantic, American Airlines, Emirates", pax="80 milyon",
        tip="Yoğun saatlerde ek süre ayırın; şoförlerimiz trafiği anlık olarak takip eder",
        vip="Premium yolcular için Windsor Suite VIP terminaline erişim"),
    "Gatwick": dict(city="london", full="Londra Gatwick", short="Gatwick", code="LGW", km=45, mins="60–90",
        role="Londra'nın ikinci büyük havalimanı",
        serves="tatil yolcuları ve Avrupa'dan gelen iş yolcuları",
        ensure="premium konforla rahat uzun mesafe transferleri",
        terminals=2, tnames="Kuzey Terminali, Güney Terminali",
        airlines="EasyJet, British Airways, Turkish Airlines, Norwegian, Virgin Atlantic", pax="46 milyon",
        tip="Gatwick, Güney Londra ve Surrey bölgesine daha kolay ulaşım sağlar",
        vip="Her iki terminalde VIP hizmetleri"),
    "LondonStansted": dict(city="london", full="Londra Stansted", short="Stansted", code="STN", km=55, mins="60–80",
        role="Londra'nın başlıca düşük maliyetli havayolu merkezi",
        serves="uygun fiyatlı uçuşun ardından premium transfer arayan yolcular",
        ensure="kalabalık trenlerden ve otobüslerden uzak, konforlu transferler",
        terminals=1, tnames="Ana Terminal", airlines="Ryanair, Jet2, EasyJet", pax="28 milyon",
        tip="Stansted, Cambridge ve Doğu Anglia bölgesine kolay ulaşım sunar",
        vip="Öncelikli karşılama hizmetleri"),
    "Luton": dict(city="london", full="Londra Luton", short="Luton", code="LTN", km=50, mins="50–70",
        role="Londra'nın büyüyen düşük maliyetli havayolu havalimanı",
        serves="tatil yolcuları ve bütçesini gözeten iş yolcuları",
        ensure="en iyi güzergâhları bilen deneyimli şoförlerle stressiz transferler",
        terminals=1, tnames="Ana Terminal", airlines="EasyJet, Wizz Air, Ryanair, TUI", pax="18 milyon",
        tip="Luton, Kuzey Londra ve Midlands bölgesine kolay ulaşım sunar",
        vip="Özel havacılık için Signature Flight Support hizmeti"),
    "LondonCity": dict(city="london", full="London City", short="London City", code="LCY", km=10, mins="15–30",
        role="Canary Wharf yakınında, iş yolcuları için Londra'nın önde gelen havalimanı",
        serves="üst düzey yöneticiler ve finans bölgesine giden yolcular",
        ensure="City of London ve Canary Wharf bölgesine en hızlı transferler",
        terminals=1, tnames="Ana Terminal", airlines="British Airways, KLM, Lufthansa, Swiss", pax="5 milyon",
        tip="London City, Avrupa'nın finans merkezlerine günübirlik iş seyahatleri için idealdir",
        vip="Özel havacılık için Jet Centre hizmeti"),
    "Fiumicino": dict(city="rome", full="Roma Fiumicino", short="Fiumicino", code="FCO", km=30, mins="35–50",
        role="İtalya'nın en yoğun havalimanı ve Roma'nın kapısı",
        serves="uluslararası turistler ve iş yolcuları",
        ensure="yerel deneyimle tüm terminallerde kusursuz karşılama koordinasyonu",
        terminals=4, tnames="Terminal 1, Terminal 2, Terminal 3, Terminal 5",
        airlines="ITA Airways, Turkish Airlines, American Airlines, Delta, Emirates", pax="40 milyon",
        tip="Yoğun saatlerde GRA çevre yolundan uzak durmak gerekir; şoförlerimiz en iyi alternatif güzergâhları bilir",
        vip="Talep üzerine VIP terminal hizmetleri ve hızlı geçiş (fast-track)"),
    "Ciampino": dict(city="rome", full="Roma Ciampino", short="Ciampino", code="CIA", km=15, mins="20–35",
        role="Roma'nın pratik ikinci havalimanı ve özel havacılık merkezi",
        serves="uygun fiyatlı uçuş yolcuları ve özel jet yolcuları",
        ensure="Roma merkezine daha hızlı ve daha doğrudan transferler",
        terminals=1, tnames="Ana Terminal", airlines="Ryanair, Wizz Air, özel jetler", pax="6 milyon",
        tip="Ciampino, Roma'nın tarihi merkezine Fiumicino Havalimanı'na göre daha hızlı ulaşım sunar",
        vip="Özel havacılık terminali hizmetleri"),
    "Malpensa": dict(city="milan", full="Milano Malpensa", short="Malpensa", code="MXP", km=50, mins="50–70",
        role="Kuzey İtalya'nın en büyük uluslararası havalimanı",
        serves="moda sektörü profesyonelleri ve uluslararası iş yolcuları",
        ensure="premium araçlar ve ikramlarla konforlu uzun mesafe transferleri",
        terminals=2, tnames="Terminal 1, Terminal 2",
        airlines="ITA Airways, Turkish Airlines, Emirates, Lufthansa, British Airways", pax="28 milyon",
        tip="Moda Haftası boyunca ek süre ayırın; trafik transfer süresini iki katına çıkarabilir",
        vip="Terminal 1'de VIP hizmetleri ve özel terminal erişimi"),
    "Linate": dict(city="milan", full="Milano Linate", short="Linate", code="LIN", km=7, mins="15–25",
        role="Milano şehir merkezine yakın, pratik bir havalimanı",
        serves="iş yolcuları ve iç hat yolcuları",
        ensure="Milano merkezine ve moda bölgesine en hızlı transfer",
        terminals=1, tnames="Ana Terminal",
        airlines="ITA Airways, Air France, British Airways, Lufthansa", pax="9 milyon",
        tip="Linate, lüks moda mağazalarının bulunduğu Quadrilatero della Moda bölgesine hızlı ulaşım için idealdir",
        vip="Ana terminalde VIP salon hizmetleri"),
    "Bergamo": dict(city="milan", full="Bergamo Orio al Serio", short="Bergamo", code="BGY", km=45, mins="45–60",
        role="Milano'nun başlıca düşük maliyetli havayolu havalimanı",
        serves="uygun fiyatlı uçuşun ardından lüks transfer isteyen yolcular",
        ensure="kalabalık servis otobüslerinden uzak, konforlu uzun mesafe transferleri",
        terminals=1, tnames="Ana Terminal", airlines="Ryanair, Wizz Air, EasyJet", pax="15 milyon",
        tip="Bergamo şehri de görülmeye değer; tarihi yukarı şehirde (Città Alta) mola vermek için bize danışın",
        vip="Talep üzerine öncelikli hizmetler",
        no_home=True),
    "ElPrat": dict(city="barcelona", full="Barselona El Prat", short="El Prat", code="BCN", km=15, mins="25–40",
        role="İspanya'nın en yoğun ikinci havalimanı ve Akdeniz'in kapısı",
        serves="uluslararası turistler ve iş yolcuları",
        ensure="anlık uçuş takibiyle doğru terminalde titiz koordinasyon",
        terminals=2, tnames="Terminal 1, Terminal 2 (A, B, C)",
        airlines="Vueling, Iberia, Turkish Airlines, Ryanair, Lufthansa", pax="52 milyon",
        tip="Uluslararası uçuşların çoğu T1'i kullanır; rezervasyondan önce terminalinizi teyit edin",
        vip="Her iki terminalde VIP hizmetleri"),
    "Sabadell": dict(city="barcelona", full="Sabadell", short="Sabadell", code="QSA", km=20, mins="30–45",
        role="Barselona'nın önde gelen özel havacılık tesisi",
        serves="özel jet yolcuları ve üst düzey yöneticiler",
        ensure="esnek planlamayla özel havacılığa ayrılmış bir hizmet",
        terminals=1, tnames="Genel Havacılık Terminali", airlines=None, pax=None,
        private="<strong>Özel jetler, uçuş okulları ve iş havacılığı</strong> için kullanılan Sabadell, {city_gen} <strong>özel havacılık merkezidir</strong>.",
        tip="Sabadell, El Prat Havalimanı'na göre daha sakin ve daha mahrem bir alternatiftir",
        vip="Özel havacılık yer hizmetleri şirketleriyle doğrudan koordinasyon"),
}

CITY_AIRPORTS = {
    "paris": ["CharlesDeGaulle", "Orly", "LeBourget"],
    "milan": ["Malpensa", "Linate", "Bergamo"],
    "rome": ["Fiumicino", "Ciampino"],
    "london": ["Heathrow", "Gatwick", "LondonStansted", "LondonCity", "Luton"],
    "barcelona": ["ElPrat", "Sabadell"],
}


def _join(names):
    return names[0] if len(names) == 1 else ", ".join(names[:-1]) + " ve " + names[-1]


def page(key):
    a = A[key]
    c = CITIES[a["city"]]
    city, nick = c["nom"], c["nick"]
    full, short, code = a["full"], a["short"], a["code"]
    FULL = hav(full)
    SHORT = hav(short)
    home = "No Limit Chauffeur" if a.get("no_home") else "<home>No Limit Chauffeur</home>"
    if a["pax"]:
        nav2 = (f"{SHORT} üzerinden uçan başlıca havayolları arasında <strong>{a['airlines']}</strong> yer alır; "
                f"havalimanı her yıl <strong>{a['pax']} yolcu</strong> ağırlar.")
    else:
        nav2 = a["private"].format(city_gen=ek(city, "gen"))
    others = [o for o in CITY_AIRPORTS[a["city"]] if o != key]
    links = "\n".join(f"<airport{o}>{hav(A[o]['full'])} ({A[o]['code']})</airport{o}>" for o in others)
    n = len(CITY_AIRPORTS[a["city"]])
    title = f"{FULL} Transferi | Özel Şoför"
    if len(title) > 60:
        title = f"{SHORT} Transferi | Özel Şoför"
    return {
        "metadata": {
            "title": title,
            "description": (f"{FULL} ({code}) ile {city} arasında özel şoförlü VIP transfer: "
                            "isim tabelasıyla karşılama, uçuş takibi ve şoförlü lüks araç."),
            "breadcrumb": FULL,
        },
        "Hero": {"title": f"{short} Transferi"},
        "Intro": {
            "title": f"{SHORT} transferi: inişten {ek(city, 'dat')} kadar kusursuz",
            "paragraph": (
                f"Uçağınız <strong>{FULL} ({code})</strong> pistine teker koyduğu andan itibaren "
                f"{ek(city, 'dat')} yolculuğunuz zahmetsiz olmalı.\n\n"
                "No Limit Chauffeur ile her ayrıntı özen ve titizlikle planlanır. Profesyonel şoförlerimiz konforunuzu "
                "ve dakikliğinizi güvence altına alırken, anlık uçuş takip sistemimiz rötar durumunda karşılama saatinizi "
                "otomatik olarak günceller.\n\n"
                f"{SHORT}, <strong>{city} merkezine {a['km']} km</strong> uzaklıktadır; özel transferle yolculuk genellikle "
                f"<strong>{a['mins']} dakika</strong> sürer. İster yalnız, ister ailenizle, ister iş için seyahat edin; "
                "<strong>stressiz bir havalimanı karşılaması</strong> sayesinde gerçekten önemli olana odaklanırsınız.\n\n"
                f"<strong>{a['role']}</strong> olan {SHORT}, başta <strong>{a['serves']}</strong> olmak üzere çok sayıda "
                "yolcuya hizmet verir. Şoförlerimiz her terminali ve her girişi tanır; böylece size "
                f"<strong>{a['ensure']}</strong> sunarız.\n\n"
                f"{ek(city, 'dat')} vardığınızda yolculuğunuza <PrivateChauffeur>{ek(city, 'loc')} özel şoför "
                "hizmetimizle</PrivateChauffeur> şıklıkla devam edin."
            ),
        },
        "Navigation": {
            "title": f"{hav(full, 'loc')} zahmetsiz ulaşım",
            "paragraph": (
                f"<strong>{FULL}</strong> bünyesinde <strong>{a['terminals']} terminal</strong> bulunur: {a['tnames']}.\n\n"
                f"{nav2}\n\n"
                "Şoförlerimiz tüm terminallerde karşılamaları titizlikle koordine eder. Uçuş bilgilerinizi bizimle "
                "paylaşın; sizi tam ihtiyaç duyduğunuz noktada karşılayalım.\n\n"
                f"<strong>Yerel ipucu:</strong> {a['tip']}."
            ),
        },
        "Travel": {
            "title": "No Limit Chauffeur ile sınırsız yolculuk",
            "paragraph": (
                f"{home} olarak size yalnızca bir {SHORT} transferi değil, çok daha fazlasını sunuyoruz. "
                f"<strong>{nick} {ek(city, 'loc')} unutulmaz deneyimler yaratıyoruz.</strong>\n\n"
                f"<strong>{ek(city, 'dat')} özgü</strong> gerçek zarafetin ayrıntılarda gizli olduğuna inanıyoruz: "
                "sizi nasıl karşıladığımızda, nasıl yolculuk ettirdiğimizde ve size nasıl özen gösterdiğimizde.\n\n"
                f"<strong>{ek(city, 'acc')} ister {c['event']} için, ister iş toplantıları ya da tatil için ziyaret "
                "edin</strong>; <strong>her yolculuk</strong> konfor, gizlilik ve dakikliğin buluştuğu, "
                "<strong>size özel bir deneyime dönüşür</strong>.\n\n"
                "Şoförlerimiz sıradan sürücüler değildir: <strong>akıcı İngilizce konuşan, eğitimli "
                f"profesyonellerdir</strong>. İhtiyaçlarınıza özen gösterir, {ek(city, 'gen')} {c['spirit']} "
                "temsil ederler.\n\n"
                f"{c['landmark_abl']} yalnızca yerel halkın bildiği ara sokaklara kadar, yolculuğunuzun "
                f"{ek(city, 'gen')} inceliğini ve huzurunu yansıtmasını sağlıyoruz."
            ),
        },
        "Safety": {
            "title": f"{hav(short, 'abl')} itibaren güvenliğiniz, güvenlik eğitimli şoförümüze emanet",
            "paragraph": (
                f"{hav(full, 'abl')} yapacağınız yolculuklarda güvenliğiniz bizim için en büyük önceliktir.\n\n"
                "Şoförlerimiz <strong>üst düzey koruma sürüşü konusunda özel eğitim</strong> almıştır; savunmacı ve "
                f"öngörülü sürüş tekniklerine hâkimdir. Böylece {ek(city, 'loc')} her koşulda kontrolü tamamen "
                "ellerinde tutarlar.\n\n"
                f"Stresi yönetmek ve beklenmedik koşullara uyum sağlamak üzere eğitilen {ek(city, 'loc')}ki "
                "<strong>şoförlerimiz</strong>, güvenlik bilincini deneyimli profesyonellerin sakin titizliğiyle "
                "birleştirir.\n\n"
                "Bu uzmanlık; akıcı, gizli ve güven veren bir deneyim sunar. "
                f"{hav(short, 'abl')} {ek(city, 'gen')} dilediğiniz her noktasına tam bir güven ve huzurla "
                "yolculuk edersiniz."
            ),
        },
        "Complementary": {
            "title": "Tamamlayıcı premium hizmetler",
            "paragraph": (
                f"No Limit Chauffeur, {SHORT} transfer hizmetimizin yanı sıra <strong>{ek(city, 'loc')} "
                "yolculuğunuzu daha da özel kılacak seçkin premium seçeneklerle</strong> hizmetinizdedir. "
                f"İster özel gününüz için <WeddingChauffeur>{ek(city, 'loc')} şoförlü gelin arabası</WeddingChauffeur>, "
                f"ister <HourlyChauffeur>{ek(city, 'loc')} saatlik şoför hizmeti</HourlyChauffeur> isteyin; her hizmet, "
                "markamızı tanımlayan aynı konfor, gizlilik ve güvenilirlik düzeyini sunmak üzere tasarlanmıştır."
            ),
        },
        "MeetGreet": {
            "title": "Karşılama hizmeti (Meet & Greet)",
            "paragraph": (
                f"Karşılama hizmetimiz sayesinde {nick} {ek(city, 'loc')} yolculuğunuza zahmetsizce başlayın. "
                f"<strong>Özel şoförünüz sizi doğrudan {hav(short, 'gen')} geliş salonunda karşılar</strong>, "
                "bagajlarınıza yardım eder ve aracınıza kadar size eşlik eder."
            ),
        },
        "FlightMonitoring": {
            "title": "Uçuş takibi",
            "paragraph": (
                f"Uçuş takip sistemimiz sayesinde <strong>{hav(short, 'loc')} sizi bekleyen şoförünüz her türlü rötar "
                "veya erken varıştan anında haberdar olur</strong>. Karşılama saatiniz otomatik olarak güncellenir; "
                "ne olursa olsun özel havalimanı transferiniz tam zamanında gerçekleşir."
            ),
        },
        "Bodyguard": {
            "title": "Koruma görevlisi ve yakın koruma",
            "paragraph": (
                f"{hav(full, 'abl')} yolculuklarınızda ek güvenlik veya gizlilik isteyen misafirlerimiz için, "
                "transferleriniz ya da özel etkinlikleriniz boyunca <strong>size eşlik eden profesyonel yakın koruma "
                "görevlileri</strong> sunuyoruz. VIP ve üst düzey yönetici korumasında eğitimli bu uzmanlar, "
                "güvenliğinizi tam bir gizlilik ve profesyonellikle sağlar."
            ),
        },
        "Vip": {"title": "VIP terminal ve \nsalon erişimi", "paragraph": a["vip"]},
        "Pricing": {
            "title": "Şeffaf ve size özel fiyatlandırma",
            "paragraph": (
                f"Fiyatlarımız <strong>{hav(short, 'abl')} yapılan her yolculuğun size özel niteliğini yansıtır</strong>. "
                "Bütçenizi planlamanıza yardımcı olacak genel bilgiler sunsak da <strong>her hizmet benzersizdir</strong>; "
                "mesafe, süre, araç kategorisi, konum ve ek talepleriniz fiyatı belirler. Bu nedenle her teklif, "
                "ihtiyaçlarınıza göre tamamen kişiselleştirilir.\n\n"
                "<strong>Açık ve şeffaf iletişime</strong> inanıyoruz. Gizli ücret yoktur; yalnızca hak ettiğiniz konfor, "
                "gizlilik ve ilgi düzeyine göre ayarlanmış premium bir hizmet vardır.\n\n"
                f"{SHORT} transferinizle ilgili her talep için <contact>teklif formumuz</contact> veya WhatsApp üzerinden "
                "bize ulaşabilirsiniz. <strong>Ekibimiz size en kısa sürede</strong> kişiye özel bir teklifle dönüş yapar."
            ),
        },
        "PreBook": {
            "title": f"{SHORT} transferinizi neden önceden rezerve etmelisiniz?",
            "paragraph": (
                f"{FULL} transferinizi önceden rezerve etmek, <strong>yolculuğunuza sorunsuz ve güvenilir bir başlangıç "
                "yapmanızı sağlar</strong>. Uzun taksi kuyruklarında beklemek ya da son dakika seçeneklerini "
                "karşılaştırmak yerine; tam zamanında orada olan, bagajlarınıza yardım eden ve sizi doğrudan varış "
                "noktanıza götüren profesyonel bir şoföre güvenebilirsiniz. Sabit fiyatlı transferlerle sürpriz "
                "masraflardan kaçınır, sizi aldığımız andan bıraktığımız ana kadar tam bir huzur içinde olursunuz.\n\n"
                "Önceden rezervasyonla ayrıca <strong>şoförlü lüks araç seçeneklerimize</strong>, esnek rezervasyon "
                "koşullarına ve müşteri desteğine erişirsiniz.\n\n"
                f"{hav(short, 'acc')} sık kullanan yolcular için erken rezervasyon indirimleri ve öncelikli planlama, "
                "önceden rezervasyonu <strong>verimli ve konforlu seyahat etmenin en akıllıca yolu</strong> hâline getirir."
            ),
        },
        "Booking": {
            "title": f"{SHORT} transferinizi nasıl rezerve edersiniz?",
            "paragraph": (
                f"{FULL} transferinizi No Limit Chauffeur ile rezerve etmek çok kolaydır. <strong><contact>Formumuzu</contact> "
                "seyahat bilgilerinizle doldurmanız yeterlidir </strong>(güzergâh, araç ve karşılama saati); "
                "<strong>ekibimiz rezervasyonunuzu hemen onaylar.\n\n</strong>"
                "Acil talepleriniz için <strong>bize doğrudan WhatsApp üzerinden de ulaşabilirsiniz</strong>."
            ),
        },
        "OtherAirports": {
            "title": f"{ek(city, 'gen')} diğer havalimanları",
            "paragraph": (
                f"{ek(city, 'loc')} <strong>{n} havalimanı</strong> bulunur. {SHORT} dışındaki "
                f"{'havalimanları' if len(others) > 1 else 'havalimanı'}: {_join([A[o]['short'] for o in others])}.\n"
                "Uçuşunuza bağlı olarak bu havalimanlarından birinden transfere ihtiyaç duyabilirsiniz:\n"
                f"{links}\n\n"
                f"{ek(city, 'gen')} tüm havalimanlarından aynı premium transfer hizmetini sunuyoruz; nereye inerseniz "
                "inin kalite hep aynıdır.\n"
                f"{ek(city, 'loc')} sunduğumuz tüm havalimanı hizmetlerini görmek için "
                f"<AirportTransfer>{city} havalimanı transferi</AirportTransfer> sayfamızı ziyaret edin."
            ),
        },
    }


if __name__ == "__main__":
    print(json.dumps({k: page(k) for k in A}, ensure_ascii=False, indent=2))
