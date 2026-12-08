import { Link } from 'react-router-dom';
import Img from './Img.jsx';

// Banner at the top of a page. image = a photo shown in a framed card; chips = short floating labels.
// buttons = [{ label, to | href, ghost? }]; tone = 'red' | 'dark' | 'maroon'
export default function PageBanner({ crumb, tag, title, text, buttons = [], image, chips = [], tone = 'red' }) {
  return (
    <header className={`pb ${tone}`}>
      <div className="wrap pbIn">
        <div className="pbText">
          {crumb && <p className="crumb"><Link to="/">Home</Link> / {crumb}</p>}
          {tag && <span className="chip">{tag}</span>}
          <h1>{title}</h1>
          {text && <p className="cLead">{text}</p>}
          {buttons.length > 0 && <div className="cBtns">{buttons.map((b) => {
            const cls = `btn ${b.ghost ? 'ghost light' : 'chalk'}`;
            return b.href ? <a key={b.label} className={cls} href={b.href}>{b.label}</a> : <Link key={b.label} className={cls} to={b.to}>{b.label}</Link>;
          })}</div>}
        </div>
        {image && (
          <div className="pbArt" aria-hidden="true">
            <div className="glow" />
            <Img src={image} alt="" className="pbPhoto"><span /></Img>
            {chips.slice(0, 3).map((c, j) => <span key={c} className={`slideChip k${j}`}>{c}</span>)}
          </div>
        )}
      </div>
    </header>
  );
}
