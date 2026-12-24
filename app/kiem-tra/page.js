import HTMLQuiz from '../../components/HTMLQuiz';
import '@/app/styles/quiz.css';

export const metadata = {
  title: 'HTML Quiz | Technology Class',
  description: 'Test your knowledge of basic HTML tags.',
};

export default function QuizPage() {
  return (
    <>
      <section className="hero">
        <h1>HTML <span className="mark">Quiz</span></h1>
        <p>Check what you know about headings, paragraphs, links and images. Choose one answer for each question.</p>
      </section>
      <HTMLQuiz />
    </>
  );
}
