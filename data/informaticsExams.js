import { exam1 } from './informatics/exam-1';
import { exam2 } from './informatics/exam-2';
import { exam3 } from './informatics/exam-3';

export const INFORMATICS_EXAMS = [exam1, exam2, exam3];

export function getInformaticsExamsForGrade(gradeId) {
  return INFORMATICS_EXAMS.map((exam) => ({
    ...exam,
    title: {
      en: `${exam.title.en} — Grade ${gradeId}`,
      vi: `${exam.title.vi} — Lớp ${gradeId}`,
    },
  }));
}

export function getInformaticsExamsForYear(year) {
  return INFORMATICS_EXAMS.map((exam) => ({
    ...exam,
    title: {
      en: `${exam.title.en} — ${year}`,
      vi: `${exam.title.vi} — ${year}`,
    },
  }));
}
