import { readFile } from "node:fs/promises";
import path from "node:path";
import { cache } from "react";

export type Answer = {
  index: number;
  label: string;
  text: string;
};

export type Question = {
  question_number: number;
  question: string;
  answers: Answer[];
  correct_answers: number[];
  correct_answer_texts: string[];
  correct_explanation?: string;
};

export type HomePageData = {
  totalQuestions: number;
  firstQuestionNumber: number;
};

export type LearningPageData = {
  totalQuestions: number;
  position: number;
  question: Question;
  imagePath: string;
  previousQuestionNumber: number | null;
  nextQuestionNumber: number | null;
  correctAnswerCount: number;
  correctAnswerTexts: Record<number, string>;
};

const dataPath = path.join(process.cwd(), "drivers-license-exam-questions.images.json");

function normalizeCorrectAnswerText(answerText: string) {
  return answerText.replace(
    /class="highligh"/gi,
    'class="rounded bg-emerald-100 px-1 py-px font-semibold text-emerald-900"'
  );
}

function shuffleArray<T>(items: T[]) {
  const shuffledItems = [...items];

  for (let index = shuffledItems.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffledItems[index], shuffledItems[randomIndex]] = [shuffledItems[randomIndex], shuffledItems[index]];
  }

  return shuffledItems;
}

const getQuestions = cache(async () => {
  const raw = await readFile(dataPath, "utf8");
  const questions = JSON.parse(raw) as Question[];

  if (!Array.isArray(questions) || questions.length === 0) {
    throw new Error("Question dataset is missing or empty.");
  }

  return {
    questions,
    questionIndexByNumber: new Map(questions.map((question, index) => [question.question_number, index]))
  };
});

export async function getHomePageData(): Promise<HomePageData> {
  const { questions } = await getQuestions();

  return {
    totalQuestions: questions.length,
    firstQuestionNumber: questions[0].question_number
  };
}

export async function getFirstQuestionNumber() {
  const { questions } = await getQuestions();
  return questions[0].question_number;
}

export async function getLearningPageData(questionNumber: number): Promise<LearningPageData | null> {
  const { questions, questionIndexByNumber } = await getQuestions();
  const index = questionIndexByNumber.get(questionNumber);

  if (index === undefined) {
    return null;
  }

  const question = questions[index];
  const previousQuestionNumber = index > 0 ? questions[index - 1].question_number : null;
  const nextQuestionNumber = index < questions.length - 1 ? questions[index + 1].question_number : null;
  const correctAnswerTexts = Object.fromEntries(
    question.correct_answers.map((answerIndex, answerPosition) => [
      answerIndex,
      normalizeCorrectAnswerText(question.correct_answer_texts[answerPosition] ?? "")
    ])
  );

  return {
    totalQuestions: questions.length,
    position: index + 1,
    question,
    imagePath: `/resources/question_${question.question_number}.png`,
    previousQuestionNumber,
    nextQuestionNumber,
    correctAnswerCount: question.correct_answers.length,
    correctAnswerTexts
  };
}

export async function getExamPageData(questionNumber: number): Promise<LearningPageData | null> {
  const pageData = await getLearningPageData(questionNumber);

  if (!pageData) {
    return null;
  }

  return {
    ...pageData,
    question: {
      ...pageData.question,
      answers: shuffleArray(pageData.question.answers)
    }
  };
}
