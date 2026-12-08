import JsonLd from "@/app/components/JsonLd/JsonLd";
import { sitemapPageJsonLd } from "@/app/lib/structured-data/pages/legal";
import sitemap from "@/app/sitemap";
import Link from "next/link";

export default async function SitemapPage() {
  const jsonLd = sitemapPageJsonLd();

  const urls = await sitemap();

  return (
    <>
      <JsonLd data={jsonLd} />
      <main className="container">
        <h1>HTML Sitemap</h1>

        <ul>
          {urls.map((page) => (
            <li key={page.url}>
              <Link href={page.url.replace(process.env.SITE_URL, "")}>
                {page.url.replace(process.env.SITE_URL, "")}
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
