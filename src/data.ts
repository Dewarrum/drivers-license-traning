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
  correct_explanation?: string;
};

export type HomePageData = {
  totalQuestions: number;
  sampleQuestion: Question;
  sampleImagePath: string;
};

export type LearningPageData = {
  totalQuestions: number;
  position: number;
  question: Question;
  imagePath: string;
  previousQuestionNumber: number | null;
  nextQuestionNumber: number | null;
  correctAnswerCount: number;
};

const dataPath = Bun.resolveSync("../drivers-license-exam-questions.images.json", import.meta.dir);
const questions = (await Bun.file(dataPath).json()) as Question[];

if (!Array.isArray(questions) || questions.length === 0) {
  throw new Error("Question dataset is missing or empty.");
}

const sampleQuestion = questions[0];
const sampleImagePath = `/resources/question_${sampleQuestion.question_number}.png`;
const questionIndexByNumber = new Map(questions.map((question, index) => [question.question_number, index]));

export const homePageData: HomePageData = {
  totalQuestions: questions.length,
  sampleQuestion,
  sampleImagePath
};

export function getFirstQuestionNumber() {
  return questions[0].question_number;
}

export function getLearningPageData(questionNumber: number): LearningPageData | null {
  const index = questionIndexByNumber.get(questionNumber);

  if (index === undefined) {
    return null;
  }

  const question = questions[index];
  const previousQuestionNumber = index > 0 ? questions[index - 1].question_number : null;
  const nextQuestionNumber = index < questions.length - 1 ? questions[index + 1].question_number : null;

  return {
    totalQuestions: questions.length,
    position: index + 1,
    question,
    imagePath: `/resources/question_${question.question_number}.png`,
    previousQuestionNumber,
    nextQuestionNumber,
    correctAnswerCount: question.correct_answers.length
  };
}
