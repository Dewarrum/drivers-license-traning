import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <div className="not-found-card">
        <h1>Question not found</h1>
        <p>The requested item is outside the available question set.</p>
        <Link href="/" className="btn-primary">
          Back Home
        </Link>
      </div>
    </main>
  );
}
