import { useEffect, useState } from 'react';
import { TrainersAPI } from '../services/modules';
import Modal from '../components/ui/Modal';
import { motion } from 'framer-motion';
import { Plus, Pencil, Trash2, Dumbbell } from 'lucide-react';

export default function TrainersPage() {
  const [trainers, setTrainers] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', specialization: '', status: 'active' });

  const load = () => TrainersAPI.list().then(setTrainers);
  useEffect(() => { load(); }, []);

  const openNew = () => { setEditing(null); setForm({ name: '', email: '', phone: '', specialization: '', status: 'active' }); setOpen(true); };
  const openEdit = (t: any) => { setEditing(t); setForm({ name: t.name, email: t.email || '', phone: t.phone || '', specialization: t.specialization || '', status: t.status }); setOpen(true); };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) await TrainersAPI.update(editing.id, form);
    else await TrainersAPI.create(form);
    setOpen(false); load();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Trainers</h2>
        <button className="btn" onClick={openNew}><Plus className="w-4 h-4" /> Add Trainer</button>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {trainers.map(t => (
          <motion.div key={t.id} whileHover={{ y: -4 }} className="card">
            <div className="flex items-start justify-between">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 grid place-items-center text-white shadow-glow">
                <Dumbbell className="w-5 h-5" />
              </div>
              <span className={`px-2 py-1 rounded-lg text-xs ${t.status === 'active' ? 'bg-emerald-500/20 text-emerald-600' : 'bg-slate-500/20'}`}>{t.status}</span>
            </div>
            <h3 className="font-semibold mt-3">{t.name}</h3>
            <p className="text-sm text-slate-500">{t.specialization || 'General'}</p>
            <p className="text-xs text-slate-400 mt-1">{t.email} · {t.phone}</p>
            <div className="flex gap-2 mt-4">
              <button className="btn-ghost flex-1 text-sm" onClick={() => openEdit(t)}><Pencil className="w-4 h-4" /> Edit</button>
              <button className="btn-ghost p-2 text-red-500" onClick={async () => { if (confirm('Delete?')) { await TrainersAPI.remove(t.id); load(); } }}><Trash2 className="w-4 h-4" /></button>
            </div>
          </motion.div>
        ))}
        {trainers.length === 0 && <div className="card text-center text-slate-500">No trainers yet</div>}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? 'Edit Trainer' : 'New Trainer'}>
        <form onSubmit={save} className="space-y-3">
          <input className="input" placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
          <input className="input" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          <input className="input" placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
          <input className="input" placeholder="Specialization (e.g. Strength, Yoga)" value={form.specialization} onChange={e => setForm({ ...form, specialization: e.target.value })} />
          <select className="input" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
            <option value="active">Active</option><option value="inactive">Inactive</option>
          </select>
          <button className="btn w-full">Save</button>
        </form>
      </Modal>
    </div>
  );
}
