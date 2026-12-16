import { notFound } from 'next/navigation';
import { CLASSES, CLASS_IDS } from '../../../../../data/classes';
import LangText from '../../../../../components/LocalizedText';
import MathematicsExamsByYearList from '../../../../../components/MathematicsExamsByYearList';
import LocalizedLink from '../../../../../components/LocalizedLink';

export function generateStaticParams() {
  return CLASS_IDS.map((classId) => ({ classId: String(classId) }));
}

export async function generateMetadata({ params }) {
  const { classId } = await params;
  return { title: `Mathematics Mock Exams | Class ${classId} | Technology Class` };
}

export default async function MathematicsExamsPage({ params }) {
  const { classId } = await params;
  const classData = CLASSES[Number(classId)];
  if (!classData?.subjects?.some((subject) => subject.slug === 'mathematics')) notFound();

  return (
    <>
      <LangText as="h1" textKey="subjects.mathematicsExamsTitle" />
      <LangText as="h2" textKey="subjects.examsOfEveryYear" />
      <MathematicsExamsByYearList currentClassId={Number(classId)} />
      <div className="exams-back-link">
        <LocalizedLink className="tag" to={{ section: 'subject', classId, subjectSlug: 'mathematics' }}><LangText textKey="subjects.backToMathematics" /></LocalizedLink>
      </div>
    </>
  );
}
