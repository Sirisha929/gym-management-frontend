import { useEffect, useState } from 'react';
import { MembersAPI, PlansAPI } from '../services/modules';
import Modal from '../components/ui/Modal';
import { Plus, Pencil, Trash2 } from 'lucide-react';

export default function MembersPage() {
  const [members, setMembers] = useState<any[]>([]);
  const [plans, setPlans] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', plan_id: '', status: 'active' });

  const load = () => MembersAPI.list().then(setMembers);
  useEffect(() => { load(); PlansAPI.list().then(setPlans); }, []);

  const openNew = () => { setEditing(null); setForm({ name: '', email: '', phone: '', plan_id: '', status: 'active' }); setOpen(true); };
  const openEdit = (m: any) => { setEditing(m); setForm({ name: m.name, email: m.email || '', phone: m.phone || '', plan_id: m.plan_id || '', status: m.status }); setOpen(true); };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { ...form, plan_id: form.plan_id ? Number(form.plan_id) : null };
    if (editing) await MembersAPI.update(editing.id, payload);
    else await MembersAPI.create(payload);
    setOpen(false); load();
  };

  const remove = async (id: number) => { if (confirm('Delete member?')) { await MembersAPI.remove(id); load(); } };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Members</h2>
        <button className="btn" onClick={openNew}><Plus className="w-4 h-4" /> Add Member</button>
      </div>
      <div className="card overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead className="text-left text-slate-500">
            <tr><th className="p-4">Name</th><th>Email</th><th>Phone</th><th>Plan</th><th>Status</th><th></th></tr>
          </thead>
          <tbody>
            {members.map(m => (
              <tr key={m.id} className="border-t border-white/10 hover:bg-white/30 dark:hover:bg-white/5">
                <td className="p-4 font-medium">{m.name}</td>
                <td>{m.email}</td>
                <td>{m.phone}</td>
                <td>{m.plan_name || '—'}</td>
                <td><span className={`px-2 py-1 rounded-lg text-xs ${m.status === 'active' ? 'bg-emerald-500/20 text-emerald-600' : 'bg-slate-500/20'}`}>{m.status}</span></td>
                <td className="p-4 flex gap-2 justify-end">
                  <button className="btn-ghost p-2" onClick={() => openEdit(m)}><Pencil className="w-4 h-4" /></button>
                  <button className="btn-ghost p-2 text-red-500" onClick={() => remove(m.id)}><Trash2 className="w-4 h-4" /></button>
                </td>
              </tr>
            ))}
            {members.length === 0 && <tr><td colSpan={6} className="p-8 text-center text-slate-500">No members yet</td></tr>}
          </tbody>
        </table>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? 'Edit Member' : 'New Member'}>
        <form onSubmit={save} className="space-y-3">
          <input className="input" placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
          <input className="input" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          <input className="input" placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
          <select className="input" value={form.plan_id} onChange={e => setForm({ ...form, plan_id: e.target.value })}>
            <option value="">No plan</option>
            {plans.map(p => <option key={p.id} value={p.id}>{p.name} — ${p.price}</option>)}
          </select>
          <select className="input" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
            <option value="active">Active</option><option value="inactive">Inactive</option><option value="expired">Expired</option>
          </select>
          <button className="btn w-full">Save</button>
        </form>
      </Modal>
    </div>
  );
}
