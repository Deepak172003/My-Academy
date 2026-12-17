import { Routes, Route, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Panel from '../components/Panel.jsx';
import AdminDashboard from './admin/AdminDashboard.jsx';
import Students from './admin/Students.jsx';
import Enrollments from './admin/Enrollments.jsx';
import Faculty from './admin/Faculty.jsx';
import Batches from './admin/Batches.jsx';
import Fees from './admin/Fees.jsx';
import Enquiries from './admin/Enquiries.jsx';
import NewsAdmin from './admin/NewsAdmin.jsx';

const NAV = [
  { to: '/admin', label: 'Dashboard', icon: 'grid', end: true }, { to: '/admin/students', label: 'Students', icon: 'users' },
  { to: '/admin/enrollments', label: 'Enrollments', icon: 'clipboard' }, { to: '/admin/faculty', label: 'Faculty', icon: 'cap' },
  { to: '/admin/batches', label: 'Batches', icon: 'calendar' }, { to: '/admin/fees', label: 'Fees', icon: 'wallet' },
  { to: '/admin/enquiries', label: 'Enquiries', icon: 'mail' }, { to: '/admin/news', label: 'News and events', icon: 'megaphone' },
];

export default function Admin() {
  const { user, logout } = useAuth(); const nav = useNavigate();
  return (
    <Panel brand="Admin panel" user={user} nav={NAV} onLogout={() => { logout(); nav('/'); }}>
      <Routes>
        <Route index element={<AdminDashboard />} /><Route path="students" element={<Students />} /><Route path="enrollments" element={<Enrollments />} />
        <Route path="faculty" element={<Faculty />} /><Route path="batches" element={<Batches />} /><Route path="fees" element={<Fees />} />
        <Route path="enquiries" element={<Enquiries />} /><Route path="news" element={<NewsAdmin />} />
      </Routes>
    </Panel>
  );
}
