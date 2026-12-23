/**
 * 사이트의 모든 문구와 약속은 이 파일 하나에서 관리합니다.
 * 페이지, 메타데이터, JSON-LD, 문의 알림이 모두 여기서 값을 읽으므로
 * "당일 vs 24시간" 같은 불일치가 다시 생기지 않습니다.
 *
 * `// OWNER-CONFIRM` 표시가 붙은 문장은 기존 사이트의 주장을 풀어 쓴 것입니다.
 * 출시 전에 사실인지 확인하고, 사실이 아니면 삭제해 주세요.
 * 같은 약속이 여러 곳에 나오므로, 표시만 보지 말고 같은 표현으로도 검색해 주세요.
 *
 * 같은 말이 페이지에 되풀이되지 않도록, 아래 표현은 정해진 자리에만 씁니다.
 * - 회신 시간(SITE.replyPromise): 첫 화면 안내문, 제출 버튼 아래 (접수 완료 화면 제외)
 * - '엔지니어가 직접': 첫 화면 안내문, 문의 섹션 제목
 * - NDA: 보안 섹션의 '기밀 유지'와 그 아래 링크, 문의 양식 체크박스
 * - 구축 기간: 숫자로 약속하지 않습니다. 장비 조달과 보안성 검토에 따라 크게 달라지므로 DELIVERY 문구만 씁니다.
 * - 기밀 정보 안내('기밀 정보는 빼고'): 문의 내용 입력 안내
 * - '100%': 서비스 B 조건표, FAQ 소스코드 답변
 * 문구를 더할 때 이 표현이 다른 곳에 또 들어가지 않는지 확인해 주세요.
 */

import type { InquirySource, InquiryType } from "@/lib/contact/schema";

/* -------------------------------------------------------------------------- */
/* 기본 정보                                                                    */
/* -------------------------------------------------------------------------- */

/** 회신 약속. 당일 회신을 보장할 수 있다면 여기 값만 바꾸면 사이트 전체에 반영됩니다. */
export const REPLY = { basis: "영업일 기준", value: "24시간" } as const; // OWNER-CONFIRM

/** 온프레미스 AI 구축 일정. 점검 전에는 기간을 숫자로 약속하지 않습니다. */
export const DELIVERY = { short: "사전 점검 후 확정" } as const;

/** 맞춤 개발 산출물 인계 범위. 기존 사이트는 '산출물 100% 인계'까지만 말했습니다. */
const CUSTOM_HANDOVER = "소스코드를 포함한 개발 산출물"; // OWNER-CONFIRM

export const SITE = {
  name: "Taco Studio",
  domain: "taco-studio.ai",
  url: "https://taco-studio.ai",
  tagline: "폐쇄망 온프레미스 AI 구축, 시스템 구축(SI), 운영·유지보수(SM)",
  replyPromise: `${REPLY.basis} ${REPLY.value} 이내`,
  /** 공개 문의 이메일. 값을 넣으면 문의 섹션·오류 안내·JSON-LD에 표시됩니다. */
  contactEmail: undefined as string | undefined,
  /** 사업자 정보. 입력된 항목만 푸터에 표시됩니다. */
  business: {
    상호: undefined,
    대표자: undefined,
    사업자등록번호: undefined,
    주소: undefined,
  } as Record<"상호" | "대표자" | "사업자등록번호" | "주소", string | undefined>,
  /** 검색 엔진 소유 확인 코드. 값이 있을 때만 메타 태그를 출력합니다. */
  verification: {
    google: undefined as string | undefined,
    naver: undefined as string | undefined,
  },
  copyrightYear: 2026,
} as const;

export const HEADLINE = ["우리는 소프트웨어와 인공지능을", "정직하게 그리고 확실하게 만듭니다."] as const;

export const META = {
  title: "폐쇄망 온프레미스 AI 구축 · SI · 시스템 유지보수 | Taco Studio",
  description: `인터넷이 차단된 사내망에서만 동작하는 로컬 LLM과 사내 문서 검색 포털을 구축합니다. 업무 시스템 구축(SI)과 다른 업체가 만든 시스템의 운영·유지보수(SM)까지 맡습니다. ${SITE.replyPromise} 엔지니어 회신.`,
  ogDescription: "사내망 안에서만 동작하는 AI 구축부터 업무 시스템 구축과 운영·유지보수까지. 엔지니어가 직접 회신합니다.",
  keywords: [
    "온프레미스 AI",
    "폐쇄망 AI",
    "망분리 AI",
    "폐쇄망 LLM",
    "로컬 LLM 구축",
    "사내 AI 구축",
    "사내 문서 검색",
    "RAG 구축",
    "사내 챗봇",
    "AI 외주 개발",
    "SI 업체",
    "업무 시스템 구축",
    "시스템 유지보수",
    "SM 업체",
    "타사 시스템 인수",
    "Taco Studio",
  ],
};

