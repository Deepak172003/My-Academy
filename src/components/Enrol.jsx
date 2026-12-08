import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api } from '../api/client.js';
import { useApi } from '../api/useApi.js';
import { Load, inr } from './Ui.jsx';
import Icon from './Icons.jsx';
import { CATS, schedule } from '../lib/plans.js';

const MOCK = import.meta.env.VITE_USE_MOCK !== 'false';
const STEPS = ['Course', 'Your details', 'Payment', 'Done'];
const EMPTY = { studentName: '', dob: '', studentClass: '', school: '', parentName: '', phone: '', email: '', city: '', scholarshipCode: '' };

function Stepper({ step }) {
  const n = step === 'pay' ? 3 : step;
  return <ol className="stepper" aria-label="Progress">{STEPS.map((l, i) => <li key={l} className={i + 1 < n ? 'done' : i + 1 === n ? 'now' : ''}><span>{i + 1 < n ? '✓' : i + 1}</span>{l}</li>)}</ol>;
}

function Wizard({ plans, initialId }) {
  const init = plans.find((p) => p.id === initialId);
  const [step, setStep] = useState(init ? 2 : 1);
  const [cat, setCat] = useState(init?.category || 'jee');
  const [planId, setPlanId] = useState(init?.id || plans.find((p) => p.category === 'jee').id);
  const [info, setInfo] = useState(EMPTY);
  const [files, setFiles] = useState([]);
  const [option, setOption] = useState('full');
  const [agree, setAgree] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [order, setOrder] = useState(null);
  const [receipt, setReceipt] = useState(null);
  const plan = plans.find((p) => p.id === planId);
  const sch = schedule(plan);
  const payNow = option === 'full' ? plan.fee : sch[0].amount;
  const set = (k) => (e) => setInfo({ ...info, [k]: e.target.value });
  const inCat = plans.filter((p) => p.category === cat);

  async function createOrder() {
    setBusy(true); setErr('');
    try {
      const fd = new FormData();
      Object.entries(info).forEach(([k, v]) => fd.append(k, v));
      fd.append('planId', plan.id); fd.append('option', option); fd.append('amount', payNow);
      files.forEach((f) => fd.append('documents', f));
      const o = await api.createOrder(fd);
      if (o.paymentUrl) { window.location.href = o.paymentUrl; return; }   // real gateway: go to its payment page
      if (!MOCK) throw new Error('The payment link is missing. Please contact the institute.');
      setOrder(o); setStep('pay');
    } catch (x) { setErr(x.message); } finally { setBusy(false); }
  }
  async function demoPay() {
    setBusy(true); setErr('');
    try { setReceipt(await api.paymentStatus(order.orderId)); setStep(4); } catch (x) { setErr(x.message); } finally { setBusy(false); }
  }

  return (
    <div className="card wiz">
      <Stepper step={step} />

      {step === 1 && (
        <div className="wizBody">
          <h3>Choose your course</h3>
          <label>Program<select value={cat} onChange={(e) => { setCat(e.target.value); setPlanId(plans.find((p) => p.category === e.target.value).id); }}>{CATS.map(([id, l]) => <option key={id} value={id}>{l}</option>)}</select></label>
          <label>Class or batch<select value={planId} onChange={(e) => setPlanId(e.target.value)}>{inCat.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
          <div className="sumBox"><b>{plan.name}</b><span>{plan.duration}</span><span>{plan.batch}</span><strong>{inr(plan.fee)}</strong></div>
          <button className="btn" onClick={() => setStep(2)}>Continue</button>
        </div>
      )}

      {step === 2 && (
        <form className="wizBody" onSubmit={(e) => { e.preventDefault(); setStep(3); }}>
          <h3>Student and parent details</h3>
          <div className="sumBox slim"><b>{plan.name}</b><strong>{inr(plan.fee)}</strong><button type="button" className="linkbtn" onClick={() => setStep(1)}>Change</button></div>
          <div className="two">
            <label>Student name *<input required value={info.studentName} onChange={set('studentName')} autoComplete="name" /></label>
            <label>Date of birth<input type="date" value={info.dob} onChange={set('dob')} /></label>
            <label>Class studying now *<select required value={info.studentClass} onChange={set('studentClass')}><option value="">Select</option>{['Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12', 'Passed Class 12'].map((c) => <option key={c}>{c}</option>)}</select></label>
            <label>School name<input value={info.school} onChange={set('school')} /></label>
            <label>Parent or guardian name *<input required value={info.parentName} onChange={set('parentName')} /></label>
            <label>Mobile number *<input required type="tel" inputMode="numeric" pattern="[0-9+ ]{10,14}" title="Enter a 10-digit mobile number" value={info.phone} onChange={set('phone')} autoComplete="tel" /></label>
            <label>Email *<input required type="email" value={info.email} onChange={set('email')} autoComplete="email" /></label>
            <label>City *<input required value={info.city} onChange={set('city')} /></label>
            <label>Scholarship test roll number (if any)<input value={info.scholarshipCode} onChange={set('scholarshipCode')} /></label>
            <label>Documents (marksheet, ID proof, photo)<input type="file" multiple accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => setFiles(Array.from(e.target.files))} /></label>
          </div>
          {files.length > 0 && <p className="muted">{files.length} file(s) selected: {files.map((f) => f.name).join(', ')}</p>}
          <div className="btnRow"><button type="button" className="btn ghost" onClick={() => setStep(1)}>Back</button><button className="btn">Continue to payment</button></div>
        </form>
      )}

      {step === 3 && (
        <div className="wizBody">
          <h3>Review and pay</h3>
          <div className="review">
            <div><small>Student</small><b>{info.studentName}</b></div><div><small>Parent</small><b>{info.parentName}</b></div>
            <div><small>Mobile</small><b>{info.phone}</b></div><div><small>Email</small><b>{info.email}</b></div>
            <div><small>Course</small><b>{plan.name}</b></div><div><small>Total fee</small><b>{inr(plan.fee)}</b></div>
          </div>
          <fieldset className="payOpts"><legend>How would you like to pay?</legend>
            <label className={`opt${option === 'full' ? ' on' : ''}`}><input type="radio" name="opt" checked={option === 'full'} onChange={() => setOption('full')} /><span><b>Pay the full fee</b><small>{inr(plan.fee)} today</small></span></label>
            <label className={`opt${option === 'inst' ? ' on' : ''}`}><input type="radio" name="opt" checked={option === 'inst'} onChange={() => setOption('inst')} /><span><b>Pay in instalments</b><small>{inr(sch[0].amount)} today, the rest later</small></span></label>
          </fieldset>
          {option === 'inst' && <ul className="sch box">{sch.map((x) => <li key={x.label}><span>{x.label} ({x.percent}%)</span><b>{inr(x.amount)}</b></li>)}</ul>}
          <label className="agree"><input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} /> I agree to the <Link to="/legal/terms" target="_blank">terms of use</Link>, <Link to="/legal/payment-terms" target="_blank">payment terms</Link> and <Link to="/legal/refund-cancellation" target="_blank">refund policy</Link>.</label>
          {err && <p className="err" role="alert">{err}</p>}
          <div className="btnRow"><button className="btn ghost" onClick={() => setStep(2)}>Back</button><button className="btn lg" disabled={!agree || busy} onClick={createOrder}>{busy ? 'Please wait…' : `Pay ${inr(payNow)}`}</button></div>
          <p className="muted small">You will be taken to our secure payment page. Pay by UPI, card or net banking.</p>
        </div>
      )}

      {step === 'pay' && order && (
        <div className="wizBody">
          <h3>Demo payment</h3>
          <p className="demoNote"><Icon name="help" size={18} /> This is a demo screen. No money is charged. On the live website, this step is the bank or payment gateway page.</p>
          <div className="sumBox"><b>Order {order.orderId}</b><span>Application {order.applicationId}</span><strong>{inr(order.amount)}</strong></div>
          <div className="methods">{['UPI', 'Debit or credit card', 'Net banking'].map((m, i) => <label key={m} className="opt on"><input type="radio" name="m" defaultChecked={i === 0} /><span><b>{m}</b></span></label>)}</div>
          {err && <p className="err" role="alert">{err}</p>}
          <button className="btn lg" disabled={busy} onClick={demoPay}>{busy ? 'Processing…' : `Pay ${inr(order.amount)} (demo)`}</button>
        </div>
      )}

      {step === 4 && receipt && <Receipt r={receipt} />}
    </div>
  );
}

