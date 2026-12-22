import { CONFIRMATION_EMAIL, INQUIRY_TYPE_LABELS, SITE } from "@/content/site";
import { formatKst, headerLines, inquiryTitle, isSuspectedBot, type Inquiry } from "./format";

/**
 * 메일 두 가지.
 * - 담당자 알림(toEmailPayload): 문의 요약과 답장 버튼
 * - 문의자 접수 확인(toConfirmationPayload): INQUIRY_CONFIRMATION=on일 때만 보냅니다(notify.ts)
 * 메일 앱은 외부 CSS·flex·grid를 지원하지 않는 곳이 많아 표와 인라인 스타일로만 그립니다. 이미지는 쓰지 않습니다.
 */

/** 보내는 주소. Resend에서 인증한 도메인이어야 합니다. */
export const EMAIL_FROM = `${SITE.name} <notify@${SITE.domain}>`;

/**
 * 받는 주소·답장 주소로 써도 메일 서비스가 거절하지 않을 만한 주소.
 * 입력 검증(EMAIL_PATTERN)은 느슨하므로, 여기에 맞지 않으면 답장 주소를 빼고 접수 확인도 보내지 않습니다.
 */
const DELIVERABLE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const FONT = "-apple-system,BlinkMacSystemFont,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif";
const SERIF = "Georgia,'Times New Roman',serif";

type Layout = { title: string; preheader: string; body: string; footer: string };

/** 두 메일이 함께 쓰는 틀. title·preheader는 글자로, body·footer는 이미 이스케이프한 HTML로 받습니다. */
function layout({ title, preheader, body, footer }: Layout): string {
  return `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light dark">
<meta name="supported-color-schemes" content="light dark">
<title>${escapeHtml(title)}</title>
<style>
@media (prefers-color-scheme: dark) {
  .bg { background: #0a0a0a !important; }
  .card { background: #161616 !important; border-color: #2e2e2e !important; }
  .ink { color: #fafafa !important; }
  .body { color: #d4d4d4 !important; }
  .muted { color: #a3a3a3 !important; }
  .line { border-color: #2e2e2e !important; }
  .box { background: #0f0f0f !important; border-color: #2e2e2e !important; }
  .btn { background: #fafafa !important; color: #0a0a0a !important; }
}
@media (max-width: 480px) {
  .pad { padding-left: 20px !important; padding-right: 20px !important; }
}
</style>
</head>
<body class="bg" style="margin:0;padding:0;background:#f3f3f1;-webkit-text-size-adjust:100%;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">${escapeHtml(preheader)}</div>
<table role="presentation" class="bg" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f3f3f1;">
<tr><td align="center" style="padding:32px 12px;">
<!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
<table role="presentation" class="card" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background:#ffffff;border:1px solid #e2e2df;border-radius:8px;font-family:${FONT};">
<tr><td class="pad" bgcolor="#0a0a0a" style="padding:24px 32px;background:#0a0a0a;border-radius:7px 7px 0 0;font-family:${SERIF};font-size:20px;font-weight:600;color:#fafafa;">${escapeHtml(SITE.name)}</td></tr>
<tr><td class="pad" style="padding:32px;">
${body}
</td></tr>
<tr><td class="pad line muted" style="padding:20px 32px;border-top:1px solid #e2e2df;font-size:12px;line-height:1.7;color:#6b6b6b;word-break:keep-all;">${footer}</td></tr>
</table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr>
</table>
</body>
</html>`;
}

function heading(text: string): string {
  return `<h1 class="ink" style="margin:0;font-size:22px;line-height:1.45;font-weight:700;color:#0a0a0a;word-break:keep-all;">${escapeHtml(text)}</h1>`;
}

/** Outlook은 링크의 안쪽 여백과 배경을 무시하므로, 배경색은 표의 칸에 넣습니다. */
function button(href: string, label: string): string {
  return `<td class="btn" bgcolor="#0a0a0a" style="background:#0a0a0a;border-radius:4px;"><a class="btn" href="${escapeHtml(href)}" style="display:inline-block;padding:13px 22px;background:#0a0a0a;border-radius:4px;font-size:15px;font-weight:600;color:#ffffff;text-decoration:none;">${escapeHtml(label)}</a></td>`;
}

