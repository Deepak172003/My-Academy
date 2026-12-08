import { api } from '../api/client.js';
import { useApi } from '../api/useApi.js';
import { Load, Page, Info, inr } from '../components/Ui.jsx';
export default function Admin() {
  const s = useApi(api.adminStats);
  return (
    <Page title="Admin dashboard" intro="Overview. Management screens are the next build step once the admin APIs exist.">
      <Load state={s}>{(d) => <div className="grid">{[['Students', d.students], ['Faculty', d.faculty], ['Active batches', d.batches], ['Fees this month', inr(d.feesThisMonth)]].map(([l, v]) => <div className="card" key={l}><div className="big">{v}</div>{l}</div>)}</div>}</Load>
      <h2>Planned sections</h2>
      <div className="grid"><Info title="Students and batches" items={['Add and edit students', 'Assign batches']} /><Info title="Academics" items={['Schedule tests', 'Publish results', 'Upload materials']} />
        <Info title="Reports" items={['Performance analytics', 'Enrolment and fees']} /><Info title="Website" items={['Edit pages', 'Post news and alerts']} /></div>
    </Page>
  );
}