/* -------------------------------------------------------------------------- */
/* CTA                                                                        */
/* -------------------------------------------------------------------------- */

/** 각 CTA의 위치. 문의 알림에 '진입 경로'로 함께 전달됩니다. 키는 schema.ts의 INQUIRY_SOURCES와 같아야 합니다. */
export const CTA_SOURCES: Record<InquirySource, string> = {
  header: "상단 메뉴",
  hero: "첫 화면",
  preview: "화면 예시",
  "service-onprem": "서비스 A 카드",
  "service-custom": "서비스 B 카드",
  "service-sm": "서비스 C 카드",
  "services-undecided": "서비스 하단",
  process: "진행 과정",
  security: "보안 섹션(NDA 먼저)",
  faq: "자주 묻는 질문",
  "page-onprem": "AI 구축 페이지",
  "page-si": "시스템 구축 페이지",
  "page-sm": "운영·유지보수 페이지",
  "page-security": "보안 페이지",
  "page-about": "소개 페이지",
  link: "공유 링크(?type=)",
  direct: "직접 접근",
};

/* -------------------------------------------------------------------------- */
/* 섹션 콘텐츠 (화면 순서: 첫 화면 → 화면 예시 → 서비스 → 진행 과정 → 보안 → FAQ → 문의) */
/* -------------------------------------------------------------------------- */

export const HERO = {
  summary: "외부로 자료를 내보낼 수 없는 회사에 사내망 전용 AI를 구축합니다. 필요한 업무 시스템을 만들고, 이미 쓰고 있는 시스템의 운영과 유지보수도 맡습니다.",
  primaryCta: "상담 요청하기",
  secondaryCta: "화면 예시 보기",
  reassurance: `${SITE.replyPromise}에 엔지니어가 직접 회신합니다.`,
};

export type PreviewSource = { title: string; section: string };

/**
 * 첫 화면 바로 아래의 '화면 예시'. 납품하는 사내 AI 포털이 어떤 모습인지 보여 주는 설명용 화면입니다.
 * - '화면 예시' 표시(mock.badge, caption)는 빼지 않습니다.
 * - 성능·정확도·속도 수치, 고객사 이름, 실제 문서처럼 보이는 내용(조항 번호, 금액 등)은 넣지 않습니다.
 */
export const PREVIEW = {
  eyebrow: "구축 결과물",
  title: "직원은 브라우저에서 묻고, 답은 사내 문서에서 찾습니다",
  // OWNER-CONFIRM: 기존 FAQ '사내에 개발자가 없어도 쓸 수 있나요?' 답변과 기존 '보고서 초안' 문구를 옮긴 것
  lead: "따로 프로그램을 설치하지 않고 직원 PC에서 바로 접속합니다. 문서 검색뿐 아니라 보고서 초안 작성에도 쓸 수 있습니다. 사내에 개발자가 없어도 됩니다.",
  mock: {
    app: "사내 AI 포털",
    badge: "화면 예시",
    question: "해외 출장 숙박비는 어떻게 정산하나요?",
    answer:
      "출장 여비 규정에 따르면 해외 출장 숙박비는 직급별 한도 안에서 실비로 정산합니다. 한도를 넘는 금액은 출장 전에 따로 승인을 받아야 합니다.",
    sourcesTitle: "찾은 문서",
    // OWNER-CONFIRM: 실제 포털이 답변과 함께 찾은 문서를 보여 주지 않는다면 빈 배열([])로 두세요. 화면에서 이 블록이 사라집니다.
    sources: [
      { title: "출장 여비 규정", section: "숙박비 정산" },
      { title: "해외 출장 정산 안내", section: "한도 초과 승인" },
    ] as PreviewSource[],
    input: "사내 문서에 대해 물어보세요",
  },
  caption: "화면 예시입니다. 질문과 답변, 문서 이름은 설명을 위해 만든 것이며 실제 화면과 다를 수 있습니다.",
  facts: [
    { term: "일정", value: DELIVERY.short, description: "장비와 보안 절차를 확인한 뒤 단계별로 정합니다" },
    { term: "계약", value: "고정 견적", description: "확정한 범위 안에서는 금액이 바뀌지 않습니다" },
    { term: "동작 환경", value: "사내망 안에서만", description: "인터넷이나 클라우드 AI를 호출하지 않습니다" },
  ],
  // 되는 일과 어려운 일을 먼저 구분해 드린다는 약속(OWNER-CONFIRM)은 FAQ '성능' 답변에만 둡니다.
  note: "사내 장비에서 돌아가는 모델이 모든 작업에서 최신 클라우드 AI만큼 결과를 내지는 않습니다.",
  cta: "우리 회사 문서로도 되는지 물어보기",
};

