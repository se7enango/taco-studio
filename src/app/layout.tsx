import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Newsreader, Noto_Sans_KR } from "next/font/google";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { META, SITE } from "@/content/site";
import "./globals.css";

// 본문용 고딕과 제목용 명조는 사이트에 쓰인 글자만 담은 파일(bun run font:subset으로 생성)을 씁니다.
// 문구를 고치고 다시 만들지 않으면 bun test(src/content/display-text.test.ts)가 빠진 글자를 알려 줍니다.
const bodySans = localFont({
  src: "./fonts/noto-sans-kr-body.woff2",
  variable: "--font-body-sans",
  weight: "400 700",
  display: "swap",
});

// 방문자가 문의 양식에 입력한 글자처럼 위 파일에 없는 글자만 Google Fonts에서 조각으로 받아 옵니다.
const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const displaySerif = localFont({
  src: "./fonts/noto-serif-kr-display.woff2",
  variable: "--font-display-serif",
  weight: "400 500",
  display: "swap",
});

// 워드마크(Taco Studio, 600)에만 쓰므로 한 굵기만 받고, 첫 화면 스크립트와 겹치지 않도록 미리 불러오지 않습니다.
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: "600",
  display: "swap",
  preload: false,
});

// 첫 화면에는 모노 글자가 거의 없으므로 미리 불러오지 않습니다.
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: false,
});

const verificationOther = SITE.verification.naver ? { "naver-site-verification": SITE.verification.naver } : undefined;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: META.title,
  description: META.description,
  keywords: META.keywords,
  authors: [{ name: SITE.name }],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: META.title,
    description: META.ogDescription,
    url: "/",
    siteName: SITE.name,
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: META.title,
    description: META.ogDescription,
  },
  ...(SITE.verification.google || verificationOther
    ? { verification: { google: SITE.verification.google, other: verificationOther } }
    : {}),
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // data-scroll-behavior: 페이지를 옮기는 동안에는 globals.css의 scroll-behavior: smooth를 쓰지 않게 합니다.
    // 없으면 화면 중간에서 메뉴를 누를 때 새 페이지가 맨 위가 아니라 중간에서 시작합니다(Next.js 16).
    <html
      lang="ko"
      data-scroll-behavior="smooth"
      className={`${bodySans.variable} ${notoSansKr.variable} ${displaySerif.variable} ${newsreader.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-sm focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-canvas"
        >
          본문 바로가기
        </a>
        {children}
      </body>
    </html>
  );
}
