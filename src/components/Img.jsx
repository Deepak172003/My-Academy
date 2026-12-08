import { useState } from 'react';
// Shows the image; if it is missing or fails to load, shows the children instead (a placeholder).
export default function Img({ src, alt = '', className, children }) {
  const [bad, setBad] = useState(!src);
  const imageSrc = src?.startsWith('/') ? `${import.meta.env.BASE_URL}${src.slice(1)}` : src;
  return bad ? children : <img className={className} src={imageSrc} alt={alt} loading="lazy" onError={() => setBad(true)} />;
}
