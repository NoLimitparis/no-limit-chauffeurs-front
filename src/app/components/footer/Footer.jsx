import styles from "@/app/styles/footer/footer.module.css";
import FooterMenu from "./FooterMenu";
import FooterSubMenu from "./FooterSubMenu";
import FooterAddress from "./FooterAddress";

export default function Footer() {
  return (
    <footer className={styles.footerContainer}>
      <FooterMenu />
      <FooterSubMenu />
      <FooterAddress />
    </footer>
  );
}
