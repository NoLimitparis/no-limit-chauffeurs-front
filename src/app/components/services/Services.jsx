import styles from "@/app/styles/services/services.module.css";
import { getTranslations } from "next-intl/server";
import { Noto_Serif_Display, Montserrat } from "next/font/google";
import Image from "next/image";
import ServiceCard from "./ServiceCard";
import { getStartingPrices } from "@/app/lib/pricing/rates";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"],
  preload: false,
});

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["400", "700"],
  preload: false,
});

export default async function Services({ variant, finalData }) {
  const t = await getTranslations("Home.Services");
  const tCards = await getTranslations("Home.ServicesCards");
  const prices = variant === "pricing" ? getStartingPrices() : {};

  return (
    <section
      className={styles.services}
      id="services"
      style={
        variant === "country" || variant === "city" || variant === "pricing"
          ? { background: "#000" }
          : {
              background: "url('/services/background-services.avif')",
              backgroundPosition: "center",
              backgroundSize: "cover",
            }
      }
    >
      <div className={styles.servicesContainer}>
        <div className={styles.title}>
          <h2 className={noto.className}>
            <i>
              {variant === "country"
                ? t("title_country", { country: finalData.nom_pays })
                : variant === "city"
                  ? t("title_city", {
                      cityName: finalData.nom_ville,
                      citySlogan: finalData.slogan_ville,
                    })
                  : variant === "pricing"
                    ? t("title_pricing")
                    : t("title")}
            </i>
          </h2>
          <Image
            src={"/separator.svg"}
            width={118}
            height={1}
            alt="separator"
          />
          <p className={montserrat.className}>
            {variant === "country"
              ? t("subtitle_country", { country: finalData.nom_pays })
              : variant === "city"
                ? t("subtitle_city", { cityName: finalData.nom_ville })
                : variant === "pricing"
                  ? t("subtitle_pricing")
                  : t("subtitle")}
          </p>
        </div>
        <div className={styles.servicesCardsContainer}>
          <ServiceCard
            icon={"/services/airport-transfer.svg"}
            width={101}
            height={95}
            alt={tCards("AirportTransfer.alt")}
            title={tCards("AirportTransfer.title")}
            description={
              variant === "country"
                ? tCards("AirportTransfer.description_country", {
                    country: finalData.nom_pays,
                  })
                : variant === "city"
                  ? tCards("AirportTransfer.description_city", {
                      cityName: finalData.nom_ville,
                    })
                  : variant === "pricing"
                    ? tCards("AirportTransfer.description_pricing", prices)
                    : tCards("AirportTransfer.description")
            }
            cta={tCards("AirportTransfer.button_cta")}
            link={
              variant === "city"
                ? `/${finalData.country.slug}/${finalData.slug}/services/airport-transfer`
                : "/services/airport-transfer"
            }
          />

          <ServiceCard
            icon={"/services/hourly-chauffeur-service.svg"}
            width={101}
            height={95}
            alt={tCards("HourlyChauffeurService.alt")}
            title={tCards("HourlyChauffeurService.title")}
            description={
              variant === "country"
                ? tCards("HourlyChauffeurService.description_country", {
                    countryAdjective: finalData.adjectif_pays,
                  })
                : variant === "city"
                  ? tCards("HourlyChauffeurService.description_city", {
                      cityName: finalData.nom_ville,
                    })
                  : variant === "pricing"
                    ? tCards("HourlyChauffeurService.description_pricing", prices)
                    : tCards("HourlyChauffeurService.description")
            }
            cta={tCards("HourlyChauffeurService.button_cta")}
            link={
              variant === "city"
                ? `/${finalData.country.slug}/${finalData.slug}/services/hourly-chauffeur`
                : "/services/hourly-chauffeur"
            }
          />

          <ServiceCard
            icon={"/services/private-chauffeur.svg"}
            width={101}
            height={95}
            alt={tCards("PrivateChauffeur.alt")}
            title={tCards("PrivateChauffeur.title")}
            description={
              variant === "country"
                ? tCards("PrivateChauffeur.description_country", {
                    countryAdjective: finalData.adjectif_pays,
                  })
                : variant === "city"
                  ? tCards("PrivateChauffeur.description_city", {
                      cityName: finalData.nom_ville,
                    })
                  : variant === "pricing"
                    ? tCards("PrivateChauffeur.description_pricing", prices)
                    : tCards("PrivateChauffeur.description")
            }
            cta={tCards("PrivateChauffeur.button_cta")}
            link={
              variant === "city"
                ? `/${finalData.country.slug}/${finalData.slug}/services/private-chauffeur`
                : "/services/private-chauffeur"
            }
          />

          <ServiceCard
            icon={"/services/luxury-vtc-service.svg"}
            width={140}
            height={95}
            alt={tCards("LuxuryVtcService.alt")}
            title={tCards("LuxuryVtcService.title")}
            description={
              variant === "country"
                ? tCards("LuxuryVtcService.description_country", {
                    countryAdjective: finalData.adjectif_pays,
                    country: finalData.nom_pays,
                  })
                : variant === "city"
                  ? tCards("LuxuryVtcService.description_city", {
                      cityName: finalData.nom_ville,
                    })
                  : variant === "pricing"
                    ? tCards("LuxuryVtcService.description_pricing", prices)
                    : tCards("LuxuryVtcService.description")
            }
            cta={tCards("LuxuryVtcService.button_cta")}
            link={
              variant === "city"
                ? `/${finalData.country.slug}/${finalData.slug}/services/luxury-vtc`
                : "/services/luxury-vtc"
            }
          />

          <ServiceCard
            icon={"/services/wedding-chauffeur.svg"}
            width={101}
            height={95}
            alt={tCards("WeddingChauffeur.alt")}
            title={tCards("WeddingChauffeur.title")}
            description={
              variant === "country"
                ? tCards("WeddingChauffeur.description_country", {
                    countryAdjective: finalData.adjectif_pays,
                  })
                : variant === "city"
                  ? tCards("WeddingChauffeur.description_city", {
                      cityName: finalData.nom_ville,
                    })
                  : variant === "pricing"
                    ? tCards("WeddingChauffeur.description_pricing", prices)
                    : tCards("WeddingChauffeur.description")
            }
            cta={tCards("WeddingChauffeur.button_cta")}
            link={
              variant === "city"
                ? `/${finalData.country.slug}/${finalData.slug}/services/wedding-chauffeur`
                : "/services/wedding-chauffeur"
            }
          />

          <ServiceCard
            icon={"/services/armored-vehicles.svg"}
            width={130}
            height={95}
            alt={tCards("ArmoredVehicles.alt")}
            title={tCards("ArmoredVehicles.title")}
            description={
              variant === "country"
                ? tCards("ArmoredVehicles.description_country", {
                    country: finalData.nom_pays,
                  })
                : variant === "city"
                  ? tCards("ArmoredVehicles.description_city", {
                      cityName: finalData.nom_ville,
                    })
                  : variant === "pricing"
                    ? tCards("ArmoredVehicles.description_pricing")
                    : tCards("ArmoredVehicles.description")
            }
            cta={tCards("ArmoredVehicles.button_cta")}
            link={"/services/armored-vehicles"}
          />
        </div>
      </div>
    </section>
  );
}
