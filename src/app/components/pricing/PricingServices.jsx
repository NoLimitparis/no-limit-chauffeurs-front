import styles from "@/app/styles/pricing/pricing-services.module.css";
import { getTranslations } from "next-intl/server";
import { Noto_Serif_Display, Montserrat } from "next/font/google";
import Image from "next/image";

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["400"],
  preload: false,
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300"],
  preload: false,
});

export default async function PricingServices() {
  const t = await getTranslations("PricingPage");

  const items = [
    { icon: "/services/airport-transfer.svg", key: "service1" },
    { icon: "/services/hourly-chauffeur-service.svg", key: "service2" },
    { icon: "/services/private-chauffeur.svg", key: "service3" },
  ];

  return (
    <section className={styles.services}>
      {items.map((item) => (
        <div key={item.key} className={styles.item}>
          <Image src={item.icon} width={80} height={75} alt="" />
          <h3 className={noto.className}>{t(`${item.key}_title`)}</h3>
          <p className={montserrat.className}>{t(`${item.key}_text`)}</p>
        </div>
      ))}
    </section>
  );
}
