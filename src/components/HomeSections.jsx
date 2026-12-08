import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client.js';
import { useApi } from '../api/useApi.js';
import { Load } from './Ui.jsx';
import { site } from '../config/site.js';
import { useAutoScroll } from './useAutoScroll.js';
import Icon from './Icons.jsx';
import Img from './Img.jsx';

const initials = (n) => n.split(' ').map((w) => w[0]).slice(0, 2).join('');

// Counts up from 0 when it scrolls into view. Values like "24×7" or "Daily" are shown as they are.
export function CountUp({ value }) {
  const m = /^([\d,]+)(\+?)$/.exec(String(value));
  const ref = useRef(null);
  const target = m ? parseInt(m[1].replace(/,/g, ''), 10) : 0;
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!m) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(target); return; }
    let raf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t) => { const p = Math.min(1, (t - t0) / 1400); setN(Math.round(target * (1 - Math.pow(1 - p, 3)))); if (p < 1) raf = requestAnimationFrame(tick); };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]); // eslint-disable-line
  return <span ref={ref}>{m ? n.toLocaleString('en-IN') + m[2] : value}</span>;
}

export function Avatar({ name, photo }) {
  return <Img src={photo} className="av"><span className="av" aria-hidden="true">{initials(name)}</span></Img>;
}

export function Tabs({ items, value, onChange }) {
  return <div className="chips pills" role="tablist">{items.map((x) => <button key={x} role="tab" aria-selected={x === value} className={x === value ? 'on' : ''} onClick={() => onChange(x)}>{x}</button>)}</div>;
}

/* 1. Hero */
export function Hero() {
  return (
    <section className="heroSec">
      <div className="wrap heroC">
        <h1>Quality coaching that is <span>trusted</span> and close to home</h1>
        <p>Unlock your potential with small batches, weekly tests and mentors who track your progress.</p>
        <Link className="btn lg" to="/admissions">Get started</Link>
        <div className="orbit">
          <div className="ring" aria-hidden="true" />
          <Img src="/images/founder.jpg" alt="Our founder" className="pic t"><span className="pic t ph"><Icon name="user" size={64} /></span></Img>
          <Img src="/images/student.jpg" alt="A MyAcademy student" className="pic s"><span className="pic s ph"><Icon name="user" size={48} /></span></Img>
          <span className="cap c1">{site.founder?.name ? `${site.founder.name}, ` : ''}Founder</span>
          <span className="cap c2">Our student</span>
          <p className="bubble b1">How will I know I’m improving?</p>
          <p className="bubble b2">Weekly tests and your portal show exactly where you stand.</p>
        </div>
      </div>
    </section>
  );
}

/* 2. Numbers strip */
export function StatsStrip() {
  const s = useApi(api.homeStats);
  return (
    <section className="stats" aria-label="Key numbers">
      <Load state={s}>{(d) => <div className="wrap statsGrid">{d.map((x) => (
        <div key={x.label}><div className="sIcon"><Icon name={x.icon} size={26} /></div><b><CountUp value={x.value} /></b><span>{x.label}</span></div>))}</div>}</Load>
    </section>
  );
}

/* 3. Exam categories */
export function ExamCategories() {
  const s = useApi(api.categories);
  return (
    <section className="wrap catSec">
      <h2>Choose your exam</h2>
      <p className="muted lead">Pick the exam you’re preparing for and see the programs for your class.</p>
      <Load state={s}>{(d) => (
        <div className="grid cats">{d.map((c) => (
          <article className={`examCard ex-${c.id}`} key={c.id}>
            <div className="exImg">
              <Img src={c.image} alt="" className="exPic"><span className="exPic" /></Img>
              <span className="exBadge"><Icon name={c.icon} size={26} /></span>
            </div>
            <div className="exBody">
              <h3>{c.name}</h3>
              <p className="muted">{c.blurb}</p>
              {c.levels.length > 0 && <div className="chips">{c.levels.map(([label, slug]) => <Link key={slug} to={`/courses?category=${c.id}&level=${slug}`}>{label}</Link>)}</div>}
              <Link className="btn sm" to={`/courses?category=${c.id}`}>Explore category →</Link>
            </div>
          </article>))}
        </div>)}</Load>
      <p style={{ textAlign: 'center' }}><Link className="more" to="/courses">View all courses →</Link></p>
    </section>
  );
}

