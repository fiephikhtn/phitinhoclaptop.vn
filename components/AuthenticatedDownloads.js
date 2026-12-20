'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from './AuthProvider';
import DocumentList from './DocumentList';

export default function AuthenticatedDownloads({ loginHref }) {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (loading) return;
    if (!user) router.push(loginHref);
  }, [router, loginHref, user, loading]);

  if (loading || !user) return null;

  return <DocumentList />;
}