export type ServiceId = Exclude<InquiryType, "undecided">;

export type ServiceCard = {
  id: ServiceId;
  code: string;
  title: string;
  summary: string;
  fitTitle: string;
  fit: string[];
  scopeTitle: string;
  scope: string[];
  terms: { term: string; value: string }[];
  cta: string;
};

export const SERVICES = {
  eyebrow: "서비스",
  title: "만들고, 연결하고, 계속 돌아가게 합니다",
  lead: "사내망에서 쓸 AI가 필요하면 A, 새 시스템이 필요하면 B, 이미 쓰는 시스템을 맡길 곳을 찾는다면 C입니다. 필요한 만큼 묶어서 맡기셔도 됩니다.",
  cards: [
    {
      id: "onprem",
      code: "A · AI 구축",
      title: "폐쇄망 온프레미스 AI 구축",
      summary: "사내망 안에서만 동작하는 AI 환경을 장비 선정부터 사내 포털까지 한 번에 구축합니다.",
      fitTitle: "이런 조직에 맞습니다",
      fit: [
        "망분리나 보안 규정 때문에 ChatGPT 같은 외부 AI에 사내 자료를 넣을 수 없는 조직",
        "사규, 업무 매뉴얼, 보고서 같은 사내 문서를 AI로 찾아 쓰고 싶은 조직",
        "GPU 서버를 들였거나 검토 중이지만, 현업에 정착시킬 엔지니어가 없는 조직",
      ],
      scopeTitle: "포함 범위",
      scope: [
        "사용 인원과 업무에 맞는 서버 사양 제안과 구매 지원",
        "서버 OS와 로컬 LLM 설치, 최적화",
        "사내 문서 검색(RAG) 웹 포털 구축",
        "실제 업무 질문으로 동작을 확인한 뒤 운영 담당자에게 인계", // OWNER-CONFIRM
      ],
      terms: [
        { term: "일정", value: DELIVERY.short },
        { term: "계약", value: "고정 견적" },
        { term: "소스코드", value: "미포함 (실행 파일로 설치)" },
        { term: "장비", value: "고객사 구매, 보유 서버 활용 검토" }, // OWNER-CONFIRM
      ],
      cta: "AI 구축 문의",
    },
    {
      id: "custom",
      code: "B · SI",
      title: "맞춤 시스템 구축",
      summary: "업무 시스템, 웹과 앱, 시스템 연동, AI 기능까지 요구사항 정리부터 배포까지 맡습니다.",
      fitTitle: "이런 조직에 맞습니다",
      fit: [
        "만들 것은 분명한데 맡길 개발팀이 없는 조직",
        "엑셀과 수작업으로 하던 업무를 시스템으로 옮기려는 조직",
        "따로 쓰는 시스템과 흩어진 데이터를 연결해야 하는 조직",
        "쓰던 시스템에 AI 챗봇이나 업무 자동화를 붙이고 싶은 조직",
      ],
      scopeTitle: "진행 방식",
      scope: [
        "요구사항 명세를 함께 작성하며 시작",
        "짧은 개발 주기마다 동작하는 결과물을 보여 드리고, 의견을 다음 주기에 반영",
        "필요한 기간에는 엔지니어가 고객 현장에 들어가 배포까지 직접 구현",
      ],
      terms: [
        { term: "일정", value: "범위에 따라 협의" },
        { term: "계약", value: "개발 주기 단위 납품" },
        { term: "소스코드", value: "포함 (산출물 100% 인계)" }, // OWNER-CONFIRM: CUSTOM_HANDOVER와 함께 수정
        { term: "환경", value: "고객사 기존 인프라 또는 별도 협의" },
      ],
      cta: "시스템 구축 문의",
    },
    {
      id: "sm",
      code: "C · SM",
      title: "시스템 운영·유지보수",
      summary: "장애 대응부터 기능 개선까지 맡습니다. 다른 업체가 만든 시스템도 넘겨받아 운영합니다.",
      fitTitle: "이런 조직에 맞습니다",
      fit: [
        "만든 업체와 연락이 닿지 않거나 계약이 끝난 시스템을 쓰는 조직",
        "담당 개발자가 떠나 고치지 못하는 시스템이 있는 조직",
        "작은 수정 요청이 계속 쌓이는데 처리할 사람이 없는 조직",
      ],
      scopeTitle: "포함 범위",
      scope: [
        "소스코드, 서버, 문서 상태를 확인하는 인수 점검",
        "장애 원인 분석과 복구, 재발 방지 조치",
        "기능 개선과 화면 수정, 데이터 보정",
        "상주와 비상주 가운데 업무에 맞는 방식으로 운영",
      ],
      terms: [
        { term: "일정", value: "인수 점검 후 시작" },
        { term: "계약", value: "기간 단위 운영 계약" }, // OWNER-CONFIRM
        { term: "소스코드", value: "고객사 소유 유지" }, // OWNER-CONFIRM
        { term: "대응 시간", value: "계약할 때 협의" },
      ],
      cta: "운영·유지보수 문의",
    },
  ] satisfies ServiceCard[],
  undecided: "어느 쪽인지 애매하거나 목록에 없는 일이어도 괜찮습니다. 필요한 것을 알려 주시면 맞는 방식을 제안합니다.",
  undecidedCta: "정하지 않고 문의하기",
};

