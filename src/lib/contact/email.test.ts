import { describe, expect, test } from "bun:test";
import { SITE } from "@/content/site";
import { toConfirmationPayload, toEmailPayload } from "./email";
import type { Inquiry } from "./format";

const inquiry: Inquiry = {
  id: "abcd1234",
  receivedAt: "2026-10-23T05:05:00.000Z",
  inquiryType: "sm",
  company: '<img src=x onerror="alert(1)">',
  name: "홍길동",
  title: "팀장",
  email: "a@b.co",
  phone: "010-1234-5678",
  message: "첫 줄\n<a href='https://evil.example'>클릭</a>",
  nda: true,
  consent: true,
  source: "service-sm",
  elapsedMs: 42_000,
};

describe("담당자 알림 메일", () => {
  test("입력값의 HTML을 무력화하고 원문은 글자로 보여 준다", () => {
    const { html } = toEmailPayload(inquiry, "owner@taco.test");
    expect(html).not.toContain("<img");
    expect(html).not.toContain("<a href='https://evil.example'");
    expect(html).toContain("&lt;img src=x onerror=&quot;alert(1)&quot;&gt;");
    expect(html).toContain("시스템 운영·유지보수 (SM)");
    expect(html).toContain("첫 줄<br>&lt;a href=");
  });

  test("답장은 문의자에게 가고, 글자만 있는 본문도 함께 보낸다", () => {
    const payload = toEmailPayload(inquiry, "owner@taco.test");
    expect(payload).toMatchObject({ from: "Taco Studio <notify@taco-studio.ai>", to: ["owner@taco.test"], reply_to: "a@b.co" });
    expect(payload.html).toContain('href="mailto:a@b.co?subject=');
    expect(payload.html).toContain('href="tel:01012345678"');
    expect(payload.text).toContain("NDA 선체결: 희망");
    expect(payload.text.endsWith(`내용:\n${inquiry.message}`)).toBe(true);
  });

  test("답장 주소로 쓰기 어려운 이메일이면 답장 주소와 버튼만 빼고 보낸다", () => {
    for (const email of ["a,b@c.co", "홍길동@회사.한국", "<a@b.co>"]) {
      const payload = toEmailPayload({ ...inquiry, email }, "owner@taco.test");
      expect(payload).not.toHaveProperty("reply_to");
      expect(payload.html).not.toContain("mailto:");
      expect(payload.text).toContain(`이메일: ${email}`);
    }
  });

  test("너무 빨리 제출된 문의에는 확인 필요 표시를 붙인다", () => {
    expect(toEmailPayload({ ...inquiry, elapsedMs: 1200 }, "o@t.test").html).toContain("확인 필요");
    expect(toEmailPayload(inquiry, "o@t.test").html).not.toContain("확인 필요");
  });
});

describe("문의자 접수 확인 메일", () => {
  test("남이 써넣은 글(회사·이름·내용)을 싣지 않는다", () => {
    const payload = toConfirmationPayload(inquiry);
    expect(payload?.to).toEqual(["a@b.co"]);
    const all = JSON.stringify(payload);
    for (const input of ["홍길동", "팀장", "onerror", "evil.example", "010-1234-5678"]) expect(all).not.toContain(input);
    expect(payload?.html).toContain("#abcd1234");
    expect(payload?.text).toContain(SITE.replyPromise);
  });

  test("보낼 수 없는 주소이거나 자동 제출로 의심되면 보내지 않는다", () => {
    expect(toConfirmationPayload({ ...inquiry, email: "a,b@c.co" })).toBeNull();
    expect(toConfirmationPayload({ ...inquiry, elapsedMs: 500 })).toBeNull();
  });
});