/** 담당자 알림. 입력값은 모두 이스케이프하므로 HTML이나 링크로 동작하지 않습니다. 답장하면 문의자에게 갑니다. */
export function toEmailPayload(inquiry: Inquiry, to: string) {
  const lines = headerLines(inquiry);
  const type = INQUIRY_TYPE_LABELS[inquiry.inquiryType].title;
  const canReply = DELIVERABLE.test(inquiry.email);
  const message = inquiry.message || "(없음)";

  const rows = lines
    .filter(([label]) => label !== "확인 필요")
    .map(
      ([label, value]) =>
        `<tr><td class="muted line" width="96" style="vertical-align:baseline;padding:11px 12px 11px 0;border-bottom:1px solid #ececea;font-size:13px;line-height:1.6;color:#6b6b6b;">${escapeHtml(label)}</td><td class="ink line" style="vertical-align:baseline;padding:11px 0;border-bottom:1px solid #ececea;font-size:15px;line-height:1.6;color:#0a0a0a;word-break:break-word;">${escapeHtml(value)}</td></tr>`,
    )
    .join("");

  const warning = isSuspectedBot(inquiry)
    ? `<p style="margin:0 0 20px;padding:12px 16px;background:#fff4e0;border-radius:4px;font-size:14px;line-height:1.6;color:#7a4a00;"><strong>확인 필요</strong> ${escapeHtml(lines[0][1])}</p>`
    : "";

  const replySubject = `[${SITE.name}] 문의하신 내용에 답변드립니다 (#${inquiry.id})`;
  const actions = [
    canReply && button(`mailto:${inquiry.email}?subject=${encodeURIComponent(replySubject)}`, "답장 쓰기"),
    inquiry.phone && button(`tel:${inquiry.phone.replace(/[^0-9+]/g, "")}`, "전화 걸기"),
  ]
    .filter(Boolean)
    .join('<td width="8"></td>');

  const html = layout({
    title: `${inquiryTitle(inquiry)} ${inquiry.company}`,
    preheader: `${type} · ${inquiry.name} · ${inquiry.message.slice(0, 80) || "내용 없음"}`,
    body: `${warning}<p class="muted" style="margin:0 0 6px;font-size:13px;line-height:1.6;color:#6b6b6b;">새 상담 요청 · #${escapeHtml(inquiry.id)}</p>
${heading(inquiry.company)}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:20px;">${rows}</table>
<p class="muted" style="margin:28px 0 8px;font-size:13px;line-height:1.6;color:#6b6b6b;">문의 내용</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td class="box body" style="padding:16px 18px;background:#f8f8f6;border:1px solid #ececea;border-radius:4px;font-size:15px;line-height:1.75;color:#262626;word-break:keep-all;overflow-wrap:anywhere;">${escapeHtml(message).replace(/\n/g, "<br>")}</td></tr></table>
${actions ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:28px;"><tr>${actions}</tr></table>` : ""}`,
    footer: canReply
      ? "이 메일에 바로 답장해도 문의자에게 전달됩니다. 답장하면 지금 쓰는 메일 주소가 문의자에게 보입니다."
      : "문의자의 이메일 형식이 특이해 답장 주소를 넣지 못했습니다. 위 이메일 주소를 확인해 직접 보내 주세요.",
  });

  return {
    from: EMAIL_FROM,
    to: [to],
    subject: `${inquiryTitle(inquiry)} ${inquiry.company}`,
    text: `${lines.map(([label, value]) => `${label}: ${value}`).join("\n")}\n\n내용:\n${message}`,
    html,
    ...(canReply ? { reply_to: inquiry.email } : {}),
  };
}

/**
 * 문의자 접수 확인. 누구나 남의 주소를 적어 넣을 수 있으므로, 광고 문구를 실어 보내는 데 쓰이지 않도록
 * 이름·회사·문의 내용 같은 입력값은 싣지 않습니다. 보낼 수 없는 주소이거나 자동 제출로 의심되면 null을 돌려줍니다.
 */
export function toConfirmationPayload(inquiry: Inquiry) {
  if (!DELIVERABLE.test(inquiry.email) || isSuspectedBot(inquiry)) return null;

  const copy = CONFIRMATION_EMAIL;
  const steps = copy.steps(inquiry.nda);
  const facts: [string, string][] = [
    [copy.labels.reference, `#${inquiry.id}`],
    [copy.labels.type, INQUIRY_TYPE_LABELS[inquiry.inquiryType].title],
    [copy.labels.receivedAt, formatKst(inquiry.receivedAt)],
  ];
  const contact = SITE.contactEmail ? copy.replyTo : copy.sendOnly;

  const html = layout({
    title: copy.subject,
    preheader: copy.lead,
    body: `${heading(copy.title)}
<p class="body" style="margin:14px 0 0;font-size:16px;line-height:1.75;color:#262626;word-break:keep-all;">${escapeHtml(copy.lead)}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:24px;">${facts
      .map(
        ([label, value]) =>
          `<tr><td class="muted line" width="96" style="padding:11px 12px 11px 0;border-bottom:1px solid #ececea;font-size:13px;color:#6b6b6b;">${escapeHtml(label)}</td><td class="ink line" style="padding:11px 0;border-bottom:1px solid #ececea;font-size:15px;color:#0a0a0a;">${escapeHtml(value)}</td></tr>`,
      )
      .join("")}</table>
<p class="ink" style="margin:28px 0 8px;font-size:15px;font-weight:700;color:#0a0a0a;">${escapeHtml(copy.stepsTitle)}</p>
<ol class="body" style="margin:0;padding-left:20px;font-size:15px;line-height:1.75;color:#262626;word-break:keep-all;">${steps
      .map((step) => `<li style="margin-bottom:6px;">${escapeHtml(step)}</li>`)
      .join("")}</ol>`,
    footer: `${escapeHtml(contact)}<br>${escapeHtml(copy.notYou)}<br><a class="muted" href="${SITE.url}" style="color:#6b6b6b;">${SITE.domain}</a>`,
  });

  return {
    from: EMAIL_FROM,
    to: [inquiry.email],
    subject: copy.subject,
    text: [
      copy.title,
      "",
      copy.lead,
      "",
      ...facts.map(([label, value]) => `${label}: ${value}`),
      "",
      copy.stepsTitle,
      ...steps.map((step, i) => `${i + 1}. ${step}`),
      "",
      contact,
      copy.notYou,
      SITE.url,
    ].join("\n"),
    html,
    ...(SITE.contactEmail ? { reply_to: SITE.contactEmail } : {}),
  };
}
