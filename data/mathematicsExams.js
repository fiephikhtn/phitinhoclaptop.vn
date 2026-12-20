import { exam1 as mathExam1 } from './math/exam-1';
import { exam2 as mathExam2 } from './math/exam-2';
import { exam3 as mathExam3 } from './math/exam-3';
import { exam4 as mathExam4 } from './math/exam-4';
import { exam5 as mathExam5 } from './math/exam-5';
import { exam6 as mathExam6 } from './math/exam-6';
import { exam7 as mathExam7 } from './math/exam-7';
import { MATHEMATICS_QUESTION_SETS } from './math/questions';
import { CLASS_IDS } from './classes';

export const MATHEMATICS_EXAMS = [mathExam1, mathExam2, mathExam3, mathExam4, mathExam5, mathExam6, mathExam7];

export const MATHEMATICS_EXAM_YEARS = [2024, 2025, 2026, new Date().getFullYear()];

// Per-class mock exam lists. Each list belongs to exactly one class and
// covers a specific year, referencing the shared exam catalog by slug.
export const MATHEMATICS_EXAM_LISTS = CLASS_IDS.flatMap((classId) =>
  MATHEMATICS_EXAM_YEARS.map((year) => ({
    classId,
    year,
    exams: MATHEMATICS_EXAMS.map((exam) => exam.slug),
  })),
);

export function getMathematicsQuestionSet(id) {
  return MATHEMATICS_QUESTION_SETS[id] || null;
}

export function getMathematicsVariants(exam) {
  return (exam.questionSets || []).map((id) => ({
    id,
    questions: getMathematicsQuestionSet(id),
  })).filter((variant) => variant.questions);
}

export function pickMathematicsVariant(exam) {
  const variants = getMathematicsVariants(exam);
  return variants[Math.floor(Math.random() * variants.length)];
}

export function getMathematicsVariantForYear(exam, year) {
  const variants = getMathematicsVariants(exam);
  if (!year) return pickMathematicsVariant(exam);
  const yearIndex = exam.years?.[year];
  if (typeof yearIndex === 'number' && variants[yearIndex]) return variants[yearIndex];
  return pickMathematicsVariant(exam);
}

export function getMathematicsExamForGrade(gradeId, examId, { year, randomize = false } = {}) {
  const base = MATHEMATICS_EXAMS.find((exam) => exam.slug === examId);
  if (!base) return null;
  const variant = randomize
    ? pickMathematicsVariant(base)
    : getMathematicsVariantForYear(base, year);
  return {
    slug: base.slug,
    title: {
      en: `${base.title.en} — Grade ${gradeId}`,
      vi: `${base.title.vi} — Lớp ${gradeId}`,
    },
    questions: variant.questions,
  };
}

export function getMathematicsExamsForGrade(gradeId) {
  return MATHEMATICS_EXAMS.map((exam) => ({
    ...exam,
    title: {
      en: `${exam.title.en} — Grade ${gradeId}`,
      vi: `${exam.title.vi} — Lớp ${gradeId}`,
    },
  }));
}

export function getMathematicsExamsForYear(year, classId) {
  const list = MATHEMATICS_EXAM_LISTS.find((l) => l.year === year && l.classId === classId);
  const slugs = list ? list.exams : MATHEMATICS_EXAMS.map((exam) => exam.slug);
  return slugs
    .map((slug) => MATHEMATICS_EXAMS.find((exam) => exam.slug === slug))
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
