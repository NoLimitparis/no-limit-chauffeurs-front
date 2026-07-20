import { Link } from "@/i18n/nvavigation";

export const getTraduction = (t) => ({
  Hero: {
    title: t("Hero.title"),
    paragraph: t.rich("Hero.paragraph", {
      br: () => <br />,
      strong: ({ chunks }) => <strong>{chunks}</strong>,
      link: ({ chunks }) => (
        <Link href={"/professionnals/event-organisers"}>{chunks}</Link>
      ),
    }),
    beforeCta: t("Hero.before_cta"),
    cta: t("Hero.cta"),
  },
});
