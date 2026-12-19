import styles from "@/app/styles/fleet/vehicle-card.module.css";
import { notoSerifDisplay700 as noto, montserrat400 as montserrat } from "@/app/fonts";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/nvavigation";
import { vehicleSlug } from "@/app/lib/fleet/vehicle-pages";

export default async function VehicleCard({ vehicle }) {
  const t = await getTranslations("Home.Fleet");
  const tv = await getTranslations("VehiclePage");
  // Every card opens its vehicle page (/fleet/{slug}, slug from Strapi).
  const slug = vehicleSlug(vehicle);
  const name = vehicle.nom_affiche || [vehicle.marque_vehicule, vehicle.modele_vehicule].filter(Boolean).join(" ");

  return (
    <Link
      href={`/fleet/${slug}`}
      className={`${styles.cardContainer} ${styles.cardLink}`}
      aria-label={tv("card_label", { name })}
    >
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
    </Link>
  );
}
