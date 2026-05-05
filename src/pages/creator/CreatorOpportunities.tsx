import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Clock, IndianRupee, ArrowRight, Bookmark } from 'lucide-react';
import PortalLayout from '@/components/portal/layout';

const opportunities = [
  { id: 'OPP-001', brand: 'Zepto', title: 'Summer Campaign - Lifestyle Creators', budget: 50000, deadline: '5 days left', type: 'Project', niche: 'Fashion', applied: false },
  { id: 'OPP-002', brand: 'Boat', title: 'Earbuds Launch - Tech Reviewers', budget: 35000, deadline: '1 week left', type: 'Project', niche: 'Tech', applied: true },
  { id: 'OPP-003', brand: 'Mamaearth', title: 'UGC Drive - Skincare Enthusiasts', budget: 40000, deadline: '3 days left', type: 'Project', niche: 'Beauty', applied: false },
  { id: 'OPP-004', brand: 'Sleepy Owl', title: 'Coffee Subscription Content', budget: 25000, deadline: '2 weeks left', type: 'Retainer', niche: 'Food', applied: false },
  { id: 'OPP-005', brand: 'Wakefit', title: 'Mattress Review Videos', budget: 30000, deadline: '10 days left', type: 'Project', niche: 'Lifestyle', applied: true },
  { id: 'OPP-006', brand: 'MyGlamm', title: 'Tutorial Series - Makeup Artists', budget: 45000, deadline: '1 week left', type: 'Retainer', niche: 'Beauty', applied: false },
];

export default function CreatorOpportunities() {
  const [filter, setFilter] = useState('all');
  const [saved, setSaved] = useState<string[]>([]);
  const filtered = filter === 'all' ? opportunities : opportunities.filter(o => o.type.toLowerCase() === filter);

  return (
    <PortalLayout portal="creator">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold">Opportunities</h1>
          <p className="text-oreva-ink/60">Open briefs from brands matched to your niche</p>
        </div>

        <div className="flex items-center gap-3 mb-6">
          <div className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg border border-oreva-ink/5 flex-1 max-w-md">
            <Search className="w-4 h-4 text-oreva-ink/30" />
            <input type="text" placeholder="Search opportunities..." className="text-sm bg-transparent outline-none w-full" />
          </div>
          <div className="flex items-center gap-2">
            {['all', 'project', 'retainer'].map((f) => (
              <button key={f} onClick={() => setFilter(f)} className={`px-3 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${filter === f ? 'bg-oreva-ink text-white' : 'bg-white text-oreva-ink/60 hover:bg-oreva-ink/5'}`}>
                {f}
              </button>
            ))}
          </div>
          <button className="p-2 bg-white rounded-lg border border-oreva-ink/5 hover:bg-oreva-ink/5">
            <Filter className="w-4 h-4" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((opp, i) => (
            <motion.div key={opp.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="p-6 rounded-2xl bg-white border border-oreva-ink/5 card-hover">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-xs text-oreva-ink/40 uppercase tracking-wider mb-1">{opp.brand}</p>
                  <h3 className="font-semibold">{opp.title}</h3>
                </div>
                <button onClick={() => setSaved(prev => prev.includes(opp.id) ? prev.filter(id => id !== opp.id) : [...prev, opp.id])} className="p-1.5 hover:bg-oreva-surface rounded-lg transition-colors">
                  <Bookmark className={`w-4 h-4 ${saved.includes(opp.id) ? 'fill-oreva-violet text-oreva-violet' : 'text-oreva-ink/30'}`} />
                </button>
              </div>
              <div className="flex items-center gap-4 text-sm text-oreva-ink/50 mb-4">
                <span className="flex items-center gap-1"><IndianRupee className="w-3.5 h-3.5" />₹{opp.budget.toLocaleString('en-IN')}</span>
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{opp.deadline}</span>
                <span className="px-2 py-0.5 bg-oreva-surface rounded text-xs">{opp.niche}</span>
              </div>
              <div className="flex items-center gap-2">
                <button className={`flex-1 py-2.5 rounded-full text-sm font-medium transition-colors flex items-center justify-center gap-1 ${opp.applied ? 'bg-emerald-50 text-emerald-700' : 'bg-oreva-violet text-white hover:bg-oreva-violet/90'}`}>
                  {opp.applied ? 'Applied' : <>Apply <ArrowRight className="w-3 h-3" /></>}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </PortalLayout>
  );
}