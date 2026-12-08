// JSON-LD of the contact page: /en/contact
import { graph, webPageNode, breadcrumbNode, IDS } from "../builders";

const PATH = "/en/contact";

export function contactJsonLd() {
  return graph(
    webPageNode({
      path: PATH,
      type: "ContactPage",
      name: "Request your personalized quote | No Limit Chauffeur",
      description:
        "Contact No Limit Chauffeur to book a private chauffeur or request a personalized quote, by form, phone or WhatsApp.",
      mainEntity: IDS.organization,
    }),
    breadcrumbNode(PATH, [{ name: "Contact", path: PATH }]),
  );
}
