import { exam1 } from './exam-1';
import { exam2 } from './exam-2';
import { exam3 } from './exam-3';
import { exam4 } from './exam-4';
import { exam5 } from './exam-5';
import { exam6 } from './exam-6';
import { exam7 } from './exam-7';

export const INFORMATICS_EXAM_CATALOG = [exam1, exam2, exam3, exam4, exam5, exam6, exam7];

export const INFORMATICS_EXAM_YEARS = [2024, 2025, 2026, new Date().getFullYear()];

// Multiple exam papers per class per year. Each paper reuses a catalog exam's
// year-specific question variant but gets a class-specific slug so every class
// has its own set of papers, organized by year.
export function getInformaticsPapersForYear(year, classId) {
  const papers = [];
  INFORMATICS_EXAM_CATALOG.forEach((exam, examIndex) => {
    const variantIndex = exam.years?.[year] ?? 0;
    // First paper: the exam's default variant for this year.
    papers.push({
      slug: `${exam.slug}-c${classId}-y${year}-a`,
      examSlug: exam.slug,
      examIndex,
      variantIndex,
      title: exam.title,
      year,
      classId,
    });
    // Second paper: a different variant of the same exam for the same class/year.
    const altIndex = exam.years?.[year] === 0 ? 1 : 0;
    papers.push({
      slug: `${exam.slug}-c${classId}-y${year}-b`,
      examSlug: exam.slug,
      examIndex,
      variantIndex: altIndex,
      title: exam.title,
      year,
      classId,
    });
  });
  return papers;
}
