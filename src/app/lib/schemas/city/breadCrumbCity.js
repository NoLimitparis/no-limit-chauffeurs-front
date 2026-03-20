export const generateBreadCrumbCity = (city) => {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://nolimitchauffeur.com/en",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: city.country.nom_pays,
        item: `https://nolimitchauffeur.com/en/${city.country.slug}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: city.nom_ville,
        item: `https://nolimitchauffeur.com/en/${city.country.slug}/${city.slug}`,
      },
    ],
  };
};
