import Link from "next/link";
import type { ReactNode } from "react";
import { ctaAttributes, type CtaIntent } from "@/lib/contact/cta";

type CtaProps = CtaIntent & {
  href?: string;
  className?: string;
  children: ReactNode;
};

export function Arrow({ direction = "right" }: { direction?: "right" | "down" }) {
  return (
    // 모노 글꼴(라틴 전용)에는 화살표가 없어 OS마다 다른 글꼴로 그려지므로, 본문 글꼴(Noto Sans KR)로 그립니다.
    <span aria-hidden="true">
      {direction === "right" ? "→" : "↓"}
    </span>
  );
}

const focusRing =
  "outline-hidden focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

const textLink = `inline-flex min-h-11 items-center text-[15px] font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-ink ${focusRing} rounded-xs`;

/** 사이트 안의 다른 페이지로 가는 글자 링크 */
export function PageLink({ href, className = "", children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <Link href={href} className={`${textLink} ${className}`}>
      <span>
        {children}
        {"\u00a0"}
        <Arrow />
      </span>
    </Link>
  );
}

/** 새 탭에서 여는 파일(소개서 PDF 등) */
export function FileLink({ href, className = "", children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener" className={`${textLink} ${className}`}>
      {children}
      <span className="sr-only"> (새 탭)</span>
    </a>
  );
}

export function TextLink({
  href = "#contact",
  cta,
  inquiry,
  nda,
  arrow = "right",
  className = "",
  children,
}: CtaProps & { arrow?: "right" | "down" }) {
  return (
    <a
      href={href}
      {...ctaAttributes({ cta, inquiry, nda })}
      className={`${textLink} ${className}`}
    >
      {/* 줄이 바뀌어도 화살표가 마지막 단어 옆에 붙어 있도록 한 덩어리로 감쌉니다. */}
      <span>
        {children}
        {"\u00a0"}
        <Arrow direction={arrow} />
      </span>
    </a>
  );
}

export function ButtonLink({
  href = "#contact",
  cta,
  inquiry,
  nda,
  variant = "solid",
  className = "",
  children,
}: CtaProps & { variant?: "solid" | "outline" }) {
  const look =
    variant === "solid"
      ? "bg-ink text-canvas hover:bg-neutral-300"
      : "border border-line-strong text-ink hover:bg-ink hover:text-canvas";
  return (
    <a
      href={href}
      {...ctaAttributes({ cta, inquiry, nda })}
      className={`inline-flex h-12 items-center justify-center gap-2 rounded-sm px-6 text-[15px] font-semibold transition-colors ${look} ${focusRing} ${className}`}
    >
      {children}
    </a>
  );
}
