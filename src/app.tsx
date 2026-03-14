import Link from "next/link";
import type { HomePageData, LearningPageData } from "./data";

const pageClass = "animate-[page-fade-in_180ms_ease-out_forwards]";
const headingClass = "[font-family:var(--font-heading),sans-serif] tracking-[-0.02em]";
const brandClass =
  `${headingClass} text-[1.35rem] font-extrabold uppercase tracking-[0.1em] text-slate-900 max-[768px]:text-[1rem]`;
const panelClass = "rounded-[14px] border border-[#d9dee7] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.06)]";
const primaryButtonClass =
  `${headingClass} inline-flex items-center justify-center rounded-[10px] border border-[#1d4ed8] ` +
  "bg-[#1d4ed8] px-6 py-[0.95rem] text-[0.95rem] font-semibold text-white " +
  "shadow-[0_6px_18px_rgba(29,78,216,0.16)] transition-colors duration-150 hover:border-[#1e40af] hover:bg-[#1e40af]";
const secondaryButtonClass =
  `${headingClass} inline-flex items-center justify-center rounded-[10px] border border-[#d9dee7] ` +
  "bg-white px-[1.35rem] py-[0.85rem] text-[0.95rem] font-semibold text-slate-900 " +
  "transition-colors duration-150 hover:border-[#c8d0dc] hover:bg-[#f1f5f9]";
const disabledClass = "pointer-events-none cursor-not-allowed opacity-[0.45]";
const smallInputClass =
  "min-w-[150px] flex-1 rounded-[10px] border border-[#d9dee7] bg-white px-[0.9rem] py-[0.65rem] " +
  "text-[0.95rem] text-slate-900 outline-none transition-[border-color,box-shadow,background-color] duration-150 " +
  "placeholder:text-slate-500 focus:border-[#1d4ed8] focus:shadow-[0_0_0_4px_rgba(29,78,216,0.18)]";

