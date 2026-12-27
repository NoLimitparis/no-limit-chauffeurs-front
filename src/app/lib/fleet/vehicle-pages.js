// Vehicle pages (/fleet/{slug}): everything comes from the Strapi "vehicle" model.
// Edit a vehicle in Strapi (texts, lists, gallery, rate card link…) and its page
// follows within the hour. Starting prices come from the rate card (pricing/rates.js),
// through the vehicle's "grille_tarifaire" field.
import { strapiLocale } from "@/app/lib/i18n/strapi-locale";
import { COUNTRIES, VEHICLES } from "@/app/lib/pricing/rates";

const API_URL = (process.env.NEXT_PUBLIC_API_URL || "https://wise-treasure-6a6758646d.strapiapp.com").replace(/\/$/, "");

const slugify = (text) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// URL of a vehicle: its Strapi slug, or brand + model when the slug is empty.
const brandModelSlug = (vehicle) =>
  slugify([vehicle.marque_vehicule, vehicle.modele_vehicule].filter(Boolean).join(" "));

export const vehicleSlug = (vehicle) => vehicle.slug?.trim() || brandModelSlug(vehicle);

// "Mercedes-Benz S Class" → "Mercedes-Benz S-Class" when no display name is set.
const defaultName = (vehicle) =>
  [vehicle.marque_vehicule, vehicle.modele_vehicule].filter(Boolean).join(" ").replace(/\b([A-Z]) Class\b/g, "$1-Class");

const lines = (items) => (items ?? []).map((i) => i?.texte?.trim()).filter(Boolean);

// Default texts when Strapi leaves a field empty, per locale.
const FALLBACK = {
  en: { interior: (n) => `${n}, interior`, main: (n) => `${n} with chauffeur, No Limit Chauffeur`, title: (n) => `${n} with Chauffeur in Paris | No Limit Chauffeur` },
  fr: { interior: (n) => `${n}, intérieur`, main: (n) => `${n} avec chauffeur, No Limit Chauffeur`, title: (n) => `${n} avec chauffeur à Paris | No Limit Chauffeur` },
  it: { interior: (n) => `${n}, interni`, main: (n) => `${n} con autista, No Limit Chauffeur`, title: (n) => `${n} con autista a Parigi | No Limit Chauffeur` },
  es: { interior: (n) => `${n}, interior`, main: (n) => `${n} con chófer, No Limit Chauffeur`, title: (n) => `${n} con chófer en París | No Limit Chauffeur` },
  pt: { interior: (n) => `${n}, interior`, main: (n) => `${n} com motorista, No Limit Chauffeur`, title: (n) => `${n} com motorista em Paris | No Limit Chauffeur` },
  de: { interior: (n) => `${n}, Innenraum`, main: (n) => `${n} mit Chauffeur, No Limit Chauffeur`, title: (n) => `${n} mit Chauffeur in Paris | No Limit Chauffeur` },
  nl: { interior: (n) => `${n}, interieur`, main: (n) => `${n} met chauffeur, No Limit Chauffeur`, title: (n) => `${n} met chauffeur in Parijs | No Limit Chauffeur` },
  ru: { interior: (n) => `${n}, салон`, main: (n) => `${n} с водителем, No Limit Chauffeur`, title: (n) => `${n} с водителем в Париже | No Limit Chauffeur` },
  ja: { interior: (n) => `${n} 車内`, main: (n) => `${n} 運転手付きハイヤー | No Limit Chauffeur`, title: (n) => `パリの${n}ハイヤー（運転手付き） | No Limit Chauffeur` },
  zh: { interior: (n) => `${n} 内饰`, main: (n) => `${n} 配专职司机 | No Limit Chauffeur`, title: (n) => `巴黎${n}包车与专职司机 | No Limit Chauffeur` },
  tr: { interior: (n) => `${n}, iç mekân`, main: (n) => `Şoförlü ${n}, No Limit Chauffeur`, title: (n) => `Paris'te Şoförlü ${n} | No Limit Chauffeur` },
  ar: { interior: (n) => `${n} من الداخل`, main: (n) => `${n} مع سائق، No Limit Chauffeur`, title: (n) => `${n} مع سائق خاص في باريس | No Limit Chauffeur` },
  ko: { interior: (n) => `${n} 실내`, main: (n) => `${n} 전용 기사 포함 차량, No Limit Chauffeur`, title: (n) => `파리 ${n} 기사 포함 차량 | No Limit Chauffeur` },
};

