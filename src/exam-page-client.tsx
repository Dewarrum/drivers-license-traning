"use client";

import { useEffect, useState } from "react";
import { AnswerOption, QuestionFooter, QuestionPageChrome } from "./app";
import type { LearningPageData } from "./data";

function isCorrectSelection(selectedAnswers: number[], correctAnswers: number[]) {
  return (
    selectedAnswers.length === correctAnswers.length &&
    selectedAnswers.every((answerIndex) => correctAnswers.includes(answerIndex))
  );
}

export function ExamPage({ data }: { data: LearningPageData }) {
  const { question, previousQuestionNumber, nextQuestionNumber, correctAnswerTexts, correctAnswerCount } = data;
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [result, setResult] = useState<"success" | "failure" | null>(null);

  useEffect(() => {
    setSelectedAnswers([]);
    setResult(null);
  }, [question.question_number]);

  useEffect(() => {
    if (selectedAnswers.length !== correctAnswerCount || result) {
      return;
    }

    setResult(isCorrectSelection(selectedAnswers, question.correct_answers) ? "success" : "failure");
  }, [correctAnswerCount, question.correct_answers, result, selectedAnswers]);

  const isResolved = result !== null;

  return (
    <QuestionPageChrome
      data={data}
      mode="exam"
      answerList={question.answers.map((answer) => {
        const isSelected = selectedAnswers.includes(answer.index);
        const isCorrect = question.correct_answers.includes(answer.index);
        const highlightedAnswerText = correctAnswerTexts[answer.index];
        const tone = isResolved ? (isCorrect ? "correct" : isSelected ? "incorrect" : "neutral") : isSelected ? "selected" : "neutral";

        return (
          <AnswerOption
            key={answer.index}
            label={answer.label}
            hideLabel
            tone={tone}
            interactive={!isResolved}
            disabled={isResolved}
            onClick={() => {
              setSelectedAnswers((currentAnswers) => {
                if (currentAnswers.includes(answer.index)) {
                  return currentAnswers.filter((answerIndex) => answerIndex !== answer.index);
                }

                if (currentAnswers.length >= correctAnswerCount) {
                  return currentAnswers;
                }

                return [...currentAnswers, answer.index];
              });
            }}
          >
            {isResolved && isCorrect && highlightedAnswerText ? (
              <p dangerouslySetInnerHTML={{ __html: highlightedAnswerText }} />
            ) : (
              <p>{answer.text}</p>
            )}
          </AnswerOption>
        );
      })}
      footer={
        <QuestionFooter
          previousQuestionNumber={previousQuestionNumber}
          nextQuestionNumber={nextQuestionNumber}
          basePath="/exam"
        />
      }
    />
  );
}
