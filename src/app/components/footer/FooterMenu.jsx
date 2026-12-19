import styles from "@/app/styles/footer/footer-menu.module.css";
import FooterServicesMenu from "./FooterServicesMenu";
import FooterDestinationsMenu from "./FooterDestinationsMenu";
import { Link } from "@/i18n/nvavigation";
import { montserrat400_700 as montserrat } from "@/app/fonts";
import FooterProMenu from "./FooterProMenu";

export default async function FooterMenu() {
  return (
    <div className={styles.footerMenu}>
      <FooterServicesMenu />
      <FooterDestinationsMenu />
      <FooterProMenu />
      {/* 
            <ul className={`${styles.menu} ${montserrat.className}`}>
        <li>
          <Link href={"/prices"}>
            <strong>Prices</strong>
          </Link>
        </li>
      </ul>
      
      */}
    </div>
  );
}
