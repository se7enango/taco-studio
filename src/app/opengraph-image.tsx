import { HEADLINE, SITE } from "@/content/site";
import { OG_SIZE, renderOgImage } from "@/lib/og-image";

export const alt = `${SITE.name} — ${HEADLINE.join(" ")}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOgImage(HEADLINE, `${SITE.name} · ${SITE.tagline}`);
}
