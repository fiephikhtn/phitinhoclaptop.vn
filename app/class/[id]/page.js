import { notFound } from 'next/navigation';
import { CLASSES, CLASS_IDS } from '../../../data/classes';
import { STUDENT_IDS_BY_CLASS } from '../../../data/students';
import LessonList from '../../../components/LessonList';
import LangText, { LangValue } from '../../../components/LocalizedText';
import LocalizedLink from '../../../components/LocalizedLink';
import '@/app/styles/home.css';

export function generateStaticParams() {
  return CLASS_IDS.map((n) => ({ id: String(n) }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  return { title: `Class ${id} | Technology Class` };
}

export default async function ClassPage({ params }) {
  const { id } = await params;
  const c = CLASSES[Number(id)];
  if (!c) notFound();
  const studentIds = STUDENT_IDS_BY_CLASS[Number(id)] ?? [];
  return (
    <>
      <LangText as="h1" textKey="classPage.title" values={{ id }} />
      {c.subjects && (
        <section aria-labelledby="subjects-heading">
          {/*<h2 id="subjects-heading">Subjects</h2>*/}
          <ul className="lessons">
            {c.subjects.map((subject) => (
              <li className="lesson" key={subject.slug}>
                <LocalizedLink className="subject-link" to={{ section: 'subject', classId: id, subjectSlug: subject.slug }}><LangValue value={subject.name} /></LocalizedLink>
              </li>
            ))}
          </ul>
        </section>
      )}
      <LessonList lessons={c.lessons} />
      <section className="student-roster" aria-labelledby="student-roster-heading">
        <LangText as="h2" id="student-roster-heading" textKey="classPage.studentList" />
        {studentIds.length > 0 ? (
          <ul className="student-list">
            {studentIds.map((studentId) => (
              <li className="student-list-item" key={studentId}>{studentId}</li>
            ))}
          </ul>
        ) : (
          <LangText as="p" className="empty" textKey="classPage.noStudents" />
        )}
      </section>
    </>
  );
}
