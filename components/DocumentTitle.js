'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useLanguage } from '../lang/LanguageProvider';
import { canonicalSegment, canonicalSubjectSlug } from '../lang/paths';
import { formatText } from './LocalizedText';
import { SUBJECTS } from '../data/subjects';
import { INFORMATICS_EXAMS, getInformaticsExamsForGrade } from '../data/informaticsExams';
import { MATHEMATICS_EXAMS, getMathematicsExamsForGrade } from '../data/mathematicsExams';

function localizedText(value, lang) {
  if (value == null) return '';
  if (typeof value === 'object') return value[lang] ?? value.vi ?? value.en ?? '';
  return String(value);
}

function decodeSegment(segment) {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

function examTitleText(slug, classId, isMathematics, lang) {
  const gradeId = Number(classId);
  const byGrade = Number.isFinite(gradeId)
    ? (isMathematics ? getMathematicsExamsForGrade(gradeId) : getInformaticsExamsForGrade(gradeId)).find((item) => item.slug === slug)
    : undefined;
  const exam = byGrade || (isMathematics ? MATHEMATICS_EXAMS : INFORMATICS_EXAMS).find((item) => item.slug === slug);
  return exam ? localizedText(exam.title, lang) : slug;
}

function titleForPath(pathname, lang, t) {
  const pt = t.pageTitle;
  if (!pt) return null;

  const segments = pathname.split('/').filter(Boolean).map(decodeSegment);
  const canon = segments.map(canonicalSegment);
  const withSuffix = (value) => `${value}${pt.suffix}`;

  if (segments.length === 0) return pt.site;

  const [root, second, , fourth] = canon;

  if (root === 'class') {
    return segments.length === 1
      ? withSuffix(pt.classes)
      : withSuffix(formatText(pt.classDetail, { id: segments[1] }));
  }

  if (root === 'subjects') {
    const classId = segments[1];
    if (segments.length <= 2) {
      return withSuffix(formatText(pt.classDetail, { id: classId }));
    }

    const subjectSlug = canonicalSubjectSlug(segments[2]);
    const isMathematics = subjectSlug === 'mathematics';
    const subject = SUBJECTS.find((item) => item.slug === subjectSlug);
    const subjectName = subject ? localizedText(subject.name, lang) : segments[2];

    if (fourth === 'exams') {
      if (segments.length === 4) {
        const template = isMathematics ? pt.mathematicsExams : pt.informaticsExams;
        return withSuffix(formatText(template, { classId }));
      }
      const examTitle = examTitleText(segments[4], classId, isMathematics, lang);
      return withSuffix(formatText(pt.exam, { exam: examTitle, classId }));
    }

    if (fourth === 'review') {
      return withSuffix(formatText(pt.review, { classId }));
    }

    return withSuffix(formatText(pt.subject, { subject: subjectName, classId }));
  }

  if (root === 'quiz') return withSuffix(pt.quiz);
  if (root === 'contact') return withSuffix(pt.contact);
  if (root === 'search') return withSuffix(pt.search);

  if (root === 'student') {
    if (second === 'login') return withSuffix(pt.login);
    if (second === 'register') return withSuffix(pt.register);
    return null;
  }

  if (root === 'sale') {
    if (second === 'laptops') return withSuffix(pt.laptops);
    if (second === 'devices') return withSuffix(pt.devices);
    return null;
  }

  return null;
}

export default function DocumentTitle() {
  const pathname = usePathname();
  const { lang, t } = useLanguage();

  useEffect(() => {
    if (!pathname) return;
    const title = titleForPath(pathname, lang, t);
    if (title) document.title = title;
  }, [pathname, lang, t]);

  return null;
}
