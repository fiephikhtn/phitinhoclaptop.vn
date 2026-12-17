'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '../lang/LanguageProvider';
import { LangValue, formatText } from './LocalizedText';
import { classPath } from '../lang/paths';
import DocumentPopup from './DocumentPopup';

export default function LessonList({ lessons, showClass = false }) {
  const { lang, t } = useLanguage();
  const [openDoc, setOpenDoc] = useState(null);

  return (
    <>
      <ul className="lessons">
        {lessons.map((l, index) => {
          const titleKey = typeof l.title === 'string' ? l.title : (l.title?.en ?? '');
          const hasFile = Boolean(l.file);
          return (
            <li className="lesson" key={`${l.classId ?? ''}-${index}-${titleKey}`}>
              {hasFile ? (
                <button
                  className="lesson-title-btn"
                  onClick={() => setOpenDoc({ title: typeof l.title === 'string' ? l.title : (l.title[lang] ?? titleKey), file: l.file })}
                >
                  <LangValue value={l.title} />
                </button>
              ) : (
                <h3><LangValue value={l.title} /></h3>
              )}
              <p><LangValue value={l.summary} /></p>
              {showClass && <Link className="tag" href={classPath(lang, l.classId)}>{formatText(t.classPage.title, { id: l.classId })}</Link>}
            </li>
          );
        })}
      </ul>
      {openDoc && (
        <DocumentPopup
          isOpen
          onClose={() => setOpenDoc(null)}
          fileUrl={openDoc.file}
          title={openDoc.title}
        />
      )}
    </>
  );
}
