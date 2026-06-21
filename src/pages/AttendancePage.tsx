import { useEffect, useState } from 'react';
import { AttendanceAPI, MembersAPI } from '../services/modules';
import { LogIn, LogOut } from 'lucide-react';

export default function AttendancePage() {
  const [members, setMembers] = useState<any[]>([]);
  const [today, setToday] = useState<any[]>([]);
  const [selected, setSelected] = useState<string>('');

  const load = () => AttendanceAPI.today().then(setToday);
  useEffect(() => { MembersAPI.list().then(setMembers); load(); }, []);

  const checkin = async () => {
    if (!selected) return;
    await AttendanceAPI.checkin(Number(selected));
    setSelected(''); load();
  };

  const checkout = async (id: number) => { await AttendanceAPI.checkout(id); load(); };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Attendance</h2>
      <div className="card flex flex-col sm:flex-row gap-3 items-stretch sm:items-end">
        <div className="flex-1">
          <label className="text-sm text-slate-500">Member</label>
          <select className="input mt-1" value={selected} onChange={e => setSelected(e.target.value)}>
            <option value="">Select member…</option>
            {members.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
        </div>
        <button className="btn" onClick={checkin}><LogIn className="w-4 h-4" /> Check In</button>
      </div>

      <div className="card p-0 overflow-x-auto">
        <h3 className="p-4 font-semibold">Today's Activity</h3>
        <table className="w-full text-sm">
          <thead className="text-left text-slate-500">
            <tr><th className="p-4">Member</th><th>Check-in</th><th>Check-out</th><th></th></tr>
          </thead>
          <tbody>
            {today.map(a => (
              <tr key={a.id} className="border-t border-white/10">
                <td className="p-4 font-medium">{a.member_name}</td>
                <td>{new Date(a.check_in).toLocaleTimeString()}</td>
                <td>{a.check_out ? new Date(a.check_out).toLocaleTimeString() : <span className="text-emerald-500">In gym</span>}</td>
                <td className="p-4 text-right">
                  {!a.check_out && <button className="btn-ghost text-sm" onClick={() => checkout(a.id)}><LogOut className="w-4 h-4" /> Check out</button>}
                </td>
              </tr>
            ))}
            {today.length === 0 && <tr><td colSpan={4} className="p-8 text-center text-slate-500">No check-ins today</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
