import { describe, expect, test } from "bun:test";
import sitemap from "@/app/sitemap";
import { INQUIRY_SOURCES } from "@/lib/contact/schema";
import { PAGES, SERVICE_PATHS } from "./pages";
import { SERVICES } from "./site";

const all = JSON.stringify(PAGES);

describe("상세 페이지", () => {
  test("주소와 섹션 id가 겹치지 않고, 문의 진입 경로가 등록되어 있다", () => {
    expect(new Set(PAGES.map((page) => page.slug)).size).toBe(PAGES.length);
    for (const page of PAGES) {
      const ids = [...page.blocks.map((block) => block.id), "top", "main", "contact", "faq", "privacy"];
      expect(new Set(ids).size).toBe(ids.length);
      expect(INQUIRY_SOURCES).toContain(page.source);
    }
  });

  test("서비스 카드마다 상세 페이지가 있고, 사이트맵에 모두 실린다", () => {
    for (const card of SERVICES.cards) expect(PAGES.map((page) => `/${page.slug}`)).toContain(SERVICE_PATHS[card.id]);
    expect(sitemap()).toHaveLength(PAGES.length + 1);
  });

  test("기간·경력 연수를 숫자로 약속하지 않고, 소속 회사나 고객사 이름을 싣지 않는다", () => {
    expect(all).not.toMatch(/\d+\s*(일|주|개월|년)( |만|이상)/);
    expect(all).not.toMatch(/세현|삼성|sehyun/i);
  });

  test("검색 설명은 잘리지 않을 길이다", () => {
    for (const page of PAGES) expect(page.meta.description.length).toBeLessThanOrEqual(120);
  });
});
