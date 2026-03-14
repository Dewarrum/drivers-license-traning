import Link from "next/link";
import type { ReactNode } from "react";
import type { HomePageData, LearningPageData } from "./data";

const pageClass = "animate-[page-fade-in_180ms_ease-out_forwards]";
const headingClass = "[font-family:var(--font-heading),sans-serif] tracking-[-0.02em]";
const brandClass =
  `${headingClass} text-[1.35rem] font-extrabold uppercase tracking-[0.1em] text-slate-900 max-[768px]:text-[1rem]`;
const panelClass = "rounded-[14px] border border-[#d9dee7] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.06)]";
export const primaryButtonClass =
  `${headingClass} inline-flex items-center justify-center rounded-[10px] border border-[#1d4ed8] ` +
  "bg-[#1d4ed8] px-6 py-[0.95rem] text-[0.95rem] font-semibold text-white " +
  "shadow-[0_6px_18px_rgba(29,78,216,0.16)] transition-colors duration-150 hover:border-[#1e40af] hover:bg-[#1e40af]";
export const secondaryButtonClass =
  `${headingClass} inline-flex items-center justify-center rounded-[10px] border border-[#d9dee7] ` +
  "bg-white px-[1.35rem] py-[0.85rem] text-[0.95rem] font-semibold text-slate-900 " +
  "transition-colors duration-150 hover:border-[#c8d0dc] hover:bg-[#f1f5f9]";
const tertiaryButtonClass =
  `${headingClass} inline-flex items-center justify-center rounded-[10px] border border-[#d9dee7] ` +
  "bg-[#f8fafc] px-[1rem] py-[0.75rem] text-[0.88rem] font-semibold text-slate-700 " +
  "transition-colors duration-150 hover:border-[#c8d0dc] hover:bg-white";
const disabledClass = "pointer-events-none cursor-not-allowed opacity-[0.45]";
const smallInputClass =
  "min-w-[150px] flex-1 rounded-[10px] border border-[#d9dee7] bg-white px-[0.9rem] py-[0.65rem] " +
  "text-[0.95rem] text-slate-900 outline-none transition-[border-color,box-shadow,background-color] duration-150 " +
  "placeholder:text-slate-500 focus:border-[#1d4ed8] focus:shadow-[0_0_0_4px_rgba(29,78,216,0.18)]";
const answerTextClass =
  "flex-1 text-left [&_p]:text-[1.05rem] [&_p]:leading-[1.5] [&_p]:text-slate-900 max-[768px]:[&_p]:text-[0.98rem] max-[768px]:[&_p]:leading-[1.4]";

