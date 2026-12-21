"""Korean texts of the 15 airport pages (namespace Airports of messages/ko.json).

The pages share one Korean template; each airport has its own facts (distance, terminals,
airlines, tip…), taken from the English pages. Korean particles after a name are chosen
here with josa() (은/는, 을/를…), so the template never writes "을(를)". Used by build_ko.py.
Usage alone: python3 airports_ko.py > airports.json
"""
import json


def josa(word, pair):
    """Append the right particle of `pair` ("은/는", "을/를", "이/가", "와/과", "으로/로")."""
    with_final, without = pair.split("/")
    last = word.rstrip()[-1]
    code = ord(last) - 0xAC00
    if not 0 <= code <= 11171:
        return word + without
    final = code % 28
    if pair == "으로/로" and final == 8:  # ㄹ takes 로
        return word + "로"
    return word + (with_final if final else without)


CITIES = {
    # name, nickname, reason to visit, landmark, spirit (noun phrase), adjective (used as "{adj}의")
    "paris": dict(nom="파리", nick="빛의 도시", event="파리 패션위크 참석", landmark="에펠탑",
                  spirit="시대를 초월한 우아함", adj="파리"),
    "milan": dict(nom="밀라노", nick="패션의 수도", event="밀라노 패션위크 참석", landmark="밀라노 대성당(두오모)",
                  spirit="세련된 스타일", adj="밀라노"),
    "rome": dict(nom="로마", nick="영원의 도시", event="콜로세움 관람", landmark="콜로세움",
                 spirit="고전적인 품격", adj="로마"),
    "london": dict(nom="런던", nick="전통과 현대가 어우러진 도시", event="윔블던 테니스 대회 관람", landmark="버킹엄 궁전",
                   spirit="국제적인 감각", adj="런던"),
    "barcelona": dict(nom="바르셀로나", nick="가우디의 도시", event="모바일 월드 콩그레스(MWC) 참석", landmark="사그라다 파밀리아",
                      spirit="모더니즘의 활기", adj="바르셀로나"),
}

