import { useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import AnnounceBar from './components/AnnounceBar.jsx';
import FloatingContact from './components/FloatingContact.jsx';
import Footer from './components/Footer.jsx';
import { Protected } from './components/Ui.jsx';
import { Home } from './pages/Home.jsx';
import { Courses } from './pages/Courses.jsx';
import { Results } from './pages/Results.jsx';
import { Admissions } from './pages/Admissions.jsx';
import { About } from './pages/About.jsx';
import { News } from './pages/News.jsx';
import { Contact } from './pages/Contact.jsx';
import { Legal } from './pages/Legal.jsx';
import { AccountDeletion } from './pages/AccountDeletion.jsx';
import { PaymentStatus } from './pages/PaymentStatus.jsx';
import { FreeResources } from './pages/FreeResources.jsx';
import { Login } from './pages/Login.jsx';
import { Portal } from './pages/Portal.jsx';
import Admin from './pages/Admin.jsx';

export default function App() {
  const { pathname } = useLocation();
  const panel = /^\/(portal|admin)/.test(pathname);
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <>
      {!panel && <AnnounceBar />}
      <Navbar />
      <main key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/results" element={<Results />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/about" element={<About />} />
          <Route path="/news" element={<News />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/legal" element={<Legal />} />
          <Route path="/legal/:slug" element={<Legal />} />
          <Route path="/account-deletion" element={<AccountDeletion />} />
          <Route path="/payment/status" element={<PaymentStatus />} />
          <Route path="/free-resources" element={<FreeResources />} />
          <Route path="/login" element={<Login />} />
          <Route path="/portal/*" element={<Protected role="student"><Portal /></Protected>} />
          <Route path="/admin/*" element={<Protected role="admin"><Admin /></Protected>} />
          <Route path="*" element={<section className="wrap page"><h1>Page not found</h1><Link to="/">Go to the home page</Link></section>} />
        </Routes>
      </main>
      {!panel && <FloatingContact />}
      <Footer />
    </>
  );
}
