import { api } from '../api/client.js';
import { Info, Form } from '../components/Ui.jsx';
import PageBanner from '../components/PageBanner.jsx';
import { site } from '../config/site.js';

export const Contact = () => (
  <>
    <PageBanner crumb="Contact us" tag="We would love to hear from you" title="Contact us" text="Send an enquiry and we’ll call you back, or visit our Bokaro centre and sit in a free demo class."
      image="/images/banners/page-contact.jpg" chips={['Free demo class', 'Call back within a day']} buttons={[{ label: 'Call us', href: `tel:${site.phone.replace(/\s/g, '')}` }, { label: 'Courses and fees', to: '/courses', ghost: true }]} />
    <div className="wrap pgBody">
      <div className="grid two">
        <Form submitLabel="Send enquiry" onSubmit={api.sendEnquiry} fields={[{ name: 'name', label: 'Name', required: true }, { name: 'phone', label: 'Phone', type: 'tel', required: true }, { name: 'message', label: 'Message', type: 'textarea', required: true }]} />
        <Info title="Reach us" items={[`Phone: ${site.phone}`, `Email: ${site.email}`, site.hours, `Bokaro: ${site.address}`]} />
      </div>
    </div>
  </>
);
