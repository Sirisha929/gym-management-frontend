import { useEffect, useState } from 'react';
import { PlansAPI } from '../services/modules';
import Modal from '../components/ui/Modal';
import { motion } from 'framer-motion';
import { Plus, Check, Trash2, Pencil } from 'lucide-react';

export default function PlansPage() {
  const [plans, setPlans] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState({ name: '', price: 0, duration_days: 30, features: '' });

  const load = () => PlansAPI.list().then(setPlans);
  useEffect(() => { load(); }, []);

  const openNew = () => { setEditing(null); setForm({ name: '', price: 0, duration_days: 30, features: '' }); setOpen(true); };
  const openEdit = (p: any) => { setEditing(p); setForm({ name: p.name, price: p.price, duration_days: p.duration_days, features: (p.features || []).join('\n') }); setOpen(true); };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { ...form, price: Number(form.price), duration_days: Number(form.duration_days), features: form.features.split('\n').map(s => s.trim()).filter(Boolean) };
    if (editing) await PlansAPI.update(editing.id, payload);
    else await PlansAPI.create(payload);
    setOpen(false); load();
  };

  const tints = ['from-sky-500 to-indigo-500', 'from-brand-600 to-fuchsia-500', 'from-amber-500 to-orange-500'];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Subscription Plans</h2>
        <button className="btn" onClick={openNew}><Plus className="w-4 h-4" /> Add Plan</button>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {plans.map((p, i) => (
          <motion.div
            key={p.id}
            whileHover={{ y: -6, rotateX: 4, rotateY: -4 }}
            transition={{ type: 'spring', stiffness: 200 }}
            className="card relative overflow-hidden"
            style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
          >
            <div className={`absolute -top-16 -right-16 w-48 h-48 rounded-full bg-gradient-to-br ${tints[i % tints.length]} opacity-30 blur-3xl`} />
            <h3 className="font-bold text-xl">{p.name}</h3>
            <div className="mt-3 flex items-baseline gap-1">
              <span className="text-4xl font-black">${p.price}</span>
              <span className="text-slate-500 text-sm">/ {p.duration_days}d</span>
            </div>
            <ul className="mt-4 space-y-2 text-sm">
              {(p.features || []).map((f: string) => (
                <li key={f} className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-500" /> {f}</li>
              ))}
            </ul>
            <div className="flex gap-2 mt-5">
              <button className="btn-ghost flex-1 text-sm" onClick={() => openEdit(p)}><Pencil className="w-4 h-4" /> Edit</button>
              <button className="btn-ghost p-2 text-red-500" onClick={async () => { if (confirm('Delete?')) { await PlansAPI.remove(p.id); load(); } }}><Trash2 className="w-4 h-4" /></button>
            </div>
          </motion.div>
        ))}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? 'Edit Plan' : 'New Plan'}>
        <form onSubmit={save} className="space-y-3">
          <input className="input" placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
          <input className="input" type="number" step="0.01" placeholder="Price" value={form.price} onChange={e => setForm({ ...form, price: Number(e.target.value) })} />
          <input className="input" type="number" placeholder="Duration (days)" value={form.duration_days} onChange={e => setForm({ ...form, duration_days: Number(e.target.value) })} />
          <textarea className="input min-h-[100px]" placeholder="Features (one per line)" value={form.features} onChange={e => setForm({ ...form, features: e.target.value })} />
          <button className="btn w-full">Save</button>
        </form>
      </Modal>
    </div>
  );
}
