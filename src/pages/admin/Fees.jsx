import { useState } from 'react';
import { api } from '../../api/client.js';
import { useApi } from '../../api/useApi.js';
import { Load, inr } from '../../components/Ui.jsx';
import PageHead from '../../components/PageHead.jsx';
import DataTable, { Chip } from '../../components/DataTable.jsx';

export default function Fees() {
  const s = useApi(api.adminFees); const [msg, setMsg] = useState('');
  return (
    <>
      <PageHead title="Fees" text="Money received, money pending and every payment receipt." />
      {msg && <p className="ok" role="status">{msg}</p>}
      <Load state={s}>{(d) => (
        <>
          <div className="grid feeSum"><div className="pStat ok"><small>Collected</small><b>{inr(d.collected)}</b></div><div className="pStat warn"><small>Pending</small><b>{inr(d.pending)}</b></div><div className="pStat"><small>Payments</small><b>{d.payments.length}</b></div></div>
          <h2 className="pH">Pending dues</h2>
          <DataTable empty="No dues. Everyone is paid up." rows={d.dues} cols={[{ key: 'student', label: 'Student', render: (r) => <b>{r.student}</b> }, { key: 'course', label: 'Course' }, { key: 'paid', label: 'Paid', render: (r) => inr(r.paid) },
            { key: 'due', label: 'Due', render: (r) => <Chip tone="red">{inr(r.due)}</Chip> }, { key: 'a', label: '', render: (r) => <button className="btn ghost sm" onClick={() => setMsg(`Reminder sent to ${r.student} (demo).`)}>Send reminder</button> }]} />
          <h2 className="pH">Payments received</h2>
          <DataTable rows={d.payments} cols={[{ key: 'date', label: 'Date' }, { key: 'student', label: 'Student', render: (r) => <b>{r.student}</b> }, { key: 'amount', label: 'Amount', render: (r) => inr(r.amount) }, { key: 'mode', label: 'Mode' }, { key: 'receipt', label: 'Receipt' },
            { key: 'status', label: 'Status', render: (r) => <Chip tone={r.status === 'Paid' ? 'green' : 'amber'}>{r.status}</Chip> }]} />
        </>)}</Load>
    </>
  );
}
