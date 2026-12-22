# TACO STUDIO (`taco-studio.ai`)

폐쇄망 온프레미스 AI 구축, 맞춤 시스템 구축(SI), 운영·유지보수(SM)를 하는 Taco Studio의 공식 웹사이트입니다.
방문자가 서비스를 이해하고 상담 요청을 남기도록 만드는 것이 목적입니다. 첫 화면과 상세 페이지 다섯 개(`/onprem-ai`, `/si`, `/sm`, `/security`, `/about`)로 이루어져 있고, 모든 페이지 아래에 문의 양식이 있습니다.

## 요구 사항

- [bun](https://bun.sh) 1.4 이상
- Node.js 22 (`package.json`의 `engines`; Next.js 16 최소 요구 사항은 20.9)

## 명령어

```bash
bun install          # 의존성 설치
bun run dev          # 개발 서버 (http://localhost:3000)
bun run build        # 프로덕션 빌드
bun run start        # 빌드 결과 실행
bun run lint         # ESLint
bun run typecheck    # TypeScript 검사 (next typegen으로 라우트 타입을 먼저 만듭니다)
bun test             # 단위 테스트 (문의 검증·알림 포맷·전송·서버 액션·문구 배치 규칙)
```

`bun run font:subset`(제목 글꼴)과 `bun run brochure`(소개서 PDF)는 문구를 고쳤을 때만 실행합니다. 아래 '문구 수정'을 참고하세요.

## 환경 변수

상담 요청은 메일(Resend)로 담당자에게 전달됩니다. Slack과 Discord는 선택 사항이며, 설정된 채널 **모두**에 동시에 보냅니다.
`.env.example`을 `.env.local`로 복사해 값을 채우고, Vercel에서는 **Settings → Environment Variables**에 등록하세요.

| 변수 | 설명 |
|---|---|
| `RESEND_API_KEY` | [Resend](https://resend.com/api-keys) API 키. 권한은 Sending access면 충분합니다. |
| `INQUIRY_EMAIL_TO` | 알림을 받을 메일 주소. `RESEND_API_KEY`와 함께 있어야 메일을 보냅니다. |
| `INQUIRY_CONFIRMATION` | (선택) `on`이면 문의자에게 접수 확인 메일을 보냅니다. 남의 주소로 대량 발송하는 데 쓰일 수 있으니 아래 요청 수 제한을 먼저 걸고 켜세요. 켜면 개인정보 안내(`PRIVACY.processors`)에 접수 확인 메일 발송도 적어 주세요. |
| `SLACK_WEBHOOK_URL` | (선택) Slack Incoming Webhook URL. [만드는 방법](https://api.slack.com/messaging/webhooks) |
| `DISCORD_WEBHOOK_URL` | (선택) Discord 채널 웹훅 URL. 채널 설정 → 연동 → 웹후크에서 만듭니다. |

메일은 `notify@taco-studio.ai`에서 보내며(`src/lib/contact/email.ts`의 `EMAIL_FROM`), 이 도메인이 Resend에서 인증(Verified)되어 있어야 합니다. 알림 메일에 답장하면 문의자에게 바로 갑니다.
Slack이나 Discord를 켜면 개인정보 안내(`site.ts`의 `PRIVACY.processors`)에도 그 서비스를 추가하세요.

전송 결과에 따른 동작은 다음과 같습니다.

- **하나라도 전달 성공**: 방문자에게 접수 완료를 보여 줍니다.
- **설정된 채널이 모두 실패**: 방문자에게 다시 시도해 달라고 안내하고 입력값은 그대로 둡니다. 서버 로그에 `LEAD_NOT_DELIVERED`와 함께 문의 내용을 남깁니다.
- **채널이 하나도 설정되지 않음**: 위와 똑같이 실패로 처리합니다. 환경 변수를 Production에만 등록했다면 Vercel 미리보기 주소에서는 문의가 실패로 나오는 것이 정상입니다.

전달에 실패한 문의는 내용 전체가 로그에 남지만, Vercel 로그는 보관 기간이 짧습니다. Discord는 본문 길이 제한(2,000자) 때문에 문의 내용을 임베드에 따로 담아 보냅니다.

### 스팸 대응

- 사람에게 보이지 않는 필드(허니팟)가 채워진 요청은 알림을 보내지 않고 `INQUIRY_DROPPED_HONEYPOT`로 로그에만 남깁니다.
- 페이지를 연 지 3초 안에 제출된 요청은 사람일 수도 있으므로 버리지 않고, 알림 맨 위에 `확인 필요` 표시를 붙여 보냅니다.
- 스크립트로 직접 보내는 대량 요청은 코드로 막지 않습니다. Vercel **Firewall → Rules**에서 요청 수 제한 규칙을 추가하세요(예: 경로 조건 없이 `next-action` 헤더가 있는 POST 요청을 IP당 분당 5회로 제한. 서버 액션은 어느 경로로 보내도 실행되므로 경로를 `/`로 한정하면 우회됩니다. 이 사이트에는 다른 POST가 없으므로 "모든 POST"로 잡아도 됩니다).

알림에는 진입 경로(어느 버튼을 눌러 들어왔는지)가 함께 표시되므로, 별도의 분석 도구 없이도 섹션별 전환을 확인할 수 있습니다.
특정 서비스로 바로 연결되는 공유 링크도 쓸 수 있습니다: `https://taco-studio.ai/?type=onprem#contact`, `?type=custom#contact`, `?type=sm#contact`.

## 구조

```
src/
  app/                 레이아웃, 첫 화면, 상세 페이지([slug]), 소개서 원본(brochure), 404, 메타데이터(OG 이미지·아이콘·robots·sitemap), 전역 스타일, 제목 글꼴
  actions/             상담 요청 Server Action (+ 테스트)
  components/
    site-header.tsx    상단 메뉴 (header-cta.tsx: 첫 화면을 지나면 바뀌는 상담 요청 버튼)
    site-footer.tsx    바닥글 (privacy-policy.tsx: 개인정보처리방침)
    sections/          첫 화면의 섹션 (모두 서버 컴포넌트)
    page-blocks.tsx    상세 페이지의 섹션 모양 (설명 격자·단계·비교표·목록)
    contact/           문의 양식 (클라이언트 컴포넌트)
    ui/                섹션 틀·제목(section.tsx), 링크·버튼(links.tsx), 기호 아이콘(icons.tsx)
  content/             site.ts: 첫 화면·문의·메일 문구와 약속, pages.ts: 상세 페이지 문구, display-text.ts: 제목 글꼴에 담을 문구 (+ 테스트)
  lib/contact/         입력 검증, 상담 요청 링크(CTA) 연결, 메일 템플릿(email.ts), 메신저 포맷(format.ts), 전송(notify.ts) (+ 테스트)
  lib/json-ld.ts       검색 엔진용 구조화 데이터
  lib/typography.tsx   한글 줄바꿈 보정(keepTogether)
scripts/               제목 글꼴 서브셋(bun run font:subset), 소개서 PDF(bun run brochure) 생성
public/                소개서 PDF
.github/workflows/     CI: lint, typecheck, test, build
prototype/             과거 디자인 시안 보관용 (빌드와 무관)
```

### 문구 수정

화면에 보이는 문구는 `src/content/site.ts`(첫 화면, 문의, 메일)와 `src/content/pages.ts`(상세 페이지)에 있습니다. 예외는 입력 오류 문구(`src/lib/contact/schema.ts`), 알림 항목 이름(`src/lib/contact/format.ts`), 그리고 메뉴 이름표·건너뛰기 링크·동의 안내 항목명처럼 컴포넌트에 붙은 짧은 화면 장치 문구입니다. 회신 약속(`REPLY`, 지금은 영업일 기준 24시간 이내)은 파일 맨 위의 상수 하나만 바꾸면 됩니다. 구축 기간은 숫자로 약속하지 않으며(`DELIVERY`), 테스트가 이를 지킵니다.
페이지·메타데이터·구조화 데이터·알림 메시지가 모두 이 파일을 읽으므로, 값을 한 번만 바꾸면 사이트 전체에 반영됩니다.

### 소개서 PDF

`public/taco-studio-brochure.pdf`는 `/brochure` 페이지를 인쇄한 파일입니다. 문구를 고쳐도 저절로 바뀌지 않으므로, 서비스·보안·진행 과정 문구를 고치면 `scripts/make-brochure.ts` 맨 위의 안내대로 `bun run brochure`를 실행해 다시 만들어 주세요.

### 제목 글꼴

제목에 쓰는 한글 명조(Noto Serif KR)는 첫 화면 용량을 줄이려고 제목에 쓰인 글자만 담은 파일(`src/app/fonts/noto-serif-kr-display.woff2`, 약 110KB)을 씁니다.
제목 문구를 바꾸면 `scripts/subset-display-font.ts` 맨 위의 안내대로 `bun run font:subset`으로 다시 만들어 주세요. 다시 만들지 않으면 `bun test`(`src/content/display-text.test.ts`)와 CI가 빠진 글자를 알려 주며 실패합니다. 그대로 배포되더라도 빠진 글자는 Google Fonts의 Noto Serif KR에서 그 글자가 든 조각만 받아 와 같은 글꼴로 보이므로 화면이 깨지지는 않습니다. 글꼴 라이선스는 `src/app/fonts/OFL.txt`(SIL Open Font License)입니다.

`prototype/index.html`은 검증되지 않은 시안입니다. 그 안의 가격, 인증, 계약 조건, 수치, 경쟁사 비교는 사실로 확인된 것이 아니므로 실제 사이트로 옮기지 마세요.

## 출시 전 체크리스트

사실이 아닌 내용을 지어내지 않기 위해 아래 항목은 비워 두었습니다. 값이 없으면 화면에 표시되지 않습니다.

**반드시 필요**
- [ ] `RESEND_API_KEY`와 `INQUIRY_EMAIL_TO` 설정, Resend 도메인 인증
- [ ] 개인정보 처리 정보 (`PRIVACY`): 개인정보 보호책임자, 열람·삭제 요청 연락처, 보유 기간 확정, 시행일

**권장**
- [ ] 공개 문의 이메일 (`SITE.contactEmail`): 문의 섹션, 오류 안내, 구조화 데이터에 표시됩니다
- [ ] 사업자 정보 (`SITE.business`): 상호, 대표자, 사업자등록번호, 주소
- [ ] 검색 엔진 소유 확인 코드 (`SITE.verification`): [네이버 서치어드바이저](https://searchadvisor.naver.com), Google Search Console. 등록 후 `https://taco-studio.ai/sitemap.xml`을 제출하세요
- [ ] 정식 로고로 `src/app/icon.svg`, `src/app/favicon.ico`, `src/app/apple-icon.tsx` 교체 (지금은 임시 "T" 모노그램)
- [ ] Vercel Firewall 요청 수 제한 규칙과 Skew Protection 설정 (아래 배포 참고)

**문구 확인**: `site.ts`에서 `// OWNER-CONFIRM` 표시가 붙은 문장은 기존 사이트의 주장을 풀어 쓴 것입니다(예: 장비는 고객사 구매, 맞춤 시스템 소스코드 인계, 원격 접속 방침, 운영 계약 단위). 사실인지 확인하고, 아니면 고치거나 지워 주세요.
상담과 사전 점검이 무료라면 비용 FAQ에 그 내용을 추가하면 좋습니다.

## 배포 (Vercel)

1. Vercel에서 이 저장소를 Import합니다. 프레임워크는 Next.js로 자동 감지되며, 빌드 설정은 `vercel.json`에 있습니다.
2. 위 환경 변수를 등록합니다.
3. **Settings → Domains**에 `taco-studio.ai`를 추가하고, Vercel이 안내하는 DNS 레코드를 도메인 등록 업체(후이즈 등)의 DNS 관리 화면에 입력합니다.
4. **Settings → Advanced → Skew Protection**을 켜 주세요. 새로 배포한 뒤에도 이전 버전 화면을 열어 둔 방문자가 문의를 보낼 수 있습니다. 꺼져 있으면 그런 방문자에게는 새로고침 안내가 나오고, 입력 내용은 새로고침 후에도 유지됩니다.
5. 배포 후 확인할 것:
   - `curl -I https://taco-studio.ai`에 보안 헤더(`Content-Security-Policy`, `Strict-Transport-Security` 포함)가 있고 `X-Powered-By`가 없는지
   - 테스트 문의가 `INQUIRY_EMAIL_TO` 메일함에 도착하는지 (안 보이면 스팸함과 Resend의 Emails 화면 확인)
   - 카카오톡·Slack에 링크를 붙였을 때 미리보기 이미지가 나오는지
