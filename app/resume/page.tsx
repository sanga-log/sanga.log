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
          기술영업 7년과 개발 4년 차, 고객 요구를 듣는 일과 직접 만드는 일을
          모두 경험한 프론트엔드 엔지니어입니다. 웹·데스크톱(Electron) 화면을
          중심으로 백엔드까지 다루며 1,000개 넘는 매장의 문제를 해결해 왔습니다.
          데이터와 로그로 원인을 찾아 고치며, 배포와 반복 운영 업무는 자동화로
          줄이고 있습니다.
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
                      매장의 쿠폰이 발급 4건당 1건꼴로만 사용된 채 발급 한도가
                      먼저 소진됨
                    </>,
                    <>
                      발급 한도를 점주가 정한 쿠폰 수량의 4배로 넓히고, 정한
                      수량만큼 사용되면 발급도 마감되게 변경. 수정 배포 후
                      종료된 회차에서 정한 수량을 모두 사용한 쿠폰 중 발급이
                      먼저 막힌 사례 0건
                    </>,
                  ],
                },
                {
                  title:
                    "첫 갱신일에 발생한 기존 구독 매장들의 쿠폰 미발급 오류",
                  lines: [
                    <>
                      출시 3일 후 첫 자동 갱신을 모니터링하다 결제만 되고 쿠폰이
                      없는 매장을 발견. 한도 없이 수량을 늘려 주던 기존 쿠폰은
                      그대로 옮기면 월 예산을 넘어 갱신 대상에서 빠지는 구조임을
                      확인
                    </>,
                    <>
                      쿠폰을 유지한 채 발급 기간만 새 회차 종료일까지 연장하도록
                      갱신 로직을 고치고, 한도가 지나치게 크던 매장은 영업
                      담당자와 협의해 예산에 맞춘 새 쿠폰을 발급해 복구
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
                  title: "현장 테스트에서 발견한 스윙 영상 중복 인식 문제",
                  lines: [
                    <>
                      회사 직영 무인 매장과 시뮬레이터 협력사들을 직접 방문해 총
                      6개 기종에서 테스트 수행
                    </>,
                    <>
                      카메라 수만큼 폴더가 생기거나 한 번에 여러 영상이 저장되는
                      기종은, 감지 즉시 서버로 전송하는 기존 구조 탓에 스윙
                      하나를 여러 건으로 인식해 중복 제출함. 감지된 영상을
                      대기열에 모았다가 마지막 생성 후 1초간 추가 입력이 없으면
                      최신 1건만 제출하도록 수정
                    </>,
                    <>
                      기종마다 생성되는 영상의 파일 이름이 정해져 있어, 그
                      이름을 목록에 넣어 둔 파일만 스윙으로 인식하던 방식이라 새
                      기종이 나올 때마다 목록을 늘려야 했음. 파일 이름 대신
                      확장자로 영상을 판별하게 바꿔 새 기종도 목록 추가 없이
                      바로 인식하도록 개선
                    </>,
                  ],
                },
                {
                  title:
                    "업데이트마다 매장을 찾아가 다시 맞추던 PC 설정을 어드민 관리와 자동 업데이트로 전환",
                  lines: [
                    <>
                      매번 현장에 가서 입력해 줘야 했던 설정값들을 어드민에서
                      관리하는 방식으로 바꾸자고 제안하여, 프로그램이 켜질 때
                      MAC 주소를 기반으로 서버에서 값들을 받아 와 자동으로
                      반영되는 구조로 변경
                    </>,
                    <>
                      빌드 결과물이 S3에 자동으로 올라가도록 구성하고, 앱이
                      실행될 때 새 버전이 있으면 백그라운드(Silent)로 설치한 뒤
                      재실행되게 바꿔 현장 재방문 공수를 제거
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
                    "설치 후 실행하면 바로 종료되던 macOS 앱의 내부 실행 파일명을 영문으로 전환",
                  lines: [
                    <>
                      칩별로 따로 만들던 설치 파일을 공식 Universal 빌드 하나로
                      바꾸고, dmg를 내려받는 단계부터 테스트하던 중 열자마자
                      0.45초 만에 꺼지는 현상을 발견
                    </>,
                    <>
                      정상 실행되는 앱과 계속 종료되는 앱의 내부 파일을 하나씩
                      맞바꿔 보며 한글 실행 파일명의 인코딩(NFC·NFD)이 서로 달라
                      실행 파일을 찾지 못하는 것이 원인임을 확인. 앱 이름은
                      한글로 둔 채 내부 실행 파일명만 영문으로 바꾸는 빌드
                      단계를 추가해 해결
                    </>,
                  ],
                },
                {
                  title:
                    "페이지 로드마다 7.5MB JS 번들을 재다운로드하던 사장님 웹의 ALB 전송량 91% 절감",
                  lines: [
                    <>
                      백엔드 개발자의 비용 제보로 페이지를 열 때 내려받는 파일
                      크기와 응답 헤더를 직접 살펴, JS가 압축 없이 매번 새로
                      내려오는 것을 확인. 원인은 JS·CSS까지 캐시를
                      막고(no-store) gzip을 꺼 둔 nginx 설정
                    </>,
                    <>
                      index.html만 매번 새로 받고 해시 파일명의 JS·CSS는 1년간
                      캐시하도록 나눈 뒤 gzip 적용. 일평균 전송량은 9월
                      290.2GB에서 10월 25.3GB로 감소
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
              description="김캐디에서 반복되던 사내 요청을 Claude 스킬로 넘긴 작업입니다."
              tags={[]}
              cases={[
                {
                  title: "무인 매장 키오스크 도면 이미지 변환 자동화",
                  lines: [
                    <>
                      키오스크 도면에서 방을 눌러 예약하려면 방마다 시스템 ID를
                      연결해야 해서, 매장을 시공할 때마다 개발자가 방별 ID 값을
                      찾아 도면 코드에 직접 넣어야 했음
                    </>,
                    <>
                      처음에는 전체 도면과 프롬프트만 주고 AI에게 맡겨 보니,
                      번호가 없는 방 이름이나 도면 구조가 표준과 조금만 달라도
                      오류가 반복됨. 이를 해결하기 위해 방 이름을 매칭해 ID를
                      연결하는 규칙은 스크립트로 분리하고 AI는 실행과 검증만
                      맡도록 스킬로 구성해, 같은 입력에는 항상 동일한 결과가
                      나오고 누락된 방은 목록으로 안내하도록 개선
                    </>,
                    <>
                      디자이너가 도면 작업과 키오스크용 변환을 한 번에 처리할 수
                      있도록 스킬 설치 가이드와 예시를 전달해, 시공 때마다
                      개발자를 거쳐야 했던 병목을 없애고 디자이너 단계에서
                      작업을 마무리하도록 전환
                    </>,
                  ],
                },
                {
                  title: "주차 등록 자동 로그인 스크립트 생성기",
                  lines: [
                    <>
                      무인 매장 키오스크는 주차 정산 사이트에 자동 로그인되어
                      있어야 손님이 주차를 등록할 수 있음. 매장마다 사용하는
                      주차 사이트가 달라 설치할 때마다 영업 담당자가 URL과
                      계정을 넘기면 개발자가 화면 구조를 일일이 분석해
                      Electron용 로그인 스크립트를 작성해야 했음
                    </>,
                    <>
                      스킬에 URL과 계정만 입력하면 AI가 로그인 화면의
                      아이디·비밀번호 입력란과 버튼을 분석해 스크립트를 자동
                      생성하도록 구현. 입력란이 늦게 렌더링되거나 여러 단계로
                      나뉜 사이트에서도 실제 사람이 타이핑한 것처럼 이벤트가
                      동작하도록 보완
                    </>,
                    <>
                      스킬을 영업팀에 공유한 뒤로는 담당자가 설치 현장에서 바로
                      스크립트를 생성해 적용하게 되어, 개발자 일정에 묶이지 않고
                      현장 세팅까지 직접 처리하는 구조로 개선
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
              description="골프장 IT 솔루션과 골퍼 앱(국내외 사용자 약 400만 명)을 함께 제공하는 골프 플랫폼에서 앱 서비스와 공식 웹사이트의 프론트엔드 개발을 맡았습니다."
            />
            <ProjectDivider accent="blue" />

            <Project
              first
              accent="blue"
              name="국내외 공식 웹사이트"
              period="2023.08 — 2025.06"
              role="해외용 다국어 사이트를 새로 만들고, 2025년 4월 국내 공식 사이트 전면 개편까지 프론트엔드 개발을 전담했습니다."
              description="골프장 운영사에 IT 솔루션을 소개하고 도입 문의를 받는 B2B 공식 웹사이트로, 글로벌 시장을 겨냥해 7개 언어(i18n)를 지원합니다."
              tags={["Vue3", "Vite", "i18n", "Zod", "Unhead"]}
              cases={[
                {
                  title:
                    "도메인 이전에 맞춘 공식 웹사이트의 SEO와 Core Web Vitals 최적화",
                  lines: [
                    <>
                      색인이 비어 있는 새 도메인의 검색 노출을 바로 쌓기 위해
                      sitemap으로 전 페이지 수집을 열고 canonical로 중복 주소를
                      정리한 뒤 JSON-LD로 회사 정보를 구조화해 Lighthouse SEO
                      점수를 83점에서 92점으로 높임
                    </>,
                    <>
                      첫 화면 글자는 0.5초에 뜨는데 메인 이미지는 다른 파일보다
                      늦게 요청되던 것을 preload와 fetchpriority=high로 앞당겨
                      LCP를 6.6초에서 0.9초로 단축
                    </>,
                    <>
                      페이지 전환 때 푸터가 먼저 그려졌다 밀려 내려가던 것을
                      본문 영역 최소 높이로 막아 CLS를 0.737에서 0으로 낮춤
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
                  hiddenInPrint: true,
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
              description="효성중공업이 만드는 전동기와 감속기, 펌프를 판매·납품하는 공식 특약점입니다."
            />
            <ProjectDivider accent="neutral" />
            <Project
              first
              accent="neutral"
              name="전동기 기술영업"
              description="롯데케미칼, 한화파워 등 석유화학 플랜트·제조사를 대상으로 수주부터 납품, 사후 기술 대응(AS)까지 전 과정을 맡았습니다."
              tags={[]}
              items={[
                <>
                  <B>고객 요구사항 분석 및 국내외 규격·인증 대응</B>: 현장의
                  설치·운전 조건과 국내외 방폭 인증 및 효율등급 규격을 사전에
                  검증하고, 미보유 인증은 취득 절차 안내와 비용 산정까지 포함해
                  견적·입찰에 반영
                </>,
                <>
                  <B>고객사-설계팀 간 기술 조율</B>: 표준품을 벗어나는 특수
                  조건이나 설계 검토 단계의 스펙 변경 발생 시 제조사 설계팀과
                  고객사 사이에서 기술적 대안을 조율해 최종 사양 확정
                </>,
                <>
                  <B>공정 트래킹 및 공급망 리스크 대응</B>: 파업이나 자재 수급
                  지연 등 변수 발생 시 납기를 맞추기 위해 자재 거래처까지 직접
                  방문해 물량을 확보했고, 이를 바탕으로 7년간 주요 거래처 이탈
                  없이 장기 파트너십 유지
                </>,
              ]}
            />
          </div>
        </div>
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
            title="기술 블로그 운영"
            description="프로젝트에서 마주친 문제를 풀어 간 과정과 처음 해 보며 알게 된 것을 글로 정리"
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
