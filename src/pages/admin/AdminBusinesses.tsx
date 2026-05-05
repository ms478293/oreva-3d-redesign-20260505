import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, ArrowUpRight } from 'lucide-react';
import PortalLayout from '@/components/portal/layout';
import { businesses } from '@/lib/static-data';

const businessData = businesses.slice(0, 10).map((b, i) => ({
  ...b,
  plan: ['Starter', 'Growth', 'Enterprise', 'Growth', 'Starter', 'Enterprise', 'Growth', 'Starter', 'Growth', 'Enterprise'][i],
  status: ['Active', 'Active', 'Active', 'At Risk', 'Active', 'Active', 'Churned', 'Active', 'Active', 'Trial'][i],
  mrr: [50000, 125000, 300000, 125000, 50000, 300000, 125000, 50000, 125000, 0][i],
  creators: [3, 8, 15, 6, 2, 12, 5, 3, 7, 0][i],
}));

export default function AdminBusinesses() {
  const [filter] = useState('all');
  const filtered = filter === 'all' ? businessData : businessData.filter(b => b.status.toLowerCase() === filter);

  return (
    <PortalLayout portal="admin">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-3xl font-bold">Businesses</h1>
            <p className="text-oreva-ink/60">Manage brand accounts and subscriptions</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg border border-oreva-ink/5">
              <Search className="w-4 h-4 text-oreva-ink/30" />
              <input type="text" placeholder="Search..." className="text-sm bg-transparent outline-none w-40" />
            </div>
            <button className="p-2 bg-white rounded-lg border border-oreva-ink/5 hover:bg-oreva-ink/5">
              <Filter className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-oreva-ink/5 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-oreva-ink/5">
                <th className="text-left font-medium text-oreva-ink/50 px-6 py-4">Brand</th>
                <th className="text-left font-medium text-oreva-ink/50 px-6 py-4">Plan</th>
                <th className="text-left font-medium text-oreva-ink/50 px-6 py-4">Status</th>
                <th className="text-left font-medium text-oreva-ink/50 px-6 py-4">MRR</th>
                <th className="text-left font-medium text-oreva-ink/50 px-6 py-4">Creators</th>
                <th className="text-right font-medium text-oreva-ink/50 px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((b, i) => (
                <motion.tr key={b.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }} className="border-b border-oreva-ink/5 hover:bg-oreva-surface/50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-oreva-violet/10 flex items-center justify-center font-semibold text-xs text-oreva-violet">{b.logo}</div>
                      <div>
                        <p className="font-medium">{b.companyName}</p>
                        <p className="text-xs text-oreva-ink/40">{b.industry}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4"><span className="px-2 py-1 bg-oreva-surface rounded text-xs">{b.plan}</span></td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${b.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : b.status === 'At Risk' ? 'bg-amber-50 text-amber-700' : b.status === 'Churned' ? 'bg-red-50 text-red-700' : 'bg-oreva-ink/5 text-oreva-ink/60'}`}>
                      {b.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-medium">₹{b.mrr.toLocaleString('en-IN')}</td>
                  <td className="px-6 py-4">{b.creators}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-1.5 hover:bg-oreva-surface rounded-lg text-oreva-ink/40 hover:text-oreva-violet">
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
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
