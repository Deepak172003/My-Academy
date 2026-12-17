import { useState } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import { api } from '../api/client.js';
import { useApi } from '../api/useApi.js';
import { useAuth } from '../context/AuthContext.jsx';
import { Load, inr } from '../components/Ui.jsx';
import Icon from '../components/Icons.jsx';
import Panel from '../components/Panel.jsx';
import PageHead from '../components/PageHead.jsx';
import { Chip } from '../components/DataTable.jsx';
import { CountUp, Tabs } from '../components/HomeSections.jsx';

const NAV = [
  { to: '/portal', label: 'Overview', icon: 'grid', end: true }, { to: '/portal/materials', label: 'Study materials', icon: 'book' },
  { to: '/portal/classes', label: 'Classes and alerts', icon: 'calendar' }, { to: '/portal/tests', label: 'Tests and marks', icon: 'paper' },
  { to: '/portal/performance', label: 'Performance', icon: 'chart' }, { to: '/portal/account', label: 'My account', icon: 'user' },
];

function UpcomingList({ items }) {
  return <ul className="upList">{items.map((u) => (
    <li key={u.id}><div className="upWhen"><b>{u.day}</b><span>{u.time}</span></div>
      <div className="upWhat"><b>{u.subject}</b><span>{u.topic}{u.teacher && ` · ${u.teacher}`}{u.room && ` · Room ${u.room}`}</span></div><Chip tone={u.kind === 'Test' ? 'red' : 'green'}>{u.kind}</Chip></li>))}</ul>;
}

function Overview() {
  const s = useApi(api.dashboard);
  return (
    <Load state={s}>{(d) => (
      <>
        <div className="welcome">
          <div><small>Welcome back</small><h1>{d.student.name}</h1><p>{d.student.batch} · Student ID {d.student.id}</p></div>
          <div className="wNext"><Icon name="live" size={22} /><div><small>Next class</small><b>{d.upcoming[0].subject}, {d.upcoming[0].day} {d.upcoming[0].time}</b></div></div>
        </div>
        <div className="grid pStats">{d.stats.map((x) => <div className="pStat" key={x.label}><span className="pIc"><Icon name={x.icon} size={22} /></span><b><CountUp value={x.value} /></b><small>{x.label}</small></div>)}</div>
        <h2 className="pH">Enrolled courses</h2>
        <div className="grid pCourses">{d.courses.map((c) => (
          <article className="pCourse" key={c.id}>
            <h3>{c.name}</h3><p className="muted">{c.batch}</p><p className="small"><Icon name="users" size={16} /> {c.faculty}</p>
            <div className="prog"><div className="progTop"><span>Syllabus covered</span><b>{c.progress}%</b></div><div className="meter"><i style={{ width: c.progress + '%' }} /></div></div>
            <p className="small"><Icon name="paper" size={16} /> {c.next}</p>
            <Link className="btn sm" to="/portal/materials">Study material</Link>
          </article>))}</div>
        <div className="pTwo">
          <section><h2 className="pH">Upcoming classes</h2><UpcomingList items={d.upcoming} /></section>
          <section><h2 className="pH">Recent activity</h2>
            <ul className="actList">{d.activity.map((a) => <li key={a.id}><span className="actIc"><Icon name={a.icon} size={18} /></span><span>{a.text}</span><small>{a.when}</small></li>)}</ul></section>
        </div>
      </>)}</Load>
  );
}

function Materials() {
  const s = useApi(api.materials);
  const [tab, setTab] = useState('Notes & PDFs'); const [q, setQ] = useState(''); const [sub, setSub] = useState('All');
  return (
    <>
      <PageHead title="Study materials" text="Notes, previous-year papers and book suggestions from your teachers." />
      <Load state={s}>{(m) => {
        const match = (x) => (sub === 'All' || x.subject === sub) && `${x.title} ${x.chapter || ''} ${x.exam || ''} ${x.author || ''}`.toLowerCase().includes(q.toLowerCase());
        return <>
          <Tabs items={['Notes & PDFs', 'Previous year papers', 'Recommended books']} value={tab} onChange={(t) => { setTab(t); setSub('All'); }} />
          <div className="toolbar"><label className="search"><Icon name="search" size={18} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search material" aria-label="Search material" /></label>
            {tab !== 'Previous year papers' && <div className="chips">{['All', 'Physics', 'Chemistry', 'Maths'].map((x) => <button key={x} className={`fchip${sub === x ? ' on' : ''}`} onClick={() => setSub(x)}>{x}</button>)}</div>}</div>
          {tab === 'Notes & PDFs' && <div className="grid matGrid">{m.notes.filter(match).map((n) => (
            <article className="matCard" key={n.id}><span className="matIc"><Icon name="notes" size={26} /></span><div><h3>{n.title}</h3><p className="muted">{n.chapter} · {n.size}</p><Chip>{n.subject}</Chip></div>
              <a className="btn sm" href={n.url} download><Icon name="download" size={16} /> PDF</a></article>))}</div>}
          {tab === 'Previous year papers' && <div className="card"><ul className="paperList">{m.papers.filter(match).map((p) => (
            <li key={p.id}><span className="matIc sm"><Icon name="paper" size={20} /></span><div><b>{p.title}</b><small>{p.exam} · {p.year}</small></div><a className="btn ghost sm" href={p.url} download><Icon name="download" size={16} /> Download</a></li>))}</ul></div>}
          {tab === 'Recommended books' && <div className="grid matGrid">{m.books.filter(match).map((b) => (
            <article className="bookCard" key={b.id}><span className="matIc"><Icon name="book" size={26} /></span><div><h3>{b.title}</h3><p className="muted">{b.author}</p><p>{b.note}</p><Chip tone="red">{b.subject}</Chip></div></article>))}</div>}
        </>;
      }}</Load>
    </>
  );
}

