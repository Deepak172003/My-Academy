import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { site } from '../config/site.js';
import Img from './Img.jsx';

const links = [['/', 'Home'], ['/courses', 'Courses'], ['/results', 'Results'], ['/admissions', 'Admissions'], ['/about', 'About'], ['/news', 'News'], ['/contact', 'Contact']];

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  return (
    <header className="top"><nav className="wrap bar" aria-label="Main">
      <Link to="/" className="brand" aria-label={`${site.name} home`}><Img src="/images/logo.png" alt={site.name} className="logoImg"><span>{site.name}</span></Img></Link>
      <div className="navLinks">{links.map(([to, t]) => <NavLink key={to} to={to} end={to === '/'}>{t}</NavLink>)}</div>
      {user
        ? <><Link className="btn sm" to={user.role === 'admin' ? '/admin' : '/portal'}>My {user.role === 'admin' ? 'admin' : 'portal'}</Link>
            <button className="btn ghost sm" onClick={() => { logout(); nav('/'); }}>Log out</button></>
        : <Link className="btn sm" to="/login">Login</Link>}
    </nav></header>
  );
}