// Strapi media alt texts are shared by all locales (written in English):
// translate the usual patterns for the French, Italian, Spanish, Portuguese, German, Dutch, Russian, Chinese and Korean pages.
const frenchAlt = (alt) =>
  alt
    .replace(/\b([SEV])-Class\b/g, "Classe $1")
    .replace(/^(.+) with chauffeur: rear seats in white leather$/, "$1 avec chauffeur : sièges arrière en cuir blanc")
    .replace(/^(.+) interior: dashboard and front seats$/, "Intérieur $1 : tableau de bord et sièges avant")
    .replace(/^(.+) in black, front view$/, "$1, carrosserie noire, vue de face")
    .replace(/^(.+) in black, rear view$/, "$1, carrosserie noire, vue arrière")
    .replace(/^(.+) with chauffeur: face-to-face lounge in white leather$/, "$1 avec chauffeur : salon face à face en cuir blanc")
    .replace(/^(.+) interior: six white leather seats$/, "Intérieur $1 : six sièges en cuir blanc")
    .replace(/^(.+) 20 seats: black leather passenger cabin$/, "$1 20 places : cabine passagers en cuir noir")
    .replace(/^(.+) interior: black leather seats and ambient lighting$/, "Intérieur $1 : sièges en cuir noir et éclairage d’ambiance")
    .replace(/^(.+) with chauffeur: aisle and black leather seats$/, "$1 avec chauffeur : allée centrale et sièges en cuir noir");

// Same patterns for the Italian pages.
const italianAlt = (alt) =>
  alt
    .replace(/\b([SEV])-Class\b/g, "Classe $1")
    .replace(/^(.+) with chauffeur: rear seats in white leather$/, "$1 con autista: sedili posteriori in pelle bianca")
    .replace(/^(.+) interior: dashboard and front seats$/, "Interni $1: plancia e sedili anteriori")
    .replace(/^(.+) in black, front view$/, "$1 nera, vista frontale")
    .replace(/^(.+) in black, rear view$/, "$1 nera, vista posteriore")
    .replace(/^(.+) with chauffeur: face-to-face lounge in white leather$/, "$1 con autista: salotto vis-à-vis in pelle bianca")
    .replace(/^(.+) interior: six white leather seats$/, "Interni $1: sei sedili in pelle bianca")
    .replace(/^(.+) 20 seats: black leather passenger cabin$/, "$1 20 posti: cabina passeggeri in pelle nera")
    .replace(/^(.+) interior: black leather seats and ambient lighting$/, "Interni $1: sedili in pelle nera e luci d’ambiente")
    .replace(/^(.+) with chauffeur: aisle and black leather seats$/, "$1 con autista: corridoio e sedili in pelle nera");

// Same patterns for the Spanish pages.
const spanishAlt = (alt) =>
  alt
    .replace(/\b([SEV])-Class\b/g, "Clase $1")
    .replace(/^(.+) with chauffeur: rear seats in white leather$/, "$1 con chófer: asientos traseros de piel blanca")
    .replace(/^(.+) interior: dashboard and front seats$/, "Interior del $1: salpicadero y asientos delanteros")
    .replace(/^(.+) in black, front view$/, "$1 en negro, vista frontal")
    .replace(/^(.+) in black, rear view$/, "$1 en negro, vista trasera")
    .replace(/^(.+) with chauffeur: face-to-face lounge in white leather$/, "$1 con chófer: salón cara a cara de piel blanca")
    .replace(/^(.+) interior: six white leather seats$/, "Interior del $1: seis asientos de piel blanca")
    .replace(/^(.+) 20 seats: black leather passenger cabin$/, "$1 de 20 plazas: cabina de pasajeros de piel negra")
    .replace(/^(.+) interior: black leather seats and ambient lighting$/, "Interior del $1: asientos de piel negra e iluminación ambiental")
    .replace(/^(.+) with chauffeur: aisle and black leather seats$/, "$1 con chófer: pasillo y asientos de piel negra");

