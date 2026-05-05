import { motion } from 'framer-motion';
import { ArrowUpRight, Clock, CheckCircle2, Download } from 'lucide-react';
import PortalLayout from '@/components/portal/layout';

const payouts = [
  { id: 'PAY-001', amount: '₹25,000', status: 'Completed', date: '2024-05-01', contract: 'Zepto Summer Campaign', method: 'Bank Transfer' },
  { id: 'PAY-002', amount: '₹20,000', status: 'Completed', date: '2024-04-15', contract: 'Mamaearth UGC Batch 1', method: 'Bank Transfer' },
  { id: 'PAY-003', amount: '₹15,000', status: 'Pending', date: '2024-05-18', contract: 'Zepto Summer Campaign', method: 'Bank Transfer' },
  { id: 'PAY-004', amount: '₹85,000', status: 'In Transit', date: '2024-05-10', contract: 'Wakefit Review Campaign', method: 'Instant Payout' },
  { id: 'PAY-005', amount: '₹40,000', status: 'Completed', date: '2024-03-30', contract: 'Sleepy Owl Content', method: 'Bank Transfer' },
];

export default function CreatorPayouts() {
  return (
    <PortalLayout portal="creator">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold">Payouts</h1>
          <p className="text-oreva-ink/60">Track your earnings and payment history</p>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-5 rounded-2xl bg-white border border-oreva-ink/5">
            <p className="text-xs text-oreva-ink/50 mb-1">Total earnings (YTD)</p>
            <p className="font-display text-2xl font-bold">₹4,85,000</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="p-5 rounded-2xl bg-white border border-oreva-ink/5">
            <p className="text-xs text-oreva-ink/50 mb-1">Pending</p>
            <p className="font-display text-2xl font-bold text-amber-600">₹1,00,000</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="p-5 rounded-2xl bg-white border border-oreva-ink/5">
            <p className="text-xs text-oreva-ink/50 mb-1">Next payout</p>
            <p className="font-display text-2xl font-bold">May 18</p>
          </motion.div>
        </div>

        <div className="bg-white rounded-2xl border border-oreva-ink/5 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-oreva-ink/5">
                <th className="text-left font-medium text-oreva-ink/50 px-6 py-4">Payout</th>
                <th className="text-left font-medium text-oreva-ink/50 px-6 py-4">Amount</th>
                <th className="text-left font-medium text-oreva-ink/50 px-6 py-4">Status</th>
                <th className="text-left font-medium text-oreva-ink/50 px-6 py-4">Date</th>
                <th className="text-left font-medium text-oreva-ink/50 px-6 py-4">Contract</th>
                <th className="text-right font-medium text-oreva-ink/50 px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {payouts.map((p, i) => (
                <motion.tr key={p.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }} className="border-b border-oreva-ink/5 hover:bg-oreva-surface/50">
                  <td className="px-6 py-4 font-medium">{p.id}</td>
                  <td className="px-6 py-4 font-medium">{p.amount}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${p.status === 'Completed' ? 'bg-emerald-50 text-emerald-700' : p.status === 'In Transit' ? 'bg-oreva-violet/10 text-oreva-violet' : 'bg-amber-50 text-amber-700'}`}>
                      {p.status === 'Completed' ? <CheckCircle2 className="w-3 h-3" /> : p.status === 'In Transit' ? <ArrowUpRight className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                      {p.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-oreva-ink/50">{p.date}</td>
                  <td className="px-6 py-4 text-oreva-ink/60">{p.contract}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-1.5 hover:bg-oreva-surface rounded-lg text-oreva-ink/40 hover:text-oreva-violet">
                      <Download className="w-4 h-4" />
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
