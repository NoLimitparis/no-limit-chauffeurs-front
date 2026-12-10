import { notFound } from "next/navigation";
import Image from "next/image";
import { getLocale } from "next-intl/server";
import { Montserrat, Noto_Serif_Display } from "next/font/google";
import { Link } from "@/i18n/nvavigation";
import JsonLd from "@/app/components/JsonLd/JsonLd";
import VehicleGallery from "@/app/components/fleet/VehicleGallery";
import PricingDownloads from "@/app/components/pricing/PricingDownloads";
import {
  formatEuro,
  minimumHours,
  VEHICLES,
  EXTRA_KILOMETRE_RATES,
  INCLUDED_KM_PER_HOUR,
} from "@/app/lib/pricing/rates";
import {
  VEHICLE_PAGES,
  getVehiclePage,
  getParisPrices,
  getFleetData,
} from "@/app/lib/fleet/vehicle-pages";
import styles from "@/app/styles/fleet/vehicle-page.module.css";

export const revalidate = 3600;

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["700"],
  style: ["italic"],
  preload: false,
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  preload: false,
});

const WHATSAPP = "https://wa.link/capvtd";

// Keep "S-Class", "E-Class"… on one line (non-breaking hyphen).
const keepTogether = (name) => name.replace(/-Class/g, "\u2011Class");

