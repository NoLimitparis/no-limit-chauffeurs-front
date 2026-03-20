export const WeddingChauffeurSchema = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/countries`, {
    next: { revalidate: 3600 },
  });
  const data = await res.json();
  const countries = data.data;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Wedding Chauffeur Service",
    description:
      "Luxury wedding transportation with professional chauffeur. Bridal car service, guest shuttles, photo shoot transfers, and car decoration options with premium vehicles.",
    url: `${process.env.NEXT_PUBLIC_BASE_URL}/en/services/wedding-chauffeur`,
    serviceType: "Wedding Transportation",
    provider: {
      "@type": "Organization",
      name: "No Limit Chauffeur",
      url: `${process.env.NEXT_PUBLIC_BASE_URL}`,
    },
    areaServed: countries.map((country) => ({
      "@type": "Country",
      name: country.nom_pays,
    })),
  };
};
