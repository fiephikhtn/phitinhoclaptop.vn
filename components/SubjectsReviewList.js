'use client';

import { useLanguage } from '../lang/LanguageProvider';
import CollapsibleLesson from './CollapsibleLesson';

export default function SubjectsReviewList() {
  const { t } = useLanguage();
  const topics = t.subjects?.reviewTopics ?? [];

  return (
    <ul className="lessons">
      {topics.map((topic) => (
        <CollapsibleLesson key={topic.title} title={topic.title}>
          <p>{topic.summary}</p>
        </CollapsibleLesson>
      ))}
    </ul>
  );
}
