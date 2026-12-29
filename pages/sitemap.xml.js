import { blogsData } from "@/data/blogsData";
import { categoryData } from "@/data/categoryData";
import { database } from "@/lib/recruitment/server.mjs";

const SITE_URL = "https://www.prantoardi.com";

const STATIC_PATHS = [
  "/",
  "/about",
  "/category",
  "/products",
  "/preOrder",
  "/gallery",
  "/location",
  "/blogs",
  "/book-now",
  "/career-opportunities",
  "/contact",
  "/recruitment-privacy",
];

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export default function Sitemap() {
  return null;
}

export async function getServerSideProps({ res }) {
  const urls = [
    ...STATIC_PATHS.map((path) => ({
      loc: `${SITE_URL}${path === "/" ? "" : path}`,
      priority: path === "/" ? "1.0" : "0.8",
    })),
    ...categoryData.category.map((item) => ({
      loc: `${SITE_URL}/category/${item.slug}`,
      priority: "0.8",
    })),
    ...blogsData.blogs.map((item) => ({
      loc: `${SITE_URL}/blogs/${item.slug}`,
      priority: "0.7",
    })),
  ];

  try {
    const { rows } = await database().query(
      "select id, created_at from public.recruitment_open_jobs order by created_at desc",
    );
    for (const job of rows) {
      urls.push({
        loc: `${SITE_URL}/career-opportunities/${job.id}`,
        lastmod: job.created_at ? new Date(job.created_at).toISOString().slice(0, 10) : undefined,
        priority: "0.7",
      });
    }
  } catch {
    // Keep sitemap operational even if database is temporarily unreachable.
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (entry) => `  <url>
    <loc>${escapeXml(entry.loc)}</loc>${entry.lastmod ? `\n    <lastmod>${escapeXml(entry.lastmod)}</lastmod>` : ""}
    <priority>${entry.priority}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>`;

  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
  res.write(xml);
  res.end();

  return { props: {} };
}
