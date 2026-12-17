import { Link } from 'react-router-dom';
import { api } from '../api/client.js';
import { useApi } from '../api/useApi.js';
import { Load, Form } from '../components/Ui.jsx';
import Icon from '../components/Icons.jsx';
import PageBanner from '../components/PageBanner.jsx';
import SubNav from '../components/SubNav.jsx';
import SecHead from '../components/SecHead.jsx';
import Reveal from '../components/Reveal.jsx';
import { Chip } from '../components/DataTable.jsx';

const SECTIONS = [['latest', 'Latest news'], ['events', 'Events and updates'], ['alerts', 'Exam alerts'], ['dates', 'Important dates'], ['subscribe', 'Get alerts']];
const TAG = { news: ['News', 'grey'], update: ['Update', 'amber'], event: ['Event', 'green'], alert: ['Exam alert', 'red'] };
const fmt = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

function More({ link }) {
  if (!link) return null;
  return /^https?:/.test(link) ? <a className="more2" href={link} target="_blank" rel="noopener noreferrer">Official website →</a> : <Link className="more2" to={link}>Read more →</Link>;
}
function Card({ n, big }) {
  const [t, tone] = TAG[n.type] || ['News', 'grey'];
  return (
    <article className={`nCard${big ? ' nFeat' : ''}${n.type === 'alert' ? ' alert' : ''}`}>
      <div className="nTop"><Chip tone={tone}>{t}</Chip>{n.important && <Chip tone="amber">Important</Chip>}<time dateTime={n.date}>{fmt(n.date)}</time></div>
      <h3>{n.title}</h3><p>{n.text}</p><More link={n.link} />
    </article>
  );
}
function EventCard({ n }) {
  const d = new Date(n.date);
  return (
    <article className="evCard">
      <div className="evDate"><b>{d.getDate()}</b><span>{d.toLocaleDateString('en-IN', { month: 'short' })}</span></div>
      <div className="evBody"><h3>{n.title}</h3><p>{n.text}</p>{n.place && <p className="evPlace"><Icon name="pin" size={16} />{n.place}</p>}<More link={n.link} /></div>
    </article>
  );
}
const STATUS_TONE = { Confirmed: 'green', Expected: 'amber', 'Coming soon': 'red' };

export function News() {
  const news = useApi(api.news), ex = useApi(api.examDates);
  return (
    <>
      <PageBanner crumb="News and events" tag="News, events and exam alerts" title="News and events" text="New batches, events, exam dates and alerts, posted as soon as we know."
        image="/images/banners/page-news.jpg" chips={['Exam alerts', 'Events', 'New batches']} tone="dark" buttons={[{ label: 'Get alerts', href: '#subscribe' }, { label: 'Contact us', to: '/contact', ghost: true }]} />
      <SubNav sections={SECTIONS} />
      <div className="wrap cBody">
        <section id="latest" className="cSec"><SecHead title="Latest news" text="What is new at MyAcademy." />
          <Load state={news}>{(d) => {
            const list = d.filter((i) => i.type === 'news' || i.type === 'update').sort((a, b) => Number(b.important) - Number(a.important) || b.date.localeCompare(a.date));
            return list.length ? <Reveal><div className="newsGrid">{list.map((n, i) => <Card key={n.id} n={n} big={i === 0} />)}</div></Reveal> : <p className="muted">No news right now.</p>;
          }}</Load></section>
        <section id="events" className="cSec"><SecHead title="Events and updates" text="Demo classes, meetings and other things happening at the centre." />
          <Load state={news}>{(d) => { const list = d.filter((i) => i.type === 'event').sort((a, b) => a.date.localeCompare(b.date)); return list.length ? <Reveal><div className="grid evGrid">{list.map((n) => <EventCard key={n.id} n={n} />)}</div></Reveal> : <p className="muted">No events planned right now.</p>; }}</Load></section>
        <section id="alerts" className="cSec"><SecHead title="Exam alerts" text="Important notices about JEE and board exams." />
          <Load state={news}>{(d) => { const list = d.filter((i) => i.type === 'alert'); return list.length ? <Reveal><div className="grid alertGrid">{list.map((n) => <Card key={n.id} n={n} />)}</div></Reveal> : <p className="muted">No exam alerts right now.</p>; }}</Load></section>
        <section id="dates" className="cSec"><SecHead title="Important dates" text="Dates of the exams our students prepare for." />
          <Load state={ex}>{({ items, asOf }) => (
            <Reveal><ol className="dateList">{items.map((x) => (
              <li key={x.id}><div className="dlHead"><b>{x.exam}</b><Chip tone={STATUS_TONE[x.status]}>{x.status}</Chip></div><div className="dlDate"><Icon name="calendar" size={18} />{x.date}</div><p>{x.note}</p>
                {/^https?:/.test(x.link) ? <a className="more2" href={x.link} target="_blank" rel="noopener noreferrer">Official website →</a> : <Link className="more2" to={x.link}>Know more →</Link>}</li>))}</ol>
              <p className="muted small">Dates checked in {asOf}. Dates can change, so please confirm on the official NTA website before you plan.</p></Reveal>)}</Load></section>
        <section id="subscribe" className="cSec"><SecHead title="Get alerts" text="Tell us where to send exam alerts, new batch dates and the MARC test date." />
          <div className="grid two subGrid">
            <div className="card subInfo"><span className="piIc"><Icon name="bell" size={26} /></span><h3>Never miss a date</h3><ul className="tick">{['Exam dates and admit card notices', 'New batch and demo class dates', 'MARC scholarship test date'].map((x) => <li key={x}><Icon name="check" size={16} />{x}</li>)}</ul></div>
            <Form submitLabel="Send me alerts" onSubmit={api.subscribe} fields={[{ name: 'name', label: 'Your name', required: true }, { name: 'contact', label: 'Mobile number or email', required: true },
              { name: 'interest', label: 'I am interested in', type: 'select', options: ['All alerts', 'IIT-JEE', 'Foundation (Class 8 to 10)', 'Board exams'] }]} />
          </div></section>
      </div>
    </>
  );
}
