"""Japanese texts of the 15 airport pages (namespace Airports of messages/ja.json).

The pages share one Japanese template; each airport has its own facts (distance, terminals,
airlines, tip…), taken from the English pages. Used by build_ja.py.
Usage alone: python3 airports_ja.py > airports.json
"""
import json

CITIES = {
    # name, nickname, reason to visit (before "で" / "のため"), landmark, spirit (after "の"), adjective
    "paris": dict(nom="パリ", nick="光の都", event="パリ・ファッションウィーク", landmark="エッフェル塔",
                  spirit="時を超えたエレガンス", adj="パリ"),
    "milan": dict(nom="ミラノ", nick="ファッションの都", event="ミラノ・ファッションウィーク", landmark="ミラノ大聖堂（ドゥオーモ）",
                  spirit="洗練されたスタイル", adj="ミラノ"),
    "rome": dict(nom="ローマ", nick="永遠の都", event="コロッセオ観光", landmark="コロッセオ",
                 spirit="古典の風格", adj="ローマ"),
    "london": dict(nom="ロンドン", nick="伝統と革新の街", event="ウィンブルドン選手権", landmark="バッキンガム宮殿",
                   spirit="国際的な品格", adj="ロンドン"),
    "barcelona": dict(nom="バルセロナ", nick="ガウディの街", event="モバイル・ワールド・コングレス（MWC）", landmark="サグラダ・ファミリア",
                      spirit="モデルニスモの活気", adj="バルセロナ"),
}

