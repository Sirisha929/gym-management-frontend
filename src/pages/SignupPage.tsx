import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

export default function SignupPage() {
  const { signup } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [err, setErr] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setErr('');
    try { await signup(form.name, form.email, form.password); }
    catch (e: any) { setErr(e?.response?.data?.error || 'Signup failed'); }
  };

  return (
    <div className="min-h-screen grid place-items-center p-6">
      <form onSubmit={submit} className="glass-strong rounded-3xl p-8 w-full max-w-md">
        <h2 className="font-bold text-2xl mb-1">Create account</h2>
        <p className="text-sm text-slate-500 mb-5">Start managing your gym in minutes.</p>
        {err && <div className="mb-3 text-sm text-red-500">{err}</div>}
        <label className="text-sm">Name</label>
        <input className="input mt-1 mb-3" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <label className="text-sm">Email</label>
        <input className="input mt-1 mb-3" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        <label className="text-sm">Password</label>
        <input type="password" className="input mt-1 mb-5" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
        <button className="btn w-full">Sign up</button>
        <p className="text-sm text-center mt-4 text-slate-500">
          Already have an account? <Link to="/login" className="text-brand-600 font-medium">Sign in</Link>
        </p>
      </form>
    </div>
  );
}
