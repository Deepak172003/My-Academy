import { Link } from 'react-router-dom';
import { api } from '../../api/client.js';
import { useApi } from '../../api/useApi.js';
import { Load, inr } from '../../components/Ui.jsx';
import Icon from '../../components/Icons.jsx';
import PageHead from '../../components/PageHead.jsx';
import { Chip } from '../../components/DataTable.jsx';
import { CountUp } from '../../components/HomeSections.jsx';
import Reveal from '../../components/Reveal.jsx';

function MiniBars({ title, unit, data }) {
  const max = Math.max(...data.map((d) => d.v));
  return (
    <div className="card chart"><h3>{title}</h3>
      <div className="miniChart">{data.map((d) => <div key={d.m} className="miniCol"><em>{d.v}{unit}</em><i style={{ '--h': `${(d.v / max) * 100}%` }} /><span>{d.m}</span></div>)}</div></div>
  );
}

export default function AdminDashboard() {
  const s = useApi(api.adminDashboard);
  return (
    <>
      <PageHead title="Dashboard" text="A quick look at your institute today.">
        <Link className="btn sm" to="/admin/students?add=1"><Icon name="plus" size={16} /> Add student</Link>
        <Link className="btn ghost sm" to="/admin/faculty?add=1">Add faculty</Link>
        <Link className="btn ghost sm" to="/admin/news?add=1">Post news</Link>
      </PageHead>
      <Load state={s}>{(d) => (
        <>
          <div className="grid aStats">{d.stats.map((x) => (
            <Link to={x.to} className="pStat link" key={x.label}><span className="pIc"><Icon name={x.icon} size={22} /></span><b>{/^\d+$/.test(x.value) ? <CountUp value={x.value} /> : x.value}</b><small>{x.label}</small></Link>))}</div>
          <Reveal>
            <div className="grid chartGrid2"><MiniBars title="Enrollments per month" unit="" data={d.trend} /><MiniBars title="Fees collected (₹ lakh)" unit="L" data={d.collection} /></div>
          </Reveal>
          <div className="pTwo">
            <section><h2 className="pH">Recent enrollments</h2>
              <ul className="actList">{d.recent.map((e) => <li key={e.id}><span className="actIc"><Icon name="user" size={18} /></span><span><b>{e.student}</b><br /><small>{e.course} · {e.batch}</small></span><small>{inr(e.paid)} of {inr(e.fee)}</small></li>)}</ul></section>
            <section><h2 className="pH">New enquiries</h2>
              {d.enquiries.length ? <ul className="actList">{d.enquiries.map((q) => <li key={q.id}><span className="actIc"><Icon name="mail" size={18} /></span><span><b>{q.name}</b> <Chip>{q.source}</Chip><br /><small>{q.message}</small></span><a className="btn sm" href={`tel:${q.phone.replace(/\s/g, '')}`}>Call</a></li>)}</ul> : <p className="muted">No new enquiries.</p>}
              <p><Link to="/admin/enquiries">See all enquiries →</Link></p></section>
          </div>
        </>)}</Load>
    </>
  );
}