export type ProcessStep = {
  title: string;
  body?: string;
  tracks?: Record<ServiceId, string>;
};

export const PROCESS = {
  eyebrow: "진행 과정",
  title: "문의부터 인계까지, 이렇게 진행됩니다",
  lead: "세 서비스 모두 같은 순서로 진행하며, 견적은 3단계에서 드립니다.",
  /** 화면에는 trackCodes(A·B·C)만 보이고, 화면 낭독기는 trackLabels를 읽습니다. */
  trackCodes: { onprem: "A", custom: "B", sm: "C" } satisfies Record<ServiceId, string>,
  trackLabels: { onprem: "AI 구축", custom: "시스템 구축", sm: "운영·유지보수" } satisfies Record<ServiceId, string>,
  steps: [
    {
      title: "문의",
      body: "검토 중인 과제를 간단히 알려 주세요.",
    },
    {
      title: "회신과 사전 점검",
      body: "보안 정책, 망 구성, 사용 인원, 지금 쓰는 시스템과 요구사항을 함께 확인합니다.",
    },
    {
      title: "범위 확정과 견적",
      // OWNER-CONFIRM: 둘째 문장은 기존 '일정이나 비용이 달라질 수 있는 요인은 계약 전에 먼저 말씀드립니다'
      body: "범위, 산출물, 일정을 문서로 정리해 견적을 드립니다. 비용이 달라질 수 있는 요인도 이때 함께 알려 드립니다.",
    },
    {
      title: "구축·운영",
      tracks: {
        onprem: "현장에서 설치하고 포털을 구축합니다.",
        custom: "개발 주기마다 결과물을 공유합니다.",
        sm: "시스템을 넘겨받아 운영을 시작합니다.",
      },
    },
    {
      title: "인계와 이후",
      tracks: {
        onprem: "동작을 함께 확인하고 운영 문서를 넘겨 드립니다.", // OWNER-CONFIRM
        custom: `${CUSTOM_HANDOVER}을 넘겨 드립니다.`,
        sm: "처리한 내용을 기록으로 남기고 정기적으로 공유합니다.", // OWNER-CONFIRM
      },
    },
  ] satisfies ProcessStep[],
  note: "AI 구축 일정은 장비 조달, 보안성 검토, 문서 정리 상태에 따라 크게 달라집니다. 그래서 점검하기 전에는 기간을 약속하지 않고, 확인한 뒤 단계별 일정을 견적서에 적어 드립니다.",
  cta: "문의 남기기",
};

