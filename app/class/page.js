import { CLASSES, CLASS_IDS } from '../../data/classes';
import LangText from '../../components/LocalizedText';
import LocalizedLink from '../../components/LocalizedLink';
import '@/app/styles/home.css';

export const metadata = {
  title: 'Classes | Technology Class',
  description: 'Choose a class from Class 1 to Class 7.',
};

export default function ClassListPage() {
  return (
    <>
      <LangText as="h1" textKey="classPage.listTitle" />
      <div className="grid home-class-grid">
        {CLASS_IDS.map((n) => (
          <LocalizedLink key={n} className="tile home-class-card" to={{ section: 'class', classId: n }}>
            <span className="home-class-number">
              <LangText textKey="classPage.title" values={{ id: String(n).padStart(2, '0') }} />
            </span>
            <h3>
              <LangText textKey="classPage.title" values={{ id: n }} />
            </h3>
            <p>{CLASSES[n].topic}</p>
            <span className="home-card-arrow" aria-hidden="true">→</span>
          </LocalizedLink>
        ))}
      </div>
    </>
  );
}
