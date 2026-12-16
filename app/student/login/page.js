import StudentAuthForm from '../../../components/StudentAuthForm';

export const metadata = {
  title: 'Student Login | Technology Class',
};

export default function StudentLoginPage() {
  return <StudentAuthForm mode="login" />;
}
