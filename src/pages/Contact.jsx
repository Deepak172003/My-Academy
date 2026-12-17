import { api } from '../api/client.js';
import { useApi } from '../api/useApi.js';
import { Form, Load } from '../components/Ui.jsx';
import Icon from '../components/Icons.jsx';
import PageBanner from '../components/PageBanner.jsx';
import SubNav from '../components/SubNav.jsx';
import SecHead from '../components/SecHead.jsx';
import SocialIcons, { BrandIcon } from '../components/SocialIcons.jsx';
import { site } from '../config/site.js';

const SECTIONS = [['enquire', 'Send an enquiry'], ['details', 'Contact details'], ['locate', 'Locate us']];
const digits = (s) => s.replace(/\D/g, '');
const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`;
const embed = `https://www.google.com/maps?q=${encodeURIComponent(site.address)}&output=embed`;

export const Contact = () => {
  const plans = useApi(api.courses);
  const quick = [
    ['phone', 'Call us', site.phone, `tel:${digits(site.phone)}`], ['mail', 'Email us', site.email, `mailto:${site.email}`],
    ['whatsapp', 'WhatsApp', site.whatsapp, `https://wa.me/${digits(site.whatsapp)}`], ['pin', 'Visit us', 'Bokaro centre', map],
  ];
  return (
    <>
      <PageBanner crumb="Contact us" tag="We would love to hear from you" title="Contact us" text="Send an enquiry and we’ll call you back, or visit our Bokaro centre and sit in a free demo class."
        image="/images/banners/page-contact.jpg" chips={['Free demo class', 'Call back within a day']} buttons={[{ label: 'Call us', href: `tel:${digits(site.phone)}` }, { label: 'Locate us', href: '#locate', ghost: true }]} />
      <SubNav sections={SECTIONS} />
      <div className="wrap cBody">
        <div className="grid quickGrid">{quick.map(([ic, t, v, href]) => (
          <a className="quick" key={t} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"><span className="piIc">{ic === 'whatsapp' ? <BrandIcon name="whatsapp" size={24} /> : <Icon name={ic} size={24} />}</span><div><b>{t}</b><span>{v}</span></div></a>))}</div>
        <section id="enquire" className="cSec">
          <SecHead title="Send an enquiry" text="Tell us what you need. A counsellor will call you back, usually within a day." />
          <div className="admGrid">
            <Load state={plans}>{(d) => <Form submitLabel="Send enquiry" onSubmit={api.sendEnquiry} fields={[
              { name: 'name', label: 'Your name', required: true }, { name: 'phone', label: 'Mobile number', type: 'tel', required: true }, { name: 'email', label: 'Email', type: 'email' },
              { name: 'course', label: 'Course you are interested in', type: 'select', options: ['Not sure yet', ...d.map((p) => p.name)] },
              { name: 'callTime', label: 'Best time to call', type: 'select', options: ['Morning (9 to 12)', 'Afternoon (12 to 4)', 'Evening (4 to 6)'] },
              { name: 'message', label: 'Your question', type: 'textarea', required: true }]} />}</Load>
            <aside>
              <div className="card"><h3>Book a free demo class</h3><p className="muted">See how we teach before you decide. Mention “demo class” in your message and we will fix a time.</p></div>
              <div className="card"><h3>Follow us</h3><SocialIconsLight /></div>
            </aside>
          </div>
        </section>
        <section id="details" className="cSec">
          <SecHead title="Contact details" text="Our head office and classroom centre." />
          <div className="grid three detGrid">
            <div className="card det"><span className="piIc"><Icon name="pin" size={24} /></span><h3>Address</h3><p>MyAcademy, Bokaro (head office)<br />{site.address}</p></div>
            <div className="card det"><span className="piIc"><Icon name="phone" size={24} /></span><h3>Phone and email</h3><p><a href={`tel:${digits(site.phone)}`}>{site.phone}</a><br /><a href={`mailto:${site.email}`}>{site.email}</a></p></div>
            <div className="card det"><span className="piIc"><Icon name="clock" size={24} /></span><h3>Opening hours</h3><p>{site.hours}</p></div>
          </div>
        </section>
        <section id="locate" className="cSec">
          <SecHead title="Locate us" text="Find our Bokaro centre on the map." />
          <div className="mapBox">
            <iframe title="MyAcademy Bokaro on the map" src={embed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
            <div className="mapCard"><h3>MyAcademy, Bokaro</h3><p>{site.address}</p><p className="muted">{site.hours}</p>
              <a className="btn" href={map} target="_blank" rel="noopener noreferrer"><Icon name="pin" size={18} /> Get directions</a></div>
          </div>
        </section>
      </div>
    </>
  );
};

// Social icons on a light background
function SocialIconsLight() { return <div className="lightSoc"><SocialIcons /></div>; }
