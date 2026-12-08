import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { Page } from '../components/Ui.jsx';

export function Login() {
  const { login } = useAuth(); const nav = useNavigate(); const [err, setErr] = useState('');
  async function go(e) {
    e.preventDefault(); const f = new FormData(e.target); setErr('');
    try { const u = await login(f.get('email'), f.get('password')); nav(u.role === 'admin' ? '/admin' : '/portal'); }
    catch (x) { setErr(x.message); }
  }
  return (
    <Page title="Log in" intro="Use your student ID or email. Demo mode accepts any password; an email containing “admin” opens the admin view.">
      <form className="card form narrow" onSubmit={go}>
        <label>Email or student ID<input name="email" required /></label>
        <label>Password<input name="password" type="password" required /></label>
        <button className="btn">Log in</button>{err && <p className="err" role="alert">{err}</p>}
      </form>
    </Page>
  );
}