export function generateStaticParams() {
  return VEHICLE_PAGES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = getVehiclePage(slug);
  if (!page) return {};
  const locale = await getLocale();
  const prices = getParisPrices(page);
  const from = prices ? ` Airport transfers from ${formatEuro(prices.transfer)}, VAT included.` : "";

  return {
    title: `${page.name} with Chauffeur in Paris | No Limit Chauffeur`,
    description: `${page.name} with a professional chauffeur in Paris and across Europe. ${page.tagline}${from}`,
    alternates: {
      canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/${locale}/fleet/${slug}`,
    },
  };
}

function Stat({ value, label }) {
  return (
    <div className={styles.stat}>
      <span className={noto.className}>{value}</span>
      <small>{label}</small>
    </div>
  );
}

export default async function VehiclePage({ params }) {
  const { slug } = await params;
  const page = getVehiclePage(slug);
  if (!page) notFound();

  const locale = await getLocale();
  const fleet = await getFleetData(locale);
  const data = fleet[slug];
  const prices = getParisPrices(page);
  const rateVehicle = VEHICLES.find((v) => v.id === page.rateId);
  const kmRate = rateVehicle ? EXTRA_KILOMETRE_RATES[VEHICLES.indexOf(rateVehicle)] : null;
  const minHours = rateVehicle ? minimumHours({}, rateVehicle) : null;
  const photos = [
    { src: data.image, alt: `${page.name} with chauffeur, No Limit Chauffeur` },
    ...page.gallery.map((src, i) => ({ src, alt: `${page.name}, photo ${i + 2}` })),
  ];
  const others = VEHICLE_PAGES.filter((v) => v.slug !== slug);

  const base = process.env.NEXT_PUBLIC_BASE_URL ?? "https://nolimitchauffeur.com";
  const pageUrl = `${base}/${locale}/fleet/${slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: `${page.name} with chauffeur`,
        serviceType: "Chauffeur service",
        description: page.intro,
        url: pageUrl,
        image: data.image,
        provider: { "@type": "Organization", name: "No Limit Chauffeur", url: base },
        areaServed: [{ "@type": "City", name: "Paris" }, { "@type": "Place", name: "Europe" }],
        ...(prices && {
          offers: {
            "@type": "Offer",
            price: prices.transfer,
            priceCurrency: "EUR",
            description: "Airport transfer in Paris, starting price, VAT included",
          },
        }),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${base}/${locale}` },
          { "@type": "ListItem", position: 2, name: page.name, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <main className={`${styles.page} ${montserrat.className}`}>
        <section className={styles.hero}>
          <div className={styles.heroIn}>
            <div className={styles.heroText}>
              <p className={styles.category}>{page.category}</p>
              <h1 className={noto.className}>{keepTogether(page.name)}</h1>
              <p className={styles.tagline}>{page.tagline}</p>
              <Image className={styles.sep} src="/separator.svg" width={118} height={1} alt="" />
              <div className={styles.stats}>
                <Stat value={data.seats} label="passengers" />
                <Stat value={data.luggage} label="suitcases" />
                <Stat value={1} label="professional chauffeur" />
              </div>
              <div className={styles.ctas}>
                <Link className={styles.btn} href="/contact">
                  Book this vehicle
                </Link>
                <a className={`${styles.btn} ${styles.ghost}`} href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                  WhatsApp us
                </a>
              </div>
            </div>
            <VehicleGallery photos={photos} name={page.name} />
          </div>
        </section>

        <section className={styles.about}>
          <div className={styles.aboutIn}>
            <div>
              <h2 className={noto.className}>The {page.name.replace(/^Mercedes-(Benz|Maybach) /, "")} experience</h2>
              <p>{page.intro}</p>
              {data.description && <p>{data.description}</p>}
              <p>
                Your chauffeur opens the door, takes care of your luggage, adapts to your pace and
                waits for you between appointments. Every journey is handled with discretion, from
                the first message to the drop-off.
              </p>
            </div>
            <div className={styles.idealFor}>
              <h3>Ideal for</h3>
              <ul>
                {page.idealFor.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <h3 className={styles.onBoard}>On board</h3>
              <ul>
                {page.equipment.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className={styles.mayVary}>Equipment may vary from one vehicle to another. Tell us about any specific need when you book.</p>
            </div>
          </div>
        </section>

        <section className={styles.glance}>
          <div className={styles.in}>
            <h2 className={noto.className}>At a glance</h2>
            <div className={styles.glanceGrid}>
              {prices ? (
                <>
                  <div>
                    <small>Paris airport transfer from</small>
                    <strong className={noto.className}>{formatEuro(prices.transfer)}</strong>
                    <p>CDG, Orly or Le Bourget, VAT included</p>
                  </div>
                  <div>
                    <small>Hourly service from</small>
                    <strong className={noto.className}>{formatEuro(prices.hourly)}<span>/hour</span></strong>
                    <p>Minimum {minHours} hours, {INCLUDED_KM_PER_HOUR} km included per hour</p>
                  </div>
                  <div>
                    <small>Extra kilometre</small>
                    <strong className={noto.className}>€{kmRate.toFixed(2)}</strong>
                    <p>Beyond the kilometres included, VAT included</p>
                  </div>
                </>
              ) : (
                <div className={styles.wide}>
                  <small>Rates</small>
                  <strong className={noto.className}>On request</strong>
                  <p>Tell us your group size, dates and itinerary: we send you a tailored quote.</p>
                </div>
              )}
              <div>
                <small>Airport transfers include</small>
                <p>Meet and greet with a name sign, flight tracking and 60 minutes of waiting after actual landing.</p>
              </div>
            </div>
            <p className={styles.glanceNote}>
              Prices for Paris. Other cities and countries on our <Link href="/pricing">pricing page</Link>.
            </p>
            <PricingDownloads variant="quote" />
          </div>
        </section>

        <section className={styles.steps}>
          <div className={styles.in}>
            <h2 className={noto.className}>Book in three steps</h2>
            <ol>
              <li>
                <span className={noto.className}>1</span>
                <h3>Send your request</h3>
                <p>Dates, addresses and number of passengers, by form or WhatsApp.</p>
              </li>
              <li>
                <span className={noto.className}>2</span>
                <h3>Receive your proposal</h3>
                <p>We confirm the vehicle, the price and every detail of your journey.</p>
              </li>
              <li>
                <span className={noto.className}>3</span>
                <h3>Meet your chauffeur</h3>
                <p>On the day, your chauffeur is waiting for you, on time.</p>
              </li>
            </ol>
            <div className={styles.ctasCenter}>
              <Link className={styles.btn} href="/contact">
                Book the {page.name.replace(/^Mercedes-(Benz|Maybach) /, "")}
              </Link>
              <a className={`${styles.btn} ${styles.ghost}`} href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                WhatsApp us
              </a>
            </div>
          </div>
        </section>

        <section className={styles.others}>
          <div className={styles.in}>
            <h2 className={noto.className}>Our other vehicles</h2>
            <div className={styles.otherGrid}>
              {others.map((v) => (
                <Link key={v.slug} href={`/fleet/${v.slug}`} className={styles.otherCard}>
                  <div className={styles.otherPic} style={{ backgroundImage: `url('${fleet[v.slug].image}')` }} />
                  <div className={styles.otherBody}>
                    <small>{v.category}</small>
                    <h3>{keepTogether(v.name)}</h3>
                    <p>
                      {fleet[v.slug].seats} passengers · {fleet[v.slug].luggage} suitcases
                    </p>
                    <span className={styles.discover}>Discover →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
