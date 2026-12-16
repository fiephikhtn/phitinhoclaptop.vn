'use client';

import { useState } from 'react';
import { useLanguage } from '../lang/LanguageProvider';
import { formatText } from './LocalizedText';

function answerNumber(text) {
  return String(text).replace(/[^0-9]/g, '');
}

export default function WordProblemQuiz({ questions: questionsProp, pageSize = 0 }) {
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
    .every((_question, index) => String(answers[pageStart + index] || '').trim() !== '');
  const displayQuestions = submitted
    ? questions.map((item, globalIndex) => ({ item, globalIndex }))
    : questions
        .slice(pageStart, pageStart + effectivePageSize)
        .map((item, localIndex) => ({ item, globalIndex: pageStart + localIndex }));

  const isCorrect = (index) =>
    answerNumber(answers[index] || '') !== '' &&
    answerNumber(answers[index]) === answerNumber(questions[index].options[questions[index].answer]);
  const score = questions.reduce((total, _question, index) => total + (isCorrect(index) ? 1 : 0), 0);
  const complete = questions.every((_question, index) => String(answers[index] || '').trim() !== '');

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
          <label className="word-problem-answer">
            {t.quiz.yourAnswer}
            <textarea
              name={`word-problem-${questionIndex}`}
              rows={2}
              value={answers[questionIndex] || ''}
              onChange={(event) => setAnswers((current) => ({ ...current, [questionIndex]: event.target.value }))}
              placeholder={t.quiz.answerPlaceholder}
              className={submitted ? (isCorrect(questionIndex) ? 'is-correct' : 'is-incorrect') : undefined}
            />
            {submitted && (
              <span className="quiz-feedback">
                {isCorrect(questionIndex)
                  ? t.quiz.correct
                  : formatText(t.quiz.notQuiteCorrectAnswer, { answer: item.options[item.answer] })}
              </span>
            )}
          </label>
        </fieldset>
      ))}

      {!submitted ? (
        <div className="quiz-actions">
          <p aria-live="polite">
            {formatText(t.quiz.answeredOf, {
              answered: questions.filter((_q, index) => String(answers[index] || '').trim() !== '').length,
              total: questions.length,
            })}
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
              <span className="quiz-page-indicator">
                {formatText(t.quiz.pageOf, { page: currentPage + 1, total: pageCount })}
              </span>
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
          <h2>{formatText(t.quiz.scoreTitle, { score, total: questions.length })}</h2>
          <p>{score === questions.length ? t.quiz.excellent : t.quiz.retryHint}</p>
          <button className="quiz-button" type="button" onClick={handleRetry}>
            {t.quiz.tryAgain}
          </button>
        </div>
      )}
    </form>
  );
}
