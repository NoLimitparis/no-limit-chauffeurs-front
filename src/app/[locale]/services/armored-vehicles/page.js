import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Montserrat, Noto_Serif_Display } from "next/font/google";
import { Link } from "@/i18n/nvavigation";
import JsonLd from "@/app/components/JsonLd/JsonLd";
import ArmoredFleet from "@/app/components/armored-vehicles/ArmoredFleet";
import { ARMORED_FLEET, withVat } from "@/app/lib/armored-vehicles/fleet";
import styles from "@/app/styles/services-page/armored-vehicles.module.css";

export const revalidate = 3600;

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["700"],
  style: ["italic"],
  preload: false,
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  preload: false,
});

const PATH = "/services/armored-vehicles";

export async function generateMetadata() {
  const t = await getTranslations("Services.Armored_Vehicles");
  const locale = await getLocale();

  return {
    title: t("metadata.metatitle"),
    description: t("metadata.metadescription"),
    alternates: {
      canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/${locale}${PATH}`,
    },
  };
}

async function armoredJsonLd(locale, t) {
  const base = process.env.NEXT_PUBLIC_BASE_URL ?? "https://nolimitchauffeur.com";
  const pageUrl = `${base}/${locale}${PATH}`;
  const prices = ARMORED_FLEET.map((car) => withVat(car.rates[0]));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: t("metadata.breadcrumb"),
        serviceType: "Armored chauffeur service",
        description: t("metadata.metadescription"),
        url: pageUrl,
        provider: { "@type": "Organization", name: "No Limit Chauffeur", url: base },
        areaServed: [{ "@type": "City", name: "Paris" }, { "@type": "Place", name: "Europe" }],
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "EUR",
          lowPrice: Math.min(...prices),
          highPrice: Math.max(...prices),
          offerCount: ARMORED_FLEET.length,
          unitText: "day",
          priceSpecification: {
            "@type": "PriceSpecification",
            priceCurrency: "EUR",
            valueAddedTaxIncluded: true,
          },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${base}/${locale}` },
          { "@type": "ListItem", position: 2, name: t("metadata.breadcrumb"), item: pageUrl },
        ],
      },
    ],
  };
}