function joinClasses(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

type QuestionMode = "learning" | "exam";
type AnswerTone = "neutral" | "selected" | "correct" | "incorrect";

function getAnswerCardClassName(tone: AnswerTone, interactive: boolean, disabled = false) {
  return joinClasses(
    "flex w-full items-center gap-4 rounded-xl border px-[1.1rem] py-4 text-left transition-[border-color,background-color,box-shadow] duration-150 max-[768px]:gap-3 max-[768px]:px-3 max-[768px]:py-3",
    tone === "neutral" && "border-[#d9dee7] bg-white",
    tone === "selected" && "border-[#93c5fd] bg-[#eff6ff] shadow-[0_8px_20px_rgba(37,99,235,0.08)]",
    tone === "correct" && "border-[#86efac] bg-[#ecfdf3]",
    tone === "incorrect" && "border-[#fda4af] bg-[#fff1f2]",
    interactive && !disabled && "cursor-pointer hover:border-[#c8d0dc] hover:bg-[#f8fafc]",
    interactive && tone === "selected" && !disabled && "hover:border-[#60a5fa] hover:bg-[#dbeafe]",
    disabled && "cursor-default"
  );
}

function getAnswerLabelClassName(tone: AnswerTone) {
  return joinClasses(
    `${headingClass} flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] text-base font-bold max-[768px]:h-8 max-[768px]:w-8 max-[768px]:text-[0.95rem]`,
    tone === "correct" && "bg-emerald-200 text-emerald-800",
    tone === "incorrect" && "bg-rose-200 text-rose-800",
    tone === "selected" && "bg-[#bfdbfe] text-[#1e3a8a]",
    tone === "neutral" && "bg-[#f8fafc] text-slate-600"
  );
}

export function AnswerOption({
  label,
  hideLabel = false,
  tone = "neutral",
  interactive = false,
  disabled = false,
  onClick,
  children
}: {
  label: string;
  hideLabel?: boolean;
  tone?: AnswerTone;
  interactive?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  children: ReactNode;
}) {
  const content = (
    <>
      {hideLabel ? null : <div className={getAnswerLabelClassName(tone)}>{label}</div>}
      <div className={answerTextClass}>{children}</div>
    </>
  );

  if (interactive) {
    return (
      <button
        type="button"
        className={getAnswerCardClassName(tone, true, disabled)}
        onClick={onClick}
        disabled={disabled}
      >
        {content}
      </button>
    );
  }

  return <div className={getAnswerCardClassName(tone, false)}>{content}</div>;
}

export function QuestionFooter({
  previousQuestionNumber,
  nextQuestionNumber,
  basePath
}: {
  previousQuestionNumber: number | null;
  nextQuestionNumber: number | null;
  basePath: `/${QuestionMode}`;
}) {
  return (
    <div className="mt-auto flex items-center justify-between border-t border-[#d9dee7] pt-6 max-[768px]:flex-col max-[768px]:items-stretch max-[768px]:gap-3 max-[768px]:pt-4">
      {previousQuestionNumber ? (
        <Link href={`${basePath}/${previousQuestionNumber}`} className={secondaryButtonClass}>
          Previous
        </Link>
      ) : (
        <span className={joinClasses(secondaryButtonClass, disabledClass)}>Previous</span>
      )}

      {nextQuestionNumber ? (
        <Link href={`${basePath}/${nextQuestionNumber}`} className={primaryButtonClass}>
          Next Question
        </Link>
      ) : (
        <span className={joinClasses(primaryButtonClass, disabledClass)}>Finish</span>
      )}
    </div>
  );
}

export function QuestionPageChrome({
  data,
  mode,
  lead,
  answerList,
  footer
}: {
  data: LearningPageData;
  mode: QuestionMode;
  lead?: ReactNode;
  answerList: ReactNode;
  footer: ReactNode;
}) {
  const { question, imagePath, position, totalQuestions, correctAnswerCount } = data;
  const progressPercent = ((position / totalQuestions) * 100).toFixed(1);
  const otherModeHref = mode === "learning" ? `/exam/${question.question_number}` : `/learning/${question.question_number}`;
  const otherModeLabel = mode === "learning" ? "Open Exam Mode" : "Open Learning Mode";
  const modeLabel = mode === "learning" ? "Learning mode" : "Exam mode";
  const modeDescription =
    mode === "learning"
      ? "Correct answers are visible on this page."
      : `Choose ${correctAnswerCount} ${correctAnswerCount === 1 ? "answer" : "answers"} to reveal the result.`;

  return (
    <div className={`${pageClass} flex min-h-screen flex-col`}>
      <header className="sticky top-0 z-10 flex w-full items-center justify-between border-b border-[#d9dee7] bg-[rgba(245,246,248,0.96)] px-8 py-4 shadow-[0_1px_0_rgba(15,23,42,0.04)] backdrop-blur-sm max-[900px]:static max-[900px]:items-start max-[900px]:gap-3 max-[900px]:px-4 max-[900px]:py-3">
        <Link href="/" className={brandClass}>
          ROAD READY
        </Link>
        <div className="flex flex-1 items-center justify-end gap-4 max-[900px]:min-w-0 max-[900px]:flex-col max-[900px]:items-stretch max-[900px]:gap-2">
          <Link href={otherModeHref} className={tertiaryButtonClass}>
            {otherModeLabel}
          </Link>
          <div className="flex w-[320px] flex-col gap-2 max-[900px]:w-full max-[900px]:min-w-0">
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
          <form action={`/${mode}`} method="get" className="flex max-[900px]:w-full">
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
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <div className="text-[0.8rem] font-bold uppercase tracking-[0.08em] text-[#1d4ed8]">
              QUESTION {question.question_number}
            </div>
            <div className="rounded-[8px] border border-[#d9dee7] bg-[#f8fafc] px-3 py-1 text-[0.82rem] font-semibold text-slate-600">
              {modeLabel}
            </div>
          </div>
          <h2 className={`${headingClass} mb-3 text-[1.8rem] font-bold leading-[1.35] text-slate-900 max-[768px]:text-[1.2rem] max-[768px]:leading-[1.3]`}>
            {question.question}
          </h2>
          <p className="mb-6 text-[0.98rem] text-slate-600 max-[768px]:mb-5">{modeDescription}</p>

          {lead ? <div className="mb-6">{lead}</div> : null}

          <div className="mb-10 flex flex-col gap-4 max-[768px]:mb-6 max-[768px]:gap-3">{answerList}</div>

          {footer}
        </div>
      </main>
    </div>
  );
}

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
          Driver's License Question Bank
        </div>
        <h1 className={`${headingClass} mb-4 text-[clamp(3rem,8vw,5.5rem)] font-bold leading-[1.02] text-slate-900`}>
          Master the Road
        </h1>
        <p className="mb-10 max-w-[620px] text-[1.1rem] text-slate-600">
          Study with learning mode when you want the answer immediately, or switch to exam mode to answer first and
          reveal the result afterward.
        </p>

        <div className={`${panelClass} flex w-full max-w-[560px] flex-col gap-5 p-8 max-[768px]:p-5`}>
          <p className="text-[0.9rem] font-semibold text-slate-500">
            {data.totalQuestions} Questions. Two Study Modes.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <Link href={`/exam/${data.firstQuestionNumber}`} className={primaryButtonClass}>
              Start Exam
            </Link>
            <Link href={`/learning/${data.firstQuestionNumber}`} className={secondaryButtonClass}>
              Start Learning
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

export function LearningPage({ data }: { data: LearningPageData }) {
  const { question, previousQuestionNumber, nextQuestionNumber, correctAnswerTexts } = data;

  return (
    <QuestionPageChrome
      data={data}
      mode="learning"
      answerList={question.answers.map((answer) => {
        const isCorrect = question.correct_answers.includes(answer.index);
        const highlightedAnswerText = correctAnswerTexts[answer.index];

        return (
          <AnswerOption key={answer.index} label={answer.label} tone={isCorrect ? "correct" : "neutral"}>
            {isCorrect && highlightedAnswerText ? (
              <p dangerouslySetInnerHTML={{ __html: highlightedAnswerText }} />
            ) : (
              <p>{answer.text}</p>
            )}
          </AnswerOption>
        );
      })}
      footer={
        <QuestionFooter
          previousQuestionNumber={previousQuestionNumber}
          nextQuestionNumber={nextQuestionNumber}
          basePath="/learning"
        />
      }
    />
  );
}
