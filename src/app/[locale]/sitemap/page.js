import sitemap from "@/app/sitemap";
import Link from "next/link";

export default async function SitemapPage() {
  const urls = await sitemap();

  return (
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
  );
}