// Same patterns for the Portuguese (Brazil) pages.
const portugueseAlt = (alt) =>
  alt
    .replace(/\b([SEV])-Class\b/g, "Classe $1")
    .replace(/^(.+) with chauffeur: rear seats in white leather$/, "$1 com motorista: bancos traseiros de couro branco")
    .replace(/^(.+) interior: dashboard and front seats$/, "Interior do $1: painel e bancos dianteiros")
    .replace(/^(.+) in black, front view$/, "$1 preto, vista frontal")
    .replace(/^(.+) in black, rear view$/, "$1 preto, vista traseira")
    .replace(/^(.+) with chauffeur: face-to-face lounge in white leather$/, "$1 com motorista: salão frente a frente de couro branco")
    .replace(/^(.+) interior: six white leather seats$/, "Interior do $1: seis bancos de couro branco")
    .replace(/^(.+) 20 seats: black leather passenger cabin$/, "$1 de 20 lugares: cabine de passageiros de couro preto")
    .replace(/^(.+) interior: black leather seats and ambient lighting$/, "Interior do $1: bancos de couro preto e iluminação ambiente")
    .replace(/^(.+) with chauffeur: aisle and black leather seats$/, "$1 com motorista: corredor e bancos de couro preto");

// Same patterns for the German pages ("S-Klasse", "V-Klasse").
const germanAlt = (alt) =>
  alt
    .replace(/\b([SEV])-Class\b/g, "$1-Klasse")
    .replace(/^(.+) with chauffeur: rear seats in white leather$/, "$1 mit Chauffeur: Rücksitze in weißem Leder")
    .replace(/^(.+) interior: dashboard and front seats$/, "$1, Innenraum: Armaturenbrett und Vordersitze")
    .replace(/^(.+) in black, front view$/, "$1 in Schwarz, Frontansicht")
    .replace(/^(.+) in black, rear view$/, "$1 in Schwarz, Heckansicht")
    .replace(/^(.+) with chauffeur: face-to-face lounge in white leather$/, "$1 mit Chauffeur: Lounge mit gegenüberliegenden Sitzen in weißem Leder")
    .replace(/^(.+) interior: six white leather seats$/, "$1, Innenraum: sechs Sitze in weißem Leder")
    .replace(/^(.+) 20 seats: black leather passenger cabin$/, "$1 mit 20 Sitzen: Fahrgastraum in schwarzem Leder")
    .replace(/^(.+) interior: black leather seats and ambient lighting$/, "$1, Innenraum: schwarze Ledersitze und Ambientebeleuchtung")
    .replace(/^(.+) with chauffeur: aisle and black leather seats$/, "$1 mit Chauffeur: Mittelgang und schwarze Ledersitze");

// Same patterns for the Dutch pages ("S-Klasse", "V-Klasse", as Mercedes-Benz Nederland writes them).
const dutchAlt = (alt) =>
  alt
    .replace(/\b([SEV])-Class\b/g, "$1-Klasse")
    .replace(/^(.+) with chauffeur: rear seats in white leather$/, "$1 met chauffeur: achterbank in wit leer")
    .replace(/^(.+) interior: dashboard and front seats$/, "$1, interieur: dashboard en voorstoelen")
    .replace(/^(.+) in black, front view$/, "$1 in zwart, vooraanzicht")
    .replace(/^(.+) in black, rear view$/, "$1 in zwart, achteraanzicht")
    .replace(/^(.+) with chauffeur: face-to-face lounge in white leather$/, "$1 met chauffeur: lounge met tegenover elkaar geplaatste stoelen in wit leer")
    .replace(/^(.+) interior: six white leather seats$/, "$1, interieur: zes stoelen in wit leer")
    .replace(/^(.+) 20 seats: black leather passenger cabin$/, "$1 met 20 zitplaatsen: passagierscabine in zwart leer")
    .replace(/^(.+) interior: black leather seats and ambient lighting$/, "$1, interieur: zwartleren stoelen en sfeerverlichting")
    .replace(/^(.+) with chauffeur: aisle and black leather seats$/, "$1 met chauffeur: middenpad en zwartleren stoelen");

