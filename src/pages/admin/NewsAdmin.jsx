import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../../api/client.js';
import { useApi } from '../../api/useApi.js';
import { Load } from '../../components/Ui.jsx';
import Icon from '../../components/Icons.jsx';
import PageHead from '../../components/PageHead.jsx';
import DataTable, { Chip } from '../../components/DataTable.jsx';
import Modal from '../../components/Modal.jsx';
import ObjForm from '../../components/ObjForm.jsx';

const TYPES = [['news', 'News'], ['event', 'Event'], ['update', 'Update'], ['alert', 'Exam alert']];
export default function NewsAdmin() {
  const [tick, setTick] = useState(0); const s = useApi(api.news, [tick]);
  const [sp, setSp] = useSearchParams(); const [open, setOpen] = useState(sp.get('add') === '1'); const [msg, setMsg] = useState('');
  const close = () => { setOpen(false); setSp({}); };
  const cols = [
    { key: 'date', label: 'Date' }, { key: 'type', label: 'Type', render: (r) => <Chip tone={r.type === 'alert' ? 'red' : r.type === 'event' ? 'green' : 'grey'}>{(TYPES.find((t) => t[0] === r.type) || [0, r.type])[1]}</Chip> },
    { key: 'title', label: 'Title', render: (r) => <><b>{r.title}</b>{r.important && <> <Chip tone="amber">Important</Chip></>}<br /><small className="muted">{r.text}</small></> },
    { key: 'a', label: '', render: (r) => <button className="iconBtn" aria-label={`Delete ${r.title}`} onClick={async () => { if (window.confirm('Delete this post?')) { await api.deleteNews(r.id); setTick((t) => t + 1); setMsg('Post deleted.'); } }}><Icon name="trash" size={18} /></button> },
  ];
  return (
    <>
      <PageHead title="News and events" text="What you post here appears on the public News and Events page."><button className="btn sm" onClick={() => setOpen(true)}><Icon name="plus" size={16} /> New post</button></PageHead>
      {msg && <p className="ok" role="status">{msg}</p>}
      <Load state={s}>{(d) => <DataTable cols={cols} rows={d} />}</Load>
      {open && <Modal title="New post" onClose={close}><ObjForm submitLabel="Publish" onSubmit={async (v) => { await api.addNews(v); close(); setTick((t) => t + 1); setMsg('Published. It is now on the News page.'); }}
        fields={[{ name: 'type', label: 'Type', type: 'select', required: true, options: TYPES }, { name: 'date', label: 'Date', type: 'date' }, { name: 'title', label: 'Title', required: true, wide: true },
          { name: 'text', label: 'Details', type: 'textarea', required: true, wide: true }, { name: 'place', label: 'Place and time (for events)' }, { name: 'important', label: 'Show in the top ticker?', type: 'select', options: [['no', 'No'], ['yes', 'Yes']] }]} /></Modal>}
    </>
  );
}
