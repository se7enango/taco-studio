import Link from "next/link";
import type { ReactNode } from "react";
import { PAGES } from "@/content/pages";
import { SITE } from "@/content/site";
import { HeaderCta } from "./header-cta";
import { MobileMenu } from "./mobile-menu";
import { MenuIcon } from "./ui/icons";
import { pageColumn } from "./ui/section";

type Props = {
  /** 지금 보고 있는 페이지의 slug. 첫 화면은 "home"입니다. */
  current?: string;
  /** 문의 양식이 없는 페이지(404)에서는 첫 화면의 양식으로 보냅니다. */
  contactHref?: string;
};

const focus = "outline-hidden focus-visible:ring-2 focus-visible:ring-ink";

/** 메뉴 링크. 지금 보고 있는 페이지를 다시 누르면 맨 위로 올라갑니다(next/link는 같은 주소면 아무 일도 하지 않습니다). */
function MenuLink({ slug, current, className, children }: { slug: string; current?: string; className: string; children: ReactNode }) {
  return slug === current ? (
    <a href="#top" aria-current="page" className={className}>
      {children}
    </a>
  ) : (
    <Link href={`/${slug}`} className={className}>
      {children}
    </Link>
  );
}

export function SiteHeader({ current, contactHref = "#contact" }: Props) {
  const wordmark = `-mx-1.5 inline-flex h-11 items-center whitespace-nowrap rounded-xs px-1.5 font-serif text-lg font-semibold tracking-tight text-ink sm:text-xl ${focus}`;
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur max-[240px]:static">
      <div
        className={`${pageColumn} flex h-14 items-center justify-between gap-4 md:h-16 max-[240px]:h-auto max-[240px]:flex-wrap max-[240px]:gap-y-1 max-[240px]:py-2`}
      >
        {current === "home" ? (
          <a href="#top" aria-label={`${SITE.name} 맨 위로`} className={wordmark}>
            {SITE.name}
          </a>
        ) : (
          <Link href="/" aria-label={`${SITE.name} 첫 화면으로`} className={wordmark}>
            {SITE.name}
          </Link>
        )}
        <div className="flex items-center gap-2 md:gap-6">
          <nav aria-label="주요 메뉴" className="hidden md:block">
            <ul role="list" className="flex gap-5 text-sm lg:gap-7">
              {PAGES.map((page) => (
                <li key={page.slug}>
                  <MenuLink
                    slug={page.slug}
                    current={current}
                    className={`-mx-1.5 whitespace-nowrap rounded-xs px-1.5 py-3 text-ink-muted transition-colors hover:text-ink aria-[current=page]:text-ink aria-[current=page]:underline aria-[current=page]:decoration-accent aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8 ${focus}`}
                  >
                    {page.nav}
                  </MenuLink>
                </li>
              ))}
            </ul>
          </nav>
          <HeaderCta href={contactHref} />
          {/* 휴대폰 메뉴. 펼친 목록은 머리글 바로 아래에 붙고, 가로로 든 휴대폰처럼 화면 높이가 모자라면 목록 안에서 위아래로 밀어 봅니다. */}
          <MobileMenu className="group md:hidden">
            <summary aria-label="메뉴" className={`-mr-2.5 grid size-11 cursor-pointer place-items-center rounded-xs text-ink ${focus}`}>
              <MenuIcon />
            </summary>
            <nav aria-label="휴대폰 메뉴" className="absolute inset-x-0 top-full max-h-[calc(100dvh-3.5rem)] overflow-y-auto overscroll-contain border-b border-line bg-canvas shadow-2xl">
              <ul role="list" className={`${pageColumn} py-2`}>
                {PAGES.map((page) => (
                  <li key={page.slug} className="border-b border-line last:border-b-0">
                    <MenuLink
                      slug={page.slug}
                      current={current}
                      className={`flex min-h-13 items-center rounded-xs text-base text-ink aria-[current=page]:text-accent ${focus}`}
                    >
                      {page.nav}
                    </MenuLink>
                  </li>
                ))}
              </ul>
            </nav>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}