// Same patterns for the Russian pages ("S-класс", "V-класс", as Mercedes-Benz writes them in Russian).
const russianAlt = (alt) =>
  alt
    .replace(/\b([SEV])-Class\b/g, "$1-класс")
    .replace(/^(.+) with chauffeur: rear seats in white leather$/, "$1 с водителем: задние сиденья из белой кожи")
    .replace(/^(.+) interior: dashboard and front seats$/, "$1, салон: приборная панель и передние сиденья")
    .replace(/^(.+) in black, front view$/, "$1, чёрный, вид спереди")
    .replace(/^(.+) in black, rear view$/, "$1, чёрный, вид сзади")
    .replace(/^(.+) with chauffeur: face-to-face lounge in white leather$/, "$1 с водителем: салон-лаунж с сиденьями лицом друг к другу из белой кожи")
    .replace(/^(.+) interior: six white leather seats$/, "$1, салон: шесть сидений из белой кожи")
    .replace(/^(.+) 20 seats: black leather passenger cabin$/, "$1 на 20 мест: пассажирский салон из чёрной кожи")
    .replace(/^(.+) interior: black leather seats and ambient lighting$/, "$1, салон: сиденья из чёрной кожи и контурная подсветка")
    .replace(/^(.+) with chauffeur: aisle and black leather seats$/, "$1 с водителем: проход и сиденья из чёрной кожи");

// Same patterns for the Chinese pages ("S级", "V级", as Mercedes-Benz writes them in China).
const chineseAlt = (alt) =>
  alt
    .replace(/\b([SEV])-Class\b/g, "$1级")
    .replace(/^(.+) with chauffeur: rear seats in white leather$/, "$1 配专职司机：白色真皮后排座椅")
    .replace(/^(.+) interior: dashboard and front seats$/, "$1 内饰：仪表台与前排座椅")
    .replace(/^(.+) in black, front view$/, "黑色 $1 正面")
    .replace(/^(.+) in black, rear view$/, "黑色 $1 尾部")
    .replace(/^(.+) with chauffeur: face-to-face lounge in white leather$/, "$1 配专职司机：白色真皮对座休息舱")
    .replace(/^(.+) interior: six white leather seats$/, "$1 内饰：六个白色真皮座椅")
    .replace(/^(.+) 20 seats: black leather passenger cabin$/, "$1 20 座：黑色真皮乘客舱")
    .replace(/^(.+) interior: black leather seats and ambient lighting$/, "$1 内饰：黑色真皮座椅与氛围灯")
    .replace(/^(.+) with chauffeur: aisle and black leather seats$/, "$1 配专职司机：过道与黑色真皮座椅");

// Same patterns for the Korean pages ("S클래스", "V클래스", as Mercedes-Benz Korea writes them).
const koreanAlt = (alt) =>
  alt
    .replace(/\b([SEV])-Class\b/g, "$1클래스")
    .replace(/^(.+) with chauffeur: rear seats in white leather$/, "$1 전용 기사 차량: 화이트 가죽 뒷좌석")
    .replace(/^(.+) interior: dashboard and front seats$/, "$1 실내: 대시보드와 앞좌석")
    .replace(/^(.+) in black, front view$/, "블랙 $1 전면")
    .replace(/^(.+) in black, rear view$/, "블랙 $1 후면")
    .replace(/^(.+) with chauffeur: face-to-face lounge in white leather$/, "$1 전용 기사 차량: 화이트 가죽 마주보는 라운지 좌석")
    .replace(/^(.+) interior: six white leather seats$/, "$1 실내: 화이트 가죽 좌석 6개")
    .replace(/^(.+) 20 seats: black leather passenger cabin$/, "$1 20인승: 블랙 가죽 승객석")
    .replace(/^(.+) interior: black leather seats and ambient lighting$/, "$1 실내: 블랙 가죽 좌석과 앰비언트 라이트")
    .replace(/^(.+) with chauffeur: aisle and black leather seats$/, "$1 전용 기사 차량: 통로와 블랙 가죽 좌석");

