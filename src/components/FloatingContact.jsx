import Icon from './Icons.jsx';
import { BrandIcon } from './SocialIcons.jsx';
import { site } from '../config/site.js';

const d = (s) => s.replace(/\D/g, '');
// Round call and WhatsApp buttons at the bottom right of public pages.
export default function FloatingContact() {
  return (
    <div className="floatBtns">
      <a className="fb wa" href={`https://wa.me/${d(site.whatsapp)}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" title="Chat on WhatsApp"><BrandIcon name="whatsapp" size={28} /></a>
      <a className="fb call" href={`tel:${d(site.phone)}`} aria-label="Call us" title="Call us"><Icon name="phone" size={24} /></a>
    </div>
  );
}
