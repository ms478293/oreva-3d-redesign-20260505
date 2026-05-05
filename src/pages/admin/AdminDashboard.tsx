import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight, Store, Star, TicketCheck, CreditCard, AlertCircle, TrendingUp } from 'lucide-react';
import PortalLayout from '@/components/portal/layout';

const kpiCards = [
  { label: 'MRR', value: '₹42.5L', change: '+12%', up: true, icon: TrendingUp },
  { label: 'Active Brands', value: '487', change: '+23', up: true, icon: Store },
  { label: 'Active Creators', value: '8,432', change: '+156', up: true, icon: Star },
  { label: 'Open Tickets', value: '34', change: '-5', up: true, icon: TicketCheck },
  { label: 'Payouts Due', value: '₹12.8L', change: '+8%', up: false, icon: CreditCard },
  { label: 'SLA Breaches', value: '2', change: '-3', up: true, icon: AlertCircle },
];

const recentTickets = [
  { id: 'TKT-1024', subject: 'Payment delay for creator #4521', status: 'Open', priority: 'High', assignee: 'Priya Nair', time: '10m ago' },
  { id: 'TKT-1023', subject: 'Contract dispute - Boat Lifestyle', status: 'Pending', priority: 'Medium', assignee: 'Vikram Sharma', time: '1h ago' },
  { id: 'TKT-1022', subject: 'KYC rejection appeal', status: 'Resolved', priority: 'Low', assignee: 'Arjun Mehta', time: '3h ago' },
  { id: 'TKT-1021', subject: 'Bulk payout request failed', status: 'Escalated', priority: 'Urgent', assignee: 'Finance Team', time: '5h ago' },
];

const recentSignups = [
  { name: 'Zepto', type: 'Brand', plan: 'Growth', date: 'Today' },
  { name: 'Aanya Patel', type: 'Creator', niche: 'Fashion', date: 'Today' },
  { name: 'Boat Lifestyle', type: 'Brand', plan: 'Enterprise', date: 'Yesterday' },
  { name: 'Raj Malhotra', type: 'Creator', niche: 'Tech', date: 'Yesterday' },
];

export default function AdminDashboard() {
  return (
    <PortalLayout portal="admin">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-oreva-ink/60">Overview of platform health and operations</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
          {kpiCards.map((kpi, i) => (
            <motion.div key={kpi.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="p-4 rounded-2xl bg-white border border-oreva-ink/5">
              <div className="flex items-center justify-between mb-2">
                <kpi.icon className="w-4 h-4 text-oreva-violet" />
                <span className={`flex items-center gap-0.5 text-xs font-medium ${kpi.up ? 'text-emerald-600' : 'text-red-500'}`}>
                  {kpi.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}{kpi.change}
                </span>
              </div>
              <p className="font-display text-xl font-bold">{kpi.value}</p>
              <p className="text-xs text-oreva-ink/50">{kpi.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="p-6 rounded-2xl bg-white border border-oreva-ink/5">
              <h2 className="font-display text-lg font-semibold mb-4">Recent Tickets</h2>
              <div className="space-y-2">
                {recentTickets.map((t) => (
                  <div key={t.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-oreva-surface transition-colors">
                    <div className="flex items-center gap-3">
                      <span className={`w-2 h-2 rounded-full ${t.priority === 'Urgent' ? 'bg-red-500' : t.priority === 'High' ? 'bg-amber-500' : t.priority === 'Medium' ? 'bg-oreva-violet' : 'bg-emerald-500'}`} />
                      <div><p className="text-sm font-medium">{t.subject}</p><p className="text-xs text-oreva-ink/40">{t.id} · {t.assignee} · {t.time}</p></div>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${t.status === 'Open' ? 'bg-amber-50 text-amber-700' : t.status === 'Resolved' ? 'bg-emerald-50 text-emerald-700' : t.status === 'Escalated' ? 'bg-red-50 text-red-700' : 'bg-oreva-ink/5 text-oreva-ink/60'}`}>{t.status}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-oreva-ink/5">
              <h2 className="font-display text-lg font-semibold mb-4">Revenue Overview</h2>
              <div className="h-40 flex items-end gap-1">
                {[35,42,38,55,48,62,58,70,65,75,80,85].map((h,i) => (
                  <div key={i} className="flex-1 bg-oreva-violet/10 rounded-t-sm relative group"><div className="absolute inset-x-0 bottom-0 bg-oreva-violet/60 rounded-t-sm transition-all group-hover:bg-oreva-violet" style={{ height: `${h}%` }} /></div>
                ))}
              </div>
              <div className="flex justify-between mt-2 text-xs text-oreva-ink/40"><span>Jan</span><span>Dec</span></div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-white border border-oreva-ink/5">
              <h2 className="font-display text-lg font-semibold mb-4">Recent Signups</h2>
              <div className="space-y-3">
                {recentSignups.map((s, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-oreva-surface flex items-center justify-center text-xs font-medium">{s.name[0]}</div>
                    <div className="flex-1"><p className="text-sm font-medium">{s.name}</p><p className="text-xs text-oreva-ink/40">{s.type} · {s.plan || s.niche}</p></div>
                    <span className="text-xs text-oreva-ink/40">{s.date}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-oreva-ink text-white">
              <h2 className="font-display text-lg font-semibold mb-3">Quick Actions</h2>
              <div className="space-y-2">
                <button className="w-full py-2.5 bg-white/10 rounded-lg text-sm font-medium hover:bg-white/20 transition-colors">Run payout batch</button>
                <button className="w-full py-2.5 bg-white/10 rounded-lg text-sm font-medium hover:bg-white/20 transition-colors">Generate reports</button>
                <button className="w-full py-2.5 bg-white/10 rounded-lg text-sm font-medium hover:bg-white/20 transition-colors">Review KYC queue</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PortalLayout>
  );
}
