import '@/app/styles/sale.css';

export const metadata = {
  title: 'Devices for Sale | Technology Class',
  description: 'Contact us to ask about available devices for sale.',
};

export default function DevicesForSalePage() {
  return (
    <>
      <h1>Devices for Sale</h1>
      <p>Contact us to ask about currently available devices, condition, and pricing.</p>
      <div className="empty">
        <p>Availability changes. Please get in touch for the latest device listings.</p>
        <p className="sale-contact">
          <a href="tel:0779860942">Call 0779860942</a>
          <a href="mailto:dtphi.khtn@gmail.com">Email dtphi.khtn@gmail.com</a>
        </p>
      </div>
    </>
  );
}
