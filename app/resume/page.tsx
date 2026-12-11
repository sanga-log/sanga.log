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
      priority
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
        <div className="mb-5 flex flex-wrap gap-1.5">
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
          기술영업 7년과 개발 4년 차로, 고객 현장의 문제를 듣는 일과 직접 만들어
          푸는 일을 모두 경험했습니다. 웹과 데스크톱(Electron) 화면을 중심으로
          백엔드까지 직접 다루며 1,000개 넘는 매장의 문제를 해결해 왔습니다.
          데이터와 로그로 원인을 찾아 고치고, 반복되는 배포와 운영 업무는
          자동화로 줄이고 있습니다.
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
              description="영업 담당자가 수동 판매하던 마커, 리스팅 광고를 월 정기 결제와 쿠폰 자동 발급 구독 상품으로 전환했습니다. 테이블 초안 설계부터 사용자 화면, API, 결제 결과 처리, 어드민까지 7개 레포지토리 전 과정을 구현했습니다."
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
                      있었음. 이를 근거로 발급 시점 차감 구조를 실사용 기준
                      마감과 <B>발급 한도 4배 확장</B>으로 전환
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
                      처리하였으나, 지속적인 요청이 반복되어 사장님들의
                      불편사항을 정리해 기획 변경을 먼저 제안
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
                },
              ]}
            />

            <Project
              accent="teal"
              name="AI Coach — 매장 시뮬레이터 현장 대응 및 배포 자동화"
              period="2025.07 — 현재"
              role="입사 직후 프로토타입을 이어받아 프론트엔드 전체를 개발하고, 현장 시뮬레이터 호환성과 무인 배포 체계를 구축했습니다."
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
                    "6개 시뮬레이터 기종 현장 테스트로 스윙 중복 인식 버그 해결",
                  lines: [
                    <>
                      직영 무인 매장과 시뮬레이터 협력사를 직접 방문해{" "}
                      <B>6개 기종</B>을 테스트하며, 다중 카메라 기종에서 한 번의
                      스윙에 여러 영상이 생겨 중복 인식되는 문제를 발견
                    </>,
                    <>
                      감지된 영상을 대기열에 모아 마지막 생성 후 1초간 추가
                      인식이 없으면 최신 1건만 전송하도록 현장에서 수정
                    </>,
                    <>
                      시뮬레이터마다 저장되는 스윙 영상 파일명이 달라 기종별
                      파일명 리스트를 코드에 직접 추가하고 재배포하던 구조였음.
                      이를 영상 파일 확장자 기준으로 감지하도록 바꿔 새 기종이
                      추가되어도 코드 수정 없이 바로 인식되도록 개선
                    </>,
                  ],
                },
                {
                  title: "매장 PC 설정 원격 관리 및 무인 업데이트 자동화",
                  lines: [
                    <>
                      업데이트마다 매장을 방문해 다시 세팅하던 PC 설정값을
                      어드민 관리로 옮기자고 제안해, 앱이 켜질 때 PC MAC 주소로
                      서버에서 매장, 방 설정을 조회해 자동으로 저장하도록 구현
                    </>,
                    <>
                      빌드 시 AWS S3에 자동 업로드되는 파이프라인을 적용해 수동
                      업로드 공수를 줄였고, 앱에 electron-updater를 붙여 새
                      버전이 감지되면 백그라운드(Silent)로 설치 후 재실행되도록
                      하여 현장 재방문 공수를 없앰
                    </>,
                  ],
                },
              ]}
              links={[]}
            />

            <Project
              accent="teal"
              name="김캐디 사장님 — 스크린골프 매장 B2B SaaS"
              period="2025.07 — 현재"
              role="초기 2인 분담 개발 후 현재 프론트엔드 개발과 운영 모니터링을 단독으로 맡고 있습니다."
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
                  title: "프론트 에러 수집 구축 및 일일 점검 자동화",
                  lines: [
                    <>
                      화면 문제를 추적할 수 있도록 프론트 에러 수집을 새로
                      구축하고, 경로, 순번, 시각이 빠져 있고 일부가 깨지던 기존
                      행동 로그의 JSON 형식을 정비해 로그 유실을 없앰
                    </>,
                    <>
                      에러 수집을 켠 첫날 전체 기록의 약 70%를 덮던 외부
                      스크립트 노이즈를 번들 코드만 수집하도록 필터링해, 배포
                      이후 외부 노이즈 없이 실제 앱 에러만 추적할 수 있게 정비
                    </>,
                    <>
                      매일 아침 에러를 자동 점검하는 체계를 만들어, 화면이
                      멈추던 크래시를 테스트로 재현해 고쳐서 재발을 없앰. 고객
                      문의보다 먼저 오류를 잡아내면서, 버그 수정 건 중 고객
                      문의로 뒤늦게 발견되던 비율을 <B>40.0%에서 2.4%</B>로 낮춤
                    </>,
                  ],
                },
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
                      room_id를 붙이는 작업은 Python 스크립트로 분리하고, Claude
                      Skill은 실행과 검증만 맡도록 설계
                    </>,
                    <>
                      같은 입력에 항상 같은 결과가 나오도록 고정해, 디자이너가
                      개발자 도움 없이 도면 변환을 직접 마무리할 수 있게 개선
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
                      했음. URL과 계정만으로 화면 분석부터 입력값 자동 주입,
                      다단계 로그인 코드 생성, JSON 검증까지 한 번에 처리되도록
                      자동화
                    </>,
                    <>
                      영업팀이 스크립트를 직접 만들어 적용하면서, 현장에서 개발
                      작업을 기다리며 대기할 필요 없이 설치 당일 주차 연동까지
                      바로 마무리할 수 있게 됨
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
              description="골프장 운영사에 IT 솔루션을 소개하고 도입 문의를 받는 B2B 공식 웹사이트로, 글로벌 7개 언어(i18n)를 지원합니다."
              tags={["Vue3", "Vite", "i18n", "Zod", "Unhead"]}
              cases={[
                {
                  title: "도메인 이전에 따른 SEO 정비 및 Core Web Vitals 개선",
                  lines: [
                    <>
                      색인이 비어 있는 새 도메인의 검색 노출을 쌓기 위해
                      sitemap으로 전 페이지 수집을 열고, canonical로 중복 주소를
                      정리한 뒤 JSON-LD로 회사 정보를 구조화해 Lighthouse SEO
                      점수를 <B>83점 → 92점</B>으로 높임
                    </>,
                    <>
                      첫 화면 글자는 0.5초에 뜨지만 메인 이미지가 늦게 요청되던
                      문제를 preload와 fetchpriority=&quot;high&quot;로 앞당겨{" "}
                      <B>LCP 6.6초 → 0.9초</B>로 단축
                    </>,
                    <>
                      페이지 전환 시 푸터가 먼저 그려졌다 밀려 내려가던 현상은
                      본문 최소 높이를 지정해 <B>CLS 0.737 → 0</B>으로 낮춤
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
          </div>

          {/* ════ 효성강전 ════ */}
          <div>
            <CompanyHeader
              name="효성강전(주)"
              period="2014.08 — 2021.12"
              role="Sales Manager"
              description="효성중공업 전동기 공식 특약점에서 롯데케미칼·한화파워 등 국내 주요 플랜트·산업기계 기업을 대상으로 수주부터 납품·A/S까지 전 과정을 담당했습니다."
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
            description="프로젝트에서 마주친 문제의 해결 과정을 기록"
            href="https://sangalog.com/"
            linkLabel="sangalog.com"
          />
          <ActivityItem
            title="바닐라코딩 Prep / Bootcamp 수료"
            period="2022.03 — 2022.12"
            description="JavaScript 기반 풀스택 개발 과정 (CS 기초 · React · Node.js / Express · MongoDB)"
          />
        </ul>
      </section>
    </div>
  );
}
