import { useSearchParams } from 'react-router-dom';
import { api } from '../api/client.js';
import { useApi } from '../api/useApi.js';
import { Load, Page } from '../components/Ui.jsx';
import { Receipt } from '../components/Enrol.jsx';

// The payment gateway sends the student back here: /payment/status?orderId=...
export function PaymentStatus() {
  const [sp] = useSearchParams();
  const id = sp.get('orderId');
  const s = useApi(() => (id ? api.paymentStatus(id) : Promise.reject(new Error('No order was given.'))));
  return <Page title="Payment status"><div className="card wiz" style={{ maxWidth: 640 }}><Load state={s}>{(r) => <Receipt r={r} />}</Load></div></Page>;
}
