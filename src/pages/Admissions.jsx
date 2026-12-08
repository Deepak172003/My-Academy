import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { api } from '../api/client.js';
import { useApi } from '../api/useApi.js';
import { Info, Form, Load } from '../components/Ui.jsx';
import Icon from '../components/Icons.jsx';
import Enrol from '../components/Enrol.jsx';
import PageBanner from '../components/PageBanner.jsx';
import SubNav from '../components/SubNav.jsx';
import SecHead from '../components/SecHead.jsx';
import FeeTable, { FeeExtras } from '../components/FeeTable.jsx';

const SECTIONS = [['apply', 'Apply online'], ['process', 'Admission process'], ['scholarship', 'Scholarship exam'], ['fees', 'Fee structure']];

function Track({ icon, title, text, steps }) {
  return (
    <div className="card admTrack">
      <div className="trackHead"><span className="piIc"><Icon name={icon} size={24} /></span><div><h3>{title}</h3><p className="muted">{text}</p></div></div>
      <ol className="tSteps">{steps.map((s) => <li key={s}><span>{s}</span></li>)}</ol>
    </div>
  );
}

function Process() {
  return (
    <>
      <div className="grid two trackGrid">
        <Track icon="live" title="Online admission" text="From your phone or computer, in about five minutes." steps={['Choose your course and class', 'Fill in the form and upload your documents', 'Pay the full fee or the first instalment', 'Get your receipt and class schedule']} />
        <Track icon="pin" title="At the Bokaro centre" text="Prefer to talk first? Visit us any day we are open." steps={['Visit the centre and meet a counsellor', 'Attend a free demo class', 'Fill in the admission form', 'Pay the fee and collect your receipt']} />
      </div>
      <div className="grid three">
        <Info title="Documents needed" items={['Latest marksheet', 'ID proof of the student', 'Recent passport-size photograph', 'Scholarship test roll number, if any']} />
        <Info title="Who can join" items={['Foundation: Classes 8 to 10', 'JEE and NEET: Class 11, Class 12 and droppers', 'Boards: Class 10 and Class 12']} />
        <Info title="Good to know" items={['Seats are limited in every batch', 'Your seat is confirmed after the first payment', 'Pay in instalments if you prefer']} />
      </div>
    </>
  );
}

const BENEFITS = [['target', 'Assess your concepts', 'See how well you know the basics.'], ['chart', 'Benchmark your preparation', 'Compare yourself with other students.'], ['check', 'Identify strengths and gaps', 'Know what to improve first.'], ['badge', 'Earn rewards and scholarships', 'Score well and save on the fee.']];
const HOW = ['Register for the test', 'Take the 3-hour test', 'Get your result and scholarship', 'Use it when you take admission'];

function Scholarship() {
  return (
    <>
      <div className="marc">
        <div className="marcMain">
          <span className="marcTag">Admission test</span>
          <h3>MARC</h3>
          <p className="marcSub">MyAcademy Admission and Readiness Challenge</p>
          <p className="marcQuote">“Challenge your potential, unlock your future.”</p>
          <div className="marcFacts">
            <span><Icon name="cap" size={18} />Class 8 to 12 and droppers</span>
            <span><Icon name="clock" size={18} />3 hours</span>
            <span><Icon name="badge" size={18} />Scholarships up to 100%*</span>
            <span><Icon name="paper" size={18} />Test date: coming soon</span>
          </div>
        </div>
        <div className="marcBen">{BENEFITS.map(([ic, t, x]) => <div key={t}><span className="marcIc"><Icon name={ic} size={22} /></span><b>{t}</b><small>{x}</small></div>)}</div>
      </div>
      <div className="grid two schGrid">
        <div className="card">
          <h3>How it works</h3>
          <ol className="howSteps">{HOW.map((x) => <li key={x}>{x}</li>)}</ol>
          <p className="note">*The scholarship depends on your test score. The scholarship slabs will be announced along with the test date.</p>
        </div>
        <div>
          <Form submitLabel="Register for the test" onSubmit={api.registerTest} fields={[
            { name: 'name', label: 'Student name', required: true }, { name: 'phone', label: 'Mobile number', type: 'tel', required: true },
            { name: 'studentClass', label: 'Class', type: 'select', options: ['Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12', 'Dropper'] }, { name: 'city', label: 'City', required: true }]} />
        </div>
      </div>
    </>
  );
}

export function Admissions() {
  const { hash, search } = useLocation();
  const plans = useApi(api.courses);
  useEffect(() => {
    const id = hash.slice(1) === 'enrol' ? 'apply' : hash.slice(1);
    if (id) setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 250);
  }, [hash, search]);
  return (
    <>
      <PageBanner crumb="Admissions" tag="Admissions open · Session 2027" title="Take admission in five minutes" text="Apply online, learn how admission works, take the scholarship exam and see the fees, all on one page."
        image="/images/banners/page-admissions.jpg" chips={['Pay online', 'Instalments', 'Scholarships up to 100%*']} tone="maroon" buttons={[{ label: 'Apply online', href: '#apply' }, { label: 'Scholarship exam', href: '#scholarship', ghost: true }]} />
      <SubNav sections={SECTIONS} />
      <div className="wrap cBody">
        <section id="apply" className="cSec">
          <SecHead title="Apply online" text="Choose your course, fill in your details and pay online. You can pay in full or in instalments." />
          <div className="admGrid">
            <div><Enrol /></div>
            <aside>
              <Info title="Need help?" items={['Talk to a counsellor at the centre', 'Book a free demo class']} />
              <Info title="Keep ready" items={['Latest marksheet', 'ID proof', 'Passport-size photograph']} />
              <Info title="Safe payment" items={['UPI, card and net banking', 'Receipt right after payment']} />
            </aside>
          </div>
        </section>
        <section id="process" className="cSec"><SecHead title="Admission process" text="Two simple ways to take admission. Choose what suits you." /><Process /></section>
        <section id="scholarship" className="cSec"><SecHead title="Scholarship exam" text="Take the MARC admission test and earn a scholarship on your course fee." /><Scholarship /></section>
        <section id="fees" className="cSec">
          <SecHead title="Fee structure" text="Fees for every program. Tap Pay now to start your application for that course." />
          <Load state={plans}>{(d) => <FeeTable plans={d} />}</Load>
          <FeeExtras />
        </section>
      </div>
    </>
  );
}
