import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api } from '../../api/client.js';
import { useApi } from '../../api/useApi.js';
import { Load } from '../../components/Ui.jsx';
import Icon from '../../components/Icons.jsx';
import PageHead from '../../components/PageHead.jsx';
import DataTable, { Chip } from '../../components/DataTable.jsx';
import Modal from '../../components/Modal.jsx';
import ObjForm from '../../components/ObjForm.jsx';

export default function Students() {
  const [tick, setTick] = useState(0); const s = useApi(api.adminStudents, [tick]);
  const [sp, setSp] = useSearchParams(); const [open, setOpen] = useState(sp.get('add') === '1');
  const [q, setQ] = useState(''); const [st, setSt] = useState('All'); const [msg, setMsg] = useState('');
  const reload = (m) => { setTick((t) => t + 1); setMsg(m || ''); };
  const close = () => { setOpen(false); setSp({}); };
  const cols = [
    { key: 'id', label: 'ID' }, { key: 'name', label: 'Student', render: (r) => <><b>{r.name}</b><br /><small className="muted">{r.phone}</small></> },
    { key: 'class', label: 'Class' }, { key: 'course', label: 'Course' },
    { key: 'fee', label: 'Fees', render: (r) => <Chip tone={r.fee === 'Paid' ? 'green' : r.fee === 'Partial' ? 'amber' : 'grey'}>{r.fee}</Chip> },
    { key: 'status', label: 'Status', render: (r) => <Chip tone={r.status === 'Active' ? 'green' : 'grey'}>{r.status}</Chip> },
    { key: 'a', label: 'Actions', render: (r) => (
      <span className="rowBtns"><Link className="btn ghost sm" to="/admin/enrollments?add=1">Enrol</Link>
        <button className="btn ghost sm" onClick={async () => { await api.updateStudent({ id: r.id, status: r.status === 'Active' ? 'Inactive' : 'Active' }); reload(`${r.name} is now ${r.status === 'Active' ? 'inactive' : 'active'}.`); }}>{r.status === 'Active' ? 'Deactivate' : 'Activate'}</button>
        <button className="iconBtn" aria-label={`Delete ${r.name}`} onClick={async () => { if (window.confirm(`Delete ${r.name}? This also removes their enrollments.`)) { await api.deleteStudent(r.id); reload(`${r.name} was deleted.`); } }}><Icon name="trash" size={18} /></button></span>) },
  ];
  return (
    <>
      <PageHead title="Students" text="Add students, see their course and fee status, and manage their enrollment."><button className="btn sm" onClick={() => setOpen(true)}><Icon name="plus" size={16} /> Add student</button></PageHead>
      <div className="toolbar"><label className="search"><Icon name="search" size={18} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, ID or phone" aria-label="Search students" /></label>
        <div className="chips">{['All', 'Active', 'Inactive'].map((x) => <button key={x} className={`fchip${st === x ? ' on' : ''}`} onClick={() => setSt(x)}>{x}</button>)}</div></div>
      {msg && <p className="ok" role="status">{msg}</p>}
      <Load state={s}>{(d) => <DataTable cols={cols} rows={d.filter((r) => (st === 'All' || r.status === st) && `${r.name} ${r.id} ${r.phone}`.toLowerCase().includes(q.toLowerCase()))} empty="No students match your search." />}</Load>
      {open && <Modal title="Add student" onClose={close}><ObjForm submitLabel="Add student" onSubmit={async (v) => { await api.addStudent(v); close(); reload(`${v.name} was added.`); }}
        fields={[{ name: 'name', label: 'Student name', required: true }, { name: 'phone', label: 'Mobile number', type: 'tel', required: true }, { name: 'email', label: 'Email', type: 'email' },
          { name: 'studentClass', label: 'Class', type: 'select', options: ['Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12', 'Dropper'] }, { name: 'parent', label: 'Parent or guardian' }, { name: 'city', label: 'City' }]} /></Modal>}
    </>
  );
}
