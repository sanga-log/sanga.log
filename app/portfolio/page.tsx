import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Portfolio",
  description:
    "프로젝트별로 풀어야 했던 문제, 내 역할, 의사결정과 그 이유, 결과, 회고를 기록.",
  path: "/portfolio",
});

interface Project {
  slug: string;
  name: string;
  company: string;
  period: string;
  summary: string;
  tags: string[];
  image?: string;
  video?: string;
  /** 세로(모바일) 영상은 카드 안에 잘리지 않게 전체를 보인다 */
  isPortraitVideo?: boolean;
}

const projects: Project[] = [
  {
    slug: "ai-coach",
    name: "AI Coach — AI 기반 골프 스윙 분석 데스크톱 앱",
    company: "김캐디",
    period: "2025.07 — 현재",
    summary:
      "무인 스크린골프 매장의 시뮬레이터 PC에서 도는 스윙 분석 Electron 앱입니다. 프론트엔드를 혼자 맡아 시뮬레이터 6종·현장 8곳에서 설치 테스트와 장애 진단을 했고, 매장 PC에서 손으로 고치던 설정을 어드민 관리로 옮기자고 제안해 클라이언트와 자동 업데이트를 만들었습니다.",
    tags: [
      "React",
      "TypeScript",
      "Electron",
      "Recoil",
      "WebSocket",
      "ECharts",
      "i18next",
    ],
    video: "/videos/ai-coach.mp4",
  },
  {
    slug: "ad-subscribe",
    name: "Ad Subscribe — 김캐디 사장님 광고 구독 풀스택 구축",
    company: "김캐디",
    period: "2026.07 — 현재",
    summary:
      "영업 담당자 손을 거치던 광고 판매를 자동화한 월 구독 상품입니다. 사장님이 직접 신청하면 매달 결제, 갱신, 쿠폰 발급까지 자동으로 이어집니다. 테이블 설계부터 결제 결과 처리, 배치, 어드민까지 7개 레포를 구현해 출시했고, 출시 뒤 결제·쿠폰 데이터를 매일 대조해 에러 없이 어긋난 매장을 찾았습니다. 출시 후 12주 유료 갱신 성공률은 96.6%입니다.",
    tags: ["React", "TypeScript", "Kotlin", "Spring", "Django", "MySQL"],
    video: "/videos/ad-subscribe.mp4",
  },
  {
    slug: "kaddie-web",
    name: "Kaddie Web — 해외 실내 골프 예약 B2C 웹 서비스",
    company: "김캐디",
    period: "2025.09 — 현재",
    summary:
      "해외 스크린골프·연습장을 예약하는 B2C 웹입니다. 회사의 첫 해외 온라인 결제를 연 서비스로, 회원가입부터 예약, 회원권 결제·취소까지 고객 화면 전반을 개발하고, 운영 담당자가 Google Sheets에서 고친 번역이 다음 빌드에 반영되는 6개 언어 파이프라인을 만들었습니다.",
    tags: ["React", "TypeScript", "Recoil", "styled-components"],
    video: "/videos/kaddie.mp4",
    isPortraitVideo: true,
  },
  {
    slug: "smartscore-web",
    name: "SmartScore Web — 골프 O2O 플랫폼 공식 웹사이트 개편",
    company: "스마트스코어",
    period: "2025.02 — 2025.06",
    summary:
      "골프 O2O 플랫폼의 공식 웹사이트를 프론트엔드 혼자 전면 개편했습니다. LCP 6.6s→0.9s, 도메인 이전 SEO, Zod 폼 검증까지 맡았습니다.",
    tags: ["Vue3", "TypeScript", "Vite", "i18n", "Zod", "Unhead"],
    video: "/videos/smartscore-web.mp4",
  },
  {
    slug: "mobile-ads",
    name: "Mobile Ads — 사내 최초 모바일 네트워크 광고 시스템",
    company: "스마트스코어",
    period: "2024.12 — 2025.06",
    summary:
      "앱테크 서비스 S포인트의 포인트 화면을 맡으면서 사내 처음으로 모바일 네트워크 광고를 도입했습니다. 4가지 광고 타입을 한 번에 처리하는 공통 Mixin을 설계해, 사내 다른 개발팀도 광고 위치 번호(idx) 하나로 광고를 호출할 수 있게 만들었습니다. S포인트 출시 뒤 앱 DAU는 전년 동기 대비 50% 늘었습니다(회사 발표).",
    tags: ["Vue2", "Webpack"],
    video: "/videos/mobile-ads.mp4",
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
  isPortraitVideo = false,
  alt,
}: {
  image?: string;
  video?: string;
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
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xs font-black tracking-widest uppercase text-gray-300">
            Image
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
                isPortraitVideo={project.isPortraitVideo}
                alt={project.name}
              />

              {/* 텍스트 */}
              <div className="flex flex-col">
                <p className="text-sm font-bold text-gray-700 mb-3">
                  {project.company} · {project.period}
                </p>
                <h2 className="text-2xl sm:text-3xl font-black leading-tight tracking-tight mb-3">
                  {project.name}
                </h2>
                <p className="text-sm leading-relaxed text-gray-600 mb-5">
                  {project.summary}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>

                <Link
                  href={`/portfolio/${project.slug}`}
                  className="inline-flex items-center gap-1.5 mt-6 text-xs font-black tracking-widest uppercase text-gray-400 hover:text-black transition-colors w-fit"
                >
                  <span>자세히 보기</span>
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
