import { NavLink } from 'react-router-dom';
import Icon from './Icons.jsx';

// Layout for the student portal and the admin panel: side menu on the left, content on the right.
export default function Panel({ brand, user, nav, onLogout, children }) {
  const ini = user.name.split(' ').map((w) => w[0]).slice(0, 2).join('');
  return (
    <div className="panel">
      <aside className="pSide">
        <div className="pUser"><span className="pAv" aria-hidden="true">{ini}</span><div><b>{user.name}</b><small>{brand}</small></div></div>
        <nav aria-label={brand} className="pNav">{nav.map((n) => <NavLink key={n.to} to={n.to} end={n.end} className="pLink"><Icon name={n.icon} size={20} />{n.label}</NavLink>)}</nav>
        <button className="pLogout" onClick={onLogout}><Icon name="logout" size={20} />Log out</button>
      </aside>
      <section className="pMain">{children}</section>
    </div>
  );
}
