import { useState } from 'react';
// Small form that gives a plain object to onSubmit. fields: [{ name, label, type, required, options, placeholder, wide }]
// options: ['A', 'B'] or [[value, label], ...]
export default function ObjForm({ fields, submitLabel = 'Save', initial = {}, onSubmit }) {
  const [v, setV] = useState(() => Object.fromEntries(fields.map((f) => [f.name, initial[f.name] ?? (f.type === 'multi' ? [] : '')])));
  const [busy, setBusy] = useState(false); const [err, setErr] = useState('');
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value });
  async function go(e) { e.preventDefault(); setBusy(true); setErr(''); try { await onSubmit(v); } catch (x) { setErr(x.message); setBusy(false); } }
  return (
    <form className="objForm" onSubmit={go}>
      <div className="two">{fields.map((f) => (
        <label key={f.name} className={f.wide ? 'wide' : ''}>{f.label}{f.required ? ' *' : ''}
          {f.type === 'textarea' ? <textarea rows="4" required={f.required} value={v[f.name]} onChange={set(f.name)} placeholder={f.placeholder} />
          : f.type === 'select' ? <select required={f.required} value={v[f.name]} onChange={set(f.name)}><option value="">Select</option>{f.options.map((o) => Array.isArray(o) ? <option key={o[0]} value={o[0]}>{o[1]}</option> : <option key={o}>{o}</option>)}</select>
          : f.type === 'multi' ? <span className="multi">{f.options.map(([val, lab]) => <span key={val} className="chk"><input type="checkbox" checked={v[f.name].includes(val)} onChange={(e) => setV({ ...v, [f.name]: e.target.checked ? [...v[f.name], val] : v[f.name].filter((x) => x !== val) })} id={`${f.name}-${val}`} /><label htmlFor={`${f.name}-${val}`}>{lab}</label></span>)}</span>
          : <input type={f.type || 'text'} required={f.required} value={v[f.name]} onChange={set(f.name)} placeholder={f.placeholder} />}
        </label>))}</div>
      {err && <p className="err" role="alert">{err}</p>}
      <button className="btn" disabled={busy}>{busy ? 'Saving…' : submitLabel}</button>
    </form>
  );
}
