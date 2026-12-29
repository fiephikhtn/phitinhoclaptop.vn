// Localized URL segments. Canonical keys are the English words;
// Vietnamese routes use the `vi` equivalents (e.g. /chu-de/3/tin-hoc/thi-thu/).
const SEGMENT_MAP = {
  subjects: { en: 'subjects', vi: 'chu-de' },
  class: { en: 'class', vi: 'lop' },
  quiz: { en: 'quiz', vi: 'kiem-tra' },
  contact: { en: 'contact', vi: 'lien-he' },
  search: { en: 'search', vi: 'tim-kiem' },
  student: { en: 'student', vi: 'hoc-sinh' },
  login: { en: 'login', vi: 'dang-nhap' },
  register: { en: 'register', vi: 'dang-ky' },
  profile: { en: 'profile', vi: 'thong-tin' },
  sale: { en: 'sale', vi: 'ban-hang' },
  laptops: { en: 'laptops', vi: 'laptop' },
  devices: { en: 'devices', vi: 'thiet-bi' },
  categories: { en: 'categories', vi: 'danh-muc' },
  mathematics: { en: 'mathematics', vi: 'toan' },
  informatics: { en: 'informatics', vi: 'tin-hoc' },
  english: { en: 'english', vi: 'tieng-anh' },
  exams: { en: 'exams', vi: 'thi-thu' },
  review: { en: 'review', vi: 'on-tap' },
  aiBeginner: { en: 'ai-agent-for-beginer', vi: 'ai-agent-for-beginer' },
  demoAgentCourse: { en: 'demo-agent-course', vi: 'demo-agent-course' },
  aiBuildAutogen: { en: 'ai-build-autogen', vi: 'ai-build-autogen' },
};

const SUBJECT_SLUGS = ['mathematics', 'informatics', 'english'];

export function normalizeLang(lang) {
  return lang === 'en' ? 'en' : 'vi';
}

export function segment(lang, key) {
  const entry = SEGMENT_MAP[key];
  if (!entry) return key;
  return entry[normalizeLang(lang)];
}

// Map an EN or VI subject slug segment back to the canonical EN slug.
export function canonicalSubjectSlug(slug) {
  for (const key of SUBJECT_SLUGS) {
    const entry = SEGMENT_MAP[key];
    if (slug === entry.en || slug === entry.vi) return key;
  }
  return null;
}

// Map any EN/VI route segment back to its canonical (EN) key.
export function canonicalSegment(value) {
  for (const [key, entry] of Object.entries(SEGMENT_MAP)) {
    if (value === entry.en || value === entry.vi) return key;
  }
  return value;
}

export function classPath(lang, id) {
  const base = `/${segment(lang, 'class')}/`;
  return id == null ? base : `${base}${id}/`;
}

export function subjectPath(lang, classId, subjectSlug) {
  return `/${segment(lang, 'subjects')}/${classId}/${segment(lang, subjectSlug)}/`;
}

export function examsPath(lang, classId, subjectSlug) {
  return `${subjectPath(lang, classId, subjectSlug)}${segment(lang, 'exams')}/`;
}

export function examPath(lang, classId, subjectSlug, examId) {
  return `${examsPath(lang, classId, subjectSlug)}${examId}/`;
}

export function reviewPath(lang, classId) {
  return `/${segment(lang, 'subjects')}/${classId}/${segment(lang, 'informatics')}/${segment(lang, 'review')}/`;
}

export function simplePath(lang, key) {
  return `/${segment(lang, key)}/`;
}

export function studentPath(lang, page) {
  return `/${segment(lang, 'student')}/${segment(lang, page)}/`;
}

export function salePath(lang, kind) {
  return `/${segment(lang, 'sale')}/${segment(lang, kind)}/`;
}

// True when the pathname belongs to the given class in either language tree.
export function isClassAreaPath(pathname, classId) {
  return (
    pathname === `/class/${classId}` ||
    pathname.startsWith(`/class/${classId}/`) ||
    pathname === `/lop/${classId}` ||
    pathname.startsWith(`/lop/${classId}/`) ||
    pathname.startsWith(`/subjects/${classId}/`) ||
    pathname.startsWith(`/chu-de/${classId}/`)
  );
}

// True when the pathname starts with the localized segment in either language.
export function startsWithSegment(pathname, key) {
  return (
    pathname.startsWith(`/${segment('en', key)}/`) ||
    pathname.startsWith(`/${segment('vi', key)}/`)
  );
}

export function buildPath(lang, target = {}) {
  const { section, classId, subjectSlug, examId, page, kind } = target;
  switch (section) {
    case 'home':
      return '/';
    case 'classList':
      return classPath(lang);
    case 'class':
      return classPath(lang, classId);
    case 'subject':
      return subjectPath(lang, classId, subjectSlug);
    case 'exams':
      return examsPath(lang, classId, subjectSlug);
    case 'exam':
      return examPath(lang, classId, subjectSlug, examId);
    case 'review':
      return reviewPath(lang, classId);
    case 'quiz':
      return simplePath(lang, 'quiz');
    case 'contact':
      return simplePath(lang, 'contact');
    case 'search':
      return simplePath(lang, 'search');
    case 'student':
      return studentPath(lang, page);
    case 'sale':
      return salePath(lang, kind);
    default:
      return '/';
  }
}
