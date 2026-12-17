import { useState } from 'react';
import { assetUrl } from '../lib/assetUrl.js';
// Shows the image; if it is missing or fails to load, shows the children instead (a placeholder).
export default function Img({ src, alt = '', className, children }) {
  const [bad, setBad] = useState(!src);
  return bad ? children : <img className={className} src={assetUrl(src)} alt={alt} loading="lazy" onError={() => setBad(true)} />;
}