A = {
    "CharlesDeGaulle": dict(city="paris", full="파리 샤를 드 골 공항", short="샤를 드 골 공항", code="CDG", km=25, mins="45~60",
        role="유럽에서 두 번째로 붐비는 국제공항", serves="비즈니스 여행객과 럭셔리 여행객",
        ensure="모든 터미널의 정해진 장소에서 정확한 픽업",
        terminals=3, tnames="1터미널, 2터미널(A~G), 3터미널", airlines="에어프랑스, 대한항공, 델타항공, 에미레이트항공", pax="6,700만",
        tip="이른 아침(오전 7시 전) 출발하면 A1 고속도로의 혼잡을 피할 수 있습니다",
        vip="요청 시 프라이빗 VIP 터미널 이용 가능",
        hero="샤를 드 골 공항 픽업·샌딩", mtitle="파리 샤를 드 골 공항 픽업·샌딩 | 전용 기사",
        mdesc="샤를 드 골 공항과 파리 시내를 잇는 전용 기사 서비스. 이름 보드 픽업, 항공편 모니터링, 메르세데스 차량. 확정 요금 {airportFrom}부터."),
    "Orly": dict(city="paris", full="파리 오를리 공항", short="오를리 공항", code="ORY", km=14, mins="25~40",
        role="파리 시내에서 가장 가까운 대형 공항", serves="유럽 노선 여행객과 국내선 비즈니스 여행객",
        ensure="경로를 잘 아는 기사와 함께 파리 시내까지 더 빠른 이동",
        terminals=4, tnames="오를리 1, 오를리 2, 오를리 3, 오를리 4", airlines="트랜사비아, 부엘링, 이지젯, TAP 포르투갈항공", pax="3,300만",
        tip="센강 좌안으로 가실 때는 샤를 드 골보다 오를리가 더 빠릅니다",
        vip="오를리 1과 오를리 4에서 VIP 서비스 이용 가능",
        hero="오를리 공항 픽업·샌딩", mtitle="파리 오를리 공항 픽업·샌딩 | 전용 기사",
        mdesc="오를리 공항과 파리 시내를 잇는 전용 기사 서비스. 이름 보드 픽업, 항공편 모니터링, 메르세데스 차량. 확정 요금 {airportFrom}부터."),
    "LeBourget": dict(city="paris", full="파리 르 부르제 공항", short="르 부르제 공항", code="LBG", km=11, mins="20~35",
        role="유럽 최대의 비즈니스 항공 공항", serves="전용기 승객, 기업 임원, VIP 고객",
        ensure="비즈니스 항공 전용 서비스와 요청 시 기체 옆 픽업",
        terminals=1, tnames="비즈니스 항공 터미널", airlines=None, pax=None,
        private="<strong>전용기와 비즈니스 제트기</strong>가 이착륙하는 르 부르제는 파리 프라이빗 항공의 중심입니다.",
        tip="르 부르제는 파리 시내로 들어가는 가장 조용하고 빠른 길입니다",
        vip="다쏘, Universal Aviation을 포함한 모든 FBO와 직접 조율",
        hero="르 부르제 공항 픽업·샌딩", mtitle="파리 르 부르제 공항 픽업·샌딩 | 전용기 기사",
        mdesc="르 부르제 공항과 파리 시내를 잇는 전용기 승객 전담 기사: 픽업, 항공편 모니터링, 메르세데스 차량. {airportFrom}부터."),
    "Heathrow": dict(city="london", full="런던 히스로 공항", short="히스로 공항", code="LHR", km=24, mins="45~75",
        role="유럽에서 가장 붐비는 공항이자 영국의 대표 관문", serves="비즈니스 여행객과 럭셔리 여행객",
        ensure="런던을 잘 아는 숙련된 기사의 실시간 교통 확인",
        terminals=4, tnames="2터미널, 3터미널, 4터미널, 5터미널", airlines="영국항공, 버진애틀랜틱, 대한항공, 아메리칸항공", pax="8,000만",
        tip="출퇴근 시간에는 여유를 두십시오. 기사가 실시간으로 교통 상황을 확인합니다",
        vip="프리미엄 여행객을 위한 윈저 스위트 VIP 터미널 이용 가능",
        hero="히스로 공항 픽업·샌딩", mtitle="런던 히스로 공항 픽업·샌딩 | 전용 기사",
        mdesc="히스로 공항과 런던 시내를 잇는 전용 기사 서비스. 이름 보드 픽업, 항공편 모니터링, 대기 시간 포함. 요금은 문의해 주십시오."),
    "Gatwick": dict(city="london", full="런던 개트윅 공항", short="개트윅 공항", code="LGW", km=45, mins="60~90",
        role="런던에서 두 번째로 큰 공항", serves="유럽에서 오는 여행객과 비즈니스 여행객",
        ensure="프리미엄 차량으로 편안한 장거리 이동",
        terminals=2, tnames="북 터미널, 남 터미널", airlines="이지젯, 영국항공, 노르웨이항공, 버진애틀랜틱", pax="4,600만",
        tip="런던 남부와 서리 지역으로 가실 때는 개트윅이 더 편리합니다",
        vip="두 터미널 모두 VIP 서비스 이용 가능",
        hero="개트윅 공항 픽업·샌딩", mtitle="런던 개트윅 공항 픽업·샌딩 | 전용 기사",
        mdesc="개트윅 공항과 런던 시내를 잇는 전용 기사 서비스. 이름 보드 픽업, 항공편 모니터링, 대기 시간 포함. 요금은 문의해 주십시오."),
    "LondonStansted": dict(city="london", full="런던 스탠스테드 공항", short="스탠스테드 공항", code="STN", km=55, mins="60~80",
        role="런던의 대표적인 저비용 항공 공항", serves="저비용 항공 이용 후 편안한 이동을 원하는 여행객",
        ensure="붐비는 기차와 버스 대신 조용한 이동",
        terminals=1, tnames="메인 터미널", airlines="라이언에어, Jet2, 이지젯", pax="2,800만",
        tip="케임브리지와 잉글랜드 동부로 가실 때는 스탠스테드가 편리합니다",
        vip="요청 시 우선 픽업 가능",
        hero="스탠스테드 공항 픽업·샌딩", mtitle="런던 스탠스테드 공항 픽업·샌딩 | 전용 기사",
        mdesc="스탠스테드 공항과 런던 시내를 잇는 전용 기사 서비스. 이름 보드 픽업, 항공편 모니터링, 대기 시간 포함. 요금은 문의해 주십시오."),
    "Luton": dict(city="london", full="런던 루턴 공항", short="루턴 공항", code="LTN", km=50, mins="50~70",
        role="빠르게 성장하는 런던의 저비용 항공 공항", serves="여행객과 비즈니스 여행객",
        ensure="최적의 경로를 아는 숙련된 기사와 함께하는 안심 이동",
        terminals=1, tnames="메인 터미널", airlines="이지젯, 위즈에어, 라이언에어, TUI", pax="1,800만",
        tip="런던 북부와 잉글랜드 중부로 가실 때는 루턴이 편리합니다",
        vip="Signature Flight Support 비즈니스 항공 서비스",
        hero="루턴 공항 픽업·샌딩", mtitle="런던 루턴 공항 픽업·샌딩 | 전용 기사",
        mdesc="루턴 공항과 런던 시내를 잇는 전용 기사 서비스. 이름 보드 픽업, 항공편 모니터링, 대기 시간 포함. 요금은 문의해 주십시오."),
    "LondonCity": dict(city="london", full="런던 시티 공항", short="런던 시티 공항", code="LCY", km=10, mins="15~30",
        role="카나리 워프와 가까운 런던의 대표 비즈니스 공항", serves="기업 임원과 금융가 방문객",
        ensure="런던 금융가(시티)와 카나리 워프까지 가장 빠른 이동",
        terminals=1, tnames="메인 터미널", airlines="영국항공, KLM, 루프트한자, 스위스항공", pax="500만",
        tip="런던 시티 공항은 유럽 금융 중심지를 오가는 당일 출장에 이상적입니다",
        vip="Jet Centre 비즈니스 항공 서비스",
        hero="런던 시티 공항 픽업·샌딩", mtitle="런던 시티 공항 픽업·샌딩 | 전용 기사",
        mdesc="런던 시티 공항 전용 기사 서비스: 이름 보드 픽업, 항공편 모니터링, 금융가와 카나리 워프까지 빠른 이동."),
    "Fiumicino": dict(city="rome", full="로마 피우미치노 공항", short="피우미치노 공항", code="FCO", km=30, mins="35~50",
        role="이탈리아에서 가장 붐비는 공항이자 로마의 대표 관문", serves="전 세계에서 오는 여행객과 비즈니스 여행객",
        ensure="현지 교통을 잘 아는 기사와 함께 모든 터미널에서 정확한 픽업",
        terminals=4, tnames="1터미널, 2터미널, 3터미널, 5터미널", airlines="ITA 항공, 대한항공, 델타항공, 에미레이트항공", pax="4,000만",
        tip="출퇴근 시간에는 GRA 순환도로를 피합니다. 기사가 최적의 우회 경로를 알고 있습니다",
        vip="요청 시 VIP 터미널과 패스트트랙 이용 가능",
        hero="피우미치노 공항 픽업·샌딩", mtitle="로마 피우미치노 공항 픽업·샌딩 | 전용 기사",
        mdesc="피우미치노 공항과 로마 시내를 잇는 전용 기사 서비스. 이름 보드 픽업, 항공편 모니터링, 메르세데스 차량. 확정 요금 {fiumicinoFrom}부터."),
    "Ciampino": dict(city="rome", full="로마 참피노 공항", short="참피노 공항", code="CIA", km=15, mins="20~35",
        role="로마의 편리한 제2공항이자 비즈니스 항공의 중심", serves="저비용 항공과 전용기 승객",
        ensure="로마 시내까지 더 빠르고 직접적인 이동",
        terminals=1, tnames="메인 터미널", airlines="라이언에어, 위즈에어, 전용기", pax="600만",
        tip="로마 역사 지구로 가실 때는 피우미치노보다 참피노가 더 빠릅니다",
        vip="비즈니스 항공 터미널 서비스",
        hero="참피노 공항 픽업·샌딩", mtitle="로마 참피노 공항 픽업·샌딩 | 전용 기사",
        mdesc="참피노 공항과 로마 시내를 잇는 전용 기사 서비스. 이름 보드 픽업, 항공편 모니터링, 전용기 승객도 이용 가능. 요금은 문의해 주십시오."),
    "Malpensa": dict(city="milan", full="밀라노 말펜사 공항", short="말펜사 공항", code="MXP", km=50, mins="50~70",
        role="이탈리아 북부 최대의 국제공항", serves="패션업계 전문가와 비즈니스 여행객",
        ensure="프리미엄 차량으로 편안한 장거리 이동",
        terminals=2, tnames="1터미널, 2터미널", airlines="ITA 항공, 대한항공, 에미레이트항공, 루프트한자", pax="2,800만",
        tip="패션위크 기간에는 이동 시간이 두 배가 될 수 있으니 여유를 두십시오",
        vip="1터미널에서 VIP 서비스와 프라이빗 터미널 이용 가능",
        hero="말펜사 공항 픽업·샌딩", mtitle="밀라노 말펜사 공항 픽업·샌딩 | 전용 기사",
        mdesc="말펜사 공항과 밀라노 시내를 잇는 전용 기사 서비스. 이름 보드 픽업, 항공편 모니터링, 메르세데스 차량. 확정 요금 {malpensaFrom}부터. 코모 호수 이동도 가능."),
    "Linate": dict(city="milan", full="밀라노 리나테 공항", short="리나테 공항", code="LIN", km=7, mins="15~25",
        role="밀라노의 편리한 도심 공항", serves="비즈니스 여행객과 국내선 승객",
        ensure="밀라노 시내와 패션 지구까지 가장 빠른 이동",
        terminals=1, tnames="메인 터미널", airlines="ITA 항공, 에어프랑스, 영국항공, 루프트한자", pax="900만",
        tip="몬테나폴레오네 거리 주변 패션 쿼드릴라테로까지는 리나테에서 가장 빠릅니다",
        vip="메인 터미널에 VIP 라운지 운영",
        hero="리나테 공항 픽업·샌딩", mtitle="밀라노 리나테 공항 픽업·샌딩 | 전용 기사",
        mdesc="리나테 공항과 밀라노 시내를 잇는 전용 기사 서비스. 이름 보드 픽업, 항공편 모니터링, 시내까지 20분. 요금은 문의해 주십시오."),
    "Bergamo": dict(city="milan", full="베르가모 오리오 알 세리오 공항", short="베르가모 공항", code="BGY", km=45, mins="45~60",
        role="밀라노의 대표적인 저비용 항공 공항", serves="저비용 항공 이용 후 편안한 이동을 원하는 여행객",
        ensure="붐비는 공항버스 대신 편안한 장거리 이동",
        terminals=1, tnames="메인 터미널", airlines="라이언에어, 위즈에어, 이지젯", pax="1,500만",
        tip="베르가모 자체도 둘러볼 만합니다. 역사 깊은 윗마을(치타 알타)에 들르실 수 있습니다",
        vip="요청 시 우선 서비스 가능",
        hero="베르가모 공항 픽업·샌딩", mtitle="베르가모 공항–밀라노 픽업·샌딩 | 전용 기사",
        mdesc="베르가모 오리오 알 세리오 공항과 밀라노 또는 코모 호수를 잇는 전용 기사 서비스. 이름 보드 픽업, 항공편 모니터링. 요금은 문의해 주십시오.",
        no_home=True),
    "ElPrat": dict(city="barcelona", full="바르셀로나 엘 프라트 공항", short="엘 프라트 공항", code="BCN", km=15, mins="25~40",
        role="스페인에서 두 번째로 붐비는 공항이자 지중해의 관문", serves="전 세계에서 오는 여행객과 비즈니스 여행객",
        ensure="실시간 항공편 모니터링과 정확한 터미널에서의 픽업",
        terminals=2, tnames="1터미널, 2터미널(A, B, C)", airlines="부엘링, 이베리아항공, 라이언에어, 대한항공", pax="5,200만",
        tip="국제선 대부분은 T1을 이용합니다. 예약 전에 터미널을 확인해 주십시오",
        vip="두 터미널 모두 VIP 서비스 이용 가능",
        hero="엘 프라트 공항 픽업·샌딩", mtitle="바르셀로나 엘 프라트 공항 픽업·샌딩 | 전용 기사",
        mdesc="바르셀로나 엘 프라트 공항 전용 기사 서비스: T1, T2 픽업, 항공편 모니터링, 메르세데스 차량. 확정 요금 {barcelonaFrom}부터."),
    "Sabadell": dict(city="barcelona", full="사바델 공항", short="사바델 공항", code="QSA", km=20, mins="30~45",
        role="바르셀로나의 대표적인 프라이빗 항공 공항", serves="전용기 승객과 기업 임원",
        ensure="비즈니스 항공 전용 서비스와 유연한 일정",
        terminals=1, tnames="일반 항공 터미널", airlines=None, pax=None,
        private="<strong>전용기, 비즈니스 제트기, 비행 학교 항공기</strong>가 이착륙하는 사바델은 바르셀로나 프라이빗 항공의 중심입니다.",
        tip="사바델은 엘 프라트보다 조용하고 프라이빗한 선택입니다",
        vip="프라이빗 항공 운영사와 직접 조율",
        hero="사바델 공항 픽업·샌딩", mtitle="사바델 공항–바르셀로나 픽업·샌딩 | 전용 기사",
        mdesc="사바델 공항(QSA) 전용기 승객 전담 기사: 요청 시 기체 옆 픽업, 바르셀로나까지 이동. {barcelonaFrom}부터."),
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
        nav2 = (f"{josa(short, '은/는')} <strong>{a['airlines']}</strong> 등 주요 항공사가 운항하며, "
                f"매년 <strong>{a['pax']} 명의 승객</strong>이 이용합니다.")
    else:
        nav2 = a["private"]
    others = [o for o in CITY_AIRPORTS[a["city"]] if o != key]
    links = "\n".join(f"<airport{o}>{A[o]['full']}({A[o]['code']})</airport{o}>" for o in others)
    n = len(CITY_AIRPORTS[a["city"]])
    return {
        "metadata": {"title": a["mtitle"], "description": a["mdesc"], "breadcrumb": full},
        "Hero": {"title": a["hero"]},
        "Intro": {
            "title": f"착륙부터 {city}까지, 매끄러운 {short} 픽업",
            "paragraph": (
                f"<strong>{full}({a['code']})</strong>에 도착하는 순간부터 {city}까지의 여정은 편안해야 합니다.\n\n"
                "No Limit Chauffeur는 모든 디테일을 세심하고 정확하게 준비합니다. 전문 기사가 편안함과 정확한 시간을 책임지고, "
                "실시간 항공편 모니터링 시스템이 지연 시 픽업 시간을 자동으로 조정합니다.\n\n"
                f"{josa(short, '은/는')} <strong>{city} 시내에서 {a['km']}km</strong> 떨어져 있으며, 전용 차량으로 보통 <strong>{a['mins']}분</strong>이 걸립니다. "
                "혼자든, 가족과 함께든, 출장이든 <strong>스트레스 없는 공항 픽업</strong>으로 정말 중요한 일에 집중하실 수 있습니다.\n\n"
                f"{josa(short, '은/는')} <strong>{josa(a['role'], '으로/로')}</strong>, 주로 <strong>{a['serves']}</strong>{josa(a['serves'], '이/가')[len(a['serves']):]} 이용합니다. "
                f"저희 기사는 모든 터미널과 출입구를 잘 알고 있어 <strong>{a['ensure']}</strong>{josa(a['ensure'], '을/를')[len(a['ensure']):]} 보장합니다.\n\n"
                f"{city}에 도착하신 후에는 <PrivateChauffeur>{city} 전용 기사 서비스</PrivateChauffeur>로 품격 있는 여행을 이어 가십시오"
            ),
        },
        "Navigation": {
            "title": f"{full}, 편안하게 오가기",
            "paragraph": (
                f"<strong>{full}</strong>에는 <strong>{a['terminals']}개의 터미널</strong>이 있습니다: {a['tnames']}.\n\n"
                f"{nav2}\n\n"
                "저희 기사는 모든 터미널에서 정확하게 픽업을 조율합니다. 항공편 정보를 알려 주시면 필요한 곳에서 정확히 기다리겠습니다.\n\n"
                f"<strong>현지 팁:</strong> {a['tip']}"
            ),
        },
        "Travel": {
            "title": "No Limit Chauffeur와 함께하는 한계 없는 여행",
            "paragraph": (
                f"{home}는 단순한 {short} 픽업을 넘어 <strong>{c['nick']}, {city}에서의 경험을 만듭니다.</strong>\n\n"
                f"진정한 <strong>{c['adj']}</strong>의 우아함은 디테일에 있다고 믿습니다: 고객님을 맞이하고, 모시고, 배려하는 방식에 있습니다.\n\n"
                f"<strong>{c['event']}</strong>, 비즈니스 미팅, 휴가 등 어떤 이유로 {city}에 오시든, <strong>모든 이동은 맞춤형 경험이 되어</strong> "
                "편안함, 프라이버시, 정확한 시간이 어우러집니다.\n\n"
                f"저희 기사는 단순한 운전자가 아니라 <strong>영어에 능통한 숙련된 전문가</strong>로, 고객님의 필요에 귀 기울이며 {city}의 {c['spirit']}까지 전해 드립니다.\n\n"
                f"{c['landmark']}에서 현지인만 아는 골목까지, {city}의 세련됨과 여유를 그대로 느끼실 수 있도록 모시겠습니다."
            ),
        },
        "Safety": {
            "title": f"{short}에서의 안전, 보안 교육을 받은 기사가 지킵니다",
            "paragraph": (
                f"{josa(full, '을/를')} 오가시는 동안 고객님의 안전이 저희의 최우선입니다.\n"
                f"저희 기사는 <strong>VIP 경호 운전 전문 교육</strong>을 이수하여, 방어 운전과 예측 운전 기술로 {city}의 어떤 상황에서도 완벽하게 대응합니다.\n\n"
                f"스트레스 관리와 돌발 상황 대응 훈련을 받은 {c['adj']}의 <strong>기사</strong>는 보안 의식과 숙련된 전문가의 침착함을 겸비하고 있습니다.\n\n"
                f"이러한 전문성으로 {short}에서 {city} 어디로든 매끄럽고 조용하며 안심할 수 있는 이동을 약속드립니다."
            ),
        },
        "Complementary": {
            "title": "프리미엄 부가 서비스",
            "paragraph": (
                f"{short} 픽업 서비스 외에도 No Limit Chauffeur는 <strong>{c['adj']} 여행을 더욱 특별하게 만드는 프리미엄 옵션</strong>을 제공합니다. "
                f"특별한 날을 위한 <WeddingChauffeur>{city} 웨딩카 서비스</WeddingChauffeur>든 "
                f"<HourlyChauffeur>{city} 시간제 기사 서비스</HourlyChauffeur>든, 모든 서비스는 저희 브랜드의 편안함, 신중함, 신뢰를 그대로 담고 있습니다."
            ),
        },
        "MeetGreet": {
            "title": "미트 앤 그리트 서비스",
            "paragraph": (
                f"미트 앤 그리트 서비스로 {c['nick']}에서의 여행을 편안하게 시작하십시오. "
                f"<strong>전용 기사가 {short} 도착 홀에서 직접 맞이하며</strong> 수하물을 도와드리고 차량까지 안내합니다."
            ),
        },
        "FlightMonitoring": {
            "title": "항공편 모니터링",
            "paragraph": (
                f"항공편 모니터링 시스템으로 <strong>{short}의 기사가 지연이나 조기 도착을 항상 파악합니다</strong>. "
                "픽업 시간이 자동으로 조정되어, 어떤 상황에서도 공항 픽업이 정확히 이루어집니다."
            ),
        },
        "Bodyguard": {
            "title": "보디가드와 근접 경호",
            "paragraph": (
                f"{full}에서 이동하실 때 더 높은 보안이나 프라이버시를 원하시면, <strong>전문 근접 경호원이 동행</strong>하도록 이동이나 프라이빗 행사에 배치해 드립니다. "
                "VIP 및 요인 경호 훈련을 받은 경호원이 완벽한 신중함과 전문성으로 고객님의 안전을 지킵니다."
            ),
        },
        "Vip": {"title": "VIP 터미널과 \n라운지 이용", "paragraph": a["vip"]},
        "Pricing": {
            "title": "투명한 맞춤 요금",
            "paragraph": (
                f"저희 요금은 <strong>모든 {short} 이동이 맞춤이라는 점을 반영합니다</strong>. "
                "예산 계획을 위한 기준 요금을 안내해 드리지만, <strong>모든 서비스는 고유하며</strong> 거리, 시간, 차량 등급, 지역, 추가 요청에 따라 달라집니다. "
                "따라서 모든 견적은 고객님의 필요에 맞춰 작성됩니다.\n\n"
                "<strong>명확하고 투명한 소통</strong>을 약속합니다. 숨겨진 비용은 없으며, 고객님이 누리셔야 할 편안함, 프라이버시, 배려에 맞춘 프리미엄 서비스만 있습니다.\n\n"
                f"{short} 픽업에 관한 어떤 요청이든 <contact>견적 양식</contact>이나 WhatsApp으로 연락해 주십시오. "
                "<strong>저희 팀이 신속하게</strong> 맞춤 제안으로 답변해 드립니다."
            ),
        },
        "PreBook": {
            "title": f"{short} 픽업을 미리 예약해야 하는 이유",
            "paragraph": (
                f"{short} 픽업을 미리 예약하시면 <strong>여정이 처음부터 매끄럽고 믿을 수 있게 시작됩니다</strong>. "
                "택시 줄을 서거나 급하게 요금을 비교할 필요 없이, 전문 기사가 정시에 기다리며 수하물을 도와드리고 목적지까지 바로 모십니다. "
                "확정 요금으로 예상치 못한 비용 없이, 탑승부터 하차까지 안심하실 수 있습니다.\n\n"
                "미리 예약하시면 <strong>럭셔리 차량을 우선 선택</strong>하실 수 있고, 유연한 예약 조건과 고객 지원을 누리실 수 있습니다.\n\n"
                f"{josa(short, '을/를')} 자주 이용하는 여행객에게는 사전 예약 혜택과 우선 배차로 <strong>효율적이고 편안한 이동을 위한 최선의 방법</strong>이 됩니다."
            ),
        },
        "Booking": {
            "title": f"{short} 픽업 예약 방법",
            "paragraph": (
                f"No Limit Chauffeur의 {short} 픽업 예약은 간단합니다. <strong><contact>양식</contact>에 여정 정보를 입력해 주시면</strong>"
                "(경로, 차량, 픽업 시간), <strong>저희 팀이 신속하게 예약을 확정해 드립니다.\n\n</strong>"
                "급한 요청은 <strong>WhatsApp으로 바로 연락해 주십시오</strong>."
            ),
        },
        "OtherAirports": {
            "title": f"{city}의 다른 공항",
            "paragraph": (
                f"{city}에는 <strong>{n}개의 공항</strong>이 있습니다. 항공편에 따라 다음 공항에서 픽업이 필요하실 수 있습니다:\n"
                f"{links}\n\n"
                f"{city}의 어느 공항에 도착하시든 같은 프리미엄 픽업 서비스를 제공합니다.\n"
                f"{city}의 모든 공항 서비스는 <AirportTransfer>{city} 공항 픽업</AirportTransfer> 페이지에서 확인하십시오."
            ),
        },
    }


if __name__ == "__main__":
    print(json.dumps({k: page(k) for k in A}, ensure_ascii=False, indent=2))