// Same patterns for the Japanese pages ("Sクラス", "Vクラス", as Mercedes-Benz Japan writes them).
const japaneseAlt = (alt) =>
  alt
    .replace(/\b([SEV])-Class\b/g, "$1クラス")
    .replace(/^(.+) with chauffeur: rear seats in white leather$/, "$1 運転手付き：白いレザーの後部座席")
    .replace(/^(.+) interior: dashboard and front seats$/, "$1 車内：ダッシュボードと前席")
    .replace(/^(.+) in black, front view$/, "ブラックの$1（正面）")
    .replace(/^(.+) in black, rear view$/, "ブラックの$1（後方）")
    .replace(/^(.+) with chauffeur: face-to-face lounge in white leather$/, "$1 運転手付き：白いレザーの対面ラウンジ")
    .replace(/^(.+) interior: six white leather seats$/, "$1 車内：白いレザーシート6席")
    .replace(/^(.+) 20 seats: black leather passenger cabin$/, "$1 20人乗り：黒いレザーの客室")
    .replace(/^(.+) interior: black leather seats and ambient lighting$/, "$1 車内：黒いレザーシートとアンビエントライト")
    .replace(/^(.+) with chauffeur: aisle and black leather seats$/, "$1 運転手付き：通路と黒いレザーシート");

// Same patterns for the Turkish pages (Mercedes sells its classes in Turkey as "E-Serisi", "S-Serisi", "V-Serisi").
const turkishAlt = (alt) =>
  alt
    .replace(/\b([SEV])-Class\b/g, "$1-Serisi")
    .replace(/^(.+) with chauffeur: rear seats in white leather$/, "Şoförlü $1: beyaz deri arka koltuklar")
    .replace(/^(.+) interior: dashboard and front seats$/, "$1 iç mekânı: gösterge paneli ve ön koltuklar")
    .replace(/^(.+) in black, front view$/, "Siyah $1, önden görünüm")
    .replace(/^(.+) in black, rear view$/, "Siyah $1, arkadan görünüm")
    .replace(/^(.+) with chauffeur: face-to-face lounge in white leather$/, "Şoförlü $1: beyaz deri karşılıklı oturma salonu")
    .replace(/^(.+) interior: six white leather seats$/, "$1 iç mekânı: altı beyaz deri koltuk")
    .replace(/^(.+) 20 seats: black leather passenger cabin$/, "$1 20 kişilik: siyah deri yolcu kabini")
    .replace(/^(.+) interior: black leather seats and ambient lighting$/, "$1 iç mekânı: siyah deri koltuklar ve ambiyans aydınlatması")
    .replace(/^(.+) with chauffeur: aisle and black leather seats$/, "Şoförlü $1: orta koridor ve siyah deri koltuklar");

// Same patterns for the Arabic pages.
const arabicAlt = (alt) =>
  alt
    .replace(/^(.+) with chauffeur: rear seats in white leather$/, "$1 مع سائق: مقاعد خلفية من الجلد الأبيض")
    .replace(/^(.+) interior: dashboard and front seats$/, "$1 من الداخل: لوحة القيادة والمقاعد الأمامية")
    .replace(/^(.+) in black, front view$/, "$1 سوداء، منظر أمامي")
    .replace(/^(.+) in black, rear view$/, "$1 سوداء، منظر خلفي")
    .replace(/^(.+) with chauffeur: face-to-face lounge in white leather$/, "$1 مع سائق: صالون متقابل من الجلد الأبيض")
    .replace(/^(.+) interior: six white leather seats$/, "$1 من الداخل: ستة مقاعد من الجلد الأبيض")
    .replace(/^(.+) 20 seats: black leather passenger cabin$/, "$1 بعشرين مقعدًا: مقصورة ركاب من الجلد الأسود")
    .replace(/^(.+) interior: black leather seats and ambient lighting$/, "$1 من الداخل: مقاعد جلدية سوداء وإضاءة محيطية")
    .replace(/^(.+) with chauffeur: aisle and black leather seats$/, "$1 مع سائق: ممر ومقاعد من الجلد الأسود");

const ALT = { fr: frenchAlt, it: italianAlt, es: spanishAlt, pt: portugueseAlt, de: germanAlt, nl: dutchAlt, ru: russianAlt, zh: chineseAlt, ko: koreanAlt, ja: japaneseAlt, tr: turkishAlt, ar: arabicAlt };

