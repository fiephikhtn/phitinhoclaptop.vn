import { Suspense } from 'react';
import SearchResults from '../../components/SearchResults';

export const metadata = { title: 'Search | Technology Class' };

export default function SearchPage() {
  return (
    <>
      <h1>Search results</h1>
      <Suspense fallback={<p>Searching…</p>}>
        <SearchResults />
      </Suspense>
    </>
  );
}
