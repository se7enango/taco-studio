import { toConfirmationPayload, toEmailPayload } from "./email";
import { toDiscordPayload, toSlackPayload, type Inquiry } from "./format";

export const NOTIFY_TIMEOUT_MS = 5000;

const RESEND_URL = "https://api.resend.com/emails";

export type Channel = {
  name: "email" | "slack" | "discord";
  url: string;
  headers?: Record<string, string>;
  payload: (inquiry: Inquiry) => unknown;
};

export type NotifyResult = {
  attempted: number;
  delivered: string[];
  failed: { channel: string; reason: string }[];
};

/** 환경 변수에 설정된 알림 채널. 여러 개가 설정되어 있으면 모두 보냅니다. 메일은 키와 받는 주소가 둘 다 있어야 합니다. */
export function configuredChannels(env: Record<string, string | undefined> = process.env): Channel[] {
  const channels: Channel[] = [];
  const apiKey = env.RESEND_API_KEY?.trim();
  const emailTo = env.INQUIRY_EMAIL_TO?.trim();
  if (apiKey && emailTo) {
    channels.push({
      name: "email",
      url: RESEND_URL,
      headers: { Authorization: `Bearer ${apiKey}` },
      payload: (inquiry) => toEmailPayload(inquiry, emailTo),
    });
  }
  if (env.SLACK_WEBHOOK_URL) channels.push({ name: "slack", url: env.SLACK_WEBHOOK_URL, payload: toSlackPayload });
  if (env.DISCORD_WEBHOOK_URL) channels.push({ name: "discord", url: env.DISCORD_WEBHOOK_URL, payload: toDiscordPayload });
  return channels;
}

async function send(channel: Channel, inquiry: Inquiry): Promise<void> {
  const res = await fetch(channel.url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...channel.headers },
    body: JSON.stringify(channel.payload(inquiry)),
    signal: AbortSignal.timeout(NOTIFY_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
}

/**
 * 로그에 남길 실패 사유. fetch는 주소를 해석하지 못하면 오류 메시지에 웹훅 주소(비밀값)를 그대로 담으므로
 * 메시지를 그대로 기록하지 않습니다.
 */
export function failureReason(error: unknown): string {
  if (!(error instanceof Error)) return "unknown";
  if (error.message.startsWith("HTTP ")) return error.message;
  if (error.name === "TimeoutError" || error.name === "AbortError") return "timeout";
  const code = (error.cause as { code?: unknown } | undefined)?.code;
  return typeof code === "string" ? `${error.name} ${code}` : error.name;
}

/**
 * 문의자에게 접수 확인 메일을 보냅니다. INQUIRY_CONFIRMATION=on일 때만 동작합니다.
 * 남의 주소로 대량 발송하는 데 쓰일 수 있으므로, 요청 수 제한을 건 뒤에 켜 주세요(README 참고).
 * 실패해도 접수 결과에는 영향을 주지 않습니다.
 */
export async function sendConfirmation(
  inquiry: Inquiry,
  env: Record<string, string | undefined> = process.env,
): Promise<"off" | "skipped" | "sent" | "failed"> {
  const apiKey = env.RESEND_API_KEY?.trim();
  if (env.INQUIRY_CONFIRMATION?.trim() !== "on" || !apiKey) return "off";
  const payload = toConfirmationPayload(inquiry);
  if (!payload) return "skipped";
  try {
    await send({ name: "email", url: RESEND_URL, headers: { Authorization: `Bearer ${apiKey}` }, payload: () => payload }, inquiry);
    return "sent";
  } catch (error) {
    console.warn("CONFIRMATION_NOT_SENT", inquiry.id, failureReason(error));
    return "failed";
  }
}

export async function notify(inquiry: Inquiry, channels: Channel[] = configuredChannels()): Promise<NotifyResult> {
  const results = await Promise.allSettled(channels.map((channel) => send(channel, inquiry)));
  const result: NotifyResult = { attempted: channels.length, delivered: [], failed: [] };
  results.forEach((outcome, i) => {
    const channel = channels[i].name;
    if (outcome.status === "fulfilled") result.delivered.push(channel);
    else result.failed.push({ channel, reason: failureReason(outcome.reason) });
  });
  return result;
}
