import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Filter, Clock, Users } from 'lucide-react';
import PortalLayout from '@/components/portal/layout';

const briefs = [
  { id: 'BRF-001', title: 'Zepto Summer Campaign', status: 'Open', applications: 12, budget: '₹2,50,000', deadline: '2024-06-15', service: 'Influencer Marketing' },
  { id: 'BRF-002', title: 'Boat Earbuds Launch', status: 'Matched', applications: 8, budget: '₹1,80,000', deadline: '2024-06-20', service: 'Content Production' },
  { id: 'BRF-003', title: 'Mamaearth UGC Drive', status: 'Closed', applications: 24, budget: '₹3,00,000', deadline: '2024-05-30', service: 'Influencer Marketing' },
  { id: 'BRF-004', title: 'Sleepy Owl Subscription Push', status: 'Open', applications: 5, budget: '₹1,50,000', deadline: '2024-07-01', service: 'Growth Experiments' },
  { id: 'BRF-005', title: 'Wakefit Mattress Reviews', status: 'In Review', applications: 15, budget: '₹2,00,000', deadline: '2024-06-10', service: 'Content Production' },
];

export default function ClientBriefs() {
  const [filter, setFilter] = useState('all');
  const filtered = filter === 'all' ? briefs : briefs.filter(b => b.status.toLowerCase() === filter);

  return (
    <PortalLayout portal="client">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-3xl font-bold">Briefs</h1>
            <p className="text-oreva-ink/60">Manage your campaign briefs and applications</p>
          </div>
          <button className="px-4 py-2 bg-oreva-violet text-white font-medium rounded-full hover:bg-oreva-violet/90 transition-colors flex items-center gap-2">
            <Plus className="w-4 h-4" /> New brief
          </button>
        </div>

        <div className="flex items-center gap-3 mb-6">
          <div className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg border border-oreva-ink/5 flex-1 max-w-md">
            <Search className="w-4 h-4 text-oreva-ink/30" />
            <input type="text" placeholder="Search briefs..." className="text-sm bg-transparent outline-none w-full" />
          </div>
          <div className="flex items-center gap-2">
            {['all', 'open', 'matched', 'closed'].map((f) => (
              <button key={f} onClick={() => setFilter(f)} className={`px-3 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${filter === f ? 'bg-oreva-ink text-white' : 'bg-white text-oreva-ink/60 hover:bg-oreva-ink/5'}`}>
                {f}
              </button>
            ))}
          </div>
          <button className="p-2 bg-white rounded-lg border border-oreva-ink/5 hover:bg-oreva-ink/5">
            <Filter className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-oreva-ink/5 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-oreva-ink/5">
                <th className="text-left font-medium text-oreva-ink/50 px-6 py-4">Brief</th>
                <th className="text-left font-medium text-oreva-ink/50 px-6 py-4">Status</th>
                <th className="text-left font-medium text-oreva-ink/50 px-6 py-4">Applications</th>
                <th className="text-left font-medium text-oreva-ink/50 px-6 py-4">Budget</th>
                <th className="text-left font-medium text-oreva-ink/50 px-6 py-4">Deadline</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((brief, i) => (
                <motion.tr key={brief.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="border-b border-oreva-ink/5 hover:bg-oreva-surface/50 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium">{brief.title}</p>
                      <p className="text-xs text-oreva-ink/40">{brief.id} · {brief.service}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${brief.status === 'Open' ? 'bg-emerald-50 text-emerald-700' : brief.status === 'Matched' ? 'bg-oreva-violet/10 text-oreva-violet' : brief.status === 'In Review' ? 'bg-amber-50 text-amber-700' : 'bg-oreva-ink/5 text-oreva-ink/60'}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${brief.status === 'Open' ? 'bg-emerald-500' : brief.status === 'Matched' ? 'bg-oreva-violet' : brief.status === 'In Review' ? 'bg-amber-500' : 'bg-oreva-ink/30'}`} />
                      {brief.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-oreva-ink/30" />
                      <span>{brief.applications}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-medium">{brief.budget}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-oreva-ink/50">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{brief.deadline}</span>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </PortalLayout>
  );
}