import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PAGES } from "@/content/pages";
import { CONTACT, HEADLINE, HERO, PROCESS, SECURITY, SERVICES, SITE } from "@/content/site";
import { keepTogether } from "@/lib/typography";

/**
 * 소개서 원본. A4 다섯 쪽으로 인쇄해 public/taco-studio-brochure.pdf를 만듭니다(bun run brochure).
 * 문구는 site.ts와 pages.ts에서 읽으므로, 문구를 고치면 PDF도 다시 만들어 주세요.
 */
export const metadata: Metadata = {
  title: `소개서 | ${SITE.name}`,
  robots: { index: false, follow: false },
  alternates: { canonical: null },
};

const label = "text-[11px] font-medium text-[#8a5a00]";

function Sheet({ page, children }: { page: number; children: ReactNode }) {
  return (
    <div className="mx-auto mb-6 flex h-[297mm] w-[210mm] flex-col overflow-hidden bg-white px-[18mm] py-[17mm] text-[#262626] print:mb-0 print:break-after-page print:last:break-after-auto">
      <div className="min-h-0 flex-1">{children}</div>
      <p className="flex justify-between border-t border-[#ddd] pt-3 text-[10px] text-[#666]">
        <span>
          {SITE.name} · {SITE.domain}
        </span>
        <span>{page}</span>
      </p>
    </div>
  );
}

function Title({ eyebrow, children }: { eyebrow: string; children: string }) {
  return (
    <>
      <p className={label}>{eyebrow}</p>
      <h2 className="mt-2 font-display text-[25px] font-medium leading-[1.4] text-black">{keepTogether(children)}</h2>
    </>
  );
}

const onprem = PAGES.find((page) => page.slug === "onprem-ai")!;
const security = PAGES.find((page) => page.slug === "security")!;
const how = onprem.blocks.find((block) => block.id === "how");
const compare = onprem.blocks.find((block) => block.id === "compare");
const schedule = onprem.blocks.find((block) => block.id === "schedule");
const checklist = security.blocks.find((block) => block.id === "checklist");

