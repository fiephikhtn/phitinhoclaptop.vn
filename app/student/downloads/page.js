import AuthenticatedDownloads from '@/components/AuthenticatedDownloads';
import '@/app/styles/auth.css';

export const metadata = {
  title: 'Downloads | Technology Class',
  description: 'Private document download page for logged-in students, teachers and administrators.',
};

export default function StudentDownloadsPage() {
  return <AuthenticatedDownloads loginHref="/student/login/" />;
}
