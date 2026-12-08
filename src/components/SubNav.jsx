import { useEffect, useState } from 'react';

// Sticky in-page menu. sections = [[id, label], ...]; highlights the section being read.
export default function SubNav({ sections }) {
  const [active, setActive] = useState(sections[0][0]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    const top = () => { if (window.scrollY < 300) setActive(sections[0][0]); };
    window.addEventListener('scroll', top, { passive: true });
    return () => { io.disconnect(); window.removeEventListener('scroll', top); };
  }, []); // eslint-disable-line
  return (
    <nav className="subnav" aria-label="Page sections"><div className="wrap">
      {sections.map(([id, label]) => <a key={id} href={`#${id}`} className={active === id ? 'on' : ''}>{label}</a>)}
    </div></nav>
  );
}
