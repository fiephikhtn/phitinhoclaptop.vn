'use client';
import { useSearchParams } from 'next/navigation';
import { searchLessons } from '../data/classes';
import LessonList from './LessonList';

export default function SearchResults() {
  const q = (useSearchParams().get('q') || '').trim();
  const results = searchLessons(q);
  if (!q) return <div className="empty">Type a word in the search box, for example “scratch” or “html”.</div>;
  return (
    <>
      <p>{results.length} lesson{results.length === 1 ? '' : 's'} found for “{q}”.</p>
      {results.length ? <LessonList lessons={results} showClass /> : (
        <div className="empty">No lessons match. Try a shorter word.</div>
      )}
    </>
  );
}
