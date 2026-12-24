import { hom } from './hom';
import { cla } from './cla';
import { sub } from './sub';
import { qui } from './qui';
import { ctc } from './ctc';
import { dow } from './dow';
import { lap } from './lap';
import { dev } from './dev';
import { sim } from './sim';

export const en = {
  code: 'en',
  header: {
    title: 'Dang Phi',
    subtitle: 'Informatics - Laptops',
    chooseClass: 'Choose class',
    goToClass: 'Go to class',
    classPrefix: 'Class',
  },
  nav: {
    home: '',
    class: 'Class',
    sale: 'Sale',
    laptops: 'Laptops',
    devices: 'Devices',
    login: 'Login',
    register: 'Register',
    contact: 'Contact',
    search: 'Search',
    student: 'Account',
    downloads: 'Downloads',
    logout: 'Log out',
    profile: 'My Profile',
    exams: 'Mock Exams',
    review: 'Review',
    programming: 'Programming',
    aiBeginner: 'AI 1',
    demoAgentCourse: 'Demo Agent Course',
    aiBuildAutogen: 'AI Build Autogen',
  },
  search: {
    placeholder: 'Search',
  },
  breadcrumb: 'Breadcrumb',
  backToTop: 'Back to top',
  calendar: {
    label: 'Calendar',
    description: 'Select a date to add a note, or open the timetable.',
    loading: 'Loading calendar…',
    weekdays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    prevMonth: 'Previous month',
    nextMonth: 'Next month',
    today: 'Today',
    noteLabel: 'Note for this date',
    notePlaceholder: 'Write a note for the selected date…',
    noteSave: 'Save',
    noteEmpty: 'No note for this date.',
    notesListLabel: 'All notes',
    loginToNote: 'Please sign in to add and view your notes.',
    timetableTitle: 'Timetable',
    timetableTime: 'Time',
    timetableSubject: 'Subject',
    timetableClass: 'Class',
    timetableAllClasses: 'All classes',
    viewTimetable: 'View timetable',
    locale: 'en-US',
  },
  footer: {
    tagline: 'Repair - sales Laptop - Technology',
    license: 'BRL no:',
    taxId: 'Tax ID:',
    updating: '083193006993',
    contactHeading: 'Contact',
    openMaps: 'Open in Google Maps',
    mapTitle: 'Map to the laptop repair shop',
    ...sim.en.footer,
  },
  language: {
    label: 'Language',
    vi: 'Vietnamese',
    en: 'English',
  },
  pageTitle: {
    site: 'Dang Phi Informatics - Laptop',
    suffix: ' | Technology Class',
    classes: 'Classes',
    classDetail: 'Class {id}',
    subject: '{subject} | Class {classId}',
    informaticsExams: 'Informatics Mock Exams | Class {classId}',
    mathematicsExams: 'Mathematics Mock Exams | Class {classId}',
    exam: '{exam} | Class {classId}',
    review: 'Informatics Review | Class {classId}',
    quiz: 'HTML Quiz',
    contact: 'Contact',
    search: 'Search',
    login: 'Student Login',
    register: 'Student Registration',
    ...lap.en.pageTitle,
    ...dow.en.pageTitle,
    ...dev.en.pageTitle,
  },
  validation: {
    required: 'This field is required.',
    invalidEmail: 'Please enter a valid email address.',
    tooShort: (min) => `Must be at least ${min} characters.`,
  },
  auth: {
    emailNotRegistered: 'This account is not registered. Please register before logging in.',
    invalidPassword: 'Invalid email or password.',
  },
  home: hom.en.home,
  home_box_class: hom.en.home_box_class,
  classPage: cla.en.classPage,
  subjects: sub.en.subjects,
  quiz: qui.en.quiz,
  contactForm: ctc.en.contactForm,
};

export default en;
