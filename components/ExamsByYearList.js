'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '../lang/LanguageProvider';
import { formatText, LangValue } from './LocalizedText';
import CollapsibleLesson from './CollapsibleLesson';
import { getInformaticsPapersForYear } from '../data/informaticsExams';
import { examPath } from '../lang/paths';

const MAX_YEARS = 5;

function PagedExamLinks({ classId, year, pageSize = 2 }) {
  const { lang, t } = useLanguage();
  const [page, setPage] = useState(0);
  const papers = getInformaticsPapersForYear(year, classId);
  const pageCount = Math.max(1, Math.ceil(papers.length / pageSize));
  const currentPage = Math.min(page, pageCount - 1);
  const visiblePapers = papers.slice(currentPage * pageSize, (currentPage + 1) * pageSize);

  // Every link stays within the current class route: {classId}/tin-hoc/thi-thu/{paperSlug}/{year}/
  const paperHref = (paperSlug) => `${examPath(lang, classId, 'informatics', paperSlug)}${year}/`;

  return (
    <>
      <ul className="lessons">
        {visiblePapers.map((paper) => (
          <li className="lesson" key={paper.slug}>
            <Link className="subject-link" href={paperHref(paper.slug)}>
              <LangValue value={paper.title} />
            </Link>
          </li>
        ))}
      </ul>
      {pageCount > 1 && (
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
          <button
            className="quiz-button"
            type="button"
            disabled={currentPage >= pageCount - 1}
            onClick={() => setPage((current) => Math.min(pageCount - 1, current + 1))}
          >
            {t.quiz.next}
          </button>
        </div>
      )}
    </>
  );
}

export default function ExamsByYearList({ currentClassId }) {
  const { t } = useLanguage();
  const [showAllYears, setShowAllYears] = useState(false);
  const currentYear = new Date().getFullYear();
  const allYears = Array.from({ length: MAX_YEARS }, (_value, index) => currentYear - index);
  const visibleYears = showAllYears ? allYears : allYears.slice(0, 3);

  return (
    <>
      <ul className="lessons">
        {visibleYears.map((year) => (
          <CollapsibleLesson
            key={year}
            title={String(year)}
            defaultOpen={year === currentYear}
          >
            <PagedExamLinks classId={currentClassId} year={year} pageSize={2} />
          </CollapsibleLesson>
        ))}
      </ul>
      {allYears.length > 3 && (
        <div className="exams-view-more">
          <button
            className="quiz-button"
            type="button"
            aria-expanded={showAllYears}
            onClick={() => setShowAllYears((current) => !current)}
          >
            {showAllYears ? t.subjects.showLess : t.subjects.viewMore}
          </button>
        </div>
      )}
    </>
  );
}
