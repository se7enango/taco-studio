import Link from "next/link";
import { SERVICE_PATHS } from "@/content/pages";
import { HEADLINE, HERO, SERVICES } from "@/content/site";
import { Arrow, ButtonLink, TextLink } from "@/components/ui/links";
import { pageColumn } from "@/components/ui/section";
import { keepTogether } from "@/lib/typography";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className={`${pageColumn} flex flex-col justify-between gap-10 py-10 md:min-h-[min(calc(100svh-4rem),56rem)] md:py-14`}
    >
      {/* 태블릿 이상에서는 두 문장이 한 줄씩 들어가도록 컨테이너 폭에 비례해 크기를 정합니다.
          휴대폰에서는 그렇게 하면 본문과 크기 차이가 거의 없어지므로, 크기를 키우고 각 문장을 두 줄로 나눕니다. */}
      <div className="@container md:my-auto">
        <h1
          id="hero-title"
          className="font-display text-[clamp(1.75rem,8.4vw,2.5rem)] font-normal leading-[1.3] tracking-tight text-ink md:text-[min(calc(100cqi/16.4),4.5rem)]"
        >
          <span className="block">{HEADLINE[0]}</span>
          <span className="mt-2 block text-ink-body">{HEADLINE[1]}</span>
        </h1>
        <p className="mt-7 max-w-[40rem] text-base leading-[1.75] text-ink-body sm:text-lg">{keepTogether(HERO.summary)}</p>
        <div className="mt-8 flex flex-col gap-x-6 gap-y-2 sm:flex-row sm:items-center">
          <ButtonLink cta="hero" className="w-full sm:w-auto">
            {HERO.primaryCta}
          </ButtonLink>
          <TextLink href="#preview" arrow="down" className="self-start sm:self-auto">
            {HERO.secondaryCta}
          </TextLink>
        </div>
        <p className="mt-3 text-[13px] text-ink-muted">{HERO.reassurance}</p>
      </div>

      {/* 무엇을 하는 곳인지 첫 화면에서 바로 고를 수 있게 합니다. */}
      <ul role="list" aria-label="서비스 바로 가기" className="grid border-t border-line md:grid-cols-3 md:gap-x-6 md:border-t-0">
        {SERVICES.cards.map((card) => (
          <li key={card.id} className="border-b border-line md:border-b-0 md:border-t">
            <Link
              href={SERVICE_PATHS[card.id]}
              className="group flex h-full items-center justify-between gap-4 rounded-xs py-4 outline-hidden focus-visible:ring-2 focus-visible:ring-ink md:items-start md:py-5"
            >
              <span>
                <span className="block text-[13px] text-accent">{card.code}</span>
                <span className="mt-1 block text-base font-semibold text-ink">{keepTogether(card.title)}</span>
              </span>
              <span className="text-ink-muted transition-transform group-hover:translate-x-1 group-hover:text-ink motion-reduce:transition-none">
                <Arrow />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
