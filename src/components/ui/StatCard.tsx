import { motion } from 'framer-motion';
import { ReactNode } from 'react';

export function StatCard({ icon, label, value, accent = 'from-brand-600 to-fuchsia-500' }:
{ icon: ReactNode; label: string; value: string | number; accent?: string }) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      className="card relative overflow-hidden"
    >
      <div className={`absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br ${accent} opacity-20 blur-2xl`} />
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-slate-500 dark:text-slate-400">{label}</div>
          <div className="text-3xl font-bold mt-1">{value}</div>
        </div>
        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${accent} text-white grid place-items-center shadow-glow`}>
          {icon}
        </div>
      </div>
    </motion.div>
  );
}
