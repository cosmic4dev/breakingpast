export default function Home() {
  const openChatUrl =
    process.env.NEXT_PUBLIC_OPENCHAT_URL ?? "https://open.kakao.com/o/gHQWtKHh";

  const submitFormUrl = process.env.NEXT_PUBLIC_SUBMIT_FORM_URL ?? null;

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
        "매일 아주 짧게라도 ‘오늘 만든 것’을 남깁니다. 오픈채팅 체크인·스레드에 올리고, 마감에는 공식 제출처에만 올리면 됩니다.",
      examples: ["오늘 만든 것 3줄 + 링크", "2주 마감: 폼에 링크 1개 + 한 줄"],
    },
    {
      title: "구체적인 피드백",
      description:
        "제출 시 ‘막힌 점’을 적을 수 있고, 커뮤니티·운영에서 답장을 목표로 합니다. 동료 1인 필수 한 줄 코멘트로 부담을 나눕니다.",
      examples: ["24~48시간 내 1회 이상 답장 목표", "리뷰·코드·포트폴리오 피드백"],
    },
    {
      title: "보상과 인정",
      description:
        "점수보다 ‘다음 기회’로 보상합니다. 제출한 분만 2주마다 쇼케이스·페어 매칭 대상이 되고, 라운드가 쌓여 포트폴리오·타임라인이 됩니다.",
      examples: ["2주 쇼케이스·하이라이트(동의 시)", "연속 제출 시 리뷰/피드백 페어 우선", "라운드별 누적 기록"],
    },
  ];

  const scenarios = [
    "오픈채팅에서 합류하고 이번 2주 빌드 목표를 정합니다",
    "매일 ‘오늘 만든 것’을 채팅에 남깁니다 (짧게라도)",
    "2주 마감에 공식 제출처(폼 등)에 링크·한 줄로 제출합니다",
    "쇼케이스·페어·피드백으로 보상 루프를 돌고, 미제출 시 다음 라운드가 제한될 수 있습니다 (soft kick)",
    "제출·피드백 후 다음 2주 빌드로 이어집니다",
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
      title: "2주마다 공식 제출",
      body: "마감일에 정해진 폼(또는 노션) 한 곳에 결과물 링크·한 줄로 제출합니다. 일상 체크인은 오픈채팅, 인정되는 제출은 공식 제출처 기준입니다.",
    },
    {
      title: "미제출 시 soft kick",
      body: "제출이 없는 상태가 반복되면 다음 라운드 참여가 제한됩니다.",
    },
    {
      title: "결과물 없으면 의미 없는 구조",
      body: "출석이나 잡담보다 결과물 제출을 우선합니다.",
    },
  ];

  const buildDefinitionAfterCode =
    "같은 ‘코드 빌드 명령’을 뜻하는 말이 아니라, 2주 안에 링크·데모·PR 등으로 ‘무엇을 만들었는지’를 검증할 수 있는 실행 전반을 가리킵니다.";

  const submitRewardPillars = [
    {
      title: "공식 제출처 한 곳",
      body: "2주 마감일에 폼·노션 등 정해진 곳에만 올리면 제출 완료입니다. 필수는 결과물 링크 1개와 한 줄 요약입니다. 선택 필드로 ‘이번에 막힌 점’을 적으면 피드백이 붙기 쉽습니다.",
    },
    {
      title: "피드백이 제출을 따라옵니다",
      body: "막힌 점을 남기면 커뮤니티·운영진이 24~48시간 안에 한 번 이상 답하는 것을 목표로 합니다. 제출 = 무료 코칭 티켓에 가깝게 쓰일 수 있게요.",
    },
    {
      title: "2주마다 쇼케이스",
      body: "제출하신 분의 결과물은 2주마다 쇼케이스 스레드·모음에 포함됩니다. 동의해 주시면 ‘이번 라운드 빌더’로 소개할 수 있습니다.",
    },
    {
      title: "누적이 자산이 됩니다",
      body: "라운드별 제출이 모이면 나만의 빌드 타임라인·노션·포트폴리오 한 페이지로 정리하기 좋습니다. 이력서에 바로 쓸 링크 묶음이 됩니다.",
    },
    {
      title: "관계형 보상(페어)",
      body: "포인트만 쌓는 구조가 아니라, 연속 제출 시 다음 2주 리뷰 페어·피드백 페어 우선 매칭 등 ‘다음 기회’로 돌아가게 설계합니다.",
    },
    {
      title: "동료 한 줄 의무",
      body: "운영만 보지 않도록, 제출물마다 동료 1인이 한 줄 코멘트를 남기는 것을 원칙으로 합니다. 서로에게 무료 리뷰어가 되는 구조입니다.",
    },
  ];

  const buildFaqs = [
    {
      q: "개발·코딩만 해당하나요?",
      a: "대표 예시는 배포된 서비스, 자동화, 확장 프로그램 등 IT 산출물입니다. 글·기획·디자인·영상도 공개 링크·문서·샘플로 제출해 피드백받을 수 있으면 같은 원칙의 빌드로 볼 수 있습니다. ‘배웠다’만이 아니라 다른 사람이 열어보고 말할 수 있는 결과가 있으면 됩니다.",
    },
    {
      q: "튜토리얼만 따라 한 경우는요?",
      a: "강의·튜토리얼 소비만으로 끝나면 빌드로 보기 어렵습니다. 그 위에 덧붙인 결과물—배포, 포크한 저장소, 수정한 데모 등—이 있어야 합니다.",
    },
  ];

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(91,114,255,0.18),_transparent_32%),linear-gradient(180deg,_#f7f7fb_0%,_#ffffff_100%)] text-slate-950">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-8 lg:px-10 lg:py-10">
        <header className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold tracking-[0.24em] text-indigo-600">
              GUKMODA IT
            </p>
            <p className="mt-2 text-sm text-slate-500">
              결과물 중심 IT 커뮤니티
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
              AI 시대, 빌드로 증명하는 커뮤니티
            </span>
            <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              AI 시대 생존력은
              <br />
              결과물로 증명됩니다
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
              2주 목표를 정하고, 매일 짧게 빌드하고, 마감에 결과물을 제출합니다.
              피드백으로 개선하며 다음 결과물까지 이어갑니다.
            </p>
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
                운영 방식 보기
              </a>
            </div>
            <p className="mt-6 text-sm text-slate-500">
              핵심 원칙: 2주마다 결과물 제출.
            </p>
            <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
              <a
                href="#what-is-build"
                className="font-medium text-indigo-700 underline-offset-4 hover:underline"
              >
                ‘빌드’ 정의
              </a>
              <a
                href="#submit-rewards"
                className="font-medium text-indigo-700 underline-offset-4 hover:underline"
              >
                제출·보상 운영
              </a>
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
                    인증 개선, 핵심 기능 1개 구현, 데모 캡처 업데이트
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="font-medium text-white">이번 주 링크 공유</p>
                  <p className="mt-2">배포 링크 + PR 링크 제출 완료</p>
                </div>
                <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-4 text-emerald-100">
                  <p className="font-medium text-emerald-200">피드백 도착</p>
                  <p className="mt-2">
                    다음 라운드는 리뷰 페어 매칭 안내가 올라옵니다.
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
            운영 방식: 결과물 제출 중심
          </h2>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-700">
            좋은 의지만으로는 결과물이 쌓이지 않습니다. 그래서{" "}
            <span className="font-semibold text-slate-900">
              2주마다 결과 제출
            </span>
            을 기본으로 하고, 미제출 시{" "}
            <span className="font-semibold text-slate-900">soft kick</span>
            으로 운영합니다. 모두가 같은 속도로 빌드를 이어가도록 돕는 장치입니다.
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

      <section
        id="submit-rewards"
        className="mx-auto w-full max-w-6xl px-6 py-16 lg:px-10"
      >
        <div className="max-w-3xl">
          <p className="text-sm font-semibold tracking-[0.2em] text-indigo-600">
            SUBMIT & REWARDS
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            제출은 한 곳으로, 보상은 루프로
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            2주 주기를 유지합니다. 일상 기록은 오픈채팅에서 하고,{" "}
            <span className="font-medium text-slate-800">
              인정·집계되는 제출은 공식 제출처
            </span>
            에만 올립니다. 아래 장치들이 제출이 그냥 끝나지 않게 합니다.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            {submitFormUrl ? (
              <a
                href={submitFormUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                2주 결과물 제출 (공식 폼)
              </a>
            ) : null}
            <a
              href={openChatUrl}
              target="_blank"
              rel="noreferrer"
              className={
                submitFormUrl
                  ? "inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
                  : "inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              }
            >
              {submitFormUrl
                ? "제출·쇼케이스 공지 보기 (오픈채팅)"
                : "오픈채팅에서 제출처·공지 확인"}
            </a>
          </div>
          {!submitFormUrl ? (
            <p className="mt-4 text-sm text-slate-500">
              공식 제출 폼이 정해지면 이 페이지 버튼·오픈채팅 공지에 함께
              연결됩니다. 지금은 채팅 공지를 따라 주세요.
            </p>
          ) : null}
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {submitRewardPillars.map((pillar) => (
            <article
              key={pillar.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h3 className="text-lg font-semibold text-slate-950">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {pillar.body}
              </p>
            </article>
          ))}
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

      <section
        id="what-is-build"
        className="mx-auto w-full max-w-6xl px-6 py-12 lg:px-10"
      >
        <div className="max-w-3xl">
          <p className="text-sm font-semibold tracking-[0.2em] text-indigo-600">
            MEANING
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            여기서 말하는 빌드(Build)란?
          </h2>
        </div>
        <div className="mt-8 rounded-[28px] border border-indigo-200 bg-indigo-50/80 p-6 sm:p-8">
          <p className="text-base leading-8 text-slate-800 sm:text-lg">
            <span className="font-semibold text-slate-950">한 줄 정의.</span>{" "}
            빌드(Build)는{" "}
            <code className="mx-0.5 rounded bg-white/80 px-1.5 py-0.5 text-sm font-medium text-slate-800 ring-1 ring-indigo-200/80">
              npm run build
            </code>{" "}
            {buildDefinitionAfterCode}
          </p>
        </div>
        <div className="mt-8 space-y-3">
          <p className="text-sm font-semibold text-slate-700">자주 묻는 질문</p>
          {buildFaqs.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm open:shadow-md"
            >
              <summary className="cursor-pointer list-none text-base font-semibold text-slate-900 marker:content-none [&::-webkit-details-marker]:hidden">
                <span className="flex items-start justify-between gap-3">
                  <span>{item.q}</span>
                  <span
                    aria-hidden
                    className="shrink-0 text-slate-400 transition group-open:rotate-180"
                  >
                    ▼
                  </span>
                </span>
              </summary>
              <p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-7 text-slate-600">
                {item.a}
              </p>
            </details>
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
            로 운영합니다. 2주마다 제출이 없으면 soft kick이 적용되어, 빌드가
            실제로 남는 흐름을 유지합니다.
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
                코딩은 가능하지만 결과물로 경쟁력을 보여주기 어려운 분들을 위한
                커뮤니티입니다. 목표-실행-공유-피드백 흐름으로 막막함을 실행으로
                바꿉니다.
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
          목표를 정하고, 매일 짧게 빌드하고, 2주마다 제출하세요. 피드백을 반영해
          다음 결과물까지 이어갑니다.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={openChatUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            오픈채팅으로 합류하기
          </a>
          {submitFormUrl ? (
            <a
              href={submitFormUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
            >
              2주 결과물 제출
            </a>
          ) : (
            <a
              href="#submit-rewards"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
            >
              제출·보상 안내
            </a>
          )}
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
