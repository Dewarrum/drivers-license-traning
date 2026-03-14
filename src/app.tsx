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

function Document({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Outfit:wght@500;700;800&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="/styles.css" />
      </head>
      <body>
        <div className="ambient-background">
          <div className="glow glow-1"></div>
          <div className="glow glow-2"></div>
          <div className="glow glow-3"></div>
        </div>
        <div className="app-container">
          {children}
        </div>
      </body>
    </html>
  );
}

function HomePage({ data }: { data: HomePageData }) {
  return (
    <div className="page-fade-in">
      <header className="navbar">
        <a href="/" className="brand">ROAD READY</a>
      </header>
      <main className="hero">
        <div className="hero-badge">
          <span className="badge-dot"></span>
          Premium Mock Exam Environment
        </div>
        <h1 className="hero-title">Master the Road</h1>
        <p className="hero-subtitle">Elevate your preparation with an immersive visual learning experience designed for speed and clarity.</p>
        
        <div className="glass-panel quick-start">
          <p className="stats">{data.totalQuestions} Questions. 1 Straight Route.</p>
          <form action="/learning" method="get" className="start-form">
            <input 
              name="question" 
              type="number" 
              defaultValue={data.sampleQuestion.question_number} 
              placeholder="Question #" 
              className="glass-input"
            />
            <button type="submit" className="btn-primary" style={{ flexShrink: 0 }}>Ignite Route</button>
          </form>
        </div>
      </main>
    </div>
  );
}

function LearningPage({ data }: { data: LearningPageData }) {
  const { question, imagePath, position, totalQuestions, previousQuestionNumber, nextQuestionNumber } = data;
  const progressPercent = ((position / totalQuestions) * 100).toFixed(1);

  return (
    <div className="page-fade-in layout-learning">
      <header className="navbar glass-navbar">
        <a href="/" className="brand">ROAD READY</a>
        <div className="nav-actions">
          <div className="progress">
            <div className="progress-header">
              <span className="progress-text">Question {position} of {totalQuestions}</span>
              <span className="progress-percent">{progressPercent}%</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progressPercent}%` }}></div>
            </div>
          </div>
          <form action="/learning" method="get" className="jump-form">
            <input name="question" type="number" placeholder="Jump to..." className="glass-input-small"/>
          </form>
        </div>
      </header>

      <main className="learning-workspace">
        <div className="visual-panel glass-panel">
          <div className="image-wrapper">
             <img src={imagePath} alt={`Scenario for question ${question.question_number}`} className="scenario-image" />
          </div>
        </div>

        <div className="interaction-panel glass-panel">
          <div className="question-meta">QUESTION {question.question_number}</div>
          <h2 className="question-text">{question.question}</h2>
          
          <div className="answers-list">
            {question.answers.map(ans => {
              const isCorrect = question.correct_answers.includes(ans.index);
              return (
                <div key={ans.index} className={`answer-card ${isCorrect ? 'answer-correct' : 'answer-neutral'}`}>
                  <div className="answer-label">{ans.label}</div>
                  <div className="answer-content">
                    <p>{ans.text}</p>
                    {isCorrect && (
                      <span className="correct-badge">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginRight: "4px" }}>
                          <path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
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
              <a href={`/learning/${previousQuestionNumber}`} className="btn-secondary">← Previous</a>
            ) : (
              <span className="btn-secondary disabled">← Previous</span>
            )}
            
            {nextQuestionNumber ? (
              <a href={`/learning/${nextQuestionNumber}`} className="btn-primary next">Next Question →</a>
            ) : (
              <span className="btn-primary next disabled">Finish</span>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export function App({ page }: AppProps) {
  const title = page.kind === "learning" ? `Road Ready | Question ${page.data.question.question_number}` : "Road Ready | Mock ExamPrep";
  const description =
    page.kind === "learning"
      ? "Step through driver's license exam questions with beautiful visual learning tools."
      : "Start your immersive visually-driven driver's license exam preparation.";

  return (
    <Document description={description} title={title}>
      {page.kind === "home" ? <HomePage data={page.data} /> : <LearningPage data={page.data} />}
    </Document>
  );
}