/* 4. Centres: one centre gets a photo feature; several centres get a city picker */
function OneCentre({ c }) {
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.address)}`;
  const info = [['pin', 'Address', c.address], ['phone', 'Phone', c.phone], c.hours && ['clock', 'Open', c.hours]].filter(Boolean);
  return (
    <section className="wrap catSec">
      <div className="ctr">
        <div className="ctrPhoto">
          <Img src={c.image} alt={`${c.name} classroom`} className="ctrPic"><span className="ctrPic" /></Img>
          <span className="ctrPin"><Icon name="pin" size={16} /> {c.city}</span>
        </div>
        <div className="ctrBody">
          <span className="ctrTag">Our centre</span>
          <h2>Visit our classroom centre in {c.city}</h2>
          <p>{c.message}</p>
          <div className="ctrInfo">{info.map(([ic, label, val]) => (
            <div key={label}><span className="ctrIc"><Icon name={ic} size={20} /></span><div><small>{label}</small><b>{val}</b></div></div>))}</div>
          {c.highlights && <div className="ctrChips">{c.highlights.map((h) => <span key={h}>{h}</span>)}</div>}
          <div className="ctrBtns">
            <a className="btn" href={`tel:${c.phone.replace(/\s/g, '')}`}>Call us</a>
            <a className="btn ghost light" href={map} target="_blank" rel="noopener noreferrer">Get directions</a>
            <Link className="btn light-solid" to="/contact">Book a demo class</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Centres() {
  const s = useApi(api.centres);
  if (s.loading || s.error) return <section className="wrap catSec"><Load state={s}>{() => null}</Load></section>;
  if (s.data.length === 1) return <OneCentre c={s.data[0]} />;
  return <ManyCentres s={s} />;
}

function ManyCentres({ s }) {
  const [city, setCity] = useState(null);
  const [all, setAll] = useState(false);
  const count = s.data ? new Set(s.data.map((c) => c.city)).size : '';
  return (
    <section className="centresSec">
      <div className="cBanner"><div className="wrap"><h2>Visit a MyAcademy classroom centre</h2><p>Learn with our faculty in person, in small batches</p></div></div>
      <div className="wrap"><div className="cCard">
        <h3>Find a centre in your city</h3>
        <p className="avail">Available in <b>{count}</b> cities</p>
        <Load state={s}>{(d) => {
          const cities = [...new Map(d.map((c) => [c.city, c])).values()];
          const shown = all ? cities : cities.slice(0, 8);
          const list = city ? d.filter((c) => c.city === city) : [];
          return <>
            <div className="cityGrid">{shown.map((c) => (
              <button key={c.city} className={`city${city === c.city ? ' on' : ''}`} aria-pressed={city === c.city} onClick={() => setCity(city === c.city ? null : c.city)}>
                <Img src={c.image} className="cityImg"><span className="cityImg ph">{c.city[0]}</span></Img><span>{c.city}</span>
              </button>))}</div>
            {cities.length > 8 && <button className="btn" onClick={() => setAll(!all)}>{all ? 'Show less' : 'View more'}</button>}
            {city && <div className="grid cList">{list.map((c) => (
              <article className="card" key={c.id}><h3>{c.name}</h3><p className="muted">{c.address}</p>
                <a className="btn ghost sm" href={`tel:${c.phone.replace(/\s/g, '')}`}>Call {c.phone}</a></article>))}</div>}
            {!city && <p className="muted" style={{ margin: 0 }}>Select a city to see the centre address and phone number.</p>}
          </>;
        }}</Load>
      </div></div>
    </section>
  );
}

/* 5. Highlights */
export function Highlights() {
  const s = useApi(api.highlights);
  return (
    <section className="wrap catSec">
      <h2>A platform students trust</h2>
      <p className="muted lead">Everything a serious student needs, in one place.</p>
      <Load state={s}>{(d) => <div className="grid tiles">{d.map((x) => <div key={x.label} className={`tile ${x.theme}`}><b><CountUp value={x.value} /></b><span>{x.label}</span></div>)}</div>}</Load>
      <p style={{ textAlign: 'center', marginTop: 24 }}><Link className="btn" to="/admissions">Get started</Link></p>
    </section>
  );
}

/* 6. Results: poster-style cards in an auto-scrolling row */
export function ResultCard({ r }) {
  return (
    <article className="rCard">
      <div className="rPhoto">
        <Img src={r.photo} alt={r.student} className="rImg"><span className="rImg rInit" aria-hidden="true">{initials(r.student)}</span></Img>
        <span className="rExam">{r.exam}</span>
        <div className="rRank">{r.rank}</div>
      </div>
      <div className="rBody"><b>{r.student}</b><p>“{r.quote}”</p></div>
      <div className="pFoot">Congratulations from MyAcademy</div>
    </article>
  );
}

// Centre card is the biggest, the cards beside it are smaller and tilted. Turns by itself.
export function Coverflow({ items }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef(0);
  const n = items.length;
  useEffect(() => {
    if (paused || n < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setI((x) => (x + 1) % n), 3000);
    return () => clearInterval(id);
  }, [paused, n]);
  const go = (k) => setI((k + n) % n);
  return (
    <div className="cf" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => { setPaused(true); touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => { const dx = e.changedTouches[0].clientX - touchX.current; if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1)); setTimeout(() => setPaused(false), 4000); }}>
      <div className="cfStage">{items.map((r, k) => {
        let o = k - i; if (o > n / 2) o -= n; if (o < -n / 2) o += n;
        return (
          <div key={r.id} className={`cfItem${o === 0 ? ' on' : ''}`} style={{ '--o': o, '--a': Math.min(Math.abs(o), 3) }} aria-hidden={o !== 0} onClick={() => o !== 0 && go(k)}>
            <ResultCard r={r} />
          </div>);
      })}</div>
      <button className="arrow cfPrev" onClick={() => go(i - 1)} aria-label="Previous result">‹</button>
      <button className="arrow cfNext" onClick={() => go(i + 1)} aria-label="Next result">›</button>
      <div className="cfNav"><div className="cfDots">{items.map((r, k) => <button key={r.id} className={k === i ? 'on' : ''} onClick={() => go(k)} aria-label={`Show result ${k + 1}`} aria-current={k === i} />)}</div></div>
    </div>
  );
}

export function ResultsShowcase() {
  const s = useApi(api.results);
  return (
    <section className="band"><div className="wrap">
      <h2>Academic excellence: our results</h2>
      <p className="muted lead">Hard work, regular testing and the right guidance.</p>
      <Load state={s}>{(d) => <Coverflow items={d} />}</Load>
      <p style={{ textAlign: 'center', margin: '8px 0 0' }}><Link to="/results">See all results →</Link></p>
    </div></section>
  );
}

/* 8. Study resources */
export function Resources() {
  const s = useApi(api.resources);
  return (
    <section className="wrap catSec">
      <h2>Study resources</h2>
      <p className="muted lead">Material that makes hard topics easier to revise.</p>
      <Load state={s}>{(d) => <div className="grid resGrid">{d.map((r, k) => (
        <Link key={r.id} to="/portal/materials" className={`resCard rc${k % 3}`}>
          <div className="rcHead"><span className="rcIcon"><Icon name={r.icon} size={30} /></span><span className="rcNo">0{k + 1}</span><span className="rcBig" aria-hidden="true"><Icon name={r.icon} size={150} /></span></div>
          <div className="rcBody">
            <h3>{r.title}</h3><p>{r.text}</p>
            {r.points && <ul>{r.points.map((pt) => <li key={pt}><Icon name="check" size={16} />{pt}</li>)}</ul>}
            <span className="rcBtn">Explore <span aria-hidden="true">→</span></span>
          </div>
        </Link>))}</div>}</Load>
      <p style={{ textAlign: 'center', marginTop: 20 }}><Link className="more" to="/free-resources">See all free resources →</Link></p>
    </section>
  );
}

/* 9. Student reviews */
function Featured({ t }) {
  return (
    <div className="feat">
      <a className="thumb" href={t.video} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${t.name}’s story`}>
        <Img src={t.thumb} className="thumbImg"><span /></Img>
        <span className="playBtn"><Icon name="play" size={30} /></span>
      </a>
      <div className="featText">
        <span className="qm" aria-hidden="true">“</span>
        <blockquote>{t.quote}</blockquote>
        <div className="fcap"><Avatar name={t.name} photo={t.photo} /><div><b>{t.name}</b><span className="tags">{t.result}<i>{t.category}</i></span></div></div>
      </div>
    </div>
  );
}

