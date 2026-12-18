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
  title: "AI Coach — Portfolio",
  description:
    "무인 스크린골프 매장에서 고객이 실시간으로 스윙을 분석·코칭받는 Electron 데스크톱 앱. 프로토타입을 이어받아 프론트엔드를 혼자 맡고 상용화 현장 테스트까지 간 기록. 의사결정, 트레이드오프, 회고.",
  path: "/portfolio/ai-coach",
});

export default function AICoachPortfolioPage() {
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
          AI Coach
        </h1>
        <p className="text-base leading-relaxed text-gray-500 mt-4 mb-5">
          무인 스크린골프 매장에서 고객이 실시간으로 스윙을 분석·코칭받는
          Electron 앱입니다. 입사 직후 프로토타입을 이어받아 프론트엔드를 혼자
          맡았고, 상용화를 위한 시뮬레이터 업체 데모와 매장 설치 테스트에 직접
          나가 시뮬레이터 6종·현장 8곳에서 설치와 장애 진단을 했습니다.
        </p>
        <div className="flex flex-wrap gap-1.5">
          {[
            "React",
            "TypeScript",
            "Electron",
            "Recoil",
            "WebSocket",
            "ECharts",
            "AWS S3",
            "i18next",
          ].map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      </section>

      <MetricGrid
        items={[
          { label: "현장 테스트", value: "6개 기종", sub: "직영 무인 매장·협력사 방문" },
          { label: "중복 인식 해결", value: "1초 대기열", sub: "다중 카메라 최신 1건 전송" },
          { label: "배포 자동화", value: "S3 + Silent", sub: "MAC 원격 설정·무인 업데이트" },
          { label: "특허 등록", value: "공동 발명자", sub: "제10-2952712호 (2026.04)" },
        ]}
      />

      <section className="mb-12">
        <SectionLabel>핵심 성과</SectionLabel>
        <BulletList
          items={[
            "시뮬레이터 6종·현장 8곳(시뮬레이터 업체 3곳, 매장 5곳)에서 설치 테스트와 장애 진단",
            "로그로 앱 실행·경로 문제와 영상 인식 문제를 나누고, 한 파일명만 받던 영상 인식을 같은 시간대 영상을 한 스윙으로 묶는 방식으로 재작성",
            "매장 PC에서 손으로 고치던 설정을 어드민 관리로 옮기자고 제안, 설정을 서버에서 받는 클라이언트와 자동 업데이트 구현 (DB·API는 백엔드 동료)",
            "경로를 매장에서 직접 설정하겠다는 업체 요청은 여러 매장 자동화와 설정 오류 위험을 근거로 거절하고 서버 관리 유지",
            "특허 공동 발명자 등재: AI 골프 레슨 방법 및 컴퓨팅 장치 (등록번호 10-2952712, 2026.04.10 등록)",
          ]}
        />
      </section>

      <section className="mb-12">
        <SectionLabel>실제 화면</SectionLabel>
        <video
          src="/videos/ai-coach.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          controls
          aria-label="언어를 고르고 클럽을 선택해 세 번 스윙한 뒤, 분석 결과와 차트를 보고 설문 후 첫 화면으로 돌아오는 화면 녹화"
          className="w-full h-auto border border-gray-200"
        />
        <p className="mt-3 text-xs leading-relaxed text-gray-500">
          실제 앱 화면에 예시 데이터를 넣어 재현했습니다. 스윙 영상은 실제 사람
          대신 그린 인형이고, 점수·비거리·피드백은 지어낸 값입니다.
        </p>
      </section>

      <section className="mb-12">
        <SectionLabel>풀어야 했던 문제</SectionLabel>
        <BulletList
          items={[
            "현장에서는 증상이 두 층으로 나왔습니다. 앱이 안 켜지거나 시작 버튼을 눌러도 다음 화면으로 넘어가지 않는 경로 문제를 고치면, 그다음엔 영상 인식이 안 됐습니다. 시뮬레이터마다 영상 개수, 파일명, 영상이 생기는 하위 폴더가 달랐습니다.",
            "매장마다 설치 파일을 따로 빌드하고 매장 PC의 설정 JSON을 손으로 고쳤습니다. 업데이트는 새 설치 파일 링크를 보내 재설치하게 해서 매장마다 구버전이 남았습니다.",
            "일본 1호점 준비로 다국어가 필요했고, UI만 번역하면 AI 답변과 음성은 한국어로 나왔습니다.",
          ]}
        />
      </section>

      <section className="mb-12">
        <SectionLabel>내 역할과 협업</SectionLabel>
        <BulletList
          items={[
            "직접 한 일: Electron 앱 프론트엔드 전체(화면, IPC 구조, 빌드·배포 파이프라인, 자동 업데이트, 다국어, 로그), 시뮬레이터 업체 데모와 매장 설치 테스트(시뮬레이터 6종·현장 8곳)",
            "함께한 일: MAC 주소로 매장 설정을 내려주는 DB 필드와 API는 제 제안을 받아 백엔드 동료가 만들었고, 언어별 AI 응답·TTS는 백엔드와 협의해 받았습니다. 스윙 분석 AI와 서버는 백엔드·AI 담당자가 맡았습니다. 파일명에 .mp4가 두 번 들어간 문제와 AI 음성 뒤 게임 소리가 끊기는 문제는 동료가 원인을 찾았습니다.",
          ]}
        />
      </section>

      <section className="mb-12">
        <SectionLabel>현장에서 풀지 못한 것</SectionLabel>
        <BulletList
          items={[
            "한 시뮬레이터는 스윙 영상이 파일로 남지 않고 메모리에만 있어 연동을 포기했습니다. 전용 빌드는 제가 만들었고, 원격 접속은 동료가 맡았습니다.",
            "한 매장은 샷 데이터가 로그 파일에 이어 붙는 형식이라는 것까지 찾았지만, 해결하지 못하고 철수했습니다.",
            "Windows 7을 쓰는 시뮬레이터 PC에서는 Electron 앱이 돌지 않았습니다.",
          ]}
        />
      </section>

      <section className="mb-12">
        <SectionLabel>핵심 의사결정</SectionLabel>

        <Decision
          number={1}
          title="6개 시뮬레이터 기종 현장 테스트 — 스윙 중복 인식 1초 대기열과 확장자 기준 감지"
          body={
            <>
              <p>
                사무실 개발 환경에서는 정상 동작하던 스윙 감지가 실제 무인
                매장과 시뮬레이터 협력사 <B>6개 기종</B>에서는 다르게
                움직였습니다. 카메라 수만큼 폴더나 영상이 동시에 생성되는
                기종에서는 기존 파일 감지 방식이 한 번의 스윙을 여러 번 스윙한
                것으로 중복 인식해 서버에 중복 요청을 보냈습니다.
              </p>
              <p>
                감지된 영상을 즉시 보내지 않고{" "}
                <B>대기열에 모아 마지막 생성 후 1초간 추가 인식이 없으면 최신
                1건만 전송</B>하도록 현장에서 바로 수정했습니다. 또한
                시뮬레이터마다 저장되는 스윙 영상 파일명이 달라 기종별 파일명
                리스트를 코드에 직접 추가하고 재배포하던 구조를{" "}
                <B>영상 파일 확장자 기준 감지</B>로 바꿔 새 기종이 추가되어도
                코드 수정 없이 바로 인식되도록 개선했습니다.
              </p>
            </>
          }
          diagram={
            <Diagram
              title="다중 카메라 스윙 영상 중복 방지 흐름"
              caption="파일명 화이트리스트 대신 확장자 기준으로 감지하고, 1초 대기열로 다중 카메라 중복 이벤트를 1건으로 묶습니다."
            >
              <FlowStep>시뮬레이터 스윙 발생 → 다중 카메라 영상 N개 생성</FlowStep>
              <FlowArrow label="확장자 기준 필터링 (기종별 파일명 리스트 제거)" />
              <FlowStep emphasis>대기열 수집 → 마지막 생성 후 1초간 추가 인식 대기</FlowStep>
              <FlowArrow label="추가 입력 없음" />
              <FlowStep>최신 영상 1건만 AI 스윙 분석 서버로 전송</FlowStep>
            </Diagram>
          }
          result={[
            "다중 카메라 시뮬레이터 기종의 스윙 중복 인식 버그를 현장에서 즉시 해결",
            "기종별 파일명 리스트 하드코딩을 제거해 신규 시뮬레이터 테스트 시 코드 수정·재배포 없이 대응",
          ]}
          retrospective="하드웨어와 연동되는 데스크톱 앱은 사무실 목업만으로는 예외를 다 잡을 수 없었습니다. 현장에서 직접 로그를 보며 1초 대기열과 확장자 감지로 단순화한 뒤로 기종별 예외 코드가 크게 줄었습니다."
        />

        <Decision
          number={2}
          title="매장 PC 설정을 어드민으로 옮기고 자동 업데이트 붙이기"
          body={
            <>
              <p>
                처음에는 매장마다 설치 파일을 따로 빌드하고, 매장 PC에서 설정
                JSON을 손으로 고쳤습니다. 업데이트는 새 설치 파일 링크를 보내
                재설치하게 해서 매장마다 구버전이 남았습니다. 해외 매장은 업데이트
                적용이 까다로웠고, 국내 매장은 그때마다 찾아가야 했습니다.
              </p>
              <p>
                그래서 <B>초기 설정을 매장 PC가 아니라 어드민에서 관리하자</B>고
                제안했습니다. 백엔드 동료가 DB 필드와 조회 API를 만들고, 저는
                앱이 MAC 주소로 설정을 받아 오게 바꾸고 빌드 시 S3 업로드와 실행
                시 버전 비교 자동 업데이트를 만들었습니다. 설치는 설치 파일 링크
                전달 → MAC 주소 확인 → 어드민에 경로 입력, 세 단계로 줄었습니다.
              </p>
              <p>
                이후 한 시뮬레이터 업체가 경로를 매장에서 직접 설정하겠다고
                했습니다. 여러 매장을 자동화하려면 설정이 서버에 있어야 하고,
                매장마다 손으로 넣는 설정은 오류 위험이 있어 서버 관리를
                유지했습니다.
              </p>
              <p>
                초기 인프라 구축 비용이 들고 Silent 설치로 디버깅 가시성이
                떨어지는 트레이드오프는, 일별 로그 로테이션과 IPC 로그 통합으로
                메웠습니다.
              </p>
            </>
          }
          diagram={
            <Diagram
              title="매장 설치·업데이트 흐름"
              caption="설치 때 어드민에 MAC 주소와 경로를 넣으면, 이후 업데이트와 환경설정은 앱이 서버에서 받아 옵니다."
            >
              <FlowStep>
                설치: <B>MAC 주소 확인 → 어드민에 경로 입력</B>
              </FlowStep>
              <FlowArrow />
              <FlowStep>
                개발: 빌드 → S3 자동 업로드 (<code>--publish always</code>)
              </FlowStep>
              <FlowArrow />
              <FlowStep>
                매장 PC: electron-updater <B>Silent 다운로드</B>
              </FlowStep>
              <FlowArrow />
              <FlowStep>
                매장 PC: <B>MAC API 호출</B>
              </FlowStep>
              <FlowArrow label="MAC Address로 매장·룸 자동 매칭" />
              <FlowStep>
                서버: 매장·룸 정보와 영상·샷 데이터 경로 반환
              </FlowStep>
              <FlowArrow />
              <FlowStep emphasis>
                서버에서 받은 경로로 환경설정, 업데이트는 재부팅 때 반영
              </FlowStep>
              <FlowAside>
                부수: 일별 로그 로테이션 + 렌더러 로그 IPC 통합으로 원격 디버깅
                인프라 보강
              </FlowAside>
            </Diagram>
          }
          result={[
            "매장별 빌드와 매장 PC JSON 수정 없이 어드민 입력으로 설정 (DB·API는 백엔드 동료)",
            "설치를 링크 전달 → MAC 주소 확인 → 어드민 경로 입력 세 단계로 축소",
            "업데이트는 빌드 시 S3 업로드, 실행 시 버전 비교로 재부팅 때 반영 (해외 매장 포함)",
            "이후 다른 매장 설치 안내를 백엔드 동료가 같은 절차로 작성",
          ]}
          retrospective={
            <>
              로컬 JSON으로 운영하는 동안 매장마다 빌드와 재설치가 반복됐고,
              구버전이 남은 매장도 생겼습니다. 처음부터 설정을 서버에 두었다면
              그 반복을 줄였을 것 같습니다.
            </>
          }
        />

        <Decision
          number={3}
          title="STOMP 무응답 장애 — sessionStorage 캐싱과 서버 세션 ID 폐기 구조 충돌 식별"
          body={
            <>
              <p>
                STOMP 재연결은 성공하는데 메시지 응답만 끊기는, 무응답 장애가
                자주 났습니다.
              </p>
              <p>
                재연결 자체는 멀쩡해서 네트워크 문제로는 보이지 않았는데, 로그를
                따라가 보니 클라이언트는 <code>sessionStorage</code>에 캐싱한{" "}
                <B>최초 세션 ID로 구독 경로를 고정</B>하는 반면, 서버는 매
                연결마다 <code>user-name</code> 헤더로 새 세션 ID를 발급하고{" "}
                <B>이전 ID를 바로 폐기</B>하는 구조였습니다. 클라이언트가 이미
                버려진 ID로 구독하고 있었으니 메시지가 도달할 수 없었던 겁니다.
              </p>
              <p>
                클라이언트 캐싱 분기를 걷어내고 서버가 발급한 ID만 쓰도록 바꿔
                재발을 구조적으로 막았습니다.
              </p>
            </>
          }
          result={[
            "STOMP 재연결 후 메시지 무응답 장애의 원인을 찾고 sessionStorage 캐싱 분기 제거",
            "서버 발급 세션 ID만 사용하는 구조로 전환해 재발 차단",
            "재연결 성공 / 메시지 무응답 분리 진단으로 원인 범위 좁혀 해결",
          ]}
          retrospective={
            <>
              STOMP 재연결 성공과 메시지 수신은 별개입니다. 재연결이 됐으니
              구독 경로도 당연히 살아 있겠거니 가정한 게 함정이었습니다. 서버가
              세션 ID를 어떻게 만들고 폐기하는지 먼저 확인했다면 원인을 훨씬 빨리
              좁힐 수 있었을 것 같습니다.
            </>
          }
        />

        <Decision
          number={4}
          title="다국어 동기화 — 정적 텍스트 치환을 넘어"
          body={
            <>
              <p>
                일본 진출 1호점을 준비하면서 다국어 지원이 필요해졌습니다.
                그런데 i18next로 정적 텍스트만 번역하면 UI는 일본어인데 AI는
                한국어로 답해 일관성이 깨지고, 이건 글로벌 매장 운영의 의미와도
                맞지 않았습니다.
              </p>
              <p>
                그래서 <code>languageTypeCd</code>를 모든 서버 요청에 함께 실어{" "}
                <B>AI 응답과 Clova TTS까지 한 번에 동기화</B>하는 구조를
                택했습니다.
              </p>
              <p>
                다만 코칭 도중 언어를 바꾸면 이전 언어 음성이 TTS 큐에 남는
                문제가 있었는데(실사용 흐름에서 발견했습니다), 변경 직전에{" "}
                <code>stopCurrentTTS</code>·<code>resetTTSSession</code>을
                강제로 호출하고 언어를 바꿀 수 있는 시점을 메인 진입 모달로
                제한하는 UX 정책으로 해결했습니다.
              </p>
            </>
          }
          result={[
            "글로벌 1호점(일본) 배포 완료",
            "한국어 / 일본어 / 영어 다국어 구조 설계",
            "언어 전환 시나리오 반복 테스트로 TTS 큐 잔존 버그 발견·해결",
          ]}
          retrospective={
            <>
              언어 전환 시점을 메인 진입 모달로만 묶어 둔 건 사실 임시
              정책이었습니다. TTS 큐를 routing 시점에 자동으로 reset하는
              구조였다면 더 깨끗했을 것 같습니다.
            </>
          }
        />

        <Decision
          number={5}
          title="IPC를 contextBridge 최소 권한 API로 재구성"
          body={
            <>
              <p>
                렌더러 6개 파일이 <code>ipcRenderer</code>를 직접 부르고, 타입
                선언과 초기화 블록이 여러 파일에 복붙돼 있었습니다. 렌더러가 쓸
                수 있는 API도 필요한 것으로 좁혀야 했습니다.
              </p>
              <p>
                CSP 헤더만 강화하는 방법은 렌더러 권한 범위를 바꾸지 못하고, SPA
                패키지 번들링은 자동 업데이트 흐름과 충돌해서, 대신{" "}
                <B>contextBridge 화이트리스트 + 타입 통합</B>으로 전면
                재설계했습니다. 여러 파일에 복붙돼 있던 타입 선언·초기화 블록을{" "}
                <code>electron.d.ts</code> 한 곳으로 합치고, 렌더러 6개 파일에
                흩어져 있던 <code>ipcRenderer</code> 직접 호출을 단일 브릿지로
                정리했습니다.
              </p>
              <p>
                IPC 직렬화 비용은 마이크로초 단위라 사용자는 차이를 느끼지
                못합니다.
              </p>
            </>
          }
          result={[
            <>
              중복 setup 코드 <B>73줄 → 22줄 (70%↓)</B>
            </>,
            <>
              렌더러의 IPC 접근 설정 <B>6곳 → 1곳(preload)</B>
            </>,
            <>
              화이트리스트 API로 렌더러가 쓰는 IPC를 필요한 범위로 제한
            </>,
          ]}
          retrospective={
            <>
              contextBridge 화이트리스트는 권한도 줄이면서 IPC setup 중복까지
              같이 없애 줬습니다. 보안과 DX가 같은 방향을 가리키는 순간이 있다는
              걸 알았습니다.
            </>
          }
        />

        <Decision
          number={6}
          title="ECharts 모듈화 — main bundle 사이즈 사전 통제"
          body={
            <>
              <p>
                차트가 lesson note 한 화면에서만 쓰여도, main bundle에 묶이는
                순간 모든 페이지의 다운로드 비용에 영향을 줍니다. ECharts 전체
                진입점(
                <code>import * as echarts</code>)을 그대로 쓰면 쓰지도 않는 차트
                모듈까지 풀번들로 딸려 오기 때문입니다.
              </p>
              <p>
                차트 컴포넌트마다 echarts를 직접 import하는 흩어진 구조도
                검토했지만, 차트를 추가할 때 등록을 빠뜨리거나 동기화하는 비용이
                컸습니다. 그래서{" "}
                <B>
                  ECharts import 위치를 한 파일(chartCore.ts)로 모으고 쓰는
                  모듈만 명시적으로 등록
                </B>
                한 뒤, <code>BaseChart</code> 추상화를 둬서 각 차트 컴포넌트가
                echarts API를 직접 다루지 않게 분리했습니다.
              </p>
              <p>
                새 차트를 추가할 때 chartCore에 등록을 빠뜨릴 위험은 남지만, 한
                파일만 보면 잡히도록 좁혀 뒀습니다.
              </p>
            </>
          }
          diagram={
            <Diagram
              title="ECharts 의존성 단일 진입점 구조"
              caption="chartCore.ts 한 파일에서만 echarts/core + 사용 모듈을 등록. 소비 차트 컴포넌트는 BaseChart를 통해 등록된 echarts 인스턴스를 주입받음."
            >
              <FlowStep>
                <B>chartCore.ts</B>
                <FlowAside>
                  echarts/core + LineChart / BarChart / RadarChart /
                  GraphicComponent / ... 명시 등록 (
                  <code>echarts.use([...])</code>)
                </FlowAside>
              </FlowStep>
              <FlowArrow label="export default echarts" />
              <FlowStep>
                <B>BaseChart.tsx</B>
                <FlowAside>
                  echarts-for-react/lib/core + chartCore에서 echarts 인스턴스
                  주입받음
                </FlowAside>
              </FlowStep>
              <FlowArrow />
              <FlowStep emphasis>
                AgeAverageChart · ProComparisonChart · DistanceTrendChart
                <FlowAside>
                  echarts API 직접 모름 — BaseChart 통해서만 사용
                </FlowAside>
              </FlowStep>
            </Diagram>
          }
          result={[
            "lesson note 한 화면의 차트가 모든 페이지 main bundle 비용에 더해지지 않게 처음부터 쓰는 차트만 등록했습니다",
            "신규 차트 추가 시 chartCore.ts 한 파일 등록만으로 모든 사용처 자동 적용",
          ]}
          retrospective={
            <>
              사용처가 한 곳뿐인 라이브러리라도 main bundle에 묶이면 결국 전
              페이지가 그 비용을 나눠 집니다. 도입하는 시점에 진입점을 잡아 두지
              않으면 나중에 마이그레이션 비용이 쌓이는 영역이라는 걸 배웠습니다.
            </>
          }
        />
      </section>
    </div>
  );
}
