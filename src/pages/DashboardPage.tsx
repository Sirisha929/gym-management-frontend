import { useEffect, useState } from 'react';
import { AnalyticsAPI } from '../services/modules';
import { StatCard } from '../components/ui/StatCard';
import { Users, Dumbbell, ClipboardCheck, BadgeDollarSign } from 'lucide-react';
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid,
  BarChart, Bar
} from 'recharts';
import HeroScene from '../components/three/HeroScene';

export default function DashboardPage() {
  const [overview, setOverview] = useState<any>({ members: 0, activeMembers: 0, trainers: 0, todayAttendance: 0, monthRevenue: 0 });
  const [revenue, setRevenue] = useState<any[]>([]);
  const [attendance, setAttendance] = useState<any[]>([]);

  useEffect(() => {
    AnalyticsAPI.overview().then(setOverview).catch(() => {});
    AnalyticsAPI.revenue().then(setRevenue).catch(() => {});
    AnalyticsAPI.attendance().then(setAttendance).catch(() => {});
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
          <StatCard icon={<Users className="w-5 h-5" />} label="Total Members" value={overview.members} />
          <StatCard icon={<ClipboardCheck className="w-5 h-5" />} label="Today's Check-ins" value={overview.todayAttendance} accent="from-emerald-500 to-teal-500" />
          <StatCard icon={<Dumbbell className="w-5 h-5" />} label="Trainers" value={overview.trainers} accent="from-amber-500 to-orange-500" />
          <StatCard icon={<BadgeDollarSign className="w-5 h-5" />} label="Revenue (Month)" value={`$${Number(overview.monthRevenue).toFixed(2)}`} accent="from-sky-500 to-indigo-500" />
        </div>
        <div className="card h-64 lg:h-auto p-0 overflow-hidden">
          <HeroScene />
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-semibold mb-4">Revenue Trend</h3>
          <div className="h-64">
            <ResponsiveContainer>
              <AreaChart data={revenue}>
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7c3aed" stopOpacity={0.6} />
                    <stop offset="100%" stopColor="#7c3aed" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeOpacity={0.1} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="revenue" stroke="#7c3aed" fill="url(#rev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card">
          <h3 className="font-semibold mb-4">Attendance (30 days)</h3>
          <div className="h-64">
            <ResponsiveContainer>
              <BarChart data={attendance}>
                <CartesianGrid strokeOpacity={0.1} />
                <XAxis dataKey="day" hide />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#ec4899" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
