import { getTranslations } from "next-intl/server";
import styles from "@/app/styles/arguments/arguments.module.css";
import Arguement from "./Arguement";

export default async function Arguments({ variant }) {
  const t = await getTranslations("Home.Arguments");

  return (
    <section className={styles.argumentsContainer}>
      <div className={styles.arguments}>
        <Arguement
          src={"/arguments/icon-complementary-services.svg"}
          width={140}
          height={150}
          alt={t("alt_icon_complementary_services")}
          htmlContent={t.raw("paragraph_complementary_services")}
          title={t("title_complementary_services")}
        />
        <Arguement
          src={"/arguments/icon-pricing.svg"}
          width={150}
          height={150}
          alt={t("alt_icon_pricing")}
          htmlContent={t.raw("paragraph_pricing")}
          title={t("title_pricing")}
        />
      </div>
    </section>
  );
}
