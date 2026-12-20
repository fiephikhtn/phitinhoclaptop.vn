import { exam1 } from './informatics/exam-1';
import { exam2 } from './informatics/exam-2';
import { exam3 } from './informatics/exam-3';
import { exam4 } from './informatics/exam-4';
import { exam5 } from './informatics/exam-5';
import { exam6 } from './informatics/exam-6';
import { exam7 } from './informatics/exam-7';
import { INFORMATICS_QUESTION_SETS } from './informatics/questions';
import { CLASS_IDS } from './classes';
import { getInformaticsPapersForYear as buildInformaticsPapers } from './informatics/examPapers';

export const INFORMATICS_EXAMS = [exam1, exam2, exam3, exam4, exam5, exam6, exam7];

export const INFORMATICS_EXAM_YEARS = [2024, 2025, 2026, new Date().getFullYear()];

// Per-class mock exam lists. Each list belongs to exactly one class and
// covers a specific year, referencing the shared exam catalog by slug.
export const INFORMATICS_EXAM_LISTS = CLASS_IDS.flatMap((classId) =>
  INFORMATICS_EXAM_YEARS.map((year) => ({
    classId,
    year,
    exams: INFORMATICS_EXAMS.map((exam) => exam.slug),
  })),
);

// Multiple exam papers per class per year (see informatics/examPapers.js).
export function getInformaticsPapersForYear(year, classId) {
  return buildInformaticsPapers(year, classId);
}

export function getInformaticsPaperForGrade(classId, paperSlug, { year, randomize = false } = {}) {
  const papers = getInformaticsPapersForYear(year, classId);
  const paper = papers.find((p) => p.slug === paperSlug);
  if (!paper) return null;
  const exam = INFORMATICS_EXAMS.find((e) => e.slug === paper.examSlug);
  if (!exam) return null;
  const variants = getInformaticsVariants(exam);
  const variant = variants[paper.variantIndex] || (randomize ? pickInformaticsVariant(exam) : variants[0]);
  if (!variant) return null;
  return {
    slug: paper.slug,
    examSlug: exam.slug,
    title: {
      en: `${exam.title.en} — Grade ${classId}`,
      vi: `${exam.title.vi} — Lớp ${classId}`,
    },
    questions: variant.questions,
  };
}

export function getInformaticsQuestionSet(id) {
  return INFORMATICS_QUESTION_SETS[id] || null;
}

export function getInformaticsVariants(exam) {
  return (exam.questionSets || []).map((id) => ({
    id,
    questions: getInformaticsQuestionSet(id),
  })).filter((variant) => variant.questions);
}

export function pickInformaticsVariant(exam) {
  const variants = getInformaticsVariants(exam);
  return variants[Math.floor(Math.random() * variants.length)];
}

export function getInformaticsVariantForYear(exam, year) {
  const variants = getInformaticsVariants(exam);
  if (!year) return pickInformaticsVariant(exam);
  const yearIndex = exam.years?.[year];
  if (typeof yearIndex === 'number' && variants[yearIndex]) return variants[yearIndex];
  return pickInformaticsVariant(exam);
}

export function getInformaticsExamsForYear(year, classId) {
  const list = INFORMATICS_EXAM_LISTS.find((l) => l.year === year && l.classId === classId);
  const slugs = list ? list.exams : INFORMATICS_EXAMS.map((exam) => exam.slug);
  return slugs
    .map((slug) => INFORMATICS_EXAMS.find((exam) => exam.slug === slug))
    .filter(Boolean)
    .map((exam) => ({
      slug: exam.slug,
      title: {
        en: `${exam.title.en} — ${year}`,
        vi: `${exam.title.vi} — ${year}`,
      },
      years: exam.years,
      questionSets: exam.questionSets,
    }));
}

export function getInformaticsExamForGrade(gradeId, examId, { year, randomize = false, classId = gradeId } = {}) {
  const base = INFORMATICS_EXAMS.find((exam) => exam.slug === examId);
  if (!base) return null;
  const variant = randomize
    ? pickInformaticsVariant(base)
    : getInformaticsVariantForYear(base, year);
  return {
    slug: base.slug,
    title: {
      en: `${base.title.en} — Grade ${gradeId}`,
      vi: `${base.title.vi} — Lớp ${gradeId}`,
    },
    questions: variant.questions,
  };
}

export function getInformaticsExamsForGrade(gradeId) {
  return INFORMATICS_EXAMS.map((exam) => ({
    ...exam,
    title: {
      en: `${exam.title.en} — Grade ${gradeId}`,
      vi: `${exam.title.vi} — Lớp ${gradeId}`,
    },
  }));
}