// Studio photos of the Strapi gallery, retouched with the "NO LIMIT" plate.
// Keyed by Strapi file hash: replacing a photo in Strapi shows the new one.
const PLATE_PHOTOS = {
  nolimit_e_class_front_244af18442: "/fleet/nolimit-e-class-front-plaque.webp",
  nolimit_e_class_rear_5d3fc09ca2: "/fleet/nolimit-e-class-rear-plaque.webp",
  nolimit_s_class_front_1aedd3e466: "/fleet/nolimit-s-class-front-plaque.webp",
  nolimit_s_class_rear_1c4510e2ea: "/fleet/nolimit-s-class-rear-plaque.webp",
  nolimit_maybach_front_ec710fea6d: "/fleet/nolimit-maybach-front-plaque.webp",
  nolimit_maybach_rear_cd3e4b98e6: "/fleet/nolimit-maybach-rear-plaque.webp",
  nolimit_range_rover_front_8445f077ca: "/fleet/nolimit-range-rover-front-plaque.webp",
  nolimit_range_rover_rear_57619dd77d: "/fleet/nolimit-range-rover-rear-plaque.webp",
};

function toPage(vehicle, locale = "en") {
  const fb = FALLBACK[locale] ?? FALLBACK.en;
  const name = vehicle.nom_affiche?.trim() || defaultName(vehicle);
  const image = vehicle.image_vehicule?.url ?? null;
  const gallery = (vehicle.galerie ?? [])
    .filter((photo) => photo?.url)
    .map((photo) => ({
      src: PLATE_PHOTOS[photo.hash] ?? photo.formats?.large?.url ?? photo.url,
      alt: photo.alternativeText ? (ALT[locale] ?? ((x) => x))(photo.alternativeText) : fb.interior(name),
    }));
  return {
    slug: vehicleSlug(vehicle),
    // Brand + model address (e.g. mercedes-benz-s-class): still answers and
    // redirects to the Strapi slug, so older links never end on a 404.
    aliases: [brandModelSlug(vehicle)],
    name,
    order: vehicle.ordre_affichage ?? 0,
    category: vehicle.categorie?.trim() || null,
    tagline: vehicle.accroche?.trim() || vehicle.description_vehicule || "",
    intro: (vehicle.introduction ?? "").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean),
    description: vehicle.description_vehicule ?? null,
    idealFor: lines(vehicle.ideal_pour),
    equipment: lines(vehicle.equipements),
    specs: (vehicle.caracteristiques ?? []).filter((s) => s?.libelle && s?.valeur),
    image,
    // Detail page: the Strapi gallery first (interior photos lead), then the
    // fleet card photo. The fleet cards keep showing image_vehicule.
    photos: [...gallery, ...(image ? [{ src: image, alt: fb.main(name) }] : [])],
    seats: vehicle.nombre_places,
    luggage: vehicle.nombre_bagages,
    rateId: vehicle.grille_tarifaire ?? null,
    metaTitle: vehicle.meta_title?.trim() || fb.title(name),
    metaDescription: vehicle.meta_description?.trim() || null,
  };
}

// Every published vehicle of the locale, in display order.
export async function getVehiclePages(locale = "en") {
  try {
    const query = new URLSearchParams({ locale: strapiLocale(locale), populate: "*", "pagination[pageSize]": "100" });
    const res = await fetch(`${API_URL}/api/vehicles?${query}`, { next: { revalidate: 3600 } });
    if (!res.ok) return [];
    const { data = [] } = await res.json();
    return data.map((v) => toPage(v, locale)).sort((a, b) => a.order - b.order);
  } catch {
    return [];
  }
}

export async function getVehiclePage(slug, locale = "en") {
  const pages = await getVehiclePages(locale);
  const page = pages.find((p) => p.slug === slug) ?? pages.find((p) => p.aliases.includes(slug)) ?? null;
  return { page, pages };
}

// Paris starting prices of the vehicle's rate card category.
export function getParisPrices(page) {
  const index = VEHICLES.findIndex((v) => v.id === page.rateId);
  if (index === -1) return null;
  const paris = COUNTRIES.find((c) => c.id === "france")?.cities.find((c) => c.name === "Paris");
  const price = paris?.prices[index];
  return price ? { transfer: price[0], hourly: price[1], vehicle: VEHICLES[index], index } : null;
}