export const SECURITY = {
  eyebrow: "보안",
  title: "데이터는 사내망 밖으로 나가지 않습니다",
  lead: "폐쇄망 온프레미스 AI 구축 기준입니다. 보안성 검토에 필요한 시스템 구성과 데이터 흐름 자료는 사전 점검 단계에서 함께 준비합니다.", // OWNER-CONFIRM
  diagram: {
    boundary: "사내망",
    nodes: [
      { label: "직원 PC 브라우저" },
      { label: "사내 AI 웹 포털" },
      { label: "로컬 LLM과 문서 색인", sub: "GPU 서버" },
    ],
    external: "인터넷, 외부 클라우드 AI",
    externalLink: "연결 없음",
    caption: "온프레미스 AI 구축 구성 예시",
  },
  items: [
    {
      term: "데이터 흐름",
      description:
        "추론, 검색, 답변 생성이 모두 사내 서버에서 끝나며 외부 인터넷이나 클라우드 AI API를 호출하지 않습니다. 원본 문서와 색인은 고객사 장비에만 남고, Taco Studio로도 전송되지 않습니다.",
    },
    {
      term: "원격 접속",
      description: "원격 접속을 전제로 하지 않습니다. 인계 후 점검이 필요하면 고객사가 허용한 방식으로만 진행합니다.", // OWNER-CONFIRM
    },
    {
      term: "반입 절차",
      description: "인터넷 없이 설치하므로 모델 파일과 설치 패키지는 고객사 반입 승인 절차에 따라 들여옵니다.", // OWNER-CONFIRM
    },
    {
      term: "기밀 유지",
      description:
        "상세 자료는 NDA 체결 후에 받습니다. 원하시면 첫 상담 전에 체결하고, 고객사 보안 서약이나 출입 절차가 있으면 그대로 따릅니다.", // OWNER-CONFIRM
    },
  ],
  /** 누르면 문의 양식으로 이동하면서 'NDA 먼저 체결' 체크박스를 켭니다. */
  cta: "상담 전에 NDA부터 체결하기",
  more: "보안성 검토 항목 보기",
};

export type FaqItem = { question: string; answer: string; defaultOpen?: boolean };

