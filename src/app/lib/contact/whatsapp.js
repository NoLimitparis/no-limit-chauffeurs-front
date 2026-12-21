// WhatsApp button of the site. Every language opens the usual wa.link short link,
// except Brazilian Portuguese, German, Dutch, Russian and Chinese: WhatsApp is the first channel of Brazilian clients
// (PT SEO report, 20/12/2026), so /pt/, /de/, /nl/, /ru/ and /zh/ pages open a chat with the number of the CGV
// (+33 6 68 36 54 18) and a message already written in their language.
const DEFAULT_LINK = "https://wa.link/capvtd";
const NUMBER = "33668365418";
const PREFILLED = {
  pt: "Olá! Gostaria de um orçamento para um motorista particular na Europa.",
  de: "Hallo! Ich hätte gern ein Angebot für einen Privatchauffeur in Europa.",
  nl: "Hallo! Ik wil graag een offerte voor een privéchauffeur in Europa.",
  ru: "Здравствуйте! Я хотел бы получить предложение на личного водителя в Европе.",
  zh: "您好！我想咨询在欧洲预订私人司机的报价。",
};

export function whatsappHref(locale) {
  const text = PREFILLED[locale];
  return text ? `https://wa.me/${NUMBER}?text=${encodeURIComponent(text)}` : DEFAULT_LINK;
}

// Telegram button (Russian version): the site's Telegram account, given by Yann on 20/12/2026.
const TELEGRAM_LINK = "https://t.me/No_Limit_chauffeur_11";
const TELEGRAM_LOCALES = ["ru"];

// WeChat (Chinese version): account "No Limit Chauffeur" created by Yann on 21/12/2026, on the client phone number.
// The button opens a panel with this ID to copy. WECHAT_QR: path of the QR code image under /public once Yann sends it.
export const WECHAT_ID = "wxid_x9yo1qj46pre12";
export const WECHAT_QR = null;
const WECHAT_LOCALES = ["zh"];

export function hasWeChat(locale) {
  return WECHAT_LOCALES.includes(locale);
}

export function telegramHref(locale) {
  return TELEGRAM_LOCALES.includes(locale) ? TELEGRAM_LINK : null;
}
