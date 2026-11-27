import Image from "next/image";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Resume",
  description:
    "이상아 이력서. 기술영업 7년을 거쳐 개발자가 된 김캐디 프론트엔드 엔지니어. 고객 문제 정의부터 구현, 출시 뒤 데이터로 찾은 문제 수정까지 맡습니다.",
  path: "/resume",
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
  hiddenInPrint = false,
}: {
  title: string;
  description: string | string[];
  href?: string;
  linkLabel?: string;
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
      {href && linkLabel && (
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className="shrink-0 text-sm font-semibold text-[#4b5875] underline decoration-[#c9d0dd] underline-offset-4 transition-colors hover:text-[#1e1e1e] hover:decoration-[#1e1e1e] sm:pt-0.5"
        >
          {linkLabel} ↗
        </a>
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
  // A4 인쇄본(3장)에서만 숨긴다. 웹 이력서에는 그대로 보인다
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
  // A4 인쇄본(3장)에서만 프로젝트 전체를 숨긴다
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
                    <span className="mt-[0.9em] inline-block h-px w-2 shrink-0 bg-[#b7bfd9]" />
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

const SKILL_GROUPS = [
  {
    label: "Frontend",
    skills: [
      "React",
      "TypeScript",
      "Electron",
      "Vue 2/3",
      "Recoil",
      "Vuex",
      "React Hook Form",
      "Zod",
      "MUI 5",
      "WebSocket",
      "Socket.IO",
      "ECharts",
      "i18next",
      "Unhead",
      "Vite",
      "Webpack",
    ],
  },
  { label: "Backend", skills: ["Kotlin", "Spring", "Django", "MySQL"] },
  {
    label: "Infra·운영",
    skills: ["AWS S3", "AWS SQS", "AWS CloudWatch", "nginx", "Datadog"],
  },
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

export default function ResumePage() {
  return (
    <div className="resume-root mx-auto max-w-4xl px-6 py-16 sm:py-20">
      {/* ── Hero ── */}
      <section className="mb-20">
        <h1 className="text-6xl font-black tracking-tight text-[#1e1e1e] sm:text-7xl">
          이상아
        </h1>
        <p className="mt-7 break-keep text-base leading-[1.7] text-[#6b7790] sm:text-lg">
          기술영업 7년과 개발 4년 차, 고객 요구를 듣는 일과 직접 만드는 일을
          모두 경험한 프론트엔드 엔지니어입니다. 웹·데스크톱(Electron) 화면을
          중심으로 백엔드까지 다루며 1,000개 넘는 매장의 문제를 해결해 왔습니다.
          데이터와 로그로 진짜 원인을 찾아 기능으로 구현하고, 배포와 반복 운영
          업무는 자동화로 줄여 왔습니다.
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
              name="광고 구독 — 김캐디 사장님 광고 상품 풀스택 구축"
              period="2026.07 — 현재"
              role="테이블 초안 설계부터 사용자 화면, API, 결제 결과 처리, 어드민까지 7개 레포지토리에 걸쳐 전 과정을 구현했습니다."
              description="영업 담당자를 거쳐 수동으로 판매하던 마커·리스팅 광고를 자동화한 월 구독 상품입니다. 사장님이 한 번 신청하면 매달 정기 결제와 쿠폰 발급이 자동으로 이어집니다."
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
                  title:
                    "선착순 광고 쿠폰의 소진 기준을 발급에서 실사용으로 전환",
                  lines: [
                    <>
                      손님이 쿠폰을 받는 즉시 선착순 수량이 차감되어 조기
                      마감된다는 점주 불만을 접수하고 데이터를 분석한 결과, 한
                      매장의 쿠폰이 발급 4건당 1건꼴로만 사용된 상태로 발급
                      한도가 소진된 것을 확인
                    </>,
                    <>
                      발급 한도를 점주가 정한 쿠폰 수량의 4배로 넓히고, 정한
                      수량만큼 사용되면 발급도 마감되게 변경. 수정 배포 후
                      종료된 회차에서 쿠폰의 98.8%는 발급 한도에 닿지 않았고,
                      정한 수량을 모두 사용한 쿠폰 중 발급이 먼저 막힌 사례가
                      0건임을 확인
                    </>,
                  ],
                },
                {
                  title:
                    "기존 구독 매장의 첫 정기 결제 갱신일에 발생한 쿠폰 미발급 오류를 당일 감지 및 복구",
                  lines: [
                    <>
                      서비스 출시 3일 후 첫 갱신 매장들을 모니터링하던 중 결제는
                      완료됐으나 쿠폰이 발급되지 않은 곳이 있어 확인한 결과,
                      기존 쿠폰을 다음 회차로 잇는 경로가 누락된 것을 발견. 기존
                      쿠폰은 한도 예산 없이 요청에 따라 계속 늘려주던 방식이라,
                      새 회차로 그대로 넘기면 월 한도를 넘겨 버려 대상에서 빠져
                      있었음
                    </>,
                    <>
                      기존 쿠폰 발급 기간을 갱신된 회차 기간까지 늘리고 그
                      회차와 쿠폰을 연결하도록 갱신 로직을 수정하고, 이날 쿠폰이
                      빠진 매장들은 영업이 예산에 맞춰 만든 새 쿠폰을 직접
                      연결해 복구
                    </>,
                  ],
                },
              ]}
              links={[
                {
                  label: "포트폴리오: 광고 구독",
                  href: "https://sangalog.com/portfolio/ad-subscribe",
                },
                {
                  label: "프론트 개발자의 첫 백엔드 1편",
                  href: "https://sangalog.com/blog/frontend-first-backend-1",
                },
                {
                  label: "프론트 개발자의 첫 백엔드 2편",
                  href: "https://sangalog.com/blog/frontend-first-backend-2",
                },
              ]}
            />

            <Project
              accent="teal"
              name="AI Coach — AI 기반 골프 스윙 분석 데스크톱 앱"
              period="2025.07 — 현재"
              role="입사 직후 프로토타입을 이어받아 프론트엔드 전체를 개발했고, 매장별 설치·업데이트 공수를 줄이기 위해 배포를 자동화했습니다."
              description="무인 스크린골프 매장 시뮬레이터 PC에서 실시간 AI 스윙 분석과 코칭을 제공하는 Electron 데스크톱 앱입니다."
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
                    "시뮬레이터 기종별 상이한 영상 생성 방식·폴더 구조에 대응하도록 스윙 영상 탐색·인식 로직 재설계",
                  lines: [
                    <>
                      직영 무인 매장 및 시뮬레이터 협력사를 방문해 6개 기종
                      환경에서 재현 테스트를 진행하던 중, 기존 로그만으로는 에러
                      지점 파악이 어려워 실행 단계별 상세 로그를 추가해 원인
                      구간을 분리
                    </>,

                    <>
                      하위 폴더 전체에 감시를 걸어 두어, 스윙 한 번에 카메라
                      대수만큼 여러 폴더에 나뉘어 생기거나 한 번에 여러 개
                      생기는 영상을 모두 새 스윙으로 인식하던 구조를, 상위 기준
                      폴더에서 3단계 하위 깊이까지만 탐색해 신규 생성된 영상만
                      감지하도록 변경
                    </>,
                    <>
                      같은 시간대에 생성된 영상은 폴더와 관계없이 하나의 스윙
                      이벤트로 묶고 파일 크기와 수정 시각의 변동이 멈춘
                      시점(저장 완료)을 확인한 뒤 그중 최신 영상 1건만 처리
                    </>,
                  ],
                },
                {
                  title:
                    "어드민 원격 설정 및 자동 업데이트 도입으로 현장 수동 재설정 작업 제거",
                  lines: [
                    <>
                      업데이트 때마다 매장을 방문해 PC 설정 파일(매장·룸 번호,
                      영상·샷 데이터 경로)을 다시 맞추던 작업을 개발팀이
                      어드민에서 직접 관리하자고 제안. 앱 구동 시 백엔드 API에서
                      MAC 주소로 매장 설정값을 받아 오게 구현해 업데이트 후
                      재세팅을 자동화
                    </>,
                    <>
                      신규 매장은 exe 실행과 어드민 등록으로 세팅. 처음 들어가는
                      기종만 영상 생성 경로를 확인하러 방문
                    </>,
                    <>
                      빌드하면 설치 파일이 S3에 자동으로 올라가도록 구성. 매장
                      PC 앱은 켜질 때 새 버전이 있으면 내려받아 사용자 확인
                      없이(Silent) 설치하고 바로 새 버전으로 실행. 해외 매장도
                      현장 방문 없이 업데이트
                    </>,
                  ],
                },
              ]}
              links={[
                {
                  label: "포트폴리오: AI Coach",
                  href: "https://sangalog.com/portfolio/ai-coach",
                },
              ]}
            />

            <Project
              accent="teal"
              name="김캐디 사장님 — 스크린골프 매장 B2B SaaS"
              period="2025.07 — 현재"
              role="초기에는 프론트엔드 개발자 1인과 기능을 분담해 PC·모바일 웹을 개발했으며, 현재는 프론트엔드 개발을 전담하고 있습니다."
              description="국내 1,000개 이상의 매장이 사용하는 매장 통합 운영 솔루션으로, 골퍼의 앱 예약부터 매장 운영 전반을 한곳에서 관리합니다."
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
                  title:
                    "설치 후 실행하면 바로 종료되던 macOS 앱을 내부 실행 파일명 영문 전환으로 해결",
                  lines: [
                    <>
                      인텔·애플실리콘 칩별로 나뉘어 있던 macOS 설치 파일을
                      하나로 통합(Universal). 빌드 파일만 실행해 보던 평소와
                      달리 dmg 다운로드부터 설치까지 거쳐 테스트하던 중, 설치한
                      앱이 실행 0.45초 만에 강제 종료되는 현상 발견
                    </>,
                    <>
                      정상 앱과 내부 파일을 하나씩 맞바꿔 보며 폴더·파일 이름의
                      한글 인코딩(NFC·NFD) 충돌이 원인임을 확인. 앱 이름은
                      한글로 둔 채 내부 실행 파일명만 영문으로 바꾸는 빌드 단계
                      추가
                    </>,
                  ],
                },
                {
                  title:
                    "페이지 로드마다 7.5MB JS 번들을 재다운로드하던 사장님 웹의 ALB 전송량 91% 절감",
                  lines: [
                    <>
                      프론트 웹서버에서도 서버비를 줄일 수 있다는 백엔드 개발자
                      의견을 받아 파일명에 해시가 포함된 정적 리소스는 브라우저
                      캐시 만료 기간을 1년으로 설정하고 index.html만 매번 새로
                      요청하도록 변경. nginx의 gzip 압축 대상 MIME 타입에 JS를
                      명시적으로 추가해 서버 이미지 교체 시에도 압축이 누락되지
                      않도록 고정
                    </>,
                    <>
                      운영 환경에 배포해 일평균 ALB 데이터 전송량을 9월
                      290.2GB에서 10월 25.3GB로 91% 감축
                    </>,
                  ],
                },
              ]}
              links={[
                {
                  label: "nginx 설정으로 전송량 91% 줄이기",
                  href: "https://sangalog.com/blog/nginx-gzip-static-cache",
                },
                {
                  label: "맥 universal 전환과 실행 크래시",
                  href: "https://sangalog.com/blog/electron-mac-universal-nfd-crash",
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
              description="골프장 IT 솔루션과 골퍼 앱(국내외 사용자 약 400만 명)을 함께 제공하는 골프 플랫폼에서 앱 서비스와 공식 웹사이트의 프론트엔드 개발을 맡았습니다."
            />
            <ProjectDivider accent="blue" />

            {/* A4 인쇄본에서만 프로젝트를 한 줄씩 보인다. 웹에서는 아래 사례 블록을 쓴다 */}
            <div className="hidden print:block">
              <ul className="flex flex-col gap-3 break-keep [overflow-wrap:anywhere]">
                <li className="flex items-start gap-3 text-sm leading-[1.8] text-[#45536d]">
                  <Dot />
                  <span>
                    <span className="font-bold text-[#1e1e1e]">
                      국내외 공식 웹사이트
                    </span>{" "}
                    <span className="text-xs text-[#8692ab]">
                      2023.08 — 2025.05
                    </span>{" "}
                    해외용 7개 언어 사이트 신규 구축과 국내 사이트 전면 개편.
                    도메인 이전으로 기존 검색 색인이 승계되지 않아 검색엔진
                    등록과 크롤러(robots.txt, sitemap) 설정을 처음부터 재구축해
                    운영 SEO 점수를 83점에서 92점으로 개선
                  </span>
                </li>
                <li className="flex items-start gap-3 text-sm leading-[1.8] text-[#45536d]">
                  <Dot />
                  <span>
                    <span className="font-bold text-[#1e1e1e]">
                      S포인트 · 모바일 네트워크 광고
                    </span>{" "}
                    <span className="text-xs text-[#8692ab]">
                      2024.12 — 2025.06
                    </span>{" "}
                    포인트 적립·캐시 전환 화면을 프론트엔드 개발자 1명과 나눠
                    구축. 화면에 보이는 포인트 차이로 차감액을 계산하던 탓에
                    전환 버튼을 연타하면 50포인트 대신 100포인트가 빠지던 문제를
                    광고 재생 중 전환 버튼을 포함한 화면 입력 잠금과 전환 1회당
                    차감액 50포인트 고정으로 차단. 잔액은 서버 응답 값으로 갱신
                  </span>
                </li>
              </ul>
              <div className="mt-4 flex flex-wrap gap-2 pl-6">
                <BlogBadge
                  href="https://sangalog.com/portfolio/smartscore-web"
                  label="포트폴리오: 공식 웹사이트 개편"
                  accent="blue"
                />
                <BlogBadge
                  href="https://biz.chosun.com/sports/sports_general/2025/04/22/LEOVALK5YYP3ILRNVI7TNWLLYE/"
                  label="기사: 공식 홈페이지 전면 개편 (조선비즈)"
                  accent="blue"
                />
              </div>
            </div>

            <Project
              first
              hiddenInPrint
              accent="blue"
              name="국내외 공식 웹사이트"
              period="2023.08 — 2025.05"
              role="프론트엔드 개발을 전담해 해외용 다국어 사이트를 신규 구축했으며, 2025년 4월 국내 공식 사이트의 전면 개편을 맡았습니다."
              description="골프장 운영사가 IT 솔루션을 탐색하고 제휴를 문의하는 B2B 공식 웹사이트로, 글로벌 시장을 겨냥해 7개 언어(i18n)를 지원합니다."
              tags={["Vue3", "TypeScript", "Vite", "i18n", "Zod", "Unhead"]}
              cases={[
                {
                  title:
                    "도메인 이전으로 승계되지 않는 검색 색인에 대비해 SEO 설정을 처음부터 재구축",
                  lines: [
                    <>
                      신규 도메인 이전으로 기존 검색 색인이 승계되지 않는 문제를
                      해결하기 위해 검색엔진 등록 및 크롤러(robots.txt, sitemap)
                      설정을 처음부터 재구축하여 운영 SEO 점수를 83점에서
                      92점으로 개선
                    </>,
                  ],
                },
                {
                  title: "레이아웃 이동을 막아 CLS를 0.737에서 0으로 개선",
                  hiddenInPrint: true,
                  lines: [
                    <>
                      Lighthouse 진단에서 푸터가 밀려 올라가는 레이아웃 이동
                      현상을 포착하고, 크기 속성이 누락된 이미지 요소와 페이지
                      전환 시 높이가 0으로 축소되는 본문 컨테이너에 명시적
                      width·height 및 min-height를 적용해 레이아웃 이동을 제거
                    </>,
                  ],
                },
                {
                  title:
                    "히어로 이미지 로딩 우선순위를 조정해 첫 화면 LCP 단축",
                  hiddenInPrint: true,
                  lines: [
                    <>
                      첫 화면 히어로 이미지가 후순위로 요청되어 초기 렌더링이
                      지연되던 병목을 해결하기 위해 preload 및
                      fetchpriority=high 속성을 부여하여 최우선 로딩을 보장하고,
                      WebP 포맷 전환을 병행해 LCP를 6.6초에서 0.9초로 단축
                    </>,
                  ],
                },
              ]}
              links={[
                {
                  label: "포트폴리오: 공식 웹사이트 개편",
                  href: "https://sangalog.com/portfolio/smartscore-web",
                },
                {
                  label: "기사: 공식 홈페이지 전면 개편 (조선비즈)",
                  href: "https://biz.chosun.com/sports/sports_general/2025/04/22/LEOVALK5YYP3ILRNVI7TNWLLYE/",
                },
                {
                  label: "Lighthouse 성능 최적화 (LCP·CLS)",
                  hiddenInPrint: true,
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
              hiddenInPrint
              period="2024.12 — 2025.06"
              role="프론트엔드 개발자 1인과 기능을 분담해 포인트 적립·캐시 전환·내역 조회 핵심 화면을 구축했으며, 웹뷰 환경에서 네이티브 앱 광고 SDK를 호출하는 공통 Mixin의 초안을 설계·구현했습니다."
              description="골퍼가 앱 내 활동 및 광고 시청으로 적립한 포인트를 쇼핑·부킹 전용 캐시로 전환하는 앱테크 서비스로, 출시 이후 앱 DAU가 전년 동기 대비 50% 성장했습니다(회사 발표, 2025.05)."
              tags={["Vue2", "Vuex", "Webpack"]}
              cases={[
                {
                  title:
                    "전면 광고 중복 호출 및 포인트 이중 차감 방어 로직 구축",
                  lines: [
                    <>
                      전환 버튼을 여러 번 누르면 화면 포인트 차이로 차감액을
                      계산해 50포인트가 아닌 100포인트가 차감되던 문제를 파악
                    </>,
                    <>
                      클라이언트 단의 광고 재생 중 UI 인터랙션 잠금(Lock) 처리와
                      1회 차감 한도(50포인트) 고정 검증의 이중 방어 구조를
                      적용하고, 이후 포인트는 서버 응답 값으로 갱신해 이중 차감
                      차단
                    </>,
                  ],
                },
                {
                  title:
                    "비동기 API 응답 지연으로 인한 포인트 상태 불일치(Race Condition) 해결",
                  hiddenInPrint: true,
                  lines: [
                    <>
                      차감 API 완료 전 내역 화면이 먼저 렌더링되어 차감 전
                      잔액이 노출되던 데이터 정합성 문제를 파악
                    </>,
                    <>
                      포인트 상태를 컴포넌트 로컬에서 Vuex 전역 스토어로
                      이관하고, 라우트 전환 시점에 차감 처리 및 스토어 상태
                      갱신이 순차 보장되도록 흐름을 재설계해 실시간 잔액 일관성
                      확보
                    </>,
                  ],
                },
              ]}
            />
          </div>

          {/* ════ 효성강전 ════ */}
          <div>
            <CompanyHeader
              name="효성강전(주)"
              period="2014.08 — 2021.12"
              role="Technical Sales Manager"
              description="효성중공업이 만드는 전동기와 감속기, 펌프를 판매·납품하는 공식 특약점입니다."
            />
            <ProjectDivider accent="neutral" />
            <Project
              first
              accent="neutral"
              name="전동기·감속기 기술영업"
              description="롯데케미칼, 한화파워(구 한화파워시스템), 광신기계공업, 영풍정밀 등 석유화학 플랜트와 펌프·압축기 제조사의 주 거래처를 7년간 전담했습니다. 사양서 검토부터 견적·입찰, 제작 공정 관리, 납품까지 맡아 플랜트 증설과 유지보수, 고객사의 해외 수출 프로젝트에 장비를 공급했습니다."
              tags={[]}
              cases={[
                {
                  title: "플랜트 사양서 분석 및 발주 전 사전 기술 협의",
                  lines: [
                    <>
                      고객사의 설치·운전 조건(출력, 전압, 방폭 등급, 효율 등)과
                      인증 요구를 본사 표준 설계와 대조해 기술 견적·입찰을
                      진행하고, 표준 사양으로 맞추기 어려운 특수 조건은
                      고객사·설계팀과 대체 사양을 조율해 발주 전 단계에서 기술
                      사양을 명확히 확정
                    </>,
                  ],
                },
                {
                  title: "제작 공정 트래킹 및 자재 수급 리스크 선제 대응",
                  lines: [
                    <>
                      파업이나 원자재 수급 지연으로 납기가 밀릴 위험이 생기면
                      제작 공정을 주기적으로 점검하고, 필요시 하위 자재 업체와
                      직접 소통해 일정을 조율함으로써 납기 차질을 최소화하고
                      고객사 신뢰 유지
                    </>,
                  ],
                },
              ]}
            />
          </div>
        </div>
      </section>

      {/* ── AI & Automation ── */}
      <section className="mb-20">
        <h2 className="mb-12 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#0e0e0e] sm:text-5xl">
          AI & Automation
        </h2>
        <Project
          first
          accent="teal"
          name="AI 에이전트 업무 흐름과 반복 업무 자동화"
          description="김캐디 사내에서 Claude Code 에이전트로 CS 원인 조사부터 티켓 구현·검증까지 잇는 흐름을 구축하고, 반복되던 사내 요청을 Claude 스킬로 전환한 작업입니다."
          tags={[]}
          cases={[
            {
              title:
                "Claude Code 에이전트 기반 CS 조사·구현·QA 자동화 파이프라인 구축",
              lines: [
                <>
                  원인 조사 → 티켓 발행: 레포를 오가며 찾던 CS·에러 원인을 지난
                  조사 기록 → 슬랙 선례 → 발생 범위·시점 → 데이터 → 로그 → 코드
                  순으로 탐색하는 에이전트로 표준화. 집계만 보고 단정하지 않도록
                  실제 사례 1건의 전후 데이터를 반드시 확인하게 설계. 프론트
                  수정이 필요한 건만 구현 에이전트로 넘겨 도입 한 달 반 동안
                  티켓화한 12건을 모두 운영에 배포(최단 이틀 만에 반영)
                </>,
                <>
                  구현 → 컨텍스트 격리 적대적 QA: 구현 에이전트가 브라우저 화면
                  검증과 자가 수정을 마치면, 구현 내역을 볼 수 없게 훅(Hook)으로
                  막은 별도 QA 에이전트가 엣지 케이스 위주로 깨뜨리는 시나리오를
                  실행. 최종 PR 생성 여부는 QA 결과를 보고 직접 판정. 도입 후
                  25개 이상의 티켓에서 잠재 결함 11건을 배포 전에 검출(8건 즉시
                  수정, 범위 밖 기존 결함 3건은 신규 티켓으로 분리)
                </>,
              ],
            },
            {
              title:
                "무인 매장 시공 시 개발자가 수작업하던 도면 변환·주차 자동 로그인을 사내 스킬로 이관",
              lines: [
                <>
                  SVG 도면 변환 스킬: 키오스크 매장 SVG 도면의 방마다 어드민 방
                  ID를 매핑하는 작업에서, AI가 SVG 코드를 직접 고치면 태그가
                  빠지거나 잘못 붙어 실행해 봐야 오류를 알 수 있던 문제를 개선.
                  도면 파일과 방 이름·ID 대응표만 넣으면 스크립트가 정해진
                  규칙대로 치환하도록 바꿔 디자이너가 개발자 없이 직접 변환
                </>,
                <>
                  주차 등록 자동 로그인 스킬: 퇴실 고객이 차량 번호만으로 주차
                  등록을 마칠 수 있도록 키오스크 브라우저에 주차 사이트 로그인
                  상태를 유지해 두는 작업에서, 정산 사이트마다 인증 구조가 달라
                  세션이 끊기거나 로그인이 실패하던 문제를 해결하고자 프롬프트를
                  SPA·WebSquare·다단계 인증까지 대응하도록 보강. 영업 담당자가
                  URL과 계정만 입력해 한 번에 적용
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
      </section>

      {/* ── Skills (인쇄본 전용: 프로젝트별 태그를 한곳에 모은다) ── */}
      <section className="mb-20 hidden print:block">
        <h2 className="mb-12 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#0e0e0e] sm:text-5xl">
          Skills
        </h2>
        <dl className="divide-y divide-[#eef0f4]">
          {SKILL_GROUPS.map(({ label, skills }) => (
            <div key={label} className="flex items-start gap-4 py-2 first:pt-0">
              <dt className="w-20 shrink-0 text-xs font-bold leading-[1.5] tracking-wide text-[#7f8da9]">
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
            title="기술 블로그 · 포트폴리오 운영"
            description="프로젝트에서 마주친 문제를 풀어 간 과정과, 처음 해 보며 알게 된 것들을 글로 정리"
            href="https://sangalog.com/"
            linkLabel="sangalog.com"
          />
          <ActivityItem
            title="바닐라코딩 웹 개발 부트캠프"
            hiddenInPrint
            description="Prep / Bootcamp 과정 · 2022.03 — 2022.12"
          />
        </ul>
      </section>
    </div>
  );
}