A = {
    "CharlesDeGaulle": dict(city="paris", full="パリ・シャルル・ド・ゴール空港", short="シャルル・ド・ゴール空港", code="CDG", km=25, mins="45〜60",
        role="ヨーロッパで2番目に利用者の多い国際空港", serves="ビジネス客と快適さを重視する旅行者",
        ensure="どのターミナルでも、事前にお約束した場所で確実にお出迎えすること",
        terminals=3, tnames="第1ターミナル、第2ターミナル（A〜G）、第3ターミナル", airlines="エールフランス、日本航空、全日空、エミレーツ航空", pax="6,700万人",
        tip="早朝便（7時前）なら高速A1号線の渋滞を避けられます",
        vip="ご希望によりプライベートVIPターミナルを手配できます",
        hero="シャルル・ド・ゴール空港送迎", mtitle="パリ・シャルル・ド・ゴール空港送迎｜運転手付きハイヤー",
        mdesc="シャルル・ド・ゴール空港とパリ市内の送迎。お名前入りボードでお出迎え、フライト追跡、メルセデス・ベンツ。固定料金{airportFrom}〜。"),
    "Orly": dict(city="paris", full="パリ・オルリー空港", short="オルリー空港", code="ORY", km=14, mins="25〜40",
        role="パリ中心部に最も近い大規模空港", serves="ヨーロッパ各地からの旅行者と国内線のビジネス客",
        ensure="ルートを知り尽くした運転手が、より早くパリ中心部へお送りすること",
        terminals=4, tnames="オルリー1、オルリー2、オルリー3、オルリー4", airlines="トランサヴィア、ブエリング航空、イージージェット、TAPポルトガル航空", pax="3,300万人",
        tip="セーヌ左岸へはシャルル・ド・ゴール空港よりオルリー空港からの方が早く着きます",
        vip="オルリー1とオルリー4でVIPサービスをご利用いただけます",
        hero="オルリー空港送迎", mtitle="パリ・オルリー空港送迎｜運転手付きハイヤー",
        mdesc="オルリー空港とパリ市内の送迎。お名前入りボードでお出迎え、フライト追跡、メルセデス・ベンツ。固定料金{airportFrom}〜。"),
    "LeBourget": dict(city="paris", full="パリ・ル・ブルジェ空港", short="ル・ブルジェ空港", code="LBG", km=11, mins="20〜35",
        role="ヨーロッパ最大のビジネス航空専用空港", serves="プライベートジェットのお客様、企業経営者、VIPのお客様",
        ensure="ビジネス航空に特化したサービスと、ご希望によるタラップ横でのお出迎え",
        terminals=1, tnames="ビジネス航空ターミナル", airlines=None, pax=None,
        private="<strong>プライベートジェットとビジネスジェット</strong>専用の空港で、パリのプライベート航空の中心です。",
        tip="ル・ブルジェ空港はパリ中心部へ最も目立たず、最も早く入れるルートです",
        vip="ダッソー、ユニバーサル・アビエーションを含むすべてのFBOと直接調整します",
        hero="ル・ブルジェ空港送迎", mtitle="パリ・ル・ブルジェ空港送迎｜プライベートジェット専用ハイヤー",
        mdesc="ル・ブルジェ空港とパリ市内の送迎。プライベートジェット専用の運転手：お出迎え、フライト追跡、メルセデス・ベンツ。{airportFrom}〜。"),
    "Heathrow": dict(city="london", full="ロンドン・ヒースロー空港", short="ヒースロー空港", code="LHR", km=24, mins="45〜75",
        role="ヨーロッパで最も利用者の多い空港で、イギリス最大の国際玄関口", serves="ビジネス客と快適さを重視する旅行者",
        ensure="ロンドンを熟知した運転手が交通状況を常に確認すること",
        terminals=4, tnames="第2・第3・第4・第5ターミナル", airlines="ブリティッシュ・エアウェイズ、日本航空、全日空、ヴァージン・アトランティック航空", pax="8,000万人",
        tip="ラッシュ時は時間に余裕を。運転手が交通状況をリアルタイムで確認します",
        vip="上級のお客様はVIPターミナル「ウィンザー・スイート」をご利用いただけます",
        hero="ヒースロー空港送迎", mtitle="ロンドン・ヒースロー空港送迎｜運転手付きハイヤー",
        mdesc="ヒースロー空港とロンドン市内の送迎。お名前入りボードでお出迎え、フライト追跡、待ち時間込み。料金はお問い合わせください。"),
    "Gatwick": dict(city="london", full="ロンドン・ガトウィック空港", short="ガトウィック空港", code="LGW", km=45, mins="60〜90",
        role="ロンドン第2の空港", serves="ヨーロッパ各地からの旅行者とビジネス客",
        ensure="上質な車で長距離も快適に移動していただくこと",
        terminals=2, tnames="北ターミナルと南ターミナル", airlines="イージージェット、ブリティッシュ・エアウェイズ、ノルウェー・エアシャトル、ヴァージン・アトランティック航空", pax="4,600万人",
        tip="ロンドン南部やサリー州へはガトウィック空港からが便利です",
        vip="両ターミナルでVIPサービスをご利用いただけます",
        hero="ガトウィック空港送迎", mtitle="ロンドン・ガトウィック空港送迎｜運転手付きハイヤー",
        mdesc="ガトウィック空港とロンドン市内の送迎。お名前入りボードでお出迎え、フライト追跡、待ち時間込み。料金はお問い合わせください。"),
    "LondonStansted": dict(city="london", full="ロンドン・スタンステッド空港", short="スタンステッド空港", code="STN", km=55, mins="60〜80",
        role="ロンドンの主要なLCC空港", serves="LCC利用後も快適に移動したい旅行者",
        ensure="混雑した電車やバスを避けた、静かな移動",
        terminals=1, tnames="メインターミナル", airlines="ライアンエアー、Jet2、イージージェット", pax="2,800万人",
        tip="ケンブリッジやイングランド東部へはスタンステッド空港からが便利です",
        vip="ご希望により優先お出迎えを手配できます",
        hero="スタンステッド空港送迎", mtitle="ロンドン・スタンステッド空港送迎｜運転手付きハイヤー",
        mdesc="スタンステッド空港とロンドン市内の送迎。お名前入りボードでお出迎え、フライト追跡、待ち時間込み。料金はお問い合わせください。"),
    "Luton": dict(city="london", full="ロンドン・ルートン空港", short="ルートン空港", code="LTN", km=50, mins="50〜70",
        role="成長を続けるロンドンのLCC空港", serves="旅行者とビジネス客",
        ensure="最適なルートを知る経験豊富な運転手による安心の移動",
        terminals=1, tnames="メインターミナル", airlines="イージージェット、ウィズエアー、ライアンエアー、TUIエアウェイズ", pax="1,800万人",
        tip="ロンドン北部やイングランド中部へはルートン空港からが便利です",
        vip="シグネチャー・フライト・サポートのビジネス航空サービス",
        hero="ルートン空港送迎", mtitle="ロンドン・ルートン空港送迎｜運転手付きハイヤー",
        mdesc="ルートン空港とロンドン市内の送迎。お名前入りボードでお出迎え、フライト追跡、待ち時間込み。料金はお問い合わせください。"),
    "LondonCity": dict(city="london", full="ロンドン・シティ空港", short="ロンドン・シティ空港", code="LCY", km=10, mins="15〜30",
        role="カナリー・ワーフに隣接する、ロンドンのビジネス空港", serves="企業経営者と金融街を訪れるお客様",
        ensure="シティとカナリー・ワーフへ最短でお送りすること",
        terminals=1, tnames="メインターミナル", airlines="ブリティッシュ・エアウェイズ、KLMオランダ航空、ルフトハンザドイツ航空、スイス インターナショナル エアラインズ", pax="500万人",
        tip="ヨーロッパの金融都市との日帰り出張に最適な空港です",
        vip="ジェット・センターのビジネス航空サービス",
        hero="ロンドン・シティ空港送迎", mtitle="ロンドン・シティ空港送迎｜運転手付きハイヤー",
        mdesc="ロンドン・シティ空港のハイヤー送迎：お名前入りボードでお出迎え、フライト追跡、シティとカナリー・ワーフへ最短で。"),
    "Fiumicino": dict(city="rome", full="ローマ・フィウミチーノ空港", short="フィウミチーノ空港", code="FCO", km=30, mins="35〜50",
        role="イタリアで最も利用者の多い空港で、ローマの玄関口", serves="世界中からの旅行者とビジネス客",
        ensure="どのターミナルでも確実にお出迎えし、地元の交通事情に精通していること",
        terminals=4, tnames="第1・第2・第3・第5ターミナル", airlines="ITAエアウェイズ、アメリカン航空、デルタ航空、エミレーツ航空", pax="4,000万人",
        tip="ラッシュ時は環状道路GRAを避け、運転手が最適な迂回ルートを選びます",
        vip="ご希望によりVIPターミナルとファストトラックを手配できます",
        hero="フィウミチーノ空港送迎", mtitle="ローマ・フィウミチーノ空港送迎｜運転手付きハイヤー",
        mdesc="フィウミチーノ空港とローマ市内の送迎。お名前入りボードでお出迎え、フライト追跡、メルセデス・ベンツ。固定料金{fiumicinoFrom}〜。"),
    "Ciampino": dict(city="rome", full="ローマ・チャンピーノ空港", short="チャンピーノ空港", code="CIA", km=15, mins="20〜35",
        role="ローマの便利な第2空港で、ビジネス航空の拠点", serves="LCCとプライベートジェットのお客様",
        ensure="ローマ中心部へより早く、よりスムーズにお送りすること",
        terminals=1, tnames="メインターミナル", airlines="ライアンエアー、ウィズエアー、プライベートジェット", pax="600万人",
        tip="ローマ歴史地区へはフィウミチーノ空港よりチャンピーノ空港からの方が早く着きます",
        vip="ビジネス航空ターミナルのサービス",
        hero="チャンピーノ空港送迎", mtitle="ローマ・チャンピーノ空港送迎｜運転手付きハイヤー",
        mdesc="チャンピーノ空港とローマ市内の送迎。お名前入りボードでお出迎え、フライト追跡、プライベートジェットにも対応。料金はお問い合わせください。"),
    "Malpensa": dict(city="milan", full="ミラノ・マルペンサ空港", short="マルペンサ空港", code="MXP", km=50, mins="50〜70",
        role="北イタリア最大の国際空港", serves="ファッション業界の方々とビジネス客",
        ensure="上質な車で長距離も快適に移動していただくこと",
        terminals=2, tnames="第1ターミナル、第2ターミナル", airlines="ITAエアウェイズ、エミレーツ航空、ルフトハンザドイツ航空、ブリティッシュ・エアウェイズ", pax="2,800万人",
        tip="ファッションウィーク中は移動時間が倍になることもあるため、余裕をもってご予定ください",
        vip="第1ターミナルでVIPサービスとプライベートターミナルをご利用いただけます",
        hero="マルペンサ空港送迎", mtitle="ミラノ・マルペンサ空港送迎｜運転手付きハイヤー",
        mdesc="マルペンサ空港とミラノ市内の送迎。お名前入りボードでお出迎え、フライト追跡、メルセデス・ベンツ。固定料金{malpensaFrom}〜。コモ湖へも。"),
    "Linate": dict(city="milan", full="ミラノ・リナーテ空港", short="リナーテ空港", code="LIN", km=7, mins="15〜25",
        role="ミラノ市街地に近い便利な空港", serves="ビジネス客と国内線のお客様",
        ensure="ミラノ中心部とファッション街へ最短でお送りすること",
        terminals=1, tnames="メインターミナル", airlines="ITAエアウェイズ、エールフランス、ブリティッシュ・エアウェイズ、ルフトハンザドイツ航空", pax="900万人",
        tip="モンテナポレオーネ通りのファッション地区「クアドリラテロ・デッラ・モーダ」へはリナーテ空港からが最速です",
        vip="メインターミナルにVIPラウンジがあります",
        hero="リナーテ空港送迎", mtitle="ミラノ・リナーテ空港送迎｜運転手付きハイヤー",
        mdesc="リナーテ空港とミラノ市内の送迎。お名前入りボードでお出迎え、フライト追跡、中心部まで約20分。料金はお問い合わせください。"),
    "Bergamo": dict(city="milan", full="ベルガモ・オーリオ・アル・セーリオ空港", short="ベルガモ空港", code="BGY", km=45, mins="45〜60",
        role="ミラノの主要なLCC空港", serves="LCC利用後も快適に移動したい旅行者",
        ensure="混雑した空港バスを避けた、快適な長距離送迎",
        terminals=1, tnames="メインターミナル", airlines="ライアンエアー、ウィズエアー、イージージェット", pax="1,500万人",
        tip="ベルガモの街自体も見どころです。歴史ある旧市街（チッタ・アルタ）への立ち寄りもご相談ください",
        vip="ご希望により優先サービスをご用意します",
        hero="ベルガモ空港送迎", mtitle="ベルガモ空港からミラノへの送迎｜運転手付きハイヤー",
        mdesc="ベルガモ・オーリオ・アル・セーリオ空港とミラノ、コモ湖の送迎。お名前入りボードでお出迎え、フライト追跡。料金はお問い合わせください。",
        no_home=True),
    "ElPrat": dict(city="barcelona", full="バルセロナ・エル・プラット空港", short="エル・プラット空港", code="BCN", km=15, mins="25〜40",
        role="スペインで2番目に利用者の多い空港で、地中海への玄関口", serves="世界中からの旅行者とビジネス客",
        ensure="正しいターミナルで確実にお出迎えし、フライトを常に追跡すること",
        terminals=2, tnames="第1ターミナル、第2ターミナル（A、B、C）", airlines="ブエリング航空、イベリア航空、ライアンエアー、ルフトハンザドイツ航空", pax="5,200万人",
        tip="国際線のほとんどはT1発着です。ご予約前にターミナルをご確認ください",
        vip="両ターミナルでVIPサービスをご利用いただけます",
        hero="エル・プラット空港送迎", mtitle="バルセロナ・エル・プラット空港送迎｜運転手付きハイヤー",
        mdesc="バルセロナ・エル・プラット空港のハイヤー送迎：T1・T2でお出迎え、フライト追跡、メルセデス・ベンツ。固定料金{barcelonaFrom}〜。"),
    "Sabadell": dict(city="barcelona", full="サバデル空港", short="サバデル空港", code="QSA", km=20, mins="30〜45",
        role="バルセロナの主要なプライベート航空空港", serves="プライベートジェットのお客様と企業経営者",
        ensure="ビジネス航空に特化したサービスと柔軟なスケジュール",
        terminals=1, tnames="一般航空ターミナル", airlines=None, pax=None,
        private="<strong>プライベートジェット、ビジネスジェット、訓練機</strong>が発着する、バルセロナのプライベート航空の中心です。",
        tip="サバデル空港はエル・プラット空港より静かで、プライバシーを守れる選択肢です",
        vip="プライベート航空の運航会社と直接調整します",
        hero="サバデル空港送迎", mtitle="サバデル空港からバルセロナへの送迎｜ハイヤー",
        mdesc="サバデル空港（QSA）のプライベートジェット専用ハイヤー：ご希望によりタラップ横でお出迎え、バルセロナへ。{barcelonaFrom}〜。"),
}

