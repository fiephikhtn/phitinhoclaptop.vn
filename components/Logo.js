import Image from 'next/image';

export default function Logo() {
  return <Image src="/images/logo.svg" alt="" width={64} height={64} aria-hidden="true" priority />;
}
