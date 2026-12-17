import { SUBJECTS } from './subjects';

// EDIT YOUR LESSONS HERE. Each lesson is { title: { vi, en }, summary: { vi, en } }.
export const CLASSES = {
  1: { topic: "Meet the computer", subjects: SUBJECTS, lessons: [
    { title: { en: "Parts of a computer", vi: "Các bộ phận của máy tính" }, summary: { en: "Monitor, keyboard, mouse and what each one does.", vi: "Màn hình, bàn phím, chuột và chức năng của từng bộ phận." }, file: "/files/class1-parts-of-computer.pdf" },
    { title: { en: "Using the mouse", vi: "Sử dụng chuột" }, summary: { en: "Point, click, double-click and drag.", vi: "Di chuột, nhấp, nhấp đúp và kéo thả." }, file: "/files/class1-using-mouse.docx" },
    { title: { en: "Typing: the home row", vi: "Gõ phím: hàng phím cơ bản" }, summary: { en: "Where your fingers rest on the keyboard.", vi: "Vị trí các ngón tay đặt trên bàn phím." } } ] },
  2: { topic: "Keyboard, drawing and safety", subjects: SUBJECTS, lessons: [
    { title: { en: "Keyboard shortcuts", vi: "Phím tắt" }, summary: { en: "Copy, paste and undo without the mouse.", vi: "Sao chép, dán và hoàn tác mà không cần chuột." } },
    { title: { en: "Drawing with Paint", vi: "Vẽ với Paint" }, summary: { en: "Shapes, colors and saving a picture.", vi: "Hình khối, màu sắc và lưu bức tranh." } },
    { title: { en: "Staying safe online", vi: "An toàn trên mạng" }, summary: { en: "Passwords and who to tell when something feels wrong.", vi: "Mật khẩu và người cần báo khi gặp điều bất thường." } } ] },
  3: { topic: "Các môn học", subjects: SUBJECTS, lessons: [
    { title: { en: "Files and folders", vi: "Tệp và thư mục" }, summary: { en: "Save, name and find your work.", vi: "Lưu, đặt tên và tìm lại bài đã làm." } },
    { title: { en: "Intro to Scratch", vi: "Làm quen với Scratch" }, summary: { en: "Make a sprite move with blocks.", vi: "Cho nhân vật di chuyển bằng các khối lệnh." } },
    { title: { en: "Writing in a document", vi: "Viết tài liệu" }, summary: { en: "Type, format and print a short page.", vi: "Gõ, định dạng và in một trang ngắn." } } ] },
  4: { topic: "Thinking like a programmer", subjects: SUBJECTS, lessons: [
    { title: { en: "What is an algorithm?", vi: "Thuật toán là gì?" }, summary: { en: "Steps in order, like a recipe.", vi: "Các bước theo thứ tự, như một công thức nấu ăn." } },
    { title: { en: "Loops in Scratch", vi: "Vòng lặp trong Scratch" }, summary: { en: "Repeat blocks to save time.", vi: "Lặp lại khối lệnh để tiết kiệm thời gian." } },
    { title: { en: "Searching the internet", vi: "Tìm kiếm trên internet" }, summary: { en: "Good keywords and trusted websites.", vi: "Từ khóa tốt và các trang web đáng tin cậy." } } ] },
  5: { topic: "Your first web page", subjects: SUBJECTS, lessons: [
    { title: { en: "HTML basics", vi: "Cơ bản về HTML" }, summary: { en: "Headings, paragraphs, links and images.", vi: "Tiêu đề, đoạn văn, liên kết và hình ảnh." } },
    { title: { en: "CSS colors and fonts", vi: "Màu sắc và phông chữ CSS" }, summary: { en: "Make your page look the way you want.", vi: "Làm trang web trông theo ý bạn." } },
    { title: { en: "Build a page about me", vi: "Làm trang web về em" }, summary: { en: "Put HTML and CSS together in one project.", vi: "Kết hợp HTML và CSS trong một dự án." } } ] },
  6: { topic: "JavaScript begins", subjects: SUBJECTS, lessons: [
    { title: { en: "Variables", vi: "Biến" }, summary: { en: "Store a name, a number or a score.", vi: "Lưu một tên, một số hoặc một điểm số." } },
    { title: { en: "If and else", vi: "If và else" }, summary: { en: "Make the program choose.", vi: "Cho chương trình lựa chọn." } },
    { title: { en: "Buttons and events", vi: "Nút và sự kiện" }, summary: { en: "React when someone clicks.", vi: "Phản hồi khi người dùng nhấp chuột." } } ] },
  7: { topic: "Build and fix", subjects: SUBJECTS, lessons: [
    { title: { en: "Functions", vi: "Hàm" }, summary: { en: "Name a group of steps and reuse it.", vi: "Đặt tên cho một nhóm bước và dùng lại." } },
    { title: { en: "Debugging", vi: "Gỡ lỗi" }, summary: { en: "Find and fix mistakes step by step.", vi: "Tìm và sửa lỗi từng bước." } },
    { title: { en: "Mini project", vi: "Dự án nhỏ" }, summary: { en: "Plan and build a small web app.", vi: "Lên kế hoạch và xây dựng một ứng dụng web nhỏ." } } ] },
};
export const CLASS_IDS = Object.keys(CLASSES).map(Number);

function textOf(value) {
  if (!value) return '';
  return typeof value === 'string' ? value : `${value.vi ?? ''} ${value.en ?? ''}`;
}

export function searchLessons(term) {
  const t = term.trim().toLowerCase();
  if (!t) return [];
  const out = [];
  for (const id of CLASS_IDS) {
    const c = CLASSES[id];
    for (const l of c.lessons) {
      if (`${textOf(l.title)} ${textOf(l.summary)} ${c.topic} class ${id}`.toLowerCase().includes(t)) out.push({ ...l, classId: id });
    }
  }
  return out;
}
