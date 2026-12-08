import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api } from '../api/client.js';
import { useApi } from '../api/useApi.js';
import { Load, inr } from '../components/Ui.jsx';
import Icon from '../components/Icons.jsx';
import SubNav from '../components/SubNav.jsx';
import PageBanner from '../components/PageBanner.jsx';
import FeeTable from '../components/FeeTable.jsx';
import { slug, schedule } from '../lib/plans.js';

const SECTIONS = [['jee-neet', 'IIT-JEE & NEET'], ['foundation', 'Foundation (8 to 10)'], ['boards', 'Board preparation'], ['fees', 'Courses and fees'], ['faq', 'FAQs']];
const enrol = (p) => `/admissions?plan=${p.id}#apply`;

function Head({ title, text }) {
  return <div className="secHead"><div><h2>{title}</h2><p className="muted">{text}</p></div></div>;
}

function PlanDetail({ plan }) {
  const sch = schedule(plan);
  return (
    <div className="pd">
      <div className="pdMain">
        <h3>{plan.name}</h3>
        <p className="muted">{plan.summary}</p>
        <div className="facts">
          <div><small>Duration</small><b>{plan.duration}</b></div>
          <div><small>Batch timing</small><b>{plan.batch}</b></div>
          <div><small>Seats</small><b>{plan.seats}</b></div>
        </div>
        <h4>What you get</h4>
        <ul className="tick">{plan.features.map((f) => <li key={f}><Icon name="check" size={16} />{f}</li>)}</ul>
        <h4>Subjects</h4>
        <div className="chips">{plan.subjects.map((x) => <span key={x} className="chipTag">{x}</span>)}</div>
      </div>
      <aside className="pdPrice">
        <small>Total course fee</small>
        <div className="fee">{inr(plan.fee)}</div>
        <ul className="sch">{sch.map((x) => <li key={x.label}><span>{x.label}</span><b>{inr(x.amount)}</b></li>)}</ul>
        <Link className="btn lg" to={enrol(plan)}>Enrol and pay</Link>
        <a className="btn ghost" href={plan.brochure} target="_blank" rel="noopener noreferrer" download>Download brochure (PDF)</a>
        <p className="note">Scholarships up to 100%* through the MARC admission test.</p>
      </aside>
    </div>
  );
}

function ExamPrograms({ plans, start }) {
  const [exam, setExam] = useState(start.exam);
  const [level, setLevel] = useState(start.level);
  const levels = plans.filter((p) => p.category === exam);
  const plan = levels.find((p) => slug(p.level) === level) || levels[0];
  const pick = (e) => { setExam(e); const first = plans.find((p) => p.category === e); if (!plans.some((p) => p.category === e && slug(p.level) === level)) setLevel(slug(first.level)); };
  return (
    <>
      <div className="examTabs" role="tablist" aria-label="Exam">
        {[['jee', 'IIT-JEE'], ['neet', 'NEET']].map(([id, label]) => <button key={id} role="tab" aria-selected={exam === id} className={exam === id ? 'on' : ''} onClick={() => pick(id)}>{label}</button>)}
      </div>
      <div className="chips pills" role="tablist" aria-label="Class">
        {levels.map((p) => <button key={p.id} role="tab" aria-selected={plan.id === p.id} className={plan.id === p.id ? 'on' : ''} onClick={() => setLevel(slug(p.level))}>{p.level}</button>)}
      </div>
      <PlanDetail plan={plan} key={plan.id} />
    </>
  );
}

function PlanCard({ plan, tone }) {
  return (
    <article className={`planCard ${tone}`}>
      <div className="pcHead"><span className="pcClass">{plan.level}</span>{plan.board && <span className="pcBoard">{plan.board}</span>}</div>
      <div className="pcBody">
        <h3>{plan.name}</h3>
        <p className="muted">{plan.summary}</p>
        <ul className="mini"><li><Icon name="clock" size={16} />{plan.batch}</li><li><Icon name="cap" size={16} />{plan.duration}</li></ul>
        <div className="chips">{plan.subjects.map((x) => <span key={x} className="chipTag">{x}</span>)}</div>
        <div className="pcFoot"><div><small>Fee</small><b>{inr(plan.fee)}</b></div><Link className="btn sm" to={enrol(plan)}>Enrol and pay</Link></div>
        <a className="broLink" href={plan.brochure} target="_blank" rel="noopener noreferrer" download>Download brochure (PDF)</a>
      </div>
    </article>
  );
}

