import { describe, expect, test } from "bun:test";
import type { InquiryInput } from "@/lib/contact/schema";
import { draftToKeep, parseDraft } from "./draft";

describe("draftToKeep", () => {
  const defaults = { inquiryType: "custom", source: "page-si" } as const;
  const empty: InquiryInput = { ...defaults, company: "", name: "", title: "", email: "", phone: "", message: "", nda: false, consent: false };

  test("적은 내용이 없으면 가져가지 않는다", () => {
    expect(draftToKeep(empty, defaults)).toBeNull();
    expect(draftToKeep({ ...empty, inquiryType: "sm" }, defaults)).toBeNull();
  });

  test("페이지 기본값 그대로인 분야와 경로는 빼서 옮겨 간 페이지를 따르게 한다", () => {
    const draft = draftToKeep({ ...empty, company: "ACME" }, defaults);
    expect(draft?.company).toBe("ACME");
    expect(draft).not.toHaveProperty("inquiryType");
    expect(draft).not.toHaveProperty("source");
  });

  test("방문자가 고른 분야와 누른 버튼은 남긴다", () => {
    expect(draftToKeep({ ...empty, message: "문의", inquiryType: "sm", source: "header" }, defaults)).toMatchObject({ inquiryType: "sm", source: "header" });
  });

  test("앞선 페이지에서 고른 분야는 옮겨 간 페이지의 기본값과 같아도 남긴다", () => {
    const previous = { company: "ACME", inquiryType: "custom", source: "header" } as const;
    expect(draftToKeep({ ...empty, company: "ACME" }, defaults, previous)).toMatchObject({ inquiryType: "custom", source: "page-si" });
  });
});

describe("parseDraft", () => {
  test("저장한 입력을 그대로 되돌린다", () => {
    const draft = { company: "ACME", message: "첫 줄\n둘째 줄", nda: true, consent: true, inquiryType: "custom", source: "security", elapsedMs: 7000 };
    expect(parseDraft(JSON.stringify(draft))).toEqual(draft as never);
  });

  test("깨졌거나 손댄 값은 버린다", () => {
    expect(parseDraft(null)).toBeNull();
    expect(parseDraft("{")).toBeNull();
    expect(parseDraft('"text"')).toBeNull();
    expect(parseDraft(JSON.stringify({ company: 1, nda: "yes", inquiryType: "<x>", source: "evil" }))).toEqual({ inquiryType: "undecided", source: "direct" });
  });
});
