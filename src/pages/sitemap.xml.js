import { getCollection } from "astro:content";
import navData from "@data/navData.json";

const SITE = "https://elementjob.com";

function loc(path) {
  const clean = path.startsWith("/") ? path : `/${path}`;
  const withSlash = clean.endsWith("/") ? clean : `${clean}/`;
  return `${SITE}${withSlash === "//" ? "/" : withSlash}`;
}

export async function GET() {
  const posts = await getCollection("blog");
  const diensten =
    navData.find((entry) => entry.key === "Diensten")?.children ?? [];

  const urls = [
    "/",
    "/about/",
    "/contact/",
    "/blog/",
    "/diensten/",
    ...diensten.map((item) => item.url),
    ...posts.map((post) => `/blog/${post.slug}/`),
  ];

  const unique = [...new Set(urls.map((url) => loc(url)))];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${unique
  .map(
    (url) => `  <url>
    <loc>${url}</loc>
  </url>`
  )
  .join("\n")}
</urlset>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
