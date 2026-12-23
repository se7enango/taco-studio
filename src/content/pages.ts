/**
 * 서비스별·보안·소개 페이지의 문구. 주소는 /{slug}이며 app/[slug]/page.tsx가 그립니다.
 * - 구축 기간, 실적, 고객사 이름, 성능 수치는 적지 않습니다.
 * - 문구에 새로운 글자가 생기면 글꼴을 다시 만들어야 합니다(README의 '글꼴'). 빠진 글자는 bun test가 알려 줍니다.
 * - `// OWNER-CONFIRM` 표시는 site.ts와 같은 뜻입니다.
 */

import type { InquirySource, InquiryType } from "@/lib/contact/schema";
import { FAQ, SECURITY, type FaqItem } from "./site";

type BlockBase = { id: string; eyebrow: string; title: string; lead?: string };

/** open: 고객사 환경에 따라 달라져 점검할 때 정하는 항목 */
export type SecurityAnswer = { question: string; answer: string; open?: boolean };

export type Block = BlockBase &
  (
    | { kind: "grid"; items: { term: string; description: string }[] }
    | { kind: "steps"; items: { title: string; body: string }[] }
    | { kind: "compare"; columns: [string, string]; rows: { term: string; values: [string, string] }[]; note?: string }
    | { kind: "lists"; groups: { title: string; items: string[] }[]; note?: string }
    | { kind: "answers"; groups: { title: string; items: SecurityAnswer[] }[]; note?: string }
    | { kind: "change"; before: { title: string; steps: string[] }; after: { title: string; steps: string[] }; caption: string }
    | { kind: "tracks"; tracks: { title: string; steps: string[] }[]; result: string }
    | { kind: "portal" }
    | { kind: "diagram" }
  );

export type PageContent = {
  slug: string;
  nav: string;
  eyebrow: string;
  title: string;
  lead: string;
  cta: string;
  inquiry: InquiryType;
  source: InquirySource;
  meta: { title: string; description: string };
  blocks: Block[];
  faq?: FaqItem[];
};

const allFaq: FaqItem[] = FAQ.groups.flatMap((group) => group.items);

/** 첫 화면의 FAQ에서 그 페이지에 맞는 질문을 골라 옵니다. 질문을 고쳐 찾지 못하면 빌드와 테스트가 실패합니다. */
function pickFaq(...starts: string[]): FaqItem[] {
  return starts.map((start) => {
    const item = allFaq.find(({ question }) => question.startsWith(start));
    if (!item) throw new Error(`FAQ에 '${start}'로 시작하는 질문이 없습니다.`);
    return { question: item.question, answer: item.answer };
  });
}

