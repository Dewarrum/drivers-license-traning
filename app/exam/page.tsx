import { redirect } from "next/navigation";
import { getFirstQuestionNumber, getLearningPageData } from "@/src/data";

type ExamRedirectPageProps = {
  searchParams: Promise<{
    question?: string;
  }>;
};

export default async function ExamRedirectPage({ searchParams }: ExamRedirectPageProps) {
  const { question } = await searchParams;
  const requestedQuestion = Number(question);

  if (Number.isFinite(requestedQuestion)) {
    const pageData = await getLearningPageData(requestedQuestion);

    if (pageData) {
      redirect(`/exam/${requestedQuestion}`);
    }
  }

  redirect(`/exam/${await getFirstQuestionNumber()}`);
}
