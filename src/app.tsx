import Link from "next/link";
import type { HomePageData, LearningPageData } from "./data";

export function HomePage({ data }: { data: HomePageData }) {
  return (
    <div className="page-fade-in">
      <header className="navbar">
        <Link href="/" className="brand">
          ROAD READY
        </Link>
      </header>
      <main className="hero">
        <div className="hero-badge">
          <span className="badge-dot"></span>
          Premium Mock Exam Environment
        </div>
        <h1 className="hero-title">Master the Road</h1>
        <p className="hero-subtitle">
          Elevate your preparation with an immersive visual learning experience designed for speed and
          clarity.
        </p>

        <div className="glass-panel quick-start">
          <p className="stats">{data.totalQuestions} Questions. 1 Straight Route.</p>
          <div className="start-form">
            <Link href={`/learning/${data.firstQuestionNumber}`} className="btn-primary start-button">
              Start Learning
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

export function LearningPage({ data }: { data: LearningPageData }) {
  const { question, imagePath, position, totalQuestions, previousQuestionNumber, nextQuestionNumber } = data;
  const progressPercent = ((position / totalQuestions) * 100).toFixed(1);

  return (
    <div className="page-fade-in layout-learning">
      <header className="navbar glass-navbar">
        <Link href="/" className="brand">
          ROAD READY
        </Link>
        <div className="nav-actions">
          <div className="progress">
            <div className="progress-header">
              <span className="progress-text">
                Question {position} of {totalQuestions}
              </span>
              <span className="progress-percent">{progressPercent}%</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progressPercent}%` }}></div>
            </div>
          </div>
          <form action="/learning" method="get" className="jump-form">
            <input name="question" type="number" placeholder="Jump to..." className="glass-input-small" />
          </form>
        </div>
      </header>

      <main className="learning-workspace">
        <div className="visual-panel glass-panel">
          <div className="image-wrapper">
            <img
              src={imagePath}
              alt={`Scenario for question ${question.question_number}`}
              className="scenario-image"
            />
          </div>
        </div>

        <div className="interaction-panel glass-panel">
          <div className="question-meta">QUESTION {question.question_number}</div>
          <h2 className="question-text">{question.question}</h2>

          <div className="answers-list">
            {question.answers.map((answer) => {
              const isCorrect = question.correct_answers.includes(answer.index);

              return (
                <div
                  key={answer.index}
                  className={`answer-card ${isCorrect ? "answer-correct" : "answer-neutral"}`}
                >
                  <div className="answer-label">{answer.label}</div>
                  <div className="answer-content">
                    <p>{answer.text}</p>
                    {isCorrect && (
                      <span className="correct-badge">
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 12 12"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          aria-hidden="true"
                        >
                          <path
                            d="M10 3L4.5 8.5L2 6"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        Correct Answer
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="navigation-controls">
            {previousQuestionNumber ? (
              <Link href={`/learning/${previousQuestionNumber}`} className="btn-secondary">
                Previous
              </Link>
            ) : (
              <span className="btn-secondary disabled">Previous</span>
            )}

            {nextQuestionNumber ? (
              <Link href={`/learning/${nextQuestionNumber}`} className="btn-primary next">
                Next Question
              </Link>
            ) : (
              <span className="btn-primary next disabled">Finish</span>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
