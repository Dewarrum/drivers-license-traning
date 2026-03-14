import Link from "next/link";

const headingClass = "[font-family:var(--font-heading),sans-serif] tracking-[-0.02em]";
const primaryButtonClass =
  `${headingClass} inline-flex items-center justify-center rounded-[10px] border border-[#1d4ed8] ` +
  "bg-[#1d4ed8] px-6 py-[0.95rem] text-[0.95rem] font-semibold text-white " +
  "shadow-[0_6px_18px_rgba(29,78,216,0.16)] transition-colors duration-150 hover:border-[#1e40af] hover:bg-[#1e40af]";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center justify-center px-8 py-8 max-[768px]:px-4">
      <div className="flex w-full max-w-[440px] flex-col gap-4 rounded-[14px] border border-[#d9dee7] bg-white p-8 shadow-[0_8px_24px_rgba(15,23,42,0.06)] max-[768px]:p-5">
        <h1 className={`${headingClass} text-3xl font-bold text-slate-900`}>Question not found</h1>
        <p className="text-slate-600">The requested item is outside the available question set.</p>
        <Link href="/" className={primaryButtonClass}>
          Back Home
        </Link>
      </div>
    </main>
  );
}