const FAQS = [
  ['When do the new batches start?', 'New batches usually start in April. Weekend and dropper batches may start at other times. Call the centre for the exact dates.'],
  ['Can I pay the fee in instalments?', 'Yes. Every program has an instalment plan. You pay the first part when you take admission, and the rest later.'],
  ['How does the scholarship work?', 'Students take the MARC admission test. Based on the score, they can get a scholarship of up to 100% of the fee.'],
  ['Can I change my batch after joining?', 'Yes, if seats are free in the other batch. Please talk to the centre coordinator.'],
  ['Which documents do I need to enrol?', 'The latest marksheet, an ID proof and a recent passport-size photo. You can upload them on the admission form.'],
];

export function Courses() {
  const s = useApi(api.courses);
  const [sp] = useSearchParams();
  const cat = sp.get('category');
  const start = { exam: cat === 'neet' ? 'neet' : 'jee', level: sp.get('level') || 'class-11' };

  useEffect(() => {
    if (!s.data) return;
    const id = { foundation: 'foundation', boards: 'boards' }[cat];
    if (id) setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 150);
  }, [s.data, cat]);

  return (
    <>
      <PageBanner crumb="Courses" tag="Admissions open · Session 2027" title="Courses and fees" text="Choose your program, see the fee and pay online. Small batches, weekly tests and a student portal come with every course."
        image="/images/banners/page-courses.jpg" chips={['Classes 8 to 12 and droppers', 'Pay in instalments', 'Scholarships up to 100%*']}
        buttons={[{ label: 'See all fees', href: '#fees' }, { label: 'Talk to a counsellor', to: '/contact', ghost: true }]} />
      <SubNav sections={SECTIONS} />
      <div className="wrap cBody">
        <section id="jee-neet" className="cSec">
          <Head title="IIT-JEE & NEET" text="Classroom programs for Class 11, Class 12 and droppers. Pick your exam and class." />
          <Load state={s}>{(d) => <ExamPrograms plans={d} start={start} />}</Load>
        </section>
        <section id="foundation" className="cSec">
          <Head title="Foundation (Class 8 to 10)" text="Strong basics in Maths and Science, so higher classes feel easier." />
          <Load state={s}>{(d) => <div className="grid planGrid">{d.filter((p) => p.category === 'foundation').map((p) => <PlanCard key={p.id} plan={p} tone="tFd" />)}</div>}</Load>
        </section>
        <section id="boards" className="cSec">
          <Head title="Board preparation" text="CBSE, ICSE and JAC board exam preparation for Class 10 and 12." />
          <Load state={s}>{(d) => <div className="grid planGrid">{d.filter((p) => p.category === 'boards').map((p) => <PlanCard key={p.id} plan={p} tone="tBd" />)}</div>}</Load>
        </section>
        <section id="fees" className="cSec">
          <Head title="Course details and fees" text="All programs in one table. Tap Pay now to fill the admission form and pay online." />
          <Load state={s}>{(d) => <FeeTable plans={d} />}</Load>
          <div className="card broRow"><div><h3>Download the brochures</h3><p className="muted">Fees, batch timings, scholarship and admission steps for each program.</p></div><div className="broBtns">{[['IIT-JEE', 'MyAcademy-IIT-JEE-Brochure'], ['NEET', 'MyAcademy-NEET-Brochure'], ['Foundation (8 to 10)', 'MyAcademy-Foundation-Class-8-10-Brochure'], ['Boards', 'MyAcademy-Board-Preparation-Brochure']].map(([l, f]) => <a key={f} className="btn ghost sm" href={`/brochures/${f}.pdf`} target="_blank" rel="noopener noreferrer" download>{l}</a>)}</div></div>
          <div className="grid payInfo">
            <div className="card"><span className="piIc"><Icon name="paper" size={24} /></span><h3>Pay in instalments</h3><p className="muted">Pay about 40% at admission and the rest in two parts during the year.</p></div>
            <div className="card"><span className="piIc"><Icon name="badge" size={24} /></span><h3>Scholarship test (MARC)</h3><p className="muted">Score well in the admission test and save up to 100% of the fee.</p><Link to="/admissions">Register for the test →</Link></div>
            <div className="card"><span className="piIc"><Icon name="check" size={24} /></span><h3>Safe online payment</h3><p className="muted">Pay by UPI, card or net banking and get your receipt right away.</p></div>
          </div>
        </section>
        <section id="faq" className="cSec">
          <Head title="Questions parents ask" text="Quick answers about batches, fees and admission." />
          <div className="faq">{FAQS.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </section>
      </div>
    </>
  );
}
