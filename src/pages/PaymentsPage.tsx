import { useEffect, useState } from 'react';
import { PaymentsAPI, MembersAPI, PlansAPI } from '../services/modules';
import Modal from '../components/ui/Modal';
import { Plus } from 'lucide-react';

export default function PaymentsPage() {
  const [payments, setPayments] = useState<any[]>([]);
  const [members, setMembers] = useState<any[]>([]);
  const [plans, setPlans] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ member_id: '', plan_id: '', amount: 0, status: 'paid', method: 'cash' });

  const load = () => PaymentsAPI.list().then(setPayments);
  useEffect(() => { load(); MembersAPI.list().then(setMembers); PlansAPI.list().then(setPlans); }, []);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    await PaymentsAPI.create({
      member_id: Number(form.member_id),
      plan_id: form.plan_id ? Number(form.plan_id) : null,
      amount: Number(form.amount),
      status: form.status,
      method: form.method,
    });
    setOpen(false); load();
  };

  const total = payments.filter(p => p.status === 'paid').reduce((s, p) => s + Number(p.amount), 0);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Payments</h2>
          <p className="text-sm text-slate-500">Total received: ${total.toFixed(2)}</p>
        </div>
        <button className="btn" onClick={() => setOpen(true)}><Plus className="w-4 h-4" /> Record Payment</button>
      </div>
      <div className="card p-0 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-left text-slate-500">
            <tr><th className="p-4">Date</th><th>Member</th><th>Plan</th><th>Amount</th><th>Method</th><th>Status</th></tr>
          </thead>
          <tbody>
            {payments.map(p => (
              <tr key={p.id} className="border-t border-white/10">
                <td className="p-4">{p.payment_date}</td>
                <td className="font-medium">{p.member_name}</td>
                <td>{p.plan_name || '—'}</td>
                <td>${Number(p.amount).toFixed(2)}</td>
                <td className="capitalize">{p.method}</td>
                <td><span className={`px-2 py-1 rounded-lg text-xs ${p.status === 'paid' ? 'bg-emerald-500/20 text-emerald-600' : p.status === 'pending' ? 'bg-amber-500/20 text-amber-600' : 'bg-red-500/20 text-red-600'}`}>{p.status}</span></td>
              </tr>
            ))}
            {payments.length === 0 && <tr><td colSpan={6} className="p-8 text-center text-slate-500">No payments yet</td></tr>}
          </tbody>
        </table>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Record Payment">
        <form onSubmit={save} className="space-y-3">
          <select className="input" required value={form.member_id} onChange={e => setForm({ ...form, member_id: e.target.value })}>
            <option value="">Select member…</option>
            {members.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
          <select className="input" value={form.plan_id} onChange={e => setForm({ ...form, plan_id: e.target.value })}>
            <option value="">No plan</option>
            {plans.map(p => <option key={p.id} value={p.id}>{p.name} — ${p.price}</option>)}
          </select>
          <input className="input" type="number" step="0.01" placeholder="Amount" value={form.amount} onChange={e => setForm({ ...form, amount: Number(e.target.value) })} required />
          <select className="input" value={form.method} onChange={e => setForm({ ...form, method: e.target.value })}>
            <option value="cash">Cash</option><option value="card">Card</option><option value="upi">UPI</option><option value="bank">Bank</option>
          </select>
          <select className="input" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
            <option value="paid">Paid</option><option value="pending">Pending</option><option value="failed">Failed</option>
          </select>
          <button className="btn w-full">Save</button>
        </form>
      </Modal>
    </div>
  );
}
