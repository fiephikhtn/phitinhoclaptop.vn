import { hom } from './hom';
import { cla } from './cla';
import { sub } from './sub';
import { qui } from './qui';
import { ctc } from './ctc';
import { dow } from './dow';
import { lap } from './lap';
import { dev } from './dev';
import { sim } from './sim';

export const vi = {
  code: 'vi',
  header: {
    title: 'Đặng Phi',
    subtitle: 'Tin học - Laptop',
    chooseClass: 'Chọn lớp',
    goToClass: 'Đến lớp',
    classPrefix: 'Lớp',
  },
  nav: {
    home: '',
    class: 'Lớp',
    sale: 'Laptop',
    laptops: 'Laptop củ',
    devices: 'Linh kiện máy tính',
    login: 'Đăng nhập',
    register: 'Đăng ký',
    contact: 'Liên hệ',
    search: 'Tìm kiếm',
    student: 'Tài Khoản',
    downloads: 'Tải về',
    logout: 'Đăng xuất',
    profile: 'Hồ sơ của tôi',
    exams: 'Thi thử',
    review: 'Ôn tập',
    programming: 'AI',
    aiBeginner: 'AI cơ bản cho người mới',
    demoAgentCourse: 'Khoá học Demo Agent',
    aiBuildAutogen: 'Xây dựng AI tự động',
  },
  search: {
    placeholder: 'Tìm kiếm',
  },
  breadcrumb: 'Đường dẫn',
  backToTop: 'Về đầu trang',
  calendar: {
    label: 'Lịch',
    description: 'Chọn một ngày để thêm ghi chú, hoặc mở thời khoá biểu.',
    loading: 'Đang tải lịch…',
    weekdays: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'],
    prevMonth: 'Tháng trước',
    nextMonth: 'Tháng sau',
    today: 'Hôm nay',
    noteLabel: 'Ghi chú cho ngày này',
    notePlaceholder: 'Viết ghi chú cho ngày đã chọn…',
    noteSave: 'Lưu',
    noteEmpty: 'Chưa có ghi chú cho ngày này.',
    notesListLabel: 'Tất cả ghi chú',
    loginToNote: 'Vui lòng đăng nhập để thêm và xem ghi chú của bạn.',
    timetableTitle: 'Thời khoá biểu',
    timetableTime: 'Thời gian',
    timetableSubject: 'Môn học',
    timetableClass: 'Lớp',
    timetableAllClasses: 'Tất cả lớp',
    viewTimetable: 'Xem thời khóa biểu',
    locale: 'vi-VN',
  },
  footer: {
    tagline: 'Tin học -Sửa chữa - mua bán Laptop',
    license: 'GPĐKKD số',
    taxId: 'MST',
    updating: '083193006993',
    contactHeading: 'Liên hệ',
    openMaps: 'Mở trong Google Maps',
    mapTitle: 'Bản đồ đến cửa hàng sửa Laptop',
    ...sim.vi.footer,
  },
  language: {
    label: 'Ngôn ngữ',
    vi: 'Tiếng Việt',
    en: 'English',
  },
  pageTitle: {
    site: 'Đặng Phi Tin học Laptop',
    suffix: ' | Đặng Phi Tin học Laptop',
    classes: 'Tài liệu chia sẽ các lớp',
    classDetail: 'Lớp {id}',
    subject: '{subject} | Lớp {classId}',
    informaticsExams: 'Thi thử Tin học tham khảo | Lớp {classId}',
    mathematicsExams: 'Thi thử Toán tham khảo | Lớp {classId}',
    exam: '{exam} | Lớp {classId}',
    review: 'Ôn tập Tin học | Lớp {classId}',
    quiz: 'Kiểm tra HTML',
    contact: 'Liên hệ',
    search: 'Tìm kiếm',
    login: 'Đăng nhập',
    register: 'Đăng ký',
    ...lap.vi.pageTitle,
    ...dow.vi.pageTitle,
    ...dev.vi.pageTitle,
  },
  validation: {
    required: 'Trường này là bắt buộc.',
    invalidEmail: 'Vui lòng nhập địa chỉ email hợp lệ.',
    tooShort: (min) => `Phải có ít nhất ${min} ký tự.`,
  },
  auth: {
    emailNotRegistered: 'Tài khoản chưa được đăng ký. Vui lòng đăng ký trước khi đăng nhập.',
    invalidPassword: 'Email hoặc mật khẩu không đúng.',
  },
  home: hom.vi.home,
  home_box_class: hom.vi.home_box_class,
  classPage: cla.vi.classPage,
  subjects: sub.vi.subjects,
  quiz: qui.vi.quiz,
  contactForm: ctc.vi.contactForm,
};

export default vi;