CITY_AIRPORTS = {
    "paris": ["CharlesDeGaulle", "Orly", "LeBourget"],
    "milan": ["Malpensa", "Linate", "Bergamo"],
    "rome": ["Fiumicino", "Ciampino"],
    "london": ["Heathrow", "Gatwick", "LondonStansted", "LondonCity", "Luton"],
    "barcelona": ["ElPrat", "Sabadell"],
}


def page(key):
    a = A[key]
    c = CITIES[a["city"]]
    full, short, city = a["full"], a["short"], c["nom"]
    home = "No Limit Chauffeur" if a.get("no_home") else "<home>No Limit Chauffeur</home>"
    if a["pax"]:
        nav2 = (f"{short}には<strong>{a['airlines']}</strong>などが就航し、"
                f"年間<strong>{a['pax']}</strong>が利用しています。")
    else:
        nav2 = a["private"]
    others = [o for o in CITY_AIRPORTS[a["city"]] if o != key]
    links = "\n".join(f"<airport{o}>{A[o]['full']}（{A[o]['code']}）</airport{o}>" for o in others)
    n = len(CITY_AIRPORTS[a["city"]])
    return {
        "metadata": {"title": a["mtitle"], "description": a["mdesc"], "breadcrumb": full},
        "Hero": {"title": a["hero"]},
        "Intro": {
            "title": f"{short}送迎：到着から{city}まで、スムーズに",
            "paragraph": (
                f"<strong>{full}（{a['code']}）</strong>に到着したその瞬間から、{city}への移動は心配のないものであるべきです。\n\n"
                "No Limit Chauffeurでは、細部まで心を込めて正確に手配いたします。経験豊富な運転手が快適さと時間厳守をお約束し、"
                "フライト追跡システムにより、遅延時もお迎えの時間を自動で調整します。\n\n"
                f"{short}は<strong>{city}中心部から{a['km']}km</strong>、専用車での移動は通常<strong>{a['mins']}分</strong>です。"
                "おひとりでも、ご家族でも、ご出張でも、<strong>安心のお出迎えサービス</strong>で、大切なことに集中していただけます。\n\n"
                f"{short}は<strong>{a['role']}</strong>で、主に<strong>{a['serves']}</strong>に利用されています。"
                f"運転手はすべてのターミナルと出入口を熟知しており、<strong>{a['ensure']}</strong>をお約束します。\n\n"
                f"{city}到着後は、<PrivateChauffeur>{city}のハイヤー（運転手付き専用車）</PrivateChauffeur>もご利用いただけます。"
            ),
        },
        "Navigation": {
            "title": f"{full}での移動もスムーズに",
            "paragraph": (
                f"<strong>{full}</strong>には<strong>{a['terminals']}つのターミナル</strong>があります：{a['tnames']}。\n\n"
                f"{nav2}\n\n"
                "運転手はすべてのターミナルで正確にお出迎えを調整します。フライト情報をお知らせいただければ、ご指定の場所で時間通りにお待ちしております。\n\n"
                f"<strong>現地のアドバイス：</strong>{a['tip']}。"
            ),
        },
        "Travel": {
            "title": "No Limit Chauffeurとともに、限りない旅を",
            "paragraph": (
                f"{home}がご提供するのは、単なる{short}の送迎ではありません。<strong>「{c['nick']}」{city}でのひとつの体験です。</strong>\n\n"
                f"本当の<strong>{c['adj']}</strong>らしいエレガンスは細部に宿ると私たちは考えます。お出迎え、移動、そしておもてなしのすべてに。\n\n"
                f"<strong>{c['event']}、商談、ご旅行など、{city}を訪れる目的が何であれ</strong>、"
                "<strong>すべての移動をお客様に合わせてお仕立てします</strong>。快適さ、プライバシー、時間厳守を兼ね備えて。\n\n"
                f"運転手は単なるドライバーではなく、<strong>訓練を受けた、英語に堪能なプロフェッショナル</strong>です。お客様のご要望に細やかに気を配り、{city}の{c['spirit']}をご案内します。\n\n"
                f"{c['landmark']}から地元の人しか知らない小道まで、{city}らしい洗練とゆとりある移動をお届けします。"
            ),
        },
        "Safety": {
            "title": f"{short}から、警護訓練を受けた運転手が安全をお守りします",
            "paragraph": (
                f"{full}での送迎中のお客様の安全は、私たちの最優先事項です。\n"
                f"運転手は<strong>要人警護のための運転訓練</strong>を修了し、防衛運転と予測運転の技術を身につけています。{city}のどんな状況でも冷静に対応します。\n\n"
                f"ストレス管理や緊急時の対応訓練も受けており、{c['adj']}の<strong>運転手</strong>は安全への意識とベテランならではの落ち着いた正確さを兼ね備えています。\n\n"
                f"このプロ意識が、穏やかでプライベートな、安心の移動を生み出します。{short}から{city}のどこへでも、安心してお任せください。"
            ),
        },
        "Complementary": {
            "title": "上質な追加サービス",
            "paragraph": (
                f"{short}の送迎に加え、No Limit Chauffeurは<strong>{c['adj']}でのご滞在をさらに特別なものにする上質なサービス</strong>をご用意しています。"
                f"特別な日の<WeddingChauffeur>{city}のウェディングハイヤー</WeddingChauffeur>や、"
                f"<HourlyChauffeur>{city}の時間制ハイヤー</HourlyChauffeur>など、すべてのサービスで当社ならではの快適さ、プライバシー、信頼性をお届けします。"
            ),
        },
        "MeetGreet": {
            "title": "ミート＆グリート（お出迎え）",
            "paragraph": (
                f"ミート＆グリートで、「{c['nick']}」での旅を最初からゆったりとお楽しみいただけます。"
                f"<strong>専属の運転手が{short}の到着ロビーで直接お出迎えし</strong>、お荷物をお持ちして車までご案内します。"
            ),
        },
        "FlightMonitoring": {
            "title": "フライト追跡",
            "paragraph": (
                f"フライト追跡システムにより、<strong>{short}の運転手は遅延や早着の情報を常に把握しています</strong>。"
                "お迎えの時間は自動で調整され、何があっても時間通りに送迎いたします。"
            ),
        },
        "Bodyguard": {
            "title": "ボディガード・身辺警護",
            "paragraph": (
                f"{full}からの移動で、さらなる安全やプライバシーをご希望の場合は、<strong>プロの身辺警護員の同行</strong>を手配できます。"
                "VIPおよび要人警護の訓練を受けた警護員が、目立たず確実にお客様をお守りします。"
            ),
        },
        "Vip": {"title": "VIPターミナルと\nラウンジ", "paragraph": a["vip"]},
        "Pricing": {
            "title": "明瞭でお客様に合わせた料金",
            "paragraph": (
                f"料金は<strong>{short}送迎のひとつひとつがオーダーメイドであること</strong>を反映しています。"
                "ご予算の目安となる参考料金をご案内していますが、<strong>すべてのサービスは唯一のもの</strong>であり、距離、時間、車種、場所、その他のご要望によって異なります。"
                "そのため、お見積もりはお客様のご要望に合わせて個別に作成いたします。\n\n"
                "私たちは<strong>明瞭で誠実なご案内</strong>をお約束します。隠れた費用は一切なく、お客様にふさわしい快適さ、プライバシー、おもてなしを備えた上質なサービスのみをご提供します。\n\n"
                f"{short}送迎のご相談は、<contact>お見積もりフォーム</contact>またはWhatsAppからお気軽にどうぞ。"
                "<strong>担当チームができるだけ早くご返信し</strong>、お客様に合わせたご提案をいたします。"
            ),
        },
        "PreBook": {
            "title": f"{short}送迎を事前予約するメリットは？",
            "paragraph": (
                f"{short}送迎を事前にご予約いただくと、<strong>旅の始まりからスムーズで確実</strong>です。"
                "タクシーの長い列に並ぶ必要も、その場で料金を比べる必要もありません。運転手が時間通りにお待ちし、お荷物をお持ちして目的地まで直接お送りします。"
                "固定料金で追加費用の心配もなく、乗車から降車まで安心です。\n\n"
                "事前予約なら<strong>高級車を優先的にお選びいただけ</strong>、柔軟な予約条件とサポートもご利用いただけます。\n\n"
                f"{short}を頻繁にご利用のお客様には、事前予約の特典と優先手配により、<strong>効率的で快適な移動の最善の方法</strong>となります。"
            ),
        },
        "Booking": {
            "title": f"{short}送迎のご予約方法",
            "paragraph": (
                f"No Limit Chauffeurでの{short}送迎のご予約はとても簡単です。<strong><contact>フォーム</contact>に移動の詳細をご記入ください</strong>"
                "（ルート、車種、お迎えの時間）。<strong>担当チームがすぐにご予約を確認いたします。\n\n</strong>"
                "お急ぎの場合は、<strong>WhatsAppで直接ご連絡</strong>いただくこともできます。"
            ),
        },
        "OtherAirports": {
            "title": f"{city}のその他の空港",
            "paragraph": (
                f"{city}には<strong>{n}つの空港</strong>があります。ご利用の便によっては、以下の空港からの送迎が必要になることがあります：\n"
                f"{links}\n\n"
                f"{city}のどの空港に到着されても、同じ上質な送迎サービスをご提供します。\n"
                f"{city}のすべての空港のサービスは<AirportTransfer>{city}の空港送迎</AirportTransfer>のページをご覧ください。"
            ),
        },
    }


if __name__ == "__main__":
    print(json.dumps({k: page(k) for k in A}, ensure_ascii=False, indent=2))
