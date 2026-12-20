import { notFound } from 'next/navigation';
import { MultipleChoiceQuiz } from '@/components/HTMLQuiz';
import { CLASSES, CLASS_IDS } from '@/data/classes';
import { INFORMATICS_EXAMS, getInformaticsPaperForGrade, getInformaticsPapersForYear } from '@/data/informaticsExams';
import LangText, { LangValue } from '@/components/LocalizedText';
import InfoTip from '@/components/InfoTip';
import LocalizedLink from '@/components/LocalizedLink';

const EXAM_YEARS = [2024, 2025, 2026, new Date().getFullYear()];

export function generateStaticParams() {
  return CLASS_IDS.flatMap((classId) =>
    EXAM_YEARS.flatMap((year) =>
      getInformaticsPapersForYear(year, classId).map((paper) => ({
        classId: String(classId),
        examId: paper.slug,
        year: String(year),
      })),
    ),
  );
}

export async function generateMetadata({ params }) {
  const { classId, examId } = await params;
  const paper = getInformaticsPapersForYear(new Date().getFullYear(), Number(classId)).find((p) => p.slug === examId);
  const exam = INFORMATICS_EXAMS.find((item) => item.slug === examId) || paper;
  if (!exam) return { title: 'Mock Exam not found | Technology Class' };
  const examTitle = typeof exam.title === 'object' ? exam.title.en : exam.title;
  return { title: `${examTitle} | Class ${classId} | Technology Class` };
}

export default async function InformaticsExamPage({ params }) {
  const { classId, examId, year } = await params;
  const classData = CLASSES[Number(classId)];
  const exam = getInformaticsPaperForGrade(Number(classId), examId, { year: Number(year), randomize: false });
  if (!classData?.subjects?.some((subject) => subject.slug === 'informatics') || !exam) notFound();

  const papers = getInformaticsPapersForYear(Number(year), Number(classId));
  const examIndex = papers.findIndex((item) => item.slug === examId);
  const prevExam = examIndex > 0 ? papers[examIndex - 1] : null;
  const nextExam = examIndex >= 0 && examIndex < papers.length - 1 ? papers[examIndex + 1] : null;

  return (
    <>
      <LangValue as="h1" value={exam.title}><InfoTip textKey="subjects.practiceInfo" labelKey="subjects.practiceInfoLabel" /></LangValue>
      <MultipleChoiceQuiz questions={exam.questions} pageSize={1} showPageIndicator={false} />
      <LocalizedLink className="tag" to={{ section: 'exams', classId, subjectSlug: 'informatics' }}><LangText textKey="subjects.backToMockExams" /></LocalizedLink>
      {(prevExam || nextExam) && (
        <nav className="exam-paging" aria-label="Mock exams">
          {prevExam ? (
            <LocalizedLink className="tag" to={{ section: 'exam', classId, subjectSlug: 'informatics', examId: prevExam.slug }}>
              <LangText textKey="subjects.prevExam" />: <LangValue value={prevExam.title} />
            </LocalizedLink>
          ) : (
            <span />
          )}
          {nextExam && (
            <LocalizedLink className="tag" to={{ section: 'exam', classId, subjectSlug: 'informatics', examId: nextExam.slug }}>
              <LangText textKey="subjects.nextExam" />: <LangValue value={nextExam.title} />
            </LocalizedLink>
          )}
        </nav>
      )}
    </>
  );
}
