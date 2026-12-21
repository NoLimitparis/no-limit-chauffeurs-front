"""Chinese texts of the 15 airport pages (namespace Airports of messages/zh.json).

The pages share one Chinese template; each airport has its own facts (distance, terminals,
airlines, tip…), taken from the English pages. Used by build_zh.py.
Usage alone: python3 airports_zh.py > airports.json
"""
import json

CITIES = {
    # name, nickname, reason to visit (after "为了"), landmark, spirit (after the city name), adjective
    "paris": dict(nom="巴黎", nick="光之城", event="巴黎时装周", landmark="埃菲尔铁塔",
                  spirit="的永恒优雅", adj="巴黎"),
    "milan": dict(nom="米兰", nick="时尚之都", event="米兰时装周", landmark="米兰大教堂",
                  spirit="的精致风格", adj="米兰"),
    "rome": dict(nom="罗马", nick="永恒之城", event="参观罗马斗兽场", landmark="罗马斗兽场",
                 spirit="的古典气韵", adj="罗马"),
    "london": dict(nom="伦敦", nick="传统与现代交融之城", event="温布尔登网球锦标赛", landmark="白金汉宫",
                   spirit="的国际化格调", adj="伦敦"),
    "barcelona": dict(nom="巴塞罗那", nick="高迪之城", event="世界移动通信大会（MWC）", landmark="圣家堂",
                      spirit="的现代主义活力", adj="巴塞罗那"),
}

