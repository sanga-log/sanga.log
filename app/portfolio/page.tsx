import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Portfolio",
  description:
    "프로젝트별로 풀어야 했던 문제, 내 역할, 의사결정과 트레이드오프, 측정 결과, 회고를 기록했습니다.",
  path: "/portfolio",
});

interface Project {
  slug: string;
  name: string;
  company: string;
  period: string;
  summary: string;
  highlights: string[];
  tags: string[];
  image?: string;
  video?: string;
  /** 미디어가 없는 인프라·자동화 프로젝트용 미니멀 카드 라벨 */
  mediaBadge?: { eyebrow: string; title: string; subtitle: string };
  /** 세로(모바일) 영상은 카드 안에 잘리지 않게 전체를 보인다 */
  isPortraitVideo?: boolean;
}

const projects: Project[] = [
  {
    slug: "ad-subscribe",
    name: "광고 구독 — 김캐디 사장님 광고 상품 풀스택 구축",
    company: "김캐디",
    period: "2026.07 — 현재",
    summary:
      "영업 담당자가 수동 판매하던 마커, 리스팅 광고를 월 정기 결제와 쿠폰 자동 발급 구독 상품으로 전환했습니다. 테이블 초안 설계부터 사용자 화면, API, 결제 결과 처리, 어드민까지 7개 레포지토리 전 과정을 구현하고 출시 뒤 데이터로 쿠폰 소진 기준과 회차 중 수정 구조를 개편했습니다.",
    highlights: [
      "7개 레포 풀스택 구축",
      "실사용 마감·발급 한도 4배 전환",
      "회차 중 쿠폰 수정·어드민 개편",
    ],
    tags: [
      "React",
      "TypeScript",
      "Kotlin",
      "Spring",
      "Django",
      "MySQL",
      "AWS SQS",
    ],
    video: "/videos/ad-subscribe.mp4",
  },
  {
    slug: "ai-coach",
    name: "AI Coach — 매장 시뮬레이터 현장 대응 및 배포 자동화",
    company: "김캐디",
    period: "2025.07 — 현재",
    summary:
      "무인 스크린골프 매장 시뮬레이터 PC에서 실시간 AI 스윙 분석과 코칭을 제공하는 Electron 데스크톱 앱입니다. 프로토타입을 이어받아 프론트엔드 전체를 개발하고, 시뮬레이터 6개 기종 현장 테스트로 중복 인식 버그를 해결한 뒤 원격 설정과 무인 업데이트 체계를 구축했습니다.",
    highlights: [
      "시뮬레이터 6개 기종 현장 대응",
      "MAC 기반 원격 설정·S3 무인 업데이트",
      "특허 공동 발명자 등록",
    ],
    tags: [
      "React",
      "TypeScript",
      "Electron",
      "Recoil",
      "WebSocket",
      "ECharts",
      "AWS S3",
      "i18next",
    ],
    video: "/videos/ai-coach.mp4",
  },
  {
    slug: "kimcaddie-owner",
    name: "김캐디 사장님 — 스크린골프 매장 B2B SaaS",
    company: "김캐디",
    period: "2025.07 — 현재",
    summary:
      "국내 1,000개 이상 매장이 사용하는 매장 통합 운영 솔루션으로, 초기 2인 분담 개발 후 현재 프론트엔드와 운영 모니터링을 단독으로 맡고 있습니다. 없던 프론트 에러 수집과 일일 자동 점검 체계를 만들고, nginx 캐시·gzip 적용으로 ALB 전송량을 91% 줄였습니다.",
    highlights: [
      "깨진 로그 JSON 1.861% → 0%",
      "ALB 일평균 전송량 91% 절감",
      "필수 항목 기록 비율 0% → 99.57%",
    ],
    tags: [
      "React",
      "TypeScript",
      "Electron",
      "Recoil",
      "MUI 5",
      "Socket.IO",
      "nginx",
      "AWS CloudWatch",
      "Datadog",
    ],
    mediaBadge: {
      eyebrow: "B2B SaaS · 1,000+ Stores",
      title: "ALB 91% ↓",
      subtitle: "에러 수집·로그 정비(깨진 JSON 0%) & 전송량 절감",
    },
  },
  {
    slug: "ai-automation",
    name: "사내 반복 업무 자동화 — Claude Skill",
    company: "김캐디",
    period: "2026",
    summary:
      "매장 시공이나 설치마다 개발자에게 요청이 쌓이던 키오스크 SVG 도면 변환과 주차 정산 사이트 자동 로그인 스크립트 작성을 Python 스크립트와 Claude Skill로 자동화해, 디자이너와 영업팀이 개발 대기 없이 직접 마무리할 수 있는 워크플로우로 전환했습니다.",
    highlights: [
      "규칙은 Python·검증은 Claude Skill 분리",
      "디자이너 도면 변환 자립 처리",
      "영업팀 설치 당일 주차 연동 완료",
    ],
    tags: ["Python", "JavaScript", "Claude Skill", "SVG", "DOM Automation"],
    mediaBadge: {
      eyebrow: "Internal Workflow Automation",
      title: "Python + Skill",
      subtitle: "키오스크 SVG 도면 매핑 & 주차 자동 로그인 생성 자동화",
    },
  },
  {
    slug: "smartscore-web",
    name: "국내외 공식 웹사이트 — 스마트스코어 글로벌 B2B 개편",
    company: "스마트스코어",
    period: "2023.08 — 2025.06",
    summary:
      "골프장 운영사에 IT 솔루션을 소개하고 도입 문의를 받는 B2B 공식 웹사이트입니다. 글로벌 7개 언어(i18n) 해외 사이트 신규 구축부터 국내 공식 사이트 전면 개편까지 프론트엔드 개발을 전담하고, 도메인 이전 SEO 정비와 Core Web Vitals 개선을 주도했습니다.",
    highlights: [
      "LCP 6.6초 → 0.9초",
      "CLS 0.737 → 0",
      "Lighthouse SEO 83 → 92점",
    ],
    tags: ["Vue3", "Vite", "i18n", "Zod", "Unhead"],
    video: "/videos/smartscore-web.mp4",
  },
];

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-xs font-bold border border-gray-300 text-gray-500 px-2 py-0.5">
      {children}
    </span>
  );
}

