export const generateBreadCrumbCountry = (country) => {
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
        name: country.nom_pays,
        item: `https://nolimitchauffeur.com/en/${country.slug}`,
      },
    ],
  };
};
