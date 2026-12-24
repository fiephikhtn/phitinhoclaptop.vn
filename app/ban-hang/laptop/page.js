import LaptopPageIntro from '../../../components/LaptopPageIntro';
import LaptopPagination from '../../../components/LaptopPagination';
import '@/app/styles/sale.css';

export const metadata = {
  title: 'Used Laptops for Sale | Technology Class',
  description: 'Ask about current used Dell, HP, and ASUS laptop listings.',
};

export default function LaptopsForSalePage() {
  return (
    <>
      <LaptopPageIntro />
      <LaptopPagination />
      <p className="sale-contact">
        <a href="tel:0779860942">Call 0779860942</a>
        <a href="mailto:dtphi.khtn@gmail.com">Email dtphi.khtn@gmail.com</a>
      </p>
    </>
  );
}