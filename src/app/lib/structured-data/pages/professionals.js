// JSON-LD of the four pages for professionals (/en/professionals/…).
import { getTranslations } from "next-intl/server";
import {
  graph,
  webPageNode,
  breadcrumbNode,
  serviceNode,
  faqNode,
  plainText,
  url,
} from "../builders";

const PAGES = {
  "wedding-planners": {
    namespace: "B2B.Wedding",
    name: "Chauffeur service for wedding planners",
    audience: "Wedding planners",
    faqCount: 4,
  },
  "event-organizers": {
    namespace: "B2B.EventOrganizers",
    name: "Chauffeur service for event organizers",
    audience: "Event organizers",
    faqCount: 6,
  },
  "travel-agencies": {
    namespace: "B2B.TravelAgency",
    name: "Chauffeur service for travel agencies",
    audience: "Travel agencies",
    faqCount: 4,
  },
  conciergeries: {
    namespace: "B2B.Concierge",
    name: "Chauffeur service for concierges",
    audience: "Concierge services and luxury hotels",
    faqCount: 4,
  },
};

export async function professionalJsonLd(slug) {
  const page = PAGES[slug];
  const t = await getTranslations(page.namespace);
  const path = `/en/professionals/${slug}`;
  const serviceId = `${url(path)}#service`;

  const faq = Array.from({ length: page.faqCount }, (_, i) => ({
    question: plainText(t, `Faq.Question${i + 1}.question`),
    answer: plainText(t, `Faq.Question${i + 1}.response`),
  })).filter((item) => item.question && item.answer);

  return graph(
    webPageNode({
      path,
      name: t("metadata.title"),
      description: t("metadata.description"),
      mainEntity: serviceId,
      hasFaq: faq.length > 0,
    }),
    breadcrumbNode(path, [{ name: page.audience, path }]),
    serviceNode({
      path,
      id: serviceId,
      name: page.name,
      description: t("metadata.description"),
      audience: { "@type": "BusinessAudience", audienceType: page.audience },
    }),
    faq.length ? faqNode(path, faq) : null,
  );
}
