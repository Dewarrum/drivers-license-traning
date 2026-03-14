import { redirect } from "next/navigation";
import { getFirstQuestionNumber, getLearningPageData } from "@/src/data";

type LearningRedirectPageProps = {
  searchParams: Promise<{
    question?: string;
  }>;
};

export default async function LearningRedirectPage({ searchParams }: LearningRedirectPageProps) {
  const { question } = await searchParams;
  const requestedQuestion = Number(question);

  if (Number.isFinite(requestedQuestion)) {
    const pageData = await getLearningPageData(requestedQuestion);

    if (pageData) {
      redirect(`/learning/${requestedQuestion}`);
    }
  }

  redirect(`/learning/${await getFirstQuestionNumber()}`);
}
