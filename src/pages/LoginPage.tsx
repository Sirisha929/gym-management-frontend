import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import HeroScene from '../components/three/HeroScene';
import { Dumbbell } from 'lucide-react';

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState('admin@gym.com');
  const [password, setPassword] = useState('admin123');
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(''); setLoading(true);
    try { await login(email, password); }
    catch (e: any) { setErr(e?.response?.data?.error || 'Login failed'); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="hidden lg:block relative">
        <HeroScene />
        <div className="absolute bottom-10 left-10 right-10">
          <h1 className="text-5xl font-black bg-gradient-to-r from-brand-500 to-fuchsia-400 bg-clip-text text-transparent">
            FORGE
          </h1>
          <p className="text-slate-400 mt-2 max-w-md">The premium 3D gym management OS.</p>
        </div>
      </div>
      <div className="grid place-items-center p-6">
        <motion.form
          onSubmit={submit}
          initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
          className="glass-strong rounded-3xl p-8 w-full max-w-md"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-brand-600 to-fuchsia-500 grid place-items-center shadow-glow">
              <Dumbbell className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-xl">Welcome back</h2>
              <p className="text-xs text-slate-500">Sign in to your gym dashboard</p>
            </div>
          </div>
          {err && <div className="mb-3 text-sm text-red-500">{err}</div>}
          <label className="text-sm">Email</label>
          <input className="input mt-1 mb-3" value={email} onChange={e => setEmail(e.target.value)} />
          <label className="text-sm">Password</label>
          <input type="password" className="input mt-1 mb-5" value={password} onChange={e => setPassword(e.target.value)} />
          <button className="btn w-full" disabled={loading}>{loading ? 'Signing in…' : 'Sign in'}</button>
          <p className="text-sm text-center mt-4 text-slate-500">
            No account? <Link to="/signup" className="text-brand-600 font-medium">Sign up</Link>
          </p>
        </motion.form>
      </div>
    </div>
  );
}
