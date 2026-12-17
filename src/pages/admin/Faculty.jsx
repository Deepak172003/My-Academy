import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../../api/client.js';
import { useApi } from '../../api/useApi.js';
import { Load } from '../../components/Ui.jsx';
import Icon from '../../components/Icons.jsx';
import PageHead from '../../components/PageHead.jsx';
import { Chip } from '../../components/DataTable.jsx';
import Modal from '../../components/Modal.jsx';
import ObjForm from '../../components/ObjForm.jsx';

function Assign({ f, onDone }) {
  const b = useApi(api.adminBatches);
  if (b.loading) return <p className="muted">Loading…</p>;
  return <ObjForm submitLabel="Save batches" initial={{ batchIds: f.batches }} onSubmit={onDone} fields={[{ name: 'batchIds', label: `Batches for ${f.name}`, type: 'multi', wide: true, options: b.data.map((x) => [x.id, `${x.name} (${x.timing})`]) }]} />;
}

export default function Faculty() {
  const [tick, setTick] = useState(0); const s = useApi(api.adminFaculty, [tick]); const b = useApi(api.adminBatches, [tick]);
  const [sp, setSp] = useSearchParams(); const [add, setAdd] = useState(sp.get('add') === '1'); const [assign, setAssign] = useState(null); const [msg, setMsg] = useState('');
  const done = (m) => { setTick((t) => t + 1); setMsg(m); };
  const closeAdd = () => { setAdd(false); setSp({}); };
  return (
    <>
      <PageHead title="Faculty" text="Add teachers and assign them to batches."><button className="btn sm" onClick={() => setAdd(true)}><Icon name="plus" size={16} /> Add faculty</button></PageHead>
      {msg && <p className="ok" role="status">{msg}</p>}
      <Load state={s}>{(d) => <div className="grid facGrid">{d.map((f) => (
        <article className="facCard" key={f.id}>
          <span className="bigAv" aria-hidden="true">{f.name.replace(/^Dr\.\s*/, '').split(' ').map((w) => w[0]).slice(0, 2).join('')}</span>
          <h3>{f.name}</h3><p className="facSub">{f.subject}</p><p className="muted small">{f.qualification}{f.experience && ` · ${f.experience}`}</p>
          <div className="facBatches">{f.batches.length ? f.batches.map((id) => <Chip key={id} tone="red">{(b.data?.find((x) => x.id === id) || { name: id }).name}</Chip>) : <span className="muted small">No batches yet</span>}</div>
          <div className="rowBtns"><button className="btn sm" onClick={() => setAssign(f)}>Assign batches</button>{f.phone && <a className="btn ghost sm" href={`tel:${f.phone.replace(/\s/g, '')}`}>Call</a>}</div>
        </article>))}</div>}</Load>
      {add && <Modal title="Add faculty" onClose={closeAdd}><ObjForm submitLabel="Add faculty" onSubmit={async (v) => { await api.addFaculty(v); closeAdd(); done(`${v.name} was added.`); }}
        fields={[{ name: 'name', label: 'Full name', required: true }, { name: 'subject', label: 'Subject', type: 'select', required: true, options: ['Physics', 'Chemistry', 'Maths', 'Biology', 'English', 'Science', 'Social Science'] },
          { name: 'qualification', label: 'Qualification' }, { name: 'experience', label: 'Experience', placeholder: 'e.g. 8 years' }, { name: 'phone', label: 'Mobile', type: 'tel' }, { name: 'email', label: 'Email', type: 'email' }]} /></Modal>}
      {assign && <Modal title="Assign batches" onClose={() => setAssign(null)} wide><Assign f={assign} onDone={async (v) => { await api.assignBatches({ id: assign.id, batchIds: v.batchIds }); setAssign(null); done(`Batches updated for ${assign.name}.`); }} /></Modal>}
    </>
  );
}
