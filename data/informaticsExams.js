const exam1En = [
  {
    question: 'What is a folder mainly used for?',
    options: ['Organizing files', 'Typing a sentence', 'Turning off a monitor'],
    answer: 0,
  },
  {
    question: 'Which file name is easiest to understand later?',
    options: ['work', 'My science poster', 'new'],
    answer: 1,
  },
  {
    question: 'What should you do after editing a document?',
    options: ['Save your changes', 'Close it without saving', 'Turn off the keyboard'],
    answer: 0,
  },
  {
    question: 'Where can you look to find a saved file?',
    options: ['In the folder where you saved it', 'Inside the mouse', 'On the keyboard'],
    answer: 0,
  },
  {
    question: 'What can a computer file contain?',
    options: ['Your saved work', 'Only electricity', 'A mouse pointer'],
    answer: 0,
  },
];

const exam1Vi = [
  {
    question: 'Đâu là vật thuộc về tự nhiên?',
    imageOptions: ['/images/quiz/car.svg', '/images/quiz/tree.svg', '/images/quiz/blender.svg'],
    imageAlt: ['Xe ô tô', 'Cây', 'Máy xay sinh tố'],
    answer: 1,
  },
  {
    question: 'Thư mục chủ yếu dùng để làm gì?',
    options: ['Sắp xếp tệp', 'Gõ một câu', 'Tắt màn hình'],
    answer: 0,
  },
  {
    question: 'Tên tệp nào dễ hiểu nhất khi tìm lại sau này?',
    options: ['bài tập', 'Áp phích khoa học của tôi', 'mới'],
    answer: 1,
  },
  {
    question: 'Sau khi sửa tài liệu, bạn nên làm gì?',
    options: ['Lưu thay đổi', 'Đóng tài liệu mà không lưu', 'Tắt bàn phím'],
    answer: 0,
  },
  {
    question: 'Bạn tìm tệp đã lưu ở đâu?',
    options: ['Trong thư mục đã lưu tệp', 'Bên trong con chuột', 'Trên bàn phím'],
    answer: 0,
  },
  {
    question: 'Tệp máy tính có thể chứa gì?',
    options: ['Bài đã làm được lưu của bạn', 'Chỉ điện', 'Con trỏ chuột'],
    answer: 0,
  },
];

const exam2En = [
  {
    question: 'Which device is used to type words?',
    options: ['Keyboard', 'Monitor', 'Speaker'],
    answer: 0,
  },
  {
    question: 'Which tool can make a printed copy of a document?',
    options: ['Mouse', 'Printer', 'Webcam'],
    answer: 1,
  },
  {
    question: 'What does formatting a document change?',
    options: ['The computer’s power cable', 'How the text looks', 'The room lighting'],
    answer: 1,
  },
  {
    question: 'What should you do to keep a document for later?',
    options: ['Erase the page', 'Save the file', 'Unplug the monitor'],
    answer: 1,
  },
  {
    question: 'Which device displays your document on screen?',
    options: ['Keyboard', 'Monitor', 'Printer paper'],
    answer: 1,
  },
];

const exam2Vi = [
  {
    question: 'Thiết bị nào dùng để gõ chữ?',
    options: ['Bàn phím', 'Màn hình', 'Loa'],
    answer: 0,
  },
  {
    question: 'Thiết bị nào in được tài liệu ra giấy?',
    options: ['Chuột', 'Máy in', 'Webcam'],
    answer: 1,
  },
  {
    question: 'Định dạng tài liệu sẽ thay đổi điều gì?',
    options: ['Dây nguồn của máy tính', 'Cách chữ hiển thị', 'Ánh sáng trong phòng'],
    answer: 1,
  },
  {
    question: 'Bạn nên làm gì để giữ tài liệu cho lần sau?',
    options: ['Xóa trang', 'Lưu tệp', 'Rút dây màn hình'],
    answer: 1,
  },
  {
    question: 'Thiết bị nào hiển thị tài liệu của bạn trên màn hình?',
    options: ['Bàn phím', 'Màn hình', 'Giấy in'],
    answer: 1,
  },
];

const exam3En = [
  {
    question: 'What is Scratch used for?',
    options: ['Printing a document', 'Making programs with blocks', 'Organizing a desk'],
    answer: 1,
  },
  {
    question: 'What is a sprite in Scratch?',
    options: ['A character or object in a project', 'A computer folder', 'A type of keyboard'],
    answer: 0,
  },
  {
    question: 'What makes a sprite move in Scratch?',
    options: ['A printer tray', 'Motion blocks', 'A file name'],
    answer: 1,
  },
  {
    question: 'What does a sequence of blocks tell a program?',
    options: ['Which steps to do and in what order', 'Where to plug in a monitor', 'How to clean a keyboard'],
    answer: 0,
  },
  {
    question: 'What is a good way to test a Scratch project?',
    options: ['Delete every block', 'Run it and check what happens', 'Rename the monitor'],
    answer: 1,
  },
];

const exam3Vi = [
  {
    question: 'Scratch dùng để làm gì?',
    options: ['In tài liệu', 'Làm chương trình bằng khối lệnh', 'Sắp xếp bàn học'],
    answer: 1,
  },
  {
    question: 'Nhân vật (sprite) trong Scratch là gì?',
    options: ['Nhân vật hoặc vật thể trong dự án', 'Thư mục máy tính', 'Một loại bàn phím'],
    answer: 0,
  },
  {
    question: 'Điều gì làm nhân vật di chuyển trong Scratch?',
    options: ['Khay giấy của máy in', 'Khối lệnh chuyển động', 'Tên tệp'],
    answer: 1,
  },
  {
    question: 'Dãy khối lệnh cho chương trình biết điều gì?',
    options: ['Các bước cần làm và thứ tự thực hiện', 'Chỗ cắm màn hình', 'Cách lau bàn phím'],
    answer: 0,
  },
  {
    question: 'Cách tốt để kiểm tra dự án Scratch là gì?',
    options: ['Xóa hết các khối lệnh', 'Chạy thử và xem điều gì xảy ra', 'Đổi tên màn hình'],
    answer: 1,
  },
];

export const INFORMATICS_EXAMS = [
  {
    slug: 'exam-1',
    title: { en: 'Mock Exam 1: Files and Folders', vi: 'Bài thi thử 1: Tệp và thư mục' },
    questions: { en: exam1En, vi: exam1Vi },
  },
  {
    slug: 'exam-2',
    title: { en: 'Mock Exam 2: Documents and Devices', vi: 'Bài thi thử 2: Tài liệu và thiết bị' },
    questions: { en: exam2En, vi: exam2Vi },
  },
  {
    slug: 'exam-3',
    title: { en: 'Mock Exam 3: Scratch Basics', vi: 'Bài thi thử 3: Kiến thức Scratch cơ bản' },
    questions: { en: exam3En, vi: exam3Vi },
  },
];

export function getInformaticsExamsForGrade(gradeId) {
  return INFORMATICS_EXAMS.map((exam) => ({
    ...exam,
    title: {
      en: `${exam.title.en} — Grade ${gradeId}`,
      vi: `${exam.title.vi} — Lớp ${gradeId}`,
    },
  }));
}

export function getInformaticsExamsForYear(year) {
  return INFORMATICS_EXAMS.map((exam) => ({
    ...exam,
    title: {
      en: `${exam.title.en} — ${year}`,
      vi: `${exam.title.vi} — ${year}`,
    },
  }));
}
