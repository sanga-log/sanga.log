import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { createPageMetadata } from "@/lib/metadata";
import {
  SectionLabel,
  B,
  Tag,
  MetricGrid,
  BulletList,
  Decision,
  Diagram,
  FlowStep,
  FlowArrow,
  FlowAside,
} from "../_components";

export const metadata = createPageMetadata({
  title: "김캐디 사장님 — 스크린골프 매장 B2B SaaS — Portfolio",
  description:
    "국내 1,000개 이상 매장이 사용하는 B2B 운영 솔루션에서 프론트 에러 수집 구축, 행동 로그 정비(깨진 JSON 1.861%→0%), nginx 캐시·gzip(ALB 전송량 91% 절감)을 수행한 기록.",
  path: "/portfolio/kimcaddie-owner",
});

const BLOG_LINK_CLASS =
  "underline decoration-from-font underline-offset-2 hover:opacity-70";

export default function KimcaddieOwnerPortfolioPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16 break-keep [overflow-wrap:anywhere]">
      <Link
        href="/portfolio"
        className="inline-flex items-center gap-1.5 text-xs font-black tracking-widest uppercase text-gray-400 hover:text-black transition-colors mb-12"
      >
        <ArrowLeft size={14} />
        <span>Portfolio</span>
      </Link>

      <section className="border-b border-black pb-12 mb-12">
        <h1 className="text-4xl sm:text-5xl font-black leading-tight tracking-tight">
          김캐디 사장님 — B2B 운영 모니터링 및 전송량 절감
        </h1>
        <p className="text-base leading-relaxed text-gray-500 mt-4 mb-5">
          국내 1,000개 이상 매장이 사용하는 스크린골프 매장 통합 운영
          솔루션으로, 예약부터 매장 운영 전반을 관리합니다. 초기 2인 분담 개발
          후 현재 프론트엔드 개발과 운영 모니터링을 단독으로 맡고 있습니다.
          (2025.07 — 현재)
        </p>
        <div className="flex flex-wrap gap-1.5">
          {[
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
          ].map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      </section>

      <MetricGrid
        items={[
          { label: "사용 규모", value: "1,000+", sub: "국내 스크린골프 매장" },
          {
            label: "깨진 로그 JSON",
            value: "1.861% → 0%",
            sub: "배포 전후 14일 · 필수 항목 99.57%",
          },
          {
            label: "ALB 전송량 절감",
            value: "91% ↓",
            sub: "일평균 290.2GB → 25.3GB",
          },
          {
            label: "초기 JS 전송량",
            value: "72.5% ↓",
            sub: "nginx 캐시 분리 · gzip 적용",
          },
        ]}
      />

      <section className="mb-12">
        <SectionLabel>핵심 성과</SectionLabel>
        <BulletList
          items={[
            "경로와 시각 등 필수 항목이 빠지거나 손상되던 행동 로그 형식을 정비해 깨진 JSON 비율 1.861% → 0%, 필수 항목 기록 비율 0% → 99.57%로 개선 (배포 전후 14일 기준)",
            "에러 수집 첫날 전체 기록의 대부분을 덮던 외부 스크립트 노이즈는 번들 코드만 수집하도록 필터링해, 배포 이후 실제 앱 에러만 추적하도록 정비",
            "일일 자동 점검으로 화면이 멈추던 크래시 2종을 찾아 테스트로 재현하고 수정해 재발 방지",
            "nginx 캐시 분리와 gzip 압축을 적용해 초기 JS 전송량을 72.5% 줄이고, 일평균 ALB 전송량을 9월 290.2GB에서 10월 25.3GB로 91% 절감",
          ]}
        />
      </section>

      <section className="mb-12">
        <SectionLabel>풀어야 했던 문제</SectionLabel>
        <BulletList
          items={[
            "1,000개 넘는 매장이 매일 쓰는 운영 솔루션인데, 프론트엔드 에러를 서버로 수집하는 로직 자체가 없어 고객 문의가 들어오기 전에는 화면 장애를 알 수 없었습니다.",
            "기존 행동 로그마저 어떤 화면에서 어떤 순서로 발생했는지(경로, 순번, 시각)가 빠져 있었고, 문자열 길이 초과와 따옴표 처리 누락으로 JSON 일부가 깨져 유실되고 있었습니다.",
            "페이지 로드 시 7.5MB JS 번들이 캐시 차단(no-store)과 압축 없이 매번 새로 내려오고 있어 트래픽 비용이 계속 불어나고 있었습니다.",
          ]}
        />
      </section>

      <section className="mb-12">
        <SectionLabel>내 역할과 협업</SectionLabel>
        <BulletList
          items={[
            "직접 한 일: 프론트 에러 수집 공통 모듈 구축, 행동 로그 공통 필드 추가 및 JSON 포맷 정비, 외부 스크립트 노이즈 필터링, 일일 에러 자동 점검 체계 구축 및 크래시 테스트 재현·수정, 응답 헤더·번들 크기 점검 및 nginx 캐시·gzip 설정 적용·검증",
            "함께한 일: 로그 적재 서버의 길이 제한 확인과 서버 측 적재 보완은 백엔드 동료와 협업했습니다. nginx 트래픽 비용 개선은 백엔드 개발자의 비용 절감 제안을 계기로 실제 응답 헤더와 파일 크기를 직접 점검하고 캐시·gzip 설정을 적용·검증했습니다.",
          ]}
        />
      </section>

      <section className="mb-12">
        <SectionLabel>핵심 의사결정</SectionLabel>

        <Decision
          number={1}
          title="별도 SDK 이전 대신 기존 로그 파이프라인에 프론트 에러 수집 통합 및 노이즈 필터링"
          body={
            <>
              <p>
                프론트 에러 수집을 붙일 때 새 이벤트 SDK로 전부 옮기는 방안과
                기존 행동 로그 파이프라인에 에러 이벤트를 함께 쌓는 방안을
                비교했습니다.
              </p>
              <p>
                기존 행동 로그 130여 종과 쿼리를 모두 옮기는 비용이 크고, 행동
                로그와 에러 로그가 한 테이블에 있어야 특정 매장에서{" "}
                <B>어떤 클릭 직후에 어떤 에러가 터졌는지 타임라인 하나로</B>{" "}
                추적할 수 있었습니다. 그래서 기존 파이프라인을 유지하되,
                호출부 200여 곳을 건드리지 않고 공통 전송 함수·HTTP 인터셉터·
                토스트 에러·화면 크래시 지점에서 수집하도록 구축했습니다.
              </p>
              <p>
                수집을 켠 첫날 전체 기록의 약 70%가 브라우저 확장 프로그램 등
                외부 스크립트 오류로 채워졌습니다. 진짜 앱 에러가 묻히는
                문제를 막기 위해{" "}
                <B>번들 코드에서 발생한 오류만 수집하도록 필터링</B>했고,
                매장 PC가 종일 켜져 있어도 로그가 폭주하지 않도록 분당 상한과
                중복 묶음을 함께 두었습니다.
              </p>
            </>
          }
          diagram={
            <Diagram
              title="프론트 에러 수집 및 노이즈 필터링 흐름"
              caption="행동 로그와 에러 로그를 같은 타임라인에 남겨 매장 장애 재현 시간을 줄이고, 번들 코드 필터링으로 외부 노이즈를 차단합니다."
            >
              <FlowStep>화면 동작 · API 실패 · JS 예외 · 토스트 에러 발생</FlowStep>
              <FlowArrow label="번들 코드 출처 검증 (외부 스크립트 약 70% 차단)" />
              <FlowStep emphasis>
                공통 필드(경로·순번·시각) 부여 + JSON 길이·따옴표 정비
                <FlowAside>분당 상한 및 중복 묶음 적용</FlowAside>
              </FlowStep>
              <FlowArrow label="기존 로그 파이프라인 적재" />
              <FlowStep>매일 아침 자동 점검 → 크래시 테스트 재현 및 배포</FlowStep>
            </Diagram>
          }
          result={[
            "행동 로그의 깨진 JSON 비율을 1.861%에서 0%로, 필수 항목 기록 비율을 0%에서 99.57%로 개선 (배포 전후 14일 기준)",
            "첫날 기록의 대부분을 차지하던 외부 스크립트 노이즈를 번들 코드 기준으로 필터링해 실제 앱 에러만 추적 가능",
            "일일 자동 점검으로 화면이 멈추던 크래시 2종을 테스트로 재현하고 수정해 배포 이후 재발 방지",
          ]}
          retrospective="에러 수집을 켜는 것 자체보다 '노이즈를 쳐내고 매일 보는 루틴을 만드는 것'이 훨씬 중요했습니다. 첫날 70%가 외부 스크립트 오류였는데 그대로 뒀다면 알람 피로 때문에 아무도 보지 않는 로그가 됐을 것입니다."
        />

        <Decision
          number={2}
          title="index.html과 해시 정적 자산의 캐시 정책 분리 및 gzip 압축 적용"
          body={
            <>
              <p>
                백엔드 개발자로부터 트래픽 비용을 줄일 수 있다는 제안을 받아
                페이지 로드 시 응답 헤더와 파일 크기를 직접 점검했습니다. 확인
                결과 7.5MB JS 번들이 캐시 차단(<code>no-store</code>)과 압축
                없이 매번 새로 내려오고 있었습니다.
              </p>
              <p>
                SPA에서 모든 파일에 장기 캐시를 걸면 새 배포가 반영되지 않고,
                모든 파일에 <code>no-store</code>를 걸면 트래픽이 낭비됩니다.
                그래서 진입점인 <B>index.html만 매번 새로 받고</B>, 빌드마다
                해시 파일명이 바뀌는 <B>JS와 CSS는 1년간 캐시</B>하도록
                nginx 설정을 분리한 뒤 gzip 압축을 적용했습니다.
              </p>
            </>
          }
          diagram={
            <Diagram
              title="nginx 정적 파일 캐시 분리 구조"
              caption="진입점 HTML은 항상 최신 배포를 가리키고, 해시가 붙은 JS·CSS는 브라우저 캐시와 gzip으로 전송량을 최소화합니다."
            >
              <FlowStep>브라우저 요청 (사장님 웹 접속)</FlowStep>
              <FlowArrow label="경로별 헤더 분기" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-md">
                <FlowStep>
                  index.html
                  <FlowAside>no-cache (항상 최신 배포 확인)</FlowAside>
                </FlowStep>
                <FlowStep emphasis>
                  JS · CSS (해시 파일명)
                  <FlowAside>1년 캐시 + gzip 압축 (초기 72.5% ↓)</FlowAside>
                </FlowStep>
              </div>
              <FlowArrow label="운영 반영 후 CloudWatch 확인" />
              <FlowStep>일평균 ALB 전송량 290.2GB → 25.3GB (91% 절감)</FlowStep>
            </Diagram>
          }
          result={[
            "초기 JS 전송량 72.5% 절감 및 재방문 시 정적 번들 재전송 제거",
            "운영 반영 후 일평균 ALB 전송량이 9월 290.2GB에서 10월 25.3GB로 91% 감소",
          ]}
          retrospective="프론트엔드 코드를 한 줄도 고치지 않고 배포 서버의 캐시·압축 헤더를 점검하는 것만으로 트래픽의 91%를 줄였습니다. 번들 최적화만큼이나 실제로 브라우저가 응답을 어떻게 받고 있는지 네트워크 탭과 인프라 헤더를 직접 확인하는 습관이 중요하다는 걸 체감했습니다."
        />
      </section>

      <section className="mb-12">
        <SectionLabel>더 읽어보기</SectionLabel>
        <BulletList
          items={[
            <a
              key="nginx"
              href="https://sangalog.com/blog/nginx-gzip-static-cache"
              target="_blank"
              rel="noreferrer"
              className={BLOG_LINK_CLASS}
            >
              nginx 설정으로 전송량 91% 줄이기 (기술 블로그)
            </a>,
          ]}
        />
      </section>
    </div>
  );
}
