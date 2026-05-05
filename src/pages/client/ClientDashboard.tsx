import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight, Users, Briefcase, FolderKanban, CreditCard, TrendingUp, Clock } from 'lucide-react';
import PortalLayout from '@/components/portal/layout';

const statCards = [
  { label: 'Active Creators', value: '12', change: '+3', up: true, icon: Users },
  { label: 'Open Briefs', value: '4', change: '+1', up: true, icon: Briefcase },
  { label: 'Active Projects', value: '7', change: '0', up: true, icon: FolderKanban },
  { label: 'Monthly Spend', value: '₹4.2L', change: '-8%', up: false, icon: CreditCard },
];

const recentActivity = [
  { type: 'message', text: 'Aanya Patel submitted deliverable for Zepto campaign', time: '2h ago' },
  { type: 'project', text: 'Project "Summer Launch" moved to In Review', time: '4h ago' },
  { type: 'billing', text: 'Invoice #INV-2024-0042 paid successfully', time: '1d ago' },
  { type: 'brief', text: 'New brief "Boat Earbuds" received 8 applications', time: '1d ago' },
];

export default function ClientDashboard() {
  return (
    <PortalLayout portal="client">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold">Dashboard</h1>
          <p className="text-oreva-ink/60">Welcome back, Rohan. Here's what's happening with your campaigns.</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {statCards.map((stat, i) => (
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
              <h2 className="font-display text-lg font-semibold mb-4">Active Projects</h2>
              <div className="space-y-3">
                {[
                  { name: 'Zepto Summer Campaign', progress: 75, status: 'In Progress', due: '3 days left' },
                  { name: 'Boat Earbuds Launch', progress: 45, status: 'In Progress', due: '1 week left' },
                  { name: 'Mamaearth UGC Scale', progress: 90, status: 'In Review', due: '2 days left' },
                  { name: 'Sleepy Owl Subscription Drive', progress: 30, status: 'Planning', due: '2 weeks left' },
                ].map((project) => (
                  <div key={project.name} className="flex items-center gap-4 p-3 rounded-xl hover:bg-oreva-surface transition-colors">
                    <div className="flex-1">
                      <p className="font-medium text-sm">{project.name}</p>
                      <p className="text-xs text-oreva-ink/50">{project.status} · {project.due}</p>
                    </div>
                    <div className="w-32"><div className="h-2 bg-oreva-surface rounded-full overflow-hidden"><div className="h-full bg-oreva-violet rounded-full" style={{ width: `${project.progress}%` }} /></div></div>
                    <span className="text-sm font-medium w-10 text-right">{project.progress}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-oreva-ink/5">
              <h2 className="font-display text-lg font-semibold mb-4">Performance Overview</h2>
              <div className="h-48 flex items-end gap-2">
                {[40, 65, 45, 80, 55, 90, 70, 85, 60, 75, 50, 95].map((h, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <div className="w-full bg-oreva-violet/10 rounded-t-md relative" style={{ height: `${h}%` }}><div className="absolute inset-x-0 bottom-0 bg-oreva-violet/60 rounded-t-md" style={{ height: `${h * 0.7}%` }} /></div>
                    <span className="text-[10px] text-oreva-ink/40">{['J','F','M','A','M','J','J','A','S','O','N','D'][i]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-white border border-oreva-ink/5">
              <h2 className="font-display text-lg font-semibold mb-4">Recent Activity</h2>
              <div className="space-y-4">
                {recentActivity.map((activity, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${activity.type === 'message' ? 'bg-oreva-violet' : activity.type === 'project' ? 'bg-oreva-gold' : activity.type === 'billing' ? 'bg-emerald-500' : 'bg-oreva-magenta'}`} />
                    <div><p className="text-sm">{activity.text}</p><p className="text-xs text-oreva-ink/40">{activity.time}</p></div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-oreva-ink text-white">
              <div className="flex items-center gap-2 mb-3"><TrendingUp className="w-5 h-5 text-oreva-gold" /><h2 className="font-display text-lg font-semibold">Upgrade to Growth</h2></div>
              <p className="text-sm text-white/60 mb-4">You're using 15 of 20 creator slots. Upgrade for unlimited access.</p>
              <button className="w-full py-2.5 bg-white text-oreva-ink font-medium rounded-full text-sm hover:bg-white/90 transition-colors">View plans</button>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-oreva-ink/5">
              <h2 className="font-display text-lg font-semibold mb-4">Upcoming Meetings</h2>
              <div className="space-y-3">
                {[
                  { title: 'Campaign Review: Zepto', time: 'Today, 3:00 PM', with: 'Aanya Patel' },
                  { title: 'Brief Kickoff: Boat', time: 'Tomorrow, 11:00 AM', with: 'Priya Sharma' },
                ].map((meeting) => (
                  <div key={meeting.title} className="flex items-start gap-3 p-3 rounded-xl bg-oreva-surface">
                    <Clock className="w-4 h-4 text-oreva-violet mt-0.5" />
                    <div><p className="text-sm font-medium">{meeting.title}</p><p className="text-xs text-oreva-ink/50">{meeting.time} · with {meeting.with}</p></div>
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