export default function Brochure() {
  return (
    <main id="main" tabIndex={-1} className="outline-hidden bg-[#888] py-6 print:bg-white print:py-0">
      <style>{"@page { size: A4; margin: 0 } html, body { print-color-adjust: exact; -webkit-print-color-adjust: exact }"}</style>

      <div className="mx-auto mb-6 flex h-[297mm] w-[210mm] flex-col justify-between bg-[#0a0a0a] px-[18mm] py-[20mm] text-[#fafafa] print:mb-0 print:break-after-page">
        <p className="font-serif text-[22px] font-semibold">{SITE.name}</p>
        <div>
          <div className="mb-8 h-[3px] w-12 bg-[#e3b778]" />
          <h1 className="font-display text-[35px] font-normal leading-[1.45]">
            <span className="block">{HEADLINE[0]}</span>
            <span className="block text-[#d4d4d4]">{HEADLINE[1]}</span>
          </h1>
          <p className="mt-8 max-w-[135mm] text-[15px] leading-[1.85] text-[#d4d4d4]">{keepTogether(HERO.summary)}</p>
        </div>
        <div className="text-[13px] leading-[1.8] text-[#a3a3a3]">
          <p>{keepTogether(SITE.tagline)}</p>
          <p>{SITE.domain}</p>
        </div>
      </div>

      <Sheet page={2}>
        <Title eyebrow={SERVICES.eyebrow}>{SERVICES.title}</Title>
        <div className="mt-6 space-y-4">
          {SERVICES.cards.map((card) => (
            <div key={card.id} className="rounded-[4px] border border-[#ddd] p-[5mm]">
              <p className={label}>{card.code}</p>
              <h3 className="mt-0.5 text-[16px] font-bold text-black">{keepTogether(card.title)}</h3>
              <p className="mt-1.5 text-[12px] leading-[1.7]">{keepTogether(card.summary)}</p>
              <div className="mt-3 grid grid-cols-[1.35fr_1fr] gap-x-6">
                <ul className="list-disc space-y-0.5 pl-4 text-[11.5px] leading-[1.65] marker:text-[#999]">
                  {card.scope.map((item) => (
                    <li key={item}>{keepTogether(item)}</li>
                  ))}
                </ul>
                <dl className="grid grid-cols-[14mm_1fr] content-start gap-y-0.5 text-[11.5px] leading-[1.65]">
                  {card.terms.map((row) => (
                    <div key={row.term} className="contents">
                      <dt className="text-[#666]">{row.term}</dt>
                      <dd className="text-black">{keepTogether(row.value)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          ))}
        </div>
      </Sheet>

      <Sheet page={3}>
        {how?.kind === "steps" ? (
          <>
            <Title eyebrow="온프레미스 AI">{how.title}</Title>
            <p className="mt-3 text-[12.5px] leading-[1.75]">{keepTogether(how.lead ?? "")}</p>
            <ol className="mt-5 grid grid-cols-4 gap-3">
              {how.items.map((step, i) => (
                <li key={step.title} className="rounded-[4px] bg-[#f5f4f0] p-3.5">
                  <p className="font-mono text-[11px] text-[#8a5a00]">{String(i + 1).padStart(2, "0")}</p>
                  <p className="mt-1 text-[13px] font-bold text-black">{step.title}</p>
                  <p className="mt-1 text-[11px] leading-[1.65]">{keepTogether(step.body)}</p>
                </li>
              ))}
            </ol>
          </>
        ) : null}
        {compare?.kind === "compare" ? (
          <div className="mt-10">
            <Title eyebrow={compare.eyebrow}>{compare.title}</Title>
            <p className="mt-3 text-[12.5px] leading-[1.75]">{keepTogether(compare.lead ?? "")}</p>
            <table className="mt-4 w-full table-fixed text-left text-[12px] leading-[1.6]">
              <thead>
                <tr className="border-b border-black">
                  <th className="w-[24mm] py-2" />
                  {compare.columns.map((column) => (
                    <th key={column} className="py-2 pr-3 font-bold text-black">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compare.rows.map((row) => (
                  <tr key={row.term} className="border-b border-[#ddd] align-baseline">
                    <th className="py-2 font-normal text-[#666]">{row.term}</th>
                    {row.values.map((value) => (
                      <td key={value} className="py-2 pr-3">
                        {keepTogether(value)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
        {schedule?.kind === "grid" ? (
          <div className="mt-10">
            <Title eyebrow={schedule.eyebrow}>{schedule.title}</Title>
            <dl className="mt-4 grid grid-cols-2 gap-x-8 gap-y-3.5">
              {schedule.items.map((item) => (
                <div key={item.term}>
                  <dt className="text-[13px] font-bold text-black">{item.term}</dt>
                  <dd className="mt-0.5 text-[11.5px] leading-[1.7]">{keepTogether(item.description)}</dd>
                </div>
              ))}
            </dl>
          </div>
        ) : null}
      </Sheet>

      <Sheet page={4}>
        <Title eyebrow={SECURITY.eyebrow}>{SECURITY.title}</Title>
        <dl className="mt-5 grid grid-cols-2 gap-x-8 gap-y-4">
          {SECURITY.items.map((item) => (
            <div key={item.term}>
              <dt className="text-[13px] font-bold text-black">{item.term}</dt>
              <dd className="mt-1 text-[11.5px] leading-[1.7]">{keepTogether(item.description)}</dd>
            </div>
          ))}
        </dl>
        {checklist?.kind === "answers" ? (
          <div className="mt-9">
            <Title eyebrow={checklist.eyebrow}>{checklist.title}</Title>
            <div className="mt-4 grid grid-cols-2 gap-x-8 gap-y-4">
              {checklist.groups.map((group) => (
                <div key={group.title}>
                  <h3 className="border-b border-[#ddd] pb-1 text-[12.5px] font-bold text-black">{group.title}</h3>
                  <dl className="mt-1.5 space-y-1.5 text-[11px] leading-[1.55]">
                    {group.items.map((item) => (
                      <div key={item.question}>
                        <dt className="font-medium text-black">{keepTogether(item.question)}</dt>
                        <dd className="text-[#555]">{keepTogether(item.answer)}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </Sheet>

      <Sheet page={5}>
        <Title eyebrow={PROCESS.eyebrow}>{PROCESS.title}</Title>
        <ol className="mt-5 border-t border-[#ddd]">
          {PROCESS.steps.map((step, i) => (
            <li key={step.title} className="grid grid-cols-[10mm_38mm_1fr] items-baseline border-b border-[#ddd] py-3 text-[12px] leading-[1.7]">
              <span className="font-mono text-[11px] text-[#8a5a00]">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-[13px] font-bold text-black">{keepTogether(step.title)}</span>
              {step.tracks ? (
                <span>
                  {(["onprem", "custom", "sm"] as const).map((track) => (
                    <span key={track} className="block">
                      <span className="text-[#666]">{PROCESS.trackLabels[track]}: </span>
                      {step.tracks[track]}
                    </span>
                  ))}
                </span>
              ) : (
                <span>{keepTogether(step.body ?? "")}</span>
              )}
            </li>
          ))}
        </ol>
        <p className="mt-4 text-[11.5px] leading-[1.75] text-[#555]">{keepTogether(PROCESS.note)}</p>
        <div className="mt-12 rounded-[4px] bg-[#0a0a0a] p-[9mm] text-[#fafafa]">
          <p className="font-display text-[22px] font-medium">{CONTACT.title}</p>
          <p className="mt-2 text-[12.5px] leading-[1.75] text-[#d4d4d4]">{keepTogether(CONTACT.lead)}</p>
          <p className="mt-6 text-[15px] font-bold">
            <a href={`${SITE.url}/#contact`}>{SITE.domain}</a>
          </p>
          <p className="mt-1 text-[12px] text-[#a3a3a3]">{SITE.replyPromise}에 회신드립니다.</p>
        </div>
      </Sheet>
    </main>
  );
}
