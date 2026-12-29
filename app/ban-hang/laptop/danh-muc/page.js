import Link from 'next/link';
import { readFile } from 'fs/promises';
import path from 'path';
import { buildCategories, validateCategories } from '../../../../lib/categoryModel';
import '@/app/styles/sale.css';

const CATEGORY_FILE = path.join(process.cwd(), 'public', 'api', 'category.json');

export const metadata = {
  title: 'Danh mục laptop | Đặng Phi Tin học Laptop',
  description: 'Duyệt máy laptop cũ theo nhãn hiệu: Dell, HP, và ASUS.',
};

export default async function LaptopCategoriesPage() {
  let categories = [];
  let error = null;

  try {
    const fileContents = await readFile(CATEGORY_FILE, 'utf8');
    const payload = JSON.parse(fileContents);
    const errors = validateCategories(payload);
    if (errors.length) throw new Error(errors.join('; '));
    categories = buildCategories(payload);
  } catch {
    error = true;
  }

  const laptopsUrl = '/ban-hang/laptop/';

  return (
    <>
      <h1>Danh mục laptop</h1>
      <p>Duyệt máy laptop cũ theo nhãn hiệu: Dell, HP, và ASUS.</p>
      {error && <p className="sale-contact">Không thể tải danh mục laptop.</p>}
      {!error && categories.length === 0 && (
        <p className="sale-contact">Không có danh mục nào.</p>
      )}
      {categories.length > 0 && (
        <ul className="laptop-categories">
          {categories.map((category) => (
            <li className="laptop-category" key={category.id}>
              <h2>{category.name}</h2>
              {category.description && <p>{category.description}</p>}
              <Link className="laptop-category-link" href={laptopsUrl}>
                Tất cả laptop cũ
              </Link>
            </li>
          ))}
        </ul>
      )}
      <p className="sale-contact">
        <Link href={laptopsUrl}>Tất cả laptop cũ</Link>
      </p>
    </>
  );
}