import { motion } from 'framer-motion';
import { Download, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import PortalLayout from '@/components/portal/layout';

const invoices = [
  { id: 'INV-2024-0045', amount: '₹1,25,000', status: 'Paid', date: '2024-05-01', due: '2024-05-15', items: 'Zepto Campaign - Phase 1' },
  { id: 'INV-2024-0044', amount: '₹85,000', status: 'Paid', date: '2024-04-15', due: '2024-04-30', items: 'Boat Earbuds - Content Creation' },
  { id: 'INV-2024-0043', amount: '₹2,00,000', status: 'Overdue', date: '2024-04-01', due: '2024-04-15', items: 'Mamaearth UGC - Batch 1' },
  { id: 'INV-2024-0042', amount: '₹75,000', status: 'Paid', date: '2024-03-20', due: '2024-04-05', items: 'Sleepy Owl - Subscription Drive' },
  { id: 'INV-2024-0041', amount: '₹1,50,000', status: 'Pending', date: '2024-05-10', due: '2024-05-25', items: 'Wakefit - Review Campaign' },
];

export default function ClientBilling() {
  return (
    <PortalLayout portal="client">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold">Billing</h1>
          <p className="text-oreva-ink/60">Invoices, payments, and subscription management</p>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-5 rounded-2xl bg-white border border-oreva-ink/5">
            <p className="text-xs text-oreva-ink/50 mb-1">Total paid (YTD)</p>
            <p className="font-display text-2xl font-bold">₹8,45,000</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="p-5 rounded-2xl bg-white border border-oreva-ink/5">
            <p className="text-xs text-oreva-ink/50 mb-1">Outstanding</p>
            <p className="font-display text-2xl font-bold text-amber-600">₹2,00,000</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="p-5 rounded-2xl bg-white border border-oreva-ink/5">
            <p className="text-xs text-oreva-ink/50 mb-1">Next invoice</p>
            <p className="font-display text-2xl font-bold">May 25</p>
          </motion.div>
        </div>

        <div className="bg-white rounded-2xl border border-oreva-ink/5 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-oreva-ink/5">
                <th className="text-left font-medium text-oreva-ink/50 px-6 py-4">Invoice</th>
                <th className="text-left font-medium text-oreva-ink/50 px-6 py-4">Description</th>
                <th className="text-left font-medium text-oreva-ink/50 px-6 py-4">Amount</th>
                <th className="text-left font-medium text-oreva-ink/50 px-6 py-4">Status</th>
                <th className="text-left font-medium text-oreva-ink/50 px-6 py-4">Due date</th>
                <th className="text-right font-medium text-oreva-ink/50 px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv, i) => (
                <motion.tr key={inv.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }} className="border-b border-oreva-ink/5 hover:bg-oreva-surface/50">
                  <td className="px-6 py-4 font-medium">{inv.id}</td>
                  <td className="px-6 py-4 text-oreva-ink/60">{inv.items}</td>
                  <td className="px-6 py-4 font-medium">{inv.amount}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${inv.status === 'Paid' ? 'bg-emerald-50 text-emerald-700' : inv.status === 'Overdue' ? 'bg-red-50 text-red-700' : 'bg-amber-50 text-amber-700'}`}>
                      {inv.status === 'Paid' ? <CheckCircle2 className="w-3 h-3" /> : inv.status === 'Overdue' ? <AlertCircle className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                      {inv.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-oreva-ink/50">{inv.due}</td>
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