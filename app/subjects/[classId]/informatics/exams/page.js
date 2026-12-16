import { notFound } from 'next/navigation';
import { CLASSES, CLASS_IDS } from '../../../../../data/classes';
import LangText from '../../../../../components/LocalizedText';
import ExamsByYearList from '../../../../../components/ExamsByYearList';
import InfoTip from '../../../../../components/InfoTip';
import LocalizedLink from '../../../../../components/LocalizedLink';

export function generateStaticParams() {
  return CLASS_IDS.map((classId) => ({ classId: String(classId) }));
}

export async function generateMetadata({ params }) {
  const { classId } = await params;
  return { title: `Informatics Mock Exams | Class ${classId} | Technology Class` };
}

export default async function InformaticsExamsPage({ params }) {
  const { classId } = await params;
  const classData = CLASSES[Number(classId)];
  if (!classData?.subjects?.some((subject) => subject.slug === 'informatics')) notFound();

  return (
    <>
      <LangText as="h1" textKey="subjects.examsTitle"><InfoTip textKey="subjects.practiceInfo" labelKey="subjects.practiceInfoLabel" /></LangText>
      <LangText as="h2" textKey="subjects.examsOfEveryYear" />
      <ExamsByYearList currentClassId={Number(classId)} />
      <div className="exams-back-link">
        <LocalizedLink className="tag" to={{ section: 'subject', classId, subjectSlug: 'informatics' }}><LangText textKey="subjects.backToInformatics" /></LocalizedLink>
      </div>
    </>
  );
}
