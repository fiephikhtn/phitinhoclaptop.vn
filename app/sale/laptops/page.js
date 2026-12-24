import LaptopPagination from '../../../components/LaptopPagination';
import '@/app/styles/sale.css';

export const metadata = {
  title: 'Used Laptops for Sale | Technology Class',
  description: 'Ask about current used Dell, HP, and ASUS laptop listings.',
};

export default function LaptopsForSalePage() {
  return (
    <>
      <h1>Used Laptops for Sale</h1>
      <p>Ask us for current models, specifications, condition, and price. Showing 4 laptops in one row per page.</p>
      <LaptopPagination />
      <p className="sale-contact">
        <a href="tel:0779860942">Call 0779860942</a>
        <a href="mailto:dtphi.khtn@gmail.com">Email dtphi.khtn@gmail.com</a>
      </p>
    </>
  );
}
