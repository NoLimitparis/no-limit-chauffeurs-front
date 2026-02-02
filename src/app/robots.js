export default function robots() {
  const SITE = process.env.SITE_URL ?? "http://nolimitchauffeur.com";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api", "/_next"],
    },
    sitemap: `${SITE}/sitemap.xml`,
  };
}