export const FAQ = {
  eyebrow: "자주 묻는 질문",
  title: "도입 전에 많이 물어보시는 것들",
  groups: [
    {
      heading: "비용·계약",
      items: [
        {
          question: "비용은 어떻게 정해지나요?",
          answer:
            "정해진 가격표는 없습니다. 사용 인원, 연결할 문서 규모, 장비 구성에 따라 달라지므로 범위를 확정한 뒤 견적을 드립니다. 온프레미스 AI 구축은 고정 견적, 시스템 구축은 개발 주기 단위, 운영·유지보수는 기간 단위로 견적을 드리며, 장비 구매 비용은 별도입니다. 예산 범위를 먼저 알려 주시면 그 안에서 가능한 구성을 제안합니다.", // OWNER-CONFIRM
          defaultOpen: true,
        },
        {
          question: "소스코드도 넘겨받을 수 있나요?",
          answer: `서비스에 따라 다릅니다. 온프레미스 AI 구축은 실행 파일 형태로 설치되어 소스코드가 포함되지 않고, 운영에 필요한 사용 방법과 문서를 인계합니다. 소스코드를 소유하셔야 한다면 맞춤 시스템 구축으로 진행하며, 이때는 ${CUSTOM_HANDOVER}을 100% 인계합니다. 인계 항목은 계약서에 명시합니다.`, // OWNER-CONFIRM
        },
        {
          question: "GPU 서버가 없어도 되나요? 있는 장비를 써도 되나요?",
          answer:
            "장비가 없어도 시작할 수 있습니다. 장비는 고객사에서 구매하시고, 저희는 사용 인원과 업무에 맞는 사양을 제안하고 구매를 지원합니다. 이미 서버가 있다면 그대로 쓸 수 있는지 먼저 확인합니다.", // OWNER-CONFIRM
        },
        {
          question: "납품 후 유지보수는 어떻게 되나요?",
          answer: "운영·유지보수 계약으로 이어서 맡으실 수 있습니다. 새 문서 반영, 모델 교체, 장애 대응, 기능 개선 가운데 필요한 범위와 대응 시간을 계약할 때 함께 정합니다.", // OWNER-CONFIRM
        },
        {
          question: "구축 기간은 얼마나 걸리나요?",
          answer:
            "장비 조달, 사내 보안성 검토, 반입 절차, 문서 정리 상태에 따라 회사마다 크게 다릅니다. 확인하지 않은 채 짧은 기간을 약속드리지 않습니다. 점검을 마치면 장비, 설치, 포털, 인계 단계로 나눠 일정을 적어 드립니다.",
        },
      ],
    },
    {
      heading: "운영·유지보수",
      items: [
        {
          question: "다른 업체가 만든 시스템도 맡아 주나요?",
          answer:
            "네. 먼저 소스코드, 서버 접근 권한, 남아 있는 문서를 확인하는 인수 점검을 합니다. 점검 결과로 바로 운영할 수 있는 부분과 먼저 고쳐야 할 부분을 나눠 알려 드린 뒤 계약 범위를 정합니다.",
        },
        {
          question: "소스코드나 문서가 없는 시스템도 되나요?",
          answer:
            "상태에 따라 다릅니다. 서버에 남은 실행 파일과 데이터베이스로 어디까지 파악할 수 있는지 먼저 확인합니다. 유지보수보다 새로 만드는 편이 낫다고 판단되면 그렇게 말씀드립니다.",
        },
        {
          question: "상주해서 일할 수도 있나요?",
          answer: "네. 상주와 비상주 모두 가능합니다. 보안 때문에 원격 접속이 막힌 환경이면 상주나 정기 방문으로 진행합니다.",
        },
      ],
    },
    {
      heading: "성능·기술",
      items: [
        {
          question: "ChatGPT 같은 클라우드 AI만큼 성능이 나오나요?",
          answer:
            "업무에 따라 다릅니다. 사내 장비에서 돌아가는 모델이 모든 작업에서 최신 클라우드 모델만큼의 결과를 내지는 않습니다. 그래서 계약 전에 실제 업무 예시를 놓고 무엇이 되고 무엇이 어려운지 먼저 말씀드립니다.", // OWNER-CONFIRM
        },
        {
          question: "한글(HWP)·PDF·엑셀 문서도 검색할 수 있나요?",
          answer:
            "실제로 연결할 문서를 샘플로 받아 형식과 분량을 확인한 뒤 처리 방식을 정합니다. 바로 처리하기 어려운 형식은 견적 단계에서 미리 알려 드립니다.", // OWNER-CONFIRM
        },
        {
          question: "부서마다 볼 수 있는 문서를 나눌 수 있나요?",
          answer:
            "열람 권한을 나눠야 한다면 그 범위를 확인해 견적에 반영합니다. 인사 평가처럼 특히 민감한 문서는 처음부터 검색 대상에서 빼 두시기를 권합니다.", // OWNER-CONFIRM
        },
        {
          question: "어떤 AI 모델을 쓰나요?",
          answer:
            "외부 연결 없이 사내 장비에서 돌릴 수 있는 공개 모델 가운데 고릅니다. 장비 사양, 한국어 성능, 상업적 이용이 가능한 라이선스인지를 따져 함께 정합니다.", // OWNER-CONFIRM
        },
      ],
    },
  ] satisfies { heading: string; items: FaqItem[] }[],
  closing: "여기 없는 질문도 편하게 보내 주세요.",
  cta: "질문 보내기",
};

/* -------------------------------------------------------------------------- */
/* 문의                                                                        */
/* -------------------------------------------------------------------------- */

export const INQUIRY_TYPE_LABELS: Record<InquiryType, { title: string; description: string }> = {
  onprem: { title: "폐쇄망 온프레미스 AI 구축", description: "로컬 LLM·사내 문서 검색 포털" },
  custom: { title: "맞춤 시스템 구축 (SI)", description: "업무 시스템·웹/앱·시스템 연동·AI 기능" },
  sm: { title: "시스템 운영·유지보수 (SM)", description: "장애 대응·기능 개선·타사 시스템 인수" },
  undecided: { title: "아직 정하지 않았습니다", description: "상황을 듣고 맞는 방식을 함께 정합니다" },
};

