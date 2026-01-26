import { Link } from "@/i18n/nvavigation";

export const getElements = (t) => ({
  Hero: {
    title: t("Hero.title"),
  },

  SubHero: {
    title1: t("Hero.title_paragraph1"),
    paragraph1: t.rich("Hero.paragraph1", {
      strong: (chunks) => <strong>{chunks}</strong>,
      br: () => <br />,
      link: (chunks) => (
        <Link href={"/services/airport-transfer"}>{chunks}</Link>
      ),
    }),
    title2: t("Hero.title_paragraph2"),
    paragraph2: t.rich("Hero.paragraph2", {
      strong: (chunks) => <strong>{chunks}</strong>,
      br: () => <br />,
      link: (chunks) => <Link href={"/services/luxury-vtc"}>{chunks}</Link>,
    }),
  },

  About: {
    title: t("About.title"),
    paragraph: t.rich("About.paragraph", {
      strong: (chunks) => <strong>{chunks}</strong>,
      br: () => <br />,
    }),
  },
});
