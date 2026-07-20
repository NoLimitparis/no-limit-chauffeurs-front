import { Link } from "@/i18n/nvavigation";

export const getTraduction = (t) => ({
  Hero: {
    title: t("Hero.title"),
    paragraph: t.rich("Hero.paragraph", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
      link: (chunks) => (
        <Link href={"/professionnals/event-organisers"}>{chunks}</Link>
      ),
    }),
    beforeCta: t("Hero.before_cta"),
    cta: t("Hero.cta"),
  },

  About: {
    title1: t("About.title1"),
    paragraph1: t.rich("About.paragraph1", {
      br: () => <br />,
    }),
    title2: t("About.title2"),
    paragraph2: t.rich("About.paragraph2", {
      br: () => <br />,
    }),
    title3: t("About.title3"),
    paragraph3: t("About.paragraph3"),
  },
});
