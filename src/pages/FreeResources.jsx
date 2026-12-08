import { Link } from 'react-router-dom';
import Icon from '../components/Icons.jsx';
import PageBanner from '../components/PageBanner.jsx';
import { RESOURCE_GROUPS } from '../content/resources.js';

export function FreeResources() {
  return (
    <>
      <PageBanner crumb="Free resources" tag="Free for every student" title="Free learning resources" text="Sample papers, study material, books and board-wise help in one place. Pick your exam or board and start revising."
        image="/images/banners/page-free.jpg" chips={['Sample papers', 'Previous-year papers', 'Notes']} tone="dark" buttons={[{ label: 'Student login', to: '/login' }, { label: 'See courses', to: '/courses', ghost: true }]} />
      <div className="wrap pgBody">
        <p className="muted lead">Some material opens inside the student portal, so please log in to view it.</p>
        <div className="grid resLinks">{RESOURCE_GROUPS.map(([title, icon, links]) => (
          <section className="card" key={title}>
            <h3><span className="piIc"><Icon name={icon} size={22} /></span>{title}</h3>
            <ul>{links.map(([t, to]) => <li key={t}><Link to={to}>{t}<span aria-hidden="true">→</span></Link></li>)}</ul>
          </section>))}
        </div>
      </div>
    </>
  );
}
