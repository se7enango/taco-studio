import type { Block } from "@/content/pages";
import { Fragment } from "react";
import { PortalMock } from "@/components/sections/preview";
import { DataFlowDiagram } from "@/components/sections/security";
import { Arrow } from "@/components/ui/links";
import { Indented, labelClass, Section } from "@/components/ui/section";
import { keepTogether } from "@/lib/typography";

type Of<K extends Block["kind"]> = Extract<Block, { kind: K }>;

function Note({ children }: { children?: string }) {
  return children ? <p className="mt-8 max-w-[38rem] text-[15px] leading-[1.7] text-ink-muted">{keepTogether(children)}</p> : null;
}

function Grid({ items }: Of<"grid">) {
  return (
    <dl className="grid gap-x-10 border-t border-line sm:grid-cols-2">
      {items.map((item) => (
        <div key={item.term} className="border-b border-line py-6">
          <dt className="text-[17px] font-semibold leading-normal text-ink">{keepTogether(item.term)}</dt>
          <dd className="mt-2 text-[15px] leading-[1.75] text-ink-body">{keepTogether(item.description)}</dd>
        </div>
      ))}
    </dl>
  );
}

function Steps({ items }: Of<"steps">) {
  return (
    <ol className="border-t border-line">
      {items.map((step, i) => (
        <li key={step.title} className="grid grid-cols-[2.5rem_1fr] items-baseline border-b border-line py-5 sm:grid-cols-[2.5rem_10rem_1fr]">
          <span aria-hidden="true" className="font-mono text-[13px] text-accent">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="text-[17px] font-semibold leading-normal text-ink">{keepTogether(step.title)}</h3>
          <p className="col-start-2 mt-1 text-[15px] leading-[1.75] text-ink-body sm:col-start-3 sm:mt-0">{keepTogether(step.body)}</p>
        </li>
      ))}
    </ol>
  );
}

