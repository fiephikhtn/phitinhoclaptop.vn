const exam1En = [
  { question: '12 + 7 = ?', options: ['18', '19', '20'], answer: 1 },
  { question: '15 - 6 = ?', options: ['9', '8', '6'], answer: 0 },
  { question: '3 x 4 = ?', options: ['11', '14', '12'], answer: 2 },
  { question: '20 : 5 = ?', options: ['3', '5', '4'], answer: 2 },
  { question: 'Which number is greater?', options: ['7', '9', '5'], answer: 1 },
];

const exam1Vi = [
  { question: '12 + 7 = ?', options: ['18', '19', '20'], answer: 1 },
  { question: '15 - 6 = ?', options: ['9', '8', '6'], answer: 0 },
  { question: '3 x 4 = ?', options: ['11', '14', '12'], answer: 2 },
  { question: '20 : 5 = ?', options: ['3', '5', '4'], answer: 2 },
  { question: 'Số nào lớn hơn?', options: ['7', '9', '5'], answer: 1 },
];

const exam2En = [
  { question: '1/2 + 1/4 = ?', options: ['1/2', '3/4', '2/6'], answer: 1 },
  { question: 'Which round ten comes after 40?', options: ['30', '60', '50'], answer: 2 },
  { question: '5 x 6 = ?', options: ['30', '25', '35'], answer: 0 },
  { question: '18 : 3 = ?', options: ['5', '7', '6'], answer: 2 },
  { question: 'Which fraction is greater than 1/2?', options: ['3/4', '1/3', '1/4'], answer: 0 },
];

const exam2Vi = [
  { question: '1/2 + 1/4 = ?', options: ['1/2', '3/4', '2/6'], answer: 1 },
  { question: 'Số tròn chục liền sau 40 là số nào?', options: ['30', '60', '50'], answer: 2 },
  { question: '5 x 6 = ?', options: ['30', '25', '35'], answer: 0 },
  { question: '18 : 3 = ?', options: ['5', '7', '6'], answer: 2 },
  { question: 'Phân số nào lớn hơn 1/2?', options: ['3/4', '1/3', '1/4'], answer: 0 },
];

const exam3En = [
  { question: 'How many sides does a triangle have?', options: ['3', '4', '5'], answer: 0 },
  { question: '1 hour = how many minutes?', options: ['30 minutes', '100 minutes', '60 minutes'], answer: 2 },
  { question: 'What is the perimeter of a square with side 5 cm?', options: ['10 cm', '20 cm', '25 cm'], answer: 1 },
  { question: 'Which shape has no sides?', options: ['Square', 'Circle', 'Triangle'], answer: 1 },
  { question: '2 m = how many cm?', options: ['200 cm', '20 cm', '2 cm'], answer: 0 },
];

const exam3Vi = [
  { question: 'Hình tam giác có mấy cạnh?', options: ['3', '4', '5'], answer: 0 },
  { question: '1 giờ = bao nhiêu phút?', options: ['30 phút', '100 phút', '60 phút'], answer: 2 },
  { question: 'Chu vi hình vuông cạnh 5 cm là bao nhiêu?', options: ['10 cm', '20 cm', '25 cm'], answer: 1 },
  { question: 'Hình nào không có cạnh?', options: ['Hình vuông', 'Hình tròn', 'Hình tam giác'], answer: 1 },
  { question: '2 m = bao nhiêu cm?', options: ['200 cm', '20 cm', '2 cm'], answer: 0 },
];

export const MATHEMATICS_EXAMS = [
  {
    slug: 'exam-1',
    title: { en: 'Mock Exam 1: Arithmetic Basics', vi: 'Bài thi thử 1: Cơ bản về số học' },
    questions: { en: exam1En, vi: exam1Vi },
  },
  {
    slug: 'exam-2',
    title: { en: 'Mock Exam 2: Numbers and Fractions', vi: 'Bài thi thử 2: Số và phân số' },
    questions: { en: exam2En, vi: exam2Vi },
  },
  {
    slug: 'exam-3',
    title: { en: 'Mock Exam 3: Geometry and Measurement', vi: 'Bài thi thử 3: Hình học và đo lường' },
    questions: { en: exam3En, vi: exam3Vi },
  },
];

export function getMathematicsExamsForGrade(gradeId) {
  return MATHEMATICS_EXAMS.map((exam) => ({
    ...exam,
    title: {
      en: `${exam.title.en} — Grade ${gradeId}`,
      vi: `${exam.title.vi} — Lớp ${gradeId}`,
    },
  }));
}

export function getMathematicsExamsForYear(year) {
  return MATHEMATICS_EXAMS.map((exam) => ({
    ...exam,
    title: {
      en: `${exam.title.en} — ${year}`,
      vi: `${exam.title.vi} — ${year}`,
    },
  }));
}
