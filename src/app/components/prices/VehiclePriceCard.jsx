import styles from "@/app/styles/prices/vehicle-price-card.module.css";
import { Noto_Serif_Display, Montserrat } from "next/font/google";
import Image from "next/image";
import { getTranslations } from "next-intl/server";

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["700"],
  preload: false,
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"],
  preload: false,
});

export default async function VehiclePriceCard({ vehicle }) {
  const t = await getTranslations("PricesPage");

  return (
    <div className={styles.cardContainer}>
      <h2 className={noto.className}>
        {vehicle.marque_vehicule && vehicle.marque_vehicule}
        <br />
        {vehicle.modele_vehicule}
      </h2>
      <div className={styles.infosVehicle}>
        <div className={styles.overlay}></div>
        <div
          className={styles.imageVehicle}
          style={{
            background: `url(${vehicle.image_vehicule.url})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className={styles.placesVehicle}>
            <span className={montserrat.className}>
              <Image
                src={"/fleet/place-icon.svg"}
                width={22}
                height={34}
                alt={t("alt_icon_places")}
              />
              {vehicle.nombre_places}
            </span>
            <span className={montserrat.className}>
              <Image
                src={"/fleet/bagage-icon.svg"}
                width={22}
                height={34}
                alt={t("alt_icon_bagages")}
              />
              {vehicle.nombre_bagages}
            </span>
          </div>
        </div>
        <div className={styles.pricesContainer}>
          <div className={`${styles.prices} ${montserrat.className}`}>
            <span>
              <p>{t("airport_transfer")}</p>
              {vehicle.prix_transfert_aeroport}€
            </span>
            <span>
              <p>{t("city_transfer")}</p>
              {vehicle.prix_transfert_ville}€
            </span>
            <span>
              <p>{t("car_at_disposal")}</p>
              {vehicle.prix_voiture_disposition}€/H
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