export default async function ArmoredVehiclesPage() {
  const t = await getTranslations("Services.Armored_Vehicles");
  const locale = await getLocale();
  const jsonLd = await armoredJsonLd(locale, t);

  return (
    <>
      <JsonLd data={jsonLd} />
      <main className={`${styles.page} ${montserrat.className}`}>
        <section className={styles.hero}>
          <div className={styles.heroIn}>
            <div>
              <h1 className={noto.className}>Armored vehicles</h1>
              <p className={styles.sub}>with a security-trained chauffeur</p>
              <Image className={styles.sep} src="/separator.svg" width={118} height={1} alt="" />
              <p className={styles.intro}>
                For embassies, diplomatic delegations, heads of state, executives and their
                security teams, No Limit Chauffeur provides certified armored cars in Paris and
                across Europe. Each vehicle comes with a chauffeur trained in executive protection
                driving, for days, weeks or a full month.
              </p>
              <div className={styles.ctas}>
                <Link className={styles.btn} href="/contact">
                  Request your personalized quote
                </Link>
                <a className={`${styles.btn} ${styles.ghost}`} href="#fleet">
                  See the fleet and rates
                </a>
              </div>
              <div className={styles.facts}>
                <span><b>6</b> armored vehicles</span>
                <span>Protection from <b>B6</b> to <b>VR10</b></span>
                <span><b>24/7</b> availability</span>
              </div>
            </div>
            <figure className={styles.photo}>
              <Image
                src="/pages-services/armored-vehicles/hero-paris.webp"
                alt="Black armored Dodge Nitro parked on a Paris avenue near the Eiffel Tower"
                fill
                priority
                sizes="(max-width: 900px) 100vw, 45vw"
              />
              <span>Dodge Nitro R/T · armored B6/B7 · Paris</span>
            </figure>
          </div>
        </section>

        <section className={styles.fleet} id="fleet">
          <div className={styles.in}>
            <div className={styles.head}>
              <h2 className={noto.className}>Our armored fleet</h2>
              <p>
                Daily rate based on 12 hours of disposal, chauffeur included, VAT included.
                Choose the protection level your security team requires.
              </p>
            </div>
            <ArmoredFleet />
          </div>
        </section>

        <section className={styles.cond} aria-label="Conditions">
          <div className={styles.condIn}>
            <div>
              <h3>12 hours disposal</h3>
              <p>Each daily rate covers the vehicle and its chauffeur for 12 hours. Extra hours are billed per vehicle.</p>
            </div>
            <div>
              <h3>200 km per day included</h3>
              <p>Additional kilometres are charged at the rate shown for each vehicle.</p>
            </div>
            <div>
              <h3>Accommodation and catering</h3>
              <p>Chauffeur accommodation and meals are charged in addition, at cost.</p>
            </div>
            <div>
              <h3>Paris, Europe and beyond</h3>
              <p>Missions across France and Europe through our network. Ask us for any destination.</p>
            </div>
          </div>
        </section>

        <section className={styles.embassies} id="embassies">
          <div className={styles.in}>
            <div className={styles.head}>
              <h2 className={noto.className}>For embassies and security teams</h2>
              <Image className={styles.sepCenter} src="/separator.svg" width={118} height={1} alt="" />
              <p>
                Official visits, delegations, summits or long stays: we work with embassies,
                diplomatic missions and close-protection companies who need armored transport
                they can rely on.
              </p>
            </div>
            <ul className={styles.embassyList}>
              <li>
                <b>Official visits and delegations</b>
                One vehicle or a full convoy, in Paris and across Europe, for a day or several
                weeks.
              </li>
              <li>
                <b>Strict confidentiality</b>
                Itineraries, passenger names and schedules stay between your team and ours.
              </li>
              <li>
                <b>Working with your protocol</b>
                Our chauffeurs follow your security officers&apos; instructions and plan routes
                with them.
              </li>
              <li>
                <b>Weekly and monthly rates</b>
                Long-term rates for missions and residences, with a single point of contact.
              </li>
            </ul>
            <div className={styles.embassyCta}>
              <Link className={styles.btn} href="/contact">
                Contact our team for embassies
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.safety}>
          <div className={styles.glass}>
            <h2 className={noto.className}>
              Your safety, handled by a<br />security-trained chauffeur
            </h2>
            <Image src="/separator.svg" width={118} height={1} alt="" />
            <p>
              Our chauffeurs have completed specialized training in{" "}
              <strong>executive protection driving</strong>, mastering defensive and anticipatory
              techniques to keep total control in every situation. They{" "}
              <strong>combine security awareness with the calm</strong> precision of a
              professional chauffeur, for a smooth, discreet and reassuring journey.
            </p>
            <ul>
              <li><b>Discretion</b>Low-profile vehicles and chauffeurs who know how to stay unnoticed.</li>
              <li><b>Coordination</b>We work alongside your close-protection officers and plan routes with them.</li>
              <li><b>Bodyguards on request</b>Add bodyguards and a greeter to your armored vehicle booking.</li>
            </ul>
          </div>
        </section>

        <section className={styles.quote} id="quote">
          <h2 className={noto.className}>Plan your secure journey</h2>
          <p>
            Tell us the dates, the city and the protection level you need. We reply quickly with a
            tailored proposal, in complete confidentiality.
          </p>
          <Link className={styles.btn} href="/contact">
            Request your personalized quote
          </Link>
          <p className={styles.alt}>
            Or call us 24/7 on <a href="tel:+33668365418">+33 6 68 36 54 18</a> ·{" "}
            <a href="mailto:contact@nls.cab">contact@nls.cab</a> ·{" "}
            <a href="https://wa.link/capvtd">WhatsApp</a>
          </p>
          <p className={styles.notes}>
            Prices in euros, VAT included (20%). Daily rates for 12 hours of disposal with 200 km per day included.
            Extra hours, extra kilometres, chauffeur accommodation and catering are charged in
            addition. Vehicles subject to availability.
          </p>
        </section>
      </main>
    </>
  );
}
