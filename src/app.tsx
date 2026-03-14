import type { HomePageData, LearningPageData, Question } from "./data";

type AppProps = {
  page:
    | {
        kind: "home";
        data: HomePageData;
      }
    | {
        kind: "learning";
        data: LearningPageData;
      };
};

const studyAreas = [
  {
    title: "Traffic signs and lane choices",
    description: "Review the patterns that appear most often on the written test, with visual prompts that stay close to the source material."
  },
  {
    title: "Hazard awareness",
    description: "Work through intersection, parking, and right-of-way questions that depend on reading the full road situation."
  },
  {
    title: "Learning mode",
    description: "Move through the full question set in order and see the correct choices immediately on each screen."
  }
];

const studyFlow = [
  "Read one illustrated question at a time.",
  "See the correct answers immediately.",
  "Move through the full set with previous and next."
];

type DocumentProps = {
  title: string;
  description: string;
  children: React.ReactNode;
};

function Document({ title, description, children }: DocumentProps) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="stylesheet" href="/styles.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}

function SiteHeader() {
  return (
    <header className="site-header">
      <div className="brand-block">
        <a className="brand" href="/">
          Road Ready
        </a>
        <p className="brand-copy">Driver&apos;s license exam practice with real image-based questions.</p>
      </div>
      <nav className="site-nav" aria-label="Primary">
        <a href="/">Home</a>
        <a href="/learning">Learning mode</a>
      </nav>
    </header>
  );
}

function QuestionPreview({ question, imagePath, showCorrectAnswers }: { question: Question; imagePath: string; showCorrectAnswers: boolean }) {
  return (
    <>
      <img className="question-image" src={imagePath} alt={`Road scenario for question ${question.question_number}`} />
      <div className="question-copy">
        <p className="question-text">{question.question}</p>
        <ol className={`answer-list${showCorrectAnswers ? " learning-answer-list" : ""}`}>
          {question.answers.map((answer) => {
            const isCorrect = question.correct_answers.includes(answer.index);

            return (
              <li className={isCorrect && showCorrectAnswers ? "is-correct" : undefined} key={answer.index}>
                <span>{answer.label}</span>
                <div className="answer-body">
                  <p>{answer.text}</p>
                  {isCorrect && showCorrectAnswers ? <p className="answer-note">Correct answer</p> : null}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </>
  );
}

function HomePage({ data }: { data: HomePageData }) {
  const { sampleQuestion, sampleImagePath, totalQuestions } = data;

  return (
    <div className="page-shell">
      <SiteHeader />

      <main className="content">
        <section className="intro-grid" id="overview">
          <div className="intro-copy">
            <h1>Prepare for the written exam with cleaner practice sessions.</h1>
            <p>
              Study the rules, signs, and road situations that matter most. Learning mode now lets you move through the
              full question bank with correct answers shown in context.
            </p>
            <div className="actions">
              <a className="button button-primary" href="/learning">
                Start learning mode
              </a>
              <a className="button button-secondary" href="#practice-preview">
                See a sample question
              </a>
            </div>
            <dl className="summary-strip">
              <div>
                <dt>Questions loaded</dt>
                <dd>{totalQuestions}</dd>
              </div>
              <div>
                <dt>Format</dt>
                <dd>Image-based scenarios</dd>
              </div>
              <div>
                <dt>Current mode</dt>
                <dd>Guided review</dd>
              </div>
            </dl>
          </div>

          <aside className="preview-panel" id="practice-preview">
            <div className="preview-panel-header">
              <h2>Practice preview</h2>
              <p>Question {sampleQuestion.question_number}</p>
            </div>
            <QuestionPreview imagePath={sampleImagePath} question={sampleQuestion} showCorrectAnswers={false} />
          </aside>
        </section>

        <section className="section-block">
          <div className="section-heading">
            <h2>What the app supports now</h2>
            <p>The first pass focuses on the study surfaces that make the question bank easier to use.</p>
          </div>
          <div className="card-grid">
            {studyAreas.map((area) => (
              <article className="info-card" key={area.title}>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-block study-plan" id="study-plan">
          <div className="section-heading">
            <h2>A simple study loop</h2>
            <p>Keep the product narrow at first: review the road scene, read the answers, and move to the next case.</p>
          </div>
          <div className="study-layout">
            <ol className="flow-list">
              {studyFlow.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>

            <div className="note-panel">
              <h3>Built from the current source material</h3>
              <p>
                The Bun app reads the extracted question set on the server and serves the matching road images
                directly, so learning mode uses the same underlying material as the homepage preview.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function LearningPage({ data }: { data: LearningPageData }) {
  const { correctAnswerCount, imagePath, nextQuestionNumber, position, previousQuestionNumber, question, totalQuestions } = data;
  const correctLabels = question.answers
    .filter((answer) => question.correct_answers.includes(answer.index))
    .map((answer) => answer.label)
    .join(", ");

  return (
    <div className="page-shell">
      <SiteHeader />

      <main className="content learning-content">
        <section className="section-block learning-overview">
          <div className="section-heading">
            <h1 className="learning-title">Learning mode</h1>
            <p>Move through the question bank in order and compare every option against the road scene.</p>
          </div>
          <dl className="summary-strip learning-summary">
            <div>
              <dt>Position</dt>
              <dd>
                {position} / {totalQuestions}
              </dd>
            </div>
            <div>
              <dt>Question</dt>
              <dd>{question.question_number}</dd>
            </div>
            <div>
              <dt>Correct choices</dt>
              <dd>{correctAnswerCount}</dd>
            </div>
          </dl>
        </section>

        <article className="learning-panel">
          <div className="preview-panel-header learning-panel-header">
            <div>
              <h2>Question {question.question_number}</h2>
              <p>Correct choices: {correctLabels}</p>
            </div>
            <a className="button button-secondary button-inline" href="/">
              Back to home
            </a>
          </div>

          <QuestionPreview imagePath={imagePath} question={question} showCorrectAnswers />

          <div className="learning-nav">
            {previousQuestionNumber ? (
              <a className="button button-secondary nav-button" href={`/learning/${previousQuestionNumber}`}>
                Previous question
              </a>
            ) : (
              <span aria-disabled="true" className="button button-disabled nav-button">
                Previous question
              </span>
            )}

            {nextQuestionNumber ? (
              <a className="button button-primary nav-button" href={`/learning/${nextQuestionNumber}`}>
                Next question
              </a>
            ) : (
              <span aria-disabled="true" className="button button-disabled nav-button">
                Next question
              </span>
            )}
          </div>
        </article>
      </main>
    </div>
  );
}

export function App({ page }: AppProps) {
  const isLearningPage = page.kind === "learning";
  const title = isLearningPage ? `Road Ready | Learning Mode` : "Road Ready";
  const description = isLearningPage
    ? "Step through driver's license exam questions with correct answers visible for guided review."
    : "Practice driver's license exam questions with illustrated road scenarios and focused study sessions.";

  return (
    <Document description={description} title={title}>
      {page.kind === "home" ? <HomePage data={page.data} /> : <LearningPage data={page.data} />}
    </Document>
  );
}
