import { notFound } from 'next/navigation';
import { CLASSES, CLASS_IDS } from '../../../../../data/classes';
import LangText from '../../../../../components/LocalizedText';
import SubjectsReviewList from '../../../../../components/SubjectsReviewList';
import LocalizedLink from '../../../../../components/LocalizedLink';

export function generateStaticParams() {
  return CLASS_IDS.map((classId) => ({ classId: String(classId) }));
}

export async function generateMetadata({ params }) {
  const { classId } = await params;
  return { title: `Informatics Review | Class ${classId} | Technology Class` };
}

export default async function InformaticsReviewPage({ params }) {
  const { classId } = await params;
  const classData = CLASSES[Number(classId)];
  if (!classData?.subjects?.some((subject) => subject.slug === 'informatics')) notFound();

  return (
    <>
      <LangText as="h1" textKey="subjects.reviewTopicsLink" />
      <SubjectsReviewList />
      <LocalizedLink className="tag" to={{ section: 'subject', classId, subjectSlug: 'informatics' }}><LangText textKey="subjects.backToInformatics" /></LocalizedLink>
    </>
  );
}
