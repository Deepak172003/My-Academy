import { useState } from 'react';
import { api } from '../../api/client.js';
import { useApi } from '../../api/useApi.js';
import { Load } from '../../components/Ui.jsx';
import Icon from '../../components/Icons.jsx';
import PageHead from '../../components/PageHead.jsx';
import DataTable, { Chip } from '../../components/DataTable.jsx';
import Modal from '../../components/Modal.jsx';
import ObjForm from '../../components/ObjForm.jsx';

export default function Batches() {
  const [tick, setTick] = useState(0); const s = useApi(api.adminBatches, [tick]); const pl = useApi(api.courses);
  const [open, setOpen] = useState(false); const [msg, setMsg] = useState('');
  const cols = [
    { key: 'name', label: 'Batch', render: (r) => <><b>{r.name}</b><br /><small className="muted">{r.courseName}</small></> }, { key: 'timing', label: 'Timing' }, { key: 'room', label: 'Room' },
    { key: 'faculty', label: 'Faculty', render: (r) => r.faculty.length ? r.faculty.join(', ') : <span className="muted">Not assigned</span> },
    { key: 'seats', label: 'Seats filled', render: (r) => { const pct = Math.round((r.filled / r.seats) * 100); return <><b>{r.filled}/{r.seats}</b> <Chip tone={pct > 90 ? 'red' : 'green'}>{pct}%</Chip><div className="meter slim"><i style={{ width: pct + '%' }} /></div></>; } },
  ];
  return (
    <>
      <PageHead title="Batches" text="All running batches, their timing, teachers and seats."><button className="btn sm" onClick={() => setOpen(true)}><Icon name="plus" size={16} /> New batch</button></PageHead>
      {msg && <p className="ok" role="status">{msg}</p>}
      <Load state={s}>{(d) => <DataTable cols={cols} rows={d} />}</Load>
      {open && pl.data && <Modal title="New batch" onClose={() => setOpen(false)}><ObjForm submitLabel="Create batch" onSubmit={async (v) => { await api.addBatch(v); setOpen(false); setTick((t) => t + 1); setMsg(`${v.name} was created.`); }}
        fields={[{ name: 'name', label: 'Batch name', required: true, wide: true }, { name: 'course', label: 'Course', type: 'select', required: true, options: pl.data.map((p) => [p.id, p.name]) },
          { name: 'timing', label: 'Timing', required: true, placeholder: 'Mon–Sat, 7:00 AM to 1:00 PM' }, { name: 'room', label: 'Room' }, { name: 'seats', label: 'Seats', type: 'number', required: true }]} /></Modal>}
    </>
  );
}