export const CONTACT = {
  eyebrow: "문의",
  title: "엔지니어가 직접 읽고 답합니다",
  lead: "영업 담당자를 거치지 않고, 실제로 구축하고 운영할 사람이 처음부터 상담합니다.",
  stepsTitle: "문의 후 진행",
  steps: [
    "남겨 주신 내용을 검토해 이메일로 회신드립니다.",
    "통화나 미팅은 원하실 때만 잡습니다.", // OWNER-CONFIRM
    "범위와 일정을 정리한 견적을 드립니다.",
  ],
  reassuranceTitle: "진행 여부",
  reassurance: [
    "견적을 받아 보신 뒤 진행하지 않기로 하셔도 됩니다.", // OWNER-CONFIRM
    "저희 방식이 맞지 않는다고 판단되면 먼저 말씀드립니다.", // OWNER-CONFIRM
  ],
  emailAlternative: "이메일로 바로 보내셔도 됩니다:",
};

export const FORM = {
  intro: "회사·기관명, 성함, 회사 이메일과 개인정보 동의만 있으면 됩니다.",
  typeLegend: "문의 분야",
  fields: {
    company: { label: "회사·기관명", placeholder: "예: 주식회사 OO" },
    name: { label: "성함", placeholder: "홍길동" },
    title: { label: "부서·직함 (선택)", placeholder: "예: 정보보안팀 팀장" },
    email: { label: "회사 이메일", placeholder: "name@company.co.kr", hint: "회신은 이 주소로 드립니다." },
    phone: { label: "연락처 (선택)", placeholder: "010-0000-0000", hint: "비워 두시면 이메일로만 연락드립니다." },
    message: {
      label: "문의 내용 (선택)",
      hint: "기밀 정보는 빼고 지금 상황과 필요한 것, 원하시는 일정 정도를 적어 주세요.",
    },
    nda: { label: "상담 전에 NDA(비밀유지계약)를 먼저 체결하고 싶습니다." },
    consent: { label: "[필수] 개인정보 수집·이용에 동의합니다.", toggle: "내용 보기" },
  },
  messagePlaceholders: {
    onprem:
      "예) 직원 약 200명, 업무망과 인터넷망이 분리된 환경입니다. 사내 규정집과 업무 매뉴얼을 검색하는 AI 포털을 검토 중이며, GPU 서버는 아직 없습니다.",
    custom:
      "예) 엑셀로 하는 견적 업무를 자동화할 사내 웹 도구가 필요합니다. 기존 ERP 데이터와 연동해야 하고, 3개월 안에 쓰기 시작하는 것이 목표입니다.",
    sm:
      "예) 5년 전에 외주로 만든 사내 주문 관리 시스템이 있는데 개발사와 계약이 끝났습니다. 소스코드는 있고 문서는 없습니다. 장애 대응과 월 몇 건의 수정이 필요합니다.",
    undecided:
      "예) 사내에 AI를 도입하고 싶은데 어디서부터 시작할지 모르겠습니다. 상황을 설명드리고 의견을 듣고 싶습니다.",
  } satisfies Record<InquiryType, string>,
  submit: "상담 요청 보내기",
  submitting: "보내는 중…",
  submitNote: `${SITE.replyPromise}에 이메일로 회신드립니다.`,
  errorSummary: (count: number) => `입력 내용을 확인해 주세요. ${count}개 항목을 입력하거나 고쳐야 합니다.`,
  failed: "전송하지 못했습니다. 입력하신 내용은 그대로 있으니 잠시 후 다시 시도해 주세요.",
  network: "인터넷 연결이 불안정해 보내지 못했습니다. 입력하신 내용은 그대로 있으니 연결을 확인한 뒤 다시 보내 주세요.",
  stale: "사이트가 방금 업데이트되어 이 화면에서는 보낼 수 없습니다. 새로고침한 뒤 다시 보내 주세요. 입력하신 내용은 새로고침 후에도 남아 있습니다.",
  staleUnsaved:
    "사이트가 방금 업데이트되어 이 화면에서는 보낼 수 없습니다. 이 브라우저에서는 입력 내용을 임시 저장할 수 없으니, 문의 내용을 복사해 둔 뒤 새로고침해 다시 보내 주세요.",
  reload: "새로고침",
  fallbackEmail: (email: string) => `계속 문제가 생기면 ${email}로 보내 주세요.`,
  noscript: "문의 양식을 사용하려면 JavaScript가 필요합니다.",
  success: {
    title: "상담 요청을 받았습니다",
    body: (name: string, email: string) => `${name}님, ${SITE.replyPromise}에 ${email}로 회신드리겠습니다.`,
    steps: (nda: boolean) => [
      "담당 엔지니어가 남겨 주신 내용을 검토합니다.",
      "이메일로 회신드리고, 원하시면 통화나 미팅 일정을 잡습니다.", // OWNER-CONFIRM
      nda ? "요청하신 대로 NDA 체결 절차부터 안내해 드립니다." : "상세 자료는 NDA를 체결한 뒤에 받습니다.",
    ],
    spam: "회신 메일이 보이지 않으면 스팸함도 확인해 주세요.",
    reference: "접수 번호",
    again: "다른 문의 남기기",
  },
};

