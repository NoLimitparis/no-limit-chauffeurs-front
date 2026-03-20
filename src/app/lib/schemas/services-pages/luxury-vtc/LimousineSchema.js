export const LimousineSchema = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/countries`, {
    next: { revalidate: 3600 },
  });
  const data = await res.json();
  const countries = data.data;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Limousine Service",
    description:
      "On-demand luxury limousine service with professional chauffeur. Executive sedans, premium SUVs, and VIP transportation for business, events, and special occasions.",
    url: `${process.env.NEXT_PUBLIC_BASE_URL}/en/services/luxury-vtc`,
    serviceType: "Limousine Service",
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
