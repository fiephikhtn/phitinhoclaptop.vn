'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '../lang/LanguageProvider';
import { HomeNavIcon } from './NavIcons';
import {
  canonicalSegment,
  canonicalSubjectSlug,
  classPath,
  examPath,
  examsPath,
  reviewPath,
  salePath,
  simplePath,
  studentPath,
  subjectPath,
} from '../lang/paths';
import { SUBJECTS } from '../data/subjects';
import { INFORMATICS_EXAMS, getInformaticsExamsForGrade } from '../data/informaticsExams';
import { MATHEMATICS_EXAMS, getMathematicsExamsForGrade } from '../data/mathematicsExams';

function decodeSegment(segment) {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

function labelFor(segment, index, segments, nav, segmentLabels, lang) {
  const canonical = canonicalSegment(segment);
  const root = canonicalSegment(segments[0]);

  if ((root === 'class' || root === 'subjects') && index === 1) {
    return `${nav.class} ${segment}`;
  }

  const subjectSlug = canonicalSubjectSlug(segment);
  const subject = subjectSlug ? SUBJECTS.find((item) => item.slug === subjectSlug) : undefined;
  if (subject) return typeof subject.name === 'object' ? (subject.name[lang] ?? subject.name.vi ?? subject.name.en) : subject.name;

  const gradeId = root === 'subjects' ? Number(segments[1]) : NaN;
  const isMathematicsPath = segments.some((item) => canonicalSegment(item) === 'mathematics');
  const exam = isMathematicsPath
    ? (Number.isFinite(gradeId) && getMathematicsExamsForGrade(gradeId).find((item) => item.slug === segment)) ||
      MATHEMATICS_EXAMS.find((item) => item.slug === segment)
    : (Number.isFinite(gradeId) && getInformaticsExamsForGrade(gradeId).find((item) => item.slug === segment)) ||
      INFORMATICS_EXAMS.find((item) => item.slug === segment);
  if (exam) return typeof exam.title === 'object' ? (exam.title[lang] ?? exam.title.vi ?? exam.title.en) : exam.title;

  if (segmentLabels[canonical]) return segmentLabels[canonical];

  const text = segment.replace(/-/g, ' ');
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function hrefFor(index, segments, lang) {
  const canon = segments.slice(0, index + 1).map(canonicalSegment);

  if (canon[0] === 'subjects') {
    if (canon.length <= 2) {
      return classPath(lang);
    }
    const subjectSlug = canonicalSubjectSlug(segments[2]) ?? canon[2];
    if (canon.length === 3) {
      return subjectPath(lang, canon[1], subjectSlug);
    }
    if (canon[3] === 'exams') {
      return canon.length === 4
        ? examsPath(lang, canon[1], subjectSlug)
        : examPath(lang, canon[1], subjectSlug, canon[4]);
    }
    if (canon[3] === 'review') {
      return reviewPath(lang, canon[1]);
    }
    return subjectPath(lang, canon[1], subjectSlug);
  }

  if (canon[0] === 'class') {
    return classPath(lang);
  }

  if (canon.length === 1 && ['sale', 'student'].includes(canon[0])) {
    return null;
  }

  if (canon[0] === 'sale') {
    return salePath(lang, canon[1]);
  }

  if (canon[0] === 'student') {
    return studentPath(lang, canon[1]);
  }

  if (canon.length === 1) {
    return simplePath(lang, canon[0]);
  }

  return `/${segments.slice(0, index + 1).join('/')}/`;
}

export default function Breadcrumbs() {
  const path = usePathname();
  const { t, lang } = useLanguage();
  const segmentLabels = {
    class: t.nav.class,
    contact: t.nav.contact,
    search: t.nav.search,
    sale: t.nav.sale,
    laptops: t.nav.laptops,
    devices: t.nav.devices,
    student: t.nav.student,
    login: t.nav.login,
    register: t.nav.register,
    exams: t.nav.exams,
    review: t.nav.review,
  };
  const segments = path.split('/').filter(Boolean).map(decodeSegment);

  if (segments.length === 0) return null;

  const trail = segments
    .map((segment, index) => ({ segment, index }))
    .filter(({ index }) => !(canonicalSegment(segments[0]) === 'subjects' && index === 0));

  return (
    <nav className="breadcrumbs" aria-label={t.breadcrumb}>
      <ol>
        <li>
          <Link href="/" aria-label={t.nav.home}>
            <HomeNavIcon />
            {t.nav.home}
          </Link>
        </li>
        {trail.map(({ segment, index }, position) => {
          const isLast = position === trail.length - 1;
          const href = hrefFor(index, segments, lang);
          const label = labelFor(segment, index, segments, t.nav, segmentLabels, lang);

          return (
            <li key={index}>
              {isLast || !href ? (
                <span aria-current={isLast ? 'page' : undefined}>{label}</span>
              ) : (
                <Link href={href}>{label}</Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