export const PAGES: readonly PageContent[] = [
  {
    slug: "onprem-ai",
    nav: "AI 구축",
    eyebrow: "A · 폐쇄망 온프레미스 AI 구축",
    title: "사내 자료를 밖으로 내보내지 않는 AI",
    lead: "질문도, 문서도, 답변도 회사 안에서만 오갑니다. 장비 선정과 설치, 사내 문서 검색 포털, 운영 담당자 인계까지 한 곳에서 맡습니다.",
    cta: "AI 구축 상담 요청",
    inquiry: "onprem",
    source: "page-onprem",
    meta: {
      title: "폐쇄망 온프레미스 AI 구축",
      description:
        "망분리 환경에서 로컬 LLM과 사내 문서 검색(RAG) 포털을 구축합니다. 동작 방식, 구성 요소, 클라우드 AI와의 차이, 준비할 것을 설명합니다.",
    },
    blocks: [
      {
        kind: "portal",
        id: "portal",
        eyebrow: "쓰는 모습",
        title: "직원은 평소처럼 브라우저만 엽니다",
        lead: "사내 주소로 접속해 질문을 적으면 됩니다. 새 프로그램을 설치하거나 명령어를 배울 필요가 없습니다.",
      },
      {
        kind: "steps",
        id: "how",
        eyebrow: "동작 방식",
        title: "질문 하나가 답이 되기까지",
        lead: "AI가 외운 지식으로 답하는 것이 아니라, 회사 문서를 먼저 찾아 읽고 답하는 방식(RAG)입니다.",
        items: [
          { title: "질문", body: "직원이 사내 포털에 평소 쓰는 말로 질문합니다." },
          { title: "문서 찾기", body: "미리 색인해 둔 사내 문서에서 질문과 뜻이 가까운 부분을 찾습니다." },
          { title: "답변 작성", body: "사내 GPU 서버의 언어 모델이 찾은 내용을 바탕으로 답을 씁니다." },
          { title: "근거 확인", body: "어느 문서를 보고 답했는지 함께 보여 주어 직원이 원문을 확인할 수 있습니다." },
        ],
      },
      {
        kind: "grid",
        id: "parts",
        eyebrow: "구성 요소",
        title: "네 가지를 한 번에 맞춥니다",
        lead: "따로 들이면 서로 맞지 않아 멈추기 쉬운 부분입니다.",
        items: [
          { term: "장비", description: "동시에 쓰는 인원과 모델 크기에 맞춰 GPU 서버 사양을 제안합니다. 이미 가진 장비가 있으면 쓸 수 있는지 먼저 확인합니다." },
          { term: "언어 모델", description: "인터넷 없이 돌릴 수 있는 공개 모델 가운데 한국어 성능과 상업적 이용 조건을 확인해 고릅니다." },
          { term: "문서 색인", description: "규정집, 매뉴얼, 보고서를 검색할 수 있는 형태로 바꿉니다. 문서가 바뀌면 다시 반영하는 방법도 함께 정합니다." },
          { term: "사내 포털", description: "직원이 실제로 쓰는 화면입니다. 회사의 로그인 방식과 문서 열람 범위를 확인해 설계에 반영합니다." },
        ],
      },
      {
        kind: "compare",
        id: "compare",
        eyebrow: "비교",
        title: "클라우드 AI와 무엇이 다른가",
        lead: "모든 회사에 온프레미스가 정답은 아닙니다. 자료를 외부로 보내도 된다면 클라우드 AI가 더 간단합니다.",
        columns: ["클라우드 AI", "온프레미스 AI"],
        rows: [
          { term: "자료 위치", values: ["외부 사업자 서버로 전송", "사내 서버 안에만 보관"] },
          { term: "인터넷", values: ["항상 필요", "필요 없음"] },
          { term: "모델 성능", values: ["최신 대형 모델 사용", "사내 장비에서 돌아가는 모델로 한정"] },
          { term: "비용", values: ["사용량이나 인원만큼 계속 지출", "초기 장비와 구축 비용이 크고, 이후 전기와 운영 비용"] },
          { term: "시작", values: ["가입하면 바로 사용", "장비, 보안 절차, 문서 준비 필요"] },
        ],
      },
      {
        kind: "grid",
        id: "schedule",
        eyebrow: "일정",
        title: "일정은 이 네 가지가 좌우합니다",
        lead: "그래서 확인하기 전에는 기간을 약속하지 않습니다.",
        items: [
          { term: "장비 조달", description: "GPU 서버는 견적, 발주, 납품에 시간이 걸립니다. 쓸 수 있는 장비가 이미 있으면 가장 많이 줄어듭니다." },
          { term: "보안성 검토", description: "사내 심의 일정과 제출 자료의 범위에 따라 달라집니다. 필요한 자료를 미리 확인해 함께 준비합니다." },
          { term: "문서 상태", description: "스캔본이 많거나 최신본이 무엇인지 불분명하면 정리가 먼저 필요합니다." },
          { term: "연동 범위", description: "사내 로그인, 그룹웨어, 문서 관리 시스템과 연결할수록 확인할 것이 늘어납니다." },
        ],
      },
      {
        kind: "lists",
        id: "prepare",
        eyebrow: "준비",
        title: "상담 전에 알아 두시면 좋은 것",
        groups: [
          { title: "업무", items: ["AI로 줄이고 싶은 일", "자주 나오는 질문 몇 가지", "사용할 부서와 대략의 인원"] },
          { title: "문서", items: ["대상 문서의 종류와 형식", "대략의 분량", "부서별로 열람을 나눠야 하는지"] },
          { title: "환경", items: ["망분리 여부", "보유한 서버와 GPU", "외부 장비와 파일의 반입 절차"] },
        ],
        note: "다 모르셔도 괜찮습니다. 비어 있는 부분은 상담하면서 함께 확인합니다.",
      },
    ],
    faq: pickFaq("비용은", "구축 기간은", "GPU 서버가", "ChatGPT", "한글(HWP)", "부서마다", "어떤 AI 모델"),
  },
  {
    slug: "si",
    nav: "시스템 구축",
    eyebrow: "B · SI",
    title: "업무에 맞는 시스템을 처음부터 끝까지",
    lead: "무엇을 만들지 정리하는 일부터 개발, 배포, 인계까지 맡습니다. 필요한 기간에는 엔지니어가 고객 현장에 들어가 함께 일합니다.",
    cta: "시스템 구축 상담 요청",
    inquiry: "custom",
    source: "page-si",
    meta: {
      title: "맞춤 시스템 구축 (SI)",
      description:
        "업무 시스템, 웹과 앱, 시스템 연동, AI 기능을 요구사항 정리부터 배포와 인계까지 구축합니다. 소스코드를 포함한 산출물을 넘겨 드립니다.",
    },
    blocks: [
      {
        kind: "grid",
        id: "what",
        eyebrow: "만드는 것",
        title: "이런 일을 맡습니다",
        lead: "목록에 없어도 괜찮습니다. 필요한 것을 말씀해 주시면 가능한지부터 알려 드립니다.",
        items: [
          { term: "업무 시스템", description: "신청과 승인, 재고, 주문, 정산처럼 엑셀과 메일로 하던 일을 한 화면으로 옮깁니다." },
          { term: "웹과 앱", description: "고객용 서비스, 사내 포털, 관리자 화면을 기획 단계부터 함께 만듭니다." },
          { term: "시스템 연동", description: "ERP, 그룹웨어, 외부 서비스에 흩어진 데이터를 연결해 두 번 입력하는 일을 없앱니다." },
          { term: "AI 기능", description: "쓰던 시스템에 챗봇, 문서 분류, 요약, 업무 자동화를 붙입니다." },
          { term: "데이터 정리", description: "형식이 제각각인 데이터를 모으고 다듬어 조회와 분석에 쓸 수 있게 합니다." },
          { term: "노후 시스템 전환", description: "오래된 시스템을 새 환경으로 옮깁니다. 데이터 이전과 병행 운영 계획도 함께 세웁니다." },
        ],
      },
      {
        kind: "change",
        id: "example",
        eyebrow: "예시",
        title: "흩어진 일을 한 흐름으로 모읍니다",
        before: { title: "지금", steps: ["엑셀 양식에 신청 내용 입력", "메일로 승인 요청", "담당자가 ERP에 다시 입력", "진행 상황은 전화로 확인"] },
        after: { title: "바꾼 뒤", steps: ["한 화면에서 신청", "승인자에게 자동 알림", "승인하면 ERP에 바로 반영", "진행 상황도 같은 화면에서 확인"] },
        caption: "구매 신청 업무를 예로 든 그림입니다. 화면과 연동 범위는 실제 업무에 맞춰 정합니다.",
      },
      {
        kind: "steps",
        id: "flow",
        eyebrow: "진행 순서",
        title: "중간 결과를 계속 보여 드립니다",
        items: [
          { title: "요구사항 정리", body: "지금 일하는 방식을 듣고, 만들 것과 만들지 않을 것을 글로 나눕니다." },
          { title: "설계", body: "화면 흐름, 데이터 구조, 연동 방식을 정하고 함께 확인합니다." },
          { title: "개발", body: "짧은 주기로 나눠 만들고, 주기마다 실제로 동작하는 화면을 보여 드립니다." },
          { title: "검수와 배포", body: "실제 업무 순서대로 써 보며 확인하고, 운영 환경에 올립니다." },
          { title: "인계", body: "소스코드와 문서를 넘기고, 이어서 운영할 분에게 설명해 드립니다." },
        ],
      },
      {
        kind: "grid",
        id: "how",
        eyebrow: "일하는 방식",
        title: "나중에 다투지 않도록 먼저 정합니다",
        items: [
          { term: "범위를 글로 남깁니다", description: "포함하는 것과 포함하지 않는 것을 견적서에 함께 적습니다." },
          { term: "바뀐 요구는 따로 다룹니다", description: "만드는 도중에 필요한 것이 바뀌면 일정과 비용에 주는 영향을 먼저 알려 드리고 결정을 받습니다." },
          { term: "어려운 일은 일찍 말합니다", description: "연동이 막히거나 예상과 다른 점이 나오면 다음 주기를 기다리지 않고 공유합니다." },
          { term: "특정 회사에 묶이지 않게 합니다", description: "널리 쓰이는 기술을 고르고 문서를 남겨, 다른 개발자도 이어받을 수 있게 합니다." },
        ],
      },
      {
        kind: "lists",
        id: "handover",
        eyebrow: "산출물",
        title: "끝나면 이런 것을 받으십니다",
        groups: [
          { title: "코드", items: ["전체 소스코드와 변경 이력", "설치와 배포 방법", "데이터베이스 구조"] },
          { title: "문서", items: ["요구사항 명세", "화면과 기능 설명", "외부 연동 목록"] },
          { title: "운영", items: ["관리자 사용 안내", "백업과 복구 방법", "자주 생기는 문제와 대처"] },
        ],
        note: "실제 항목은 규모에 맞춰 정하고 계약서에 적습니다.",
      },
    ],
    faq: pickFaq("비용은", "소스코드도", "납품 후"),
  },
  {
    slug: "sm",
    nav: "운영·유지보수",
    eyebrow: "C · SM",
    title: "멈추면 안 되는 시스템, 이어서 맡습니다",
    lead: "직접 만든 시스템은 물론 다른 업체가 만든 시스템도 넘겨받아 운영합니다. 장애 대응, 기능 개선, 데이터 보정까지 맡습니다.",
    cta: "운영·유지보수 상담 요청",
    inquiry: "sm",
    source: "page-sm",
    meta: {
      title: "시스템 운영·유지보수 (SM)",
      description:
        "다른 업체가 만든 시스템도 인수 점검 후 운영합니다. 장애 대응, 기능 개선, 상주와 비상주 운영 방식, 인수 절차와 준비할 자료를 설명합니다.",
    },
    blocks: [
      {
        kind: "grid",
        id: "what",
        eyebrow: "맡는 일",
        title: "매일 쓰는 시스템을 돌봅니다",
        items: [
          { term: "장애 대응", description: "원인을 찾아 복구하고, 같은 일이 되풀이되지 않도록 조치한 내용을 남깁니다." },
          { term: "기능 개선", description: "화면 수정, 항목 추가, 보고서 변경처럼 쌓여 있던 요청을 우선순위대로 처리합니다." },
          { term: "데이터 작업", description: "잘못 들어간 데이터를 바로잡고, 필요한 자료를 뽑아 드립니다." },
          { term: "환경 관리", description: "서버 용량, 백업, 인증서 만료, 보안 업데이트를 점검합니다." },
        ],
      },
      {
        kind: "tracks",
        id: "cycle",
        eyebrow: "처리 흐름",
        title: "급한 일과 쌓인 일을 나눠 처리합니다",
        lead: "장애는 복구가 먼저이고, 개선 요청은 다른 기능에 주는 영향을 확인한 뒤 고칩니다.",
        // OWNER-CONFIRM: 실제로 일하는 순서와 다르면 고쳐 주세요.
        tracks: [
          { title: "장애", steps: ["알림이나 신고 확인", "서비스 먼저 복구", "원인 분석", "재발 방지 조치"] },
          { title: "개선 요청", steps: ["요청 접수", "영향과 우선순위 확인", "수정과 검수", "운영 환경에 배포"] },
        ],
        result: "처리한 내용을 기록하고 정기적으로 공유",
      },
      {
        kind: "steps",
        id: "takeover",
        eyebrow: "인수 절차",
        title: "처음 보는 시스템도 순서대로 파악합니다",
        lead: "소스코드를 받자마자 고치지 않습니다. 무엇이 어떻게 돌아가는지 먼저 확인합니다.",
        items: [
          { title: "자료 확인", body: "소스코드, 서버, 데이터베이스, 문서가 어디까지 남아 있는지 확인합니다." },
          { title: "인수 점검", body: "같은 환경을 만들어 실행해 보고, 위험한 부분과 급한 문제를 정리합니다." },
          { title: "범위 합의", body: "점검 결과를 놓고 맡을 일, 대응 시간, 연락 방법을 정합니다." },
          { title: "병행 운영", body: "가능하면 기존 담당자와 함께 운영하며 업무를 넘겨받습니다." },
          { title: "운영 시작", body: "처리한 일을 기록하고 정기적으로 공유합니다." },
        ],
      },
      {
        kind: "compare",
        id: "mode",
        eyebrow: "운영 방식",
        title: "상주와 비상주, 업무에 맞게 고릅니다",
        columns: ["상주", "비상주"],
        rows: [
          { term: "맞는 경우", values: ["요청이 매일 있거나 원격 접속이 막힌 환경", "요청이 가끔 있고 원격이나 방문으로 충분한 환경"] },
          { term: "일하는 곳", values: ["고객사 사무실", "원격 접속 또는 정기 방문"] },
          { term: "요청 방법", values: ["현장에서 바로 전달", "정해 둔 창구로 접수"] },
          { term: "대응 시간", values: ["계약한 근무 시간", "계약할 때 정한 기준"] },
        ],
        note: "처음에는 상주로 시작해 안정된 뒤 비상주로 바꾸는 방식도 가능합니다.", // OWNER-CONFIRM
      },
      {
        kind: "lists",
        id: "prepare",
        eyebrow: "준비",
        title: "있으면 점검이 빨라지는 자료",
        groups: [
          { title: "시스템", items: ["소스코드", "서버와 데이터베이스 접속 방법", "사용 중인 외부 서비스 목록"] },
          { title: "문서", items: ["설계서나 매뉴얼", "기존 유지보수 계약서", "최근 장애와 요청 내역"] },
          { title: "사람", items: ["업무를 잘 아는 담당자", "기존 개발사 연락처", "권한을 승인할 분"] },
        ],
        note: "일부가 없어도 점검은 시작할 수 있습니다. 접속 정보와 비밀번호는 문의 양식에 적지 말아 주세요.",
      },
    ],
    faq: pickFaq("다른 업체가", "소스코드나 문서가", "상주해서", "비용은"),
  },
  {
    slug: "security",
    nav: "보안",
    eyebrow: "보안",
    title: "보안 담당자가 먼저 확인하는 것들",
    lead: "폐쇄망 온프레미스 AI 구축을 검토할 때 나오는 질문과 기본 방침을 정리했습니다. 고객사 규정이 더 엄격하면 그 규정을 따릅니다.",
    cta: "NDA 체결 후 상담 요청",
    inquiry: "onprem",
    source: "page-security",
    meta: {
      title: "폐쇄망 AI 보안 구성과 검토 항목",
      description:
        "온프레미스 AI의 데이터 흐름, 원격 접속, 반입 절차, 기밀 유지 방침과 사내 보안성 검토에서 확인할 항목을 정리했습니다.",
    },
    blocks: [
      {
        kind: "diagram",
        id: "flow",
        eyebrow: "데이터 흐름",
        title: "모든 처리가 사내망 안에서 끝납니다",
        lead: SECURITY.items[0].description,
      },
      {
        kind: "grid",
        id: "policy",
        eyebrow: "작업 방침",
        title: "고객사 절차를 그대로 따릅니다",
        items: SECURITY.items.slice(1).map(({ term, description }) => ({ term, description })),
      },
      {
        kind: "answers",
        id: "checklist",
        eyebrow: "검토 항목",
        title: "보안성 검토 때 확인할 질문",
        lead: "온프레미스 AI 구축의 기본 방침입니다. 다른 업체를 검토할 때도 같은 질문을 해 보시길 권합니다.",
        // OWNER-CONFIRM: 아래 답은 기존 문구의 방침을 질문에 맞춰 옮긴 것입니다. 실제 방침과 다르면 고쳐 주세요.
        groups: [
          {
            title: "망과 통신",
            items: [
              { question: "외부로 나가는 통신이 있는가", answer: "없습니다. 인터넷이나 클라우드 AI를 호출하지 않습니다." },
              { question: "설치와 업데이트 때 인터넷이 필요한가", answer: "필요 없습니다. 파일은 고객사 반입 절차에 따라 들여옵니다." },
              { question: "사용하는 포트와 접속 구간은 어디인가", answer: "망 구성을 확인한 뒤 구성도에 적어 드립니다.", open: true },
            ],
          },
          {
            title: "계정과 권한",
            items: [
              { question: "누가 포털에 접속할 수 있는가", answer: "고객사가 정한 사용자만 접속합니다. 로그인 방식은 함께 정합니다.", open: true },
              { question: "부서별로 볼 수 있는 문서를 나누는가", answer: "나눠야 한다면 범위를 확인해 견적에 반영합니다.", open: true },
              { question: "관리자 권한은 누가 갖는가", answer: "고객사 운영 담당자를 기준으로, 권한 범위를 함께 정합니다.", open: true },
            ],
          },
          {
            title: "데이터",
            items: [
              { question: "원본과 색인은 어디에 저장되는가", answer: "고객사 장비에만 저장됩니다." },
              { question: "질문과 답변 기록을 남기는가", answer: "남길지, 얼마나 보관할지 고객사 기준에 맞춥니다.", open: true },
              { question: "계약이 끝나면 자료는 어떻게 되는가", answer: "모두 고객사 장비에 있으므로 보관과 삭제를 고객사가 결정합니다." },
            ],
          },
          {
            title: "모델과 소프트웨어",
            items: [
              { question: "모델의 출처와 라이선스는 무엇인가", answer: "상업적 이용이 가능한 공개 모델을 쓰며, 이름과 라이선스를 알려 드립니다." },
              { question: "입력한 자료가 모델 학습에 쓰이는가", answer: "쓰이지 않습니다. 모델은 찾은 문서를 읽고 답을 쓸 뿐입니다." },
              { question: "반입 파일의 무결성은 어떻게 확인하는가", answer: "고객사 반입 기준에 맞춰 확인 방법을 정합니다.", open: true },
            ],
          },
          {
            title: "작업자",
            items: [
              { question: "보안 서약과 NDA를 체결하는가", answer: "체결합니다. 원하시면 첫 상담 전에 진행합니다." },
              { question: "현장에 들어오는 인원은 누구인가", answer: "고객사 출입 절차에 따라 미리 알려 드립니다." },
              { question: "노트북과 저장 매체는 어떻게 관리하는가", answer: "고객사 반입 규정을 따릅니다." },
            ],
          },
          {
            title: "운영",
            items: [
              { question: "장애가 나면 어떻게 접속하는가", answer: "고객사가 허용한 방식으로만 접속합니다. 원격이 막힌 환경의 방문 방식은 계약에서 정합니다.", open: true },
              { question: "보안 업데이트는 어떻게 반영하는가", answer: "고객사 반입 절차를 거쳐 반영하며, 주기는 운영 계약에서 정합니다.", open: true },
              { question: "작업 기록을 남기는가", answer: "기록할 항목과 전달 방식을 고객사 기준에 맞춰 정합니다.", open: true },
            ],
          },
        ],
        note: "‘점검 때 확정’ 표시가 있는 항목은 고객사 환경에 따라 달라지므로, 함께 확인해 문서로 정리해 드립니다.",
      },
    ],
  },
  {
    slug: "about",
    nav: "소개",
    eyebrow: "소개",
    title: "만들어 본 사람, 운영해 본 사람이 맡습니다",
    // OWNER-CONFIRM: 경력 연수, 소속, 고객사 이름은 적지 않습니다.
    lead: "Taco Studio는 대기업 현장에서 시스템 구축과 운영을 직접 해온 엔지니어가 일하는 스튜디오입니다. AI를 붙이는 일도, 오래된 시스템을 돌보는 일도 같은 기준으로 합니다.",
    cta: "상담 요청하기",
    inquiry: "undecided",
    source: "page-about",
    meta: {
      title: "소개",
      description: "대기업 현장에서 시스템 구축과 운영을 직접 해온 엔지니어가 AI 구축, 시스템 구축, 운영·유지보수를 맡습니다. Taco Studio가 일하는 기준을 소개합니다.",
    },
    blocks: [
      {
        kind: "grid",
        id: "principles",
        eyebrow: "일하는 기준",
        title: "약속을 적게 하고, 한 약속은 지킵니다",
        items: [
          { term: "안 되는 것부터 말합니다", description: "사내 장비의 AI로 어려운 일, 예산 안에서 무리인 일을 계약 전에 알려 드립니다." },
          { term: "확인하지 않은 기간은 약속하지 않습니다", description: "점검을 마친 뒤 근거가 있는 일정을 드립니다." },
          { term: "운영할 사람을 생각하고 만듭니다", description: "운영하면서 겪는 불편을 알기 때문에 기록, 백업, 복구 방법을 처음부터 챙깁니다." },
          { term: "필요 없는 일은 권하지 않습니다", description: "새로 만들지 않아도 해결된다면 그 방법을 먼저 말씀드립니다." },
        ],
      },
      {
        kind: "lists",
        id: "range",
        eyebrow: "맡는 범위",
        title: "한 팀이 이어서 맡습니다",
        lead: "구축한 사람과 운영하는 사람이 달라 생기는 공백을 줄입니다.",
        groups: [
          { title: "AI 구축", items: ["GPU 서버 사양 제안과 설치", "로컬 LLM과 문서 검색", "사내 포털"] },
          { title: "시스템 구축", items: ["업무 시스템과 웹, 앱", "시스템 연동", "노후 시스템 전환"] },
          { title: "운영·유지보수", items: ["장애 대응과 기능 개선", "타사 시스템 인수", "상주와 비상주 운영"] },
        ],
      },
    ],
  },
];

export function findPage(slug: string): PageContent | undefined {
  return PAGES.find((page) => page.slug === slug);
}

/** 서비스 카드에서 연결하는 상세 페이지 */
export const SERVICE_PATHS = { onprem: "/onprem-ai", custom: "/si", sm: "/sm" } as const;

export const BROCHURE = { href: "/taco-studio-brochure.pdf", label: "소개서 PDF" } as const;
