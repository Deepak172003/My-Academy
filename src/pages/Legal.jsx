import { Link, Navigate, useParams } from 'react-router-dom';
import { site } from '../config/site.js';
import { legalDocs } from '../content/legal.js';
import { Page } from '../components/Ui.jsx';

// [[text]] in the content marks a detail the institute must fill in; it is highlighted.
const Txt = ({ t }) => t.split(/(\[\[.+?\]\])/g).map((x, i) => (x.startsWith('[[') ? <mark key={i}>{x.slice(2, -2)}</mark> : x));

export function Legal() {
  const { slug } = useParams();
  const docs = legalDocs(site);
  if (!slug) return <Navigate to="/legal/terms" replace />;
  const doc = docs.find((d) => d.slug === slug);
  if (!doc) return <Page title="Page not found"><Link to="/legal/terms">Go to the Terms of Use</Link></Page>;
  return (
    <Page title={doc.title} intro={`Last updated: ${site.legal.updated}`}>
      <div className="legalGrid">
        <nav className="legalNav" aria-label="Legal pages">{docs.map((d) => <Link key={d.slug} to={`/legal/${d.slug}`} className={d.slug === slug ? 'on' : ''} aria-current={d.slug === slug ? 'page' : undefined}>{d.title}</Link>)}</nav>
        <article className="legalDoc card">
          <p className="legalIntro"><Txt t={doc.intro} /></p>
          {doc.sections.map((s) => (
            <section key={s.h}>
              <h2>{s.h}</h2>
              {s.p?.map((x, i) => <p key={i}><Txt t={x} /></p>)}
              {s.ul && <ul>{s.ul.map((x, i) => <li key={i}><Txt t={x} /></li>)}</ul>}
            </section>
          ))}
        </article>
      </div>
    </Page>
  );
}
