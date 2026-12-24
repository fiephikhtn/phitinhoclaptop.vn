import StudentAuthForm from '../../../components/StudentAuthForm';
import '@/app/styles/auth.css';

export const metadata = {
  title: 'Student Login | Technology Class',
};

export default function StudentLoginPage() {
  return <StudentAuthForm mode="login" />;
}
