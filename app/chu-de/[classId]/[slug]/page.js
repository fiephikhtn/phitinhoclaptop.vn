import { notFound } from 'next/navigation';
import { MultipleChoiceQuiz } from '../../../../components/HTMLQuiz';
import { CLASSES, CLASS_IDS } from '../../../../data/classes';
import { getInformaticsQuestionsForClass } from '../../../../data/informaticsQuestions';
import {
  MATHEMATICS_TOPICS_BY_CLASS,
  MATHEMATICS_QUESTIONS_BY_CLASS,
  MATHEMATICS_WORD_PROBLEMS_BY_CLASS,
} from '../../../../data/mathematicsByClass';
import WordProblemQuiz from '../../../../components/WordProblemQuiz';
import { ENGLISH_TOPICS_BY_CLASS, ENGLISH_QUESTIONS_BY_CLASS } from '../../../../data/englishByClass';
import LangText, { LangValue } from '../../../../components/LocalizedText';
import CollapsibleLesson from '../../../../components/CollapsibleLesson';
import InfoTip from '../../../../components/InfoTip';
import LocalizedLink from '../../../../components/LocalizedLink';
import { canonicalSubjectSlug, segment } from '../../../../lang/paths';
import '@/app/styles/home.css';
import '@/app/styles/quiz.css';

export function generateStaticParams() {
  return CLASS_IDS.flatMap((id) =>
    (CLASSES[id].subjects ?? []).map(({ slug }) => ({ classId: String(id), slug: segment('vi', slug) })),
  );
}

export async function generateMetadata({ params }) {
  const { classId, slug } = await params;
  const canonicalSlug = canonicalSubjectSlug(slug) ?? slug;
  const subject = CLASSES[Number(classId)]?.subjects?.find((item) => item.slug === canonicalSlug);
  if (!subject) return { title: 'Subject not found | Technology Class' };
  const subjectName = typeof subject.name === 'object' ? subject.name.en : subject.name;
  return { title: `${subjectName} | Class ${classId} | Technology Class` };
}

export default async function ClassSubjectPage({ params }) {
  const { classId, slug } = await params;
  const canonicalSlug = canonicalSubjectSlug(slug) ?? slug;
  const subject = CLASSES[Number(classId)]?.subjects?.find((item) => item.slug === canonicalSlug);
  if (!subject) notFound();

  const mathematicsTopics = MATHEMATICS_TOPICS_BY_CLASS[Number(classId)];
  const mathematicsQuestions = MATHEMATICS_QUESTIONS_BY_CLASS[Number(classId)];
  const mathematicsWordProblems = MATHEMATICS_WORD_PROBLEMS_BY_CLASS[Number(classId)];
  const englishTopics = ENGLISH_TOPICS_BY_CLASS[Number(classId)];
  const englishQuestions = ENGLISH_QUESTIONS_BY_CLASS[Number(classId)];

  return (
    <>
      <LangValue as="h1" value={subject.name} />
      {subject.slug === 'informatics' && (
        <>
          <section aria-labelledby="study-practice-heading">
            <LangText as="h2" id="study-practice-heading" textKey="subjects.studyPractice" />
            <ul className="lessons">
              <li className="lesson">
                <LocalizedLink className="subject-link" to={{ section: 'review', classId }}>
                  <LangText textKey="subjects.reviewTopicsLink" />
                </LocalizedLink>
              </li>
              <li className="lesson">
                <LocalizedLink className="subject-link" to={{ section: 'exams', classId, subjectSlug: 'informatics' }}>
                  <LangText textKey="nav.exams" />
                </LocalizedLink>
              </li>
            </ul>
          </section>
          <CollapsibleLesson listItem={false} title={<><LangText textKey="subjects.informaticsQuiz" /><InfoTip textKey="subjects.practiceInfo" labelKey="subjects.practiceInfoLabel" /></>}>
            <LangText as="p" textKey="subjects.informaticsQuizHint" />
            <MultipleChoiceQuiz questions={getInformaticsQuestionsForClass(classId)} pageSize={1} />
          </CollapsibleLesson>
        </>
      )}
      {subject.slug === 'mathematics' && mathematicsTopics && (
        <>
          <section aria-labelledby="mathematics-study-heading">
            <LangText as="h2" id="mathematics-study-heading" textKey="subjects.studyPractice" />
            <ul className="lessons">
              <li className="lesson">
                <LocalizedLink className="subject-link" to={{ section: 'exams', classId, subjectSlug: 'mathematics' }}>
                  <LangText textKey="nav.exams" />
                </LocalizedLink>
              </li>
              {mathematicsTopics.map((topic) => (
                <CollapsibleLesson key={topic.title} title={topic.title}>
                  <p>{topic.summary}</p>
                </CollapsibleLesson>
              ))}
            </ul>
          </section>
          <CollapsibleLesson listItem={false} title={<LangText textKey="subjects.mathematicsQuizTitle" />}>
            <LangText as="p" textKey="subjects.mathematicsQuizHint" />
            <MultipleChoiceQuiz questions={mathematicsQuestions} pageSize={1} />
          </CollapsibleLesson>
          {mathematicsWordProblems && (
            <CollapsibleLesson listItem={false} title={<LangText textKey="subjects.mathematicsWordProblemsTitle" />}>
              <LangText as="p" textKey="subjects.mathematicsWordProblemsHint" />
              <WordProblemQuiz questions={mathematicsWordProblems} pageSize={1} />
            </CollapsibleLesson>
          )}
        </>
      )}
      {subject.slug === 'english' && englishTopics && englishQuestions && (
        <>
          <section aria-labelledby="english-study-heading">
            <LangText as="h2" id="english-study-heading" textKey="subjects.studyPractice" />
            <ul className="lessons">
              {englishTopics.map((topic) => (
                <CollapsibleLesson key={topic.title.en} title={<LangValue value={topic.title} />}>
                  <p><LangValue value={topic.summary} /></p>
                </CollapsibleLesson>
              ))}
            </ul>
          </section>
          <CollapsibleLesson listItem={false} title={<LangText textKey="subjects.englishQuizTitle" />}>
            <LangText as="p" textKey="subjects.englishQuizHint" />
            <MultipleChoiceQuiz questions={englishQuestions} pageSize={1} />
          </CollapsibleLesson>
        </>
      )}
      <LocalizedLink className="tag" to={{ section: 'class', classId }}><LangText textKey="subjects.backToClass" values={{ classId }} /></LocalizedLink>
    </>
  );
}
