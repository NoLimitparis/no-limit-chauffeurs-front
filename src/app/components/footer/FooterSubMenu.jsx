import styles from "@/app/styles/footer/footer-sub-menu.module.css";
import { Link } from "@/i18n/nvavigation";
import { getTranslations } from "next-intl/server";
import { Noto_Serif_Display, Montserrat } from "next/font/google";
import Image from "next/image";

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["700"],
  preload: false,
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  preload: false,
});

export default async function FooterSubMenu() {
  const t = await getTranslations("Home.Footer.subMenu");

  return (
    <div className={styles.subMenuContainer}>
      <div className={styles.subMenu}>
        <div className={styles.social}>
          <h2 className={noto.className}>{t("social.title")}</h2>
          <div className={styles.iconsSocial}>
            <a
              href="https://www.instagram.com/nolimitchauffeur/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src={"/footer/social/insta.svg"}
                width={36}
                height={36}
                alt={t("social.alt_insta")}
              />
            </a>
            <Image
              src={"/footer/social/fb.svg"}
              width={19}
              height={41}
              alt={t("social.alt_fb")}
            />
            <Image
              src={"/footer/social/snap.svg"}
              width={41}
              height={41}
              alt={t("social.alt_snap")}
            />
            <Image
              src={"/footer/social/ytb.svg"}
              width={43}
              height={32}
              alt={t("social.alt_ytb")}
            />
          </div>
          <p className={montserrat.className}>
            <a
              href="https://www.instagram.com/nolimitchauffeur/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "inherit", textDecoration: "none" }}
            >
              @nolimitchauffeur
            </a>
          </p>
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
          <Link className={montserrat.className} href={"tel:+33668365418"}>
            +33 6 68 36 54 18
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
