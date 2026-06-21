import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Users, Dumbbell, CreditCard, ClipboardCheck,
  BadgeDollarSign, Bell, LogOut, Moon, Sun, Menu
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useState } from 'react';

const nav = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/members', label: 'Members', icon: Users },
  { to: '/trainers', label: 'Trainers', icon: Dumbbell },
  { to: '/plans', label: 'Plans', icon: CreditCard },
  { to: '/attendance', label: 'Attendance', icon: ClipboardCheck },
  { to: '/payments', label: 'Payments', icon: BadgeDollarSign },
  { to: '/notifications', label: 'Notifications', icon: Bell },
];

export default function AppShell() {
  const { user, logout } = useAuth();
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className={`fixed lg:static z-40 inset-y-0 left-0 w-64 transform transition-transform
        ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="h-full glass-strong m-3 rounded-3xl p-5 flex flex-col">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-brand-600 to-fuchsia-500 grid place-items-center shadow-glow">
              <Dumbbell className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-bold text-lg leading-none">FORGE</div>
              <div className="text-xs text-slate-500">Gym OS</div>
            </div>
          </div>
          <nav className="flex-1 space-y-1">
            {nav.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to} to={to} end
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-brand-600/90 to-fuchsia-500/90 text-white shadow-glow'
                      : 'hover:bg-white/40 dark:hover:bg-white/10'
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm">{label}</span>
              </NavLink>
            ))}
          </nav>
          <button onClick={logout} className="btn-ghost mt-4 text-sm">
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 min-w-0">
        <header className="sticky top-0 z-30 px-4 lg:px-8 py-4">
          <div className="glass rounded-2xl px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button className="lg:hidden btn-ghost p-2" onClick={() => setOpen(o => !o)}>
                <Menu className="w-4 h-4" />
              </button>
              <div>
                <div className="text-sm text-slate-500">Welcome back,</div>
                <div className="font-semibold">{user?.name}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={toggle} className="btn-ghost p-2" aria-label="Toggle theme">
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="px-4 lg:px-8 pb-10"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
