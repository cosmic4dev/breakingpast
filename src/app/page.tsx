export default function Home() {
  const openChatUrl =
    process.env.NEXT_PUBLIC_OPENCHAT_URL ?? "https://open.kakao.com/o/gHQWtKHh";

  const loopSteps = [
    "결과물 목표",
    "데일리 실행",
    "링크 공유",
    "구체 피드백",
    "기여/보상",
    "다음 결과물",
  ];

  const features = [
    {
      title: "목표 선언 (빌드)",
      description:
        "‘배웠다’가 아니라 ‘뭘 만들었는지’가 기준입니다. 2주 단위로 빌드 목표를 공개하고, 그 안에서 끝까지 밀어붙입니다.",
      examples: [
        "2주 안에 GPT·API로 서비스 1개 배포",
        "크롬 확장·자동화 도구 1개 완성",
      ],
    },
    {
      title: "실행 기록",
      description:
        "매일 아주 짧게라도 ‘오늘 만든 것’을 남깁니다. 기록이 쌓이면 경쟁력이 되고, 끊기면 티가 납니다.",
      examples: ["오늘 만든 것 3줄 + 링크", "이번 주 배포/PR/노션 링크 제출"],
    },
    {
      title: "구체적인 피드백",
      description:
        "좋아요가 아니라 다음 행동으로 이어지는 피드백을 주고받습니다. 막연한 응원이 아니라 ‘수정 포인트’를 받습니다.",
      examples: ["코드 리뷰", "포트폴리오/레주메 피드백", "모의 면접 피드백"],
    },
    {
      title: "보상과 인정",
      description:
        "열심히 한 만큼 눈에 보이게 남겨야 계속합니다. 실행/완료/피드백 기여가 누적됩니다.",
      examples: ["활동 점수", "연속 실행 뱃지", "리뷰 기여 뱃지"],
    },
  ];

  const scenarios = [
    "오픈채팅에서 합류하고 이번 2주 빌드 목표를 정합니다",
    "매일 ‘오늘 만든 것’ 체크인을 남깁니다 (짧게라도)",
    "2주 마감에 링크·데모로 결과물을 제출합니다",
    "미제출 시 soft kick — 참여 유지는 결과물 제출이 전제입니다",
    "제출·피드백 후 다음 2주 빌드로 이어집니다",
  ];

  const buildExamples = [
    "GPT로 서비스 만들기",
    "크롤링 자동화",
    "작은 SaaS",
    "사이드 프로젝트",
  ];

  const audience = [
    "AI에 밀릴까 불안한 분",
    "코딩은 할 줄 아는데 경쟁력이 애매한 분",
    "GPT는 쓰는데 생산성이 결과로 안 남는 분",
    "만들어본 경험이 부족해 포트폴리오가 약한 분",
    "‘살아남는 능력’을 결과물로 만들고 싶은 분",
  ];

  const enforcementPoints = [
    {
      title: "2주마다 결과물 제출",
      body: "마감일에 링크·데모·PR 등으로 ‘이번 2주에 만든 것’을 제출합니다.",
    },
    {
      title: "미제출 시 soft kick",
      body: "제출 없이만 계속하면 참여가 의미가 없습니다. 미제출 시 커뮤니티에서 제외(부드러운 탈락)될 수 있습니다.",
    },
    {
      title: "결과물 없으면 의미 없는 구조",
      body: "출석·잡담만으로는 유지하지 않습니다. 구조는 빌드와 제출이 있을 때만 작동합니다.",
    },
  ];

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(91,114,255,0.18),_transparent_32%),linear-gradient(180deg,_#f7f7fb_0%,_#ffffff_100%)] text-slate-950">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 py-8 lg:px-10 lg:py-10">
        <header className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold tracking-[0.24em] text-indigo-600">
              GUKMODA IT
            </p>
            <p className="mt-2 text-sm text-slate-500">
              공부가 아니라 빌드(Build) 중심 커뮤니티
            </p>
          </div>
          <a
            href="https://gukmodait.com/"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
          >
            기존 커뮤니티 보기
          </a>
        </header>

        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1 text-sm font-medium text-indigo-700">
              빌드(Build)로 증명하는 IT 커뮤니티
            </span>
            <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              불안은 남겨두고,
              <br />
              빌드로 증명하세요.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
              이 커뮤니티는 “공부”가 아니라{" "}
              <span className="font-semibold text-slate-800">빌드(Build)</span>가
              중심입니다. 튜토리얼을 더 보는 대신, 링크로 남는 결과물을
              쌓습니다. 2주마다 목표를 선언하고, 매일 짧게 기록하고, 제출·피드백으로
              완성도를 끌어올립니다.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {buildExamples.map((label) => (
                <span
                  key={label}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 shadow-sm"
                >
                  {label}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={openChatUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                오픈채팅으로 합류하기
              </a>
              <a
                href="#enforcement"
                className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
              >
                강제 구조 보기
              </a>
              <a
                href="#loop"
                className="text-center text-sm font-medium text-indigo-700 underline-offset-4 hover:underline sm:text-left"
              >
                성장 루프 보기 →
              </a>
            </div>
            <p className="mt-6 text-sm text-slate-500">
              결과물 없으면 의미 없는 구조. 2주마다 제출하지 않으면 soft kick.
            </p>
          </div>

          <div className="rounded-[32px] border border-white/70 bg-white/80 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.12)] backdrop-blur">
            <div className="rounded-3xl bg-slate-950 p-6 text-white">
              <p className="text-sm font-medium text-indigo-300">
                2주 결과물 목표
              </p>
              <h2 className="mt-3 text-2xl font-semibold leading-9">
                AI 활용 프로젝트 1개 배포
              </h2>
              <div className="mt-6 space-y-3 text-sm text-slate-300">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="font-medium text-white">오늘 만든 것 3줄</p>
                  <p className="mt-2">
                    로그인 플로우 정리, 핵심 기능 1개 구현, 데모 영상 30초 업로드
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="font-medium text-white">이번 주 링크 공유</p>
                  <p className="mt-2">배포 링크 + PR 링크 제출 완료</p>
                </div>
                <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-4 text-emerald-100">
                  <p className="font-medium text-emerald-200">피드백 도착</p>
                  <p className="mt-2">
                    첫 화면에서 가치가 더 빨리 보이게, 데모/전후 비교를
                    추가해보세요.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200/80 bg-white/70">
        <div className="mx-auto grid w-full max-w-6xl gap-6 px-6 py-8 text-sm text-slate-600 sm:grid-cols-3 lg:px-10">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="font-semibold text-slate-900">
              코딩은 하는데, “결과물”이 없을 때
            </p>
            <p className="mt-2 leading-7">
              학습과 튜토리얼만 쌓이면 경쟁력으로 증명하기 어렵습니다.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="font-semibold text-slate-900">
              GPT는 쓰는데, 생산성이 안 남을 때
            </p>
            <p className="mt-2 leading-7">
              프롬프트는 늘어도, 링크로 보여줄 결과가 없으면 불안이 커집니다.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="font-semibold text-slate-900">
              경쟁력이 애매해서 흔들릴 때
            </p>
            <p className="mt-2 leading-7">
              “이걸로 충분한가?”가 반복되면 실행이 끊기고, 속도가 떨어집니다.
            </p>
          </div>
        </div>
      </section>

      <section
        id="enforcement"
        className="mx-auto w-full max-w-6xl px-6 py-4 lg:px-10"
      >
        <div className="overflow-hidden rounded-[32px] border border-amber-200 bg-gradient-to-br from-amber-50 to-white p-8 shadow-sm sm:p-10">
          <p className="text-sm font-semibold tracking-[0.2em] text-amber-800">
            ENFORCEMENT
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            강제 구조 — 결과물 없으면 의미 없습니다
          </h2>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-700">
            좋은 의도만으론 빌드가 안 남습니다. 그래서{" "}
            <span className="font-semibold text-slate-900">
              2주마다 결과 제출
            </span>
            을 기본으로 하고, 미제출 시{" "}
            <span className="font-semibold text-slate-900">soft kick</span>
            으로 운영합니다. 부담을 줄이려는 게 아니라, 모두에게 공정한 속도를
            맞추기 위함입니다.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {enforcementPoints.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-amber-100 bg-white/80 p-5 shadow-sm"
              >
                <p className="font-semibold text-slate-900">{item.title}</p>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="loop" className="mx-auto w-full max-w-6xl px-6 py-20 lg:px-10">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold tracking-[0.2em] text-indigo-600">
            GROWTH LOOP
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            빌드가 이어지는 루프입니다
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            튜토리얼 소비가 아니라, 2주 단위 목표 → 매일 짧은 빌드 기록 → 마감
            제출 → 피드백 → 다음 2주 빌드로 이어지는 루프를 설계합니다.{" "}
            <span className="font-medium text-slate-800">
              제출이 없으면 루프가 끊깁니다.
            </span>
          </p>
        </div>

        <div className="mt-10 grid gap-4 rounded-[32px] bg-slate-950 p-6 text-white sm:grid-cols-2 lg:grid-cols-6">
          {loopSteps.map((step, index) => (
            <div
              key={step}
              className="rounded-3xl border border-white/10 bg-white/5 p-5"
            >
              <p className="text-sm text-indigo-300">0{index + 1}</p>
              <p className="mt-8 text-lg font-semibold">{step}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-4 lg:px-10">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold tracking-[0.2em] text-indigo-600">
            CORE SYSTEM
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            빌드를 계속하게 만드는 4가지 장치
          </h2>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-[28px] border border-slate-200 bg-white p-7 shadow-sm"
            >
              <h3 className="text-2xl font-semibold text-slate-950">
                {feature.title}
              </h3>
              <p className="mt-4 text-base leading-8 text-slate-600">
                {feature.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {feature.examples.map((example) => (
                  <span
                    key={example}
                    className="rounded-full bg-slate-100 px-3 py-2 text-sm text-slate-700"
                  >
                    {example}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-6 px-6 py-20 lg:grid-cols-[1fr_1fr] lg:px-10">
        <div className="rounded-[32px] border border-slate-200 bg-white p-8">
          <p className="text-sm font-semibold tracking-[0.2em] text-indigo-600">
            DIFFERENCE
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950">
            공부보다 빌드,
            <br />
            의욕보다 제출
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            많은 모임은 ‘열심히 한다’에서 끝납니다. 국모다IT는{" "}
            <span className="font-medium text-slate-800">
              결과물 없으면 의미 없는 구조
            </span>
            로 운영합니다. 2주마다 제출이 없으면 soft kick — 모두에게 빌드가
            남도록 장치를 걸어둡니다.
          </p>
          <div className="mt-8 rounded-3xl bg-indigo-50 p-5 text-indigo-900">
            <p className="text-sm font-semibold">핵심 차별화 포인트</p>
            <p className="mt-2 text-lg leading-8">
              공부가 아니라 빌드(Build). 제출과 피드백이 없으면 유지하지 않습니다.
            </p>
          </div>
        </div>

        <div className="rounded-[32px] bg-slate-950 p-8 text-white">
          <p className="text-sm font-semibold tracking-[0.2em] text-indigo-300">
            USER FLOW
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight">
            들어오면 이렇게 성장하게 됩니다
          </h2>
          <div className="mt-8 space-y-4">
            {scenarios.map((scenario, index) => (
              <div
                key={scenario}
                className="flex gap-4 rounded-3xl border border-white/10 bg-white/5 p-4"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-sm font-semibold text-slate-950">
                  {index + 1}
                </div>
                <p className="pt-1 text-slate-200">{scenario}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-4 lg:px-10">
        <div className="rounded-[36px] bg-[linear-gradient(135deg,_#111827_0%,_#312e81_100%)] px-8 py-12 text-white sm:px-12">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-sm font-semibold tracking-[0.2em] text-indigo-200">
                FOR WHO
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                AI에 밀릴까 불안한 사람에게 맞습니다
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">
                코딩은 할 줄 아는데, “경쟁력”을 결과물로 증명하기 어려운 순간이
                옵니다. 국모다IT는 그 불안을 ‘목표-실행-공유-피드백-완료’ 흐름으로
                바꿔주는 커뮤니티입니다.
              </p>
            </div>
            <div className="grid gap-3">
              {audience.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/10 px-4 py-4 text-slate-100"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-5xl px-6 py-20 text-center lg:px-10">
        <p className="text-sm font-semibold tracking-[0.2em] text-indigo-600">
          FINAL CTA
        </p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
          지금, 첫 결과물을 시작하세요
        </h2>
        <p className="mt-6 text-lg leading-8 text-slate-600">
          빌드 목표를 정하고, 매일 짧게 기록하고, 2주마다 제출하고, 피드백으로
          다음 빌드로 넘기세요. 결과물이 없으면 여기서 멈춥니다.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={openChatUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            오픈채팅으로 합류하기
          </a>
          <a
            href="https://gukmodait.com/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
          >
            기존 커뮤니티 보기
          </a>
        </div>
      </section>
    </main>
  );
}
