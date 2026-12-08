import { useEffect, useState } from 'react';
import Icon from './Icons.jsx';

function parse(url) {
  if (!url) return null;
  const yt = /(?:youtu\.be\/|v=|embed\/)([\w-]{11})/.exec(url);
  if (yt) return { type: 'yt', id: yt[1] };
  if (/\.(mp4|webm|ogg)(\?|$)/i.test(url)) return { type: 'file', src: url };
  return null;
}

// url = YouTube link or .mp4 path. Shows a play button first, then the video. Empty url = "coming soon".
export default function VideoPlayer({ url, thumb, title = 'Video', resetKey }) {
  const [play, setPlay] = useState(false);
  useEffect(() => setPlay(false), [resetKey, url]);
  const v = parse(url);
  if (!v) return <div className="vp vpEmpty"><span className="playBtn"><Icon name="play" size={30} /></span><p>Video coming soon</p></div>;
  if (play) return v.type === 'yt'
    ? <iframe className="vp" src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`} title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
    : <video className="vp" src={v.src} controls autoPlay />;
  const img = thumb || (v.type === 'yt' ? `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg` : '');
  return <button className="vp vpThumb" onClick={() => setPlay(true)} aria-label={`Play: ${title}`}>{img && <img src={img} alt="" />}<span className="playBtn"><Icon name="play" size={30} /></span></button>;
}
