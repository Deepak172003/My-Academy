import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Img from './Img.jsx';

// banners: [{ id, tag, title, text, cta, link, student?, image?, chips?: [text], theme: 'red'|'dark'|'maroon' }]
//   student = cut-out PNG shown big on the right; image = a normal photo shown in a framed card
export default function BannerSlider({ banners, interval = 5500 }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = banners.length;
  const go = (k) => setI((k + n) % n);

  useEffect(() => {
    if (paused || n < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % n), interval);
    return () => clearInterval(t);
  }, [paused, n, interval]);

  if (!n) return null;
  return (
    <section className="slider" aria-roledescription="carousel" aria-label="Announcements"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="track" style={{ transform: `translateX(-${i * 100}%)` }}>
        {banners.map((b, k) => (
          <div key={b.id} className={`slide ${b.theme || 'red'}${k === i ? ' active' : ''}`} aria-hidden={k !== i} aria-roledescription="slide" aria-label={`${k + 1} of ${n}`}>
            <div className="wrap slideBody">
              <span className="chip">{b.tag}</span>
              <h2>{b.title}</h2>
              <p>{b.text}</p>
              <div className="slideBtns">
                <Link className="btn chalk" to={b.link} tabIndex={k === i ? 0 : -1}>{b.cta}</Link>
                <Link className="btn ghost light" to="/contact" tabIndex={k === i ? 0 : -1}>Talk to us</Link>
              </div>
            </div>
            <div className="slideArt" aria-hidden="true">
              <div className="glow" />
              {b.student && <Img src={b.student} alt="" className="slideStudent"><span /></Img>}
              {!b.student && b.image && <Img src={b.image} alt="" className="slidePhoto"><span /></Img>}
              {(b.chips || []).map((c, j) => <span key={c} className={`slideChip k${j}`}>{c}</span>)}
            </div>
          </div>
        ))}
      </div>
      {n > 1 && <>
        <button className="arrow prev" onClick={() => go(i - 1)} aria-label="Previous banner">‹</button>
        <button className="arrow next" onClick={() => go(i + 1)} aria-label="Next banner">›</button>
        <div className="dots">{banners.map((b, k) => <button key={b.id} className={k === i ? 'on' : ''} onClick={() => go(k)} aria-label={`Show banner ${k + 1}`} aria-current={k === i} />)}</div>
      </>}
    </section>
  );
}
