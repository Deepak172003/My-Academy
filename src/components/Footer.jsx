import { Link } from 'react-router-dom';
import { site } from '../config/site.js';
import Img from './Img.jsx';
import SocialIcons from './SocialIcons.jsx';

const cat = (c) => `/courses?category=${c}`;

// Main link columns
const main = [
  ['Company', [['About us', '/about'], ['Contact us', '/contact'], ['Careers', '/about'], ['Updates', '/news'], ['Account deletion', '/account-deletion']]],
  ['Popular exams', [['IIT JEE', cat('jee')], ['NEET', cat('neet')], ['Pre Foundation', cat('foundation')], ['School boards', cat('boards')]]],
  ['Quick links', [['Admissions', '/admissions'], ['Scholarship test', '/admissions'], ['Results', '/results'], ['Test series', '/courses'], ['Free resources', '/free-resources'], ['Student login', '/login']]],
];

export const LEGAL = [['Terms of Use', '/legal/terms'], ['Privacy Policy', '/legal/privacy'], ['Payment Terms', '/legal/payment-terms'], ['Refund & Cancellation', '/legal/refund-cancellation'], ['Disclaimer', '/legal/disclaimer'], ['Public Notice', '/legal/public-notice']];

const Col = ({ title, links }) => (
  <div><h4>{title}</h4>{links.map(([t, to]) => <Link key={t} to={to}>{t}</Link>)}</div>
);

export default function Footer() {
  return (
    <footer className="sitefoot">
      <div className="wrap">
        <div className="fTop">
          <div>
            <Link to="/" className="fBrand" aria-label={`${site.name} home`}><Img src="/images/logo.png" alt={site.name} className="fLogo"><span>{site.name}</span></Img></Link>
            <p>{site.tagline}</p>
            <div className="fSocial"><span>Let’s get social</span><SocialIcons /></div>
          </div>
          <div className="fContact">
            <h4>Connect with us</h4>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={`tel:${site.phone.replace(/\s/g, '')}`}>Talk to a counsellor: {site.phone}</a>
            <span>{site.hours}</span>
            <span>{site.address}</span>
          </div>
        </div>
        <nav className="fCols" aria-label="Footer">{main.map(([h, l]) => <Col key={h} title={h} links={l} />)}</nav>
        <div className="fBottom"><span>© 2026 {site.name}. All rights reserved.</span><nav className="fLegal" aria-label="Legal">{LEGAL.map(([t, to]) => <Link key={to} to={to}>{t}</Link>)}</nav></div>
      </div>
    </footer>
  );
}
