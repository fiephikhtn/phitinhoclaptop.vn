'use client';

import { useState } from 'react';
import { useLanguage } from '../lang/LanguageProvider';
import { formatText } from './LocalizedText';

const htmlQuestions = [
  {
    question: 'What does HTML help you create?',
    options: ['A web page', 'A computer keyboard', 'An internet connection'],
    answer: 0,
  },
  {
    question: 'Which tag makes the biggest heading?',
    options: ['<p>', '<h1>', '<img>'],
    answer: 1,
  },
  {
    question: 'Which tag is used for a paragraph?',
    options: ['<p>', '<a>', '<title>'],
    answer: 0,
  },
  {
    question: 'Which tag creates a link?',
    options: ['<ul>', '<a>', '<br>'],
    answer: 1,
  },
  {
    question: 'Which tag displays an image?',
    options: ['<strong>', '<img>', '<h2>'],
    answer: 1,
  },
];

export function MultipleChoiceQuiz({ questions: questionsProp = htmlQuestions, pageSize = 0, showPageIndicator = true }) {
  const { t, lang } = useLanguage();
  const questions = Array.isArray(questionsProp) ? questionsProp : (questionsProp?.[lang] ?? questionsProp?.vi ?? questionsProp?.en ?? []);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [page, setPage] = useState(0);

  const effectivePageSize = pageSize > 0 ? pageSize : questions.length || 1;
  const pageCount = Math.max(1, Math.ceil(questions.length / effectivePageSize));
  const currentPage = Math.min(page, pageCount - 1);
  const pageStart = currentPage * effectivePageSize;
  const paging = pageSize > 0 && pageCount > 1;
  const pageComplete = questions
    .slice(pageStart, pageStart + effectivePageSize)
    .every((_question, index) => answers[pageStart + index] !== undefined);
  const displayQuestions = submitted
    ? questions.map((item, globalIndex) => ({ item, globalIndex }))
    : questions
        .slice(pageStart, pageStart + effectivePageSize)
        .map((item, localIndex) => ({ item, globalIndex: pageStart + localIndex }));

  const score = questions.reduce(
    (total, question, index) => total + (answers[index] === question.answer ? 1 : 0),
    0,
  );
  const complete = Object.keys(answers).length === questions.length;

  function handleSubmit(event) {
    event.preventDefault();
    if (complete) setSubmitted(true);
  }

  function handleRetry() {
    setAnswers({});
    setSubmitted(false);
    setPage(0);
  }

  return (
    <form className="quiz" onSubmit={handleSubmit}>
      {displayQuestions.map(({ item, globalIndex: questionIndex }) => (
        <fieldset className="quiz-question" key={item.question} disabled={submitted}>
          <legend>
            {questionIndex + 1}. {item.question}
          </legend>
          {(item.imageOptions ?? item.options).map((option, optionIndex) => {
            const isCorrect = optionIndex === item.answer;
            const isSelected = answers[questionIndex] === optionIndex;
            let feedback = '';
            let feedbackType = '';
            let inputType = '';
            if (submitted && isSelected) {
              feedback = isCorrect ? t.quiz.correct : t.quiz.notQuite;
              feedbackType = isCorrect ? 'correct' : 'wrong';
              inputType = isCorrect ? 'selected-correct' : 'selected-wrong';
            } else if (submitted && !isSelected && isCorrect) {
              feedback = t.quiz.correctAnswer;
              feedbackType = 'correct';
              inputType = 'correct';
            }

            const isImageQuiz = Array.isArray(item.imageOptions) && item.imageOptions.length > 0;
            const optionAlt = item.imageAlt?.[optionIndex] || item.option || '';
            const optionValue = isImageQuiz ? item.imageOptions[optionIndex] : item.option;

            return (
              <label className="quiz-option" key={option}>
                <input
                  type="radio"
                  name={`question-${questionIndex}`}
                  value={optionIndex}
                  className={`quiz-input quiz-input--${inputType}`}
                  checked={isSelected}
                  onChange={() => setAnswers((current) => ({ ...current, [questionIndex]: optionIndex }))}
                />
                {isImageQuiz ? (
                  <img src={optionValue} alt={optionAlt} className="quiz-option-image" loading="lazy" />
                ) : (
                  <span>{option}</span>
                )}
                {feedback && <span className={`quiz-feedback quiz-feedback--${feedbackType}`}>{feedback}</span>}
              </label>
            );
          })}
        </fieldset>
      ))}

      {!submitted ? (
        <div className="quiz-actions">
          <p aria-live="polite">
            {formatText(t.quiz.answeredOf, { answered: Object.keys(answers).length, total: questions.length })}
          </p>
          {paging && (
            <div className="quiz-paging">
              <button
                className="quiz-button"
                type="button"
                disabled={currentPage === 0}
                onClick={() => setPage((current) => Math.max(0, current - 1))}
              >
                {t.quiz.previous}
              </button>
              {showPageIndicator && (
                <span className="quiz-page-indicator">
                  {/*formatText(t.quiz.pageOf, { page: currentPage + 1, total: pageCount })*/}
                </span>
              )}
              {currentPage < pageCount - 1 ? (
                <button
                  className="quiz-button"
                  type="button"
                  disabled={!pageComplete}
                  onClick={() => setPage((current) => Math.min(pageCount - 1, current + 1))}
                >
                  {t.quiz.next}
                </button>
              ) : (
                <button className="quiz-button" type="submit" disabled={!complete}>
                  {t.quiz.checkAnswers}
                </button>
              )}
            </div>
          )}
          {!paging && (
            <button className="quiz-button" type="submit" disabled={!complete}>
              {t.quiz.checkAnswers}
            </button>
          )}
        </div>
      ) : (
        <div className="quiz-result" role="status">
          <h2 className={score === questions.length ? 'quiz-result-score--correct' : 'quiz-result-score--wrong'}>{formatText(t.quiz.scoreTitle, { score, total: questions.length })}</h2>
          <p className={score === questions.length ? 'quiz-result-hint--correct' : 'quiz-result-hint--wrong'}>{score === questions.length ? t.quiz.excellent : t.quiz.retryHint}</p>
          <button className="quiz-button" type="button" onClick={handleRetry}>
            {t.quiz.tryAgain}
          </button>
        </div>
      )}
    </form>
  );
}

export default function HTMLQuiz() {
  return <MultipleChoiceQuiz />;
}