A = {
    "CharlesDeGaulle": dict(city="paris", full="巴黎戴高乐机场", short="戴高乐机场", code="CDG", km=25, mins="45–60",
        role="欧洲第二繁忙的国际机场", serves="商务旅客和注重舒适的游客",
        ensure="在任何航站楼、事先约定的地点准确接机",
        terminals=3, tnames="1号航站楼、2号航站楼（A–G）、3号航站楼", airlines="法国航空、达美航空、阿联酋航空、卡塔尔航空", pax="6700 万",
        tip="早班机（7:00 前）出发可避开 A1 高速的拥堵",
        vip="可应要求安排私人 VIP 航站楼",
        hero="戴高乐机场接送", mtitle="巴黎戴高乐机场接送 · 专职司机接送机",
        mdesc="戴高乐机场往返巴黎市区，私人司机举牌接机，航班动态监控，奔驰座驾。固定价格，{airportFrom}起。"),
    "Orly": dict(city="paris", full="巴黎奥利机场", short="奥利机场", code="ORY", km=14, mins="25–40",
        role="离巴黎市中心最近的大型机场", serves="欧洲旅客和国内航线商务旅客",
        ensure="凭借司机对路线的熟悉，更快抵达巴黎市中心",
        terminals=4, tnames="奥利 1、奥利 2、奥利 3、奥利 4", airlines="Transavia、伏林航空、易捷航空、葡萄牙航空", pax="3300 万",
        tip="从奥利机场前往塞纳河左岸比戴高乐机场更快",
        vip="奥利 1 和奥利 4 提供 VIP 服务",
        hero="奥利机场接送", mtitle="巴黎奥利机场接送 · 专职司机接送机",
        mdesc="奥利机场往返巴黎市区，私人司机举牌接机，航班动态监控，奔驰座驾。固定价格，{airportFrom}起。"),
    "LeBourget": dict(city="paris", full="巴黎勒布尔歇机场", short="勒布尔歇机场", code="LBG", km=11, mins="20–35",
        role="欧洲最大的公务航空机场", serves="私人飞机乘客、企业高管和 VIP 客户",
        ensure="专属的公务航空服务，可应要求在舷梯旁接机",
        terminals=1, tnames="公务航空航站楼", airlines=None, pax=None,
        private="这里起降<strong>私人飞机和公务机</strong>，勒布尔歇是巴黎私人航空的中心。",
        tip="勒布尔歇是进入巴黎市中心最低调、最快捷的方式",
        vip="与所有 FBO 直接协调，包括达索和 Universal Aviation",
        hero="勒布尔歇机场接送", mtitle="巴黎勒布尔歇机场接送 · 私人飞机专车",
        mdesc="勒布尔歇机场往返巴黎市区，私人飞机专属司机：接机、航班监控、奔驰座驾。{airportFrom}起。"),
    "Heathrow": dict(city="london", full="伦敦希思罗机场", short="希思罗机场", code="LHR", km=24, mins="45–75",
        role="欧洲最繁忙的机场，也是英国最主要的国际门户", serves="商务旅客和注重舒适的游客",
        ensure="经验丰富的伦敦司机实时关注路况",
        terminals=4, tnames="2号、3号、4号、5号航站楼", airlines="英国航空、维珍航空、美国航空、阿联酋航空", pax="8000 万",
        tip="高峰时段请预留更多时间，我们的司机会实时关注路况",
        vip="高端旅客可使用 Windsor Suite VIP 航站楼",
        hero="希思罗机场接送", mtitle="伦敦希思罗机场接送 · 专职司机接送机",
        mdesc="希思罗机场往返伦敦市区，私人司机举牌接机，航班动态监控，含等候时间。价格请咨询。"),
    "Gatwick": dict(city="london", full="伦敦盖特威克机场", short="盖特威克机场", code="LGW", km=45, mins="60–90",
        role="伦敦第二大机场", serves="来自欧洲的游客和商务旅客",
        ensure="乘坐高端车辆舒适地长途出行",
        terminals=2, tnames="北航站楼和南航站楼", airlines="易捷航空、英国航空、挪威航空、维珍航空", pax="4600 万",
        tip="从盖特威克前往伦敦南部和萨里郡更方便",
        vip="两座航站楼均提供 VIP 服务",
        hero="盖特威克机场接送", mtitle="伦敦盖特威克机场接送 · 专职司机接送机",
        mdesc="盖特威克机场往返伦敦市区，私人司机举牌接机，航班动态监控，含等候时间。价格请咨询。"),
    "LondonStansted": dict(city="london", full="伦敦斯坦斯特德机场", short="斯坦斯特德机场", code="STN", km=55, mins="60–80",
        role="伦敦主要的廉价航空机场", serves="乘坐廉价航班后希望舒适接送的旅客",
        ensure="安静的旅程，告别拥挤的火车和大巴",
        terminals=1, tnames="主航站楼", airlines="瑞安航空、Jet2、易捷航空", pax="2800 万",
        tip="从斯坦斯特德前往剑桥和英格兰东部很方便",
        vip="可应要求安排优先接机",
        hero="斯坦斯特德机场接送", mtitle="伦敦斯坦斯特德机场接送 · 专职司机接送机",
        mdesc="斯坦斯特德机场往返伦敦市区，私人司机举牌接机，航班动态监控，含等候时间。价格请咨询。"),
    "Luton": dict(city="london", full="伦敦卢顿机场", short="卢顿机场", code="LTN", km=50, mins="50–70",
        role="伦敦快速发展的廉价航空机场", serves="游客和商务旅客",
        ensure="经验丰富、熟悉最佳路线的司机带来安心旅程",
        terminals=1, tnames="主航站楼", airlines="易捷航空、威兹航空、瑞安航空、途易航空", pax="1800 万",
        tip="从卢顿前往伦敦北部和英格兰中部很方便",
        vip="Signature Flight Support 公务航空服务",
        hero="卢顿机场接送", mtitle="伦敦卢顿机场接送 · 专职司机接送机",
        mdesc="卢顿机场往返伦敦市区，私人司机举牌接机，航班动态监控，含等候时间。价格请咨询。"),
    "LondonCity": dict(city="london", full="伦敦城市机场", short="伦敦城市机场", code="LCY", km=10, mins="15–30",
        role="伦敦最主要的商务机场，毗邻金丝雀码头", serves="企业高管和金融区访客",
        ensure="最快抵达伦敦金融城和金丝雀码头",
        terminals=1, tnames="主航站楼", airlines="英国航空、荷兰皇家航空、汉莎航空、瑞士国际航空", pax="500 万",
        tip="伦敦城市机场非常适合往返欧洲各大金融中心的当日商务行程",
        vip="Jet Centre 公务航空服务",
        hero="伦敦城市机场接送", mtitle="伦敦城市机场接送 · 专职司机接送机",
        mdesc="伦敦城市机场私人司机接送：举牌接机、航班动态监控，快速前往金融城和金丝雀码头。"),
    "Fiumicino": dict(city="rome", full="罗马菲乌米奇诺机场", short="菲乌米奇诺机场", code="FCO", km=30, mins="35–50",
        role="意大利最繁忙的机场，也是罗马的主要门户", serves="来自世界各地的游客和商务旅客",
        ensure="在任何航站楼准确接机，熟悉当地路况",
        terminals=4, tnames="1号、2号、3号、5号航站楼", airlines="意大利航空、美国航空、达美航空、阿联酋航空", pax="4000 万",
        tip="高峰时段我们会避开 GRA 环城公路，司机熟悉最佳替代路线",
        vip="可应要求安排 VIP 航站楼和快速通道",
        hero="菲乌米奇诺机场接送", mtitle="罗马菲乌米奇诺机场接送 · 专职司机接送机",
        mdesc="菲乌米奇诺机场往返罗马市区，私人司机举牌接机，航班动态监控，奔驰座驾。固定价格，{fiumicinoFrom}起。"),
    "Ciampino": dict(city="rome", full="罗马钱皮诺机场", short="钱皮诺机场", code="CIA", km=15, mins="20–35",
        role="罗马便捷的第二机场，也是公务航空中心", serves="廉价航空和私人飞机乘客",
        ensure="更快、更直接地前往罗马市中心",
        terminals=1, tnames="主航站楼", airlines="瑞安航空、威兹航空及私人飞机", pax="600 万",
        tip="从钱皮诺前往罗马历史中心比从菲乌米奇诺更快",
        vip="公务航空航站楼服务",
        hero="钱皮诺机场接送", mtitle="罗马钱皮诺机场接送 · 专职司机接送机",
        mdesc="钱皮诺机场往返罗马市区，私人司机举牌接机，航班动态监控，私人飞机同样适用。价格请咨询。"),
    "Malpensa": dict(city="milan", full="米兰马尔彭萨机场", short="马尔彭萨机场", code="MXP", km=50, mins="50–70",
        role="意大利北部最大的国际机场", serves="时尚界专业人士和商务旅客",
        ensure="乘坐高端车辆舒适地长途出行",
        terminals=2, tnames="1号航站楼、2号航站楼", airlines="意大利航空、阿联酋航空、汉莎航空、英国航空", pax="2800 万",
        tip="时装周期间请预留更多时间，路程可能延长一倍",
        vip="1号航站楼提供 VIP 服务和私人航站楼",
        hero="马尔彭萨机场接送", mtitle="米兰马尔彭萨机场接送 · 专职司机接送机",
        mdesc="马尔彭萨机场往返米兰市区，私人司机举牌接机，航班动态监控，奔驰座驾。固定价格，{malpensaFrom}起。也可前往科莫湖。"),
    "Linate": dict(city="milan", full="米兰利纳特机场", short="利纳特机场", code="LIN", km=7, mins="15–25",
        role="米兰便捷的城市机场", serves="商务旅客和国内航线乘客",
        ensure="最快抵达米兰市中心和时尚区",
        terminals=1, tnames="主航站楼", airlines="意大利航空、法国航空、英国航空、汉莎航空", pax="900 万",
        tip="从利纳特前往蒙特拿破仑大街一带的时尚四边形区最快",
        vip="主航站楼设有 VIP 休息室",
        hero="利纳特机场接送", mtitle="米兰利纳特机场接送 · 专职司机接送机",
        mdesc="利纳特机场往返米兰市区，私人司机举牌接机，航班动态监控，20 分钟抵达市中心。价格请咨询。"),
    "Bergamo": dict(city="milan", full="贝加莫奥里奥阿尔塞里奥机场", short="贝加莫机场", code="BGY", km=45, mins="45–60",
        role="米兰主要的廉价航空机场", serves="乘坐廉价航班后希望舒适接送的旅客",
        ensure="舒适的长途接送，告别拥挤的机场大巴",
        terminals=1, tnames="主航站楼", airlines="瑞安航空、威兹航空、易捷航空", pax="1500 万",
        tip="贝加莫本身也值得一游，可以要求在历史悠久的上城停留",
        vip="可应要求提供优先服务",
        hero="贝加莫机场接送", mtitle="贝加莫机场至米兰接送 · 专职司机接送机",
        mdesc="贝加莫奥里奥阿尔塞里奥机场往返米兰或科莫湖，私人司机举牌接机，航班动态监控。价格请咨询。",
        no_home=True),
    "ElPrat": dict(city="barcelona", full="巴塞罗那埃尔普拉特机场", short="埃尔普拉特机场", code="BCN", km=15, mins="25–40",
        role="西班牙第二繁忙的机场，也是通往地中海的门户", serves="来自世界各地的游客和商务旅客",
        ensure="在正确的航站楼准确接机，实时监控航班",
        terminals=2, tnames="1号航站楼、2号航站楼（A、B、C）", airlines="伏林航空、西班牙国家航空、瑞安航空、汉莎航空", pax="5200 万",
        tip="大多数国际航班在 T1 起降，预订前请确认航站楼",
        vip="两座航站楼均提供 VIP 服务",
        hero="埃尔普拉特机场接送", mtitle="巴塞罗那埃尔普拉特机场接送 · 专职司机接送机",
        mdesc="巴塞罗那埃尔普拉特机场私人司机接送：T1、T2 接机，航班动态监控，奔驰座驾。固定价格，{barcelonaFrom}起。"),
    "Sabadell": dict(city="barcelona", full="萨瓦德尔机场", short="萨瓦德尔机场", code="QSA", km=20, mins="30–45",
        role="巴塞罗那主要的私人航空机场", serves="私人飞机乘客和企业高管",
        ensure="专属的公务航空服务和灵活的时间安排",
        terminals=1, tnames="通用航空航站楼", airlines=None, pax=None,
        private="这里起降<strong>私人飞机、公务机和航校飞机</strong>，萨瓦德尔是巴塞罗那私人航空的中心。",
        tip="萨瓦德尔是比埃尔普拉特更安静、更私密的选择",
        vip="与私人航空运营商直接协调",
        hero="萨瓦德尔机场接送", mtitle="萨瓦德尔机场至巴塞罗那接送 · 专职司机",
        mdesc="萨瓦德尔机场（QSA）私人飞机专属司机：可应要求在舷梯旁接机，送往巴塞罗那。{barcelonaFrom}起。"),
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
        nav2 = (f"在{short}运营的主要航空公司包括<strong>{a['airlines']}</strong>，"
                f"每年接待<strong>{a['pax']}人次旅客</strong>。")
    else:
        nav2 = a["private"]
    others = [o for o in CITY_AIRPORTS[a["city"]] if o != key]
    links = "\n".join(f"<airport{o}>{A[o]['full']}（{A[o]['code']}）</airport{o}>" for o in others)
    n = len(CITY_AIRPORTS[a["city"]])
    return {
        "metadata": {"title": a["mtitle"], "description": a["mdesc"], "breadcrumb": full},
        "Hero": {"title": a["hero"]},
        "Intro": {
            "title": f"{short}接送：从落地到{city}，一路顺畅",
            "paragraph": (
                f"从您降落在<strong>{full}（{a['code']}）</strong>的那一刻起，前往{city}的旅程就应当轻松无忧。\n\n"
                "在 No Limit Chauffeur，每一个细节都被用心、精准地安排。专业司机确保您的舒适与准时，"
                "实时航班监控系统会在航班延误时自动调整接机时间。\n\n"
                f"{short}<strong>距{city}市中心 {a['km']} 公里</strong>，私人接送通常需要<strong>{a['mins']} 分钟</strong>。"
                "无论您独自出行、携家人同行还是商务出差，都能<strong>享受省心的接机服务</strong>，专注于真正重要的事。\n\n"
                f"{short}是<strong>{a['role']}</strong>，主要服务<strong>{a['serves']}</strong>。"
                f"我们的司机熟悉每一座航站楼和每一个出入口，确保<strong>{a['ensure']}</strong>。\n\n"
                f"到达{city}后，还可以选择我们的<PrivateChauffeur>{city}私人司机服务</PrivateChauffeur>"
            ),
        },
        "Navigation": {
            "title": f"轻松往返{full}",
            "paragraph": (
                f"<strong>{full}</strong>共有<strong>{a['terminals']} 座航站楼：</strong>{a['tnames']}。\n\n"
                f"{nav2}\n\n"
                "我们的司机在所有航站楼都能精准协调接机。告诉我们您的航班信息，我们会在您需要的地方准时等候。\n\n"
                f"<strong>本地小贴士：</strong>{a['tip']}"
            ),
        },
        "Travel": {
            "title": "与 No Limit Chauffeur 一起，出行无界限",
            "paragraph": (
                f"{home} 提供的不只是{short}接送，<strong>更是在{city}——{c['nick']}——的一段体验。</strong>\n\n"
                f"我们相信，真正的<strong>{c['adj']}</strong>优雅在于细节：在于您如何被迎接、被接送、被照顾。\n\n"
                f"<strong>无论您来{city}是为了{c['event']}</strong>、商务会议还是休闲度假，<strong>每一段旅程都是量身定制的体验</strong>，"
                "舒适、私密与准时兼备。\n\n"
                f"我们的司机不只是司机，更是<strong>训练有素、英语流利的专业人士</strong>，细心体察您的需求，带您感受{city}{c['spirit']}。\n\n"
                f"从{c['landmark']}到只有本地人才知道的小街，我们让您的出行尽显{city}的精致与从容。"
            ),
        },
        "Safety": {
            "title": f"从{short}出发，您的安全由受过安保培训的司机守护",
            "paragraph": (
                f"您往返{full}期间的安全，是我们的首要任务。\n"
                f"我们的司机完成了<strong>要人保护驾驶专业培训</strong>，掌握防御性与预判性驾驶技术，在{city}的任何情况下都能完全掌控局面。\n\n"
                f"他们受过压力管理和应对突发状况的训练，我们的{c['adj']}<strong>司机</strong>兼具安全意识与资深专业人士的冷静精准。\n\n"
                f"这份专业让旅程平稳、私密、令人安心，让您从{short}前往{city}任何地方都能完全放心。"
            ),
        },
        "Complementary": {
            "title": "高端增值服务",
            "paragraph": (
                f"除了{short}接送，No Limit Chauffeur 还为您提供<strong>专属高端增值服务，让您的{c['adj']}之旅更加完美</strong>。"
                f"无论是特别日子的<WeddingChauffeur>{city}婚礼用车</WeddingChauffeur>，"
                f"还是<HourlyChauffeur>{city}按小时包车</HourlyChauffeur>，每项服务都延续我们品牌一贯的舒适、私密与可靠。"
            ),
        },
        "MeetGreet": {
            "title": "举牌接机服务",
            "paragraph": (
                f"举牌接机让您在{c['nick']}的旅程从一开始就轻松从容。"
                f"<strong>您的私人司机会在{short}到达大厅直接迎接您</strong>，帮您提行李并陪同您前往车辆。"
            ),
        },
        "FlightMonitoring": {
            "title": "航班动态监控",
            "paragraph": (
                f"航班监控系统<strong>确保您在{short}的司机随时掌握航班延误或提前到达的信息</strong>。"
                "接机时间自动调整，无论发生什么，您的私人接送机都能准时进行。"
            ),
        },
        "Bodyguard": {
            "title": "保镖与贴身护卫",
            "paragraph": (
                f"如果您从{full}出发时希望获得更多安全保障或私密性，我们可以安排<strong>专业贴身护卫全程陪同</strong>您的接送或私人活动。"
                "他们受过 VIP 与要人保护训练，以完全的低调与专业守护您的安全。"
            ),
        },
        "Vip": {"title": "VIP 航站楼与\n贵宾休息室", "paragraph": a["vip"]},
        "Pricing": {
            "title": "透明、量身定制的价格",
            "paragraph": (
                f"我们的价格<strong>体现每一段{short}行程的定制属性</strong>。"
                "我们提供参考价格帮助您规划预算，但<strong>每项服务都独一无二</strong>，取决于距离、时长、车型、地点及其他需求，"
                "因此每份报价都根据您的具体需求量身定制。\n\n"
                "我们坚持<strong>清晰透明的沟通</strong>。没有任何隐藏费用，只有与您应得的舒适、私密和关怀相匹配的高端服务。\n\n"
                f"关于{short}接送的任何需求，欢迎通过<contact>报价表单</contact>或 WhatsApp 联系我们。"
                "<strong>我们的团队会尽快回复</strong>，为您提供个性化方案。"
            ),
        },
        "PreBook": {
            "title": f"为什么要提前预订{short}接送？",
            "paragraph": (
                f"提前预订{short}接送，<strong>让旅程从一开始就顺利可靠</strong>。"
                "无需排长队等出租车，也不必临时比价，专业司机会准时等候，帮您提行李，直接送您到目的地。"
                "固定价格接送，没有意外费用，从上车到下车全程安心。\n\n"
                "提前预订还能让您<strong>优先选择豪华车型</strong>，享受灵活的预订政策和客户支持。\n\n"
                f"对于经常经{short}出行的旅客，提前预订优惠和优先排期让预订成为<strong>高效舒适出行的最佳方式</strong>。"
            ),
        },
        "Booking": {
            "title": f"如何预订{short}接送？",
            "paragraph": (
                f"在 No Limit Chauffeur 预订{short}接送非常简单。<strong>只需在<contact>表单</contact>中填写行程信息</strong>"
                "（路线、车型和接机时间），<strong>我们的团队会尽快确认您的预订。\n\n</strong>"
                "如有紧急需求，也可以<strong>直接通过 WhatsApp 联系我们</strong>。"
            ),
        },
        "OtherAirports": {
            "title": f"{city}的其他机场",
            "paragraph": (
                f"{city}共有<strong>{n} 座机场</strong>。根据您的航班，您可能需要从以下机场接送：\n"
                f"{links}\n\n"
                f"无论您降落在{city}的哪座机场，我们都提供同样的高端接送服务。\n"
                f"{city}所有机场的服务请见<AirportTransfer>{city}机场接送</AirportTransfer>页面。"
            ),
        },
    }


if __name__ == "__main__":
    print(json.dumps({k: page(k) for k in A}, ensure_ascii=False, indent=2))
