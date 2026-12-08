import { api } from '../api/client.js';
import { useApi } from '../api/useApi.js';
import { Load } from '../components/Ui.jsx';
import PageBanner from '../components/PageBanner.jsx';

export function News() {
  const n = useApi(api.news);
  return (
    <>
      <PageBanner crumb="News" tag="News, events and help" title="News and updates" text="New batches, test dates, exam alerts and answers to common questions, all in one place."
        image="/images/banners/page-news.jpg" chips={['Exam alerts', 'New batches', 'FAQs']} tone="dark" buttons={[{ label: 'Admissions', to: '/admissions' }, { label: 'Contact us', to: '/contact', ghost: true }]} />
      <div className="wrap pgBody">
        <h2 className="plainH">Latest updates</h2>
        <Load state={n}>{(d) => <div className="card">{d.map((x) => <div className="row" key={x.id}><span>{x.title}</span><span className="muted">{x.date}</span></div>)}</div>}</Load>
        <h2 className="plainH">FAQs</h2>
        <div className="card"><b>How do I get class alerts?</b><p className="muted">Log in to the student portal. Alerts appear under Class alerts.</p>
          <b>Can I pay fees in instalments?</b><p className="muted">Yes. See the fee options on the Admissions page.</p></div>
      </div>
    </>
  );
}