/** 휴대폰에서는 표를 옆으로 밀지 않아도 되도록, 항목마다 두 값을 위아래로 쌓습니다. */
function Compare({ columns, rows, note, title }: Of<"compare">) {
  return (
    <>
      <table className="block w-full text-left text-[15px] leading-[1.65] sm:table sm:table-fixed">
        <caption className="sr-only">{title}</caption>
        <thead className="sr-only sm:not-sr-only sm:table-header-group">
          <tr className="border-b border-line-strong">
            <th scope="col" className="w-[7.5rem] py-3 pr-4 font-normal">
              <span className="sr-only">항목</span>
            </th>
            {columns.map((column) => (
              <th key={column} scope="col" className="py-3 pr-6 font-semibold text-ink">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="block border-t border-line sm:table-row-group sm:border-t-0">
          {rows.map((row) => (
            <tr key={row.term} className="block border-b border-line py-4 align-baseline sm:table-row sm:py-0">
              <th scope="row" className={`block sm:table-cell sm:py-4 sm:pr-4 ${labelClass}`}>
                {row.term}
              </th>
              {row.values.map((value, i) => (
                <td key={columns[i]} className="mt-1.5 grid grid-cols-[6.5rem_1fr] gap-x-2 text-ink-body sm:mt-0 sm:table-cell sm:py-4 sm:pr-6">
                  <span aria-hidden="true" className="text-[13px] leading-[1.9] text-ink-muted sm:hidden">
                    {columns[i]}
                  </span>
                  <span>{keepTogether(value)}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <Note>{note}</Note>
    </>
  );
}

function Lists({ groups, note }: Of<"lists">) {
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((group) => (
          <div key={group.title} className="rounded-md border border-line bg-surface p-5 sm:p-6">
            <h3 className="text-[15px] font-semibold text-ink">{keepTogether(group.title)}</h3>
            <ul role="list" className="mt-3 list-disc space-y-1.5 pl-[1.1em] marker:text-line-strong">
              {group.items.map((item) => (
                <li key={item} className="pl-0.5 text-[15px] leading-[1.65] text-ink-body">
                  {keepTogether(item)}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <Note>{note}</Note>
    </>
  );
}

/** 보안 질문과 답. 고객사 환경에 따라 달라지는 항목에는 표시를 붙입니다. */
function Answers({ groups, note }: Of<"answers">) {
  return (
    <>
      <div className="space-y-10">
        {groups.map((group) => (
          <div key={group.title}>
            <h3 className="text-[15px] font-semibold text-accent">{group.title}</h3>
            <dl className="mt-3 border-t border-line">
              {group.items.map((item) => (
                <div key={item.question} className="border-b border-line py-4 lg:grid lg:grid-cols-[17rem_1fr] lg:gap-x-6">
                  <dt className="text-[15px] font-medium leading-[1.65] text-ink">{keepTogether(item.question)}</dt>
                  <dd className="mt-1 text-[15px] leading-[1.65] text-ink-body lg:mt-0">
                    {keepTogether(item.answer)}
                    {item.open ? (
                      <span className="ml-2 inline-block whitespace-nowrap rounded-xs border border-line-strong px-1.5 text-[12px] leading-[1.6] text-ink-muted">
                        점검 때 확정
                      </span>
                    ) : null}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
      <Note>{note}</Note>
    </>
  );
}

/** 바꾸기 전과 후를 나란히 놓은 그림. 휴대폰에서는 위아래로 놓습니다. */
function Change({ before, after, caption }: Of<"change">) {
  const panel = (side: typeof before, strong: boolean) => (
    <div className={`rounded-md border p-5 sm:p-6 ${strong ? "border-accent bg-surface" : "border-dashed border-line-strong"}`}>
      <h3 className={`text-[15px] font-semibold ${strong ? "text-accent" : "text-ink-muted"}`}>{side.title}</h3>
      <ol className="mt-4">
        {side.steps.map((step, i) => (
          <li key={step} className="relative pb-5 pl-6 text-[15px] leading-[1.6] text-ink last:pb-0">
            {i < side.steps.length - 1 ? (
              <span aria-hidden="true" className={`absolute bottom-[-0.45rem] left-[0.28rem] top-[0.8rem] border-l ${strong ? "border-accent" : "border-dashed border-line-strong"}`} />
            ) : null}
            <span
              aria-hidden="true"
              className={`absolute left-0 top-[0.45rem] size-2.5 rounded-full border ${strong ? "border-accent bg-accent" : "border-line-strong bg-canvas"}`}
            />
            {keepTogether(step)}
          </li>
        ))}
      </ol>
    </div>
  );
  return (
    <figure>
      <div className="grid items-center gap-3 sm:grid-cols-[1fr_auto_1fr] sm:gap-4">
        {panel(before, false)}
        <span aria-hidden="true" className="justify-self-center text-xl text-ink-muted">
          <span className="sm:hidden">
            <Arrow direction="down" />
          </span>
          <span className="hidden sm:inline">
            <Arrow />
          </span>
        </span>
        {panel(after, true)}
      </div>
      <figcaption className="mt-4 text-[13px] leading-[1.6] text-ink-muted">{keepTogether(caption)}</figcaption>
    </figure>
  );
}

/** 두 갈래로 나뉘어 처리된 일이 하나의 기록으로 모이는 그림 */
function Tracks({ tracks, result }: Of<"tracks">) {
  return (
    <div>
      <div className="space-y-4">
        {tracks.map((track) => (
          <div key={track.title} className="rounded-md border border-line-strong p-5">
            <h3 className="text-[15px] font-semibold text-accent">{track.title}</h3>
            <ol className="mt-4 flex flex-col gap-2 md:flex-row md:items-stretch">
              {track.steps.map((step, i) => (
                <Fragment key={step}>
                  {i > 0 ? (
                    <li aria-hidden="true" className="self-center text-ink-muted">
                      <span className="md:hidden">
                        <Arrow direction="down" />
                      </span>
                      <span className="hidden md:inline">
                        <Arrow />
                      </span>
                    </li>
                  ) : null}
                  <li className="flex items-center justify-center rounded-sm border border-line bg-surface px-3 py-3 text-center text-sm leading-[1.55] text-ink md:flex-1">
                    <span>{keepTogether(step)}</span>
                  </li>
                </Fragment>
              ))}
            </ol>
          </div>
        ))}
      </div>
      <p aria-hidden="true" className="py-2 text-center text-ink-muted">
        <Arrow direction="down" />
      </p>
      <p className="rounded-md border border-accent bg-surface px-5 py-4 text-center text-[15px] font-medium text-ink">{keepTogether(result)}</p>
    </div>
  );
}

function Body({ block }: { block: Block }) {
  switch (block.kind) {
    case "grid":
      return <Grid {...block} />;
    case "steps":
      return <Steps {...block} />;
    case "compare":
      return <Compare {...block} />;
    case "lists":
      return <Lists {...block} />;
    case "answers":
      return <Answers {...block} />;
    case "change":
      return <Change {...block} />;
    case "tracks":
      return <Tracks {...block} />;
    case "portal":
      return <PortalMock />;
    case "diagram":
      return <DataFlowDiagram />;
  }
}

export function PageBlock({ block }: { block: Block }) {
  return (
    <Section id={block.id} eyebrow={block.eyebrow} title={block.title} lead={block.lead}>
      <Indented className="mt-10 md:mt-12">
        <Body block={block} />
      </Indented>
    </Section>
  );
}