export function Receipt({ r }) {
  const ok = r.status === 'paid';
  return (
    <div className="wizBody receipt">
      <div className={`rcTick ${ok ? 'ok' : 'bad'}`}>{ok ? '✓' : '!'}</div>
      <h3>{ok ? 'Payment successful' : r.status === 'pending' ? 'Payment is being confirmed' : 'Payment failed'}</h3>
      <p className="muted">{ok ? 'Thank you. Your seat is booked. We have sent the details to your email and phone.' : 'If money was deducted, it will be refunded by your bank. You can try again.'}</p>
      <div className="review">
        <div><small>Application ID</small><b>{r.applicationId}</b></div>
        {r.receiptNo && <div><small>Receipt number</small><b>{r.receiptNo}</b></div>}
        {r.studentName && <div><small>Student</small><b>{r.studentName}</b></div>}
        <div><small>Course</small><b>{r.planName}</b></div>
        <div><small>Amount</small><b>{inr(r.amount)}</b></div>
        {r.paidAt && <div><small>Paid on</small><b>{new Date(r.paidAt).toLocaleString('en-IN')}</b></div>}
      </div>
      <div className="btnRow">{ok ? <button className="btn" onClick={() => window.print()}>Print receipt</button> : <Link className="btn" to="/admissions#apply">Try again</Link>}<Link className="btn ghost" to="/">Back to home</Link></div>
    </div>
  );
}

export default function Enrol() {
  const s = useApi(api.courses);
  const [sp] = useSearchParams();
  return <Load state={s}>{(plans) => <Wizard key={sp.get('plan') || 'none'} plans={plans} initialId={sp.get('plan')} />}</Load>;
}