/** 문의자에게 보내는 접수 확인 메일(src/lib/contact/email.ts). 문의자가 쓴 글은 싣지 않습니다. */
export const CONFIRMATION_EMAIL = {
  subject: `[${SITE.name}] 상담 요청을 받았습니다`,
  title: "상담 요청을 받았습니다",
  lead: `남겨 주신 내용을 엔지니어가 읽고 ${SITE.replyPromise}에 이메일로 회신드리겠습니다.`,
  labels: { reference: "접수 번호", type: "문의 분야", receivedAt: "접수 시각" },
  stepsTitle: "다음 순서",
  steps: (nda: boolean) => [
    "담당 엔지니어가 남겨 주신 내용을 검토합니다.",
    "이메일로 회신드리고, 원하시면 통화나 미팅 일정을 잡습니다.",
    nda ? "요청하신 대로 NDA 체결 절차부터 안내해 드립니다." : "상세 자료는 NDA를 체결한 뒤에 받습니다. 기밀 자료는 아직 보내지 말아 주세요.",
  ],
  replyTo: "더 전하실 내용이 있으면 이 메일에 답장해 주세요.",
  sendOnly: "발신 전용 메일입니다. 답장은 확인할 수 없으니, 담당 엔지니어의 회신을 받은 뒤 그 메일에 답장해 주세요.",
  notYou: "상담을 요청한 적이 없다면 이 메일을 무시하셔도 됩니다.",
};

/* -------------------------------------------------------------------------- */
/* 개인정보                                                                     */
/* -------------------------------------------------------------------------- */

/**
 * 개인정보 처리 안내. 값이 비어 있는 항목은 화면에 표시되지 않습니다.
 * officer / contact / effectiveDate는 개인정보보호법상 공개해야 하는 항목이므로 출시 전에 채워 주세요.
 * 법적 고지이므로 문구 정리 대상에서 제외했습니다.
 */
export const PRIVACY = {
  required: "회사·기관명, 성함, 회사 이메일",
  optional: "부서·직함, 연락처, 문의 내용, NDA 체결 희망 여부",
  purpose: "상담 요청 확인과 회신, 상담 진행",
  retention: "상담 종료 후 1년. 삭제를 요청하시면 지체 없이 파기합니다.", // OWNER-CONFIRM
  // 실제로 쓰는 알림 서비스만 적습니다. Slack이나 Discord 알림을 켜면 여기에도 추가해 주세요.
  processors:
    "접수 내용은 담당자에게 이메일로 알리기 위해 메일 발송 서비스 Resend(미국)를 통해 전달되며, 이 웹사이트는 Vercel(미국)에서 운영됩니다. 문의 접수 시 네트워크로 전송되며, 위 보유 기간 동안 보관됩니다.",
  refusal: "동의를 거부하실 수 있으며, 이 경우 상담 요청을 접수할 수 없습니다.",
  // 책임자 이름 대신 담당 창구를 적었습니다. 이름과 전용 메일 주소가 정해지면 바꿔 주세요.
  officer: "Taco Studio 개인정보 담당" as string | undefined,
  contact: "이 사이트의 문의 양식 (문의 내용에 ‘개인정보 요청’이라고 적어 주세요)" as string | undefined,
  effectiveDate: "2026년 12월 23일" as string | undefined,
};

/** 없는 주소로 들어왔을 때의 안내(404). 제목은 제목용 글꼴 서브셋에 들어갑니다(display-text.ts). */
export const NOT_FOUND = {
  title: "페이지를 찾을 수 없습니다",
  body: "주소가 바뀌었거나 없는 페이지입니다. 첫 화면에서 서비스를 살펴보시거나 바로 상담을 요청해 주세요.",
  home: "첫 화면으로",
  contact: "상담 요청",
};

export const FOOTER = {
  confidentiality: "상담 중 받은 자료는 외부에 공개하지 않습니다.", // OWNER-CONFIRM
  privacyTitle: "개인정보처리방침",
};
