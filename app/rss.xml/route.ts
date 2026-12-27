import { getSiteName, listPublicPosts } from "@/lib/db/queries";

function escapeXml(s: string): string {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/** RSS 피드. SpecialPage 배정 포스트는 listPublicPosts에서 이미 제외됨 (스펙 8장) */
export const dynamic = "force-dynamic";

export async function GET() {
  const origin = process.env.SITE_URL ?? "https://blog.9um4.com";
  const [posts, siteName] = await Promise.all([listPublicPosts(), getSiteName()]);

  const items = posts
    .map(
      (p) => `    <item>
      <title>${escapeXml(p.title)}</title>
      <link>${origin}/${p.slug}</link>
      <guid>${origin}/${p.slug}</guid>
      <pubDate>${p.createdAt.toUTCString()}</pubDate>
    </item>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(siteName)}</title>
    <link>${origin}</link>
    <description>개인 블로그</description>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
