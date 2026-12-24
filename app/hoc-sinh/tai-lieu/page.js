import AuthenticatedDownloads from '@/components/AuthenticatedDownloads';
import '@/app/styles/auth.css';

export const metadata = {
  title: 'Tải về tài liệu | Đặng Phi Tin học Laptop',
  description: 'Trang tải tài liệu riêng cho học sinh, giáo viên và quản trị đã đăng nhập.',
};

export default function TaiLieuPage() {
  return <AuthenticatedDownloads loginHref="/hoc-sinh/dang-nhap/" />;
}
