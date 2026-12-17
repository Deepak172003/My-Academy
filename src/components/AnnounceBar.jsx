import { Link } from 'react-router-dom';
import { api } from '../api/client.js';
import { useApi } from '../api/useApi.js';
import Icon from './Icons.jsx';

// Thin ticker above the menu with the important news items.
export default function AnnounceBar() {
  const s = useApi(api.news);
  const items = (s.data || []).filter((n) => n.important);
  if (!items.length) return null;
  const row = items.map((n) => <Link key={n.id} to="/news" className="tkItem"><Icon name="megaphone" size={15} />{n.title}</Link>);
  return <div className="announce" role="region" aria-label="Latest announcements"><div className="tkTrack"><div className="tkRow">{row}</div><div className="tkRow" aria-hidden="true">{row}</div></div></div>;
}