export function HomePage({ data }: { data: HomePageData }) {
  return (
    <div className={pageClass}>
      <header className="mx-auto flex w-full max-w-[1360px] items-center justify-between px-8 py-6 max-[768px]:gap-4 max-[768px]:px-4 max-[768px]:py-5">
        <Link href="/" className={brandClass}>
          ROAD READY
        </Link>
      </header>
      <main className="mx-auto flex min-h-[calc(100vh-96px)] w-full max-w-[860px] flex-1 flex-col items-center justify-center px-6 pb-16 pt-12 text-center max-[768px]:px-4 max-[768px]:pb-12 max-[768px]:pt-8">
        <div className="mb-6 inline-flex items-center gap-2 rounded-[10px] border border-[#d9dee7] bg-white px-3.5 py-2 text-[0.85rem] font-semibold text-slate-600">
          <span className="h-2 w-2 rounded-full bg-[#1d4ed8]" />
          Premium Mock Exam Environment
        </div>
        <h1 className={`${headingClass} mb-4 text-[clamp(3rem,8vw,5.5rem)] font-bold leading-[1.02] text-slate-900`}>
          Master the Road
        </h1>
        <p className="mb-10 max-w-[620px] text-[1.1rem] text-slate-600">
          Elevate your preparation with an immersive visual learning experience designed for speed and
          clarity.
        </p>

        <div className={`${panelClass} flex w-full max-w-[540px] flex-col gap-5 p-8 max-[768px]:p-5`}>
          <p className="text-[0.9rem] font-semibold text-slate-500">
            {data.totalQuestions} Questions. 1 Straight Route.
          </p>
          <div className="flex justify-center">
            <Link href={`/learning/${data.firstQuestionNumber}`} className={`${primaryButtonClass} min-w-[200px]`}>
              Start Learning
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

export function LearningPage({ data }: { data: LearningPageData }) {
  const {
    question,
    imagePath,
    position,
    totalQuestions,
    previousQuestionNumber,
    nextQuestionNumber,
    correctAnswerTexts
  } = data;
  const progressPercent = ((position / totalQuestions) * 100).toFixed(1);

  return (
    <div className={`${pageClass} flex min-h-screen flex-col`}>
      <header className="sticky top-0 z-10 flex w-full items-center justify-between border-b border-[#d9dee7] bg-[rgba(245,246,248,0.96)] px-8 py-4 shadow-[0_1px_0_rgba(15,23,42,0.04)] backdrop-blur-sm max-[768px]:static max-[768px]:items-start max-[768px]:gap-3 max-[768px]:px-4 max-[768px]:py-3">
        <Link href="/" className={brandClass}>
          ROAD READY
        </Link>
        <div className="flex flex-1 items-center justify-end gap-4 max-[768px]:min-w-0 max-[768px]:flex-col max-[768px]:items-stretch max-[768px]:gap-2">
          <div className="flex w-[320px] flex-col gap-2 max-[768px]:w-full max-[768px]:min-w-0">
            <div className="flex items-center justify-between">
              <span className="text-[0.8rem] font-semibold text-slate-600">
                Question {position} of {totalQuestions}
              </span>
              <span className="text-[0.8rem] font-semibold text-slate-900">{progressPercent}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-[#1d4ed8] transition-[width] duration-[180ms]"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
          <form action="/learning" method="get" className="flex max-[768px]:w-full">
            <input name="question" type="number" placeholder="Jump to..." className={smallInputClass} />
          </form>
        </div>
      </header>

      <main className="mx-auto grid h-[calc(100vh-77px)] w-full max-w-[1680px] grid-cols-2 gap-6 px-6 pb-8 pt-6 max-[1200px]:h-auto max-[1200px]:grid-cols-1 max-[768px]:gap-3 max-[768px]:px-4 max-[768px]:py-3">
        <div className={`${panelClass} flex h-full flex-col p-4 max-[1200px]:min-h-[420px] max-[768px]:p-3 max-[768px]:min-h-0`}>
          <div className="flex flex-1 items-center justify-center overflow-hidden rounded-xl border border-[#d9dee7] bg-[#f8fafc] max-[768px]:aspect-[4/3] max-[768px]:flex-none">
            <img
              src={imagePath}
              alt={`Scenario for question ${question.question_number}`}
              className="max-h-[96%] max-w-[96%] rounded-lg object-contain max-[768px]:max-h-full max-[768px]:max-w-full"
            />
          </div>
        </div>

        <div
          className={`${panelClass} flex h-full flex-col overflow-y-auto p-8 [scrollbar-color:#cbd5e1_transparent] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-slate-300 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar]:w-2 max-[1200px]:h-auto max-[1200px]:overflow-visible max-[768px]:p-4`}
        >
          <div className="mb-1 text-[0.8rem] font-bold uppercase tracking-[0.08em] text-[#1d4ed8]">
            QUESTION {question.question_number}
          </div>
          <h2 className={`${headingClass} mb-8 text-[1.8rem] font-bold leading-[1.35] text-slate-900 max-[768px]:mb-5 max-[768px]:text-[1.2rem] max-[768px]:leading-[1.3]`}>
            {question.question}
          </h2>

          <div className="mb-10 flex flex-col gap-4 max-[768px]:mb-6 max-[768px]:gap-3">
            {question.answers.map((answer) => {
              const isCorrect = question.correct_answers.includes(answer.index);
              const highlightedAnswerText = correctAnswerTexts[answer.index];

              return (
                <div
                  key={answer.index}
                  className={`flex items-center gap-4 rounded-xl border px-[1.1rem] py-4 transition-[border-color,background-color,box-shadow] duration-150 max-[768px]:gap-3 max-[768px]:px-3 max-[768px]:py-3 ${
                    isCorrect
                      ? "border-[#86efac] bg-[#ecfdf3]"
                      : "border-[#d9dee7] bg-white hover:border-[#c8d0dc] hover:bg-[#f8fafc] hover:shadow-[0_8px_24px_rgba(15,23,42,0.05)]"
                  }`}
                >
                  <div
                    className={`${headingClass} flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] text-base font-bold max-[768px]:h-8 max-[768px]:w-8 max-[768px]:text-[0.95rem] ${
                      isCorrect ? "bg-emerald-200 text-emerald-800" : "bg-[#f8fafc] text-slate-600"
                    }`}
                  >
                    {answer.label}
                  </div>
                  <div className="flex-1 [&_p]:text-[1.05rem] [&_p]:leading-[1.5] [&_p]:text-slate-900 max-[768px]:[&_p]:text-[0.98rem] max-[768px]:[&_p]:leading-[1.4]">
                    {isCorrect && highlightedAnswerText ? (
                      <p dangerouslySetInnerHTML={{ __html: highlightedAnswerText }} />
                    ) : (
                      <p>{answer.text}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-auto flex items-center justify-between border-t border-[#d9dee7] pt-6 max-[768px]:flex-col max-[768px]:items-stretch max-[768px]:gap-3 max-[768px]:pt-4">
            {previousQuestionNumber ? (
              <Link href={`/learning/${previousQuestionNumber}`} className={secondaryButtonClass}>
                Previous
              </Link>
            ) : (
              <span className={`${secondaryButtonClass} ${disabledClass}`}>Previous</span>
            )}

            {nextQuestionNumber ? (
              <Link href={`/learning/${nextQuestionNumber}`} className={primaryButtonClass}>
                Next Question
              </Link>
            ) : (
              <span className={`${primaryButtonClass} ${disabledClass}`}>Finish</span>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
