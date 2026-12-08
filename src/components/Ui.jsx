import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export const inr = (n) => '₹' + n.toLocaleString('en-IN');

export function Load({ state, children }) {
  if (state.loading) return <div className="skel" aria-busy="true" aria-label="Loading"><i /><i /></div>;
  if (state.error) return <p className="err">Couldn’t load this. {state.error}</p>;
  return children(state.data);
}
export function Protected({ role, children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <Navigate to="/" replace />;
  return children;
}
export function Page({ title, intro, children }) {
  return <section className="wrap page"><h1>{title}</h1>{intro && <p className="muted lead">{intro}</p>}{children}</section>;
}
export function Info({ title, items }) {
  return <div className="card"><h3>{title}</h3><ul>{items.map((i) => <li key={i}>{i}</li>)}</ul></div>;
}
// Generic form: fields = [{name,label,type,required,options}], onSubmit(FormData) -> promise
export function Form({ fields, submitLabel, onSubmit }) {
  const [st, setSt] = useState({ busy: false, msg: '', err: '' });
  async function go(e) {
    e.preventDefault();
    const form = e.target;
    setSt({ busy: true, msg: '', err: '' });
    try { const r = await onSubmit(new FormData(form)); setSt({ busy: false, msg: r?.message || 'Done.', err: '' }); form.reset(); }
    catch (x) { setSt({ busy: false, msg: '', err: x.message }); }
  }
  return (
    <form className="card form" onSubmit={go}>
      {fields.map((f) => (
        <label key={f.name}>{f.label}
          {f.type === 'textarea' ? <textarea name={f.name} rows="4" required={f.required} />
          : f.type === 'select' ? <select name={f.name}>{f.options.map((o) => <option key={o}>{o}</option>)}</select>
          : <input name={f.name} type={f.type || 'text'} required={f.required} multiple={f.type === 'file'} />}
        </label>
      ))}
      <button className="btn" disabled={st.busy}>{st.busy ? 'Sending…' : submitLabel}</button>
      {st.msg && <p className="ok" role="status">{st.msg}</p>}
      {st.err && <p className="err" role="alert">{st.err}</p>}
    </form>
  );
}
