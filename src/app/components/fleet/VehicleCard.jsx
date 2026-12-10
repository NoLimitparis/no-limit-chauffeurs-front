import styles from "@/app/styles/fleet/vehicle-card.module.css";
import { Noto_Serif_Display, Montserrat } from "next/font/google";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/nvavigation";
import { slugForVehicle } from "@/app/lib/fleet/vehicle-pages";

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["700"],
  preload: false,
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400"],
  preload: false,
});

export default async function VehicleCard({ vehicle }) {
  const t = await getTranslations("Home.Fleet");
  const slug = slugForVehicle(vehicle);
  const Wrapper = slug ? Link : "div";
  const wrapperProps = slug
    ? {
        href: `/fleet/${slug}`,
        className: `${styles.cardContainer} ${styles.cardLink}`,
        "aria-label": `Discover the ${[vehicle.marque_vehicule, vehicle.modele_vehicule].filter(Boolean).join(" ")}`,
      }
    : { className: styles.cardContainer };

  return (
    <Wrapper {...wrapperProps}>
      <div className={styles.title}>
        <h3 className={noto.className}>{vehicle.marque_vehicule}</h3>
        <h4 className={noto.className}>{vehicle.modele_vehicule}</h4>
      </div>
      <div
        className={styles.card}
        style={{
          background: `url('${vehicle.image_vehicule.url}')`,
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      >
        <div className={styles.overlay}>
          <div className={styles.borderOverlay}></div>
          <div className={styles.placesAndBagages}>
            <div className={styles.button}>
              <Image
                src={"/fleet/place-icon.svg"}
                width={22}
                height={35}
                alt={t("alt_icon_places")}
              />
              <p className={montserrat.className}>{vehicle.nombre_places}</p>
            </div>
            <div className={styles.button}>
              <Image
                src={"/fleet/bagage-icon.svg"}
                width={22}
                height={35}
                alt={t("alt_icon_bagages")}
              />
              <p className={montserrat.className}>{vehicle.nombre_bagages}</p>
            </div>
          </div>
          <div className={styles.descriptionContainer}>
            <div className={styles.description}>
              <p className={montserrat.className}>
                {vehicle.description_vehicule}
              </p>
            </div>
          </div>
        </div>
      </div>
      {slug && <p className={`${styles.discover} ${montserrat.className}`}>Discover →</p>}
    </Wrapper>
  );
}
