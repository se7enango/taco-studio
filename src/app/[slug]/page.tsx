import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import { PageBlock } from "@/components/page-blocks";
import { ContactSection } from "@/components/sections/contact-section";
import { FaqList } from "@/components/sections/faq";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ButtonLink, FileLink } from "@/components/ui/links";
import { Eyebrow, Indented, pageColumn, Section } from "@/components/ui/section";
import { BROCHURE, findPage, PAGES } from "@/content/pages";
import { FAQ, SITE } from "@/content/site";
import { buildPageJsonLd, serializeJsonLd } from "@/lib/json-ld";
import { keepTogether, splitClauses } from "@/lib/typography";

type Props = { params: Promise<{ slug: string }> };

/** 목록에 없는 주소는 404로 보냅니다. */
export const dynamicParams = false;

export function generateStaticParams() {
  return PAGES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = findPage((await params).slug);
  if (!page) return {};
  const title = `${page.meta.title} | ${SITE.name}`;
  const { description } = page.meta;
  return {
    title,
    description,
    alternates: { canonical: `/${page.slug}` },
    openGraph: { title, description, url: `/${page.slug}`, siteName: SITE.name, locale: "ko_KR", type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function DetailPage({ params }: Props) {
  const page = findPage((await params).slug);
  if (!page) notFound();

  return (
    <>
      <SiteHeader current={page.slug} />
      <main id="main" tabIndex={-1} className="outline-hidden">
        <section id="top" aria-labelledby="page-title" className={`${pageColumn} py-16 md:py-24`}>
          <Eyebrow>{page.eyebrow}</Eyebrow>
          <h1
            id="page-title"
            className="mt-4 max-w-[22ch] font-display text-[clamp(1.875rem,1.2rem+3vw,3.25rem)] font-normal leading-[1.3] tracking-tight text-ink"
          >
            {splitClauses(page.title).map((clause, i) => (
              <Fragment key={clause}>
                {i > 0 ? " " : null}
                <span className="inline-block">{keepTogether(clause)}</span>
              </Fragment>
            ))}
          </h1>
          <p className="mt-6 max-w-[40rem] text-lg leading-[1.75] text-ink-body">{keepTogether(page.lead)}</p>
          <div data-print="hide" className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <ButtonLink cta={page.source} inquiry={page.inquiry} nda={page.slug === "security"} className="w-full sm:w-auto">
              {page.cta}
            </ButtonLink>
            <FileLink href={BROCHURE.href}>{BROCHURE.label}</FileLink>
          </div>
        </section>
        {page.blocks.map((block) => (
          <PageBlock key={block.id} block={block} />
        ))}
        {page.faq?.length ? (
          <Section id="faq" eyebrow={FAQ.eyebrow} title={FAQ.title}>
            <Indented className="mt-10">
              <FaqList items={page.faq} />
            </Indented>
          </Section>
        ) : null}
        <ContactSection type={page.inquiry} source={page.source} />
      </main>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildPageJsonLd(page)) }} />
    </>
  );
}
