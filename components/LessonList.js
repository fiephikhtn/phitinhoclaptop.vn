'use client';

import Link from 'next/link';
import { useLanguage } from '../lang/LanguageProvider';
import { LangValue, formatText } from './LocalizedText';
import { classPath } from '../lang/paths';

export default function LessonList({ lessons, showClass = false }) {
  const { lang, t } = useLanguage();
  return (
    <ul className="lessons">
      {lessons.map((l, index) => {
        const titleKey = typeof l.title === 'string' ? l.title : (l.title?.en ?? '');
        return (
          <li className="lesson" key={`${l.classId ?? ''}-${index}-${titleKey}`}>
            <h3><LangValue value={l.title} /></h3>
            <p><LangValue value={l.summary} /></p>
            {showClass && <Link className="tag" href={classPath(lang, l.classId)}>{formatText(t.classPage.title, { id: l.classId })}</Link>}
          </li>
        );
      })}
    </ul>
  );
}
