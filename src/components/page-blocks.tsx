import type { Block } from "@/content/pages";
import { PortalMock } from "@/components/sections/preview";
import { DataFlowDiagram } from "@/components/sections/security";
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