function ProjectMedia({
  image,
  video,
  mediaBadge,
  isPortraitVideo = false,
  alt,
}: {
  image?: string;
  video?: string;
  mediaBadge?: { eyebrow: string; title: string; subtitle: string };
  isPortraitVideo?: boolean;
  alt: string;
}) {
  return (
    <div className="relative aspect-[4/3] bg-gray-50 border border-gray-200 overflow-hidden">
      {video ? (
        <video
          src={video}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={alt}
          className={`absolute inset-0 w-full h-full ${isPortraitVideo ? "object-contain" : "object-cover"}`}
        />
      ) : image ? (
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-contain"
        />
      ) : mediaBadge ? (
        <div className="absolute inset-0 flex flex-col justify-between p-6 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-gray-400">
            {mediaBadge.eyebrow}
          </span>
          <div>
            <p className="text-3xl sm:text-4xl font-black tracking-tight leading-none">
              {mediaBadge.title}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-gray-300 break-keep">
              {mediaBadge.subtitle}
            </p>
          </div>
        </div>
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xs font-black tracking-widest uppercase text-gray-300">
            Case Study
          </span>
        </div>
      )}
    </div>
  );
}

export default function PortfolioPage() {
  return (
    <div className="max-w-5xl mx-auto px-6">
      {/* 헤딩 */}
      <section className="pt-16 pb-12">
        <h1 className="text-6xl font-black leading-none tracking-tighter">
          <span className="block">Portfolio</span>
        </h1>
        <p className="mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-gray-500 break-keep">
          이력서의 각 항목을 문제 상황, 선택한 근거와 트레이드오프, 검증 결과,
          회고 중심으로 풀어낸 케이스 스터디입니다.
        </p>
      </section>

      {/* 구분선 */}
      <div className="border-t border-black" />

      {/* 프로젝트 리스트 */}
      <ul>
        {projects.map((project) => (
          <li key={project.slug} className="border-b border-black py-14">
            <div className="grid md:grid-cols-[5fr_6fr] gap-8 md:gap-12 items-start">
              {/* 미디어 */}
              <ProjectMedia
                image={project.image}
                video={project.video}
                mediaBadge={project.mediaBadge}
                isPortraitVideo={project.isPortraitVideo}
                alt={project.name}
              />

              {/* 텍스트 */}
              <div className="flex flex-col break-keep">
                <p className="text-sm font-bold text-gray-700 mb-3">
                  {project.company} · {project.period}
                </p>
                <h2 className="text-2xl sm:text-3xl font-black leading-tight tracking-tight mb-3">
                  {project.name}
                </h2>
                <p className="text-sm leading-relaxed text-gray-600 mb-4">
                  {project.summary}
                </p>

                {/* 핵심 임팩트 요약 */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.highlights.map((h) => (
                    <span
                      key={h}
                      className="text-xs font-bold bg-gray-900 text-white px-2.5 py-1"
                    >
                      {h}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>

                <Link
                  href={`/portfolio/${project.slug}`}
                  className="inline-flex items-center gap-1.5 mt-6 text-xs font-black tracking-widest uppercase text-gray-500 hover:text-black transition-colors w-fit"
                >
                  <span>케이스 스터디 보기</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
