import ProtectedProfile from '@/components/ProtectedProfile';
import '@/app/styles/auth.css';

export const metadata = {
  title: 'Thông tin tài khoản | Đặng Phi Tin học Laptop',
  description: 'Xem thông tin tài khoản của bạn.',
};

export default function ProfilePageVi() {
  return <ProtectedProfile loginHref="/hoc-sinh/dang-nhap/" />;
}
