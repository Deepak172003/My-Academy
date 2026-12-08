import { NavLink, Routes, Route, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { api } from '../api/client.js';
import { useApi } from '../api/useApi.js';
import { useAuth } from '../context/AuthContext.jsx';
import { Load, Page, inr } from '../components/Ui.jsx';

const Dashboard = () => { const s = useApi(api.dashboard); return <Load state={s}>{(d) => (
  <div className="grid"><div className="card"><h3>Enrolled</h3><p>{d.course}</p></div>
    <div className="card"><h3>Next class</h3><p>{d.nextClass.subject}, {d.nextClass.time}<br />Room {d.nextClass.room}</p></div>
    <div className="card"><h3>Recent activity</h3><ul>{d.activity.map((a) => <li key={a}>{a}</li>)}</ul></div></div>)}</Load>; };

const Alerts = () => { const s = useApi(api.notifications); return <Load state={s}>{(d) => <div className="card">{d.map((n) => <div className="row" key={n.id}><span>{n.text}</span><span className="muted">{n.when}</span></div>)}</div>}</Load>; };

const Tests = () => { const s = useApi(api.tests); return <Load state={s}>{(d) => <div className="card scroll"><table><thead><tr><th>Test</th><th>Date</th><th>Score</th><th>All India rank</th></tr></thead>
  <tbody>{d.map((t) => <tr key={t.id}><td>{t.name}</td><td>{t.date}</td><td>{t.score}</td><td>{t.rank ?? '–'}</td></tr>)}</tbody></table></div>}</Load>; };

const Materials = () => { const s = useApi(api.materials); return <Load state={s}>{(d) => <div className="card">{d.map((m) => <div className="row" key={m.id}><a href={m.url}>{m.title}</a><span className="muted">{m.type}</span></div>)}</div>}</Load>; };

const Performance = () => { const s = useApi(api.performance); return <Load state={s}>{(d) => <div className="card">
  {d.subjects.map((x) => <div className="row" key={x.name}><span className="lbl">{x.name}</span><div className="meter"><i style={{ width: x.pct + '%' }} /></div><b>{x.pct}%</b></div>)}
  <p>Predicted rank range: <b>{d.predictedRank}</b></p></div>}</Load>; };

const Account = () => { const s = useApi(api.account); return <Load state={s}>{(d) => <div className="grid">
  <div className="card"><h3>Profile</h3><p>{d.name}<br />Batch {d.batch}<br />{d.email}</p></div>
  <div className="card"><h3>Fees</h3><p>Paid {inr(d.fees.paid)} of {inr(d.fees.total)}<br />Due {inr(d.fees.due)} by {d.fees.dueDate}</p></div></div>}</Load>; };

const tabs = [['', 'Dashboard'], ['alerts', 'Class alerts'], ['tests', 'My tests'], ['materials', 'Study materials'], ['performance', 'Performance'], ['account', 'My account']];
export function Portal() {
  const { user } = useAuth();
  return (
    <Page title={`Welcome, ${user.name}`}>
      <div className="tabs">{tabs.map(([p, t]) => <NavLink key={p} to={'/portal' + (p ? '/' + p : '')} end>{t}</NavLink>)}</div>
      <Routes><Route index element={<Dashboard />} /><Route path="alerts" element={<Alerts />} /><Route path="tests" element={<Tests />} />
        <Route path="materials" element={<Materials />} /><Route path="performance" element={<Performance />} /><Route path="account" element={<Account />} /></Routes>
    </Page>
  );
}
