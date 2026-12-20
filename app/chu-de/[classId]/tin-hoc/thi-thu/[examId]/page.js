import { notFound } from 'next/navigation';
import { MultipleChoiceQuiz } from '@/components/HTMLQuiz';
import { CLASSES, CLASS_IDS } from '@/data/classes';
import { INFORMATICS_EXAMS, getInformaticsExamForGrade, getInformaticsExamsForGrade } from '@/data/informaticsExams';
import LangText, { LangValue } from '@/components/LocalizedText';
import InfoTip from '@/components/InfoTip';
import LocalizedLink from '@/components/LocalizedLink';

export function generateStaticParams() {
  return CLASS_IDS.flatMap((classId) =>
    INFORMATICS_EXAMS.map((exam) => ({ classId: String(classId), examId: exam.slug })),
  );
}

export async function generateMetadata({ params }) {
  const { classId, examId } = await params;
  const exam = getInformaticsExamsForGrade(Number(classId)).find((item) => item.slug === examId);
  if (!exam) return { title: 'Mock Exam not found | Technology Class' };
  const examTitle = typeof exam.title === 'object' ? exam.title.en : exam.title;
  return { title: `${examTitle} | Class ${classId} | Technology Class` };
}

export default async function InformaticsExamPage({ params }) {
  const { classId, examId } = await params;
  const classData = CLASSES[Number(classId)];
  // Fallback route without a year: use the first variant so the page stays static.
  const exam = getInformaticsExamForGrade(Number(classId), examId, { randomize: false });
  if (!classData?.subjects?.some((subject) => subject.slug === 'informatics') || !exam) notFound();

  const examsForGrade = getInformaticsExamsForGrade(Number(classId));

  const examIndex = examsForGrade.findIndex((item) => item.slug === examId);
  const prevExam = examIndex > 0 ? examsForGrade[examIndex - 1] : null;
  const nextExam = examIndex >= 0 && examIndex < examsForGrade.length - 1 ? examsForGrade[examIndex + 1] : null;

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
