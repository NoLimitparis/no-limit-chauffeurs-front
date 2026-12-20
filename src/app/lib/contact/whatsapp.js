// WhatsApp button of the site. Every language opens the usual wa.link short link,
// except Brazilian Portuguese, German, Dutch and Russian: WhatsApp is the first channel of Brazilian clients
// (PT SEO report, 20/12/2026), so /pt/, /de/, /nl/ and /ru/ pages open a chat with the number of the CGV
// (+33 6 68 36 54 18) and a message already written in their language.
const DEFAULT_LINK = "https://wa.link/capvtd";
const NUMBER = "33668365418";
const PREFILLED = {
  pt: "Olá! Gostaria de um orçamento para um motorista particular na Europa.",
  de: "Hallo! Ich hätte gern ein Angebot für einen Privatchauffeur in Europa.",
  nl: "Hallo! Ik wil graag een offerte voor een privéchauffeur in Europa.",
  ru: "Здравствуйте! Я хотел бы получить предложение на личного водителя в Европе.",
};

export function whatsappHref(locale) {
  const text = PREFILLED[locale];
  return text ? `https://wa.me/${NUMBER}?text=${encodeURIComponent(text)}` : DEFAULT_LINK;
}

// Telegram button, shown next to WhatsApp on the Russian pages only: Telegram is the first messaging
// app of Russian speakers (Russian SEO report, validated by Yann on 20/12/2026). It opens a chat with the
// same number as WhatsApp; replace with "https://t.me/<username>" once the site has its own Telegram account.
const TELEGRAM_LINK = `https://t.me/+${NUMBER}`;
const TELEGRAM_LOCALES = ["ru"];

export function telegramHref(locale) {
  return TELEGRAM_LOCALES.includes(locale) ? TELEGRAM_LINK : null;
}
