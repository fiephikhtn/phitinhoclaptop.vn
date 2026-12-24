'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/components/AuthProvider';
import { saveRedirect } from '@/components/redirectStore';
import ProfileInfo from '@/components/ProfileInfo';

export default function ProtectedProfile({ loginHref }) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      saveRedirect(pathname);
      router.push(loginHref);
    }
  }, [router, loginHref, user, loading, pathname]);

  if (loading || !user) return null;

  return <ProfileInfo />;
}
