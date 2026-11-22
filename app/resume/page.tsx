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
}: {
  href: string;
  label: string;
  accent: Accent;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center rounded px-2.5 py-1 text-xs font-semibold underline decoration-from-font underline-offset-2 transition-opacity hover:opacity-70 ${ACCENTS[accent].badge}`}
    >
      {label}
    </a>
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

type Case = { title: string; lines: React.ReactNode[] };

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
  links?: { label: string; href: string }[];
}) {
  return (
    <div className={first ? "" : "mt-12"}>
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
            <div key={c.title}>
              <p className="flex items-start gap-3 text-sm font-bold leading-[1.8] text-[#1e1e1e]">
                <Dot />
                <span>{c.title}</span>
              </p>
              <ul className="mt-1.5 flex flex-col gap-1.5 pl-[18px]">
                {c.lines.map((line, j) => (
                  <li
                    key={j}
                    className="flex items-start gap-2 text-sm leading-[1.8] text-[#45536d]"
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
    <div className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
      {/* ── Hero ── */}
      <section className="mb-20">
        <h1 className="text-6xl font-black tracking-tight text-[#1e1e1e] sm:text-7xl">
          이상아
        </h1>
        <p className="mt-7 break-keep text-base leading-[1.7] text-[#6b7790] sm:text-lg">
          기술영업 7년과 개발 4년 차, 고객 요구를 듣는 일과 직접 만드는 일을
          모두 경험한 프론트엔드 엔지니어입니다. 웹·데스크톱(Electron) 화면을
          중심으로 백엔드까지 다루며 1,000개 넘는 매장의 요구를 기능으로
          구현해 왔습니다. 요청받은 그대로가 아니라 그 뒤에 있는 불편을 찾아
          풉니다.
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
          Work
          <br />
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
              role="테이블 초안부터 화면, API, 결제 결과 처리, 어드민까지 7개 레포에 걸쳐 구현했습니다."
              description="영업 담당자 손을 거치던 마커 광고·리스팅 광고 판매를 자동화한 월 구독 상품입니다. 사장님이 직접 신청하면 매달 결제, 갱신, 쿠폰 발급까지 이어집니다."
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
                    "골퍼가 받아만 두고 안 쓴 쿠폰까지 세어 일찍 마감되던 광고 쿠폰을 실제 사용 기준으로 전환",
                  lines: [
                    <>
                      상한만 올리면 실제 사용이 월 수량을 넘을 수 있어, <B>사용 수가 월 수량에 닿으면 발급 중단</B>
                    </>,
                    <>
                      받아 두고도 못 쓰는 골퍼가 생길 수 있어 받기 화면에 <B>사용 제한 안내</B>를 넣고 앱 업데이트 없이 서버 배포로 반영
                    </>,
                    <>
                      전환 뒤 끝난 회차에서 4배 상한까지 찬 쿠폰 종류는 전체의 1.2%로, <B>받기를 거의 막지 않음</B>을 확인
                    </>,
                  ],
                },
                {
                  title:
                    "첫 갱신에서 레거시 구독 매장만 쿠폰 없이 광고비가 결제되던 것을 직접 만든 갱신 알림으로 발견",
                  lines: [
                    <>
                      원인은 레거시 쿠폰을 갱신 때 복제하지 않게 바꾸며 새 회차로 잇는 경로가 빠진 것
                    </>,
                    <>
                      복제하면 평생 누적 한도가 한 달 예산으로 넘어가 <B>발급 종료일을 새 회차 끝까지 연장</B>해 당일 복구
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
              name="김캐디 사장님 — 스크린골프 매장 B2B SaaS"
              period="2025.07 — 현재"
              role="프론트엔드 개발자 한 명과 기능을 나눠 PC·모바일 화면을 개발했고, 지금은 전담해 장애 대응과 성능 개선을 하고 있습니다."
              description="국내 1,000개 넘는 매장이 쓰는 서비스로, 골퍼는 김캐디 앱으로 예약하고 매장 사장님은 여기서 예약·가격·정산을 관리합니다."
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
                    "사장님 설치 순서에서만 드러난 맥 실행 크래시를 내부 이름 영문화로 해결",
                  lines: [
                    <>
                      Finder로 옮길 때 내부 한글 이름의 저장 형식(NFC·NFD)이 섞이는 것을 바이트 비교로 찾아냄
                    </>,
                    <>
                      형식 차이가 없는 영문으로 내부 이름만 바꿔 <B>사장님이 보는 앱 이름은 한글로 유지</B>
                    </>,
                  ],
                },
                {
                  title:
                    "열 때마다 JS 7.5MB를 다시 받던 사장님 웹의 ALB 전송량 91% 절감",
                  lines: [
                    <>
                      동료 백엔드 개발자의 진단(no-store·gzip 꺼짐)과 설정안을 받아 <B>같은 이미지를 쓰는 중국 배포까지 확인하고 적용</B>
                    </>,
                    <>
                      배포 전 9일과 10월 일평균 비교로 <B>전송량 290.2GB → 25.3GB</B>, 같은 기간 다른 ALB는 그대로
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
              name="AI Coach — AI 기반 골프 스윙 분석 데스크톱 앱"
              period="2025.07 — 현재"
              role="입사 직후 프로토타입을 이어받아 프론트엔드 전체를 개발했고, 설치·업데이트의 불편을 줄이려 배포 자동화도 만들었습니다."
              description="무인 스크린골프 매장의 시뮬레이터 PC에서 고객 스윙을 실시간으로 AI 분석·코칭하는 Electron 데스크톱 앱입니다."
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
                    "시뮬레이터마다 달라 현장에서만 드러나던 실행·인식 장애를 찾아가 진단",
                  lines: [
                    <>
                      직영 매장과 시뮬레이터 업체 <B>현장 8곳에서 6종을 테스트</B>하고 로그로 장애를 영상 경로와 인식 문제로 나눔
                    </>,
                    <>
                      인식은 시뮬레이터마다 다른 파일 이름을 조건에 더하던 방식이라 <B>확장자 기준으로 전환</B>
                    </>,
                  ],
                },
                {
                  title:
                    "매장 PC에서 손으로 고치던 설정을 어드민으로 옮기고 업데이트 자동화",
                  lines: [
                    <>
                      <B>어드민 관리를 제안</B>해 동료 백엔드 개발자가 만든 API로 설정을 받아 오는 클라이언트를 만듦
                    </>,
                    <>
                      경로를 직접 설정하겠다는 업체 요청은 여러 매장을 한 번에 관리할 수 없고 오류 위험이 커서 거절
                    </>,
                    <>
                      빌드가 S3에 올라가면 앱이 스스로 업데이트하게 해 <B>해외 매장도 재부팅만으로 새 버전 반영</B>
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
              name="Kaddie Web — 실내 골프 예약 B2C 웹 서비스"
              period="2025.09 — 현재"
              role="해외 고객 화면은 프론트엔드 개발자 한 명과 나눠 개발했고, 이후 전담하며 다국어 빌드 파이프라인과 국내 전화 예약 화면을 만들었습니다."
              description="매장 전화 자동응답(ARS)으로 들어온 골퍼가 앱 없이 전화번호만으로 예약하는 웹으로, 새 예약 경로를 시험하는 데도 씁니다. 처음에는 해외 매장 예약 웹으로 만들어 태국·필리핀·미국 매장에 도입했습니다."
              tags={["React", "TypeScript", "Recoil", "styled-components"]}
              cases={[
                {
                  title:
                    "자동 번역이 켜진 골퍼 폰에서만 멈추던 국내 예약 화면의 원인을 제보 사진 한 장으로 찾아 수정",
                  lines: [
                    <>
                      번역기가 바꿔 넣은 글자를 React가 지우려다 멈추는 것을 재현
                    </>,
                    <>
                      해외 골퍼는 번역이 필요해 <B>국내 진입에서만 번역을 막고</B>, 제보 2시간 안에 운영 배포
                    </>,
                  ],
                },
              ]}
              links={[
                {
                  label: "포트폴리오: Kaddie Web",
                  href: "https://sangalog.com/portfolio/kaddie-web",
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
              description="골프장 IT 솔루션과 골퍼 앱(국내외 사용자 약 400만 명)을 함께 제공하는 골프 플랫폼에서 골프장 관리자 대시보드와 앱 서비스, 공식 웹사이트의 프론트엔드 개발을 맡았습니다."
            />
            <ProjectDivider accent="blue" />

            <Project
              first
              accent="blue"
              name="국내외 공식 웹사이트"
              period="2023.08 — 2025.05"
              role="프론트엔드 개발을 전담해 해외용 다국어 사이트를 만들고, 2025년 4월 국내 사이트를 전면 개편했습니다."
              description="회사 사업을 소개하고 골프장 제휴 문의를 받는 웹사이트로, 7개 언어로 서비스합니다."
              tags={["Vue3", "TypeScript", "Vite", "i18n", "Zod", "Unhead"]}
              cases={[
                {
                  title:
                    "히어로 이미지가 늦게 뜨고 푸터가 밀리던 첫 화면의 로딩·레이아웃 수정",
                  lines: [
                    <>
                      히어로 이미지는 preload·fetchpriority로 먼저 받고, 이미지 크기와 RouterView 최소 높이를 지정
                    </>,
                    <>
                      퍼블리셔의 WebP 전환과 합쳐 <B>LCP 6.6s → 0.9s</B>, CLS 0.737 → 0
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
              role="Technical Sales Manager"
              description="효성중공업이 만드는 전동기와 감속기, 펌프를 판매·납품하는 공식 특약점입니다."
            />
            <ProjectDivider accent="neutral" />
            <Project
              first
              accent="neutral"
              name="전동기·감속기 기술영업"
              period="2014.08 — 2021.12"
              description="롯데케미칼, 한화파워(구 한화파워시스템), 광신기계공업, 영풍정밀 등 석유화학 플랜트와 펌프·압축기 제조사의 주 거래처를 전담해 플랜트 증설·유지보수·해외 수출 프로젝트에 전동기와 감속기를 공급했습니다."
              tags={[]}
              items={[
                <>
                  고객사 플랜트 기술사양서의 요구 사양(취부 방식·보호 등급·주위
                  온도, 효율·방폭·선급 인증)을 본사 설계와 대조해 견적·입찰
                  담당, 설계 출력이 모자라면 고객사와 재협의해{" "}
                  <B>발주 전 사양 확정</B>
                </>,
                <>
                  해외 건(우즈베키스탄 CNG 설비 등)은 영문 사양서로 납품국
                  효율등급을 확인하고, 방폭 인증(<B>ATEX·TR-CU·IECEx</B>)은
                  보유분과 대조해 없는 인증 비용을 견적에 반영
                </>,
                <>
                  본사와 단가·납기를 협상하고 제작 일정을 주기적으로 확인,
                  파업·자재 수급 지연 때는 자재 업체에 직접 연락해 일정 차질을
                  줄임
                </>,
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
          name="영업·디자인 반복 업무 자동화"
          role="Claude 스킬 두 개를 만들었고, 영업·디자인팀이 개발자 없이 씁니다."
          description="김캐디 사내에서 반복되던 업무를 자동화하거나 Claude 스킬로 바꾼 작업 모음입니다."
          tags={[]}
          cases={[
            {
              title:
                "새 주차 사이트마다 개발자에게 맡기던 키오스크 자동 로그인을 영업이 직접 생성",
              lines: [
                <>
                  개발자 도구로 HTML 세 조각을 따 와야 하던 동료의 프롬프트를 <B>로그인 주소와 계정만 받는 스킬</B>로 확장
                </>,
                <>
                  슬랙에 올라온 개발자 요청이 공유 전 3개월 6건에서 <B>공유 뒤 14주 동안 0건</B>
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

      {/* ── Activities ── */}
      <section>
        <h2 className="mb-12 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#0e0e0e] sm:text-5xl">
          Activities
        </h2>
        <div className="flex flex-col gap-8">
          <div>
            <p className="text-lg font-bold tracking-tight text-[#1e1e1e]">
              특허 등록 공동 발명자
            </p>
            <p className="mt-2 break-keep [overflow-wrap:anywhere] text-sm leading-relaxed text-[#7f8da9]">
              AI 골프 레슨 방법 및 컴퓨팅 장치 (등록번호 10-2952712, 권리자
              주식회사 김캐디). AI Coach 앱 프론트엔드 개발 담당
            </p>
            <div className="mt-3">
              <BlogBadge
                href="https://patents.google.com/patent/KR102952712B1/ko"
                label="특허 정보 보기"
                accent="neutral"
              />
            </div>
          </div>
          <div>
            <p className="text-lg font-bold tracking-tight text-[#1e1e1e]">
              AWS Certified Cloud Practitioner
            </p>
            <p className="mt-2 break-keep [overflow-wrap:anywhere] text-sm leading-relaxed text-[#7f8da9]">
              2026.04 취득
            </p>
          </div>
          <div>
            <p className="text-lg font-bold tracking-tight text-[#1e1e1e]">
              기술 블로그 · 포트폴리오 운영
            </p>
            <p className="mt-2 break-keep [overflow-wrap:anywhere] text-sm leading-relaxed text-[#7f8da9]">
              Next.js로 만든 개인 사이트입니다.
            </p>
            <div className="mt-3">
              <BlogBadge
                href="https://sangalog.com/"
                label="sangalog.com"
                accent="neutral"
              />
            </div>
          </div>
          <div>
            <p className="text-lg font-bold tracking-tight text-[#1e1e1e]">
              MDN 공식문서 한글 번역 기여
            </p>
            <div className="mt-3">
              <BlogBadge
                href="https://github.com/mdn/translated-content/pull/18975"
                label="PR #18975 보기"
                accent="neutral"
              />
            </div>
          </div>
          <div>
            <p className="text-lg font-bold tracking-tight text-[#1e1e1e]">
              바닐라코딩 웹 개발 부트캠프
            </p>
            <p className="mt-2 break-keep [overflow-wrap:anywhere] text-sm leading-relaxed text-[#7f8da9]">
              Prep / Bootcamp 과정, 2022.03 — 2022.12
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
