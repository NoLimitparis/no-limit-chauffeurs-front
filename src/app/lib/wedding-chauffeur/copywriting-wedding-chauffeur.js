import { Link } from "@/i18n/nvavigation";

export const getElements = (t) => ({
  Hero: {
    title: t("Hero.title"),
  },

  subHero: {
    title: t("Hero.title_paragraph"),
    paragraph: t.rich("Hero.paragraph", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
      link: (chunks) => (
        <Link href={"/services/hourly-chauffeur"}>{chunks}</Link>
      ),
    }),
  },

  About: {
    title: t("About.title"),
    paragraph: t.rich("About.paragraph", {
      link: (chunks) => <Link href={"/"}>{chunks}</Link>,
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
    }),
  },

  Safety: {
    title: t("Safety.title"),
    paragraph: t.rich("Safety.paragraph", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
    }),
  },

  Options: {
    title: t("Options.title"),
    paragraph: t.rich("Options.paragraph", {
      br: () => <br />,
    }),
    alt: t("Options.alt_icon_wedding"),

    BridalCar: {
      title: t("Options.BridalCar.title"),
      paragraph: t.rich("Options.BridalCar.paragraph", {
        br: () => <br />,
      }),
    },

    ShuttleService: {
      title: t("Options.ShuttleService.title"),
      paragraph: t.rich("Options.ShuttleService.paragraph", {
        br: () => <br />,
        link: (chunks) => (
          <Link href={"/services/airport-transfer"}>{chunks}</Link>
        ),
      }),
    },
    PhotoShoot: {
      title: t("Options.PhotoShoot.title"),
      paragraph: t.rich("Options.PhotoShoot.paragraph", {
        br: () => <br />,
      }),
    },
  },
});
