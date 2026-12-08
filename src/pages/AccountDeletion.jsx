import { api } from '../api/client.js';
import { Page, Form } from '../components/Ui.jsx';

export const AccountDeletion = () => (
  <Page title="Account deletion" intro="Ask us to delete your student account and personal data. We’ll confirm by email before we delete anything.">
    <div style={{ maxWidth: 520 }}>
      <Form submitLabel="Request deletion" onSubmit={(fd) => { fd.append('message', 'ACCOUNT DELETION REQUEST: ' + (fd.get('reason') || '')); return api.sendEnquiry(fd); }}
        fields={[{ name: 'name', label: 'Full name', required: true }, { name: 'phone', label: 'Registered phone or email', required: true }, { name: 'reason', label: 'Reason (optional)', type: 'textarea' }]} />
    </div>
  </Page>
);
