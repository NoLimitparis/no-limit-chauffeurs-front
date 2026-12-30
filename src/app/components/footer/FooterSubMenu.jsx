import styles from "@/app/styles/footer/footer-sub-menu.module.css";
import { Link } from "@/i18n/nvavigation";
import TripadvisorBadge from "@/app/components/tripadvisor/TripadvisorBadge";
import { getTranslations } from "next-intl/server";
import { notoSerifDisplay700 as noto, montserrat300_400_600 as montserrat } from "@/app/fonts";
import Image from "next/image";
import { SOCIAL_LINKS } from "@/app/lib/social";

const SOCIAL_ICONS = [
  { name: "Instagram", href: SOCIAL_LINKS.instagram, icon: "/footer/social/insta.svg", width: 36, height: 36 },
  { name: "Facebook", href: SOCIAL_LINKS.facebook, icon: "/footer/social/fb.svg", width: 19, height: 41 },
  { name: "TikTok", href: SOCIAL_LINKS.tiktok, icon: "/footer/social/tiktok.svg", width: 34, height: 38 },
];

export default async function FooterSubMenu() {
  const t = await getTranslations("Home.Footer.subMenu");

  return (
    <div className={styles.subMenuContainer}>
      <div className={styles.subMenu}>
        <div className={styles.social}>
          <h2 className={noto.className}>{t("social.title")}</h2>
          <div className={styles.iconsSocial}>
            {SOCIAL_ICONS.map(({ name, href, icon, width, height }) => (
              <a key={name} href={href} target="_blank" rel="noopener noreferrer">
                <Image src={icon} width={width} height={height} alt={name} />
              </a>
            ))}
          </div>
          <p className={montserrat.className}>
            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer">
              <bdi dir="ltr">@nolimitchauffeur</bdi>
            </a>
          </p>
          <TripadvisorBadge align="start" />
        </div>
        <div className={styles.terms}>
          <h2 className={noto.className}>
            {t.rich("terms.title", { br: () => <br /> })}
          </h2>
          <div className={`${styles.links} ${montserrat.className}`}>
            <Link href={"/terms-and-conditions"}>{t("terms.link1")}</Link>
            <Link href="/privacy-policy">{t("terms.link2")}</Link>
            <Link href="/general-terms-and-conditions-of-sale">{t("terms.link4")}</Link>
            <Link href="/legal-notice">{t("terms.link5")}</Link>
            <Link href={"/sitemap"}>{t("terms.link3")}</Link>
          </div>
        </div>
        <div className={styles.contact}>
          <h2 className={noto.className}>{t("contact.title")}</h2>
          <Link className={montserrat.className} href={"tel:+33783968235"}>
            +33 7 83 96 82 35
          </Link>
          <Link
            className={montserrat.className}
            href={"mailto:contact@nls.cab"}
          >
            contact@nls.cab
          </Link>
          <button>
            <div className={styles.overlay} />
            <Link className={montserrat.className} href={"/contact"}>
              {t("contact.button_text")}
            </Link>
          </button>
        </div>
        <div className={styles.partner}>
          <h2 className={noto.className}>{t("partner.title")}</h2>
          <Image
            src={"/footer/nla_logo.svg"}
            width={241}
            height={91}
            alt={t("partner.alt_nla")}
          />
        </div>
      </div>
    </div>
  );
}
