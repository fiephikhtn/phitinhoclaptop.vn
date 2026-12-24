import ContactForm from '../../components/ContactForm';
import { CONTACT_EMAIL, CONTACT_PHONE } from '../../data/contact';
import '@/app/styles/auth.css';

export const metadata = {
  title: 'Liên hệ | Technology Class',
  description: 'Gửi email liên hệ với cửa hàng Đặng Thành Phi.',
};

export default function ContactPage() {
  return (
    <>
      <section className="section hero">
        <h1>Liên hệ</h1>
        <p>
          Gửi email cho chúng tôi tại{' '}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          {' '}hoặc gọi <a href={`tel:${CONTACT_PHONE}`}>{CONTACT_PHONE}</a>. Điền biểu mẫu dưới đây, ứng dụng email của bạn sẽ mở với tiêu đề và nội dung đã soạn sẵn.
        </p>
        <ContactForm />
      </section>
    </>
  );
}
