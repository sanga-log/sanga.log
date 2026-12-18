import Image from "next/image";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Resume",
  description:
    "이상아 이력서. 기술영업 7년을 거쳐 개발자가 된 김캐디 프론트엔드 엔지니어. 웹·데스크톱(Electron) 화면 개발과 성능·배포 개선을 맡습니다.",
  path: "/resume/frontend",
});

type Accent = "teal" | "blue" | "neutral";

const ACCENTS: Record<Accent, { divider: string; badge: string }> = {
  teal: {
    divider: "text-[#3fc3b0]",
    badge: "bg-[rgba(63,195,176,0.12)] text-[#2d9485]",
  },
  blue: {
    divider: "text-[#457ff3]",
    badge: "bg-[rgba(0,121,255,0.08)] text-[#0079ff]",
  },
  // 개별/개인 항목용 — 회사 브랜드색을 빌리지 않는 중립 배지 (태그 pill과 동일 계열)
  neutral: {
    divider: "text-[#45536e]",
    badge: "bg-[#eff4fc] text-[#45536e]",
  },
};

function B({ children }: { children: React.ReactNode }) {
  return <strong className="font-bold text-[#1e1e1e]">{children}</strong>;
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full bg-[#eff4fc] px-3 py-1 text-xs font-medium text-[#45536e]">
      {children}
    </span>
  );
}

function Dot() {
  return (
    <span className="mt-[0.6em] inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#b7bfd9]" />
  );
}

