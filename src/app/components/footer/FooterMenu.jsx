import styles from "@/app/styles/footer/footer-menu.module.css";
import FooterServicesMenu from "./FooterServicesMenu";
import FooterDestinationsMenu from "./FooterDestinationsMenu";
import Link from "next/link";
import { Montserrat } from "next/font/google";
import FooterProMenu from "./FooterProMenu";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"],
  preload: false,
});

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
