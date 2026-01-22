import styles from "@/app/styles/footer/footer.module.css";
import FooterMenu from "./FooterMenu";

export default function Footer() {
  return (
    <footer className={styles.footerContainer}>
      <FooterMenu />
    </footer>
  );
}
