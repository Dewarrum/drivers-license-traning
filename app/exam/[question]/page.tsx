import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExamPage } from "@/src/exam-page-client";
import { getExamPageData, getLearningPageData } from "@/src/data";

type ExamQuestionPageProps = {
  params: Promise<{
    question: string;
  }>;
};

export async function generateMetadata({ params }: ExamQuestionPageProps): Promise<Metadata> {
  const { question } = await params;
  const pageData = await getLearningPageData(Number(question));

  if (!pageData) {
    return {
      title: "Road Ready | Question Not Found"
    };
  }

  return {
    title: `Road Ready | Exam Question ${pageData.question.question_number}`,
    description: "Test yourself on driver's license questions before revealing the result."
  };
}

export default async function ExamQuestionPage({ params }: ExamQuestionPageProps) {
  const { question } = await params;
  const pageData = await getExamPageData(Number(question));

  if (!pageData) {
    notFound();
  }

  return <ExamPage data={pageData} />;
}
