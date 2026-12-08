import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client.js';
import { useApi } from '../api/useApi.js';
import { Load } from '../components/Ui.jsx';
import Icon from '../components/Icons.jsx';
import PageBanner from '../components/PageBanner.jsx';
import SubNav from '../components/SubNav.jsx';
import SecHead from '../components/SecHead.jsx';
import Reveal from '../components/Reveal.jsx';
import VideoPlayer from '../components/VideoPlayer.jsx';
import Img from '../components/Img.jsx';
import { CountUp, Tabs } from '../components/HomeSections.jsx';

const SECTIONS = [['why', 'Why MyAcademy'], ['legacy', 'Our legacy'], ['mission', 'Mission and vision'], ['director', 'Director’s message'], ['method', 'Teaching methodology'], ['media', 'In the media']];

const Sample = ({ s }) => (s ? <span className="sampleBadge">Sample</span> : null);

function Why({ items }) {
  return <div className="grid whyGrid">{items.map((x) => <div className="whyCard" key={x.title}><span className="whyIc"><Icon name={x.icon} size={26} /></span><h3>{x.title}</h3><p>{x.text}</p></div>)}</div>;
}

function Legacy({ stats, items }) {
  return (
    <>
      <div className="grid tiles legacyStats">{stats.map((x, i) => <div key={x.label} className={`tile t${(i % 4) + 1}`}><b>{x.label === 'Established' ? x.value : <CountUp value={x.value} />}</b><span>{x.label}</span></div>)}</div>
      <ol className="timeline">{items.map((x) => <li key={x.year}><span className="tlYear">{x.year}</span><div className="tlCard"><h3>{x.title}</h3><p>{x.text}</p></div></li>)}</ol>
    </>
  );
}

function Mission({ a }) {
  return (
    <>
      <div className="grid two mvGrid">
        <div className="mvCard vis"><span className="mvIc"><Icon name="eye" size={28} /></span><h3>Our vision</h3><p>{a.vision}</p></div>
        <div className="mvCard mis"><span className="mvIc"><Icon name="flag" size={28} /></span><h3>Our mission</h3><ul>{a.mission.map((m) => <li key={m}><Icon name="check" size={16} />{m}</li>)}</ul></div>
      </div>
      <div className="values"><b><Icon name="heart" size={18} /> Our values</b>{a.values.map((v) => <span key={v}>{v}</span>)}</div>
    </>
  );
}

function Director({ d }) {
  return (
    <div className="director">
      <div className="dirPhoto"><Img src={d.photo} alt={d.name} className="dirImg"><span className="dirImg" /></Img></div>
      <div className="dirBody">
        <span className="qm" aria-hidden="true">“</span>
        {d.message.map((m, i) => <p key={i} className={i === 0 ? 'dirHi' : ''}>{m}</p>)}
        <div className="dirSign"><b>{d.name}</b><span>{d.role}</span></div>
      </div>
    </div>
  );
}

function Method({ items }) {
  return <ol className="method">{items.map((x, i) => <li key={x.title}><span className="mNo">{i + 1}</span><span className="mIc"><Icon name={x.icon} size={28} /></span><h3>{x.title}</h3><p>{x.text}</p></li>)}</ol>;
}

function Clip({ m }) {
  const body = (
    <>
      <div className="clipTop"><Icon name="news" size={16} /><b>{m.source}</b><span>{new Date(m.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span></div>
      {m.image ? <Img src={m.image} alt={m.title} className="clipImg"><span /></Img> : <div className="clipPaper"><h3>{m.title}</h3></div>}
      {m.image && <p className="clipTitle">{m.title}</p>}
    </>
  );
  const link = m.url || m.image;
  return <article className="clip">{link ? <a href={link} target="_blank" rel="noopener noreferrer">{body}</a> : body}<Sample s={m.sample} /></article>;
}

function Media({ items }) {
  const [tab, setTab] = useState('All');
  const list = items.filter((m) => tab === 'All' || (tab === 'Newspaper' && m.type === 'news') || (tab === 'Videos' && m.type === 'video'));
  return (
    <>
      <Tabs items={['All', 'Newspaper', 'Videos']} value={tab} onChange={setTab} />
      <div className="grid mediaGrid" key={tab}>{list.map((m) => m.type === 'news'
        ? <Clip key={m.id} m={m} />
        : <article className="card vid" key={m.id}><VideoPlayer url={m.video} thumb={m.thumb} title={m.title} resetKey={m.id} /><h3>{m.title}</h3><p className="muted">{m.source}</p><Sample s={m.sample} /></article>)}</div>
    </>
  );
}

export function About() {
  const s = useApi(api.about);
  return (
    <>
      <PageBanner crumb="About us" tag="About MyAcademy" title="Learn · Practice · Achieve" text="Our vision is to make strong coaching accessible to every serious student, with small batches, regular tests and caring mentors."
        image="/images/banners/page-about.jpg" chips={['Small batches', 'Concept-first teaching', 'Weekly tests']} tone="maroon" buttons={[{ label: 'Visit our centre', to: '/contact' }, { label: 'See courses', to: '/courses', ghost: true }]} />
      <SubNav sections={SECTIONS} />
      <div className="wrap cBody">
        <Load state={s}>{(a) => <>
          <section id="why" className="cSec"><SecHead title="Why MyAcademy" text="What students and parents like most about learning here." /><Reveal><Why items={a.why} /></Reveal></section>
          <section id="legacy" className="cSec"><SecHead title="Our legacy" text="Where we started, and how we have grown." /><Reveal><Legacy stats={a.stats} items={a.legacy} /></Reveal></section>
          <section id="mission" className="cSec"><SecHead title="Mission and vision" text="What we work for, every day." /><Reveal><Mission a={a} /></Reveal></section>
          <section id="director" className="cSec"><SecHead title="Director’s message" text="A few words from the person who started it all." /><Reveal><Director d={a.director} /></Reveal></section>
          <section id="method" className="cSec"><SecHead title="Teaching methodology" text="Our five-step cycle that turns effort into results." /><Reveal><Method items={a.method} /></Reveal></section>
          <section id="media" className="cSec"><SecHead title="MyAcademy in the media" text="Newspaper coverage and videos about our students and our work." /><Media items={a.media} /></section>
        </>}</Load>
        <p className="aboutCta"><Link className="btn lg" to="/admissions">Join MyAcademy</Link> <Link className="btn ghost lg" to="/contact">Talk to us</Link></p>
      </div>
    </>
  );
}
