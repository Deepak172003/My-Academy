import { useEffect, useRef, useState } from 'react';
// Auto-scrolls a horizontal track one card at a time; pauses on hover, touch or focus.
export function useAutoScroll(ref, ms = 3500) {
  const [paused, setPaused] = useState(false);
  const timer = useRef();
  const hold = () => { clearTimeout(timer.current); setPaused(true); };
  const release = (delay = 600) => { clearTimeout(timer.current); timer.current = setTimeout(() => setPaused(false), delay); };
  const step = (dir) => {
    const el = ref.current; if (!el?.firstElementChild) return;
    const card = el.firstElementChild.offsetWidth + 16;
    if (dir > 0 && el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) el.scrollTo({ left: 0, behavior: 'smooth' });
    else el.scrollBy({ left: dir * card, behavior: 'smooth' });
  };
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => step(1), ms);
    return () => clearInterval(id);
  }, [paused]); // eslint-disable-line
  useEffect(() => () => clearTimeout(timer.current), []);
  const manual = (dir) => { hold(); step(dir); release(4000); };
  const handlers = { onMouseEnter: hold, onMouseLeave: () => release(), onTouchStart: hold, onTouchEnd: () => release(4000), onFocus: hold, onBlur: () => release() };
  return { handlers, manual };
}
