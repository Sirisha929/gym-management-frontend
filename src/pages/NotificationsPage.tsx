import { useEffect, useState } from 'react';
import { NotificationsAPI } from '../services/modules';
import Modal from '../components/ui/Modal';
import { Bell, Plus, Check } from 'lucide-react';
import { motion } from 'framer-motion';

export default function NotificationsPage() {
  const [items, setItems] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: '', message: '', type: 'info' });

  const load = () => NotificationsAPI.list().then(setItems);
  useEffect(() => { load(); }, []);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    await NotificationsAPI.create(form);
    setForm({ title: '', message: '', type: 'info' });
    setOpen(false); load();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Notifications</h2>
        <button className="btn" onClick={() => setOpen(true)}><Plus className="w-4 h-4" /> New</button>
      </div>
      <div className="space-y-3">
        {items.map(n => (
          <motion.div key={n.id} layout className={`card flex items-start gap-4 ${n.is_read ? 'opacity-60' : ''}`}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-600 to-fuchsia-500 text-white grid place-items-center">
              <Bell className="w-4 h-4" />
            </div>
            <div className="flex-1">
              <div className="font-semibold">{n.title}</div>
              <div className="text-sm text-slate-500">{n.message}</div>
              <div className="text-xs text-slate-400 mt-1">{new Date(n.created_at).toLocaleString()}</div>
            </div>
            {!n.is_read && (
              <button className="btn-ghost text-sm" onClick={async () => { await NotificationsAPI.markRead(n.id); load(); }}>
                <Check className="w-4 h-4" /> Mark read
              </button>
            )}
          </motion.div>
        ))}
        {items.length === 0 && <div className="card text-center text-slate-500">No notifications</div>}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="New Notification">
        <form onSubmit={save} className="space-y-3">
          <input className="input" placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
          <textarea className="input min-h-[80px]" placeholder="Message" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
          <select className="input" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
            <option value="info">Info</option><option value="warning">Warning</option><option value="success">Success</option>
          </select>
          <button className="btn w-full">Send</button>
        </form>
      </Modal>
    </div>
  );
}