function Reviews({ items }) {
  const ref = useRef(null);
  const { handlers, manual } = useAutoScroll(ref);
  return (
    <div className="tWrap" {...handlers}>
      <div className="tTrack" ref={ref} tabIndex={0} aria-label="Student reviews">
        {items.map((t) => (
          <figure className="tcard" key={t.id}>
            <span className="qm" aria-hidden="true">“</span>
            <blockquote>{t.quote}</blockquote>
            <figcaption><Avatar name={t.name} photo={t.photo} /><div><b>{t.name}</b><span className="tags">{t.result}<i>{t.category}</i></span></div></figcaption>
          </figure>))}
      </div>
      <button className="arrow tprev" onClick={() => manual(-1)} aria-label="Previous reviews">‹</button>
      <button className="arrow tnext" onClick={() => manual(1)} aria-label="Next reviews">›</button>
    </div>
  );
}

export function Testimonials() {
  const s = useApi(api.testimonials);
  return (
    <section className="wrap catSec">
      <h2>Students ❤️ MyAcademy</h2>
      <p className="muted lead">Hear from our students</p>
      <Load state={s}>{(d) => { const f = d.find((x) => x.featured); return <>{f && <Featured t={f} />}<Reviews items={d.filter((x) => !x.featured)} /></>; }}</Load>
    </section>
  );
}