function BlogBadge({
  href,
  label,
  accent,
  hiddenInPrint = false,
}: {
  href: string;
  label: string;
  accent: Accent;
  hiddenInPrint?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center rounded px-2.5 py-1 text-xs font-semibold underline decoration-from-font underline-offset-2 transition-opacity hover:opacity-70 ${ACCENTS[accent].badge} ${hiddenInPrint ? "print:hidden" : ""}`}
    >
      {label}
    </a>
  );
}

function ActivityItem({
  title,
  description,
  href,
  linkLabel,
  period,
  hiddenInPrint = false,
}: {
  title: string;
  description: string | string[];
  href?: string;
  linkLabel?: string;
  period?: string;
  hiddenInPrint?: boolean;
}) {
  return (
    <li
      className={`flex flex-col gap-1.5 py-5 first:pt-0 sm:flex-row sm:items-start sm:justify-between sm:gap-8 ${hiddenInPrint ? "print:hidden" : ""}`}
    >
      <div className="min-w-0">
        <p className="text-base font-bold tracking-tight text-[#1e1e1e]">
          {title}
        </p>
        {(Array.isArray(description) ? description : [description]).map(
          (line) => (
            <p
              key={line}
              className="mt-1 break-keep [overflow-wrap:anywhere] text-sm leading-relaxed text-[#7f8da9]"
            >
              {line}
            </p>
          ),
        )}
      </div>
      {href && linkLabel ? (
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className="shrink-0 text-sm font-semibold text-[#4b5875] underline decoration-[#c9d0dd] underline-offset-4 transition-colors hover:text-[#1e1e1e] hover:decoration-[#1e1e1e] sm:pt-0.5"
        >
          {linkLabel} ↗
        </a>
      ) : (
        period && (
          <span className="shrink-0 text-xs font-medium text-[#8692ab] sm:pt-1">
            {period}
          </span>
        )
      )}
    </li>
  );
}

function CompanyIcon({ src, alt }: { src: string; alt: string }) {
  return (
    <Image
      src={src}
      alt={alt}
      width={56}
      height={56}
      className="size-12 shrink-0 rounded-lg sm:size-14"
    />
  );
}

type Case = {
  title: string;
  lines: React.ReactNode[];
  // A4 인쇄본(3장, frontend/print.css)에서만 숨긴다. 웹 이력서에는 그대로 보인다
  hiddenInPrint?: boolean;
  printHiddenLines?: number[];
};

function Project({
  name,
  period,
  role,
  description,
  tags,
  items,
  cases,
  accent,
  first = false,
  links,
  hiddenInPrint = false,
}: {
  name: string;
  period?: string;
  role?: string;
  description: string;
  tags: string[];
  items?: React.ReactNode[];
  cases?: Case[];
  accent: Accent;
  first?: boolean;
  links?: { label: string; href: string; hiddenInPrint?: boolean }[];
  // A4 인쇄본(3장, frontend/print.css)에서만 프로젝트 전체를 숨긴다
  hiddenInPrint?: boolean;
}) {
  return (
    <div
      className={`${first ? "" : "mt-12"} ${hiddenInPrint ? "print:hidden" : ""}`}
    >
      <div className="print:break-inside-avoid print:break-after-avoid">
        <div className="mb-2 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <p className="text-lg font-bold tracking-tight text-[#1e1e1e] sm:text-xl">
            {name}
          </p>
          {period && (
            <span className="shrink-0 text-xs font-medium text-[#8692ab]">
              {period}
            </span>
          )}
        </div>
        <p
          className={`${role ? "mb-1.5" : "mb-4"} break-keep [overflow-wrap:anywhere] text-sm leading-relaxed text-[#7f8da9]`}
        >
          {description}
        </p>
        {role && (
          <p className="mb-4 break-keep [overflow-wrap:anywhere] text-sm font-medium leading-relaxed text-[#45536d]">
            {role}
          </p>
        )}
      </div>
      {tags.length > 0 && (
        <div className="mb-5 flex flex-wrap gap-1.5 print:hidden">
          {tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      )}
      {items && (
        <ul className="flex flex-col gap-4 break-keep [overflow-wrap:anywhere]">
          {items.map((item, i) => (
            <li
              key={i}
              className="flex items-start gap-3 text-sm leading-[1.8] text-[#45536d]"
            >
              <Dot />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
      {cases && (
        <div className="flex flex-col gap-6 break-keep [overflow-wrap:anywhere]">
          {cases.map((c) => (
            <div
              key={c.title}
              className={c.hiddenInPrint ? "print:hidden" : undefined}
            >
              <p className="flex items-start gap-3 text-sm font-bold leading-[1.8] text-[#1e1e1e]">
                <Dot />
                <span>{c.title}</span>
              </p>
              <ul className="mt-1.5 flex flex-col gap-1.5 pl-[18px]">
                {c.lines.map((line, j) => (
                  <li
                    key={j}
                    className={`flex items-start gap-2 text-sm leading-[1.8] text-[#45536d] ${c.printHiddenLines?.includes(j) ? "print:hidden" : ""}`}
                  >
                    <span className="flex h-[1lh] shrink-0 items-center">
                      <span className="inline-block h-px w-2 -translate-y-[0.08em] bg-[#b7bfd9]" />
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
      {links && links.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2 pl-6">
          {links.map((l) => (
            <BlogBadge
              key={l.href}
              href={l.href}
              label={l.label}
              accent={accent}
              hiddenInPrint={l.hiddenInPrint}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function CompanyHeader({
  logo,
  name,
  period,
  role,
  description,
}: {
  logo?: { src: string; alt: string };
  name: string;
  period: string;
  role: string;
  description: string;
}) {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-4">
        {logo && <CompanyIcon src={logo.src} alt={logo.alt} />}
        <div className="flex flex-1 flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <p className="text-2xl font-extrabold tracking-tight text-[#1e1e1e] sm:text-3xl">
            {name}
          </p>
          <span className="shrink-0 text-xs font-medium text-[#8692ab]">
            {period}
          </span>
        </div>
      </div>
      <p className="mt-4 break-keep text-base font-bold tracking-tight text-[#1e1e1e]">
        {role}
      </p>
      <p className="mt-1.5 break-keep [overflow-wrap:anywhere] text-sm leading-relaxed text-[#7f8da9]">
        {description}
      </p>
    </div>
  );
}

// 프론트엔드 공고용: 프론트 기술이 먼저 보이게 묶는다. 면접에서 깊게 답할 수 있는 것만 둔다
const SKILL_GROUPS = [
  {
    label: "Frontend",
    skills: ["React", "TypeScript", "Electron", "Vue 2/3"],
  },
  {
    label: "상태·폼",
    skills: ["Recoil", "Vuex", "React Hook Form", "Zod"],
  },
  {
    label: "UI·통신",
    skills: ["MUI 5", "ECharts", "WebSocket", "Socket.IO"],
  },
  {
    label: "빌드·SEO·i18n",
    skills: ["Vite", "Webpack", "electron-builder", "Unhead", "i18next"],
  },
  {
    label: "Infra·운영",
    skills: ["nginx", "AWS S3", "AWS CloudWatch", "Datadog"],
  },
  { label: "Backend", skills: ["Kotlin", "Spring", "Django", "MySQL"] },
] as const;

function ProjectDivider({ accent }: { accent: Accent }) {
  return (
    <div className="mb-8 border-b border-[#9cbfe2] pb-2">
      <span
        className={`text-base font-extrabold tracking-tight ${ACCENTS[accent].divider}`}
      >
        Project
      </span>
    </div>
  );
}

export default function FrontendResumePage() {
  return (
    <div className="resume-fe-root mx-auto max-w-4xl px-6 py-16 sm:py-20">
      {/* ── Hero (FDE본 확정 문구 그대로) ── */}
      <section className="mb-20">
        <h1 className="text-6xl font-black tracking-tight text-[#1e1e1e] sm:text-7xl">
          이상아
        </h1>
        <p className="mt-7 break-keep text-base leading-[1.7] text-[#6b7790] sm:text-lg">
          기술영업 7년과 개발 4년 차로, 고객 현장의 문제를 듣는 일과 직접 만들어
          푸는 일을 모두 경험한 프론트엔드 엔지니어입니다. 웹과
          데스크톱(Electron) 화면을 중심으로 백엔드까지 직접 다루며 1,000개 넘는
          매장의 문제를 해결해 왔습니다. 데이터와 로그로 원인을 찾아 고치고,
          반복되는 배포와 운영 업무는 자동화로 줄이고 있습니다.
        </p>
        <div className="mt-8 flex items-center gap-4 text-base font-medium">
          <a
            href="https://www.linkedin.com/in/sanga-log"
            target="_blank"
            rel="noreferrer"
            className="text-[#1a1a1a] underline decoration-from-font underline-offset-4 transition-opacity hover:opacity-70"
          >
            LinkedIn
          </a>
          <span className="h-3.5 w-px bg-[#c2c9d6]" />
          <a
            href="mailto:comt.mix@gmail.com"
            className="text-[#1a1a1a] underline decoration-from-font underline-offset-4 transition-opacity hover:opacity-70"
          >
            Email
          </a>
          <span className="h-3.5 w-px bg-[#c2c9d6]" />
          <a
            href="https://github.com/sanga-log"
            target="_blank"
            rel="noreferrer"
            className="text-[#1a1a1a] underline decoration-from-font underline-offset-4 transition-opacity hover:opacity-70"
          >
            Github
          </a>
        </div>
      </section>

      {/* ── Work Experience ── */}
      <section className="mb-20">
        <h2 className="mb-12 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#0e0e0e] sm:text-5xl">
          Work <br />
          Experience
        </h2>

        <div className="flex flex-col gap-20">
          {/* ════ 김캐디 ════ */}
          <div>
            <CompanyHeader
              logo={{ src: "/kimcaddie-logo.png", alt: "김캐디 로고" }}
              name="주식회사 김캐디"
              period="2025.06 — 현재"
              role="Frontend Engineer"
              description="실내 골프 예약 앱(누적 다운로드 200만)과 매장 운영 솔루션을 함께 제공하는 골프 플랫폼에서 프론트엔드 개발과 유지보수를 맡고 있습니다."
            />
            <ProjectDivider accent="teal" />

            <Project
              first
              accent="teal"
              name="김캐디 사장님 — 스크린골프 매장 B2B SaaS"
              period="2025.07 — 현재"
              role="초기 2인 분담 개발 후 현재 프론트엔드를 단독으로 운영하고 있습니다."
              description="국내 1,000개 이상 매장이 사용하는 매장 통합 운영 솔루션으로, 예약부터 매장 운영 전반을 관리합니다."
              tags={[
                "React",
                "TypeScript",
                "Electron",
                "Recoil",
                "MUI 5",
                "Socket.IO",
                "React Hook Form",
                "Zod",
                "nginx",
                "AWS CloudWatch",
                "Datadog",
              ]}
              cases={[
                {
                  title: "nginx 캐시 및 gzip 설정 적용으로 ALB 전송량 91% 절감",
                  lines: [
                    <>
                      백엔드 개발자로부터 트래픽 비용을 줄일 수 있다는 제안을
                      받아 페이지 로드 시 응답 헤더와 파일 크기를 직접 점검함.
                      확인 결과 7.5MB JS 번들이 캐시 차단(no-store)과 압축 없이
                      매번 새로 내려오고 있었음
                    </>,
                    <>
                      index.html만 매번 새로 받고 해시 파일명의 JS와 CSS는 1년간
                      캐시하도록 나눈 뒤 gzip 압축을 적용해, 초기 JS 전송량을{" "}
                      <B>72.5% 줄이고</B> 일평균 전송량을 9월 290.2GB에서 10월
                      25.3GB로 <B>91% 절감</B>
                    </>,
                  ],
                },
                {
                  title: "프론트 에러 수집 구축 및 일일 점검 자동화",
                  lines: [
                    <>
                      경로와 시각 등 필수 항목이 빠지거나 손상되던 행동 로그
                      형식을 정비해{" "}
                      <B>
                        깨진 JSON 비율 1.861% → 0%, 필수 항목 기록 비율 0% →
                        99.57%
                      </B>
                      로 개선 (배포 전후 14일 기준)
                    </>,
                    <>
                      에러 수집을 켠 첫날 전체 기록의 대부분을 덮던 외부
                      스크립트 노이즈는 번들 코드만 수집하도록 필터링해, 배포
                      이후 실제 앱 에러만 추적하도록 정비
                    </>,
                    <>
                      일일 자동 점검으로{" "}
                      <B>화면이 멈추던 크래시 2종을 찾아 테스트로 재현하고</B>{" "}
                      수정해 재발 방지
                    </>,
                  ],
                },
              ]}
              links={[
                {
                  label: "nginx 설정으로 전송량 91% 줄이기",
                  href: "https://sangalog.com/blog/nginx-gzip-static-cache",
                },
              ]}
            />

            <Project
              accent="teal"
              name="AI Coach — AI 기반 골프 스윙 분석 데스크톱 앱"
              period="2025.07 — 현재"
              role="입사 직후 프로토타입을 이어받아 프론트엔드 전체를 개발하고, 매장별 설정 관리와 배포 파이프라인을 자동화했습니다."
              description="무인 스크린골프 매장 시뮬레이터 PC에서 실시간 AI 스윙 분석과 코칭을 제공하는 데스크톱 앱입니다."
              tags={[
                "React",
                "TypeScript",
                "Electron",
                "Recoil",
                "WebSocket",
                "ECharts",
                "AWS S3",
                "i18next",
              ]}
              cases={[
                {
                  title:
                    "6개 시뮬레이터 기종 현장 테스트로 파일 감시 중복 인식 버그 해결",
                  lines: [
                    <>
                      직영 무인 매장과 협력사를 직접 방문해 <B>6개 기종</B>을
                      테스트하며, 다중 카메라 기종에서 파일 감시 이벤트가 스윙
                      1회에 여러 번 발생해 중복 인식되는 원인 파악
                    </>,
                    <>
                      감지된 영상 이벤트를{" "}
                      <B>대기열 + 마지막 생성 후 1초 디바운스</B>로 묶어 최신
                      1건만 전송하도록 현장에서 수정
                    </>,
                  ],
                },
                {
                  title:
                    "파일명 화이트리스트 제거로 신규 시뮬레이터 무수정 대응",
                  lines: [
                    <>
                      시뮬레이터마다 저장되는 스윙 영상 파일명이 달라 기종별
                      파일명 리스트를 코드에 직접 추가하고 재배포하던 구조였음.
                      이를 <B>영상 파일 확장자 기준으로 감지</B>하도록 바꿔 새
                      기종이 추가되어도 코드 수정 없이 바로 인식되도록 개선
                    </>,
                  ],
                },
                {
                  title: "매장 PC 설정 원격 관리 및 무인 업데이트 자동화",
                  lines: [
                    <>
                      업데이트마다 매장을 방문해 다시 세팅하던 PC 설정값을
                      어드민 관리로 옮기자고 제안해, 앱이 켜질 때{" "}
                      <B>
                        PC MAC 주소로 서버에서 매장, 방 설정을 조회해 자동으로
                        저장
                      </B>
                      하도록 구현
                    </>,
                    <>
                      빌드 시 <B>AWS S3에 자동 업로드</B>되는 파이프라인을
                      적용해 수동 업로드 공수를 줄였고, 앱에{" "}
                      <B>electron-updater</B>를 붙여 새 버전이 감지되면
                      백그라운드(Silent)로 설치 후 재실행되도록 하여 현장 재방문
                      공수를 없앰
                    </>,
                  ],
                },
              ]}
              links={[]}
            />

            <Project
              accent="teal"
              name="광고 구독 — 김캐디 사장님 광고 상품 풀스택 구축"
              period="2026.07 — 현재"
              description="영업 담당자가 수동 판매하던 마커·리스팅 광고를 월 정기 결제·쿠폰 자동 발급 구독 상품으로 전환했습니다. 테이블 초안 설계부터 사용자 화면, API, 결제 결과 처리, 어드민까지 7개 레포지토리 전 과정을 구현했습니다."
              tags={[
                "React",
                "TypeScript",
                "Kotlin",
                "Spring",
                "Django",
                "MySQL",
                "AWS SQS",
              ]}
              cases={[
                {
                  title: "선착순 광고 쿠폰 소진 기준을 발급에서 실사용으로 전환",
                  lines: [
                    <>
                      선착순 쿠폰 조기 마감 문의를 계기로 데이터를 확인한 결과,
                      한 매장에서 발급 4건 중 1건만 사용된 채 한도에 걸려
                      있었음. 이를 근거로 발급 시점 차감 구조를{" "}
                      <B>실사용 기준 마감과 발급 한도 4배 확장</B>으로 전환
                    </>,
                    <>
                      배포 후 종료 회차에서 수량을 모두 쓴 쿠폰 중 발급이 먼저
                      막히거나 월 수량을 초과해 사용된 사례 <B>0건</B> 확인
                    </>,
                  ],
                },
                {
                  title: "진행 중인 회차의 쿠폰 수정 및 어드민 기능 개편",
                  lines: [
                    <>
                      회차 중 쿠폰이나 결제 조건을 바꾸면 남은 수량 및 예산
                      한도가 어긋나 개별적으로 대응하거나 변경 불가 안내로
                      처리하였으나, 지속적인 요청이 반복되어{" "}
                      <B>사장님들의 불편사항을 정리해 기획 변경을 먼저 제안</B>
                    </>,
                    <>
                      회차 중에도 쿠폰을 직접 수정하고 삭제할 수 있게 개편했고,
                      영업팀이 어드민에서 매장별 결제 금액, 쿠폰 비율, 회차
                      길이를 유연하게 조정할 수 있도록 서버 API까지 함께 구현
                    </>,
                  ],
                },
              ]}
              links={[
                {
                  label: "프론트 개발자의 첫 백엔드 1편",
                  href: "https://sangalog.com/blog/frontend-first-backend-1",
                },
                {
                  label: "프론트 개발자의 첫 백엔드 2편",
                  href: "https://sangalog.com/blog/frontend-first-backend-2",
                  hiddenInPrint: true,
                },
              ]}
            />

            <Project
              accent="teal"
              name="사내 반복 업무 자동화 — Claude Skill"
              description="매장 시공이나 설치마다 개발자에게 요청이 쌓이던 반복 작업을 Python 스크립트와 Claude Skill로 자동화해, 담당자가 직접 끝까지 처리할 수 있는 워크플로우로 전환했습니다."
              tags={[]}
              cases={[
                {
                  title:
                    "키오스크 SVG 도면 변환을 디자이너가 직접 처리하도록 자동화",
                  lines: [
                    <>
                      매장 시공마다 개발자가 직접 SVG 파일에 방 ID를 연결하던
                      작업을 AI로 자동화했으나, 결과 불일치와 도면 깨짐 오류가
                      잦았음. 이를 해결하기 위해 각 방의 도형과 번호를 찾아
                      room_id를 붙이는 작업은 <B>Python 스크립트</B>로 분리하고,
                      Claude Skill은 실행과 검증만 맡도록 설계
                    </>,
                    <>
                      같은 입력에 항상 같은 결과가 나오도록 고정해,{" "}
                      <B>
                        디자이너가 개발자 도움 없이 도면 변환을 직접 마무리할 수
                        있게 개선
                      </B>
                    </>,
                  ],
                },
                {
                  title:
                    "주차 자동 로그인 스크립트를 영업 담당자가 현장에서 직접 생성하도록 개선",
                  lines: [
                    <>
                      새로운 주차 정산 사이트가 추가되거나 기존 사이트 구조가
                      변경될 때마다 개발자가 자동 로그인 스크립트를 새로 짜야
                      했음.{" "}
                      <B>
                        URL과 계정만으로 화면 분석부터 입력값 자동 주입, 다단계
                        로그인 코드 생성, JSON 검증까지 한 번에 처리되도록
                        자동화
                      </B>
                    </>,
                    <>
                      영업팀이 스크립트를 직접 만들어 적용하면서,{" "}
                      <B>
                        현장에서 개발 작업을 기다리며 대기할 필요 없이 설치 당일
                        주차 연동까지 바로 마무리할 수 있게 됨
                      </B>
                    </>,
                  ],
                },
              ]}
              links={[
                {
                  label: "SVG 도면 변환 자동화",
                  href: "https://blog.kimcaddie.com/start-claude-skill",
                },
              ]}
            />
          </div>

          {/* ════ 스마트스코어 ════ */}
          <div>
            <CompanyHeader
              logo={{ src: "/smartscore-logo.png", alt: "스마트스코어 로고" }}
              name="주식회사 스마트스코어"
              period="2023.04 — 2025.06"
              role="Frontend Engineer"
              description="골프장 IT 솔루션과 골프 앱(국내외 사용자 약 400만 명)을 제공하는 골프 플랫폼에서 프론트엔드 개발을 맡았습니다."
            />
            <ProjectDivider accent="blue" />

            <Project
              first
              accent="blue"
              name="국내외 공식 웹사이트"
              period="2023.08 — 2025.06"
              role="해외용 다국어 사이트 신규 구축부터 국내 공식 사이트 전면 개편까지 프론트엔드 개발을 전담했습니다."
              description="골프장 운영사에 IT 솔루션을 소개하고 도입 문의를 받는 B2B 공식 웹사이트로, 글로벌 시장을 겨냥해 7개 언어(i18n)를 지원합니다."
              tags={["Vue3", "Vite", "i18n", "Zod", "Unhead"]}
              cases={[
                {
                  title: "도메인 이전에 대비해 SEO 설정을 처음부터 재구축",
                  lines: [
                    <>
                      색인이 쌓여 있지 않은 새 도메인이라 배포 전에
                      robots.txt·sitemap, canonical, JSON-LD 구조화 데이터와
                      검색엔진 소유 확인을 직접 갖춰 Lighthouse SEO 점수를
                      83점에서 92점으로 높임
                    </>,
                    <>
                      모든 페이지의 제목이 하나로 고정된 SPA 구조라 Unhead를
                      도입해 라우트마다 선언한 title·description이 페이지 전환
                      때 meta·OG 태그로 반영되도록 변경
                    </>,
                  ],
                },
                {
                  title: "로딩 순서와 레이아웃 이동을 바로잡아 LCP·CLS 개선",
                  lines: [
                    <>
                      첫 화면의 메인 이미지가 후순위로 요청되던 것을 preload와
                      fetchpriority=high로 앞당기고 크기 속성을 명시해 LCP를
                      6.6초에서 0.9초로 단축
                    </>,
                    <>
                      페이지 전환 때 푸터가 먼저 그려졌다 밀려 내려가던 것을
                      Lighthouse 진단으로 확인하고 본문 영역에 최소 높이를 둬
                      CLS를 0.737에서 0으로 낮춤
                    </>,
                  ],
                },
                {
                  title:
                    "세션에만 저장하던 해외 사이트 언어를 URL 경로(/:lang) 기반으로 전환",
                  lines: [
                    <>
                      첫 진입 때 영어로 고정되던 오류를 라우터 가드 한 곳에서
                      locale·body 클래스·html lang을 함께 정하도록 바꿔 해결
                    </>,
                  ],
                },
              ]}
              links={[
                {
                  label: "기사: 공식 홈페이지 전면 개편 (조선비즈)",
                  href: "https://biz.chosun.com/sports/sports_general/2025/04/22/LEOVALK5YYP3ILRNVI7TNWLLYE/",
                },
                {
                  label: "Lighthouse 성능 최적화 (LCP·CLS)",
                  href: "https://sangalog.com/blog/performance-optimization-lighthouse",
                },
                {
                  label: "SPA SEO 최적화",
                  href: "https://sangalog.com/blog/seo-optimization",
                },
              ]}
            />

            <Project
              accent="blue"
              name="S포인트 · 모바일 네트워크 광고"
              period="2024.10 — 2025.06"
              role="프론트엔드 개발자 1명과 나눠 포인트 메인·내역·출석체크 화면, 제휴사 금 거래 서비스 연동, 광고 호출 공통 구조를 개발했습니다."
              description="골퍼가 앱 내 활동 및 광고 시청으로 적립한 포인트를 쇼핑·부킹 전용 캐시로 전환하는 앱테크 서비스로, 출시 이후 앱 DAU가 전년 동기 대비 50% 성장했습니다(회사 발표, 2025.05)."
              tags={["Vue2", "Vuex", "Webpack"]}
              cases={[
                {
                  title:
                    "앱테크 웹뷰의 광고 호출 공통화와 포인트 차감 오류 수정",
                  lines: [
                    <>
                      다른 개발팀도 앱 곳곳에 광고를 붙여야 해서 광고 단위 ID와
                      슬롯만 넘기면 네이버 광고 SDK 로드부터 표시까지 처리하는
                      Mixin을 만들어 16개 영역 53개 파일에서 재사용
                    </>,
                    <>
                      광고 네트워크 3곳 중 한 곳이 오류를 내거나 광고가 없으면
                      다음 순서로 넘어가도록, 위치 14곳마다 ID 하나만 받던
                      설정을 OS별 네트워크 목록으로 바꿔 네이티브 앱에 한 번에
                      전달
                    </>,
                    <>
                      연타하면 100포인트가 빠지고 내역 화면에 이전 잔액이 남아
                      페이지를 떠날 때 몰아서 하던 차감을 클릭 즉시 1회 50포인트
                      고정으로 바꾸고 광고 재생 중 전환 버튼을 잠갔으며 잔액은
                      API 응답값으로 갱신
                    </>,
                  ],
                },
                {
                  title:
                    "6개 화면이 따로 세던 광고 노출 횟수를 하루 단위 통합 카운터로 정리",
                  lines: [
                    <>
                      페이지를 오갈 때마다 짧은 간격으로 전면 광고가 다시 뜨는
                      문제를 확인
                    </>,
                    <>
                      전면 비디오 광고 수를 날짜와 함께 localStorage에 저장해
                      다음 날 0부터 다시 세고 정해진 진입 횟수마다 한 번만
                      뜨도록 변경
                    </>,
                  ],
                },
                {
                  title:
                    "본인인증부터 가입까지 이어지는 제휴 금 거래 서비스 연동",
                  lines: [
                    <>
                      중간에 나갔다 다시 들어와도 남은 단계부터 이어지도록
                      서버의 본인인증·약관 동의 여부로 분기
                    </>,
                    <>
                      QA에서 웹뷰의 뒤로 가기가 홈으로 이동하고 iOS 첫 클릭이
                      무시되는 문제가 나와 제휴 화면을 외부 브라우저로 여는
                      방식으로 변경
                    </>,
                  ],
                },
              ]}
            />
            <Project
              accent="blue"
              name="클럽 페이지 · 골프장 관리자 대시보드"
              period="2023.06 — 2025.05"
              role="팀의 프론트엔드 개발자가 모두 함께 개발했고, 그중 골프산업 리포트·클럽 누적 데이터 차트 화면과 로그인·계정 등록을 맡았습니다."
              description="제휴 골프장이 자기 라운드 데이터와 골프산업 리포트를 보고 부킹·마케팅을 관리하는 B2B 관리자 웹입니다."
              tags={["Vue3", "Pinia", "Highcharts", "Vite"]}
              cases={[
                {
                  title:
                    "진입 때 8개 차트를 한꺼번에 불러오던 골프산업 리포트를 차트별 호출로 전환",
                  lines: [
                    <>
                      서버 응답이 빨라진 뒤에도 Lighthouse TBT가 3,180ms로 남아
                      차트 8개의 동시 렌더링을 원인으로 확인
                    </>,
                    <>
                      보이는 차트만 요청하도록 Intersection Observer를 적용해
                      TBT를 320ms로 줄였고 기간·탭 필터가 붙은 뒤에는 차트마다
                      API를 debounce로 부르도록 변경
                    </>,
                  ],
                },
                {
                  title:
                    "비제휴 골프장에 클럽 데이터 샘플 화면과 상담 신청 구현",
                  lines: [
                    <>
                      실제 수치 대신 블러 처리한 임시 값과 안내 문구를 보여 주고
                      모달에서 연락처·가능 시간을 받아 신청 API로 연결
                    </>,
                  ],
                },
              ]}
              links={[
                {
                  label: "Intersection Observer로 차트 렌더링 최적화하기",
                  href: "https://sangalog.com/blog/intersection-observer",
                },
              ]}
            />
          </div>

          {/* ════ 효성강전 ════ */}
          <div>
            <CompanyHeader
              name="효성강전(주)"
              period="2014.08 — 2021.12"
              role="Sales Manager"
              description="효성중공업 전동기 공식 특약점에서 국내 주요 석유화학, 플랜트, 산업기계 대기업을 대상으로 수주부터 납품, A/S까지 전 과정을 담당했습니다."
            />
            <ProjectDivider accent="neutral" />
            <Project
              first
              accent="neutral"
              name="전동기 기술영업"
              description=""
              tags={[]}
              items={[
                <>
                  <B>사양서 검토 및 입찰</B>: 고객사
                  사양서와 현장 조건, 국내외 방폭·효율등급 규격을 미리 확인하고,
                  미보유 인증의 취득 절차와 비용까지 반영해 견적 산출 및 입찰에
                  참여
                </>,
                <>
                  <B>기술 협의 및 사양 확정</B>: 표준
                  규격을 벗어나는 특수 조건이나 설계 변경 요청 시, 고객사와
                  제조사 설계팀 사이에서 기술 대안을 협의해 최종 제작 사양을
                  확정
                </>,
                <>
                  <B>공정·납기 관리</B>: 제작
                  공정을 매일 확인하며 납기가 지연되지 않도록 관리했고, 파업이나
                  자재 수급 지연으로 일정이 밀릴 때는 납품업체를 직접 찾아
                  물량을 확보하는 등 납기 지연을 최소화함. 이를 바탕으로{" "}
                  <B>7년간 주요 거래처 이탈 없이 장기 파트너십을 유지</B>
                </>,
              ]}
            />
          </div>
        </div>
      </section>

      {/* ── Skills ── */}
      <section className="mb-20">
        <h2 className="mb-12 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#0e0e0e] sm:text-5xl">
          Skills
        </h2>
        <dl className="divide-y divide-[#eef0f4]">
          {SKILL_GROUPS.map(({ label, skills }) => (
            <div
              key={label}
              className="skill-row flex items-start gap-4 py-3 first:pt-0"
            >
              <dt className="w-20 shrink-0 text-xs font-bold leading-[1.5] tracking-wide text-[#7f8da9] sm:w-24">
                {label}
              </dt>
              <dd className="flex flex-wrap gap-1.5">
                {skills.map((skill) => (
                  <Tag key={skill}>{skill}</Tag>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ── Activities ── */}
      <section>
        <h2 className="mb-12 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#0e0e0e] sm:text-5xl">
          Activities
        </h2>
        <ul className="divide-y divide-[#eef0f4]">
          <ActivityItem
            title="특허 등록 공동 발명자"
            description={[
              "특허 제10-2952712호 「AI 골프 레슨 방법 및 컴퓨팅 장치」 · 2026.04 등록",
              "권리자 주식회사 김캐디 · AI Coach 앱 프론트엔드 개발 담당",
            ]}
            href="https://patents.google.com/patent/KR102952712B1/ko"
            linkLabel="특허 정보"
          />
          <ActivityItem
            title="기술 블로그 운영"
            description="프로젝트에서 마주친 문제의 해결 과정을 기록 (Next.js App Router, TypeScript, Tailwind CSS)"
            href="https://sangalog.com/"
            linkLabel="sangalog.com"
          />
          <ActivityItem
            title="바닐라코딩 Prep / Bootcamp 수료"
            hiddenInPrint
            period="2022.03 — 2022.12"
            description="JavaScript 기반 풀스택 개발 과정 (CS 기초 · React · Node.js / Express · MongoDB)"
          />
        </ul>
      </section>
    </div>
  );
}
