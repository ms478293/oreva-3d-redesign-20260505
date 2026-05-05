import { motion } from 'framer-motion';
import { FileText, Clock, CheckCircle2, AlertCircle, Download, Eye } from 'lucide-react';
import PortalLayout from '@/components/portal/layout';

const contracts = [
  { id: 'CNT-001', title: 'Zepto Summer Campaign', brand: 'Zepto', type: 'Project', status: 'Active', amount: '₹50,000', start: '2024-05-01', end: '2024-06-15', paymentTerms: '50/50' },
  { id: 'CNT-002', title: 'Boat Earbuds Launch', brand: 'Boat Lifestyle', type: 'Project', status: 'Pending Sign', amount: '₹35,000', start: '2024-05-15', end: '2024-06-20', paymentTerms: '50/50' },
  { id: 'CNT-003', title: 'Mamaearth UGC Batch 1', brand: 'Mamaearth', type: 'Retainer', status: 'Active', amount: '₹40,000/mo', start: '2024-04-01', end: '2024-07-01', paymentTerms: '100% advance' },
  { id: 'CNT-004', title: 'Sleepy Owl Content Series', brand: 'Sleepy Owl', type: 'Retainer', status: 'Draft', amount: '₹25,000/mo', start: '2024-06-01', end: '2024-09-01', paymentTerms: '50/50' },
  { id: 'CNT-005', title: 'Wakefit Review Campaign', brand: 'Wakefit', type: 'Project', status: 'Completed', amount: '₹30,000', start: '2024-03-01', end: '2024-04-15', paymentTerms: '50/50' },
];

export default function CreatorContracts() {
  return (
    <PortalLayout portal="creator">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold">Contracts</h1>
          <p className="text-oreva-ink/60">View, sign, and manage your brand agreements</p>
        </div>

        <div className="bg-white rounded-2xl border border-oreva-ink/5 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-oreva-ink/5">
                <th className="text-left font-medium text-oreva-ink/50 px-6 py-4">Contract</th>
                <th className="text-left font-medium text-oreva-ink/50 px-6 py-4">Brand</th>
                <th className="text-left font-medium text-oreva-ink/50 px-6 py-4">Type</th>
                <th className="text-left font-medium text-oreva-ink/50 px-6 py-4">Amount</th>
                <th className="text-left font-medium text-oreva-ink/50 px-6 py-4">Status</th>
                <th className="text-left font-medium text-oreva-ink/50 px-6 py-4">Payment</th>
                <th className="text-right font-medium text-oreva-ink/50 px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {contracts.map((c, i) => (
                <motion.tr key={c.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }} className="border-b border-oreva-ink/5 hover:bg-oreva-surface/50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-oreva-violet/10 flex items-center justify-center">
                        <FileText className="w-4 h-4 text-oreva-violet" />
                      </div>
                      <div>
                        <p className="font-medium">{c.title}</p>
                        <p className="text-xs text-oreva-ink/40">{c.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">{c.brand}</td>
                  <td className="px-6 py-4"><span className="px-2 py-1 bg-oreva-surface rounded text-xs">{c.type}</span></td>
                  <td className="px-6 py-4 font-medium">{c.amount}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${c.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : c.status === 'Pending Sign' ? 'bg-amber-50 text-amber-700' : c.status === 'Completed' ? 'bg-oreva-ink/5 text-oreva-ink/60' : 'bg-oreva-ink/5 text-oreva-ink/40'}`}>
                      {c.status === 'Active' ? <CheckCircle2 className="w-3 h-3" /> : c.status === 'Pending Sign' ? <AlertCircle className="w-3 h-3" /> : c.status === 'Completed' ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                      {c.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-xs">{c.paymentTerms}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button className="p-1.5 hover:bg-oreva-surface rounded-lg text-oreva-ink/40 hover:text-oreva-violet"><Eye className="w-4 h-4" /></button>
                      <button className="p-1.5 hover:bg-oreva-surface rounded-lg text-oreva-ink/40 hover:text-oreva-violet"><Download className="w-4 h-4" /></button>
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