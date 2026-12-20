// WhatsApp button of the site. Every language opens the usual wa.link short link,
// except Brazilian Portuguese and German: WhatsApp is the first channel of Brazilian clients
// (PT SEO report, 20/12/2026), so /pt/ and /de/ pages open a chat with the number of the CGV
// (+33 6 68 36 54 18) and a message already written in their language.
const DEFAULT_LINK = "https://wa.link/capvtd";
const NUMBER = "33668365418";
const PREFILLED = {
  pt: "Olá! Gostaria de um orçamento para um motorista particular na Europa.",
  de: "Hallo! Ich hätte gern ein Angebot für einen Privatchauffeur in Europa.",
};

export function whatsappHref(locale) {
  const text = PREFILLED[locale];
  return text ? `https://wa.me/${NUMBER}?text=${encodeURIComponent(text)}` : DEFAULT_LINK;
}
