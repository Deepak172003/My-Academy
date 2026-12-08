import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client.js';
import { useApi } from '../api/useApi.js';
import { Load } from '../components/Ui.jsx';
import Icon from '../components/Icons.jsx';
import SubNav from '../components/SubNav.jsx';
import VideoPlayer from '../components/VideoPlayer.jsx';
import PageBanner from '../components/PageBanner.jsx';
import Reveal from '../components/Reveal.jsx';
import { CountUp, Coverflow, Tabs, Avatar } from '../components/HomeSections.jsx';

const SECTIONS = [['rankers', 'Top rankers'], ['analysis', 'Results analysis'], ['stories', 'Success stories']];
const COLORS = ['#b31720', '#15161a', '#e0485a', '#9a9ca6'];

function Head({ title, text }) { return <div className="secHead"><div><h2>{title}</h2><p className="muted">{text}</p></div></div>; }

/* ---- analysis charts (plain CSS and SVG, they animate when scrolled into view) ---- */
function Bars({ data }) {
  const max = Math.max(...data.map((d) => d.value));
  return <div className="hbars">{data.map((d) => (
    <div className="hrow" key={d.label}><span>{d.label}</span><div className="hbar"><i style={{ '--w': `${(d.value / max) * 100}%` }} /></div><b>{d.value.toLocaleString('en-IN')}</b></div>))}</div>;
}
function Columns({ data }) {
  const max = Math.max(...data.flatMap((d) => [d.jee, d.neet]));
  return (
    <div>
      <div className="cols">{data.map((d) => (
        <div className="colGrp" key={d.year}>
          <div className="colPair">
            <div className="colBox"><em>{d.jee}</em><i className="c1" style={{ '--h': `${(d.jee / max) * 100}%` }} /></div>
            <div className="colBox"><em>{d.neet}</em><i className="c2" style={{ '--h': `${(d.neet / max) * 100}%` }} /></div>
          </div>
          <span>{d.year}</span>
        </div>))}</div>
      <p className="legend inline"><span><i style={{ background: COLORS[0] }} />IIT-JEE</span><span><i style={{ background: COLORS[1] }} />NEET</span></p>
    </div>
  );
}
function Donut({ data }) {
  const total = data.reduce((a, d) => a + d.value, 0);
  let off = 0;
  return (
    <div className="donutWrap">
      <svg viewBox="0 0 42 42" className="donut" role="img" aria-label="Where our students are placed">
        <circle cx="21" cy="21" r="15.915" fill="none" stroke="#ececef" strokeWidth="6" />
        {data.map((d, i) => { const len = (d.value / total) * 100; const c = <circle key={d.label} className="seg" cx="21" cy="21" r="15.915" fill="none" stroke={COLORS[i % 4]} strokeWidth="6" strokeDashoffset={-off} transform="rotate(-90 21 21)" style={{ '--d': `${len} ${100 - len}` }} />; off += len; return c; })}
        <text x="21" y="21.5" textAnchor="middle" className="dTot">{total.toLocaleString('en-IN')}</text>
        <text x="21" y="26" textAnchor="middle" className="dSub">selections</text>
      </svg>
      <ul className="legend">{data.map((d, i) => <li key={d.label}><i style={{ background: COLORS[i % 4] }} />{d.label}<b>{d.value.toLocaleString('en-IN')}</b></li>)}</ul>
    </div>
  );
}
function Analysis({ a }) {
  return (
    <Reveal>
      <div className="grid tiles">{a.stats.map((x) => <div key={x.label} className={`tile ${x.theme}`}><b><CountUp value={x.value} /></b><span>{x.label}</span></div>)}</div>
      <div className="grid chartGrid">
        <div className="card chart"><h3>Selections by exam</h3><p className="muted">Number of students, last five years</p><Bars data={a.byExam} /></div>
        <div className="card chart"><h3>Year-wise selections</h3><p className="muted">IIT-JEE and NEET, year by year</p><Columns data={a.byYear} /></div>
        <div className="card chart"><h3>Where our students are placed</h3><p className="muted">All selections, last five years</p><Donut data={a.placement} /></div>
      </div>
    </Reveal>
  );
}

/* ---- success stories with a video player ---- */
function Stories({ items }) {
  const [i, setI] = useState(0);
  const cur = items[i];
  return (
    <div className="stories">
      <div className="stMain">
        <VideoPlayer url={cur.video} thumb={cur.thumb} title={`${cur.name}’s success story`} resetKey={cur.id} />
        <div className="card stText"><span className="qm" aria-hidden="true">“</span><p>{cur.story}</p>
          <div className="fcap"><Avatar name={cur.name} photo={cur.photo} /><div><b>{cur.name}</b><span className="tags">{cur.result}<i>{cur.category}</i></span></div></div></div>
      </div>
      <div className="stList" role="tablist" aria-label="More success stories">{items.map((x, k) => (
        <button key={x.id} role="tab" aria-selected={k === i} className={`stItem${k === i ? ' on' : ''}`} onClick={() => setI(k)}>
          <Avatar name={x.name} photo={x.photo} /><span><b>{x.name}</b><small>{x.result}</small></span><span className="stGo"><Icon name="play" size={16} /></span>
        </button>))}</div>
    </div>
  );
}

export function Results() {
  const r = useApi(api.results), an = useApi(api.resultsAnalysis), st = useApi(api.successStories);
  const [exam, setExam] = useState('All');
  return (
    <>
      <PageBanner crumb="Results" tag="Our pride" title="Results and achievements" text="Hard work, regular testing and the right guidance. Meet our top rankers, see the numbers and hear how our students did it."
        image="/images/banners/page-results.jpg" chips={['Top rankers', 'Results analysis', 'Success stories']} buttons={[{ label: 'Join the next batch', to: '/admissions' }, { label: 'See courses', to: '/courses', ghost: true }]} />
      <SubNav sections={SECTIONS} />
      <div className="wrap cBody">
        <section id="rankers" className="cSec">
          <Head title="Top rankers" text="The students who made us proud. Tap a card or use the arrows." />
          <Load state={r}>{(d) => {
            const list = exam === 'All' ? d : d.filter((x) => x.exam === exam);
            return <><Tabs items={['All', ...new Set(d.map((x) => x.exam))]} value={exam} onChange={setExam} /><Coverflow key={exam} items={list} /></>;
          }}</Load>
        </section>
        <section id="analysis" className="cSec">
          <Head title="Results analysis" text="Our results in numbers: how many students, in which exams and where they went next." />
          <Load state={an}>{(d) => <Analysis a={d} />}</Load>
        </section>
        <section id="stories" className="cSec">
          <Head title="Success stories" text="Watch our students tell their story in their own words." />
          <Load state={st}>{(d) => <Stories items={d} />}</Load>
        </section>
      </div>
    </>
  );
}
