export const generateBreadCrumbService = (service) => {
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
        name: "Services",
        item: "https://nolimitchauffeur.com/en/services",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: service.name,
        item: service.canonical,
      },
    ],
  };
};
