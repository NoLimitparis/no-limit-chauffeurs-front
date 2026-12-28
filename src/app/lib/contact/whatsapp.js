// WhatsApp button of the site: client number +33 7 83 96 82 35 (WhatsApp Business, since 28/12/2026). Most languages open a plain chat,
// except Brazilian Portuguese, German, Dutch, Russian, Chinese, Korean, Indian English, Japanese, Turkish and Arabic: WhatsApp is the first channel of Brazilian clients
// (PT SEO report, 20/12/2026), so /pt/, /de/, /nl/, /ru/, /zh/, /ko/, /en-in/, /ja/, /tr/ and /ar/ pages open a chat with the number of the CGV
// (+33 7 83 96 82 35) and a message already written in their language.
const NUMBER = "33783968235";
const DEFAULT_LINK = `https://wa.me/${NUMBER}`;
const PREFILLED = {
  pt: "Olá! Gostaria de um orçamento para um motorista particular na Europa.",
  de: "Hallo! Ich hätte gern ein Angebot für einen Privatchauffeur in Europa.",
  nl: "Hallo! Ik wil graag een offerte voor een privéchauffeur in Europa.",
  ru: "Здравствуйте! Я хотел бы получить предложение на личного водителя в Европе.",
  zh: "您好！我想咨询在欧洲预订私人司机的报价。",
  ko: "안녕하세요! 유럽 전용 기사 차량 서비스 견적을 받고 싶습니다.",
  "en-in": "Namaste! I would like a quote for a private chauffeur in Europe for my family.",
  ja: "こんにちは。ヨーロッパでのハイヤー（運転手付き専用車）の見積もりをお願いします。",
  tr: "Merhaba! Avrupa'da özel şoför hizmeti için fiyat teklifi almak istiyorum.",
  ar: "السلام عليكم، أرغب في الحصول على عرض سعر لسيارة فاخرة مع سائق خاص في أوروبا.",
};

export function whatsappHref(locale) {
  const text = PREFILLED[locale];
  return text ? `https://wa.me/${NUMBER}?text=${encodeURIComponent(text)}` : DEFAULT_LINK;
}

// Telegram button (Russian version): the site's Telegram account @NoLimitchauffeur, on the client number +33 7 83 96 82 35 (Yann, 28/12/2026).
const TELEGRAM_LINK = "https://t.me/NoLimitchauffeur";
const TELEGRAM_LOCALES = ["ru"];

// WeChat (Chinese version): account "No Limit Chauffeur" created by Yann on 21/12/2026, on the client phone number.
// The button opens a panel with this ID to copy. WECHAT_QR: the account QR code (public/navbar/wechat-qr.png, sent by Yann 21/12).
export const WECHAT_ID = "wxid_x9yo1qj46pre12";
export const WECHAT_QR = "/navbar/wechat-qr.png";
// Link encoded in that QR code: on a phone, tapping the code opens the account in WeChat.
export const WECHAT_LINK = "https://u.wechat.com/kL_eq0O9PT93RUHQJqoRj5M?s=2";
const WECHAT_LOCALES = ["zh"];

export function hasWeChat(locale) {
  return WECHAT_LOCALES.includes(locale);
}

export function telegramHref(locale) {
  return TELEGRAM_LOCALES.includes(locale) ? TELEGRAM_LINK : null;
}
