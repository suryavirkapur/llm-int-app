import Link from "next/link";

const scenarios = [
  {
    id: "01",
    title: "Controllable Formality",
    href: "/formality",
    description:
      "Switch between intimate, casual, formal, and professional voices with culturally-aware honorifics.",
    cta: "Tune formality",
  },
  {
    id: "02",
    title: "Guided Code-Mixing",
    href: "/code-mixing",
    description:
      "Blend languages with precision to craft Hinglish, Tanglish, or the remix that matches your audience.",
    cta: "Blend languages",
  },
  {
    id: "03",
    title: "Stylistic Transfer",
    href: "/stylistic-transfer",
    description:
      "Carry tone, imagery, and context across languages while keeping the heart of the original text intact.",
    cta: "Transfer style",
  },
  {
    id: "04",
    title: "Multi-Language Text Translation",
    href: "/translation",
    description:
      "Translate text between a wide range of languages.",
    cta: "Translate text",
  },
  {
    id: "05",
    title: "Abstractive Text Summarization",
    href: "/summarization",
    description:
      "Generate a concise summary of a long input text.",
    cta: "Summarize text",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-blue-100">
      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6 pb-16 pt-20">
        <header className="flex flex-col gap-6 text-center sm:text-left">
          <span className="inline-flex items-center justify-center rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-blue-600">
            Implementations
          </span>
          <div
            className="grid gap-6 sm:grid-cols-[1.1fr_0.9fr]
            sm:items-end"
          >
            {/*<div className="space-y-4">
              <h1 className="text-4xl font-semibold tracking-tight text-slate-900 md:text-5xl">
                Build multilingual experiences with controllable nuance.
              </h1>
              <p className="text-base text-slate-600 md:text-lg">
                Explore how AI can respect linguistic etiquette, balance
                code-mixing, and transpose writing styles across the diverse
                languages of India.
              </p>
            </div>*/}
            {/*<div className="rounded-3xl border border-blue-100 bg-white/75 p-6 text-sm text-slate-600 shadow-lg shadow-blue-100/40 backdrop-blur">
              <p className="font-semibold text-slate-900">How it works</p>
              <p className="mt-2">
                Each scenario streams responses from the OpenAI GPT models via
                the AI SDK. Adjust the controls, submit your brief, and compare
                outputs tailored to your intent.
              </p>
            </div>*/}
          </div>
        </header>

        <main className="grid gap-8 md:grid-cols-3">
          {scenarios.map((scenario) => (
            <Link
              href={scenario.href}
              key={scenario.id}
              className="group relative overflow-hidden rounded-3xl border border-blue-100 bg-white/80 p-8 shadow-xl shadow-blue-100/40 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-blue-200/60"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-blue-100 opacity-0 transition group-hover:opacity-100" />
              <div className="relative flex h-full flex-col gap-6">
                <span className="text-sm font-medium text-blue-500">
                  {scenario.id}
                </span>
                <div className="space-y-3">
                  <h2 className="text-2xl font-semibold text-slate-900">
                    {scenario.title}
                  </h2>
                  <p className="text-sm text-slate-600">
                    {scenario.description}
                  </p>
                </div>
                <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition group-hover:gap-3">
                  {scenario.cta}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    focusable="false"
                    className="transition group-hover:translate-x-1"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </main>

        <footer className="flex flex-col items-center justify-between gap-4 rounded-3xl border border-blue-100 bg-white/80 p-6 text-center text-sm text-slate-600 shadow-inner shadow-blue-100/60 backdrop-blur md:flex-row md:text-left">
          <p>
            &copy; 2025 <a href="https://suryavirkapur.com">SK</a>
          </p>
        </footer>
      </div>
    </div>
  );
}
