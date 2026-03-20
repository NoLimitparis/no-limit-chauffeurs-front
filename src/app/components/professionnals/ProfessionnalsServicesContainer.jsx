import styles from "@/app/styles/professionnals/professionnals-services-container.module.css";
import { getTranslations } from "next-intl/server";
import { Noto_Serif_Display, Montserrat } from "next/font/google";
import ProfessionnalServiceCard from "./ProfessionnalServiceCard";

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["600"],
  preload: false,
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400"],
  preload: false,
});

export default async function ProfessionnalsServicesContainer() {
  const t = await getTranslations("Home.Professionnals");
  const tCards = await getTranslations("Home.ProfessionnalsCards");

  return (
    <section
      className={styles.professionalsServicesContainer}
      id="professionnals"
    >
      <div className={styles.title}>
        <h2 className={noto.className}>
          <i>{t("title")}</i>
        </h2>
        <span className={styles.separator}></span>
        <p className={montserrat.className}>{t("subtitle")}</p>
      </div>
      <div className={styles.professionalsServicesCardsContainer}>
        <ProfessionnalServiceCard
          background={"/professionnals/wedding-planners.jpg"}
          title={tCards("title_wedding_planners")}
          paragraph={tCards("description_wedding_planners")}
          label={tCards("label_button")}
          textButton={tCards("button_text_wedding_planners")}
          link={"/wedding-planners"}
        />
        <ProfessionnalServiceCard
          background={"/professionnals/event-organizers.jpg"}
          title={tCards("title_event_organizers")}
          paragraph={tCards("description_event_organizers")}
          label={tCards("label_button")}
          textButton={tCards("button_text_event_organizers")}
          link={"/event-organizers"}
        />
        <ProfessionnalServiceCard
          background={"/professionnals/travel-agencies.jpg"}
          title={tCards("title_travel_agencies")}
          paragraph={tCards("description_travel_agencies")}
          label={tCards("label_button")}
          textButton={tCards("button_text_travel_agencies")}
          link={"/travel_agencies"}
        />
        <ProfessionnalServiceCard
          background={"/professionnals/conciergeries.jpg"}
          title={tCards("title_conciergeries")}
          paragraph={tCards("description_conciergeries")}
          label={tCards("label_button")}
          textButton={tCards("button_text_conciergeries")}
          link={"/conciergeries"}
        />
      </div>
    </section>
  );
}
