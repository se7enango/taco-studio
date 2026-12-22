import { afterEach, describe, expect, mock, test } from "bun:test";
import type { Inquiry } from "./format";
import { configuredChannels, notify, type Channel } from "./notify";

const inquiry: Inquiry = {
  id: "abcd1234",
  receivedAt: "2026-10-23T05:05:00.000Z",
  inquiryType: "onprem",
  company: "ACME",
  name: "홍길동",
  title: "",
  email: "a@b.co",
  phone: "",
  message: "",
  nda: false,
  consent: true,
  source: "hero",
  elapsedMs: 10_000,
};

const channel = (name: Channel["name"], url: string): Channel => ({ name, url, payload: () => ({}) });
const originalFetch = globalThis.fetch;

afterEach(() => {
  globalThis.fetch = originalFetch;
});

function mockFetch(handler: (url: string) => Promise<Response>) {
  globalThis.fetch = mock((input: string | URL | Request) => handler(String(input))) as unknown as typeof fetch;
}

describe("configuredChannels", () => {
  test("설정된 채널만, 둘 다 있으면 둘 다 반환한다", () => {
    expect(configuredChannels({})).toEqual([]);
    expect(configuredChannels({ SLACK_WEBHOOK_URL: "s", DISCORD_WEBHOOK_URL: "d" }).map((c) => c.name)).toEqual([
      "slack",
      "discord",
    ]);
  });

  test("메일은 키와 받는 주소가 둘 다 있어야 켜진다", () => {
    expect(configuredChannels({ RESEND_API_KEY: "re_x" })).toEqual([]);
    expect(configuredChannels({ INQUIRY_EMAIL_TO: "owner@taco.test" })).toEqual([]);
    expect(configuredChannels({ RESEND_API_KEY: "re_x", INQUIRY_EMAIL_TO: " " })).toEqual([]);
    expect(configuredChannels({ RESEND_API_KEY: "re_x", INQUIRY_EMAIL_TO: "owner@taco.test" }).map((c) => c.name)).toEqual(["email"]);
  });
});

describe("notify", () => {
  test("메일은 인증 헤더와 함께 Resend로 보낸다", async () => {
    const calls: [string, RequestInit][] = [];
    globalThis.fetch = mock(async (url: string, init: RequestInit) => {
      calls.push([url, init]);
      return Response.json({ id: "email-id" });
    }) as unknown as typeof fetch;
    const result = await notify(inquiry, configuredChannels({ RESEND_API_KEY: " re_x\n", INQUIRY_EMAIL_TO: "owner@taco.test " }));
    expect(result.delivered).toEqual(["email"]);
    const [url, init] = calls[0];
    expect(url).toBe("https://api.resend.com/emails");
    expect(init.headers).toEqual({ "Content-Type": "application/json", Authorization: "Bearer re_x" });
    expect(JSON.parse(String(init.body))).toMatchObject({ to: ["owner@taco.test"], reply_to: "a@b.co" });
  });

  test("HTTP 오류 응답은 실패로 센다", async () => {
    mockFetch(async () => new Response("bad", { status: 400 }));
    const result = await notify(inquiry, [channel("slack", "https://slack.test")]);
    expect(result.delivered).toEqual([]);
    expect(result.failed[0]).toEqual({ channel: "slack", reason: "HTTP 400" });
  });

  test("네트워크 오류는 실패로 센다", async () => {
    mockFetch(async () => {
      throw new DOMException("timed out", "TimeoutError");
    });
    const result = await notify(inquiry, [channel("discord", "https://discord.test")]);
    expect(result.failed.map((f) => f.channel)).toEqual(["discord"]);
  });

  test("한 채널만 성공해도 전달된 것으로 본다", async () => {
    mockFetch(async (url) => (url.includes("slack") ? new Response("ok") : new Response("", { status: 500 })));
    const result = await notify(inquiry, [channel("slack", "https://slack.test"), channel("discord", "https://discord.test")]);
    expect(result).toMatchObject({ attempted: 2, delivered: ["slack"] });
    expect(result.failed.map((f) => f.channel)).toEqual(["discord"]);
  });

  test("채널이 없으면 아무것도 보내지 않는다", async () => {
    mockFetch(async () => {
      throw new Error("should not be called");
    });
    expect(await notify(inquiry, [])).toEqual({ attempted: 0, delivered: [], failed: [] });
  });
});

describe("failureReason", () => {
  test("주소 해석 오류에 담긴 웹훅 주소를 기록하지 않는다", async () => {
    const result = await notify(inquiry, [channel("slack", '"https://hooks.slack.com/services/T0/B0/SECRET"')]);
    expect(result.failed[0].reason).toBe("TypeError");
    expect(JSON.stringify(result)).not.toContain("SECRET");
  });
});
