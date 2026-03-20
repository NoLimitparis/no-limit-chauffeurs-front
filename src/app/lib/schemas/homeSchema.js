export const generateHomeSchema = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/countries`, {
    next: { revalidate: 3600 },
  });
  const data = await res.json();
  const countries = data.data;
  return {
    "@context": "https://schema.org",
    "@type": "TaxiService",
    name: "No Limit Chauffeur",
    description:
      "Luxury private chauffeur and limousine service across Europe. Bespoke airport transfers, hourly chauffeur, wedding transport, and executive car service.",
    url: "https://nolimitchauffeur.com",
    logo: "https://nolimitchauffeur.com/logo.svg",
    image: "https://nolimitchauffeur.com/logo.svg",
    telephone: "+33668365418",
    email: "contact@nolimitchauffeur.com",
    priceRange: "$$$$",
    currenciesAccepted: "EUR, GBP, CHF",
    paymentAccepted: "Credit Card, Bank Transfer",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    areaServed: countries.map((country) => ({
      "@type": "Country",
      name: country.nom_pays,
    })),

    location: [
      {
        "@type": "Place",
        name: "No Limit Chauffeur - Paris",
        address: {
          "@type": "PostalAddress",
          streetAddress: "5 Rue Guy De Maupassant",
          addressLocality: "Paris",
          postalCode: "75016",
          addressRegion: "Ile-de-France",
          addressCountry: "FR",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 48.86278,
          longitude: 2.2733182,
        },
      },
      {
        "@type": "Place",
        name: "No Limit Chauffeur - French Riviera",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Le Forum, 33 boulevard du General Leclerc",
          addressLocality: "Beausoleil",
          postalCode: "06240",
          addressRegion: "Provence-Alpes-Cote d'Azur",
          addressCountry: "FR",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 43.7430785,
          longitude: 7.4268728,
        },
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Chauffeur Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Airport Transfer",
            url: "https://nolimitchauffeur.com/en/services/airport-transfer",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Hourly Chauffeur Service",
            url: "https://nolimitchauffeur.com/en/services/hourly-chauffeur",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Private Chauffeur",
            url: "https://nolimitchauffeur.com/en/services/private-chauffeur",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Limousine Service",
            url: "https://nolimitchauffeur.com/en/services/luxury-vtc",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Wedding Chauffeur",
            url: "https://nolimitchauffeur.com/en/services/wedding-chauffeur",
          },
        },
      ],
    },
  };
};
