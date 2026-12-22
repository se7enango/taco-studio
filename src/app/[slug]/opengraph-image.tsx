import { findPage, PAGES } from "@/content/pages";
import { HEADLINE, SITE } from "@/content/site";
import { OG_SIZE, renderOgImage } from "@/lib/og-image";

export const alt = `${SITE.name} — ${SITE.tagline}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return PAGES.map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const page = findPage((await params).slug);
  return renderOgImage(page ? [page.title] : HEADLINE, page ? `${SITE.name} · ${page.meta.title}` : SITE.name);
}
