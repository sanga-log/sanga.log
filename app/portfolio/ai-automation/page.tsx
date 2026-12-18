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
  title: "사내 반복 업무 자동화 — Claude Skill — Portfolio",
  description:
    "키오스크 SVG 도면 변환(Python 스크립트 + Claude Skill)과 주차 자동 로그인 스크립트 생성을 자동화해 디자이너와 영업팀이 개발 대기 없이 직접 처리하도록 전환한 기록.",
  path: "/portfolio/ai-automation",
});

const BLOG_LINK_CLASS =
  "underline decoration-from-font underline-offset-2 hover:opacity-70";

export default function AiAutomationPortfolioPage() {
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
          사내 반복 업무 자동화 — Claude Skill
        </h1>
        <p className="text-base leading-relaxed text-gray-500 mt-4 mb-5">
          매장 시공이나 설치마다 개발자에게 요청이 쌓이던 반복 작업을 Python
          스크립트와 Claude Skill로 자동화해, 디자이너와 영업 담당자가 개발자
          도움 없이 직접 끝까지 처리할 수 있는 워크플로우로 전환했습니다.
        </p>
        <div className="flex flex-wrap gap-1.5">
          {[
            "Python",
            "JavaScript",
            "Claude Skill",
            "SVG / XML",
            "DOM Automation",
          ].map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      </section>

      <MetricGrid
        items={[
          { label: "자동화 영역", value: "2개 워크플로우", sub: "도면 변환 · 주차 로그인" },
          { label: "핵심 설계", value: "Python + Skill", sub: "규칙은 코드 · 실행은 AI" },
          { label: "도면 변환", value: "디자이너 자립", sub: "개발자 요청 병목 제거" },
          { label: "주차 연동", value: "설치 당일 완료", sub: "영업팀 현장 직접 생성" },
        ]}
      />

      <section className="mb-12">
        <SectionLabel>핵심 성과</SectionLabel>
        <BulletList
          items={[
            "키오스크 SVG 도면 변환: 방 도형과 방 번호를 찾아 room_id를 붙이는 규칙을 Python 스크립트로 분리하고 Claude Skill은 실행과 검증만 맡도록 설계해, 같은 입력에 항상 같은 결과가 나오도록 고정",
            "디자이너가 개발자 도움 없이 도면 변환과 검수를 직접 마무리할 수 있는 환경 구축",
            "주차 자동 로그인 스크립트: URL과 계정만으로 화면 분석부터 입력값 자동 주입, 다단계 로그인 코드 생성, JSON 검증까지 한 번에 처리되도록 자동화",
            "영업팀이 스크립트를 직접 만들어 적용하면서 현장에서 개발 작업을 기다리며 대기할 필요 없이 설치 당일 주차 연동까지 바로 마무리할 수 있게 됨",
          ]}
        />
      </section>

      <section className="mb-12">
        <SectionLabel>풀어야 했던 문제</SectionLabel>
        <BulletList
          items={[
            "키오스크 화면에서 손님이 방을 눌러 예약하려면 매장 평면도 SVG 파일의 각 방 도형에 시스템 room_id 속성을 연결해야 했습니다. 매장 시공마다 개발자가 도면을 직접 수정해야 했고, 이를 대화형 AI에 통째로 맡겼을 때는 결과 불일치와 도면 깨짐 오류가 잦았습니다.",
            "무인 매장 키오스크는 매장마다 다른 외부 주차 정산 사이트에 자동 로그인되어 있어야 합니다. 새로운 주차 사이트가 추가되거나 기존 사이트 구조가 변경될 때마다 개발자가 화면 DOM 구조를 분석해 자동 로그인 스크립트를 새로 짜야 했습니다.",
            "두 작업 모두 난이도가 높은 개발이 아니라 반복 요청이었지만, 개발자 일정에 묶이면서 매장 시공과 설치 일정의 병목이 되고 있었습니다.",
          ]}
        />
      </section>

      <section className="mb-12">
        <SectionLabel>내 역할과 협업</SectionLabel>
        <BulletList
          items={[
            "직접 한 일: SVG 파싱·room_id 매핑 Python 스크립트 작성 및 Claude Skill 패키징, 주차 자동 로그인 스킬 설계·확장(URL 기반 화면 분석, 지연 렌더링·다단계 로그인·네이티브 입력값 주입·JSON 검증), 디자이너·영업팀 대상 사용 가이드 공유",
            "함께한 일: 주차 로그인의 초기 HTML 복사형 프롬프트는 동료 개발자가 먼저 만들었고, 저는 비개발 직군인 영업팀이 URL과 계정만 넣어 현장에서 바로 쓸 수 있도록 화면 분석·예외 대응·JSON 검증까지 확장했습니다.",
          ]}
        />
      </section>

      <section className="mb-12">
        <SectionLabel>핵심 의사결정</SectionLabel>

        <Decision
          number={1}
          title="키오스크 SVG 도면 변환 — 규칙은 Python 스크립트로, 실행과 검증은 Claude Skill로 분리"
          body={
            <>
              <p>
                처음에는 프롬프트만으로 AI에게 SVG 파일과 방 ID 목록을 넘겨
                변환을 맡겼습니다. 하지만 번호가 없는 방 이름이나 레이어
                구조가 조금만 달라져도 AI가 SVG 태그를 임의로 건드려 도면이
                깨지거나, 같은 파일을 넣어도 매번 결과가 다르게 나왔습니다.
              </p>
              <p>
                AI에게 모든 변환을 맡기는 대신{" "}
                <B>확정적인 규칙과 유연한 실행·검증의 경계</B>를 나눴습니다.
                SVG XML을 파싱해 각 방의 도형과 번호를 찾아{" "}
                <code>room_id</code>를 붙이는 로직은 <B>Python 스크립트</B>로
                분리해 100% 동일한 출력을 보장했고, Claude Skill은 디자이너의
                입력을 받아 스크립트를 실행하고 누락된 방이 없는지 검증·안내하는
                역할만 맡도록 설계했습니다.
              </p>
              <p>
                Python을 선택한 이유는 macOS·Windows 어디서나 추가 패키지
                설치 없이 표준 라이브러리(<code>xml.etree.ElementTree</code>,{" "}
                <code>re</code>, <code>json</code>)만으로 바로 실행되어 비개발
                직군 PC에 배포하기 가장 가벼웠기 때문입니다.
              </p>
            </>
          }
          diagram={
            <Diagram
              title="SVG 도면 변환 역할 분리 구조"
              caption="AI가 XML을 직접 편집할 때 생기는 깨짐과 비결정성을 없애기 위해 파싱·매핑은 Python 스크립트로 고정했습니다."
            >
              <FlowStep>디자이너: 매장 SVG 도면 + 방 ID 목록 입력</FlowStep>
              <FlowArrow label="Claude Skill 실행" />
              <FlowStep emphasis>
                Python 스크립트 (표준 라이브러리)
                <FlowAside>도형·방 번호 파싱 → room_id 속성 매핑 (항상 동일 결과)</FlowAside>
              </FlowStep>
              <FlowArrow label="변환 결과 + 누락 방 리포트" />
              <FlowStep>Claude Skill 검증 안내 → 디자이너 어드민 직접 업로드</FlowStep>
            </Diagram>
          }
          result={[
            "같은 입력에 항상 같은 결과가 나오도록 고정해 도면 깨짐·결과 불일치 오류 제거",
            "디자이너가 개발자 도움 없이 도면 변환과 검수를 끝까지 마무리할 수 있게 개선",
          ]}
          retrospective="AI 자동화가 실패하는 가장 흔한 이유는 '코드로 고정해야 할 결정적인 규칙'까지 프롬프트에 떠넘길 때입니다. 규칙은 스크립트로 묶고 AI는 입출력 해석과 검증에만 쓰자 비로소 비개발 직군이 안심하고 쓸 수 있는 도구가 되었습니다."
        />

        <Decision
          number={2}
          title="주차 자동 로그인 스크립트 — URL과 계정만으로 화면 분석부터 JSON 검증까지 자동화"
          body={
            <>
              <p>
                주차 정산 사이트마다 로그인 화면 구조가 제각각이었고, React·Vue
                기반 사이트는 단순 <code>input.value = ...</code> 대입으로는
                상태가 갱신되지 않거나, 렌더링이 늦어 입력란을 못 찾는 문제가
                자주 발생했습니다.
              </p>
              <p>
                영업 담당자가 개발자 도움 없이 현장에서 바로 쓸 수 있도록,{" "}
                <B>URL과 계정만 입력하면</B> 스킬이 로그인 화면을 분석해 지연
                렌더링 대기(폴링), 네이티브 setter 기반 입력값 자동 주입,
                다단계 로그인 흐름 처리까지 포함한 스크립트를 생성하고, 최종
                산출물의 JSON 구문 검증까지 한 번에 끝내도록 구성했습니다.
              </p>
            </>
          }
          diagram={
            <Diagram
              title="주차 자동 로그인 스크립트 생성 파이프라인"
              caption="비개발 직군이 HTML을 직접 복사할 필요 없이 URL과 계정만 넘기면 검증된 설정 JSON이 생성됩니다."
            >
              <FlowStep>영업 담당자: 주차 사이트 URL + 계정 입력</FlowStep>
              <FlowArrow label="Claude Skill 화면 분석" />
              <FlowStep emphasis>
                로그인 스크립트 자동 생성
                <FlowAside>지연 렌더링 대기 · 네이티브 입력 주입 · 다단계 로그인 대응</FlowAside>
              </FlowStep>
              <FlowArrow label="JSON 파싱 자동 검증" />
              <FlowStep>어드민 적용 → 설치 당일 주차 연동 완료</FlowStep>
            </Diagram>
          }
          result={[
            "새로운 주차 사이트가 추가되거나 기존 사이트 구조가 바뀌어도 개발자 개입 없이 스크립트 생성 가능",
            "영업팀이 설치 현장에서 직접 만들어 적용하면서 개발 대기 없이 설치 당일 주차 연동까지 마무리",
          ]}
          retrospective="자동화 도구를 만드는 것만큼 중요한 건 '누가, 어떤 환경에서 쓰는지'였습니다. 개발자용 프롬프트에서는 HTML을 직접 따서 넣어도 됐지만, 영업팀이 현장에서 쓰려면 입력을 URL과 계정 두 가지로 줄이고 마지막 JSON 검증까지 자동으로 닫아야 실제로 정착했습니다."
        />
      </section>

      <section className="mb-12">
        <SectionLabel>더 읽어보기</SectionLabel>
        <BulletList
          items={[
            <a
              key="svg"
              href="https://blog.kimcaddie.com/start-claude-skill"
              target="_blank"
              rel="noreferrer"
              className={BLOG_LINK_CLASS}
            >
              SVG 도면 변환 자동화 — 김캐디 팀 블로그
            </a>,
          ]}
        />
      </section>
    </div>
  );
}
