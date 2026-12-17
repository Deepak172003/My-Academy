import { useState } from 'react';
import { api } from '../../api/client.js';
import { useApi } from '../../api/useApi.js';
import { Load } from '../../components/Ui.jsx';
import PageHead from '../../components/PageHead.jsx';
import DataTable, { Chip } from '../../components/DataTable.jsx';

const STATUS = ['New', 'Contacted', 'Visited', 'Enrolled', 'Closed'];
export default function Enquiries() {
  const [tick, setTick] = useState(0); const s = useApi(api.adminEnquiries, [tick]); const [f, setF] = useState('All');
  const cols = [
    { key: 'date', label: 'Date' }, { key: 'name', label: 'Name', render: (r) => <><b>{r.name}</b><br /><a href={`tel:${r.phone.replace(/\s/g, '')}`}>{r.phone}</a></> }, { key: 'message', label: 'Message' },
    { key: 'source', label: 'Source', render: (r) => <Chip>{r.source}</Chip> },
    { key: 'status', label: 'Status', render: (r) => <select className="miniSel" aria-label={`Status of ${r.name}`} value={r.status} onChange={async (e) => { await api.setEnquiryStatus({ id: r.id, status: e.target.value }); setTick((t) => t + 1); }}>{STATUS.map((x) => <option key={x}>{x}</option>)}</select> },
  ];
  return (
    <>
      <PageHead title="Enquiries" text="Leads from the contact form, the scholarship test form, phone calls and walk-ins." />
      <div className="toolbar"><div className="chips">{['All', ...STATUS].map((x) => <button key={x} className={`fchip${f === x ? ' on' : ''}`} onClick={() => setF(x)}>{x}</button>)}</div></div>
      <Load state={s}>{(d) => <DataTable cols={cols} rows={d.filter((r) => f === 'All' || r.status === f)} empty="No enquiries in this list." />}</Load>
    </>
  );
}