function Classes() {
  const d = useApi(api.dashboard), n = useApi(api.notifications);
  return (
    <>
      <PageHead title="Classes and alerts" text="Your timetable for the coming days and the latest class notices." />
      <div className="pTwo">
        <section><h2 className="pH">Upcoming classes</h2><Load state={d}>{(x) => <UpcomingList items={x.upcoming} />}</Load></section>
        <section><h2 className="pH">Class alerts</h2><Load state={n}>{(x) => <ul className="actList">{x.map((a) => <li key={a.id}><span className="actIc"><Icon name="bell" size={18} /></span><span>{a.text}</span><small>{a.when}</small></li>)}</ul>}</Load></section>
      </div>
    </>
  );
}

const Tests = () => { const s = useApi(api.tests); return (<><PageHead title="Tests and marks" text="Every test you have taken, with your score and rank." /><Load state={s}>{(d) => (
  <div className="card scroll"><table><thead><tr><th>Test</th><th>Date</th><th>Score</th><th>All India rank</th></tr></thead>
    <tbody>{d.map((t) => <tr key={t.id}><td><b>{t.name}</b></td><td>{t.date}</td><td><Chip tone="green">{t.score}</Chip></td><td>{t.rank ?? '–'}</td></tr>)}</tbody></table></div>)}</Load></>); };

const Performance = () => { const s = useApi(api.performance); return (<><PageHead title="Performance" text="Where you stand in each subject." /><Load state={s}>{(d) => (
  <div className="card perf">{d.subjects.map((x) => <div className="row" key={x.name}><span className="lbl">{x.name}</span><div className="meter"><i style={{ width: x.pct + '%' }} /></div><b>{x.pct}%</b></div>)}
    <p className="predict"><Icon name="target" size={20} /> Predicted rank range: <b>{d.predictedRank}</b></p></div>)}</Load></>); };

function Account({ onLogout }) {
  const [tick, setTick] = useState(0); const [busy, setBusy] = useState('');
  const s = useApi(api.account, [tick]);
  async function pay(i) {
    setBusy(i.id);
    try { const r = await api.payInstalment({ id: i.id }); if (r.paymentUrl) { window.location.href = r.paymentUrl; return; } setTick((t) => t + 1); } finally { setBusy(''); }
  }
  return (
    <>
      <PageHead title="My account" text="Your profile, fee details and receipts."><button className="btn ghost" onClick={onLogout}><Icon name="logout" size={18} /> Log out</button></PageHead>
      <Load state={s}>{({ profile: p, fees: f }) => (
        <>
          <section className="card profile">
            <span className="bigAv" aria-hidden="true">{p.name.split(' ').map((w) => w[0]).join('')}</span>
            <div className="profGrid">
              <div><small>Name</small><b>{p.name}</b></div><div><small>Student ID</small><b>{p.id}</b></div><div><small>Course</small><b>{p.course}</b></div><div><small>Batch</small><b>{p.batch}</b></div>
              <div><small>Mobile</small><b>{p.phone}</b></div><div><small>Email</small><b>{p.email}</b></div><div><small>Parent</small><b>{p.parent}</b></div><div><small>City</small><b>{p.city}</b></div>
            </div>
          </section>
          <h2 className="pH">Fee details</h2>
          <div className="grid feeSum"><div className="pStat"><small>Total fee</small><b>{inr(f.total)}</b></div><div className="pStat ok"><small>Paid</small><b>{inr(f.paid)}</b></div><div className={`pStat${f.due ? ' warn' : ''}`}><small>Due</small><b>{inr(f.due)}</b></div></div>
          <div className="card scroll"><table><thead><tr><th>Instalment</th><th>Due date</th><th>Amount</th><th>Status</th><th><span className="sr">Action</span></th></tr></thead>
            <tbody>{f.instalments.map((i) => (
              <tr key={i.id}><td><b>{i.label}</b></td><td>{new Date(i.due).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</td><td>{inr(i.amount)}</td>
                <td><Chip tone={i.status === 'Paid' ? 'green' : 'red'}>{i.status}</Chip></td>
                <td>{i.status === 'Paid' ? <span className="muted small">Receipt {i.receipt}</span> : <button className="btn sm" disabled={busy === i.id} onClick={() => pay(i)}>{busy === i.id ? 'Please wait…' : 'Pay now'}</button>}</td></tr>))}</tbody></table></div>
        </>)}</Load>
    </>
  );
}

export function Portal() {
  const { user, logout } = useAuth(); const nav = useNavigate();
  const out = () => { logout(); nav('/'); };
  return (
    <Panel brand="Student portal" user={user} nav={NAV} onLogout={out}>
      <Routes>
        <Route index element={<Overview />} /><Route path="materials" element={<Materials />} /><Route path="classes" element={<Classes />} />
        <Route path="tests" element={<Tests />} /><Route path="performance" element={<Performance />} /><Route path="account" element={<Account onLogout={out} />} />
      </Routes>
    </Panel>
  );
}
