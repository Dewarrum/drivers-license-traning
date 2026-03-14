import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LearningPage } from "@/src/app";
import { getLearningPageData } from "@/src/data";

type QuestionPageProps = {
  params: Promise<{
    question: string;
  }>;
};

export async function generateMetadata({ params }: QuestionPageProps): Promise<Metadata> {
  const { question } = await params;
  const pageData = await getLearningPageData(Number(question));

  if (!pageData) {
    return {
      title: "Road Ready | Question Not Found"
    };
  }

  return {
    title: `Road Ready | Question ${pageData.question.question_number}`,
    description: "Step through driver's license exam questions with beautiful visual learning tools."
  };
}

export default async function QuestionPage({ params }: QuestionPageProps) {
  const { question } = await params;
  const pageData = await getLearningPageData(Number(question));

  if (!pageData) {
    notFound();
  }

  return <LearningPage data={pageData} />;
}