/* 10. YouTube */
function Channels({ items }) {
  const ref = useRef(null);
  const { handlers, manual } = useAutoScroll(ref, 3000);
  return (
    <div className="tWrap" {...handlers}>
      <div className="tTrack" ref={ref} aria-label="YouTube channels">
        {items.map((c) => (
          <a key={c.id} className={`yt ${c.theme}`} href={c.url} target="_blank" rel="noopener noreferrer">
            <span className="ytIcon" aria-hidden="true" /><b>{c.name}</b><span>{c.subs} subscribers</span>
          </a>))}
      </div>
      <button className="arrow tprev" onClick={() => manual(-1)} aria-label="Previous channels">‹</button>
      <button className="arrow tnext" onClick={() => manual(1)} aria-label="Next channels">›</button>
    </div>
  );
}

export function YouTube() {
  const s = useApi(api.youtube);
  const link = site.social.find((x) => x.key === 'youtube')?.url || '#';
  return (
    <section className="wrap catSec">
      <h2>Join the MyAcademy family, today!</h2>
      <p className="muted lead">Watch free lectures, doubt sessions and exam tips on our YouTube channels.</p>
      <Load state={s}>{(d) => <Channels items={d} />}</Load>
      <p style={{ textAlign: 'center', margin: '4px 0 0' }}><a className="btn" href={link} target="_blank" rel="noopener noreferrer">Visit our YouTube channel</a></p>
    </section>
  );
}
