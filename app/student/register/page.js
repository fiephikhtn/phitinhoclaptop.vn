import StudentAuthForm from '../../../components/StudentAuthForm';
import '@/app/styles/auth.css';

export const metadata = {
  title: 'Student Registration | Technology Class',
};

export default function StudentRegisterPage() {
  return <StudentAuthForm mode="register" />;
}
