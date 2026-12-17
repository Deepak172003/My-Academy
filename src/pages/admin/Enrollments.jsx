import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../../api/client.js';
import { useApi } from '../../api/useApi.js';
import { Load, inr } from '../../components/Ui.jsx';
import Icon from '../../components/Icons.jsx';
import PageHead from '../../components/PageHead.jsx';
import DataTable, { Chip } from '../../components/DataTable.jsx';
import Modal from '../../components/Modal.jsx';
import ObjForm from '../../components/ObjForm.jsx';

function NewEnrollment({ onDone }) {
  const st = useApi(api.adminStudents), pl = useApi(api.courses), bt = useApi(api.adminBatches);
  const [plan, setPlan] = useState('');
  if (st.loading || pl.loading || bt.loading) return <p className="muted">Loading…</p>;
  const batches = bt.data.filter((b) => !plan || b.course === plan);
  return (
    <>
      <label className="planPick">Course (pick first to filter batches)<select value={plan} onChange={(e) => setPlan(e.target.value)}><option value="">All courses</option>{pl.data.map((p) => <option key={p.id} value={p.id}>{p.name}, {inr(p.fee)}</option>)}</select></label>
      <ObjForm submitLabel="Enrol student" onSubmit={onDone}
        fields={[{ name: 'studentId', label: 'Student', type: 'select', required: true, options: st.data.map((s) => [s.id, `${s.name} (${s.id})`]) },
          { name: 'planId', label: 'Course', type: 'select', required: true, options: pl.data.map((p) => [p.id, p.name]) },
          { name: 'batchId', label: 'Batch', type: 'select', required: true, options: batches.map((b) => [b.id, `${b.name} (${b.seats - b.filled} seats left)`]) },
          { name: 'option', label: 'First payment', type: 'select', required: true, options: [['full', 'Full fee now'], ['inst', 'First instalment (40%)']] }]} />
    </>
  );
}

export default function Enrollments() {
  const [tick, setTick] = useState(0); const s = useApi(api.adminEnrollments, [tick]);
  const [sp, setSp] = useSearchParams(); const [open, setOpen] = useState(sp.get('add') === '1'); const [msg, setMsg] = useState('');
  const close = () => { setOpen(false); setSp({}); };
  const cols = [
    { key: 'student', label: 'Student', render: (r) => <><b>{r.student}</b><br /><small className="muted">{r.studentId}</small></> }, { key: 'course', label: 'Course' }, { key: 'batch', label: 'Batch' },
    { key: 'date', label: 'Date' }, { key: 'fee', label: 'Total fee', render: (r) => inr(r.fee) },
    { key: 'paid', label: 'Paid', render: (r) => <><b>{inr(r.paid)}</b><div className="meter slim"><i style={{ width: `${(r.paid / r.fee) * 100}%` }} /></div></> },
    { key: 'st', label: 'Status', render: (r) => <Chip tone={r.paid >= r.fee ? 'green' : 'amber'}>{r.paid >= r.fee ? 'Fully paid' : 'Instalments'}</Chip> },
  ];
  return (
    <>
      <PageHead title="Enrollments" text="Enrol a student into a course and batch, and see what has been paid."><button className="btn sm" onClick={() => setOpen(true)}><Icon name="plus" size={16} /> New enrollment</button></PageHead>
      {msg && <p className="ok" role="status">{msg}</p>}
      <Load state={s}>{(d) => <DataTable cols={cols} rows={[...d].reverse()} />}</Load>
      {open && <Modal title="New enrollment" onClose={close}><NewEnrollment onDone={async (v) => { await api.addEnrollment(v); close(); setTick((t) => t + 1); setMsg('Enrollment added and the first payment was recorded.'); }} /></Modal>}
    </>
  );
}
