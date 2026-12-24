'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from './AuthProvider';
import { saveRedirect } from './redirectStore';
import DocumentList from './DocumentList';

export default function AuthenticatedDownloads({ loginHref }) {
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

  return <DocumentList />;
}
