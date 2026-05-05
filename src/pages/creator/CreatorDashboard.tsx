import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight, Wallet, Briefcase, CheckSquare, Star, TrendingUp, Clock } from 'lucide-react';
import PortalLayout from '@/components/portal/layout';

const stats = [
  { label: 'Earnings YTD', value: '₹4,85,000', change: '+22%', up: true, icon: Wallet },
  { label: 'Active Contracts', value: '5', change: '+1', up: true, icon: Briefcase },
  { label: 'Deliverables', value: '12/16', change: '75%', up: true, icon: CheckSquare },
  { label: 'Rating', value: '4.8', change: '+0.2', up: true, icon: Star },
];

const opportunities = [
  { brand: 'Zepto', title: 'Summer Campaign - Lifestyle Creators', budget: '₹50,000', deadline: '5 days left', type: 'Project' },
  { brand: 'Boat', title: 'Earbuds Launch - Tech Reviewers', budget: '₹35,000', deadline: '1 week left', type: 'Project' },
  { brand: 'Mamaearth', title: 'UGC Drive - Skincare Enthusiasts', budget: '₹40,000', deadline: '3 days left', type: 'Project' },
];

export default function CreatorDashboard() {
  return (
    <PortalLayout portal="creator">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold">Dashboard</h1>
          <p className="text-oreva-ink/60">Welcome back, Aanya. Here's your creator overview.</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="p-5 rounded-2xl bg-white border border-oreva-ink/5">
              <div className="flex items-center justify-between mb-3">
                <stat.icon className="w-5 h-5 text-oreva-violet" />
                <span className={`flex items-center gap-1 text-xs font-medium ${stat.up ? 'text-emerald-600' : 'text-red-500'}`}>
                  {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}{stat.change}
                </span>
              </div>
              <p className="font-display text-2xl font-bold">{stat.value}</p>
              <p className="text-xs text-oreva-ink/50">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="p-6 rounded-2xl bg-white border border-oreva-ink/5">
              <h2 className="font-display text-lg font-semibold mb-4">New Opportunities</h2>
              <div className="space-y-3">
                {opportunities.map((opp) => (
                  <div key={opp.title} className="flex items-center justify-between p-4 rounded-xl bg-oreva-surface hover:bg-oreva-violet/5 transition-colors cursor-pointer">
                    <div><p className="font-medium text-sm">{opp.title}</p><p className="text-xs text-oreva-ink/50">{opp.brand} · {opp.type}</p></div>
                    <div className="text-right"><p className="font-semibold text-sm">{opp.budget}</p><p className="text-xs text-oreva-ink/40 flex items-center gap-1 justify-end"><Clock className="w-3 h-3" /> {opp.deadline}</p></div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-oreva-ink/5">
              <h2 className="font-display text-lg font-semibold mb-4">Upcoming Deliverables</h2>
              <div className="space-y-3">
                {[
                  { title: 'Zepto Reel - Summer Vibes', due: 'Tomorrow', status: 'In Progress' },
                  { title: 'Boat Unboxing Video', due: 'May 20', status: 'Pending' },
                  { title: 'Mamaearth Product Review', due: 'May 22', status: 'In Review' },
                ].map((del) => (
                  <div key={del.title} className="flex items-center justify-between p-3 rounded-xl hover:bg-oreva-surface transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${del.status === 'In Progress' ? 'bg-oreva-violet' : del.status === 'In Review' ? 'bg-oreva-gold' : 'bg-oreva-ink/20'}`} />
                      <div><p className="text-sm font-medium">{del.title}</p><p className="text-xs text-oreva-ink/40">{del.status}</p></div>
                    </div>
                    <span className="text-xs text-oreva-ink/50">{del.due}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-oreva-ink text-white">
              <div className="flex items-center gap-2 mb-3"><TrendingUp className="w-5 h-5 text-oreva-gold" /><h2 className="font-display text-lg font-semibold">Next Payout</h2></div>
              <p className="font-display text-3xl font-bold text-oreva-gold mb-1">₹85,000</p>
              <p className="text-sm text-white/60 mb-4">Estimated by May 18</p>
              <button className="w-full py-2.5 bg-white text-oreva-ink font-medium rounded-full text-sm hover:bg-white/90 transition-colors">Request instant payout</button>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-oreva-ink/5">
              <h2 className="font-display text-lg font-semibold mb-4">Performance</h2>
              <div className="space-y-3">
                {[
                  { label: 'Engagement rate', value: '6.8%', target: '5%' },
                  { label: 'On-time delivery', value: '95%', target: '90%' },
                  { label: 'Client satisfaction', value: '4.8/5', target: '4.5' },
                ].map((metric) => (
                  <div key={metric.label}>
                    <div className="flex items-center justify-between text-sm mb-1"><span className="text-oreva-ink/60">{metric.label}</span><span className="font-medium">{metric.value}</span></div>
                    <div className="h-2 bg-oreva-surface rounded-full overflow-hidden"><div className="h-full bg-oreva-violet rounded-full" style={{ width: '80%' }} /></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </PortalLayout>
  );
}
