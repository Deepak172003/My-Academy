import { useEffect } from 'react';
export default function Modal({ title, onClose, children, wide }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', k); document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [onClose]);
  return (
    <div className="mdBack" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`modal${wide ? ' wide' : ''}`} role="dialog" aria-modal="true" aria-label={title}>
        <div className="mdHead"><h3>{title}</h3><button className="mdX" onClick={onClose} aria-label="Close">×</button></div>
        <div className="mdBody">{children}</div>
      </div>
    </div>
  );
}
