import Link from 'next/link';
export default function NotFound() {
  return (
    <>
      <h1>Page not found</h1>
      <p>This class does not exist. <Link href="/">Go back home</Link>.</p>
    </>
  );
}
