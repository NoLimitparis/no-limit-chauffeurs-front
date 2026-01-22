import styles from "@/app/styles/services-page/subHero/subHero.module.css";
import { Noto_Serif_Display, Montserrat } from "next/font/google";

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["600"],
  style: ["italic"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700", "400"],
});

export default function SubHero({ title, t, variant, city }) {

  let paragraph;

  if(variant === "city"){

    paragraph = t.rich('Hero.paragraph_city',{

      cityName : 

    })

  } 



  return (
    <section className={styles.subHeroContainer}>
      <div className={styles.paragraphContainer}>
        <h2 className={noto.className}>{title && title}</h2>
        <span className={styles.separator} />
        <p>{paragraph && paragraph}</p>
      </div>
    </section>
  );
}
