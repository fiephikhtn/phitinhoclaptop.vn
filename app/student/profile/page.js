import ProtectedProfile from '@/components/ProtectedProfile';
import '@/app/styles/auth.css';

export const metadata = {
  title: 'Account Information | Technology Class',
  description: 'View your account information.',
};

export default function ProfilePage() {
  return <ProtectedProfile loginHref="/student/login/" />;
}
