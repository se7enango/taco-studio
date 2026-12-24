import { toInquirySource, toInquiryType, type InquiryInput, type InquirySource, type InquiryType } from "@/lib/contact/schema";
import { selectType, setChecked } from "./form-dom";

/** 사이트가 새로 배포되어 이 화면에서 보낼 수 없을 때, 새로고침해도 입력이 남도록 잠시 보관합니다. */
const DRAFT_KEY = "taco-inquiry-draft";
const TEXT_FIELDS = ["company", "name", "title", "email", "phone", "message"] as const;

export type Draft = Partial<InquiryInput> & { elapsedMs?: number };

/** 저장소 값은 손댈 수 있으므로 모양을 확인해, 맞는 값만 남깁니다. */
export function parseDraft(raw: string | null): Draft | null {
  if (!raw) return null;
  let value: unknown;
  try {
    value = JSON.parse(raw);
  } catch {
    return null;
  }
  if (typeof value !== "object" || value === null) return null;
  const record = value as Record<string, unknown>;
  const draft: Draft = {};
  for (const name of TEXT_FIELDS) if (typeof record[name] === "string") draft[name] = record[name];
  if (typeof record.nda === "boolean") draft.nda = record.nda;
  if (typeof record.consent === "boolean") draft.consent = record.consent;
  if (record.inquiryType !== undefined) draft.inquiryType = toInquiryType(record.inquiryType);
  if (record.source !== undefined) draft.source = toInquirySource(record.source);
  if (typeof record.elapsedMs === "number") draft.elapsedMs = record.elapsedMs;
  return draft;
}

/** 저장소를 쓸 수 없는 환경(사이트 데이터 차단 등)에서는 false를 돌려줍니다. */
export function saveDraft(draft: Draft): boolean {
  try {
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    return true;
  } catch {
    return false;
  }
}

export function takeDraft(): Draft | null {
  try {
    const raw = sessionStorage.getItem(DRAFT_KEY);
    sessionStorage.removeItem(DRAFT_KEY);
    return parseDraft(raw);
  } catch {
    return null;
  }
}

type PageDefaults = { inquiryType: InquiryType; source: InquirySource };

/**
 * 다른 페이지로 옮길 때 가져갈 입력. 직접 적거나 체크한 것이 없으면 null입니다.
 * 문의 분야와 진입 경로가 그 페이지의 기본값 그대로면 빼서, 옮겨 간 페이지의 기본값을 따르게 합니다.
 * 앞선 페이지에서 이미 고른 값(previous)이 있으면, 지금 페이지의 기본값과 우연히 같아도 빼지 않습니다.
 */
export function draftToKeep(input: InquiryInput, defaults: PageDefaults, previous: Draft | null = null): Draft | null {
  if (!input.nda && !input.consent && TEXT_FIELDS.every((name) => !input[name])) return null;
  const draft: Draft = { ...input };
  if (input.inquiryType === defaults.inquiryType && !previous?.inquiryType) delete draft.inquiryType;
  if (input.source === defaults.source && !previous?.source) delete draft.source;
  return draft;
}

/** 메뉴로 페이지를 옮겨 다니는 동안의 입력. 개인정보이므로 저장소에 쓰지 않고 메모리에만 두며, 창을 닫거나 새로고침하면 사라집니다. */
let kept: Draft | null = null;

export function keepDraft(draft: Draft | null) {
  kept = draft;
}

export function keptDraft(): Draft | null {
  return kept;
}

export function restoreDraft(form: HTMLFormElement, draft: Draft) {
  for (const name of TEXT_FIELDS) {
    const field = form.elements.namedItem(name);
    const value = draft[name];
    if (value !== undefined && (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement)) {
      field.value = value;
    }
  }
  setChecked(form, "nda", draft.nda === true);
  setChecked(form, "consent", draft.consent === true);
  if (draft.inquiryType) selectType(form, draft.inquiryType);
}
